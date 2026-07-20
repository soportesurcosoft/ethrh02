import { DEXS } from "./index.js";
export function getDexsByNetwork(networkId) {
    return DEXS.filter(dex => dex.network === networkId &&
        dex.enabled);
}
//# sourceMappingURL=dex.manager.js.map