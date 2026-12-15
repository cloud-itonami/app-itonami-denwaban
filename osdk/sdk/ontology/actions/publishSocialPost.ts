import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSocialPost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    content: {
      displayName: 'Content';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Publish an approved social post via kotoba-lang/social-publication.
   */
  export interface Params {
    readonly content: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly postId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish an approved social post via kotoba-lang/social-publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSocialPost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSocialPost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish an approved social post via kotoba-lang/social-publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} content
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"string">} postId
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSocialPost extends ActionDefinition<publishSocialPost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSocialPost';
    description: 'Publish an approved social post via kotoba-lang/social-publication.';
    displayName: 'SNS投稿公開 (Publish Social Post)';
    modifiedEntities: {
      SocialPost: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSocialPost.ParamsDefinition;
    rid: 'ri.action.publish-social-post';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-social-post';

    signatures: publishSocialPost.Signatures;
  };
  apiName: 'publishSocialPost';
  type: 'action';
  unsanitizedApiName: 'publish-social-post';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSocialPost: publishSocialPost = {
  apiName: 'publishSocialPost',
  type: 'action',
  unsanitizedApiName: 'publish-social-post',
  osdkMetadata: $osdkMetadata,
};
