import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProposalForAdvisory {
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
      nullable: true;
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedBudget: {
      displayName: 'ProposedBudget';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Transitions a draft proposal to submitted status, triggering the advisor assessment pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedBudget: ActionParam.PrimitiveType<'double'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a draft proposal to submitted status, triggering the advisor assessment pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProposalForAdvisory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProposalForAdvisory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a draft proposal to submitted status, triggering the advisor assessment pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [directiveId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"double">} proposedBudget
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProposalForAdvisory extends ActionDefinition<submitProposalForAdvisory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProposalForAdvisory';
    description: 'Transitions a draft proposal to submitted status, triggering the advisor assessment pipeline.';
    displayName: 'Submit Proposal for Advisory';
    modifiedEntities: {
      ProductionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProposalForAdvisory.ParamsDefinition;
    rid: 'ri.action.submit-proposal-for-advisory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-proposal-for-advisory';

    signatures: submitProposalForAdvisory.Signatures;
  };
  apiName: 'submitProposalForAdvisory';
  type: 'action';
  unsanitizedApiName: 'submit-proposal-for-advisory';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProposalForAdvisory: submitProposalForAdvisory = {
  apiName: 'submitProposalForAdvisory',
  type: 'action',
  unsanitizedApiName: 'submit-proposal-for-advisory',
  osdkMetadata: $osdkMetadata,
};
