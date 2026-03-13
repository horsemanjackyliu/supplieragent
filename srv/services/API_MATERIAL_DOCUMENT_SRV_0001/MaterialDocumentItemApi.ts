/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { MaterialDocumentItem } from './MaterialDocumentItem';
import { MaterialDocumentItemRequestBuilder } from './MaterialDocumentItemRequestBuilder';
import { MaterialDocumentHeaderApi } from './MaterialDocumentHeaderApi';
import { SerialNumberMaterialDocumentApi } from './SerialNumberMaterialDocumentApi';
import {
  CustomField,
  defaultDeSerializers,
  DefaultDeSerializers,
  DeSerializers,
  AllFields,
  entityBuilder,
  EntityBuilderType,
  EntityApi,
  FieldBuilder,
  OrderableEdmTypeField,
  OneToOneLink,
  Link
} from '@sap-cloud-sdk/odata-v2';
export class MaterialDocumentItemApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<MaterialDocumentItem<DeSerializersT>, DeSerializersT> {
  public deSerializers: DeSerializersT;

  private constructor(
    deSerializers: DeSerializersT = defaultDeSerializers as any
  ) {
    this.deSerializers = deSerializers;
  }

  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  public static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(
    deSerializers: DeSerializersT = defaultDeSerializers as any
  ): MaterialDocumentItemApi<DeSerializersT> {
    return new MaterialDocumentItemApi(deSerializers);
  }

