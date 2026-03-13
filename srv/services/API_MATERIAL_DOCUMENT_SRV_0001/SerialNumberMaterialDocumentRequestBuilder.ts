/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  DeSerializers,
  DefaultDeSerializers,
  DeserializedType,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  RequestBuilder
} from '@sap-cloud-sdk/odata-v2';
import { SerialNumberMaterialDocument } from './SerialNumberMaterialDocument';

/**
 * Request builder class for operations supported on the {@link SerialNumberMaterialDocument} entity.
 */
export class SerialNumberMaterialDocumentRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<SerialNumberMaterialDocument<T>, T> {
  /**
   * Returns a request builder for querying all `SerialNumberMaterialDocument` entities.
   * @returns A request builder for creating requests to retrieve all `SerialNumberMaterialDocument` entities.
   */
  getAll(): GetAllRequestBuilder<SerialNumberMaterialDocument<T>, T> {
    return new GetAllRequestBuilder<SerialNumberMaterialDocument<T>, T>(
      this.entityApi
    );
  }

  /**
   * Returns a request builder for retrieving one `SerialNumberMaterialDocument` entity based on its keys.
   * @param material Key property. See {@link SerialNumberMaterialDocument.material}.
   * @param serialNumber Key property. See {@link SerialNumberMaterialDocument.serialNumber}.
   * @param materialDocument Key property. See {@link SerialNumberMaterialDocument.materialDocument}.
   * @param materialDocumentItem Key property. See {@link SerialNumberMaterialDocument.materialDocumentItem}.
   * @param materialDocumentYear Key property. See {@link SerialNumberMaterialDocument.materialDocumentYear}.
   * @returns A request builder for creating requests to retrieve one `SerialNumberMaterialDocument` entity based on its keys.
   */
  getByKey(
    material: DeserializedType<T, 'Edm.String'>,
    serialNumber: DeserializedType<T, 'Edm.String'>,
    materialDocument: DeserializedType<T, 'Edm.String'>,
    materialDocumentItem: DeserializedType<T, 'Edm.String'>,
    materialDocumentYear: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<SerialNumberMaterialDocument<T>, T> {
    return new GetByKeyRequestBuilder<SerialNumberMaterialDocument<T>, T>(
      this.entityApi,
      {
        Material: material,
        SerialNumber: serialNumber,
        MaterialDocument: materialDocument,
        MaterialDocumentItem: materialDocumentItem,
        MaterialDocumentYear: materialDocumentYear
      }
    );
  }
}
