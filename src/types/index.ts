/**
 * Core type definitions and interfaces for the Hyperliquid AI Agent
 * 
 * This module exports all type definitions used throughout the agent system:
 * - Agent state and LangGraph interfaces
 * - Trading data models
 * - Action and memory record interfaces  
 * - Error types and risk assessment structures
 */

// Agent state and LangGraph types
export type {
    AgentState,
    PlanningContext,
    PlannedAction,
    GraphNodeType,
    StateTransition
} from './agent.js';

// Trading data models
export type {
    Market,
    PriceLevel,
    OrderBook,
    Candle,
    Position,
    Balance,
    AccountState,
    MarketSnapshot,
    PlaceOrderParams,
    CloseParams,
    TxResult,
    OrderPayload,
    SignedOrder
} from './trading.js';

// Action and execution interfaces
export type {
    ActionType,
    ActionStatus,
    ActionRecord,
    ActionMetadata,
    MCPCallParams,
    RAGQueryParams,
    WalletOperationParams,
    ExecutionContext,
    ActionResult,
    BatchActionRequest,
    BatchActionResult
} from './actions.js';

// Memory system interfaces
export type {
    DocumentChunk,
    EpisodicRecord,
    EpisodeMetadata,
    SemanticRecord,
    ExperienceRecord,
    PatternRecord,
    InsightRecord,
    MemoryQuery,
    MemoryResult,
    MemoryConfig
} from './memory.js';

// Risk assessment and safety interfaces
export type {
    RiskFactor,
    RiskAssessment,
    PositionLimits,
    MarketRisk,
    PortfolioRisk,
    RiskLimits,
    RiskAlert,
    SafetyStatus,
    RiskValidation
} from './risk.js';

// Error types and exception handling
export type {
    ErrorCategory,
    ErrorRecoveryStrategy,
    ErrorContext,
    ErrorRecoveryResult
} from './errors.js';

export {
    AgentError,
    ConfigurationError,
    NetworkError,
    MarketDataError,
    WalletError,
    RiskError,
    MemoryError,
    ValidationError,
    ExecutionError,
    TimeoutError,
    SecurityError
} from './errors.js';