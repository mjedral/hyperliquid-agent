/**
 * Memory system interfaces for episodic and semantic memory
 * Requirements: 6.1
 */

import type { ActionRecord } from './actions.js';
import type { PlanningContext } from './agent.js';

/**
 * Document chunk from RAG system
 */
export interface DocumentChunk {
    id: string;
    content: string;
    metadata: {
        source: string;
        timestamp: number;
        chunkIndex: number;
        totalChunks: number;
        tags: string[];
    };
    embedding?: number[];
    similarityScore?: number;
}

/**
 * Episodic memory record for short-term action sequences
 */
export interface EpisodicRecord {
    id: string;
    timestamp: number;
    cycleId: string;
    goal: string;
    plan: PlanningContext;
    actions: ActionRecord[];
    outcome: string;
    reflection: string;
    successScore: number;
    duration: number;
    metadata: EpisodeMetadata;
}

/**
 * Metadata for episodic records
 */
export interface EpisodeMetadata {
    marketConditions: string;
    riskLevel: 'low' | 'medium' | 'high';
    complexity: number;
    tags: string[];
    anonymized: boolean;
}

/**
 * Semantic memory record for long-term patterns and insights
 */
export interface SemanticRecord {
    id: string;
    timestamp: number;
    pattern: string;
    insight: string;
    confidence: number;
    supportingEpisodes: string[];
    applicableContexts: string[];
    lastUpdated: number;
    useCount: number;
}

/**
 * Experience record combining action and outcome
 */
export interface ExperienceRecord {
    id: string;
    timestamp: number;
    situation: string;
    action: string;
    outcome: string;
    success: boolean;
    lessons: string[];
    applicability: string[];
    anonymized: boolean;
}

/**
 * Pattern record for recurring behaviors or market conditions
 */
export interface PatternRecord {
    id: string;
    name: string;
    description: string;
    conditions: string[];
    actions: string[];
    expectedOutcomes: string[];
    confidence: number;
    occurrences: number;
    lastSeen: number;
}

/**
 * Insight record for learned knowledge
 */
export interface InsightRecord {
    id: string;
    timestamp: number;
    category: 'trading' | 'risk' | 'market' | 'technical' | 'behavioral';
    title: string;
    description: string;
    evidence: string[];
    confidence: number;
    applicableScenarios: string[];
    relatedInsights: string[];
}

/**
 * Query parameters for memory retrieval
 */
export interface MemoryQuery {
    query: string;
    type?: 'episodic' | 'semantic' | 'experience' | 'pattern' | 'insight';
    timeRange?: {
        start: number;
        end: number;
    };
    tags?: string[];
    minConfidence?: number;
    limit?: number;
}

/**
 * Memory retrieval result
 */
export interface MemoryResult {
    records: (EpisodicRecord | SemanticRecord | ExperienceRecord | PatternRecord | InsightRecord)[];
    totalFound: number;
    queryTime: number;
    relevanceScores: number[];
}

/**
 * Memory storage configuration
 */
export interface MemoryConfig {
    maxEpisodicRecords: number;
    maxSemanticRecords: number;
    retentionPeriod: number;
    anonymizationEnabled: boolean;
    compressionThreshold: number;
    indexingEnabled: boolean;
}