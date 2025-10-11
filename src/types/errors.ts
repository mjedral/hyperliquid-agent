/**
 * Error types and exception handling interfaces
 * Requirements: 8.1
 */

/**
 * Base error class for all agent-specific errors
 */
export abstract class AgentError extends Error {
    abstract readonly code: string;
    abstract readonly category: ErrorCategory;
    readonly timestamp: number;
    readonly context: Record<string, unknown>;

    constructor(message: string, context: Record<string, unknown> = {}) {
        super(message);
        this.name = this.constructor.name;
        this.timestamp = Date.now();
        this.context = context;
    }
}

/**
 * Error categories for classification
 */
export type ErrorCategory =
    | 'configuration'
    | 'network'
    | 'market_data'
    | 'wallet'
    | 'risk'
    | 'memory'
    | 'validation'
    | 'execution'
    | 'timeout'
    | 'security';

/**
 * Configuration-related errors
 */
export class ConfigurationError extends AgentError {
    readonly code = 'CONFIG_ERROR';
    readonly category = 'configuration' as const;
    readonly details: Record<string, unknown> | undefined;

    constructor(message: string, details?: Record<string, unknown>) {
        super(message, { details });
        this.details = details;
    }
}

/**
 * Network and connectivity errors
 */
export class NetworkError extends AgentError {
    readonly code = 'NETWORK_ERROR';
    readonly category = 'network' as const;
    readonly retryable: boolean;
    readonly statusCode: number | undefined;

    constructor(message: string, retryable: boolean = true, statusCode?: number) {
        super(message, { retryable, statusCode });
        this.retryable = retryable;
        this.statusCode = statusCode;
    }
}

/**
 * Market data related errors
 */
export class MarketDataError extends AgentError {
    readonly code = 'MARKET_DATA_ERROR';
    readonly category = 'market_data' as const;
    readonly symbol: string | undefined;
    readonly dataType: string | undefined;

    constructor(message: string, symbol?: string, dataType?: string) {
        super(message, { symbol, dataType });
        this.symbol = symbol;
        this.dataType = dataType;
    }
}

/**
 * Wallet and transaction errors
 */
export class WalletError extends AgentError {
    readonly code = 'WALLET_ERROR';
    readonly category = 'wallet' as const;
    readonly operation: string | undefined;
    readonly recoverable: boolean;

    constructor(message: string, operation?: string, recoverable: boolean = false) {
        super(message, { operation, recoverable });
        this.operation = operation;
        this.recoverable = recoverable;
    }
}

/**
 * Risk management and safety errors
 */
export class RiskError extends AgentError {
    readonly code = 'RISK_ERROR';
    readonly category = 'risk' as const;
    readonly riskScore: number | undefined;
    readonly violatedLimits: string[];

    constructor(message: string, violatedLimits: string[] = [], riskScore?: number) {
        super(message, { violatedLimits, riskScore });
        this.violatedLimits = violatedLimits;
        this.riskScore = riskScore;
    }
}

/**
 * Memory system errors
 */
export class MemoryError extends AgentError {
    readonly code = 'MEMORY_ERROR';
    readonly category = 'memory' as const;
    readonly memoryType: 'episodic' | 'semantic' | undefined;
    readonly operation: string | undefined;

    constructor(message: string, memoryType?: 'episodic' | 'semantic', operation?: string) {
        super(message, { memoryType, operation });
        this.memoryType = memoryType;
        this.operation = operation;
    }
}

/**
 * Validation errors
 */
export class ValidationError extends AgentError {
    readonly code = 'VALIDATION_ERROR';
    readonly category = 'validation' as const;
    readonly field: string | undefined;
    readonly expectedType: string | undefined;
    readonly actualValue: unknown | undefined;

    constructor(message: string, field?: string, expectedType?: string, actualValue?: unknown) {
        super(message, { field, expectedType, actualValue });
        this.field = field;
        this.expectedType = expectedType;
        this.actualValue = actualValue;
    }
}

/**
 * Execution errors during action processing
 */
export class ExecutionError extends AgentError {
    readonly code = 'EXECUTION_ERROR';
    readonly category = 'execution' as const;
    readonly actionId: string | undefined;
    readonly nodeType: string | undefined;

    constructor(message: string, actionId?: string, nodeType?: string) {
        super(message, { actionId, nodeType });
        this.actionId = actionId;
        this.nodeType = nodeType;
    }
}

/**
 * Timeout errors
 */
export class TimeoutError extends AgentError {
    readonly code = 'TIMEOUT_ERROR';
    readonly category = 'timeout' as const;
    readonly timeoutMs: number;
    readonly operation: string | undefined;

    constructor(message: string, timeoutMs: number, operation?: string) {
        super(message, { timeoutMs, operation });
        this.timeoutMs = timeoutMs;
        this.operation = operation;
    }
}

/**
 * Security-related errors
 */
export class SecurityError extends AgentError {
    readonly code = 'SECURITY_ERROR';
    readonly category = 'security' as const;
    readonly securityCheck: string | undefined;
    readonly severity: 'low' | 'medium' | 'high' | 'critical';

    constructor(message: string, severity: 'low' | 'medium' | 'high' | 'critical' = 'high', securityCheck?: string) {
        super(message, { severity, securityCheck });
        this.severity = severity;
        this.securityCheck = securityCheck;
    }
}

/**
 * Error recovery strategy
 */
export interface ErrorRecoveryStrategy {
    retryable: boolean;
    maxRetries: number;
    backoffMs: number;
    fallbackAction?: string;
    escalationRequired: boolean;
}

/**
 * Error handling context
 */
export interface ErrorContext {
    operation: string;
    timestamp: number;
    cycleId?: string;
    actionId?: string;
    nodeType?: string;
    additionalData: Record<string, unknown>;
}

/**
 * Error recovery result
 */
export interface ErrorRecoveryResult {
    recovered: boolean;
    strategy: string;
    attemptsUsed: number;
    fallbackUsed: boolean;
    newState?: Record<string, unknown>;
    recommendations: string[];
}