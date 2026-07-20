export interface LiquidityInfo {

    pair: string;

    reserve0: string;
    reserve1: string;

    reserve0Formatted: number;
    reserve1Formatted: number;

    totalSupply: string;

    token0: string;
    token1: string;

}

export interface PriceAnalysis {

    tokenPriceETH: number;

    wethReserve: number;

    tokenReserve: number;

}

export interface MarketCapAnalysis {

    ethPriceUSD: number;

    tokenPriceUSD: number;

    liquidityUSD: number;

    marketCapUSD: number;

}
export interface MarketAnalysis {

    ethPriceUSD: number;

    tokenPriceETH: number;

    tokenPriceUSD: number;

    liquidityUSD: number;

    marketCapUSD: number;

    fdvUSD: number;

}