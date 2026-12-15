import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryDate: {
      displayName: 'DeliveryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    format: {
      displayName: 'Format';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holdingId: {
      displayName: 'HoldingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseScope: {
      displayName: 'LicenseScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recipientName: {
      displayName: 'RecipientName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workId: {
      displayName: 'WorkId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Logs an outbound delivery of a work artifact to a recipient, linking it to the relevant rights holding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly format: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly recipientName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs an outbound delivery of a work artifact to a recipient, linking it to the relevant rights holding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs an outbound delivery of a work artifact to a recipient, linking it to the relevant rights holding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveryDate
 * @param {ActionParam.PrimitiveType<"string">} deliveryId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} format
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [holdingId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [licenseScope]
 * @param {ActionParam.PrimitiveType<"string">} recipientName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workId]
 */
export interface recordDelivery extends ActionDefinition<recordDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDelivery';
    description: 'Logs an outbound delivery of a work artifact to a recipient, linking it to the relevant rights holding.';
    displayName: 'Record Delivery';
    modifiedEntities: {
      SakkyokukaDelivery: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDelivery.ParamsDefinition;
    rid: 'ri.action.record-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-delivery';

    signatures: recordDelivery.Signatures;
  };
  apiName: 'recordDelivery';
  type: 'action';
  unsanitizedApiName: 'record-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDelivery: recordDelivery = {
  apiName: 'recordDelivery',
  type: 'action',
  unsanitizedApiName: 'record-delivery',
  osdkMetadata: $osdkMetadata,
};
