import { env } from "../core/config/env.js";
export const uniswapV2Robinhood = {
    id: "uniswap-v2",
    network: "robinhood",
    name: "Uniswap V2 Robinhood",
    protocol: "v2",
    factory: env.ROBINHOOD_FACTORY,
    router: env.ROBINHOOD_ROUTER,
    enabled: true
};
//# sourceMappingURL=robinhood.dex.js.map