/**
 * Risk assessment and safety control interfaces
 * Requirements: 5.1
 */

/**
 * Risk factor contributing to overall assessment
 */
export interface RiskFactor {
    id: string;
    name: string;
    category: 'market' | 'position' | 'liquidity' | 'technical' | 'operational';
    score: number; // 0-100
    weight: number; // 0-1
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    mitigation?: string;
}

/**
 * Comprehensive risk assessment
 */
export interface RiskAssessment {
    id: string;
    timestamp: number;
    overallScore: number; // 0-100
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    factors: RiskFactor[];
    recommendations: string[];
    maxPositionSize: number;
    maxLeverage: number;
    allowedActions: string[];
    blockedActions: string[];
    validUntil: number;
}

/**
 * Position size limits based on risk assessment
 */
export interface PositionLimits {
    maxSize: number;
    maxLeverage: number;
    maxNotional: number;
    maxDrawdown: number;
    stopLossRequired: boolean;
    takeProfitRecommended: boolean;
}

/**
 * Market risk indicators
 */
export interface MarketRisk {
    volatility: number;
    liquidity: number;
    spread: number;
    volume: number;
    priceImpact: number;
    marketDepth: number;
    timestamp: number;
}

/**
 * Portfolio risk metrics
 */
export interface PortfolioRisk {
    totalExposure: number;
    concentration: number;
    correlation: number;
    var95: number; // Value at Risk 95%
    expectedShortfall: number;
    sharpeRatio: number;
    maxDrawdown: number;
    timestamp: number;
}

/**
 * Risk limits configuration
 */
export interface RiskLimits {
    maxPositionSize: number;
    maxLeverage: number;
    maxDailyLoss: number;
    maxDrawdown: number;
    maxConcentration: number;
    minLiquidity: number;
    maxSpread: number;
    stopLossRequired: boolean;
}

/**
 * Risk monitoring alert
 */
export interface RiskAlert {
    id: string;
    timestamp: number;
    severity: 'info' | 'warning' | 'error' | 'critical';
    category: string;
    message: string;
    currentValue: number;
    threshold: number;
    recommendedAction: string;
    acknowledged: boolean;
}

/**
 * Safety control status
 */
export interface SafetyStatus {
    dryRunMode: boolean;
    liveMode: boolean;
    emergencyStop: boolean;
    riskLimitsActive: boolean;
    lastRiskCheck: number;
    activeAlerts: RiskAlert[];
    systemHealth: 'healthy' | 'degraded' | 'critical';
}

/**
 * Risk validation result
 */
export interface RiskValidation {
    passed: boolean;
    riskScore: number;
    violations: string[];
    warnings: string[];
    recommendations: string[];
    limits: PositionLimits;
    timestamp: number;
}