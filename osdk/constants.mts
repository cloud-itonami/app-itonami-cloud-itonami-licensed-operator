export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-licensed-operator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-licensed-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.licensedoperatordeferral" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiLicensedOperat" as const;
export const ONTOLOGY_DISPLAY_NAME = "Licensed Operator Deferral Gate" as const;
export const ONTOLOGY_SUMMARY = "Ontology for determining whether a licensed third party can be engaged as the nominal operator for regulated sectors where the entity itself cannot hold the required permit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/licensed-operator-deferral-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LicenseeRecord": "entityId",
  "SectorProfile": "sectorId",
  "DeferralVerdict": "verdictId",
  "GateEvaluation": "evaluationId",
  "CatalogEntry": "catalogEntryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-licensee-qualification": {
    "objectType": "LicenseeRecord",
    "primaryKey": "entityId"
  },
  "run-deferral-gate": {
    "objectType": "GateEvaluation",
    "primaryKey": "evaluationId"
  },
  "record-cited-verdict": {
    "objectType": "DeferralVerdict",
    "primaryKey": "verdictId"
  },
  "register-catalog-fact": {
    "objectType": "CatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "flag-sector-deferral-ineligible": {
    "objectType": "SectorProfile",
    "primaryKey": "sectorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
