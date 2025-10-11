/**
 * Trading data models for Hyperliquid exchange integration
 * Requirements: 1.1
 */

/**
 * Market information for a trading pair
 */
export interface Market {
    symbol: string;
    baseAsset: string;
    quoteAsset: string;
    tickSize: number;
    minSize: number;
    maxSize: number;
    status: 'active' | 'inactive' | 'maintenance';
    lastPrice?: number;
    volume24h?: number;
    priceChange24h?: number;
}

/**
 * Price level in order book
 */
export interface PriceLevel {
    price: number;
    size: number;
    orders: number;
}

/**
 * Order book data for a market
 */
export interface OrderBook {
    symbol: string;
    timestamp: number;
    bids: PriceLevel[];
    asks: PriceLevel[];
    spread: number;
    midPrice: number;
}

/**
 * Candlestick/OHLCV data
 */
export interface Candle {
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    symbol: string;
    interval: string;
}

/**
 * Trading position
 */
export interface Position {
    symbol: string;
    side: 'long' | 'short';
    size: number;
    entryPrice: number;
    markPrice: number;
    unrealizedPnl: number;
    realizedPnl: number;
    leverage: number;
    marginUsed: number;
    liquidationPrice?: number;
    timestamp: number;
}

/**
 * Account balance information
 */
export interface Balance {
    asset: string;
    total: number;
    available: number;
    locked: number;
    usdValue?: number;
}

/**
 * Complete account state
 */
export interface AccountState {
    address: string;
    balances: Balance[];
    positions: Position[];
    totalEquity: number;
    availableMargin: number;
    usedMargin: number;
    marginRatio: number;
    timestamp: number;
}

/**
 * Market snapshot containing current market conditions
 */
export interface MarketSnapshot {
    timestamp: number;
    markets: Market[];
    orderBooks: Record<string, OrderBook>;
    recentCandles: Record<string, Candle[]>;
    marketSummary: {
        totalVolume24h: number;
        activeMarkets: number;
        topMovers: Market[];
    };
}

/**
 * Order parameters for placing trades
 */
export interface PlaceOrderParams {
    symbol: string;
    side: 'buy' | 'sell';
    type: 'market' | 'limit' | 'stop' | 'stop_limit';
    size: number;
    price?: number;
    stopPrice?: number;
    timeInForce?: 'GTC' | 'IOC' | 'FOK';
    reduceOnly?: boolean;
    postOnly?: boolean;
    clientOrderId?: string;
}

/**
 * Parameters for closing a position
 */
export interface CloseParams {
    size?: number; // If not provided, closes entire position
    type?: 'market' | 'limit';
    price?: number; // Required for limit orders
}

/**
 * Transaction result from exchange operations
 */
export interface TxResult {
    success: boolean;
    txHash?: string;
    orderId?: string;
    error?: string;
    timestamp: number;
    gasUsed?: number;
}

/**
 * Order payload for signing
 */
export interface OrderPayload {
    symbol: string;
    side: 'buy' | 'sell';
    size: number;
    price: number;
    nonce: number;
    timestamp: number;
}

/**
 * Signed order ready for submission
 */
export interface SignedOrder {
    payload: OrderPayload;
    signature: string;
    hash: string;
}