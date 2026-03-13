/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import {
  CreateRequestBuilder,
  DeleteRequestBuilder,
  DeSerializers,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  ODataBatchRequestBuilder,
  UpdateRequestBuilder,
  OperationRequestBuilder,
  BatchChangeSet
} from '@sap-cloud-sdk/odata-v2';
import { transformVariadicArgumentToArray } from '@sap-cloud-sdk/util';
import {
  MaterialDocumentHeader,
  MaterialDocumentItem,
  SerialNumberMaterialDocument,
  CancelParameters,
  CancelItemParameters
} from './index';

/**
 * Batch builder for operations supported on the Api Material Document Srv 0001.
 * @param requests The requests of the batch.
 * @returns A request builder for batch.
 */
export function batch<DeSerializersT extends DeSerializers>(
  ...requests: Array<
    | ReadApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  requests: Array<
    | ReadApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | ReadApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
    | Array<
        | ReadApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
        | BatchChangeSet<DeSerializersT>
      >,
  ...rest: Array<
    | ReadApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT> {
  return new ODataBatchRequestBuilder(
    defaultApiMaterialDocumentSrv0001Path,
    transformVariadicArgumentToArray(first, rest)
  );
}

/**
 * Change set constructor consists of write operations supported on the Api Material Document Srv 0001.
 * @param requests The requests of the change set.
 * @returns A change set for batch.
 */
export function changeset<DeSerializersT extends DeSerializers>(
  ...requests: Array<
    WriteApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
  >
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  requests: Array<WriteApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | WriteApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>
    | Array<WriteApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>>,
  ...rest: Array<WriteApiMaterialDocumentSrv0001RequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT> {
  return new BatchChangeSet(transformVariadicArgumentToArray(first, rest));
}

export const defaultApiMaterialDocumentSrv0001Path =
  '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV';
export type ReadApiMaterialDocumentSrv0001RequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | GetAllRequestBuilder<MaterialDocumentHeader<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<
      MaterialDocumentHeader<DeSerializersT>,
      DeSerializersT
    >
  | GetByKeyRequestBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >;
export type WriteApiMaterialDocumentSrv0001RequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | CreateRequestBuilder<MaterialDocumentHeader<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<MaterialDocumentHeader<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<MaterialDocumentHeader<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<MaterialDocumentItem<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >
  | UpdateRequestBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >
  | DeleteRequestBuilder<
      SerialNumberMaterialDocument<DeSerializersT>,
      DeSerializersT
    >
  | OperationRequestBuilder<
      DeSerializersT,
      CancelParameters<DeSerializersT>,
      MaterialDocumentHeader
    >
  | OperationRequestBuilder<
      DeSerializersT,
      CancelItemParameters<DeSerializersT>,
      MaterialDocumentItem
    >;
