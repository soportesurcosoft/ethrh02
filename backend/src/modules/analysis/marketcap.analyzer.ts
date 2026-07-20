import type { TokenInfo } from "../token/token.types.js";
import type { PriceAnalysis } from "./price.analyzer.js";
import type { MarketAnalysis } from "./analysis.types.js";

export function analyzeMarket(

    token: TokenInfo,

    price: PriceAnalysis,

    ethPriceUSD: number

): MarketAnalysis {

    const tokenPriceUSD =
        price.tokenPriceETH * ethPriceUSD;

    const supply =
        Number(token.totalSupply) /
        Math.pow(10, Number(token.decimals));

    const marketCapUSD =
        supply * tokenPriceUSD;

    const liquidityUSD =
        price.wethReserve *
        ethPriceUSD *
        2;

    return {

        ethPriceUSD,

        tokenPriceETH: price.tokenPriceETH,

        tokenPriceUSD,

        liquidityUSD,

        marketCapUSD,

        fdvUSD: marketCapUSD

    };

}