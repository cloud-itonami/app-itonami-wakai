<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-wakai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-wakai-v1`
- **Display Name**: Wakai Mutual Aid Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wakaiMutualAidToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wakaiMutualAidToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WakaiMember` (PK: `entityId`) — A registered member of the wakai mutual aid society, bound by Charter §1.7 anti-individualism and multi-generation harmony invariants.
- `ContributionAttestation` (PK: `entityId`) — A signed attestation record documenting a member's contribution to the mutual aid pool, validated via SHA-256 digest binding.
- `MutualAidPool` (PK: `entityId`) — The solidarity pooling fund aggregating member contributions per Charter §1.7, complementing Public Fund member-to-member flow.
- `DistributionAttestation` (PK: `entityId`) — A signed attestation record documenting a distribution from the mutual aid pool to a member in need.
- `PublicFundBackstopRequest` (PK: `entityId`) — A request from the wakai mutual aid pool to the Public Fund (toritate) for backstop coverage when pool reserves are insufficient.
- `SilenWakaiReview` (PK: `entityId`) — A governance review record conducted by the silen (elder council) to validate mutual aid operations and harmony invariant compliance.
