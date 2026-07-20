import { env } from "../core/config/env.js";

import type { DexConfig } from "./dex.types.js";

export const uniswapV2Robinhood: DexConfig = {

    id: "uniswap-v2",

    network: "robinhood",

    name: "Uniswap V2 Robinhood",

    protocol: "v2",

    factory: env.ROBINHOOD_FACTORY,

    router: env.ROBINHOOD_ROUTER,

    enabled: true

};