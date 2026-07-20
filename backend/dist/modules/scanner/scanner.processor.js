import { getIO } from "../../core/sockets/socket.js";
import { addPair } from "./scanner.store.js";
import { buildScannerEvent } from "./scanner.dto.js";
import { getTokenInfo } from "../token/token.service.js";
import { analyzeLiquidity } from "../analysis/liquidity.analyzer.js";
import { analyzePrice } from "../analysis/price.analyzer.js";
import { analyzeMarket } from "../analysis/marketcap.analyzer.js";
import { getETHPrice } from "../oracle/oracle.service.js";
import { env } from "../../core/config/env.js";
export async function processPairEvent(network, dex, provider, event) {
    try {
        const args = event.args;
        if (!args)
            return;
        const token0 = String(args[0]);
        const token1 = String(args[1]);
        const pair = String(args[2]);
        const token0Info = await getTokenInfo(provider, token0);
        const token1Info = await getTokenInfo(provider, token1);
        const liquidity = await analyzeLiquidity(provider, pair);
        const price = analyzePrice(liquidity, env.WETH_ADDRESS);
        const oracle = getETHPrice();
        const market = analyzeMarket(token1Info, price, oracle.priceUSD);
        console.log("");
        console.log("============= PRECIO =============");
        console.log(`Precio Token: ${price.tokenPriceETH} ETH`);
        console.log(`Reserva WETH : ${price.wethReserve}`);
        console.log(`Reserva Token: ${price.tokenReserve}`);
        console.log("==================================");
        console.log("");
        console.log("=========== MARKET ===========");
        console.log(`ETH/USD: $${market.ethPriceUSD.toFixed(2)}`);
        console.log(`Token USD: $${market.tokenPriceUSD}`);
        console.log(`Liquidity: $${market.liquidityUSD.toFixed(2)}`);
        console.log(`Market Cap: $${market.marketCapUSD.toFixed(2)}`);
        console.log(`FDV: $${market.fdvUSD.toFixed(2)}`);
        console.log("==============================");
        const data = {
            network: network.id,
            dex: dex.id,
            pair,
            token0,
            token1,
            block: Number(event.blockNumber),
            timestamp: Date.now()
        };
        addPair(data);
        console.clear();
        console.log("==========================================");
        console.log("ETH TRADER PRO");
        console.log("==========================================");
        console.log("");
        console.log("🆕 NUEVO TOKEN");
        console.log("");
        console.log(`Network : ${network.name}`);
        console.log(`DEX     : ${dex.name}`);
        console.log(`Pair    : ${pair}`);
        console.log("");
        console.log(`Token0 : ${token0Info.name} (${token0Info.symbol})`);
        console.log(`Token1 : ${token1Info.name} (${token1Info.symbol})`);
        console.log("");
        console.log(`Supply Token0 : ${token0Info.totalSupply}`);
        console.log(`Supply Token1 : ${token1Info.totalSupply}`);
        console.log("");
        console.log(`Bloque : ${Number(event.blockNumber)}`);
        console.log("");
        console.log("==========================================");
        const dto = buildScannerEvent(data, token0Info, token1Info);
        getIO().emit("new-pair", dto);
    }
    catch (error) {
        console.error("❌ Error procesando token");
        console.error(error);
    }
}
//# sourceMappingURL=scanner.processor.js.map