import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadEnvironmentConfig, ConfigurationError } from './index.js';

describe('Configuration Loading', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    // Reset environment
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    // Restore original environment
    process.env = originalEnv;
  });

  it('should load valid configuration', () => {
    // Set required environment variables
    process.env.LLM_API_KEY = 'sk-test123';
    process.env.HL_TESTNET_PK =
      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef';

    const config = loadEnvironmentConfig();

    expect(config.NODE_ENV).toBe('test'); // Running in test environment
    expect(config.WALLET_NETWORK).toBe('testnet');
    expect(config.DRY_RUN).toBe(true);
    expect(config.LLM_API_KEY).toBe('sk-test123');
  });

  it('should throw error for missing required fields', () => {
    // Don't set required fields
    delete process.env.LLM_API_KEY;
    delete process.env.HL_TESTNET_PK;

    expect(() => loadEnvironmentConfig()).toThrow(ConfigurationError);
  });

  it('should throw error for invalid private key format', () => {
    process.env.LLM_API_KEY = 'sk-test123';
    process.env.HL_TESTNET_PK = 'invalid-key';

    expect(() => loadEnvironmentConfig()).toThrow(ConfigurationError);
  });

  it('should enforce testnet-only operation', () => {
    process.env.LLM_API_KEY = 'sk-test123';
    process.env.HL_TESTNET_PK =
      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef';
    process.env.WALLET_NETWORK = 'mainnet';

    expect(() => loadEnvironmentConfig()).toThrow(ConfigurationError);
  });

  it('should validate leverage limits', () => {
    process.env.LLM_API_KEY = 'sk-test123';
    process.env.HL_TESTNET_PK =
      '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef';
    process.env.MAX_LEVERAGE = '15';

    expect(() => loadEnvironmentConfig()).toThrow(ConfigurationError);
  });
});
