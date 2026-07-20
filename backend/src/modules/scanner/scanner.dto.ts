import type { PairInfo } from "./scanner.types.js";
import type { TokenInfo } from "../token/token.types.js";

export interface ScannerEventDTO {

    network: string;

    pair: string;

    token0: string;
    token1: string;

    block: number;

    timestamp: number;

    token0Info: {

        address: string;

        name: string;

        symbol: string;

        decimals: number;

        totalSupply: string;

    };

    token1Info: {

        address: string;

        name: string;

        symbol: string;

        decimals: number;

        totalSupply: string;

    };

}

export function buildScannerEvent(

    pair: PairInfo,

    token0: TokenInfo,

    token1: TokenInfo

): ScannerEventDTO {

    return {

        network: pair.network,

        pair: pair.pair,

        token0: pair.token0,
        token1: pair.token1,

        block: Number(pair.block),

        timestamp: Number(pair.timestamp),

        token0Info: {

            address: token0.address,

            name: token0.name,

            symbol: token0.symbol,

            decimals: Number(token0.decimals),

            totalSupply: String(token0.totalSupply)

        },

        token1Info: {

            address: token1.address,

            name: token1.name,

            symbol: token1.symbol,

            decimals: Number(token1.decimals),

            totalSupply: String(token1.totalSupply)

        }

    };

}