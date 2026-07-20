import { Contract } from "ethers";
import { getProvider } from "../../blockchain/provider.factory.js";
import { UNISWAP_V2_FACTORY_ABI } from "./abi/uniswapV2Factory.js";
import { startPolling } from "./scanner.poller.js";
const started = new Set();
export async function startScanner(network, dex) {
    if (started.has(network.id)) {
        return;
    }
    started.add(network.id);
    const provider = getProvider(network);
    console.log("");
    console.log(`🚀 Scanner ${network.name} (${dex.name})`);
    const factory = new Contract(dex.factory, UNISWAP_V2_FACTORY_ABI, provider);
    await startPolling(network, dex, provider, factory);
}
//# sourceMappingURL=scanner.engine.js.map