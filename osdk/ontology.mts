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
  description: "Common governed interface for cloud-itonami/app-itonami-wakai under ADR-2608130100 and ADR-0093.",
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

export const objWakaiMember = defineObject({
  apiName: "WakaiMember",
  displayName: "Wakai Member",
  pluralDisplayName: "Wakai Members",
  description: "A registered member of the wakai religious-corp mutual aid society, governed by Charter §1.7 anti-individualism and multi-generation harmony invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipStatus: str(),
    generationTier: int(),
    joinedAt: ts(),
    harmonyCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutualAidPool = defineObject({
  apiName: "MutualAidPool",
  displayName: "Mutual Aid Pool",
  pluralDisplayName: "Mutual Aid Pools",
  description: "The solidarity pooling fund that aggregates member contributions and governs distribution per Charter §1.7.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolName: str(),
    totalContributed: dbl(),
    totalDistributed: dbl(),
    reserveBalance: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionAttestation = defineObject({
  apiName: "ContributionAttestation",
  displayName: "Contribution Attestation",
  pluralDisplayName: "Contribution Attestations",
  description: "A signed attestation record documenting a member's contribution to the mutual aid pool.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amount: dbl(),
    attestedAt: ts(),
    verified: bool(),
    attestationType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionAttestation = defineObject({
  apiName: "DistributionAttestation",
  displayName: "Distribution Attestation",
  pluralDisplayName: "Distribution Attestations",
  description: "A signed attestation record documenting a distribution from the mutual aid pool to a member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amount: dbl(),
    distributedAt: ts(),
    distributionReason: str(),
    approved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenWakaiReview = defineObject({
  apiName: "SilenWakaiReview",
  displayName: "Silen Wakai Review",
  pluralDisplayName: "Silen Wakai Reviews",
  description: "A governance review record for pool operations, ensuring charter compliance and harmony invariant adherence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    reviewDate: ts(),
    complianceScore: dbl(),
    harmonyVerified: bool(),
    reviewNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicFundBackstopRequest = defineObject({
  apiName: "PublicFundBackstopRequest",
  displayName: "Public Fund Backstop Request",
  pluralDisplayName: "Public Fund Backstop Requests",
  description: "A request from the wakai pool to the toritate accounting layer for public fund backstop when pool reserves are insufficient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestedAmount: dbl(),
    requestDate: ts(),
    status: str(),
    justification: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberContribution = defineLink({
  apiName: "memberContribution",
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

export const linkPoolDistribution = defineLink({
  apiName: "poolDistribution",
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

export const linkPoolReview = defineLink({
  apiName: "poolReview",
  one: {
    object: objMutualAidPool,
    metadata: {
      apiName: "reviews",
      displayName: "reviews",
      pluralDisplayName: "reviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenWakaiReview,
    metadata: {
      apiName: "reviewedPool",
      displayName: "reviewedPool",
      pluralDisplayName: "reviewedPool",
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

export const linkMemberDistribution = defineLink({
  apiName: "memberDistribution",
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
      apiName: "receivingMember",
      displayName: "receivingMember",
      pluralDisplayName: "receivingMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWakaiMember = defineCreateObjectAction({
  objectType: objWakaiMember,
  apiName: "register-wakai-member",
  displayName: "Register Wakai Member",
  description: "Registers a new member into the wakai mutual aid society, validating charter eligibility and setting initial membership status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    membershipStatus: reqStr(),
    generationTier: reqInt(),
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
  description: "Records a member's contribution to the mutual aid pool with amount verification and pool balance update.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amount: reqDbl(),
    attestedAt: reqTs(),
    verified: reqBool(),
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
  description: "Approves a pending distribution from the pool to a member, decrementing reserve balance and enforcing harmony invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amount: reqDbl(),
    distributedAt: reqTs(),
    distributionReason: reqStr(),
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
  displayName: "Conduct Silen Wakai Review",
  description: "Initiates and records a governance review of pool operations against charter compliance and harmony invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    reviewDate: reqTs(),
    complianceScore: reqDbl(),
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
  description: "Files a request to the toritate accounting layer for public fund backstop when pool reserves fall below operational threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedAmount: reqDbl(),
    requestDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
