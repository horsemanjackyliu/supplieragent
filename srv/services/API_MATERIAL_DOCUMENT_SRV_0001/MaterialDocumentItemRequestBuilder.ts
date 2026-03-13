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
import { MaterialDocumentItem } from './MaterialDocumentItem';

/**
 * Request builder class for operations supported on the {@link MaterialDocumentItem} entity.
 */
export class MaterialDocumentItemRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<MaterialDocumentItem<T>, T> {
  /**
   * Returns a request builder for querying all `MaterialDocumentItem` entities.
   * @returns A request builder for creating requests to retrieve all `MaterialDocumentItem` entities.
   */
  getAll(): GetAllRequestBuilder<MaterialDocumentItem<T>, T> {
    return new GetAllRequestBuilder<MaterialDocumentItem<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for retrieving one `MaterialDocumentItem` entity based on its keys.
   * @param materialDocumentYear Key property. See {@link MaterialDocumentItem.materialDocumentYear}.
   * @param materialDocument Key property. See {@link MaterialDocumentItem.materialDocument}.
   * @param materialDocumentItem Key property. See {@link MaterialDocumentItem.materialDocumentItem}.
   * @returns A request builder for creating requests to retrieve one `MaterialDocumentItem` entity based on its keys.
   */
  getByKey(
    materialDocumentYear: DeserializedType<T, 'Edm.String'>,
    materialDocument: DeserializedType<T, 'Edm.String'>,
    materialDocumentItem: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<MaterialDocumentItem<T>, T> {
    return new GetByKeyRequestBuilder<MaterialDocumentItem<T>, T>(
      this.entityApi,
      {
        MaterialDocumentYear: materialDocumentYear,
        MaterialDocument: materialDocument,
        MaterialDocumentItem: materialDocumentItem
      }
    );
  }
}
