import { NETWORKS } from "./index.js";

import { getDexsByNetwork } from "../dex/dex.manager.js";

import { startScanner } from "../modules/scanner/scanner.engine.js";

export async function startNetworks(): Promise<void> {

    for (const network of NETWORKS) {

        if (!network.enabled) {
            continue;
        }

        console.log(`🌐 Iniciando ${network.name}...`);

        const dexs = getDexsByNetwork(network.id);

        if (dexs.length === 0) {

            console.warn(`⚠️ No hay DEX configurados para ${network.name}`);

            continue;

        }

        for (const dex of dexs) {

            console.log(`   ↳ DEX: ${dex.name}`);

            await startScanner(
                network,
                dex
            );

        }

    }

}