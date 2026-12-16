import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWakaiMember = defineObject({
  apiName: "WakaiMember",
  displayName: "Wakai Member",
  pluralDisplayName: "Wakai Members",
  description: "A registered member of the wakai mutual aid society, bound by Charter §1.7 anti-individualism and multi-generation harmony invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    registrationDate: ts(),
    membershipTier: str(),
    activeStatus: bool(),
    contributionEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionAttestation = defineObject({
  apiName: "ContributionAttestation",
  displayName: "Contribution Attestation",
  pluralDisplayName: "Contribution Attestations",
  description: "A signed attestation record documenting a member's contribution to the mutual aid pool, validated via SHA-256 digest binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contributingMemberId: str(),
    contributionAmount: dbl(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutualAidPool = defineObject({
  apiName: "MutualAidPool",
  displayName: "Mutual Aid Pool",
  pluralDisplayName: "Mutual Aid Pools",
  description: "The solidarity pooling fund aggregating member contributions per Charter §1.7, complementing Public Fund member-to-member flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolName: str(),
    totalContributed: dbl(),
    totalDistributed: dbl(),
    poolStateReportTimestamp: ts(),
    harmonyInvariantSatisfied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionAttestation = defineObject({
  apiName: "DistributionAttestation",
  displayName: "Distribution Attestation",
  pluralDisplayName: "Distribution Attestations",
  description: "A signed attestation record documenting a distribution from the mutual aid pool to a member in need.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipientMemberId: str(),
    distributionAmount: dbl(),
    distributionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicFundBackstopRequest = defineObject({
  apiName: "PublicFundBackstopRequest",
  displayName: "Public Fund Backstop Request",
  pluralDisplayName: "Public Fund Backstop Requests",
  description: "A request from the wakai mutual aid pool to the Public Fund (toritate) for backstop coverage when pool reserves are insufficient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestingPoolId: str(),
    requestedAmount: dbl(),
    requestTimestamp: ts(),
    approvalStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenWakaiReview = defineObject({
  apiName: "SilenWakaiReview",
  displayName: "Silen Wakai Review",
  pluralDisplayName: "Silen Wakai Reviews",
  description: "A governance review record conducted by the silen (elder council) to validate mutual aid operations and harmony invariant compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    reviewTimestamp: ts(),
    reviewOutcome: str(),
    harmonyInvariantSatisfied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberContributionAttestation = defineLink({
  apiName: "memberContributionAttestation",
  one: {
    object: objWakaiMember,
    metadata: {
      apiName: "contributions",
      displayName: "contributions",
      pluralDisplayName: "contributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributionAttestation,
    metadata: {
      apiName: "contributingMember",
      displayName: "contributingMember",
      pluralDisplayName: "contributingMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolDistributionAttestation = defineLink({
  apiName: "poolDistributionAttestation",
  one: {
    object: objMutualAidPool,
    metadata: {
      apiName: "distributions",
      displayName: "distributions",
      pluralDisplayName: "distributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionAttestation,
    metadata: {
      apiName: "sourcePool",
      displayName: "sourcePool",
      pluralDisplayName: "sourcePool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolBackstopRequest = defineLink({
  apiName: "poolBackstopRequest",
  one: {
    object: objMutualAidPool,
    metadata: {
      apiName: "backstopRequests",
      displayName: "backstopRequests",
      pluralDisplayName: "backstopRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicFundBackstopRequest,
    metadata: {
      apiName: "requestingPool",
      displayName: "requestingPool",
      pluralDisplayName: "requestingPool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversPool = defineLink({
  apiName: "reviewCoversPool",
  one: {
    object: objSilenWakaiReview,
    metadata: {
      apiName: "reviewedPools",
      displayName: "reviewedPools",
      pluralDisplayName: "reviewedPools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMutualAidPool,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberReceivesDistribution = defineLink({
  apiName: "memberReceivesDistribution",
  one: {
    object: objWakaiMember,
    metadata: {
      apiName: "receivedDistributions",
      displayName: "receivedDistributions",
      pluralDisplayName: "receivedDistributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionAttestation,
    metadata: {
      apiName: "recipientMember",
      displayName: "recipientMember",
      pluralDisplayName: "recipientMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "wakaiMutualAidToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "wakaiMutualAidGovernedRecords",
      displayName: "wakaiMutualAidGovernedRecords",
      pluralDisplayName: "wakaiMutualAidGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWakaiMember,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "wakaiMutualAidToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "wakaiMutualAidDomainItems",
      displayName: "wakaiMutualAidDomainItems",
      pluralDisplayName: "wakaiMutualAidDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWakaiMember,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterWakaiMember = defineCreateObjectAction({
  objectType: objWakaiMember,
  apiName: "register-wakai-member",
  displayName: "Register Wakai Member",
  description: "Registers a new member into the wakai mutual aid society, establishing membership tier and contribution eligibility per Charter §1.7.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    registrationDate: reqTs(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestContribution = defineCreateObjectAction({
  objectType: objContributionAttestation,
  apiName: "attest-contribution",
  displayName: "Attest Contribution",
  description: "Records a member's contribution to the mutual aid pool with SHA-256 validation digest binding and governed execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contributingMemberId: reqStr(),
    contributionAmount: reqDbl(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDistribution = defineCreateObjectAction({
  objectType: objDistributionAttestation,
  apiName: "approve-distribution",
  displayName: "Approve Distribution",
  description: "Approves a distribution from the mutual aid pool to a member, validating harmony invariant and pool reserve sufficiency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipientMemberId: reqStr(),
    distributionAmount: reqDbl(),
    distributionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileBackstopRequest = defineCreateObjectAction({
  objectType: objPublicFundBackstopRequest,
  apiName: "file-backstop-request",
  displayName: "File Backstop Request",
  description: "Files a request to the Public Fund (toritate) for backstop coverage when the mutual aid pool reserves are insufficient.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestingPoolId: reqStr(),
    requestedAmount: reqDbl(),
    requestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenWakaiReview,
  apiName: "conduct-silen-review",
  displayName: "Conduct Silen Review",
  description: "Initiates a governance review by the silen elder council to validate mutual aid operations and harmony invariant compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    reviewTimestamp: reqTs(),
    reviewOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
