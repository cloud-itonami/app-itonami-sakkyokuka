import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SakkyokukaRightsHolding } from './SakkyokukaRightsHolding.js';
import type { SakkyokukaDelivery } from './SakkyokukaDelivery.js';
import type { SakkyokukaCommission } from './SakkyokukaCommission.js';
import type { SakkyokukaStudioSession } from './SakkyokukaStudioSession.js';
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

export namespace SakkyokukaWork {
  export type PropertyKeys =
    | 'commissionId'
    | 'createdAt'
    | 'creationDate'
    | 'durationSeconds'
    | 'egressPermitted'
    | 'executionMode'
    | 'genre'
    | 'governanceStatus'
    | 'isRegistered'
    | 'title'
    | 'updatedAt'
    | 'validationDigest'
    | 'workId';

  export interface Links {
    readonly deliveries: SakkyokukaDelivery.ObjectSet;
    readonly rightsHoldings: SakkyokukaRightsHolding.ObjectSet;
    readonly sourceCommission: $SingleLinkAccessor<SakkyokukaCommission>;
    readonly studioSessions: SakkyokukaStudioSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionId'
     */
    readonly commissionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreationDate'
     */
    readonly creationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationSeconds'
     */
    readonly durationSeconds: $PropType['integer'] | undefined;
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
     *   display name: 'Genre'
     */
    readonly genre: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRegistered'
     */
    readonly isRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
    readonly workId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SakkyokukaWork, SakkyokukaWork.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaWork.Props = keyof SakkyokukaWork.Props,
  > = $Osdk.Instance<SakkyokukaWork, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SakkyokukaWork.Props = keyof SakkyokukaWork.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SakkyokukaWork extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SakkyokukaWork';
  primaryKeyApiName: 'workId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SakkyokukaWork.ObjectSet;
    props: SakkyokukaWork.Props;
    linksType: SakkyokukaWork.Links;
    strictProps: SakkyokukaWork.StrictProps;
    requiredProps: 'workId';
    apiName: 'SakkyokukaWork';
    description: 'A musical work registered in the studio ledger (works.edn), representing a composition or arrangement owned or managed by the studio.';
    displayName: 'Sakkyokuka Work';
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
      deliveries: $ObjectMetadata.Link<SakkyokukaDelivery, true>;
      rightsHoldings: $ObjectMetadata.Link<SakkyokukaRightsHolding, true>;
      sourceCommission: $ObjectMetadata.Link<SakkyokukaCommission, false>;
      studioSessions: $ObjectMetadata.Link<SakkyokukaStudioSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionId'
       */
      commissionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreationDate'
       */
      creationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationSeconds'
       */
      durationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'Genre'
       */
      genre: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRegistered'
       */
      isRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
      workId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.SakkyokukaWork';
    status: 'ACTIVE';
    titleProperty: 'workId';
    type: 'object';
    visibility: undefined;
  };
}

export const SakkyokukaWork = {
  type: 'object',
  apiName: 'SakkyokukaWork',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SakkyokukaWork',
  },
} satisfies SakkyokukaWork & { internalDoNotUseMetadata: { rid: string } } as SakkyokukaWork;
