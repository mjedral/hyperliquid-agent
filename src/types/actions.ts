/**
 * Action and execution record interfaces
 * Requirements: 1.1, 8.1
 */

/**
 * Types of actions the agent can perform
 */
export type ActionType = 'mcp_call' | 'rag_query' | 'wallet_operation' | 'risk_assessment' | 'memory_query';

/**
 * Status of an action execution
 */
export type ActionStatus = 'pending' | 'executing' | 'completed' | 'failed' | 'cancelled';

/**
 * Record of an executed action with full context
 */
export interface ActionRecord {
    id: string;
    timestamp: number;
    type: ActionType;
    description: string;
    input: Record<string, unknown>;
    output: Record<string, unknown> | null;
    status: ActionStatus;
    success: boolean;
    duration: number;
    riskScore: number;
    error?: string;
    metadata: ActionMetadata;
}

/**
 * Additional metadata for action tracking
 */
export interface ActionMetadata {
    nodeType: string;
    cycleId: string;
    retryCount: number;
    parentActionId?: string;
    tags: string[];
    confidenceScore?: number;
}

/**
 * Parameters for MCP tool calls
 */
export interface MCPCallParams {
    tool: string;
    method: string;
    parameters: Record<string, unknown>;
    timeout?: number;
}

/**
 * Parameters for RAG queries
 */
export interface RAGQueryParams {
    query: string;
    k?: number;
    threshold?: number;
    includeMetadata?: boolean;
}

/**
 * Parameters for wallet operations
 */
export interface WalletOperationParams {
    operation: 'sign_message' | 'sign_order' | 'get_balance' | 'get_address';
    data?: Record<string, unknown>;
    dryRun?: boolean;
}

/**
 * Execution context for actions
 */
export interface ExecutionContext {
    cycleId: string;
    stepNumber: number;
    maxSteps: number;
    dryRunMode: boolean;
    riskLimits: Record<string, number>;
    timeout: number;
}

/**
 * Result of action execution
 */
export interface ActionResult {
    success: boolean;
    data: Record<string, unknown> | null;
    error?: string;
    duration: number;
    riskScore: number;
    metadata: Record<string, unknown>;
}

/**
 * Batch action execution for multiple related actions
 */
export interface BatchActionRequest {
    id: string;
    actions: ActionRecord[];
    executionMode: 'sequential' | 'parallel';
    failureStrategy: 'stop_on_first' | 'continue_on_failure';
    timeout: number;
}

/**
 * Result of batch action execution
 */
export interface BatchActionResult {
    batchId: string;
    totalActions: number;
    successfulActions: number;
    failedActions: number;
    results: ActionResult[];
    totalDuration: number;
    overallSuccess: boolean;
}