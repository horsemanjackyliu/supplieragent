/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { MaterialDocumentHeaderApi } from './MaterialDocumentHeaderApi';
import { MaterialDocumentItemApi } from './MaterialDocumentItemApi';
import { SerialNumberMaterialDocumentApi } from './SerialNumberMaterialDocumentApi';
import {
  cancel,
  cancelItem,
  CancelParameters,
  CancelItemParameters
} from './operations';
import { BigNumber } from 'bignumber.js';
import { Moment } from 'moment';
import {
  defaultDeSerializers,
  DeSerializers,
  DefaultDeSerializers,
  mergeDefaultDeSerializersWith,
  Time
} from '@sap-cloud-sdk/odata-v2';
import { batch, changeset } from './BatchRequest';

export function apiMaterialDocumentSrv0001<
  BinaryT = string,
  BooleanT = boolean,
  ByteT = number,
  DecimalT = BigNumber,
  DoubleT = number,
  FloatT = number,
  Int16T = number,
  Int32T = number,
  Int64T = BigNumber,
  GuidT = string,
  SByteT = number,
  SingleT = number,
  StringT = string,
  AnyT = any,
  DateTimeOffsetT = Moment,
  DateTimeT = Moment,
  TimeT = Time
>(
  deSerializers: Partial<
    DeSerializers<
      BinaryT,
      BooleanT,
      ByteT,
      DecimalT,
      DoubleT,
      FloatT,
      Int16T,
      Int32T,
      Int64T,
      GuidT,
      SByteT,
      SingleT,
      StringT,
      AnyT,
      DateTimeOffsetT,
      DateTimeT,
      TimeT
    >
  > = defaultDeSerializers as any
): ApiMaterialDocumentSrv0001<
  DeSerializers<
    BinaryT,
    BooleanT,
    ByteT,
    DecimalT,
    DoubleT,
    FloatT,
    Int16T,
    Int32T,
    Int64T,
    GuidT,
    SByteT,
    SingleT,
    StringT,
    AnyT,
    DateTimeOffsetT,
    DateTimeT,
    TimeT
  >
> {
  return new ApiMaterialDocumentSrv0001(
    mergeDefaultDeSerializersWith(deSerializers)
  );
}
class ApiMaterialDocumentSrv0001<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> {
  private apis: Record<string, any> = {};
  private deSerializers: DeSerializersT;

  constructor(deSerializers: DeSerializersT) {
    this.deSerializers = deSerializers;
  }

  private initApi(key: string, entityApi: any): any {
    if (!this.apis[key]) {
      this.apis[key] = entityApi._privateFactory(this.deSerializers);
    }
    return this.apis[key];
  }

  get materialDocumentHeaderApi(): MaterialDocumentHeaderApi<DeSerializersT> {
    const api = this.initApi(
      'materialDocumentHeaderApi',
      MaterialDocumentHeaderApi
    );
    const linkedApis = [
      this.initApi('materialDocumentItemApi', MaterialDocumentItemApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get materialDocumentItemApi(): MaterialDocumentItemApi<DeSerializersT> {
    const api = this.initApi(
      'materialDocumentItemApi',
      MaterialDocumentItemApi
    );
    const linkedApis = [
      this.initApi('materialDocumentHeaderApi', MaterialDocumentHeaderApi),
      this.initApi(
        'serialNumberMaterialDocumentApi',
        SerialNumberMaterialDocumentApi
      )
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get serialNumberMaterialDocumentApi(): SerialNumberMaterialDocumentApi<DeSerializersT> {
    return this.initApi(
      'serialNumberMaterialDocumentApi',
      SerialNumberMaterialDocumentApi
    );
  }

  get operations() {
    return {
      cancel: (parameter: CancelParameters<DeSerializersT>) =>
        cancel(parameter, this.deSerializers),
      cancelItem: (parameter: CancelItemParameters<DeSerializersT>) =>
        cancelItem(parameter, this.deSerializers)
    };
  }

  get batch(): typeof batch {
    return batch;
  }

  get changeset(): typeof changeset {
    return changeset;
  }
}
