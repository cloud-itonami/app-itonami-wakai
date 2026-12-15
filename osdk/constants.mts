export const REPO_FULL_NAME = "cloud-itonami/app-itonami-wakai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-wakai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wakaimutualaid" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWakai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wakai Mutual Aid Substrate" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a non-profit religious-corp member-to-member solidarity pooling system with charter-governed contribution, distribution, and review workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wakai-mutual-aid-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WakaiMember": "entityId",
  "MutualAidPool": "entityId",
  "ContributionAttestation": "entityId",
  "DistributionAttestation": "entityId",
  "SilenWakaiReview": "entityId",
  "PublicFundBackstopRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-wakai-member": {
    "objectType": "WakaiMember",
    "primaryKey": "entityId"
  },
  "attest-contribution": {
    "objectType": "ContributionAttestation",
    "primaryKey": "entityId"
  },
  "approve-distribution": {
    "objectType": "DistributionAttestation",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenWakaiReview",
    "primaryKey": "entityId"
  },
  "file-backstop-request": {
    "objectType": "PublicFundBackstopRequest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
