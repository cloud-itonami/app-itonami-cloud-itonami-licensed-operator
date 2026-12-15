import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SectorProfile } from './SectorProfile.js';
import type { LicenseeRecord } from './LicenseeRecord.js';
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

export namespace CatalogEntry {
  export type PropertyKeys =
    | 'catalogEntryId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'factText'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'sectorId'
    | 'sourceCitation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly licenseeRecords: LicenseeRecord.ObjectSet;
    readonly sectorProfiles: SectorProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'];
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactText'
     */
    readonly factText: $PropType['string'] | undefined;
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
     *   display name: 'SectorId'
     */
    readonly sectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCitation'
     */
    readonly sourceCitation: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CatalogEntry, CatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogEntry.Props = keyof CatalogEntry.Props,
  > = $Osdk.Instance<CatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CatalogEntry.Props = keyof CatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CatalogEntry';
  primaryKeyApiName: 'catalogEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CatalogEntry.ObjectSet;
    props: CatalogEntry.Props;
    linksType: CatalogEntry.Links;
    strictProps: CatalogEntry.StrictProps;
    requiredProps: 'catalogEntryId';
    apiName: 'CatalogEntry';
    description: 'An entry in the jurisdiction-fact catalog mapping known regulatory facts for a given jurisdiction and sector.';
    displayName: 'Catalog Entry';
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
      licenseeRecords: $ObjectMetadata.Link<LicenseeRecord, true>;
      sectorProfiles: $ObjectMetadata.Link<SectorProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'catalogEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactText'
       */
      factText: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'SectorId'
       */
      sectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCitation'
       */
      sourceCitation: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'catalogEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const CatalogEntry = {
  type: 'object',
  apiName: 'CatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'catalogEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CatalogEntry',
  },
} satisfies CatalogEntry & { internalDoNotUseMetadata: { rid: string } } as CatalogEntry;
