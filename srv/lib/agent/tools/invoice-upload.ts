import { tool } from '@langchain/core/tools';
import * as z from 'zod/v4';
import nodemailer from 'nodemailer';

/**
 * In-memory store for pending invoice uploads keyed by threadId.
 * Populated by AgentService.uploadInvoice action.
 * NOTE: This is single-instance only — use an object store for multi-instance CF deployments.
 */
export const pendingUploads = new Map<
    string,
    { fileName: string; fileContent: Buffer | string; mimeType: string }
>();

/**
 * Tool 4: Send an invoice email with the uploaded PDF attachment.
 */
export const uploadInvoiceAndSendEmailTool = tool(
    async ({ supplierCode, threadId, purchaseOrders, emailSubject, emailBody }: any) => {
        try {
            // Retrieve uploaded file from memory
            const upload = pendingUploads.get(threadId);
            if (!upload) {
                return `No invoice file found for thread "${threadId}". Please upload the invoice PDF first using the upload button.`;
            }

            // Resolve contact email via dynamic import to avoid circular dependency
            const { getContactEmailForSupplier } = await import('../user-context');
            const toEmail = await getContactEmailForSupplier(supplierCode);

            // Build SMTP transport from BTP MAIL Destination or env vars
            const transport = await createMailTransport();

            const poList = purchaseOrders.join(', ');
            const fullBody = `${emailBody}\n\nRelated Purchase Orders: ${poList}`;

            const attachment = {
                filename: upload.fileName,
                content: upload.fileContent,
                contentType: upload.mimeType || 'application/pdf',
            };

            await transport.sendMail({
                from: process.env.MAIL_FROM ?? 'supplier-agent@example.com',
                to: toEmail,
                subject: emailSubject,
                text: fullBody,
                attachments: [attachment],
            });

            // Clean up after sending
            pendingUploads.delete(threadId);

            return (
                `Invoice email sent successfully to ${toEmail}.\n` +
                `Subject: "${emailSubject}"\n` +
                `Attachment: ${upload.fileName}\n` +
                `Purchase Orders referenced: ${poList}`
            );
        } catch (err: any) {
            return `Error sending invoice email: ${err.message}`;
        }
    },
    {
        name: 'upload_invoice_and_send_email',
        description:
            'Send the previously uploaded invoice PDF as an email attachment to the supplier contact. ' +
            'Call this after the user has confirmed the PO numbers to include in the email.',
        schema: z.object({
            supplierCode: z
                .string()
                .meta({ description: 'The supplier code of the current user.' }),
            threadId: z
                .string()
                .meta({ description: 'The conversation thread ID used when the invoice was uploaded.' }),
            purchaseOrders: z
                .array(z.string())
                .meta({ description: 'List of purchase order numbers to reference in the email.' }),
            emailSubject: z
                .string()
                .meta({ description: 'Subject line for the invoice email.' }),
            emailBody: z
                .string()
                .meta({ description: 'Body text of the invoice email (excluding the PO list, which is appended automatically).' }),
        }),
    }
);

// ─── SMTP transport factory ───────────────────────────────────────────────────

async function createMailTransport(): Promise<nodemailer.Transporter> {
    // Try to resolve BTP MAIL Destination via SAP Cloud SDK
    try {
        const { getDestination } = await import('@sap-cloud-sdk/connectivity');
        const dest = await getDestination({
            destinationName: process.env.MAIL_DESTINATION_NAME ?? 'MAIL_DEST',
        });
        if (dest) {
            const props = (dest as any).originalProperties ?? {};
            return nodemailer.createTransport({
                host: props['mail.host'] ?? props['host'],
                port: parseInt(props['mail.port'] ?? props['port'] ?? '587', 10),
                secure: (props['mail.tls'] ?? props['tls'] ?? 'false') === 'true',
                auth: {
                    user: props['mail.user'] ?? (dest as any).username,
                    pass: props['mail.password'] ?? (dest as any).password,
                },
            });
        }
    } catch {
        // Destination service not available — fall back to env vars
    }

    // Local / fallback: use environment variables
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST ?? 'localhost',
        port: parseInt(process.env.SMTP_PORT ?? '1025', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth:
            process.env.SMTP_USER
                ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? '' }
                : undefined,
    } as any);
}
