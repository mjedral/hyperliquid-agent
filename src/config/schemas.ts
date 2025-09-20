import { z } from 'zod';

/**
 * Environment configuration schema with strict validation
 */
export const EnvironmentSchema = z.object({
  // Core configuration
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),

  // LLM Configuration
  LLM_PROVIDER: z.enum(['openai']).default('openai'),
  LLM_API_KEY: z.string().min(1, 'LLM API key is required'),
  LLM_MODEL: z.string().default('gpt-4'),

  // MCP Configuration
  HL_MCP_URL: z
    .string()
    .url('Invalid MCP server URL')
    .default('http://localhost:3000'),
  MCP_TIMEOUT: z.coerce.number().positive().default(30000),

  // Wallet Configuration
  HL_TESTNET_PK: z
    .string()
    .regex(/^0x[a-fA-F0-9]{64}$/, 'Invalid private key format'),
  WALLET_NETWORK: z.enum(['testnet']).default('testnet'), // Only testnet allowed

  // Safety Configuration
  DRY_RUN: z.coerce.boolean().default(true),
  LIVE_MODE: z.coerce.boolean().default(false),
  MAX_POSITION_SIZE: z.coerce.number().positive().default(1000),
  MAX_LEVERAGE: z.coerce.number().positive().max(10).default(5),

  // Storage Configuration
  VECTOR_STORE_PATH: z.string().default('./data/vectors'),
  MEMORY_STORE_PATH: z.string().default('./data/memory'),

  // Agent Configuration
  MAX_STEPS: z.coerce.number().positive().default(100),
  STEP_TIMEOUT: z.coerce.number().positive().default(60000), // 1 minute
});

export type EnvironmentConfig = z.infer<typeof EnvironmentSchema>;

/**
 * Risk configuration schema
 */
export const RiskConfigSchema = z.object({
  maxPositionSize: z.number().positive(),
  maxLeverage: z.number().positive().max(10),
  maxDailyLoss: z.number().positive().optional(),
  maxDrawdown: z.number().positive().optional(),
  stopLossRequired: z.boolean().default(true),
  marketDataMaxAge: z.number().positive().default(30000), // 30 seconds
});

export type RiskConfig = z.infer<typeof RiskConfigSchema>;

/**
 * MCP server configuration schema
 */
export const MCPConfigSchema = z.object({
  url: z.string().url(),
  timeout: z.number().positive(),
  retryAttempts: z.number().nonnegative().default(3),
  retryDelay: z.number().positive().default(1000),
});

export type MCPConfig = z.infer<typeof MCPConfigSchema>;
