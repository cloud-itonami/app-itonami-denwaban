import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DialogueSession } from './DialogueSession.js';
import type { TelephonyProvider } from './TelephonyProvider.js';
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

export namespace IncomingCall {
  export type PropertyKeys =
    | 'admitted'
    | 'callerNumber'
    | 'callId'
    | 'channelType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'providerId'
    | 'receivedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly provider: $SingleLinkAccessor<TelephonyProvider>;
    readonly sessions: DialogueSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Admitted'
     */
    readonly admitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CallerNumber'
     */
    readonly callerNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CallId'
     */
    readonly callId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChannelType'
     */
    readonly channelType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ProviderId'
     */
    readonly providerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceivedAt'
     */
    readonly receivedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IncomingCall, IncomingCall.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncomingCall.Props = keyof IncomingCall.Props,
  > = $Osdk.Instance<IncomingCall, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncomingCall.Props = keyof IncomingCall.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IncomingCall extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IncomingCall';
  primaryKeyApiName: 'callId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IncomingCall.ObjectSet;
    props: IncomingCall.Props;
    linksType: IncomingCall.Links;
    strictProps: IncomingCall.StrictProps;
    requiredProps: 'callId';
    apiName: 'IncomingCall';
    description: 'A single inbound telephonic or WebRTC call event received by the denwaban actor.';
    displayName: '着信 (Incoming Call)';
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
      provider: $ObjectMetadata.Link<TelephonyProvider, false>;
      sessions: $ObjectMetadata.Link<DialogueSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'callId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Admitted'
       */
      admitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CallerNumber'
       */
      callerNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CallId'
       */
      callId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChannelType'
       */
      channelType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ProviderId'
       */
      providerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceivedAt'
       */
      receivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.IncomingCall';
    status: 'ACTIVE';
    titleProperty: 'callId';
    type: 'object';
    visibility: undefined;
  };
}

export const IncomingCall = {
  type: 'object',
  apiName: 'IncomingCall',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'callId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IncomingCall',
  },
} satisfies IncomingCall & { internalDoNotUseMetadata: { rid: string } } as IncomingCall;
