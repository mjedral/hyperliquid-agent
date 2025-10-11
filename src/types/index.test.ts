/**
 * Unit tests for core type definitions and interfaces
 */

import { describe, it, expect } from 'vitest';
import type {
    AgentState,
    PlanningContext,
    Market,
    OrderBook,
    Position,
    ActionRecord,
    EpisodicRecord,
    RiskAssessment,
    RiskFactor
} from './index.js';

import {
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
} from './index.js';

describe('Type Definitions', () => {
    describe('AgentState Interface', () => {
        it('should create valid AgentState object', () => {
            const planningContext: PlanningContext = {
                objective: 'Test objective',
                hypothesis: 'Test hypothesis',
                requiredData: ['market_data', 'account_state'],
                plannedActions: [],
                successCriteria: ['criteria1', 'criteria2']
            };

            const riskAssessment: RiskAssessment = {
                id: 'risk-1',
                timestamp: Date.now(),
                overallScore: 25,
                riskLevel: 'low',
                factors: [],
                recommendations: ['recommendation1'],
                maxPositionSize: 1000,
                maxLeverage: 5,
                allowedActions: ['query_market'],
                blockedActions: ['place_order'],
                validUntil: Date.now() + 3600000
            };

            const agentState: AgentState = {
                currentGoal: 'Test goal',
                planningContext,
                actionHistory: [],
                marketData: {
                    timestamp: Date.now(),
                    markets: [],
                    orderBooks: {},
                    recentCandles: {},
                    marketSummary: {
                        totalVolume24h: 0,
                        activeMarkets: 0,
                        topMovers: []
                    }
                },
                accountState: {
                    address: '0x123',
                    balances: [],
                    positions: [],
                    totalEquity: 0,
                    availableMargin: 0,
                    usedMargin: 0,
                    marginRatio: 0,
                    timestamp: Date.now()
                },
                ragContext: [],
                episodicMemory: [],
                riskAssessment,
                dryRunMode: true,
                stepCount: 0,
                maxSteps: 100
            };

            expect(agentState.currentGoal).toBe('Test goal');
            expect(agentState.dryRunMode).toBe(true);
            expect(agentState.stepCount).toBe(0);
            expect(agentState.riskAssessment.riskLevel).toBe('low');
        });
    });

    describe('Trading Data Models', () => {
        it('should create valid Market object', () => {
            const market: Market = {
                symbol: 'BTC-USD',
                baseAsset: 'BTC',
                quoteAsset: 'USD',
                tickSize: 0.01,
                minSize: 0.001,
                maxSize: 1000,
                status: 'active',
                lastPrice: 50000,
                volume24h: 1000000,
                priceChange24h: 0.05
            };

            expect(market.symbol).toBe('BTC-USD');
            expect(market.status).toBe('active');
            expect(market.lastPrice).toBe(50000);
        });

        it('should create valid OrderBook object', () => {
            const orderBook: OrderBook = {
                symbol: 'BTC-USD',
                timestamp: Date.now(),
                bids: [
                    { price: 49999, size: 1.5, orders: 3 },
                    { price: 49998, size: 2.0, orders: 5 }
                ],
                asks: [
                    { price: 50001, size: 1.2, orders: 2 },
                    { price: 50002, size: 1.8, orders: 4 }
                ],
                spread: 2,
                midPrice: 50000
            };

            expect(orderBook.symbol).toBe('BTC-USD');
            expect(orderBook.bids).toHaveLength(2);
            expect(orderBook.asks).toHaveLength(2);
            expect(orderBook.spread).toBe(2);
        });

        it('should create valid Position object', () => {
            const position: Position = {
                symbol: 'BTC-USD',
                side: 'long',
                size: 1.5,
                entryPrice: 49500,
                markPrice: 50000,
                unrealizedPnl: 750,
                realizedPnl: 0,
                leverage: 2,
                marginUsed: 37500,
                liquidationPrice: 25000,
                timestamp: Date.now()
            };

            expect(position.symbol).toBe('BTC-USD');
            expect(position.side).toBe('long');
            expect(position.unrealizedPnl).toBe(750);
        });
    });

    describe('Action Records', () => {
        it('should create valid ActionRecord object', () => {
            const actionRecord: ActionRecord = {
                id: 'action-1',
                timestamp: Date.now(),
                type: 'mcp_call',
                description: 'Get market data',
                input: { symbol: 'BTC-USD' },
                output: { price: 50000 },
                status: 'completed',
                success: true,
                duration: 150,
                riskScore: 10,
                metadata: {
                    nodeType: 'planner',
                    cycleId: 'cycle-1',
                    retryCount: 0,
                    tags: ['market_data']
                }
            };

            expect(actionRecord.type).toBe('mcp_call');
            expect(actionRecord.success).toBe(true);
            expect(actionRecord.riskScore).toBe(10);
        });
    });

    describe('Memory Records', () => {
        it('should create valid EpisodicRecord object', () => {
            const episodicRecord: EpisodicRecord = {
                id: 'episode-1',
                timestamp: Date.now(),
                cycleId: 'cycle-1',
                goal: 'Analyze market conditions',
                plan: {
                    objective: 'Get market overview',
                    hypothesis: 'Market is bullish',
                    requiredData: ['orderbook', 'recent_trades'],
                    plannedActions: [],
                    successCriteria: ['data_retrieved']
                },
                actions: [],
                outcome: 'Successfully retrieved market data',
                reflection: 'Market shows strong buying pressure',
                successScore: 85,
                duration: 5000,
                metadata: {
                    marketConditions: 'bullish',
                    riskLevel: 'low',
                    complexity: 3,
                    tags: ['market_analysis'],
                    anonymized: true
                }
            };

            expect(episodicRecord.goal).toBe('Analyze market conditions');
            expect(episodicRecord.successScore).toBe(85);
            expect(episodicRecord.metadata.riskLevel).toBe('low');
        });
    });

    describe('Risk Assessment', () => {
        it('should create valid RiskAssessment object', () => {
            const riskFactor: RiskFactor = {
                id: 'factor-1',
                name: 'Market Volatility',
                category: 'market',
                score: 30,
                weight: 0.4,
                description: 'High volatility detected',
                severity: 'medium',
                mitigation: 'Reduce position size'
            };

            const riskAssessment: RiskAssessment = {
                id: 'risk-1',
                timestamp: Date.now(),
                overallScore: 35,
                riskLevel: 'medium',
                factors: [riskFactor],
                recommendations: ['Reduce leverage', 'Set stop loss'],
                maxPositionSize: 500,
                maxLeverage: 3,
                allowedActions: ['query_data', 'small_trades'],
                blockedActions: ['large_trades'],
                validUntil: Date.now() + 1800000
            };

            expect(riskAssessment.riskLevel).toBe('medium');
            expect(riskAssessment.factors).toHaveLength(1);
            expect(riskAssessment.maxLeverage).toBe(3);
        });
    });
});

