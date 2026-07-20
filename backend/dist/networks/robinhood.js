import { env } from "../core/config/env.js";
export const robinhood = {
    id: "robinhood",
    name: "Robinhood",
    chainId: 0,
    rpc: env.ROBINHOOD_RPC,
    factory: env.ROBINHOOD_FACTORY,
    wrappedToken: env.ROBINHOOD_WETH,
    explorer: env.ROBINHOOD_EXPLORER,
    enabled: true
};
//# sourceMappingURL=robinhood.js.map