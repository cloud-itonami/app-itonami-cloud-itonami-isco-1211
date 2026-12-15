import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerExpenditureSpend {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditHash: {
      displayName: 'AuditHash';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    spendAmount: {
      displayName: 'SpendAmount';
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
   * Commits an approved expenditure as a spend to the audit ledger, tightening the budget ceiling with every approval.
   */
  export interface Params {
    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly auditHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly spendAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits an approved expenditure as a spend to the audit ledger, tightening the budget ceiling with every approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerExpenditureSpend.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerExpenditureSpend.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits an approved expenditure as a spend to the audit ledger, tightening the budget ceiling with every approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"string">} [auditHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 * @param {ActionParam.PrimitiveType<"double">} spendAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerExpenditureSpend extends ActionDefinition<registerExpenditureSpend.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerExpenditureSpend';
    description: 'Commits an approved expenditure as a spend to the audit ledger, tightening the budget ceiling with every approval.';
    displayName: 'Register Expenditure Spend';
    modifiedEntities: {
      LedgerSpend: {
        created: true;
        modified: false;
      };
    };
    parameters: registerExpenditureSpend.ParamsDefinition;
    rid: 'ri.action.register-expenditure-spend';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-expenditure-spend';

    signatures: registerExpenditureSpend.Signatures;
  };
  apiName: 'registerExpenditureSpend';
  type: 'action';
  unsanitizedApiName: 'register-expenditure-spend';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerExpenditureSpend: registerExpenditureSpend = {
  apiName: 'registerExpenditureSpend',
  type: 'action',
  unsanitizedApiName: 'register-expenditure-spend',
  osdkMetadata: $osdkMetadata,
};
