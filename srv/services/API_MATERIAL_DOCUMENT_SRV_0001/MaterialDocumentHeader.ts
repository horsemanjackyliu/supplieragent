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
import type { MaterialDocumentHeaderApi } from './MaterialDocumentHeaderApi';
import {
  MaterialDocumentItem,
  MaterialDocumentItemType
} from './MaterialDocumentItem';

/**
 * This class represents the entity "A_MaterialDocumentHeader" of service "API_MATERIAL_DOCUMENT_SRV".
 */
export class MaterialDocumentHeader<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements MaterialDocumentHeaderType<T>
{
  /**
   * Technical entity name for MaterialDocumentHeader.
   */
  static override _entityName = 'A_MaterialDocumentHeader';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath =
    '/sap/opu/odata/sap/API_MATERIAL_DOCUMENT_SRV';
  /**
   * All key fields of the MaterialDocumentHeader entity.
   */
  static _keys = ['MaterialDocumentYear', 'MaterialDocument'];
  /**
   * Material Document Year.
   * Maximum length: 4.
   */
  declare materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  /**
   * Number of Material Document.
   * Maximum length: 10.
   */
  declare materialDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Transaction/Event Type.
   * Maximum length: 2.
   * @nullable
   */
  declare inventoryTransactionType?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Date in Document.
   * @nullable
   */
  declare documentDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Posting Date in the Document.
   * @nullable
   */
  declare postingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Day On Which Accounting Document Was Entered.
   * @nullable
   */
  declare creationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  /**
   * Time of Entry.
   * @nullable
   */
  declare creationTime?: DeserializedType<T, 'Edm.Time'> | null;
  /**
   * User Name.
   * Maximum length: 12.
   * @nullable
   */
  declare createdByUser?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Document Header Text.
   * Maximum length: 25.
   * @nullable
   */
  declare materialDocumentHeaderText?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Reference Document Number.
   * Maximum length: 16.
   * @nullable
   */
  declare referenceDocument?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Version for Printing GR/GI Slip.
   * Maximum length: 1.
   * @nullable
   */
  declare versionForPrintingSlip?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Print via Output Control.
   * Maximum length: 1.
   * @nullable
   */
  declare manualPrintIsTriggered?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * Control Posting for External WMS.
   * Maximum length: 1.
   * @nullable
   */
  declare ctrlPostgForExtWhseMgmtSyst?: DeserializedType<
    T,
    'Edm.String'
  > | null;
  /**
   * Goods Movement Code.
   * Maximum length: 2.
   * @nullable
   */
  declare goodsMovementCode?: DeserializedType<T, 'Edm.String'> | null;
  /**
   * One-to-many navigation property to the {@link MaterialDocumentItem} entity.
   */
  declare toMaterialDocumentItem: MaterialDocumentItem<T>[];

  constructor(_entityApi: MaterialDocumentHeaderApi<T>) {
    super(_entityApi);
  }
}

export interface MaterialDocumentHeaderType<
  T extends DeSerializers = DefaultDeSerializers
> {
  materialDocumentYear: DeserializedType<T, 'Edm.String'>;
  materialDocument: DeserializedType<T, 'Edm.String'>;
  inventoryTransactionType?: DeserializedType<T, 'Edm.String'> | null;
  documentDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  postingDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  creationDate?: DeserializedType<T, 'Edm.DateTime'> | null;
  creationTime?: DeserializedType<T, 'Edm.Time'> | null;
  createdByUser?: DeserializedType<T, 'Edm.String'> | null;
  materialDocumentHeaderText?: DeserializedType<T, 'Edm.String'> | null;
  referenceDocument?: DeserializedType<T, 'Edm.String'> | null;
  versionForPrintingSlip?: DeserializedType<T, 'Edm.String'> | null;
  manualPrintIsTriggered?: DeserializedType<T, 'Edm.String'> | null;
  ctrlPostgForExtWhseMgmtSyst?: DeserializedType<T, 'Edm.String'> | null;
  goodsMovementCode?: DeserializedType<T, 'Edm.String'> | null;
  toMaterialDocumentItem: MaterialDocumentItemType<T>[];
}
