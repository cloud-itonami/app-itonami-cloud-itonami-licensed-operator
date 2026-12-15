import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCatalogFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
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
    factText: {
      displayName: 'FactText';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorId: {
      displayName: 'SectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCitation: {
      displayName: 'SourceCitation';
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
   * Adds a new regulatory fact to the jurisdiction-fact catalog for a given jurisdiction and sector.
   */
  export interface Params {
    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factText: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly sectorId: ActionParam.PrimitiveType<'string'>;

    readonly sourceCitation?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new regulatory fact to the jurisdiction-fact catalog for a given jurisdiction and sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCatalogFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCatalogFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new regulatory fact to the jurisdiction-fact catalog for a given jurisdiction and sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factText
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} sectorId
 * @param {ActionParam.PrimitiveType<"string">} [sourceCitation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCatalogFact extends ActionDefinition<registerCatalogFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCatalogFact';
    description: 'Adds a new regulatory fact to the jurisdiction-fact catalog for a given jurisdiction and sector.';
    displayName: 'Register Catalog Fact';
    modifiedEntities: {
      CatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCatalogFact.ParamsDefinition;
    rid: 'ri.action.register-catalog-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-catalog-fact';

    signatures: registerCatalogFact.Signatures;
  };
  apiName: 'registerCatalogFact';
  type: 'action';
  unsanitizedApiName: 'register-catalog-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCatalogFact: registerCatalogFact = {
  apiName: 'registerCatalogFact',
  type: 'action',
  unsanitizedApiName: 'register-catalog-fact',
  osdkMetadata: $osdkMetadata,
};
