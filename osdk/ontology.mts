import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-licensed-operator under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLicenseeRecord = defineObject({
  apiName: "LicenseeRecord",
  displayName: "Licensee Record",
  pluralDisplayName: "Licensee Records",
  description: "A third party that holds a valid license or qualification for a regulated sector, verified through the deferral gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseeName: str(),
    qualificationVerified: bool(),
    jurisdictionCode: str(),
    lastVerifiedAt: ts(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSectorProfile = defineObject({
  apiName: "SectorProfile",
  displayName: "Sector Profile",
  pluralDisplayName: "Sector Profiles",
  description: "A regulated business sector that requires a specific license or qualification for nominal operation.",
  primaryKeyPropertyApiName: "sectorId",
  titlePropertyApiName: "sectorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sectorId: str(),
    sectorLabel: str(),
    requiresNominalLicense: bool(),
    deferralEligible: bool(),
    regulatoryBody: str(),
    evaluationId: str(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeferralVerdict = defineObject({
  apiName: "DeferralVerdict",
  displayName: "Deferral Verdict",
  pluralDisplayName: "Deferral Verdicts",
  description: "The cited verdict produced by the gate for a specific (jurisdiction, sector) pair, indicating whether deferral is permissible.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    verdictCode: str(),
    citedAuthority: str(),
    confidenceScore: dbl(),
    evaluatedAt: ts(),
    evaluationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateEvaluation = defineObject({
  apiName: "GateEvaluation",
  displayName: "Gate Evaluation",
  pluralDisplayName: "Gate Evaluations",
  description: "A single evaluation run of the deferral gate for a given licensee-sector-jurisdiction combination.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    jurisdictionCode: str(),
    sectorId: str(),
    licenseeId: str(),
    passed: bool(),
    evaluatedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "An entry in the jurisdiction-fact catalog mapping known regulatory facts for a given jurisdiction and sector.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    jurisdictionCode: str(),
    sectorId: str(),
    factText: str(),
    sourceCitation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLicenseeEvaluatedIn = defineLink({
  apiName: "licenseeEvaluatedIn",
  one: {
    object: objLicenseeRecord,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateEvaluation,
    metadata: {
      apiName: "licensee",
      displayName: "licensee",
      pluralDisplayName: "licensee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluationCoversSector = defineLink({
  apiName: "evaluationCoversSector",
  one: {
    object: objGateEvaluation,
    metadata: {
      apiName: "sectorProfiles",
      displayName: "sectorProfiles",
      pluralDisplayName: "sectorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSectorProfile,
    metadata: {
      apiName: "evaluation",
      displayName: "evaluation",
      pluralDisplayName: "evaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evaluationId",
});

export const linkEvaluationProducesVerdict = defineLink({
  apiName: "evaluationProducesVerdict",
  one: {
    object: objGateEvaluation,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeferralVerdict,
    metadata: {
      apiName: "evaluation",
      displayName: "evaluation",
      pluralDisplayName: "evaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evaluationId",
});

export const linkCatalogEntryForSector = defineLink({
  apiName: "catalogEntryForSector",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "sectorProfiles",
      displayName: "sectorProfiles",
      pluralDisplayName: "sectorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSectorProfile,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const linkCatalogEntryForJurisdiction = defineLink({
  apiName: "catalogEntryForJurisdiction",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "licenseeRecords",
      displayName: "licenseeRecords",
      pluralDisplayName: "licenseeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseeRecord,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const actionVerifyLicenseeQualification = defineCreateObjectAction({
  objectType: objLicenseeRecord,
  apiName: "verify-licensee-qualification",
  displayName: "Verify Licensee Qualification",
  description: "Marks a licensee record as qualification-verified after independent review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseeName: reqStr(),
    qualificationVerified: reqBool(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDeferralGate = defineCreateObjectAction({
  objectType: objGateEvaluation,
  apiName: "run-deferral-gate",
  displayName: "Run Deferral Gate",
  description: "Executes the deferral gate evaluation for a licensee-sector-jurisdiction combination.",
  status: "active",
  parameterConfiguration: {
    evaluationId: reqStr(),
    jurisdictionCode: reqStr(),
    sectorId: reqStr(),
    licenseeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCitedVerdict = defineCreateObjectAction({
  objectType: objDeferralVerdict,
  apiName: "record-cited-verdict",
  displayName: "Record Cited Verdict",
  description: "Attaches a cited verdict with authority reference to a gate evaluation.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    verdictCode: reqStr(),
    citedAuthority: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCatalogFact = defineCreateObjectAction({
  objectType: objCatalogEntry,
  apiName: "register-catalog-fact",
  displayName: "Register Catalog Fact",
  description: "Adds a new regulatory fact to the jurisdiction-fact catalog for a given jurisdiction and sector.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    jurisdictionCode: reqStr(),
    sectorId: reqStr(),
    factText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSectorDeferralIneligible = defineCreateObjectAction({
  objectType: objSectorProfile,
  apiName: "flag-sector-deferral-ineligible",
  displayName: "Flag Sector Deferral Ineligible",
  description: "Marks a sector profile as not eligible for deferral to a licensed third party.",
  status: "active",
  parameterConfiguration: {
    sectorId: reqStr(),
    sectorLabel: reqStr(),
    requiresNominalLicense: reqBool(),
    deferralEligible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
