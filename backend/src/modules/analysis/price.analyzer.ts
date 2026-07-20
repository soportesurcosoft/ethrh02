import type { LiquidityInfo } from "./analysis.types.js";

export interface PriceAnalysis {

    tokenPriceETH: number;

    wethReserve: number;

    tokenReserve: number;

}

export function analyzePrice(

    liquidity: LiquidityInfo,

    wethAddress: string

): PriceAnalysis {

    const token0IsWETH =
        liquidity.token0.toLowerCase() === wethAddress.toLowerCase();

    const wethReserve = token0IsWETH
        ? liquidity.reserve0Formatted
        : liquidity.reserve1Formatted;

    const tokenReserve = token0IsWETH
        ? liquidity.reserve1Formatted
        : liquidity.reserve0Formatted;

    const tokenPriceETH =
        tokenReserve > 0
            ? wethReserve / tokenReserve
            : 0;

    return {

        tokenPriceETH,

        wethReserve,

        tokenReserve

    };

}