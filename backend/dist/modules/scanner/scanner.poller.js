import { Interface } from "ethers";
import { processPairEvent } from "./scanner.processor.js";
import { UNISWAP_V2_FACTORY_ABI } from "./abi/uniswapV2Factory.js";
import { PAIR_CREATED_TOPIC } from "./scanner.constants.js";
const factoryInterface = new Interface(UNISWAP_V2_FACTORY_ABI);
export async function startPolling(network, dex, provider, factory) {
    const currentBlock = await provider.getBlockNumber();
    let lastProcessedBlock = Math.max(0, currentBlock - 2);
    console.log(`📦 Bloque inicial: ${lastProcessedBlock}`);
    await scanRange(network, dex, provider, factory, Math.max(0, lastProcessedBlock - 100), lastProcessedBlock);
    setInterval(async () => {
        try {
            const latestBlock = await provider.getBlockNumber();
            const targetBlock = Math.max(0, latestBlock - 2);
            if (targetBlock <= lastProcessedBlock) {
                return;
            }
            await scanRange(network, dex, provider, factory, lastProcessedBlock + 1, targetBlock);
            lastProcessedBlock = targetBlock;
        }
        catch (error) {
            console.error(`❌ Error scanner ${network.name}/${dex.name}:`, error);
        }
    }, 5000);
}
async function scanRange(network, dex, provider, factory, fromBlock, toBlock) {
    if (fromBlock > toBlock) {
        return;
    }
    const logs = await provider.getLogs({
        address: dex.factory,
        topics: [
            PAIR_CREATED_TOPIC
        ],
        fromBlock,
        toBlock
    });
    for (const log of logs) {
        const parsed = factoryInterface.parseLog(log);
        if (!parsed) {
            continue;
        }
        await processPairEvent(network, dex, provider, {
            ...log,
            args: parsed.args
        });
    }
}
//# sourceMappingURL=scanner.poller.js.map