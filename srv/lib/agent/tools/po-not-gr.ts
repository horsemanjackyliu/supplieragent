import { tool } from '@langchain/core/tools';
import * as z from 'zod/v4';
import { getPOItemsNotGoodsReceipted } from '../../odata/po-client';

/**
 * Tool 2: Retrieve PO items that have NOT yet been goods-receipted within a period.
 */
export const getPOItemsNotGRTool = tool(
    async ({ supplierCode, period }: any) => {
        try {
            const now = new Date();
            let fromDate: Date;
            if (period === 'last_week') {
                fromDate = new Date(now);
                fromDate.setDate(now.getDate() - 7);
            } else {
                // last_month
                fromDate = new Date(now);
                fromDate.setMonth(now.getMonth() - 1);
            }

            const items = await getPOItemsNotGoodsReceipted(supplierCode, fromDate);
            if (items.length === 0) {
                return `No outstanding (not goods-receipted) PO items found for supplier ${supplierCode} in the ${period.replace('_', ' ')}.`;
            }
            return JSON.stringify(items, null, 2);
        } catch (err: any) {
            return `Error retrieving non-GR PO items: ${err.message}`;
        }
    },
    {
        name: 'get_po_items_not_goods_receipted',
        description:
            'Get all purchase order items for the supplier that have NOT been completely ' +
            'goods-receipted within the specified period. Returns PO date, PO number, item, ' +
            'material, quantity, unit, net amount, and currency.',
        schema: z.object({
            supplierCode: z
                .string()
                .meta({ description: 'The supplier code (account number) to query.' }),
            period: z
                .enum(['last_week', 'last_month'])
                .meta({ description: "Time period to search: 'last_week' (7 days) or 'last_month' (30 days)." }),
        }),
    }
);
