import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LicenseeRecord } from './LicenseeRecord.js';
import type { SectorProfile } from './SectorProfile.js';
import type { DeferralVerdict } from './DeferralVerdict.js';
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

export namespace GateEvaluation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'evaluatedAt'
    | 'evaluationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'licenseeId'
    | 'passed'
    | 'sectorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly licensee: $SingleLinkAccessor<LicenseeRecord>;
    readonly sectorProfiles: SectorProfile.ObjectSet;
    readonly verdicts: DeferralVerdict.ObjectSet;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationId'
     */
    readonly evaluationId: $PropType['string'];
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
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseeId'
     */
    readonly licenseeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GateEvaluation, GateEvaluation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GateEvaluation.Props = keyof GateEvaluation.Props,
  > = $Osdk.Instance<GateEvaluation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GateEvaluation.Props = keyof GateEvaluation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GateEvaluation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GateEvaluation';
  primaryKeyApiName: 'evaluationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GateEvaluation.ObjectSet;
    props: GateEvaluation.Props;
    linksType: GateEvaluation.Links;
    strictProps: GateEvaluation.StrictProps;
    requiredProps: 'evaluationId';
    apiName: 'GateEvaluation';
    description: 'A single evaluation run of the deferral gate for a given licensee-sector-jurisdiction combination.';
    displayName: 'Gate Evaluation';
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
      licensee: $ObjectMetadata.Link<LicenseeRecord, false>;
      sectorProfiles: $ObjectMetadata.Link<SectorProfile, true>;
      verdicts: $ObjectMetadata.Link<DeferralVerdict, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evaluationId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationId'
       */
      evaluationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseeId'
       */
      licenseeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GateEvaluation';
    status: 'ACTIVE';
    titleProperty: 'evaluationId';
    type: 'object';
    visibility: undefined;
  };
}

export const GateEvaluation = {
  type: 'object',
  apiName: 'GateEvaluation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evaluationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GateEvaluation',
  },
} satisfies GateEvaluation & { internalDoNotUseMetadata: { rid: string } } as GateEvaluation;