  private navigationPropertyFields!: {
    /**
     * Static representation of the one-to-one navigation property {@link toMaterialDocumentHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_MATERIAL_DOCUMENT_HEADER: OneToOneLink<
      MaterialDocumentItem<DeSerializersT>,
      DeSerializersT,
      MaterialDocumentHeaderApi<DeSerializersT>
    >;
    /**
     * Static representation of the one-to-many navigation property {@link toSerialNumbers} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_SERIAL_NUMBERS: Link<
      MaterialDocumentItem<DeSerializersT>,
      DeSerializersT,
      SerialNumberMaterialDocumentApi<DeSerializersT>
    >;
  };

  _addNavigationProperties(
    linkedApis: [
      MaterialDocumentHeaderApi<DeSerializersT>,
      SerialNumberMaterialDocumentApi<DeSerializersT>
    ]
  ): this {
    this.navigationPropertyFields = {
      TO_MATERIAL_DOCUMENT_HEADER: new OneToOneLink(
        'to_MaterialDocumentHeader',
        this,
        linkedApis[0]
      ),
      TO_SERIAL_NUMBERS: new Link('to_SerialNumbers', this, linkedApis[1])
    };
    return this;
  }

  entityConstructor = MaterialDocumentItem;

  requestBuilder(): MaterialDocumentItemRequestBuilder<DeSerializersT> {
    return new MaterialDocumentItemRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<
    MaterialDocumentItem<DeSerializersT>,
    DeSerializersT
  > {
    return entityBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>(
      this
    );
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<
    MaterialDocumentItem<DeSerializersT>,
    DeSerializersT,
    NullableT
  > {
    return new CustomField(
      fieldName,
      this.entityConstructor,
      this.deSerializers,
      isNullable
    ) as any;
  }

  private _fieldBuilder?: FieldBuilder<
    typeof MaterialDocumentItem,
    DeSerializersT
  >;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(
        MaterialDocumentItem,
        this.deSerializers
      );
    }
    return this._fieldBuilder;
  }

  private _schema?: {
    MATERIAL_DOCUMENT_YEAR: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    PLANT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    STORAGE_LOCATION: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    BATCH: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    BATCH_BY_SUPPLIER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_MOVEMENT_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVENTORY_STOCK_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVENTORY_VALUATION_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVENTORY_SPECIAL_STOCK_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SUPPLIER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    CUSTOMER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SALES_ORDER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SALES_ORDER_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SALES_ORDER_SCHEDULE_LINE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    PURCHASE_ORDER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    PURCHASE_ORDER_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    WBS_ELEMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MANUFACTURING_ORDER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MANUFACTURING_ORDER_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_MOVEMENT_REF_DOC_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_MOVEMENT_REASON_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    DELIVERY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    DELIVERY_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ACCOUNT_ASSIGNMENT_CATEGORY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    COST_CENTER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    CONTROLLING_AREA: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    COST_OBJECT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GL_ACCOUNT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    FUNCTIONAL_AREA: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    PROFITABILITY_SEGMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    PROFIT_CENTER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MASTER_FIXED_ASSET: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    FIXED_ASSET: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_BASE_UNIT_ISO_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_BASE_UNIT_SAP_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_BASE_UNIT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    QUANTITY_IN_BASE_UNIT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      true,
      true
    >;
    ENTRY_UNIT_ISO_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ENTRY_UNIT_SAP_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ENTRY_UNIT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    QUANTITY_IN_ENTRY_UNIT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      true,
      true
    >;
    COMPANY_CODE_CURRENCY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GDS_MVT_EXT_AMT_IN_CO_CODE_CRCY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      true,
      true
    >;
    SLS_PRC_AMT_INCL_VAT_IN_CO_CODE_CRCY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      true,
      true
    >;
    FISCAL_YEAR: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    FISCAL_YEAR_PERIOD: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    FISCAL_YEAR_VARIANT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSG_OR_RCVG_MATERIAL: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSG_OR_RCVG_BATCH: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSUING_OR_RECEIVING_PLANT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSUING_OR_RECEIVING_STORAGE_LOC: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSUING_OR_RECEIVING_STOCK_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSG_OR_RCVG_SPCL_STOCK_IND: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ISSUING_OR_RECEIVING_VAL_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    IS_COMPLETELY_DELIVERED: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      true,
      true
    >;
    MATERIAL_DOCUMENT_ITEM_TEXT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_RECIPIENT_NAME: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    UNLOADING_POINT_NAME: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SHELF_LIFE_EXPIRATION_DATE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.DateTime',
      true,
      true
    >;
    MANUFACTURE_DATE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.DateTime',
      true,
      true
    >;
    SERIAL_NUMBERS_ARE_CREATED_AUTOMLY: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      true,
      true
    >;
    RESERVATION: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    RESERVATION_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    RESERVATION_ITEM_RECORD_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    RESERVATION_IS_FINALLY_ISSUED: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      true,
      true
    >;
    SPECIAL_STOCK_IDFG_SALES_ORDER: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SPECIAL_STOCK_IDFG_SALES_ORDER_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SPECIAL_STOCK_IDFG_WBS_ELEMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    IS_AUTOMATICALLY_CREATED: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_DOCUMENT_LINE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_DOCUMENT_PARENT_LINE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    HIERARCHY_NODE_LEVEL: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_MOVEMENT_IS_CANCELLED: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      true,
      true
    >;
    REVERSED_MATERIAL_DOCUMENT_YEAR: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    REVERSED_MATERIAL_DOCUMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    REVERSED_MATERIAL_DOCUMENT_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    REFERENCE_DOCUMENT_FISCAL_YEAR: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVTRY_MGMT_REF_DOCUMENT_ITEM: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVTRY_MGMT_REFERENCE_DOCUMENT: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_DOCUMENT_POSTING_TYPE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    INVENTORY_USABILITY_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    EWM_WAREHOUSE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    EWM_STORAGE_BIN: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    DEBIT_CREDIT_CODE: OrderableEdmTypeField<
      MaterialDocumentItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    /**
     * Static representation of the one-to-one navigation property {@link toMaterialDocumentHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_MATERIAL_DOCUMENT_HEADER: OneToOneLink<
      MaterialDocumentItem<DeSerializersT>,
      DeSerializersT,
      MaterialDocumentHeaderApi<DeSerializersT>
    >;
    /**
     * Static representation of the one-to-many navigation property {@link toSerialNumbers} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_SERIAL_NUMBERS: Link<
      MaterialDocumentItem<DeSerializersT>,
      DeSerializersT,
      SerialNumberMaterialDocumentApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<MaterialDocumentItem<DeSerializers>>;
  };

  get schema() {
    if (!this._schema) {
      const fieldBuilder = this.fieldBuilder;
      this._schema = {
        /**
         * Static representation of the {@link materialDocumentYear} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_YEAR: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentYear',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link materialDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'MaterialDocument',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link materialDocumentItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_ITEM: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentItem',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link material} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL: fieldBuilder.buildEdmTypeField(
          'Material',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link plant} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PLANT: fieldBuilder.buildEdmTypeField('Plant', 'Edm.String', true),
        /**
         * Static representation of the {@link storageLocation} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        STORAGE_LOCATION: fieldBuilder.buildEdmTypeField(
          'StorageLocation',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link batch} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BATCH: fieldBuilder.buildEdmTypeField('Batch', 'Edm.String', true),
        /**
         * Static representation of the {@link batchBySupplier} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BATCH_BY_SUPPLIER: fieldBuilder.buildEdmTypeField(
          'BatchBySupplier',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsMovementType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_MOVEMENT_TYPE: fieldBuilder.buildEdmTypeField(
          'GoodsMovementType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link inventoryStockType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVENTORY_STOCK_TYPE: fieldBuilder.buildEdmTypeField(
          'InventoryStockType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link inventoryValuationType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVENTORY_VALUATION_TYPE: fieldBuilder.buildEdmTypeField(
          'InventoryValuationType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link inventorySpecialStockType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVENTORY_SPECIAL_STOCK_TYPE: fieldBuilder.buildEdmTypeField(
          'InventorySpecialStockType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link supplier} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SUPPLIER: fieldBuilder.buildEdmTypeField(
          'Supplier',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link customer} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CUSTOMER: fieldBuilder.buildEdmTypeField(
          'Customer',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link salesOrder} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SALES_ORDER: fieldBuilder.buildEdmTypeField(
          'SalesOrder',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link salesOrderItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SALES_ORDER_ITEM: fieldBuilder.buildEdmTypeField(
          'SalesOrderItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link salesOrderScheduleLine} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SALES_ORDER_SCHEDULE_LINE: fieldBuilder.buildEdmTypeField(
          'SalesOrderScheduleLine',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link purchaseOrder} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PURCHASE_ORDER: fieldBuilder.buildEdmTypeField(
          'PurchaseOrder',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link purchaseOrderItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PURCHASE_ORDER_ITEM: fieldBuilder.buildEdmTypeField(
          'PurchaseOrderItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link wbsElement} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        WBS_ELEMENT: fieldBuilder.buildEdmTypeField(
          'WBSElement',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link manufacturingOrder} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MANUFACTURING_ORDER: fieldBuilder.buildEdmTypeField(
          'ManufacturingOrder',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link manufacturingOrderItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MANUFACTURING_ORDER_ITEM: fieldBuilder.buildEdmTypeField(
          'ManufacturingOrderItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsMovementRefDocType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_MOVEMENT_REF_DOC_TYPE: fieldBuilder.buildEdmTypeField(
          'GoodsMovementRefDocType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsMovementReasonCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_MOVEMENT_REASON_CODE: fieldBuilder.buildEdmTypeField(
          'GoodsMovementReasonCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link delivery} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DELIVERY: fieldBuilder.buildEdmTypeField(
          'Delivery',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link deliveryItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DELIVERY_ITEM: fieldBuilder.buildEdmTypeField(
          'DeliveryItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link accountAssignmentCategory} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ACCOUNT_ASSIGNMENT_CATEGORY: fieldBuilder.buildEdmTypeField(
          'AccountAssignmentCategory',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link costCenter} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COST_CENTER: fieldBuilder.buildEdmTypeField(
          'CostCenter',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link controllingArea} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CONTROLLING_AREA: fieldBuilder.buildEdmTypeField(
          'ControllingArea',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link costObject} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COST_OBJECT: fieldBuilder.buildEdmTypeField(
          'CostObject',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link glAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GL_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'GLAccount',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link functionalArea} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        FUNCTIONAL_AREA: fieldBuilder.buildEdmTypeField(
          'FunctionalArea',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link profitabilitySegment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PROFITABILITY_SEGMENT: fieldBuilder.buildEdmTypeField(
          'ProfitabilitySegment',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link profitCenter} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PROFIT_CENTER: fieldBuilder.buildEdmTypeField(
          'ProfitCenter',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link masterFixedAsset} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MASTER_FIXED_ASSET: fieldBuilder.buildEdmTypeField(
          'MasterFixedAsset',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link fixedAsset} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        FIXED_ASSET: fieldBuilder.buildEdmTypeField(
          'FixedAsset',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialBaseUnitIsoCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_BASE_UNIT_ISO_CODE: fieldBuilder.buildEdmTypeField(
          'MaterialBaseUnitISOCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialBaseUnitSapCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_BASE_UNIT_SAP_CODE: fieldBuilder.buildEdmTypeField(
          'MaterialBaseUnitSAPCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialBaseUnit} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_BASE_UNIT: fieldBuilder.buildEdmTypeField(
          'MaterialBaseUnit',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link quantityInBaseUnit} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        QUANTITY_IN_BASE_UNIT: fieldBuilder.buildEdmTypeField(
          'QuantityInBaseUnit',
          'Edm.Decimal',
          true
        ),
        /**
         * Static representation of the {@link entryUnitIsoCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ENTRY_UNIT_ISO_CODE: fieldBuilder.buildEdmTypeField(
          'EntryUnitISOCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link entryUnitSapCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ENTRY_UNIT_SAP_CODE: fieldBuilder.buildEdmTypeField(
          'EntryUnitSAPCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link entryUnit} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ENTRY_UNIT: fieldBuilder.buildEdmTypeField(
          'EntryUnit',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link quantityInEntryUnit} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        QUANTITY_IN_ENTRY_UNIT: fieldBuilder.buildEdmTypeField(
          'QuantityInEntryUnit',
          'Edm.Decimal',
          true
        ),
        /**
         * Static representation of the {@link companyCodeCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COMPANY_CODE_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CompanyCodeCurrency',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link gdsMvtExtAmtInCoCodeCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GDS_MVT_EXT_AMT_IN_CO_CODE_CRCY: fieldBuilder.buildEdmTypeField(
          'GdsMvtExtAmtInCoCodeCrcy',
          'Edm.Decimal',
          true
        ),
        /**
         * Static representation of the {@link slsPrcAmtInclVatInCoCodeCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SLS_PRC_AMT_INCL_VAT_IN_CO_CODE_CRCY: fieldBuilder.buildEdmTypeField(
          'SlsPrcAmtInclVATInCoCodeCrcy',
          'Edm.Decimal',
          true
        ),
        /**
         * Static representation of the {@link fiscalYear} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        FISCAL_YEAR: fieldBuilder.buildEdmTypeField(
          'FiscalYear',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link fiscalYearPeriod} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        FISCAL_YEAR_PERIOD: fieldBuilder.buildEdmTypeField(
          'FiscalYearPeriod',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link fiscalYearVariant} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        FISCAL_YEAR_VARIANT: fieldBuilder.buildEdmTypeField(
          'FiscalYearVariant',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issgOrRcvgMaterial} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSG_OR_RCVG_MATERIAL: fieldBuilder.buildEdmTypeField(
          'IssgOrRcvgMaterial',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issgOrRcvgBatch} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSG_OR_RCVG_BATCH: fieldBuilder.buildEdmTypeField(
          'IssgOrRcvgBatch',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issuingOrReceivingPlant} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSUING_OR_RECEIVING_PLANT: fieldBuilder.buildEdmTypeField(
          'IssuingOrReceivingPlant',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issuingOrReceivingStorageLoc} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSUING_OR_RECEIVING_STORAGE_LOC: fieldBuilder.buildEdmTypeField(
          'IssuingOrReceivingStorageLoc',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issuingOrReceivingStockType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSUING_OR_RECEIVING_STOCK_TYPE: fieldBuilder.buildEdmTypeField(
          'IssuingOrReceivingStockType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issgOrRcvgSpclStockInd} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSG_OR_RCVG_SPCL_STOCK_IND: fieldBuilder.buildEdmTypeField(
          'IssgOrRcvgSpclStockInd',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link issuingOrReceivingValType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ISSUING_OR_RECEIVING_VAL_TYPE: fieldBuilder.buildEdmTypeField(
          'IssuingOrReceivingValType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link isCompletelyDelivered} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        IS_COMPLETELY_DELIVERED: fieldBuilder.buildEdmTypeField(
          'IsCompletelyDelivered',
          'Edm.Boolean',
          true
        ),
        /**
         * Static representation of the {@link materialDocumentItemText} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_ITEM_TEXT: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentItemText',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsRecipientName} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_RECIPIENT_NAME: fieldBuilder.buildEdmTypeField(
          'GoodsRecipientName',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link unloadingPointName} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        UNLOADING_POINT_NAME: fieldBuilder.buildEdmTypeField(
          'UnloadingPointName',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link shelfLifeExpirationDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SHELF_LIFE_EXPIRATION_DATE: fieldBuilder.buildEdmTypeField(
          'ShelfLifeExpirationDate',
          'Edm.DateTime',
          true
        ),
        /**
         * Static representation of the {@link manufactureDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MANUFACTURE_DATE: fieldBuilder.buildEdmTypeField(
          'ManufactureDate',
          'Edm.DateTime',
          true
        ),
        /**
         * Static representation of the {@link serialNumbersAreCreatedAutomly} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SERIAL_NUMBERS_ARE_CREATED_AUTOMLY: fieldBuilder.buildEdmTypeField(
          'SerialNumbersAreCreatedAutomly',
          'Edm.Boolean',
          true
        ),
        /**
         * Static representation of the {@link reservation} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        RESERVATION: fieldBuilder.buildEdmTypeField(
          'Reservation',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link reservationItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        RESERVATION_ITEM: fieldBuilder.buildEdmTypeField(
          'ReservationItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link reservationItemRecordType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        RESERVATION_ITEM_RECORD_TYPE: fieldBuilder.buildEdmTypeField(
          'ReservationItemRecordType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link reservationIsFinallyIssued} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        RESERVATION_IS_FINALLY_ISSUED: fieldBuilder.buildEdmTypeField(
          'ReservationIsFinallyIssued',
          'Edm.Boolean',
          true
        ),
        /**
         * Static representation of the {@link specialStockIdfgSalesOrder} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SPECIAL_STOCK_IDFG_SALES_ORDER: fieldBuilder.buildEdmTypeField(
          'SpecialStockIdfgSalesOrder',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link specialStockIdfgSalesOrderItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SPECIAL_STOCK_IDFG_SALES_ORDER_ITEM: fieldBuilder.buildEdmTypeField(
          'SpecialStockIdfgSalesOrderItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link specialStockIdfgWbsElement} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SPECIAL_STOCK_IDFG_WBS_ELEMENT: fieldBuilder.buildEdmTypeField(
          'SpecialStockIdfgWBSElement',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link isAutomaticallyCreated} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        IS_AUTOMATICALLY_CREATED: fieldBuilder.buildEdmTypeField(
          'IsAutomaticallyCreated',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialDocumentLine} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_LINE: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentLine',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialDocumentParentLine} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_PARENT_LINE: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentParentLine',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link hierarchyNodeLevel} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        HIERARCHY_NODE_LEVEL: fieldBuilder.buildEdmTypeField(
          'HierarchyNodeLevel',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsMovementIsCancelled} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_MOVEMENT_IS_CANCELLED: fieldBuilder.buildEdmTypeField(
          'GoodsMovementIsCancelled',
          'Edm.Boolean',
          true
        ),
        /**
         * Static representation of the {@link reversedMaterialDocumentYear} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REVERSED_MATERIAL_DOCUMENT_YEAR: fieldBuilder.buildEdmTypeField(
          'ReversedMaterialDocumentYear',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link reversedMaterialDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REVERSED_MATERIAL_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'ReversedMaterialDocument',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link reversedMaterialDocumentItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REVERSED_MATERIAL_DOCUMENT_ITEM: fieldBuilder.buildEdmTypeField(
          'ReversedMaterialDocumentItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link referenceDocumentFiscalYear} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REFERENCE_DOCUMENT_FISCAL_YEAR: fieldBuilder.buildEdmTypeField(
          'ReferenceDocumentFiscalYear',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link invtryMgmtRefDocumentItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVTRY_MGMT_REF_DOCUMENT_ITEM: fieldBuilder.buildEdmTypeField(
          'InvtryMgmtRefDocumentItem',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link invtryMgmtReferenceDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVTRY_MGMT_REFERENCE_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'InvtryMgmtReferenceDocument',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialDocumentPostingType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_POSTING_TYPE: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentPostingType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link inventoryUsabilityCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVENTORY_USABILITY_CODE: fieldBuilder.buildEdmTypeField(
          'InventoryUsabilityCode',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link ewmWarehouse} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EWM_WAREHOUSE: fieldBuilder.buildEdmTypeField(
          'EWMWarehouse',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link ewmStorageBin} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EWM_STORAGE_BIN: fieldBuilder.buildEdmTypeField(
          'EWMStorageBin',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link debitCreditCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DEBIT_CREDIT_CODE: fieldBuilder.buildEdmTypeField(
          'DebitCreditCode',
          'Edm.String',
          true
        ),
        ...this.navigationPropertyFields,
        /**
         *
         * All fields selector.
         */
        ALL_FIELDS: new AllFields('*', MaterialDocumentItem)
      };
    }

    return this._schema;
  }
}
