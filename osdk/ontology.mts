import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5911 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionProposal = defineObject({
  apiName: "ProductionProposal",
  displayName: "Production Proposal",
  pluralDisplayName: "Production Proposals",
  description: "A back-office coordination artifact drafted and proposed by the actor for a film, video or TV programme production activity. Never finalizes safety, HR, legal or creative decisions",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    title: str(),
    isicCode: str(),
    proposedBudget: dbl(),
    status: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A structured oversight directive issued by the independent Governor after reviewing a proposal, earning advisor trust through the propose-advise-govern-decide cycle.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    rationale: str(),
    trustScore: dbl(),
    issuedAt: ts(),
    requiresHumanReview: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An advisory evaluation record produced by the advisor module, providing structured input to the Governor before a governance decision is rendered.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    riskLevel: str(),
    complianceFlags: str(),
    confidence: dbl(),
    assessedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A discrete phase within the production lifecycle (pre-production, principal photography, post-production, delivery) tracked through the phase module.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationRecord = defineObject({
  apiName: "OperationRecord",
  displayName: "Operation Record",
  pluralDisplayName: "Operation Records",
  description: "An auditable record of a specific back-office coordination operation executed within a production phase, tracked through the operation module.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    executedBy: str(),
    executedAt: ts(),
    auditHash: str(),
    phaseId: str(),
    credentialId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityCredential = defineObject({
  apiName: "IdentityCredential",
  displayName: "Identity Credential",
  pluralDisplayName: "Identity Credentials",
  description: "An identity record used for actor authentication and authorization within the production coordination system, managed through the identity module.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    actorRole: str(),
    isVerified: bool(),
    issuedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalHasGovernorDirective = defineLink({
  apiName: "proposalHasGovernorDirective",
  one: {
    object: objProductionProposal,
    metadata: {
      apiName: "governorDirectives",
      displayName: "governorDirectives",
      pluralDisplayName: "governorDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedProposal",
      displayName: "governedProposal",
      pluralDisplayName: "governedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalHasAdvisorAssessment = defineLink({
  apiName: "proposalHasAdvisorAssessment",
  one: {
    object: objProductionProposal,
    metadata: {
      apiName: "advisorAssessments",
      displayName: "advisorAssessments",
      pluralDisplayName: "advisorAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "assessedProposal",
      displayName: "assessedProposal",
      pluralDisplayName: "assessedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProductionPhaseContainsOperation = defineLink({
  apiName: "productionPhaseContainsOperation",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "operationRecords",
      displayName: "operationRecords",
      pluralDisplayName: "operationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationRecord,
    metadata: {
      apiName: "containingPhase",
      displayName: "containingPhase",
      pluralDisplayName: "containingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkIdentityCredentialAuthorizesOperation = defineLink({
  apiName: "identityCredentialAuthorizesOperation",
  one: {
    object: objIdentityCredential,
    metadata: {
      apiName: "authorizedOperations",
      displayName: "authorizedOperations",
      pluralDisplayName: "authorizedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationRecord,
    metadata: {
      apiName: "authorizingCredential",
      displayName: "authorizingCredential",
      pluralDisplayName: "authorizingCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "credentialId",
});

export const linkGovernorDirectiveDecidesProposal = defineLink({
  apiName: "governorDirectiveDecidesProposal",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "decidedProposals",
      displayName: "decidedProposals",
      pluralDisplayName: "decidedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionProposal,
    metadata: {
      apiName: "decidingDirective",
      displayName: "decidingDirective",
      pluralDisplayName: "decidingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const actionDraftProductionProposal = defineCreateObjectAction({
  objectType: objProductionProposal,
  apiName: "draft-production-proposal",
  displayName: "Draft Production Proposal",
  description: "Creates a new production proposal artifact in draft status for a film, video or TV programme production activity.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    title: reqStr(),
    isicCode: reqStr(),
    proposedBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProposalForAdvisory = defineCreateObjectAction({
  objectType: objProductionProposal,
  apiName: "submit-proposal-for-advisory",
  displayName: "Submit Proposal for Advisory",
  description: "Transitions a draft proposal to submitted status, triggering the advisor assessment pipeline.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    title: reqStr(),
    isicCode: reqStr(),
    proposedBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Creates a governor directive (commit, hold, or escalate) linked to a reviewed proposal, recording the trust score and rationale.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    rationale: reqStr(),
    trustScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "complete-production-phase",
  displayName: "Complete Production Phase",
  description: "Marks a production phase as complete and advances the sequence to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCoordinationOperation = defineCreateObjectAction({
  objectType: objOperationRecord,
  apiName: "record-coordination-operation",
  displayName: "Record Coordination Operation",
  description: "Logs an auditable back-office coordination operation with audit-ledger hash verification.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    executedBy: reqStr(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyIdentityCredential = defineCreateObjectAction({
  objectType: objIdentityCredential,
  apiName: "verify-identity-credential",
  displayName: "Verify Identity Credential",
  description: "Marks an identity credential as verified, enabling the holder to execute authorized operations.",
  status: "active",
  parameterConfiguration: {
    credentialId: reqStr(),
    actorRole: reqStr(),
    isVerified: reqBool(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
