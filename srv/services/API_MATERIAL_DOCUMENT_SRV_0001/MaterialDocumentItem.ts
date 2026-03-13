/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  Entity,
  DefaultDeSerializers,
  DeSerializers,
  DeserializedType
} from '@sap-cloud-sdk/odata-v2';
import type { MaterialDocumentItemApi } from './MaterialDocumentItemApi';
import {
  MaterialDocumentHeader,
  MaterialDocumentHeaderType
} from './MaterialDocumentHeader';
import {
  SerialNumberMaterialDocument,
  SerialNumberMaterialDocumentType
} from './SerialNumberMaterialDocument';

/**
 * This class represents the entity "A_MaterialDocumentItem" of service "API_MATERIAL_DOCUMENT_SRV".
 */
export class MaterialDocumentItem<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements MaterialDocumentItemType<T>
{
  /**
   * Technical entity name for MaterialDocumentItem.
   */
  static override _entityName = 'A_MaterialDocumentItem';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV';
  /**
   * All key fields of the MaterialDocumentItem entity.
   */
  static _keys = [
    'MaterialDocumentYear',
    'MaterialDocument',
    'MaterialDocumentItem'
  ];
  /**
   * Material Document Year.
   * Maximum length: 4.
   */
  declare materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  /**
   * Number of Material Document.
   * Maximum length: 10.
   */
  declare materialDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Material Document Item.
   * Maximum length: 4.
   */
  declare materialDocumentItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Material Number.
   * Maximum length: 40.
   * @nullable
   */
  declare material?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Plant.
   * Maximum length: 4.
   * @nullable
   */
  declare plant?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Storage Location.
   * Maximum length: 4.
   * @nullable
   */
  declare storageLocation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Batch Number.
   * Maximum length: 10.
   * @nullable
   */
  declare batch?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Supplier Batch Number.
   * Maximum length: 15.
   * @nullable
   */
  declare batchBySupplier?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Movement Type (Inventory Management).
   * Maximum length: 3.
   * @nullable
   */
  declare goodsMovementType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Stock Type of Goods Movement (Stock Identifier).
   * Maximum length: 2.
   * @nullable
   */
  declare inventoryStockType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Valuation Type.
   * Maximum length: 10.
   * @nullable
   */
  declare inventoryValuationType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Special Stock Type.
   * Maximum length: 1.
   * @nullable
   */
  declare inventorySpecialStockType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Account Number of Supplier.
   * Maximum length: 10.
   * @nullable
   */
  declare supplier?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Account Number of Customer.
   * Maximum length: 10.
   * @nullable
   */
  declare customer?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Order Number.
   * Maximum length: 10.
   * @nullable
   */
  declare salesOrder?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Order Item.
   * Maximum length: 6.
   * @nullable
   */
  declare salesOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Order Schedule.
   * Maximum length: 4.
   * @nullable
   */
  declare salesOrderScheduleLine?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Purchase Order Number.
   * Maximum length: 10.
   * @nullable
   */
  declare purchaseOrder?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item Number of Purchasing Document.
   * Maximum length: 5.
   * @nullable
   */
  declare purchaseOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Work Breakdown Structure Element (WBS Element).
   * Maximum length: 24.
   * @nullable
   */
  declare wbsElement?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Manufacturing Order.
   * Maximum length: 12.
   * @nullable
   */
  declare manufacturingOrder?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Manufacturing Order Item.
   * Maximum length: 4.
   * @nullable
   */
  declare manufacturingOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Goods Movement Reference Document Type.
   * Maximum length: 1.
   * @nullable
   */
  declare goodsMovementRefDocType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reason for Movement.
   * Maximum length: 4.
   * @nullable
   */
  declare goodsMovementReasonCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Delivery.
   * Maximum length: 10.
   * @nullable
   */
  declare delivery?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Delivery Item.
   * Maximum length: 6.
   * @nullable
   */
  declare deliveryItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Account Assignment Category.
   * Maximum length: 1.
   * @nullable
   */
  declare accountAssignmentCategory?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Cost Center.
   * Maximum length: 10.
   * @nullable
   */
  declare costCenter?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Controlling Area.
   * Maximum length: 4.
   * @nullable
   */
  declare controllingArea?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Cost Object.
   * Maximum length: 12.
   * @nullable
   */
  declare costObject?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * G/L Account Number.
   * Maximum length: 10.
   * @nullable
   */
  declare glAccount?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Functional Area.
   * Maximum length: 16.
   * @nullable
   */
  declare functionalArea?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Profitability Segment.
   * Maximum length: 10.
   * @nullable
   */
  declare profitabilitySegment?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Profit Center.
   * Maximum length: 10.
   * @nullable
   */
  declare profitCenter?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Main Asset Number.
   * Maximum length: 12.
   * @nullable
   */
  declare masterFixedAsset?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Asset Subnumber.
   * Maximum length: 4.
   * @nullable
   */
  declare fixedAsset?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * ISO Code of Base Unit of Measure.
   * Maximum length: 3.
   * @nullable
   */
  declare materialBaseUnitIsoCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Code of Base Unit of Measure.
   * Maximum length: 3.
   * @nullable
   */
  declare materialBaseUnitSapCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Base Unit of Measure.
   * Maximum length: 3.
   * @nullable
   */
  declare materialBaseUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Quantity.
   * @nullable
   */
  declare quantityInBaseUnit?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * ISO Code of Entry Unit.
   * Maximum length: 3.
   * @nullable
   */
  declare entryUnitIsoCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * SAP Code of Entry Unit.
   * Maximum length: 3.
   * @nullable
   */
  declare entryUnitSapCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Unit of Entry.
   * Maximum length: 3.
   * @nullable
   */
  declare entryUnit?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Quantity in Unit of Entry.
   * @nullable
   */
  declare quantityInEntryUnit?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Company Code Currency.
   * Maximum length: 5.
   * @nullable
   */
  declare companyCodeCurrency?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Externally Entered Posting Amount in Local Currency.
   * @nullable
   */
  declare gdsMvtExtAmtInCoCodeCrcy?: DeserializedType<T, 'Edm.Decimal'> | null;
  /**
   * Sales Value Including Value-Added Tax.
   * @nullable
   */
  declare slsPrcAmtInclVatInCoCodeCrcy?: DeserializedType<
    T,
    'Edm.Decimal'
  > | null;
  /**
   * Fiscal Year.
   * Maximum length: 4.
   * @nullable
   */
  declare fiscalYear?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Period Year.
   * Maximum length: 7.
   * @nullable
   */
  declare fiscalYearPeriod?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Fiscal Year Variant.
   * Maximum length: 2.
   * @nullable
   */
  declare fiscalYearVariant?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Transfer Material.
   * Maximum length: 40.
   * @nullable
   */
  declare issgOrRcvgMaterial?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Transfer Batch.
   * Maximum length: 10.
   * @nullable
   */
  declare issgOrRcvgBatch?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Receiving/Issuing Plant.
   * Maximum length: 4.
   * @nullable
   */
  declare issuingOrReceivingPlant?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Receiving/Issuing Storage Location.
   * Maximum length: 4.
   * @nullable
   */
  declare issuingOrReceivingStorageLoc?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Transfer Stock Type.
   * Maximum length: 2.
   * @nullable
   */
  declare issuingOrReceivingStockType?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Transfer Special Stock Type.
   * Maximum length: 1.
   * @nullable
   */
  declare issgOrRcvgSpclStockInd?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Transfer Batch (Valuation Type).
   * Maximum length: 10.
   * @nullable
   */
  declare issuingOrReceivingValType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * "Delivery Completed" Indicator.
   * @nullable
   */
  declare isCompletelyDelivered?: DeserializedType<T, 'Edm.Boolean'> | null;
  /**
   * Item Text.
   * Maximum length: 50.
   * @nullable
   */
  declare materialDocumentItemText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Goods Recipient.
   * Maximum length: 12.
   * @nullable
   */
  declare goodsRecipientName?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Unloading Point.
   * Maximum length: 25.
   * @nullable
   */
  declare unloadingPointName?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Shelf Life Expiration or Best-Before Date.
   * @nullable
   */
  declare shelfLifeExpirationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Date of Manufacture.
   * @nullable
   */
  declare manufactureDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Create Serial Number Automatically.
   * @nullable
   */
  declare serialNumbersAreCreatedAutomly?: DeserializedType<
    T,
    'Edm.Boolean'
  > | null;
  /**
   * Number of Reservation/Dependent Requirements.
   * Maximum length: 10.
   * @nullable
   */
  declare reservation?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item Number of Reservation / Dependent Requirements.
   * Maximum length: 4.
   * @nullable
   */
  declare reservationItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reservation Record Type.
   * Maximum length: 1.
   * @nullable
   */
  declare reservationItemRecordType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Final Issue for Reservation.
   * @nullable
   */
  declare reservationIsFinallyIssued?: DeserializedType<
    T,
    'Edm.Boolean'
  > | null;
  /**
   * Sales Order Number of Valuated Sales Order Stock.
   * Maximum length: 10.
   * @nullable
   */
  declare specialStockIdfgSalesOrder?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Sales Order Item of Valuated Sales Order Stock.
   * Maximum length: 6.
   * @nullable
   */
  declare specialStockIdfgSalesOrderItem?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Work Breakdown Structure Element (WBS Element).
   * Maximum length: 24.
   * @nullable
   */
  declare specialStockIdfgWbsElement?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item Automatically Created Indicator.
   * Maximum length: 1.
   * @nullable
   */
  declare isAutomaticallyCreated?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Unique Identification of Document Line.
   * Maximum length: 6.
   * @nullable
   */
  declare materialDocumentLine?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Identifier of immediately superior line.
   * Maximum length: 6.
   * @nullable
   */
  declare materialDocumentParentLine?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Hierarchy Level of Line in Document.
   * Maximum length: 2.
   * @nullable
   */
  declare hierarchyNodeLevel?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Item has been Cancelled.
   * @nullable
   */
  declare goodsMovementIsCancelled?: DeserializedType<T, 'Edm.Boolean'> | null;
  /**
   * Reversed Material Document Year.
   * Maximum length: 4.
   * @nullable
   */
  declare reversedMaterialDocumentYear?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Reversed Material Document.
   * Maximum length: 10.
   * @nullable
   */
  declare reversedMaterialDocument?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reversed Material Document Item.
   * Maximum length: 4.
   * @nullable
   */
  declare reversedMaterialDocumentItem?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Fiscal Year of a Reference Document.
   * Maximum length: 4.
   * @nullable
   */
  declare referenceDocumentFiscalYear?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Item of a Reference Document.
   * Maximum length: 4.
   * @nullable
   */
  declare invtryMgmtRefDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document No. of a Reference Document.
   * Maximum length: 10.
   * @nullable
   */
  declare invtryMgmtReferenceDocument?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Reversal, Return Delivery or Transfer Posting.
   * Maximum length: 1.
   * @nullable
   */
  declare materialDocumentPostingType?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Posting Control Stock Type.
   * Maximum length: 1.
   * @nullable
   */
  declare inventoryUsabilityCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Warehouse Number/Warehouse Complex.
   * Maximum length: 4.
   * @nullable
   */
  declare ewmWarehouse?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Storage Bin.
   * Maximum length: 18.
   * @nullable
   */
  declare ewmStorageBin?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Debit/Credit Indicator.
   * Maximum length: 1.
   * @nullable
   */
  declare debitCreditCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-one navigation property to the {@link MaterialDocumentHeader} entity.
   */
  declare toMaterialDocumentHeader?: MaterialDocumentHeader<T> | null;
  /**
   * One-to-many navigation property to the {@link SerialNumberMaterialDocument} entity.
   */
  declare toSerialNumbers: SerialNumberMaterialDocument<T>[];

