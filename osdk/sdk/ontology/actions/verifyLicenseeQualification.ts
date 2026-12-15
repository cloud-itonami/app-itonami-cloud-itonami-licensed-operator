import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyLicenseeQualification {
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseeName: {
      displayName: 'LicenseeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualificationVerified: {
      displayName: 'QualificationVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Marks a licensee record as qualification-verified after independent review.
   */
  export interface Params {
    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseeName: ActionParam.PrimitiveType<'string'>;

    readonly qualificationVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a licensee record as qualification-verified after independent review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyLicenseeQualification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyLicenseeQualification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a licensee record as qualification-verified after independent review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseeName
 * @param {ActionParam.PrimitiveType<"boolean">} qualificationVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyLicenseeQualification extends ActionDefinition<verifyLicenseeQualification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyLicenseeQualification';
    description: 'Marks a licensee record as qualification-verified after independent review.';
    displayName: 'Verify Licensee Qualification';
    modifiedEntities: {
      LicenseeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyLicenseeQualification.ParamsDefinition;
    rid: 'ri.action.verify-licensee-qualification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-licensee-qualification';

    signatures: verifyLicenseeQualification.Signatures;
  };
  apiName: 'verifyLicenseeQualification';
  type: 'action';
  unsanitizedApiName: 'verify-licensee-qualification';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyLicenseeQualification: verifyLicenseeQualification = {
  apiName: 'verifyLicenseeQualification',
  type: 'action',
  unsanitizedApiName: 'verify-licensee-qualification',
  osdkMetadata: $osdkMetadata,
};
