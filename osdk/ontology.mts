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
  description: "Common governed interface for cloud-itonami/app-itonami-denwaban under ADR-2608130100 and ADR-0093.",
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

export const objIncomingCall = defineObject({
  apiName: "IncomingCall",
  displayName: "着信 (Incoming Call)",
  pluralDisplayName: "着信 (Incoming Call)s",
  description: "A single inbound telephonic or WebRTC call event received by the denwaban actor.",
  primaryKeyPropertyApiName: "callId",
  titlePropertyApiName: "callId",
  implementsInterfaces: interfaceMapping,
  properties: {
    callId: str(),
    callerNumber: str(),
    channelType: str(),
    receivedAt: ts(),
    admitted: bool(),
    providerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDialogueSession = defineObject({
  apiName: "DialogueSession",
  displayName: "対話セッション (Dialogue Session)",
  pluralDisplayName: "対話セッション (Dialogue Session)s",
  description: "An active voice dialogue session bound to an incoming call, managing STT/TTS state and conversation flow.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    callId: str(),
    sttProvider: str(),
    ttsProvider: str(),
    startedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingRequest = defineObject({
  apiName: "BookingRequest",
  displayName: "予約依頼 (Booking Request)",
  pluralDisplayName: "予約依頼 (Booking Request)s",
  description: "A booking request extracted from dialogue, delegated to the yotei system for no-double-book guarantee and member signature confirmation.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    sessionId: str(),
    requestedDate: str(),
    requestedTime: str(),
    memberSignature: bool(),
    delegatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelephonyProvider = defineObject({
  apiName: "TelephonyProvider",
  displayName: "電話プロバイダ (Telephony Provider)",
  pluralDisplayName: "電話プロバイダ (Telephony Provider)s",
  description: "A provider-neutral telephony adapter (Twilio, Telnyx, Vonage, or managed contact-center) implementing koe.ports/ITelephony.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    isPrimary: bool(),
    latencyMs: int(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "同意記録 (Consent Record)",
  pluralDisplayName: "同意記録 (Consent Record)s",
  description: "A consent surface record governing whether voice recording, data retention, and AI processing are authorized for a given interaction.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    sessionId: str(),
    recordingGranted: bool(),
    aiProcessingGranted: bool(),
    grantedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "SNS投稿 (Social Post)",
  pluralDisplayName: "SNS投稿 (Social Post)s",
  description: "A social media post generated or managed by the denwaban actor via kotoba-lang/social-publication.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    platform: str(),
    content: str(),
    publishedAt: ts(),
    isApproved: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCallHasSession = defineLink({
  apiName: "callHasSession",
  one: {
    object: objIncomingCall,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDialogueSession,
    metadata: {
      apiName: "call",
      displayName: "call",
      pluralDisplayName: "call",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "callId",
});

export const linkSessionProducedRequest = defineLink({
  apiName: "sessionProducedRequest",
  one: {
    object: objDialogueSession,
    metadata: {
      apiName: "bookingRequests",
      displayName: "bookingRequests",
      pluralDisplayName: "bookingRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingRequest,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionHasConsent = defineLink({
  apiName: "sessionHasConsent",
  one: {
    object: objDialogueSession,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkProviderHandlesCall = defineLink({
  apiName: "providerHandlesCall",
  one: {
    object: objTelephonyProvider,
    metadata: {
      apiName: "handledCalls",
      displayName: "handledCalls",
      pluralDisplayName: "handledCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncomingCall,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkSessionGeneratedPost = defineLink({
  apiName: "sessionGeneratedPost",
  one: {
    object: objDialogueSession,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionAdmitIncomingCall = defineCreateObjectAction({
  objectType: objIncomingCall,
  apiName: "admit-incoming-call",
  displayName: "着信許可 (Admit Incoming Call)",
  description: "Evaluate fail-closed admission rules and mark the call as admitted or rejected based on provider health and capacity.",
  status: "active",
  parameterConfiguration: {
    callId: reqStr(),
    callerNumber: reqStr(),
    channelType: reqStr(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartDialogueSession = defineCreateObjectAction({
  objectType: objDialogueSession,
  apiName: "start-dialogue-session",
  displayName: "対話開始 (Start Dialogue Session)",
  description: "Initialize a new dialogue session for an admitted call, binding STT and TTS providers.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    callId: reqStr(),
    sttProvider: reqStr(),
    ttsProvider: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDelegateBookingRequest = defineCreateObjectAction({
  objectType: objBookingRequest,
  apiName: "delegate-booking-request",
  displayName: "予約委譲 (Delegate Booking Request)",
  description: "Forward a booking request to the yotei system for no-double-book validation and member signature confirmation.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    sessionId: reqStr(),
    requestedDate: reqStr(),
    requestedTime: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConsentGrant = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "record-consent-grant",
  displayName: "同意記録 (Record Consent Grant)",
  description: "Capture and persist the caller's consent decisions for recording and AI processing.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    sessionId: reqStr(),
    recordingGranted: reqBool(),
    aiProcessingGranted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "SNS投稿公開 (Publish Social Post)",
  description: "Publish an approved social post via kotoba-lang/social-publication.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    platform: reqStr(),
    content: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
