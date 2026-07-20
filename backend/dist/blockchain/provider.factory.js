import { JsonRpcProvider } from "ethers";
const providers = new Map();
export function getProvider(network) {
    const existing = providers.get(network.id);
    if (existing) {
        return existing;
    }
    const provider = new JsonRpcProvider(network.rpc);
    providers.set(network.id, provider);
    return provider;
}
//# sourceMappingURL=provider.factory.js.map