import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SakkyokukaWork } from './SakkyokukaWork.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SakkyokukaCommission {
  export type PropertyKeys =
    | 'budgetAmount'
    | 'commissionId'
    | 'createdAt'
    | 'deadline'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'requestedRights'
    | 'requesterName'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly targetedWorks: SakkyokukaWork.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BudgetAmount'
     */
    readonly budgetAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommissionId'
     */
    readonly commissionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Deadline'
     */
    readonly deadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedRights'
     */
    readonly requestedRights: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequesterName'
     */
    readonly requesterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SakkyokukaCommission, SakkyokukaCommission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaCommission.Props = keyof SakkyokukaCommission.Props,
  > = $Osdk.Instance<SakkyokukaCommission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaCommission.Props = keyof SakkyokukaCommission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SakkyokukaCommission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SakkyokukaCommission';
  primaryKeyApiName: 'commissionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SakkyokukaCommission.ObjectSet;
    props: SakkyokukaCommission.Props;
    linksType: SakkyokukaCommission.Links;
    strictProps: SakkyokukaCommission.StrictProps;
    requiredProps: 'commissionId';
    apiName: 'SakkyokukaCommission';
    description: "An incoming commission request that must be matched against the studio's rights holdings and work catalog.";
    displayName: 'Commission Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      targetedWorks: $ObjectMetadata.Link<SakkyokukaWork, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commissionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BudgetAmount'
       */
      budgetAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommissionId'
       */
      commissionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Deadline'
       */
      deadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedRights'
       */
      requestedRights: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequesterName'
       */
      requesterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SakkyokukaCommission';
    status: 'ACTIVE';
    titleProperty: 'commissionId';
    type: 'object';
    visibility: undefined;
  };
}

export const SakkyokukaCommission = {
  type: 'object',
  apiName: 'SakkyokukaCommission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commissionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SakkyokukaCommission',
  },
} satisfies SakkyokukaCommission & { internalDoNotUseMetadata: { rid: string } } as SakkyokukaCommission;
