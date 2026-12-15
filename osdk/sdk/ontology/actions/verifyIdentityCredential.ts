import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyIdentityCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorRole: {
      displayName: 'ActorRole';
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
    credentialId: {
      displayName: 'CredentialId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Marks an identity credential as verified, enabling the holder to execute authorized operations.
   */
  export interface Params {
    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an identity credential as verified, enabling the holder to execute authorized operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyIdentityCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyIdentityCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an identity credential as verified, enabling the holder to execute authorized operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyIdentityCredential extends ActionDefinition<verifyIdentityCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyIdentityCredential';
    description: 'Marks an identity credential as verified, enabling the holder to execute authorized operations.';
    displayName: 'Verify Identity Credential';
    modifiedEntities: {
      IdentityCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyIdentityCredential.ParamsDefinition;
    rid: 'ri.action.verify-identity-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-identity-credential';

    signatures: verifyIdentityCredential.Signatures;
  };
  apiName: 'verifyIdentityCredential';
  type: 'action';
  unsanitizedApiName: 'verify-identity-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyIdentityCredential: verifyIdentityCredential = {
  apiName: 'verifyIdentityCredential',
  type: 'action',
  unsanitizedApiName: 'verify-identity-credential',
  osdkMetadata: $osdkMetadata,
};
