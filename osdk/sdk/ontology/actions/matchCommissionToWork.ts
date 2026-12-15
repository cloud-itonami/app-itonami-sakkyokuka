import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace matchCommissionToWork {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    commissionId: {
      displayName: 'CommissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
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
    requestedRights: {
      displayName: 'RequestedRights';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requesterName: {
      displayName: 'RequesterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Attempts to match an incoming commission against available works and rights holdings, updating commission status.
   */
  export interface Params {
    readonly budgetAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly commissionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedRights: ActionParam.PrimitiveType<'string'>;

    readonly requesterName: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempts to match an incoming commission against available works and rights holdings, updating commission status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: matchCommissionToWork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<matchCommissionToWork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempts to match an incoming commission against available works and rights holdings, updating commission status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [budgetAmount]
 * @param {ActionParam.PrimitiveType<"string">} commissionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadline
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} requestedRights
 * @param {ActionParam.PrimitiveType<"string">} requesterName
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface matchCommissionToWork extends ActionDefinition<matchCommissionToWork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'matchCommissionToWork';
    description: 'Attempts to match an incoming commission against available works and rights holdings, updating commission status.';
    displayName: 'Match Commission to Work';
    modifiedEntities: {
      SakkyokukaCommission: {
        created: true;
        modified: false;
      };
    };
    parameters: matchCommissionToWork.ParamsDefinition;
    rid: 'ri.action.match-commission-to-work';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'match-commission-to-work';

    signatures: matchCommissionToWork.Signatures;
  };
  apiName: 'matchCommissionToWork';
  type: 'action';
  unsanitizedApiName: 'match-commission-to-work';
  osdkMetadata: typeof $osdkMetadata;
}

export const matchCommissionToWork: matchCommissionToWork = {
  apiName: 'matchCommissionToWork',
  type: 'action',
  unsanitizedApiName: 'match-commission-to-work',
  osdkMetadata: $osdkMetadata,
};
