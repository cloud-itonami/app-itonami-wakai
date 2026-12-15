import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileBackstopRequest {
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
    justification: {
      displayName: 'Justification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    status: {
      displayName: 'Status';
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
   * Files a request to the toritate accounting layer for public fund backstop when pool reserves fall below operational threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly justification?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a request to the toritate accounting layer for public fund backstop when pool reserves fall below operational threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileBackstopRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileBackstopRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a request to the toritate accounting layer for public fund backstop when pool reserves fall below operational threshold.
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
 * @param {ActionParam.PrimitiveType<"string">} [justification]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileBackstopRequest extends ActionDefinition<fileBackstopRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileBackstopRequest';
    description: 'Files a request to the toritate accounting layer for public fund backstop when pool reserves fall below operational threshold.';
    displayName: 'File Backstop Request';
    modifiedEntities: {
      PublicFundBackstopRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: fileBackstopRequest.ParamsDefinition;
    rid: 'ri.action.file-backstop-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-backstop-request';

    signatures: fileBackstopRequest.Signatures;
  };
  apiName: 'fileBackstopRequest';
  type: 'action';
  unsanitizedApiName: 'file-backstop-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileBackstopRequest: fileBackstopRequest = {
  apiName: 'fileBackstopRequest',
  type: 'action',
  unsanitizedApiName: 'file-backstop-request',
  osdkMetadata: $osdkMetadata,
};
