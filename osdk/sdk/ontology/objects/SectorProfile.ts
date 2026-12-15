import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GateEvaluation } from './GateEvaluation.js';
import type { CatalogEntry } from './CatalogEntry.js';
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

export namespace SectorProfile {
  export type PropertyKeys =
    | 'catalogEntryId'
    | 'createdAt'
    | 'deferralEligible'
    | 'egressPermitted'
    | 'evaluationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'regulatoryBody'
    | 'requiresNominalLicense'
    | 'sectorId'
    | 'sectorLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly catalogEntry: $SingleLinkAccessor<CatalogEntry>;
    readonly evaluation: $SingleLinkAccessor<GateEvaluation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeferralEligible'
     */
    readonly deferralEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationId'
     */
    readonly evaluationId: $PropType['string'] | undefined;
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
     *   display name: 'RegulatoryBody'
     */
    readonly regulatoryBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresNominalLicense'
     */
    readonly requiresNominalLicense: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SectorLabel'
     */
    readonly sectorLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SectorProfile, SectorProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SectorProfile.Props = keyof SectorProfile.Props,
  > = $Osdk.Instance<SectorProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SectorProfile.Props = keyof SectorProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SectorProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SectorProfile';
  primaryKeyApiName: 'sectorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SectorProfile.ObjectSet;
    props: SectorProfile.Props;
    linksType: SectorProfile.Links;
    strictProps: SectorProfile.StrictProps;
    requiredProps: 'sectorId';
    apiName: 'SectorProfile';
    description: 'A regulated business sector that requires a specific license or qualification for nominal operation.';
    displayName: 'Sector Profile';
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
      catalogEntry: $ObjectMetadata.Link<CatalogEntry, false>;
      evaluation: $ObjectMetadata.Link<GateEvaluation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sectorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeferralEligible'
       */
      deferralEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationId'
       */
      evaluationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RegulatoryBody'
       */
      regulatoryBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresNominalLicense'
       */
      requiresNominalLicense: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorLabel'
       */
      sectorLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SectorProfile';
    status: 'ACTIVE';
    titleProperty: 'sectorId';
    type: 'object';
    visibility: undefined;
  };
}

export const SectorProfile = {
  type: 'object',
  apiName: 'SectorProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sectorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SectorProfile',
  },
} satisfies SectorProfile & { internalDoNotUseMetadata: { rid: string } } as SectorProfile;
