import { Contract, JsonRpcProvider, formatUnits } from "ethers";

import { UNISWAP_V2_PAIR_ABI } from "./abi/uniswapV2Pair.js";

import { getTokenInfo } from "../token/token.service.js";

import type { LiquidityInfo } from "./analysis.types.js";

export async function analyzeLiquidity(
    provider: JsonRpcProvider,
    pairAddress: string
): Promise<LiquidityInfo> {

    const pair = new Contract(
        pairAddress,
        UNISWAP_V2_PAIR_ABI,
        provider
    );

    const [
        reserves,
        token0,
        token1,
        totalSupply
    ] = await Promise.all([
        pair.getReserves(),
        pair.token0(),
        pair.token1(),
        pair.totalSupply()
    ]);

    const token0Info = await getTokenInfo(
        provider,
        token0
    );

    const token1Info = await getTokenInfo(
        provider,
        token1
    );

    return {

        pair: pairAddress,

        reserve0: reserves[0].toString(),
        reserve1: reserves[1].toString(),

        reserve0Formatted: Number(
            formatUnits(
                reserves[0],
                Number(token0Info.decimals)
            )
        ),

        reserve1Formatted: Number(
            formatUnits(
                reserves[1],
                Number(token1Info.decimals)
            )
        ),

        totalSupply: totalSupply.toString(),

        token0,

        token1

    };

}