import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace delegateBookingRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delegatedAt: {
      displayName: 'DelegatedAt';
      multiplicity: false;
      nullable: true;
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
    memberSignature: {
      displayName: 'MemberSignature';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestedDate: {
      displayName: 'RequestedDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedTime: {
      displayName: 'RequestedTime';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Forward a booking request to the yotei system for no-double-book validation and member signature confirmation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delegatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberSignature?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestedDate: ActionParam.PrimitiveType<'string'>;

    readonly requestedTime: ActionParam.PrimitiveType<'string'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Forward a booking request to the yotei system for no-double-book validation and member signature confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: delegateBookingRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<delegateBookingRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Forward a booking request to the yotei system for no-double-book validation and member signature confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [delegatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [memberSignature]
 * @param {ActionParam.PrimitiveType<"string">} requestedDate
 * @param {ActionParam.PrimitiveType<"string">} requestedTime
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface delegateBookingRequest extends ActionDefinition<delegateBookingRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'delegateBookingRequest';
    description: 'Forward a booking request to the yotei system for no-double-book validation and member signature confirmation.';
    displayName: '予約委譲 (Delegate Booking Request)';
    modifiedEntities: {
      BookingRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: delegateBookingRequest.ParamsDefinition;
    rid: 'ri.action.delegate-booking-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delegate-booking-request';

    signatures: delegateBookingRequest.Signatures;
  };
  apiName: 'delegateBookingRequest';
  type: 'action';
  unsanitizedApiName: 'delegate-booking-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const delegateBookingRequest: delegateBookingRequest = {
  apiName: 'delegateBookingRequest',
  type: 'action',
  unsanitizedApiName: 'delegate-booking-request',
  osdkMetadata: $osdkMetadata,
};
