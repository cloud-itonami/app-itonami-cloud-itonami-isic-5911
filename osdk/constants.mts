export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5911" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-591-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.filmproductionoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5911" as const;
export const ONTOLOGY_DISPLAY_NAME = "Film Production Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of motion picture, video and television programme production activities (ISIC Rev.4 5911), governing the proposal → advise → govern → decide → commit|hold|escalat" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/film-production-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionProposal": "proposalId",
  "GovernorDirective": "directiveId",
  "AdvisorAssessment": "assessmentId",
  "ProductionPhase": "phaseId",
  "OperationRecord": "operationId",
  "IdentityCredential": "credentialId"
} as const;
export const ACTION_BINDINGS = {
  "draft-production-proposal": {
    "objectType": "ProductionProposal",
    "primaryKey": "proposalId"
  },
  "submit-proposal-for-advisory": {
    "objectType": "ProductionProposal",
    "primaryKey": "proposalId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  },
  "complete-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "phaseId"
  },
  "record-coordination-operation": {
    "objectType": "OperationRecord",
    "primaryKey": "operationId"
  },
  "verify-identity-credential": {
    "objectType": "IdentityCredential",
    "primaryKey": "credentialId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
