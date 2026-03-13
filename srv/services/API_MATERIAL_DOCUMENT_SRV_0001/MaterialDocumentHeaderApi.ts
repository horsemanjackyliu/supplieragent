/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { MaterialDocumentHeader } from './MaterialDocumentHeader';
import { MaterialDocumentHeaderRequestBuilder } from './MaterialDocumentHeaderRequestBuilder';
import { MaterialDocumentItemApi } from './MaterialDocumentItemApi';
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
  Time,
  OrderableEdmTypeField,
  Link
} from '@sap-cloud-sdk/odata-v2';
export class MaterialDocumentHeaderApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<MaterialDocumentHeader<DeSerializersT>, DeSerializersT> {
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
  ): MaterialDocumentHeaderApi<DeSerializersT> {
    return new MaterialDocumentHeaderApi(deSerializers);
  }

  private navigationPropertyFields!: {
    /**
     * Static representation of the one-to-many navigation property {@link toMaterialDocumentItem} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_MATERIAL_DOCUMENT_ITEM: Link<
      MaterialDocumentHeader<DeSerializersT>,
      DeSerializersT,
      MaterialDocumentItemApi<DeSerializersT>
    >;
  };

  _addNavigationProperties(
    linkedApis: [MaterialDocumentItemApi<DeSerializersT>]
  ): this {
    this.navigationPropertyFields = {
      TO_MATERIAL_DOCUMENT_ITEM: new Link(
        'to_MaterialDocumentItem',
        this,
        linkedApis[0]
      )
    };
    return this;
  }

  entityConstructor = MaterialDocumentHeader;

  requestBuilder(): MaterialDocumentHeaderRequestBuilder<DeSerializersT> {
    return new MaterialDocumentHeaderRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<
    MaterialDocumentHeader<DeSerializersT>,
    DeSerializersT
  > {
    return entityBuilder<
      MaterialDocumentHeader<DeSerializersT>,
      DeSerializersT
    >(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<
    MaterialDocumentHeader<DeSerializersT>,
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
    typeof MaterialDocumentHeader,
    DeSerializersT
  >;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(
        MaterialDocumentHeader,
        this.deSerializers
      );
    }
    return this._fieldBuilder;
  }

  private _schema?: {
    MATERIAL_DOCUMENT_YEAR: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    INVENTORY_TRANSACTION_TYPE: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    DOCUMENT_DATE: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.DateTime',
      true,
      true
    >;
    POSTING_DATE: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.DateTime',
      true,
      true
    >;
    CREATION_DATE: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.DateTime',
      true,
      true
    >;
    CREATION_TIME: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Time',
      true,
      true
    >;
    CREATED_BY_USER: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MATERIAL_DOCUMENT_HEADER_TEXT: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    REFERENCE_DOCUMENT: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    VERSION_FOR_PRINTING_SLIP: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    MANUAL_PRINT_IS_TRIGGERED: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    CTRL_POSTG_FOR_EXT_WHSE_MGMT_SYST: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    GOODS_MOVEMENT_CODE: OrderableEdmTypeField<
      MaterialDocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    /**
     * Static representation of the one-to-many navigation property {@link toMaterialDocumentItem} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    TO_MATERIAL_DOCUMENT_ITEM: Link<
      MaterialDocumentHeader<DeSerializersT>,
      DeSerializersT,
      MaterialDocumentItemApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<MaterialDocumentHeader<DeSerializers>>;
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
         * Static representation of the {@link inventoryTransactionType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        INVENTORY_TRANSACTION_TYPE: fieldBuilder.buildEdmTypeField(
          'InventoryTransactionType',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link documentDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DOCUMENT_DATE: fieldBuilder.buildEdmTypeField(
          'DocumentDate',
          'Edm.DateTime',
          true
        ),
        /**
         * Static representation of the {@link postingDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        POSTING_DATE: fieldBuilder.buildEdmTypeField(
          'PostingDate',
          'Edm.DateTime',
          true
        ),
        /**
         * Static representation of the {@link creationDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATION_DATE: fieldBuilder.buildEdmTypeField(
          'CreationDate',
          'Edm.DateTime',
          true
        ),
        /**
         * Static representation of the {@link creationTime} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATION_TIME: fieldBuilder.buildEdmTypeField(
          'CreationTime',
          'Edm.Time',
          true
        ),
        /**
         * Static representation of the {@link createdByUser} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATED_BY_USER: fieldBuilder.buildEdmTypeField(
          'CreatedByUser',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link materialDocumentHeaderText} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_HEADER_TEXT: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentHeaderText',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link referenceDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REFERENCE_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'ReferenceDocument',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link versionForPrintingSlip} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        VERSION_FOR_PRINTING_SLIP: fieldBuilder.buildEdmTypeField(
          'VersionForPrintingSlip',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link manualPrintIsTriggered} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MANUAL_PRINT_IS_TRIGGERED: fieldBuilder.buildEdmTypeField(
          'ManualPrintIsTriggered',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link ctrlPostgForExtWhseMgmtSyst} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CTRL_POSTG_FOR_EXT_WHSE_MGMT_SYST: fieldBuilder.buildEdmTypeField(
          'CtrlPostgForExtWhseMgmtSyst',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link goodsMovementCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GOODS_MOVEMENT_CODE: fieldBuilder.buildEdmTypeField(
          'GoodsMovementCode',
          'Edm.String',
          true
        ),
        ...this.navigationPropertyFields,
        /**
         *
         * All fields selector.
         */
        ALL_FIELDS: new AllFields('*', MaterialDocumentHeader)
      };
    }

    return this._schema;
  }
}
