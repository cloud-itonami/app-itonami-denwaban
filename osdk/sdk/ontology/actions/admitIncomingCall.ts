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
    admitted: {
      displayName: 'Admitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    callerNumber: {
      displayName: 'CallerNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    callId: {
      displayName: 'CallId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    channelType: {
      displayName: 'ChannelType';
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
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Evaluate fail-closed admission rules and mark the call as admitted or rejected based on provider health and capacity.
   */
  export interface Params {
    readonly admitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly callerNumber: ActionParam.PrimitiveType<'string'>;

    readonly callId: ActionParam.PrimitiveType<'string'>;

    readonly channelType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly providerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate fail-closed admission rules and mark the call as admitted or rejected based on provider health and capacity.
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
 * Evaluate fail-closed admission rules and mark the call as admitted or rejected based on provider health and capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [admitted]
 * @param {ActionParam.PrimitiveType<"string">} callerNumber
 * @param {ActionParam.PrimitiveType<"string">} callId
 * @param {ActionParam.PrimitiveType<"string">} channelType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [providerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitIncomingCall extends ActionDefinition<admitIncomingCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitIncomingCall';
    description: 'Evaluate fail-closed admission rules and mark the call as admitted or rejected based on provider health and capacity.';
    displayName: '着信許可 (Admit Incoming Call)';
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
