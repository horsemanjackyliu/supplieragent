/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { SerialNumberMaterialDocument } from './SerialNumberMaterialDocument';
import { SerialNumberMaterialDocumentRequestBuilder } from './SerialNumberMaterialDocumentRequestBuilder';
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
  OrderableEdmTypeField
} from '@sap-cloud-sdk/odata-v2';
export class SerialNumberMaterialDocumentApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<
  SerialNumberMaterialDocument<DeSerializersT>,
  DeSerializersT
> {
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
  ): SerialNumberMaterialDocumentApi<DeSerializersT> {
    return new SerialNumberMaterialDocumentApi(deSerializers);
  }

  private navigationPropertyFields!: {};

  _addNavigationProperties(linkedApis: []): this {
    this.navigationPropertyFields = {};
    return this;
  }

  entityConstructor = SerialNumberMaterialDocument;

  requestBuilder(): SerialNumberMaterialDocumentRequestBuilder<DeSerializersT> {
    return new SerialNumberMaterialDocumentRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<
    SerialNumberMaterialDocument<DeSerializersT>,
    DeSerializersT
  > {
    return entityBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<
    SerialNumberMaterialDocument<DeSerializersT>,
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
    typeof SerialNumberMaterialDocument,
    DeSerializersT
  >;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(
        SerialNumberMaterialDocument,
        this.deSerializers
      );
    }
    return this._fieldBuilder;
  }

  private _schema?: {
    MATERIAL: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SERIAL_NUMBER: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT_ITEM: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MATERIAL_DOCUMENT_YEAR: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    MANUFACTURER_SERIAL_NUMBER: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    SERIAL_NUMBER_IS_RECURSIVE: OrderableEdmTypeField<
      SerialNumberMaterialDocument<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      true,
      true
    >;
    ALL_FIELDS: AllFields<SerialNumberMaterialDocument<DeSerializers>>;
  };

  get schema() {
    if (!this._schema) {
      const fieldBuilder = this.fieldBuilder;
      this._schema = {
        /**
         * Static representation of the {@link material} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL: fieldBuilder.buildEdmTypeField(
          'Material',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link serialNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SERIAL_NUMBER: fieldBuilder.buildEdmTypeField(
          'SerialNumber',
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
         * Static representation of the {@link materialDocumentYear} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MATERIAL_DOCUMENT_YEAR: fieldBuilder.buildEdmTypeField(
          'MaterialDocumentYear',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link manufacturerSerialNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        MANUFACTURER_SERIAL_NUMBER: fieldBuilder.buildEdmTypeField(
          'ManufacturerSerialNumber',
          'Edm.String',
          true
        ),
        /**
         * Static representation of the {@link serialNumberIsRecursive} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SERIAL_NUMBER_IS_RECURSIVE: fieldBuilder.buildEdmTypeField(
          'SerialNumberIsRecursive',
          'Edm.String',
          true
        ),
        ...this.navigationPropertyFields,
        /**
         *
         * All fields selector.
         */
        ALL_FIELDS: new AllFields('*', SerialNumberMaterialDocument)
      };
    }

    return this._schema;
  }
}
