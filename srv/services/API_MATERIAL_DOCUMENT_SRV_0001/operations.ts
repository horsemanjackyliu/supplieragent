/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { Moment } from 'moment';
import {
  transformReturnValueForEntity,
  DeSerializers,
  DefaultDeSerializers,
  defaultDeSerializers,
  OperationParameter,
  OperationRequestBuilder
} from '@sap-cloud-sdk/odata-v2';
import { apiMaterialDocumentSrv0001 } from './service';
import { MaterialDocumentHeader } from './MaterialDocumentHeader';
import { MaterialDocumentHeaderApi } from './MaterialDocumentHeaderApi';
import { MaterialDocumentItem } from './MaterialDocumentItem';
import { MaterialDocumentItemApi } from './MaterialDocumentItemApi';

/**
 * Type of the parameters to be passed to {@link cancel}.
 */
export interface CancelParameters<DeSerializersT extends DeSerializers> {
  /**
   * Material Document Year.
   */
  materialDocumentYear?: string | null;
  /**
   * Material Document.
   */
  materialDocument?: string | null;
  /**
   * Posting Date.
   */
  postingDate?: Moment | null;
}

/**
 * Cancel.
 * @param parameters - Object containing all parameters for the function.
 * @returns A request builder that allows to overwrite some of the values and execute the resulting request.
 */
export function cancel<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
>(
  parameters: CancelParameters<DeSerializersT>,
  deSerializers: DeSerializersT = defaultDeSerializers as DeSerializersT
): OperationRequestBuilder<
  DeSerializersT,
  CancelParameters<DeSerializersT>,
  MaterialDocumentHeader
> {
  const params = {
    materialDocumentYear: new OperationParameter(
      'MaterialDocumentYear',
      'Edm.String',
      parameters.materialDocumentYear
    ),
    materialDocument: new OperationParameter(
      'MaterialDocument',
      'Edm.String',
      parameters.materialDocument
    ),
    postingDate: new OperationParameter(
      'PostingDate',
      'Edm.DateTime',
      parameters.postingDate
    )
  };

  return new OperationRequestBuilder(
    'post',
    '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV',
    'Cancel',
    data =>
      transformReturnValueForEntity(
        data,
        apiMaterialDocumentSrv0001(deSerializers).materialDocumentHeaderApi
      ),
    params,
    deSerializers
  );
}

/**
 * Type of the parameters to be passed to {@link cancelItem}.
 */
export interface CancelItemParameters<DeSerializersT extends DeSerializers> {
  /**
   * Material Document Year.
   */
  materialDocumentYear?: string | null;
  /**
   * Material Document.
   */
  materialDocument?: string | null;
  /**
   * Material Document Item.
   */
  materialDocumentItem?: string | null;
  /**
   * Posting Date.
   */
  postingDate?: Moment | null;
}

/**
 * Cancel Item.
 * @param parameters - Object containing all parameters for the function.
 * @returns A request builder that allows to overwrite some of the values and execute the resulting request.
 */
export function cancelItem<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
>(
  parameters: CancelItemParameters<DeSerializersT>,
  deSerializers: DeSerializersT = defaultDeSerializers as DeSerializersT
): OperationRequestBuilder<
  DeSerializersT,
  CancelItemParameters<DeSerializersT>,
  MaterialDocumentItem
> {
  const params = {
    materialDocumentYear: new OperationParameter(
      'MaterialDocumentYear',
      'Edm.String',
      parameters.materialDocumentYear
    ),
    materialDocument: new OperationParameter(
      'MaterialDocument',
      'Edm.String',
      parameters.materialDocument
    ),
    materialDocumentItem: new OperationParameter(
      'MaterialDocumentItem',
      'Edm.String',
      parameters.materialDocumentItem
    ),
    postingDate: new OperationParameter(
      'PostingDate',
      'Edm.DateTime',
      parameters.postingDate
    )
  };

  return new OperationRequestBuilder(
    'post',
    '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV',
    'CancelItem',
    data =>
      transformReturnValueForEntity(
        data,
        apiMaterialDocumentSrv0001(deSerializers).materialDocumentItemApi
      ),
    params,
    deSerializers
  );
}

export const operations = {
  cancel,
  cancelItem
};
