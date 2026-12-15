import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSectorDeferralIneligible {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deferralEligible: {
      displayName: 'DeferralEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    regulatoryBody: {
      displayName: 'RegulatoryBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresNominalLicense: {
      displayName: 'RequiresNominalLicense';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sectorId: {
      displayName: 'SectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorLabel: {
      displayName: 'SectorLabel';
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
  };

  /**
   * Marks a sector profile as not eligible for deferral to a licensed third party.
   */
  export interface Params {
    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deferralEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresNominalLicense: ActionParam.PrimitiveType<'boolean'>;

    readonly sectorId: ActionParam.PrimitiveType<'string'>;

    readonly sectorLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a sector profile as not eligible for deferral to a licensed third party.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSectorDeferralIneligible.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSectorDeferralIneligible.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a sector profile as not eligible for deferral to a licensed third party.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} deferralEligible
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evaluationId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryBody]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresNominalLicense
 * @param {ActionParam.PrimitiveType<"string">} sectorId
 * @param {ActionParam.PrimitiveType<"string">} sectorLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSectorDeferralIneligible extends ActionDefinition<flagSectorDeferralIneligible.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSectorDeferralIneligible';
    description: 'Marks a sector profile as not eligible for deferral to a licensed third party.';
    displayName: 'Flag Sector Deferral Ineligible';
    modifiedEntities: {
      SectorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSectorDeferralIneligible.ParamsDefinition;
    rid: 'ri.action.flag-sector-deferral-ineligible';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-sector-deferral-ineligible';

    signatures: flagSectorDeferralIneligible.Signatures;
  };
  apiName: 'flagSectorDeferralIneligible';
  type: 'action';
  unsanitizedApiName: 'flag-sector-deferral-ineligible';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSectorDeferralIneligible: flagSectorDeferralIneligible = {
  apiName: 'flagSectorDeferralIneligible',
  type: 'action',
  unsanitizedApiName: 'flag-sector-deferral-ineligible',
  osdkMetadata: $osdkMetadata,
};