describe('Error Classes', () => {
    it('should create ConfigurationError with proper properties', () => {
        const error = new ConfigurationError('Missing API key', { field: 'API_KEY' });

        expect(error.name).toBe('ConfigurationError');
        expect(error.code).toBe('CONFIG_ERROR');
        expect(error.category).toBe('configuration');
        expect(error.message).toBe('Missing API key');
        expect(error.details).toEqual({ field: 'API_KEY' });
        expect(error.timestamp).toBeTypeOf('number');
    });

    it('should create NetworkError with retry information', () => {
        const error = new NetworkError('Connection timeout', true, 408);

        expect(error.name).toBe('NetworkError');
        expect(error.code).toBe('NETWORK_ERROR');
        expect(error.category).toBe('network');
        expect(error.retryable).toBe(true);
        expect(error.statusCode).toBe(408);
    });

    it('should create MarketDataError with symbol context', () => {
        const error = new MarketDataError('Stale data', 'BTC-USD', 'orderbook');

        expect(error.name).toBe('MarketDataError');
        expect(error.code).toBe('MARKET_DATA_ERROR');
        expect(error.category).toBe('market_data');
        expect(error.symbol).toBe('BTC-USD');
        expect(error.dataType).toBe('orderbook');
    });

    it('should create WalletError with operation context', () => {
        const error = new WalletError('Insufficient balance', 'place_order', false);

        expect(error.name).toBe('WalletError');
        expect(error.code).toBe('WALLET_ERROR');
        expect(error.category).toBe('wallet');
        expect(error.operation).toBe('place_order');
        expect(error.recoverable).toBe(false);
    });

    it('should create RiskError with violated limits', () => {
        const error = new RiskError('Position size exceeded', ['max_position_size'], 85);

        expect(error.name).toBe('RiskError');
        expect(error.code).toBe('RISK_ERROR');
        expect(error.category).toBe('risk');
        expect(error.violatedLimits).toEqual(['max_position_size']);
        expect(error.riskScore).toBe(85);
    });

    it('should create MemoryError with memory type', () => {
        const error = new MemoryError('Storage full', 'episodic', 'store');

        expect(error.name).toBe('MemoryError');
        expect(error.code).toBe('MEMORY_ERROR');
        expect(error.category).toBe('memory');
        expect(error.memoryType).toBe('episodic');
        expect(error.operation).toBe('store');
    });

    it('should create ValidationError with field information', () => {
        const error = new ValidationError('Invalid type', 'price', 'number', 'string');

        expect(error.name).toBe('ValidationError');
        expect(error.code).toBe('VALIDATION_ERROR');
        expect(error.category).toBe('validation');
        expect(error.field).toBe('price');
        expect(error.expectedType).toBe('number');
        expect(error.actualValue).toBe('string');
    });

    it('should create ExecutionError with action context', () => {
        const error = new ExecutionError('Action failed', 'action-123', 'planner');

        expect(error.name).toBe('ExecutionError');
        expect(error.code).toBe('EXECUTION_ERROR');
        expect(error.category).toBe('execution');
        expect(error.actionId).toBe('action-123');
        expect(error.nodeType).toBe('planner');
    });

    it('should create TimeoutError with timeout information', () => {
        const error = new TimeoutError('Operation timed out', 5000, 'mcp_call');

        expect(error.name).toBe('TimeoutError');
        expect(error.code).toBe('TIMEOUT_ERROR');
        expect(error.category).toBe('timeout');
        expect(error.timeoutMs).toBe(5000);
        expect(error.operation).toBe('mcp_call');
    });

    it('should create SecurityError with severity level', () => {
        const error = new SecurityError('Mainnet detected', 'critical', 'network_check');

        expect(error.name).toBe('SecurityError');
        expect(error.code).toBe('SECURITY_ERROR');
        expect(error.category).toBe('security');
        expect(error.severity).toBe('critical');
        expect(error.securityCheck).toBe('network_check');
    });
});