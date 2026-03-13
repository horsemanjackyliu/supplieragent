import { tool } from '@langchain/core/tools';
import * as z from 'zod/v4';
import { getPOItemsPendingInvoice } from '../../odata/po-client';

/**
 * Tool 1: Retrieve PO items that have been goods-receipted but not yet invoiced.
 */
export const getPOItemsPendingInvoiceTool = tool(
    async ({ supplierCode }: any) => {
        try {
            const items = await getPOItemsPendingInvoice(supplierCode);
            if (items.length === 0) {
                return `No uninvoiced PO items found for supplier ${supplierCode}.`;
            }
            return JSON.stringify(items, null, 2);
        } catch (err: any) {
            return `Error retrieving uninvoiced PO items: ${err.message}`;
        }
    },
    {
        name: 'get_po_items_pending_invoice',
        description:
            'Get all purchase order items for the supplier that have been goods-receipted ' +
            'but have not yet been finally invoiced. Returns PO number, item, material, ' +
            'quantity, unit, net amount, and currency.',
        schema: z.object({
            supplierCode: z
                .string()
                .meta({ description: 'The supplier code (account number) to query.' }),
        }),
    }
);
