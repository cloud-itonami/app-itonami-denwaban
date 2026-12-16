<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-denwaban — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-denwaban-v1`
- **Display Name**: Denwaban Voice Reception Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `denwabanVoiceReceptionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `denwabanVoiceReceptionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IncomingCall` (PK: `entityId`) — A single inbound telephonic or WebRTC call event received by the denwaban receptionist actor.
- `DialogueSession` (PK: `entityId`) — An active audio dialogue session between the receptionist and the caller, managing STT/TTS pipeline state.
- `BookingRequest` (PK: `entityId`) — A reservation request captured during dialogue and delegated to the yotei scheduling system.
- `ConsentRecord` (PK: `entityId`) — A recorded consent grant or denial captured during the call, governing data processing and egress.
- `TelephonyProvider` (PK: `entityId`) — A registered telephony provider adapter implementing the provider-neutral ITelephony port.
- `SocialPost` (PK: `entityId`) — A social media publication artifact generated from dialogue outcomes via the social-publication kernel.
