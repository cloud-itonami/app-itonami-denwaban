import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitIncomingCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionStatus: {
      displayName: 'AdmissionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    callChannel: {
      displayName: 'CallChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    callerPhoneNumber: {
      displayName: 'CallerPhoneNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Evaluate fail-closed admission rules and set the admissionStatus on an incoming call, computing the validationDigest for execution binding.
   */
  export interface Params {
    readonly admissionStatus: ActionParam.PrimitiveType<'string'>;

    readonly callChannel: ActionParam.PrimitiveType<'string'>;

    readonly callerPhoneNumber: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate fail-closed admission rules and set the admissionStatus on an incoming call, computing the validationDigest for execution binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitIncomingCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitIncomingCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate fail-closed admission rules and set the admissionStatus on an incoming call, computing the validationDigest for execution binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} admissionStatus
 * @param {ActionParam.PrimitiveType<"string">} callChannel
 * @param {ActionParam.PrimitiveType<"string">} callerPhoneNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitIncomingCall extends ActionDefinition<admitIncomingCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitIncomingCall';
    description: 'Evaluate fail-closed admission rules and set the admissionStatus on an incoming call, computing the validationDigest for execution binding.';
    displayName: 'Admit Incoming Call';
    modifiedEntities: {
      IncomingCall: {
        created: true;
        modified: false;
      };
    };
    parameters: admitIncomingCall.ParamsDefinition;
    rid: 'ri.action.admit-incoming-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-incoming-call';

    signatures: admitIncomingCall.Signatures;
  };
  apiName: 'admitIncomingCall';
  type: 'action';
  unsanitizedApiName: 'admit-incoming-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitIncomingCall: admitIncomingCall = {
  apiName: 'admitIncomingCall',
  type: 'action',
  unsanitizedApiName: 'admit-incoming-call',
  osdkMetadata: $osdkMetadata,
};
