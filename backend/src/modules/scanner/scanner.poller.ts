import {
    Contract,
    Interface,
    JsonRpcProvider
} from "ethers";

import type { NetworkConfig } from "../../networks/network.types.js";
import type { DexConfig } from "../../dex/dex.types.js";

import { processPairEvent } from "./scanner.processor.js";

import { UNISWAP_V2_FACTORY_ABI } from "./abi/uniswapV2Factory.js";
import { PAIR_CREATED_TOPIC } from "./scanner.constants.js";

const factoryInterface = new Interface(
    UNISWAP_V2_FACTORY_ABI
);

const MAX_BLOCK_RANGE = 10;

export async function startPolling(
    network: NetworkConfig,
    dex: DexConfig,
    provider: JsonRpcProvider,
    factory: Contract
): Promise<void> {

    const currentBlock = await provider.getBlockNumber();

    let lastProcessedBlock = Math.max(
        0,
        currentBlock - 2
    );

    console.log(`📦 Bloque inicial: ${lastProcessedBlock}`);

    try {

        await scanRange(
            network,
            dex,
            provider,
            factory,
            Math.max(0, lastProcessedBlock - 100),
            lastProcessedBlock
        );

    } catch (error: any) {

        console.error(
            `❌ Error inicial ${network.name}/${dex.name}:`,
            error?.shortMessage ?? error
        );

    }

    setInterval(async () => {

        try {

            const latestBlock =
                await provider.getBlockNumber();

            const targetBlock = Math.max(
                0,
                latestBlock - 2
            );

            if (targetBlock <= lastProcessedBlock) {
                return;
            }

            await scanRange(
                network,
                dex,
                provider,
                factory,
                lastProcessedBlock + 1,
                targetBlock
            );

            lastProcessedBlock = targetBlock;

        } catch (error: any) {

            const message =
                error?.shortMessage ??
                error?.message ??
                "";

            if (
                message.includes("Too Many Requests") ||
                message.includes("-32005") ||
                message.includes("over rate limit")
            ) {

                console.warn(
                    `⚠️ Rate limit ${network.name}/${dex.name}`
                );

                return;

            }

            console.error(
                `❌ Error scanner ${network.name}/${dex.name}:`,
                error
            );

        }

    }, 5000);

}

async function scanRange(
    network: NetworkConfig,
    dex: DexConfig,
    provider: JsonRpcProvider,
    factory: Contract,
    fromBlock: number,
    toBlock: number
): Promise<void> {

    if (fromBlock > toBlock) {
        return;
    }

    for (
        let start = fromBlock;
        start <= toBlock;
        start += MAX_BLOCK_RANGE
    ) {

        const end = Math.min(
            start + MAX_BLOCK_RANGE - 1,
            toBlock
        );

        const logs = await provider.getLogs({

            address: dex.factory,

            topics: [
                PAIR_CREATED_TOPIC
            ],

            fromBlock: start,

            toBlock: end

        });

        await Promise.all(

            logs.map(async (log) => {

                const parsed =
                    factoryInterface.parseLog(log);

                if (!parsed) {
                    return;
                }

                await processPairEvent(
                    network,
                    dex,
                    provider,
                    {
                        ...log,
                        args: parsed.args
                    }
                );

            })

        );

    }

}