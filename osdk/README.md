<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sakkyokuka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sakkyokuka-v1`
- **Display Name**: Sakkyokuka Commission Ledger
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sakkyokukaCommissionLedgerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sakkyokukaCommissionLedgerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SakkyokukaWork` (PK: `entityId`) — A registered musical work in the studio ledger, representing a composition or arrangement held by the studio.
- `SakkyokukaRightsHolding` (PK: `entityId`) — A specific right (e.g., performance, reproduction, sync) held by the studio over a particular work.
- `SakkyokukaStudioSession` (PK: `entityId`) — A recording or production session conducted in the studio for a specific work.
- `SakkyokukaDelivery` (PK: `entityId`) — A record of a delivery made by the studio to a commissioning party for a specific work.
- `SakkyokukaCommission` (PK: `entityId`) — An accepted commission or order from a commissioning party for a specific work, matched against rights holdings.
