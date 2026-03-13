/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  CreateRequestBuilder,
  DeSerializers,
  DefaultDeSerializers,
  DeserializedType,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  RequestBuilder
} from '@sap-cloud-sdk/odata-v2';
import { MaterialDocumentHeader } from './MaterialDocumentHeader';

/**
 * Request builder class for operations supported on the {@link MaterialDocumentHeader} entity.
 */
export class MaterialDocumentHeaderRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<MaterialDocumentHeader<T>, T> {
  /**
   * Returns a request builder for querying all `MaterialDocumentHeader` entities.
   * @returns A request builder for creating requests to retrieve all `MaterialDocumentHeader` entities.
   */
  getAll(): GetAllRequestBuilder<MaterialDocumentHeader<T>, T> {
    return new GetAllRequestBuilder<MaterialDocumentHeader<T>, T>(
      this.entityApi
    );
  }

  /**
   * Returns a request builder for creating a `MaterialDocumentHeader` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `MaterialDocumentHeader`.
   */
  create(
    entity: MaterialDocumentHeader<T>
  ): CreateRequestBuilder<MaterialDocumentHeader<T>, T> {
    return new CreateRequestBuilder<MaterialDocumentHeader<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for retrieving one `MaterialDocumentHeader` entity based on its keys.
   * @param materialDocumentYear Key property. See {@link MaterialDocumentHeader.materialDocumentYear}.
   * @param materialDocument Key property. See {@link MaterialDocumentHeader.materialDocument}.
   * @returns A request builder for creating requests to retrieve one `MaterialDocumentHeader` entity based on its keys.
   */
  getByKey(
    materialDocumentYear: DeserializedType<T, 'Edm.String'>,
    materialDocument: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<MaterialDocumentHeader<T>, T> {
    return new GetByKeyRequestBuilder<MaterialDocumentHeader<T>, T>(
      this.entityApi,
      {
        MaterialDocumentYear: materialDocumentYear,
        MaterialDocument: materialDocument
      }
    );
  }
}
