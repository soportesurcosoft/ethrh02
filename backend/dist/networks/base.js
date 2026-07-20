import { env } from "../core/config/env.js";
export const base = {
    id: "base",
    name: "Base",
    chainId: 8453,
    rpc: env.BASE_RPC,
    factory: env.BASE_UNISWAP_V2_FACTORY,
    wrappedToken: env.BASE_WETH,
    explorer: "https://basescan.org",
    enabled: true
};
//# sourceMappingURL=base.js.map