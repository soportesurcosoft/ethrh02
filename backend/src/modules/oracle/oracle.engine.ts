import axios from "axios";

import { setETHPrice } from "./oracle.service.js";

const COINGECKO_URL =
    "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd";

export async function updateETHPrice(): Promise<void> {

    try {

        const response = await axios.get(COINGECKO_URL);

        const price = Number(
            response.data.ethereum.usd
        );

        setETHPrice(price);

        console.log("");
        console.log("=========== ORACLE ===========");
        console.log(`ETH/USD: $${price}`);
        console.log("==============================");

    } catch (error) {

        console.error("❌ Error obteniendo precio de ETH");
        console.error(error);

    }

}

export async function startOracle(): Promise<void> {

    await updateETHPrice();

    setInterval(async () => {

        await updateETHPrice();

    }, 60_000);

}