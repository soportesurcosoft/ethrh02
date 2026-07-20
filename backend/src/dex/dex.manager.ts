import { DEXS } from "./index.js";

export function getDexsByNetwork(
    networkId: string
) {

    return DEXS.filter(

        dex =>

            dex.network === networkId &&
            dex.enabled

    );

}