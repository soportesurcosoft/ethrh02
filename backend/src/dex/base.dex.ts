import { env } from "../core/config/env.js";

import type { DexConfig } from "./dex.types.js";

export const uniswapV2Base: DexConfig = {

    id: "uniswap-v2",

    network: "base",

    name: "Uniswap V2 Base",

    protocol: "v2",

    factory: env.BASE_UNISWAP_V2_FACTORY,

    enabled: true

};