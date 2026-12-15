import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeBudgetBalance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRecomputedAt: {
      displayName: 'LastRecomputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineAmount: {
      displayName: 'LineAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lineName: {
      displayName: 'LineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remainingBalance: {
      displayName: 'RemainingBalance';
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
   * Triggers the governor to recompute the remaining balance for a budget line as line amount minus the sum of all registered spends.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRecomputedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineAmount: ActionParam.PrimitiveType<'double'>;

    readonly lineName: ActionParam.PrimitiveType<'string'>;

    readonly remainingBalance: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the governor to recompute the remaining balance for a budget line as line amount minus the sum of all registered spends.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeBudgetBalance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeBudgetBalance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the governor to recompute the remaining balance for a budget line as line amount minus the sum of all registered spends.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRecomputedAt]
 * @param {ActionParam.PrimitiveType<"double">} lineAmount
 * @param {ActionParam.PrimitiveType<"string">} lineName
 * @param {ActionParam.PrimitiveType<"double">} remainingBalance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeBudgetBalance extends ActionDefinition<recomputeBudgetBalance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeBudgetBalance';
    description: 'Triggers the governor to recompute the remaining balance for a budget line as line amount minus the sum of all registered spends.';
    displayName: 'Recompute Budget Balance';
    modifiedEntities: {
      BudgetCeiling: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeBudgetBalance.ParamsDefinition;
    rid: 'ri.action.recompute-budget-balance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-budget-balance';

    signatures: recomputeBudgetBalance.Signatures;
  };
  apiName: 'recomputeBudgetBalance';
  type: 'action';
  unsanitizedApiName: 'recompute-budget-balance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeBudgetBalance: recomputeBudgetBalance = {
  apiName: 'recomputeBudgetBalance',
  type: 'action',
  unsanitizedApiName: 'recompute-budget-balance',
  osdkMetadata: $osdkMetadata,
};
