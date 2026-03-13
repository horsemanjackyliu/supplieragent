import { tool } from '@langchain/core/tools';
import * as z from 'zod/v4';
import { getGRDocuments } from '../../odata/gr-client';

/**
 * Tool 3: Retrieve goods receipt material document items for a period.
 */
export const getGRDocumentsTool = tool(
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

            const items = await getGRDocuments(supplierCode, fromDate, now);
            if (items.length === 0) {
                return `No goods receipt documents found for supplier ${supplierCode} in the ${period.replace('_', ' ')}.`;
            }
            return JSON.stringify(items, null, 2);
        } catch (err: any) {
            return `Error retrieving GR documents: ${err.message}`;
        }
    },
    {
        name: 'get_gr_material_documents',
        description:
            'Get goods receipt (GR) material document items for the supplier within a time period. ' +
            'Returns material document number, posting date, material, plant, quantity, unit, ' +
            'external amount in local currency, and the corresponding PO number.',
        schema: z.object({
            supplierCode: z
                .string()
                .meta({ description: 'The supplier code (account number) to query.' }),
            period: z
                .enum(['last_week', 'last_month'])
                .meta({ description: "Time period: 'last_week' (7 days) or 'last_month' (30 days)." }),
        }),
    }
);
