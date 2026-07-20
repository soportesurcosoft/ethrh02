import { JsonRpcProvider } from "ethers";

import { getTokenInfo } from "../token/token.service.js";

import { analyzeLiquidity } from "./liquidity.analyzer.js";
import { analyzePrice } from "./price.analyzer.js";

import { env } from "../../core/config/env.js";

export async function analyzePair(
    provider: JsonRpcProvider,
    pairAddress: string
) {

    const liquidity = await analyzeLiquidity(
        provider,
        pairAddress
    );

    const price = analyzePrice(
        liquidity,
        env.WETH_ADDRESS
    );

    const tokenAddress =
        liquidity.token0.toLowerCase() === env.WETH_ADDRESS.toLowerCase()
            ? liquidity.token1
            : liquidity.token0;

    const token = await getTokenInfo(
        provider,
        tokenAddress
    );

    return {

        token,

        liquidity,

        price

    };

}