import provider from "./provider.js";
import { formatUnits } from "ethers";
export async function getNetworkInfo() {
    const network = await provider.getNetwork();
    const latestBlock = await provider.getBlockNumber();
    const feeData = await provider.getFeeData();
    return {
        network: network.name,
        chainId: Number(network.chainId),
        latestBlock,
        gasPrice: feeData.gasPrice
            ? `${formatUnits(feeData.gasPrice, "gwei")} Gwei`
            : "No disponible"
    };
}
//# sourceMappingURL=network.js.map