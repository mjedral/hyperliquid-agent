import { loadAppConfig, ConfigurationError } from './config/index.js';

/**
 * Main entry point for the Hyperliquid AI Agent
 */
async function main(): Promise<void> {
    try {
        console.log('Starting Hyperliquid AI Agent...');

        // Load and validate configuration
        const config = loadAppConfig();

        console.log('Configuration loaded successfully');
        console.log(`Environment: ${config.environment.NODE_ENV}`);
        console.log(`Network: ${config.environment.WALLET_NETWORK}`);
        console.log(`Dry Run: ${config.environment.DRY_RUN}`);
        console.log(`Live Mode: ${config.environment.LIVE_MODE}`);

        // TODO: Initialize agent components in subsequent tasks
        console.log('Agent initialization will be implemented in subsequent tasks');

    } catch (error) {
        if (error instanceof ConfigurationError) {
            console.error('Configuration Error:', error.message);
            if (error.details) {
                console.error('Details:', error.details);
            }
            process.exit(1);
        }

        console.error('Unexpected error:', error);
        process.exit(1);
    }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

// Start the application
main().catch((error) => {
    console.error('Failed to start application:', error);
    process.exit(1);
});