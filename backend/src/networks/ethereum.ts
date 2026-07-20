import { env } from "../core/config/env.js";

import type { NetworkConfig } from "./network.types.js";

export const ethereum: NetworkConfig = {

    id: "ethereum",

    name: "Ethereum",

    chainId: 1,

    rpc: env.ETH_RPC,

    factory: env.UNISWAP_V2_FACTORY,

    wrappedToken: env.WETH_ADDRESS,

    explorer: "https://etherscan.io",

    enabled: true

};