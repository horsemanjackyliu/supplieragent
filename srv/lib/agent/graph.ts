import { StateGraph, MessagesAnnotation, MemorySaver, START, END } from '@langchain/langgraph';
import { ToolNode } from '@langchain/langgraph/prebuilt';
import { SystemMessage } from '@langchain/core/messages';
import { OrchestrationClient } from '@sap-ai-sdk/langchain';
import { allTools } from './tools/index';

// ─── LLM via SAP AI Core (BTP Destination) ───────────────────────────────────
const model = new OrchestrationClient(
    { llm: { model_name: 'gpt-4o' } },
    { maxRetries: 0 },
    { resourceGroup: process.env.AICORE_RESOURCE_GROUP ?? 'default' },
    { destinationName: process.env.AICORE_DESTINATION_NAME ?? 'aicore-destination' }
);

// bindTools is REQUIRED — without it the model ignores tool_calls
const modelWithTools = model.bindTools(allTools);

// ─── Base system prompt ───────────────────────────────────────────────────────
const BASE_SYSTEM_PROMPT = `You are a helpful procurement assistant for a supplier self-service portal.
You help suppliers track their purchase orders and goods receipts, and send invoice emails.

Capabilities:
1. Show PO items that have been goods-receipted but not yet invoiced.
2. Show PO items that have NOT been goods-receipted in a given period.
3. Show goods receipt material documents for a given period.
4. Send an invoice email (requires the user to upload a PDF first via the upload button).

Rules:
- Always use the supplierCode provided in your instructions for every tool call — never ask the user for it.
- When showing amounts, include the currency code.
- When showing quantities, include the unit of measure.
- For email sending, confirm the PO numbers with the user before calling upload_invoice_and_send_email.
- Be concise and professional.`;

// ─── Routing ─────────────────────────────────────────────────────────────────
function shouldContinue({ messages }: typeof MessagesAnnotation.State): string {
    const last = messages.at(-1) as any;
    return last?.tool_calls?.length ? 'tools' : END;
}

// ─── Agent node ──────────────────────────────────────────────────────────────
async function agentNode(
    state: typeof MessagesAnnotation.State,
    config?: any  // typed as any to avoid @sap-ai-sdk/langchain bundled @langchain/core version mismatch
): Promise<Partial<typeof MessagesAnnotation.State>> {
    const supplierCode: string = config?.configurable?.supplierCode ?? '';
    const systemPrompt =
        `${BASE_SYSTEM_PROMPT}\n\n` +
        `The current user's supplier code is: ${supplierCode}. ` +
        `Always pass supplierCode="${supplierCode}" in every tool call.`;

    const response = await (modelWithTools as any).invoke(
        [new SystemMessage(systemPrompt), ...state.messages],
        config
    );
    return { messages: [response] };
}

// ─── Graph definition ─────────────────────────────────────────────────────────
export const agentApp = new StateGraph(MessagesAnnotation)
    .addNode('agent', agentNode)
    .addNode('tools', new ToolNode(allTools))
    .addConditionalEdges('agent', shouldContinue, ['tools', END])
    .addEdge('tools', 'agent')
    .addEdge(START, 'agent')
    .compile({ checkpointer: new MemorySaver() });
