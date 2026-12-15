export const REPO_FULL_NAME = "cloud-itonami/app-itonami-denwaban" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-denwaban-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.denwabanvoicereception" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDenwaban" as const;
export const ONTOLOGY_DISPLAY_NAME = "Denwaban Voice Reception Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the denwaban (電話番) voice receptionist actor that handles inbound calls, drives voice dialogue via STT/TTS, and delegates booking to the yotei system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/denwaban-voice-reception-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncomingCall": "callId",
  "DialogueSession": "sessionId",
  "BookingRequest": "requestId",
  "TelephonyProvider": "providerId",
  "ConsentRecord": "consentId",
  "SocialPost": "postId"
} as const;
export const ACTION_BINDINGS = {
  "admit-incoming-call": {
    "objectType": "IncomingCall",
    "primaryKey": "callId"
  },
  "start-dialogue-session": {
    "objectType": "DialogueSession",
    "primaryKey": "sessionId"
  },
  "delegate-booking-request": {
    "objectType": "BookingRequest",
    "primaryKey": "requestId"
  },
  "record-consent-grant": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "postId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
