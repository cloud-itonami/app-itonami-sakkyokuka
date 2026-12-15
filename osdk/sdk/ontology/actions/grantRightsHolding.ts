import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantRightsHolding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
      nullable: false;
      type: 'string';
    };
    isExclusive: {
      displayName: 'IsExclusive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rightType: {
      displayName: 'RightType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    territory: {
      displayName: 'Territory';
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
   * Records a new rights holding against an existing work, specifying scope, territory, and exclusivity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdingId: ActionParam.PrimitiveType<'string'>;

    readonly isExclusive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rightType: ActionParam.PrimitiveType<'string'>;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly territory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new rights holding against an existing work, specifying scope, territory, and exclusivity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantRightsHolding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantRightsHolding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new rights holding against an existing work, specifying scope, territory, and exclusivity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holdingId
 * @param {ActionParam.PrimitiveType<"boolean">} [isExclusive]
 * @param {ActionParam.PrimitiveType<"string">} rightType
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"string">} territory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workId]
 */
export interface grantRightsHolding extends ActionDefinition<grantRightsHolding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantRightsHolding';
    description: 'Records a new rights holding against an existing work, specifying scope, territory, and exclusivity.';
    displayName: 'Grant Rights Holding';
    modifiedEntities: {
      SakkyokukaRightsHolding: {
        created: true;
        modified: false;
      };
    };
    parameters: grantRightsHolding.ParamsDefinition;
    rid: 'ri.action.grant-rights-holding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-rights-holding';

    signatures: grantRightsHolding.Signatures;
  };
  apiName: 'grantRightsHolding';
  type: 'action';
  unsanitizedApiName: 'grant-rights-holding';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantRightsHolding: grantRightsHolding = {
  apiName: 'grantRightsHolding',
  type: 'action',
  unsanitizedApiName: 'grant-rights-holding',
  osdkMetadata: $osdkMetadata,
};
