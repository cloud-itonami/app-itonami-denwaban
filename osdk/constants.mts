export const REPO_FULL_NAME = "cloud-itonami/app-itonami-denwaban" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-denwaban-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.denwabanvoicereception" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDenwaban" as const;
export const ONTOLOGY_DISPLAY_NAME = "Denwaban Voice Reception Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a voice receptionist actor that handles incoming calls, conducts audio dialogue, and delegates booking requests to an external scheduling system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "denwabanVoiceReceptionToRepositoryAnchor",
    "fromObject": "IncomingCall",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "denwabanVoiceReceptionToCanonicalParent",
    "fromObject": "IncomingCall",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/denwaban-voice-reception-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncomingCall": "entityId",
  "DialogueSession": "entityId",
  "BookingRequest": "entityId",
  "ConsentRecord": "entityId",
  "TelephonyProvider": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-incoming-call": {
    "objectType": "IncomingCall",
    "primaryKey": "entityId"
  },
  "start-dialogue-session": {
    "objectType": "DialogueSession",
    "primaryKey": "entityId"
  },
  "delegate-booking-request": {
    "objectType": "BookingRequest",
    "primaryKey": "entityId"
  },
  "record-consent-grant": {
    "objectType": "ConsentRecord",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
