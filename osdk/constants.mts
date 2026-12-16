export const REPO_FULL_NAME = "cloud-itonami/app-itonami-wakai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-wakai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wakaimutualaid" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWakai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wakai Mutual Aid Ontology" as const;
export const ONTOLOGY_SUMMARY = "Non-profit religious-corp mutual aid substrate ontology governing member-to-member solidarity pooling, contribution attestation, distribution, and Public Fund backstop flows per Charter §1.7." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "wakaiMutualAidToRepositoryAnchor",
    "fromObject": "WakaiMember",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "wakaiMutualAidToCanonicalParent",
    "fromObject": "WakaiMember",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "ContributionAttestation": "entityId",
  "MutualAidPool": "entityId",
  "DistributionAttestation": "entityId",
  "PublicFundBackstopRequest": "entityId",
  "SilenWakaiReview": "entityId"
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
  "file-backstop-request": {
    "objectType": "PublicFundBackstopRequest",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenWakaiReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
