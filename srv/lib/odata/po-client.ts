/**
 * OData v4 wrappers for CE_PURCHASEORDER_0001.
 *
 * Uses the typed client generated in srv/services/CE_PURCHASEORDER_0001/
 * Run `npm run gen:odata` to regenerate after metadata changes.
 *
 * BTP Destination must point to the S/4HANA host only (no OData path in URL).
 * The service path is appended via .setBasePath().
 */
import moment from 'moment';

const PO_SERVICE_PATH =
    process.env.S4_PO_SERVICE_PATH ??
    '/sap/opu/odata4/sap/api_purchaseorder_2/srvd_a2x/sap/api_purchaseorder_2/0001/';

const destination = { destinationName: process.env.S4_DESTINATION_NAME ?? 'S4_PO_DEST' };

// Use require() so TypeScript does not type-check the generated client files at compile time.
// Run `npm run gen:odata` to regenerate srv/services/CE_PURCHASEORDER_0001/ after metadata changes.
// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
const { cePurchaseorder0001 } = require('../../services/CE_PURCHASEORDER_0001/service') as any;
const { purchaseOrderApi } = cePurchaseorder0001();

// ─── Tool 1: PO items GR-done but not yet invoiced ───────────────────────────

export interface POItemPendingInvoice {
    purchaseOrder: string;
    purchaseOrderItem: string;
    material: string;
    purchaseOrderItemText: string;
    orderQuantity: number | null;
    purchaseOrderQuantityUnit: string;
    netAmount: number | null;
    documentCurrency: string;
    plant: string;
}

export async function getPOItemsPendingInvoice(
    supplierCode: string
): Promise<POItemPendingInvoice[]> {
    const orders = await purchaseOrderApi
        .requestBuilder()
        .getAll()
        .filter(purchaseOrderApi.schema.SUPPLIER.equals(supplierCode))
        .expand(purchaseOrderApi.schema.PURCHASE_ORDER_ITEM)
        .setBasePath(PO_SERVICE_PATH)
        .execute(destination);

    return orders.flatMap(order =>
        (order.purchaseOrderItem ?? [])
            .filter(item => item.goodsReceiptIsExpected && !item.isFinallyInvoiced)
            .map(item => ({
                purchaseOrder: order.purchaseOrder,
                purchaseOrderItem: item.purchaseOrderItem,
                material: item.material ?? '',
                purchaseOrderItemText: item.purchaseOrderItemText ?? '',
                orderQuantity: (item.orderQuantity as any)?.toNumber?.() ?? item.orderQuantity ?? null,
                purchaseOrderQuantityUnit: item.purchaseOrderQuantityUnit ?? '',
                netAmount: (item.netAmount as any)?.toNumber?.() ?? item.netAmount ?? null,
                documentCurrency: item.documentCurrency ?? '',
                plant: item.plant ?? '',
            }))
    );
}

// ─── Tool 2: PO items not yet goods-receipted ────────────────────────────────

export interface POItemNotGR {
    purchaseOrder: string;
    purchaseOrderDate: string;
    purchaseOrderItem: string;
    material: string;
    purchaseOrderItemText: string;
    orderQuantity: number | null;
    purchaseOrderQuantityUnit: string;
    netAmount: number | null;
    documentCurrency: string;
    plant: string;
}

export async function getPOItemsNotGoodsReceipted(
    supplierCode: string,
    fromDate: Date
): Promise<POItemNotGR[]> {
    // Edm.Date filter uses a Moment instance or 'YYYY-MM-DD' string
    const fromMoment = moment(fromDate);

    const orders = await purchaseOrderApi
        .requestBuilder()
        .getAll()
        .filter(
            purchaseOrderApi.schema.SUPPLIER.equals(supplierCode),
            purchaseOrderApi.schema.PURCHASE_ORDER_DATE.greaterOrEqual(fromMoment as any)
        )
        .expand(purchaseOrderApi.schema.PURCHASE_ORDER_ITEM)
        .setBasePath(PO_SERVICE_PATH)
        .execute(destination);

    return orders.flatMap(order =>
        (order.purchaseOrderItem ?? [])
            .filter(item => item.goodsReceiptIsExpected && !item.isCompletelyDelivered)
            .map(item => ({
                purchaseOrder: order.purchaseOrder,
                purchaseOrderDate: order.purchaseOrderDate
                    ? moment(order.purchaseOrderDate as any).format('YYYY-MM-DD')
                    : '',
                purchaseOrderItem: item.purchaseOrderItem,
                material: item.material ?? '',
                purchaseOrderItemText: item.purchaseOrderItemText ?? '',
                orderQuantity: (item.orderQuantity as any)?.toNumber?.() ?? item.orderQuantity ?? null,
                purchaseOrderQuantityUnit: item.purchaseOrderQuantityUnit ?? '',
                netAmount: (item.netAmount as any)?.toNumber?.() ?? item.netAmount ?? null,
                documentCurrency: item.documentCurrency ?? '',
                plant: item.plant ?? '',
            }))
    );
}
