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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1211 under ADR-2608130100 and ADR-0093.",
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

export const objBudgetCeiling = defineObject({
  apiName: "BudgetCeiling",
  displayName: "Budget Ceiling",
  pluralDisplayName: "Budget Ceilings",
  description: "A ledger-derived budget ceiling for a community finance line; the remaining balance is recomputed as line amount minus the sum of all registered spends.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineName: str(),
    lineAmount: dbl(),
    remainingBalance: dbl(),
    lastRecomputedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpenditureProposal = defineObject({
  apiName: "ExpenditureProposal",
  displayName: "Expenditure Proposal",
  pluralDisplayName: "Expenditure Proposals",
  description: "A proposed expenditure submitted through the intake-advise-govern pipeline for governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedAmount: dbl(),
    confidenceScore: dbl(),
    pipelineStage: str(),
    submittedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerSpend = defineObject({
  apiName: "LedgerSpend",
  displayName: "Ledger Spend",
  pluralDisplayName: "Ledger Spends",
  description: "A registered expenditure committed to the audit ledger; each spend tightens the budget ceiling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    spendAmount: dbl(),
    registeredAt: ts(),
    approverId: str(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReallocationProposal = defineObject({
  apiName: "ReallocationProposal",
  displayName: "Reallocation Proposal",
  pluralDisplayName: "Reallocation Proposals",
  description: "A formal proposal to redistribute budget across lines when an overrun is detected; the remedy for ceiling breaches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLineId: str(),
    targetLineId: str(),
    reallocationAmount: dbl(),
    filedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The output of the governor node in the langgraph StateGraph, recording commit or hold decisions with arithmetic justification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    justification: str(),
    decidedAt: ts(),
    overrunDetected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBudgetCeilingHasSpend = defineLink({
  apiName: "budgetCeilingHasSpend",
  one: {
    object: objBudgetCeiling,
    metadata: {
      apiName: "spends",
      displayName: "spends",
      pluralDisplayName: "spends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerSpend,
    metadata: {
      apiName: "budgetCeiling",
      displayName: "budgetCeiling",
      pluralDisplayName: "budgetCeiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExpenditureProposalTargetsCeiling = defineLink({
  apiName: "expenditureProposalTargetsCeiling",
  one: {
    object: objExpenditureProposal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBudgetCeiling,
    metadata: {
      apiName: "targetCeiling",
      displayName: "targetCeiling",
      pluralDisplayName: "targetCeiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionResolvesProposal = defineLink({
  apiName: "governorDecisionResolvesProposal",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpenditureProposal,
    metadata: {
      apiName: "resolvedProposal",
      displayName: "resolvedProposal",
      pluralDisplayName: "resolvedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReallocationProposalMovesFromCeiling = defineLink({
  apiName: "reallocationProposalMovesFromCeiling",
  one: {
    object: objBudgetCeiling,
    metadata: {
      apiName: "reallocationProposals",
      displayName: "reallocationProposals",
      pluralDisplayName: "reallocationProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReallocationProposal,
    metadata: {
      apiName: "sourceCeiling",
      displayName: "sourceCeiling",
      pluralDisplayName: "sourceCeiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerSpendOriginatesFromProposal = defineLink({
  apiName: "ledgerSpendOriginatesFromProposal",
  one: {
    object: objLedgerSpend,
    metadata: {
      apiName: "spends",
      displayName: "spends",
      pluralDisplayName: "spends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpenditureProposal,
    metadata: {
      apiName: "originatingProposal",
      displayName: "originatingProposal",
      pluralDisplayName: "originatingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterExpenditureSpend = defineCreateObjectAction({
  objectType: objLedgerSpend,
  apiName: "register-expenditure-spend",
  displayName: "Register Expenditure Spend",
  description: "Commits an approved expenditure as a spend to the audit ledger, tightening the budget ceiling with every approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    spendAmount: reqDbl(),
    registeredAt: reqTs(),
    approverId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitExpenditureProposal = defineCreateObjectAction({
  objectType: objExpenditureProposal,
  apiName: "submit-expenditure-proposal",
  displayName: "Submit Expenditure Proposal",
  description: "Intakes a new expenditure proposal into the langgraph StateGraph pipeline for advisor and governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedAmount: reqDbl(),
    confidenceScore: reqDbl(),
    pipelineStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileReallocationProposal = defineCreateObjectAction({
  objectType: objReallocationProposal,
  apiName: "file-reallocation-proposal",
  displayName: "File Reallocation Proposal",
  description: "Files a reallocation proposal on the record as the remedy when a budget ceiling overrun is detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLineId: reqStr(),
    targetLineId: reqStr(),
    reallocationAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Records the governor's commit or hold decision with arithmetic justification for the proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    justification: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeBudgetBalance = defineCreateObjectAction({
  objectType: objBudgetCeiling,
  apiName: "recompute-budget-balance",
  displayName: "Recompute Budget Balance",
  description: "Triggers the governor to recompute the remaining balance for a budget line as line amount minus the sum of all registered spends.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineName: reqStr(),
    lineAmount: reqDbl(),
    remainingBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
