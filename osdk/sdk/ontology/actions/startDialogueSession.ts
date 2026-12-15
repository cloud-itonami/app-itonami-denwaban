import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startDialogueSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callId: {
      displayName: 'CallId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sttProvider: {
      displayName: 'SttProvider';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ttsProvider: {
      displayName: 'TtsProvider';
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
   * Initialize a new dialogue session for an admitted call, binding STT and TTS providers.
   */
  export interface Params {
    readonly callId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sttProvider: ActionParam.PrimitiveType<'string'>;

    readonly ttsProvider: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new dialogue session for an admitted call, binding STT and TTS providers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startDialogueSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startDialogueSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new dialogue session for an admitted call, binding STT and TTS providers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} callId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} sttProvider
 * @param {ActionParam.PrimitiveType<"string">} ttsProvider
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startDialogueSession extends ActionDefinition<startDialogueSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startDialogueSession';
    description: 'Initialize a new dialogue session for an admitted call, binding STT and TTS providers.';
    displayName: '対話開始 (Start Dialogue Session)';
    modifiedEntities: {
      DialogueSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startDialogueSession.ParamsDefinition;
    rid: 'ri.action.start-dialogue-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-dialogue-session';

    signatures: startDialogueSession.Signatures;
  };
  apiName: 'startDialogueSession';
  type: 'action';
  unsanitizedApiName: 'start-dialogue-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startDialogueSession: startDialogueSession = {
  apiName: 'startDialogueSession',
  type: 'action',
  unsanitizedApiName: 'start-dialogue-session',
  osdkMetadata: $osdkMetadata,
};