  constructor(_entityApi: MaterialDocumentItemApi<T>) {
    super(_entityApi);
  }
}

export interface MaterialDocumentItemType<
  T extends DeSerializers = DefaultDeSerializers
> {
  materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  materialDocument: DeserializedType<T, 'Edm.String'>;
  materialDocumentItem: DeserializedType<T, 'Edm.String'>;
  material?: DeserializedType<T, 'Edm.String'> | null;
  plant?: DeserializedType<T, 'Edm.String'> | null;
  storageLocation?: DeserializedType<T, 'Edm.String'> | null;
  batch?: DeserializedType<T, 'Edm.String'> | null;
  batchBySupplier?: DeserializedType<T, 'Edm.String'> | null;
  goodsMovementType?: DeserializedType<T, 'Edm.String'> | null;
  inventoryStockType?: DeserializedType<T, 'Edm.String'> | null;
  inventoryValuationType?: DeserializedType<T, 'Edm.String'> | null;
  inventorySpecialStockType?: DeserializedType<T, 'Edm.String'> | null;
  supplier?: DeserializedType<T, 'Edm.String'> | null;
  customer?: DeserializedType<T, 'Edm.String'> | null;
  salesOrder?: DeserializedType<T, 'Edm.String'> | null;
  salesOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  salesOrderScheduleLine?: DeserializedType<T, 'Edm.String'> | null;
  purchaseOrder?: DeserializedType<T, 'Edm.String'> | null;
  purchaseOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  wbsElement?: DeserializedType<T, 'Edm.String'> | null;
  manufacturingOrder?: DeserializedType<T, 'Edm.String'> | null;
  manufacturingOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  goodsMovementRefDocType?: DeserializedType<T, 'Edm.String'> | null;
  goodsMovementReasonCode?: DeserializedType<T, 'Edm.String'> | null;
  delivery?: DeserializedType<T, 'Edm.String'> | null;
  deliveryItem?: DeserializedType<T, 'Edm.String'> | null;
  accountAssignmentCategory?: DeserializedType<T, 'Edm.String'> | null;
  costCenter?: DeserializedType<T, 'Edm.String'> | null;
  controllingArea?: DeserializedType<T, 'Edm.String'> | null;
  costObject?: DeserializedType<T, 'Edm.String'> | null;
  glAccount?: DeserializedType<T, 'Edm.String'> | null;
  functionalArea?: DeserializedType<T, 'Edm.String'> | null;
  profitabilitySegment?: DeserializedType<T, 'Edm.String'> | null;
  profitCenter?: DeserializedType<T, 'Edm.String'> | null;
  masterFixedAsset?: DeserializedType<T, 'Edm.String'> | null;
  fixedAsset?: DeserializedType<T, 'Edm.String'> | null;
  materialBaseUnitIsoCode?: DeserializedType<T, 'Edm.String'> | null;
  materialBaseUnitSapCode?: DeserializedType<T, 'Edm.String'> | null;
  materialBaseUnit?: DeserializedType<T, 'Edm.String'> | null;
  quantityInBaseUnit?: DeserializedType<T, 'Edm.Decimal'> | null;
  entryUnitIsoCode?: DeserializedType<T, 'Edm.String'> | null;
  entryUnitSapCode?: DeserializedType<T, 'Edm.String'> | null;
  entryUnit?: DeserializedType<T, 'Edm.String'> | null;
  quantityInEntryUnit?: DeserializedType<T, 'Edm.Decimal'> | null;
  companyCodeCurrency?: DeserializedType<T, 'Edm.String'> | null;
  gdsMvtExtAmtInCoCodeCrcy?: DeserializedType<T, 'Edm.Decimal'> | null;
  slsPrcAmtInclVatInCoCodeCrcy?: DeserializedType<T, 'Edm.Decimal'> | null;
  fiscalYear?: DeserializedType<T, 'Edm.String'> | null;
  fiscalYearPeriod?: DeserializedType<T, 'Edm.String'> | null;
  fiscalYearVariant?: DeserializedType<T, 'Edm.String'> | null;
  issgOrRcvgMaterial?: DeserializedType<T, 'Edm.String'> | null;
  issgOrRcvgBatch?: DeserializedType<T, 'Edm.String'> | null;
  issuingOrReceivingPlant?: DeserializedType<T, 'Edm.String'> | null;
  issuingOrReceivingStorageLoc?: DeserializedType<T, 'Edm.String'> | null;
  issuingOrReceivingStockType?: DeserializedType<T, 'Edm.String'> | null;
  issgOrRcvgSpclStockInd?: DeserializedType<T, 'Edm.String'> | null;
  issuingOrReceivingValType?: DeserializedType<T, 'Edm.String'> | null;
  isCompletelyDelivered?: DeserializedType<T, 'Edm.Boolean'> | null;
  materialDocumentItemText?: DeserializedType<T, 'Edm.String'> | null;
  goodsRecipientName?: DeserializedType<T, 'Edm.String'> | null;
  unloadingPointName?: DeserializedType<T, 'Edm.String'> | null;
  shelfLifeExpirationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  manufactureDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  serialNumbersAreCreatedAutomly?: DeserializedType<T, 'Edm.Boolean'> | null;
  reservation?: DeserializedType<T, 'Edm.String'> | null;
  reservationItem?: DeserializedType<T, 'Edm.String'> | null;
  reservationItemRecordType?: DeserializedType<T, 'Edm.String'> | null;
  reservationIsFinallyIssued?: DeserializedType<T, 'Edm.Boolean'> | null;
  specialStockIdfgSalesOrder?: DeserializedType<T, 'Edm.String'> | null;
  specialStockIdfgSalesOrderItem?: DeserializedType<T, 'Edm.String'> | null;
  specialStockIdfgWbsElement?: DeserializedType<T, 'Edm.String'> | null;
  isAutomaticallyCreated?: DeserializedType<T, 'Edm.String'> | null;
  materialDocumentLine?: DeserializedType<T, 'Edm.String'> | null;
  materialDocumentParentLine?: DeserializedType<T, 'Edm.String'> | null;
  hierarchyNodeLevel?: DeserializedType<T, 'Edm.String'> | null;
  goodsMovementIsCancelled?: DeserializedType<T, 'Edm.Boolean'> | null;
  reversedMaterialDocumentYear?: DeserializedType<T, 'Edm.String'> | null;
  reversedMaterialDocument?: DeserializedType<T, 'Edm.String'> | null;
  reversedMaterialDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  referenceDocumentFiscalYear?: DeserializedType<T, 'Edm.String'> | null;
  invtryMgmtRefDocumentItem?: DeserializedType<T, 'Edm.String'> | null;
  invtryMgmtReferenceDocument?: DeserializedType<T, 'Edm.String'> | null;
  materialDocumentPostingType?: DeserializedType<T, 'Edm.String'> | null;
  inventoryUsabilityCode?: DeserializedType<T, 'Edm.String'> | null;
  ewmWarehouse?: DeserializedType<T, 'Edm.String'> | null;
  ewmStorageBin?: DeserializedType<T, 'Edm.String'> | null;
  debitCreditCode?: DeserializedType<T, 'Edm.String'> | null;
  toMaterialDocumentHeader?: MaterialDocumentHeaderType<T> | null;
  toSerialNumbers: SerialNumberMaterialDocumentType<T>[];
}
