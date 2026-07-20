import { env } from "../core/config/env.js";

import type { NetworkConfig } from "./network.types.js";

export const robinhood: NetworkConfig = {

    id: "robinhood",

    name: "Robinhood",

    chainId: 0,

    rpc: env.ROBINHOOD_RPC,

    factory: env.ROBINHOOD_FACTORY,

    wrappedToken: env.ROBINHOOD_WETH,

    explorer: env.ROBINHOOD_EXPLORER,

    enabled: true

};