export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-121-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityfinancemanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Finance Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 1211 (Finance Managers) covering budget ceilings, expenditure proposals, ledger spends, and reallocation workflows enforced by a hard arithmetic invariant." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-finance-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BudgetCeiling": "entityId",
  "ExpenditureProposal": "entityId",
  "LedgerSpend": "entityId",
  "ReallocationProposal": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-expenditure-spend": {
    "objectType": "LedgerSpend",
    "primaryKey": "entityId"
  },
  "submit-expenditure-proposal": {
    "objectType": "ExpenditureProposal",
    "primaryKey": "entityId"
  },
  "file-reallocation-proposal": {
    "objectType": "ReallocationProposal",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "recompute-budget-balance": {
    "objectType": "BudgetCeiling",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
