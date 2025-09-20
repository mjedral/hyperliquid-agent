import { config } from 'dotenv';
import { z } from 'zod';
import {
  EnvironmentSchema,
  RiskConfigSchema,
  MCPConfigSchema,
} from './schemas.js';
import type { EnvironmentConfig, RiskConfig, MCPConfig } from './schemas.js';

/**
 * Configuration loading error class
 */
export class ConfigurationError extends Error {
  constructor(
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = 'ConfigurationError';
  }
}

/**
 * Load and validate environment configuration
 */
export function loadEnvironmentConfig(): EnvironmentConfig {
  // Load .env file if it exists
  config();

  try {
    const parsed = EnvironmentSchema.parse(process.env);

    // Additional security validations
    validateSecurityConstraints(parsed);

    return parsed;
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessages = error.errors
        .map((err) => `${err.path.join('.')}: ${err.message}`)
        .join('\n');

      throw new ConfigurationError(
        `Environment configuration validation failed:\n${errorMessages}`,
        error.errors
      );
    }

    throw new ConfigurationError(
      'Failed to load environment configuration',
      error
    );
  }
}

/**
 * Create risk configuration from environment
 */
export function createRiskConfig(env: EnvironmentConfig): RiskConfig {
  try {
    return RiskConfigSchema.parse({
      maxPositionSize: env.MAX_POSITION_SIZE,
      maxLeverage: env.MAX_LEVERAGE,
      stopLossRequired: true,
      marketDataMaxAge: 30000,
    });
  } catch (error) {
    throw new ConfigurationError('Failed to create risk configuration', error);
  }
}

/**
 * Create MCP configuration from environment
 */
export function createMCPConfig(env: EnvironmentConfig): MCPConfig {
  try {
    return MCPConfigSchema.parse({
      url: env.HL_MCP_URL,
      timeout: env.MCP_TIMEOUT,
      retryAttempts: 3,
      retryDelay: 1000,
    });
  } catch (error) {
    throw new ConfigurationError('Failed to create MCP configuration', error);
  }
}

/**
 * Validate security constraints
 */
function validateSecurityConstraints(config: EnvironmentConfig): void {
  // Ensure testnet-only operation
  if (config.WALLET_NETWORK !== 'testnet') {
    throw new ConfigurationError(
      'Only testnet operation is allowed for security'
    );
  }

  // Validate private key format (additional check)
  if (!config.HL_TESTNET_PK.startsWith('0x')) {
    throw new ConfigurationError('Private key must start with 0x');
  }

  // Ensure reasonable limits
  if (config.MAX_LEVERAGE > 10) {
    throw new ConfigurationError(
      'Maximum leverage cannot exceed 10x for safety'
    );
  }

  // Warn about live mode in development
  if (config.LIVE_MODE && config.NODE_ENV === 'development') {
    console.warn('WARNING: Live mode enabled in development environment');
  }

  // Ensure dry run is enabled by default
  if (!config.DRY_RUN && !config.LIVE_MODE) {
    throw new ConfigurationError(
      'Either DRY_RUN must be true or LIVE_MODE must be explicitly enabled'
    );
  }
}

/**
 * Application configuration container
 */
export interface AppConfig {
  environment: EnvironmentConfig;
  risk: RiskConfig;
  mcp: MCPConfig;
}

/**
 * Load complete application configuration
 */
export function loadAppConfig(): AppConfig {
  const environment = loadEnvironmentConfig();
  const risk = createRiskConfig(environment);
  const mcp = createMCPConfig(environment);

  return {
    environment,
    risk,
    mcp,
  };
}

// Export types and schemas
export type { EnvironmentConfig, RiskConfig, MCPConfig };
export { EnvironmentSchema, RiskConfigSchema, MCPConfigSchema };
