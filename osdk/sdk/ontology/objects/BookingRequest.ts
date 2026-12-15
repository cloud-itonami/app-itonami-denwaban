import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DialogueSession } from './DialogueSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BookingRequest {
  export type PropertyKeys =
    | 'createdAt'
    | 'delegatedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'memberSignature'
    | 'requestedDate'
    | 'requestedTime'
    | 'requestId'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly session: $SingleLinkAccessor<DialogueSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DelegatedAt'
     */
    readonly delegatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberSignature'
     */
    readonly memberSignature: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedDate'
     */
    readonly requestedDate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedTime'
     */
    readonly requestedTime: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BookingRequest, BookingRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingRequest.Props = keyof BookingRequest.Props,
  > = $Osdk.Instance<BookingRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingRequest.Props = keyof BookingRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BookingRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BookingRequest';
  primaryKeyApiName: 'requestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BookingRequest.ObjectSet;
    props: BookingRequest.Props;
    linksType: BookingRequest.Links;
    strictProps: BookingRequest.StrictProps;
    requiredProps: 'requestId';
    apiName: 'BookingRequest';
    description: 'A booking request extracted from dialogue, delegated to the yotei system for no-double-book guarantee and member signature confirmation.';
    displayName: '予約依頼 (Booking Request)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      session: $ObjectMetadata.Link<DialogueSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DelegatedAt'
       */
      delegatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberSignature'
       */
      memberSignature: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedDate'
       */
      requestedDate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedTime'
       */
      requestedTime: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BookingRequest';
    status: 'ACTIVE';
    titleProperty: 'requestId';
    type: 'object';
    visibility: undefined;
  };
}

export const BookingRequest = {
  type: 'object',
  apiName: 'BookingRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BookingRequest',
  },
} satisfies BookingRequest & { internalDoNotUseMetadata: { rid: string } } as BookingRequest;
