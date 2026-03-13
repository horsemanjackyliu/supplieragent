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
import type { SerialNumberMaterialDocumentApi } from './SerialNumberMaterialDocumentApi';

/**
 * This class represents the entity "A_SerialNumberMaterialDocument" of service "API_MATERIAL_DOCUMENT_SRV".
 */
export class SerialNumberMaterialDocument<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements SerialNumberMaterialDocumentType<T>
{
  /**
   * Technical entity name for SerialNumberMaterialDocument.
   */
  static override _entityName = 'A_SerialNumberMaterialDocument';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV';
  /**
   * All key fields of the SerialNumberMaterialDocument entity.
   */
  static _keys = [
    'Material',
    'SerialNumber',
    'MaterialDocument',
    'MaterialDocumentItem',
    'MaterialDocumentYear'
  ];
  /**
   * Material Number.
   * Maximum length: 40.
   */
  declare material: DeserializedType<T, 'Edm.String'>;
  /**
   * Serial Number.
   * Maximum length: 18.
   */
  declare serialNumber: DeserializedType<T, 'Edm.String'>;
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
   * Material Document Year.
   * Maximum length: 4.
   */
  declare materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  /**
   * Manufacturer's Serial Number.
   * Maximum length: 30.
   * @nullable
   */
  declare manufacturerSerialNumber?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Indicator: Recursive serial numbers.
   * Maximum length: 1.
   * @nullable
   */
  declare serialNumberIsRecursive?: DeserializedType<T, 'Edm.String'> | null;

  constructor(_entityApi: SerialNumberMaterialDocumentApi<T>) {
    super(_entityApi);
  }
}

export interface SerialNumberMaterialDocumentType<
  T extends DeSerializers = DefaultDeSerializers
> {
  material: DeserializedType<T, 'Edm.String'>;
  serialNumber: DeserializedType<T, 'Edm.String'>;
  materialDocument: DeserializedType<T, 'Edm.String'>;
  materialDocumentItem: DeserializedType<T, 'Edm.String'>;
  materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  manufacturerSerialNumber?: DeserializedType<T, 'Edm.String'> | null;
  serialNumberIsRecursive?: DeserializedType<T, 'Edm.String'> | null;
}
