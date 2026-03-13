import cds from '@sap/cds';
import { HumanMessage } from '@langchain/core/messages';
import { agentApp } from './lib/agent/graph';
import { getSupplierCodeForUser } from './lib/agent/user-context';
import { pendingUploads } from './lib/agent/tools/invoice-upload';

/**
 * CAP service implementation for AgentService.
 * Uses the function-based handler pattern for full compatibility with @sap/cds.
 */
module.exports = class AgentService extends (cds as any).ApplicationService {
    async init(this: any) {
        // ─── POST /agent/chat ─────────────────────────────────────────────
        this.on('chat', async (req: any) => {
            const { message, threadId } = req.data as { message: string; threadId: string };

            if (!message?.trim()) {
                return req.error(400, 'message is required');
            }
            if (!threadId?.trim()) {
                return req.error(400, 'threadId is required');
            }

            let supplierCode: string;
            try {
                supplierCode = await getSupplierCodeForUser(req.user?.id ?? 'anonymous');
            } catch (err: any) {
                return req.error(403, err.message);
            }

            try {
                const result = await agentApp.invoke(
                    { messages: [new HumanMessage(message)] },
                    { configurable: { thread_id: threadId, supplierCode } }
                );
                const lastMessage = result.messages.at(-1);
                return typeof lastMessage?.content === 'string'
                    ? lastMessage.content
                    : JSON.stringify(lastMessage?.content);
            } catch (err: any) {
                return req.error(500, `Agent error: ${err.message}`);
            }
        });

        // ─── POST /agent/uploadInvoice ────────────────────────────────────
        this.on('uploadInvoice', async (req: any) => {
            const { threadId, fileName, fileContent, mimeType } = req.data as {
                threadId: string;
                fileName: string;
                fileContent: Buffer | string;
                mimeType: string;
            };

            if (!threadId?.trim()) {
                return req.error(400, 'threadId is required');
            }
            if (!fileContent) {
                return req.error(400, 'fileContent is required');
            }

            pendingUploads.set(threadId, { fileName, fileContent, mimeType });

            return (
                `Invoice "${fileName}" received and stored for thread ${threadId}. ` +
                `Please tell the agent which PO numbers this invoice covers so it can send the email.`
            );
        });

        return super.init();
    }
};
