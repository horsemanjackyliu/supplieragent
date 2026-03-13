/**
 * OData v2 wrappers for API_MATERIAL_DOCUMENT_SRV (Goods Receipts).
 *
 * Uses the typed client generated in srv/services/API_MATERIAL_DOCUMENT_SRV_0001/
 * Run `npm run gen:odata` to regenerate after metadata changes.
 *
 * Strategy: query A_MaterialDocumentItem with supplier + movement-type 101 filter.
 * Expand to_MaterialDocumentHeader for PostingDate via custom query param (OData v2).
 * Client-side filter by date range from the expanded header.
 *
 * BTP Destination must be host-only (no OData path in URL).
 */
import moment from 'moment';

const GR_SERVICE_PATH =
    process.env.S4_GR_SERVICE_PATH ?? '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV/';

const destination = { destinationName: process.env.S4_DESTINATION_NAME ?? 'S4_PO_DEST' };

// Use require() so TypeScript does not type-check the generated client files at compile time.
// Run `npm run gen:odata` to regenerate srv/services/API_MATERIAL_DOCUMENT_SRV_0001/ after metadata changes.
// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
const { apiMaterialDocumentSrv0001 } = require('../../services/API_MATERIAL_DOCUMENT_SRV_0001/service') as any;
const { materialDocumentItemApi } = apiMaterialDocumentSrv0001();

// ─── Tool 3: GR Material Documents ───────────────────────────────────────────

export interface GRDocumentItem {
    materialDocument: string;
    materialDocumentYear: string;
    materialDocumentItem: string;
    postingDate: string;
    material: string;
    plant: string;
    quantityInBaseUnit: number | null;
    materialBaseUnit: string;
    gdsMvtExtAmtInCoCodeCrcy: number | null;
    companyCodeCurrency: string;
    goodsMovementType: string;
    purchaseOrder: string;
    purchaseOrderItem: string;
}

export async function getGRDocuments(
    supplierCode: string,
    fromDate: Date,
    toDate: Date
): Promise<GRDocumentItem[]> {
    // Query items by supplier and GR movement type; expand header for PostingDate.
    // OData v2: expand via addCustomQueryParameters since typed expand() is not available.
    const items = await materialDocumentItemApi
        .requestBuilder()
        .getAll()
        .filter(
            materialDocumentItemApi.schema.SUPPLIER.equals(supplierCode),
            materialDocumentItemApi.schema.GOODS_MOVEMENT_TYPE.equals('101')
        )
        .addCustomQueryParameters({ $expand: 'to_MaterialDocumentHeader' })
        .setBasePath(GR_SERVICE_PATH)
        .execute(destination) as any[];  // cast: expanded navigation not in generated type

    const fromMoment = moment(fromDate);
    const toMoment = moment(toDate);

    return items
        .filter(item => {
            const header = item.toMaterialDocumentHeader;
            if (!header?.postingDate) return true;  // include if date unknown
            const postingMoment = moment(header.postingDate);
            return postingMoment.isSameOrAfter(fromMoment, 'day') &&
                   postingMoment.isSameOrBefore(toMoment, 'day');
        })
        .map(item => {
            const header = item.toMaterialDocumentHeader ?? {};
            const postingDate = header.postingDate
                ? moment(header.postingDate).format('YYYY-MM-DD')
                : '';
            return {
                materialDocument: item.materialDocument ?? '',
                materialDocumentYear: item.materialDocumentYear ?? '',
                materialDocumentItem: item.materialDocumentItem ?? '',
                postingDate,
                material: item.material ?? '',
                plant: item.plant ?? '',
                quantityInBaseUnit: item.quantityInBaseUnit?.toNumber?.() ?? item.quantityInBaseUnit ?? null,
                materialBaseUnit: item.materialBaseUnit ?? '',
                gdsMvtExtAmtInCoCodeCrcy: item.gdsMvtExtAmtInCoCodeCrcy?.toNumber?.() ?? item.gdsMvtExtAmtInCoCodeCrcy ?? null,
                companyCodeCurrency: item.companyCodeCurrency ?? '',
                goodsMovementType: item.goodsMovementType ?? '',
                purchaseOrder: item.purchaseOrder ?? '',
                purchaseOrderItem: item.purchaseOrderItem ?? '',
            };
        });
}
