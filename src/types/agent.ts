/**
 * Core agent state and decision-making interfaces for LangGraph integration
 * Requirements: 1.1, 6.1
 */

import type { ActionRecord } from './actions.js';
import type { EpisodicRecord, DocumentChunk } from './memory.js';
import type { RiskAssessment } from './risk.js';
import type { MarketSnapshot, AccountState } from './trading.js';

/**
 * Main state interface for LangGraph state management
 * Represents the complete state of the agent during decision cycles
 */
export interface AgentState {
    // Current cycle information
    currentGoal: string;
    planningContext: PlanningContext;
    actionHistory: ActionRecord[];

    // Market and account data
    marketData: MarketSnapshot;
    accountState: AccountState;

    // Knowledge and memory
    ragContext: DocumentChunk[];
    episodicMemory: EpisodicRecord[];

    // Safety and control
    riskAssessment: RiskAssessment;
    dryRunMode: boolean;
    stepCount: number;
    maxSteps: number;
}

/**
 * Planning context for agent decision-making
 * Contains the agent's current objective and planned approach
 */
export interface PlanningContext {
    objective: string;
    hypothesis: string;
    requiredData: string[];
    plannedActions: PlannedAction[];
    successCriteria: string[];
}

/**
 * Represents a planned action before execution
 */
export interface PlannedAction {
    id: string;
    type: 'mcp_call' | 'rag_query' | 'wallet_operation';
    description: string;
    parameters: Record<string, unknown>;
    expectedOutcome: string;
    riskLevel: 'low' | 'medium' | 'high';
}

/**
 * Node types for LangGraph state machine
 */
export type GraphNodeType = 'planner' | 'action' | 'observer' | 'memory';

/**
 * State transition result for LangGraph
 */
export interface StateTransition {
    nextNode: GraphNodeType | null;
    updatedState: Partial<AgentState>;
    shouldContinue: boolean;
    reason: string;
}