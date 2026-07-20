import { Contract, JsonRpcProvider } from "ethers";

import { ERC20_ABI } from "./abi/erc20.js";
import type { TokenInfo } from "./token.types.js";

const tokenCache = new Map<string, TokenInfo>();

export async function getTokenInfo(
    provider: JsonRpcProvider,
    address: string
): Promise<TokenInfo> {

    const key = address.toLowerCase();

    const cached = tokenCache.get(key);

    if (cached) {
        return cached;
    }

    const token = new Contract(
        address,
        ERC20_ABI,
        provider
    );

    const [
        name,
        symbol,
        decimals,
        totalSupply
    ] = await Promise.all([

        safeName(token),

        safeSymbol(token),

        safeDecimals(token),

        safeTotalSupply(token)

    ]);

    const info: TokenInfo = {

        address,

        name,

        symbol,

        decimals,

        totalSupply

    };

    tokenCache.set(
        key,
        info
    );

    return info;

}

async function safeName(
    token: Contract
): Promise<string> {

    try {

        return await token.name();

    } catch {

        return "Unknown";

    }

}

async function safeSymbol(
    token: Contract
): Promise<string> {

    try {

        return await token.symbol();

    } catch {

        return "UNKNOWN";

    }

}

async function safeDecimals(
    token: Contract
): Promise<number> {

    try {

        return Number(
            await token.decimals()
        );

    } catch {

        return 18;

    }

}

async function safeTotalSupply(
    token: Contract
): Promise<string> {

    try {

        return (
            await token.totalSupply()
        ).toString();

    } catch {

        return "0";

    }

}