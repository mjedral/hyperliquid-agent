# Hyperliquid AI Agent

An autonomous AI trading agent for Hyperliquid testnet built with TypeScript, LangChain/JS, and LangGraph.

## Features

- Autonomous decision-making with LangGraph state machine
- Testnet-only operation with comprehensive safety controls
- MCP integration for Hyperliquid exchange operations
- RAG system for domain knowledge and learning
- Episodic and semantic memory systems
- Real-time risk management and position limits
- Comprehensive logging and observability

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

4. **Run in development:**
   ```bash
   npm run dev
   ```

5. **Run tests:**
   ```bash
   npm test
   ```

## Configuration

The agent requires several environment variables. See `.env.example` for a complete list.

### Required Variables

- `LLM_API_KEY`: OpenAI API key for LLM operations
- `HL_TESTNET_PK`: Private key for testnet wallet (must start with 0x)

### Safety Features

- **Testnet Only**: Agent only operates on Hyperliquid testnet
- **Dry Run Mode**: Default mode simulates all operations
- **Position Limits**: Configurable maximum position size and leverage
- **Risk Management**: Real-time risk assessment and controls

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run test` - Run test suite
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Architecture

The agent follows a perception-action loop architecture:

1. **Perception**: Gather market data and account state
2. **Planning**: Analyze data and plan actions using LLM
3. **Action**: Execute trades or queries through MCP
4. **Observation**: Evaluate outcomes and update memory
5. **Learning**: Store experiences for future decisions

## Security

- Private keys loaded only from environment variables
- All sensitive data redacted from logs
- Testnet-only operation enforced at startup
- Comprehensive input validation and error handling

## License

MIT