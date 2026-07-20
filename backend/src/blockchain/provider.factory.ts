import { JsonRpcProvider } from "ethers";

import type { NetworkConfig } from "../networks/network.types.js";

const providers = new Map<string, JsonRpcProvider>();

export function getProvider(
    network: NetworkConfig
): JsonRpcProvider {

    const existing = providers.get(network.id);

    if (existing) {
        return existing;
    }

    const provider = new JsonRpcProvider(
        network.rpc,
        undefined,
        {
            batchMaxCount: 1,
            batchMaxSize: 1,
            batchStallTime: 0
        }
    );

    providers.set(
        network.id,
        provider
    );

    return provider;

}