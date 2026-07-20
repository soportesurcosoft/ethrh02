import { JsonRpcProvider } from "ethers";

import { analyzePair } from "./analysis.service.js";

export async function runAnalysis(
    provider: JsonRpcProvider,
    pairAddress: string
) {
    return await analyzePair(
        provider,
        pairAddress
    );
}