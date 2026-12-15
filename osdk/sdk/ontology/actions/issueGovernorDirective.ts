import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueGovernorDirective {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveId: {
      displayName: 'DirectiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    directiveType: {
      displayName: 'DirectiveType';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trustScore: {
      displayName: 'TrustScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a governor directive (commit, hold, or escalate) linked to a reviewed proposal, recording the trust score and rationale.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveId: ActionParam.PrimitiveType<'string'>;

    readonly directiveType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trustScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a governor directive (commit, hold, or escalate) linked to a reviewed proposal, recording the trust score and rationale.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueGovernorDirective.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueGovernorDirective.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a governor directive (commit, hold, or escalate) linked to a reviewed proposal, recording the trust score and rationale.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} directiveId
 * @param {ActionParam.PrimitiveType<"string">} directiveType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"double">} trustScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueGovernorDirective extends ActionDefinition<issueGovernorDirective.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueGovernorDirective';
    description: 'Creates a governor directive (commit, hold, or escalate) linked to a reviewed proposal, recording the trust score and rationale.';
    displayName: 'Issue Governor Directive';
    modifiedEntities: {
      GovernorDirective: {
        created: true;
        modified: false;
      };
    };
    parameters: issueGovernorDirective.ParamsDefinition;
    rid: 'ri.action.issue-governor-directive';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-governor-directive';

    signatures: issueGovernorDirective.Signatures;
  };
  apiName: 'issueGovernorDirective';
  type: 'action';
  unsanitizedApiName: 'issue-governor-directive';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueGovernorDirective: issueGovernorDirective = {
  apiName: 'issueGovernorDirective',
  type: 'action',
  unsanitizedApiName: 'issue-governor-directive',
  osdkMetadata: $osdkMetadata,
};
