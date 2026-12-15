import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordConsentGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aiProcessingGranted: {
      displayName: 'AiProcessingGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recordingGranted: {
      displayName: 'RecordingGranted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Capture and persist the caller's consent decisions for recording and AI processing.
   */
  export interface Params {
    readonly aiProcessingGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recordingGranted: ActionParam.PrimitiveType<'boolean'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture and persist the caller's consent decisions for recording and AI processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordConsentGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordConsentGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture and persist the caller's consent decisions for recording and AI processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} aiProcessingGranted
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} recordingGranted
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordConsentGrant extends ActionDefinition<recordConsentGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordConsentGrant';
    description: "Capture and persist the caller's consent decisions for recording and AI processing.";
    displayName: '同意記録 (Record Consent Grant)';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordConsentGrant.ParamsDefinition;
    rid: 'ri.action.record-consent-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-consent-grant';

    signatures: recordConsentGrant.Signatures;
  };
  apiName: 'recordConsentGrant';
  type: 'action';
  unsanitizedApiName: 'record-consent-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordConsentGrant: recordConsentGrant = {
  apiName: 'recordConsentGrant',
  type: 'action',
  unsanitizedApiName: 'record-consent-grant',
  osdkMetadata: $osdkMetadata,
};
