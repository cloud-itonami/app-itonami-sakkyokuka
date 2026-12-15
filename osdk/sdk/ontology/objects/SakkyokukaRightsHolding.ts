import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SakkyokukaWork } from './SakkyokukaWork.js';
import type { SakkyokukaDelivery } from './SakkyokukaDelivery.js';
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

export namespace SakkyokukaRightsHolding {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'holdingId'
    | 'isExclusive'
    | 'rightType'
    | 'startDate'
    | 'territory'
    | 'updatedAt'
    | 'validationDigest'
    | 'workId';

  export interface Links {
    readonly coveredDeliveries: SakkyokukaDelivery.ObjectSet;
    readonly parentWork: $SingleLinkAccessor<SakkyokukaWork>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndDate'
     */
    readonly endDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'HoldingId'
     */
    readonly holdingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsExclusive'
     */
    readonly isExclusive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RightType'
     */
    readonly rightType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartDate'
     */
    readonly startDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Territory'
     */
    readonly territory: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkId'
     */
    readonly workId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SakkyokukaRightsHolding, SakkyokukaRightsHolding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaRightsHolding.Props = keyof SakkyokukaRightsHolding.Props,
  > = $Osdk.Instance<SakkyokukaRightsHolding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaRightsHolding.Props = keyof SakkyokukaRightsHolding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SakkyokukaRightsHolding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SakkyokukaRightsHolding';
  primaryKeyApiName: 'holdingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SakkyokukaRightsHolding.ObjectSet;
    props: SakkyokukaRightsHolding.Props;
    linksType: SakkyokukaRightsHolding.Links;
    strictProps: SakkyokukaRightsHolding.StrictProps;
    requiredProps: 'holdingId';
    apiName: 'SakkyokukaRightsHolding';
    description: 'A specific right the studio holds over a work, including scope, territory, and exclusivity terms.';
    displayName: 'Rights Holding';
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
      coveredDeliveries: $ObjectMetadata.Link<SakkyokukaDelivery, true>;
      parentWork: $ObjectMetadata.Link<SakkyokukaWork, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'holdingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndDate'
       */
      endDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HoldingId'
       */
      holdingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsExclusive'
       */
      isExclusive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RightType'
       */
      rightType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartDate'
       */
      startDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Territory'
       */
      territory: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkId'
       */
      workId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SakkyokukaRightsHolding';
    status: 'ACTIVE';
    titleProperty: 'holdingId';
    type: 'object';
    visibility: undefined;
  };
}

export const SakkyokukaRightsHolding = {
  type: 'object',
  apiName: 'SakkyokukaRightsHolding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'holdingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SakkyokukaRightsHolding',
  },
} satisfies SakkyokukaRightsHolding & { internalDoNotUseMetadata: { rid: string } } as SakkyokukaRightsHolding;
