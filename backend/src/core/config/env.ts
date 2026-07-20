import dotenv from "dotenv";

dotenv.config();

export const env = {

    PORT: Number(process.env.PORT) || 3000,

    ETH_RPC:
        process.env.ETH_RPC ?? "",

    UNISWAP_V2_FACTORY:
        process.env.UNISWAP_V2_FACTORY ?? "",

    WETH_ADDRESS:
        process.env.WETH_ADDRESS ?? "",

    BASE_RPC:
        process.env.BASE_RPC ?? "",

    BASE_UNISWAP_V2_FACTORY:
        process.env.BASE_UNISWAP_V2_FACTORY ?? "",

    BASE_WETH:
        process.env.BASE_WETH ?? "",

    ROBINHOOD_RPC:
        process.env.ROBINHOOD_RPC ?? "",

    ROBINHOOD_FACTORY:
        process.env.ROBINHOOD_FACTORY ?? "",

    ROBINHOOD_ROUTER:
        process.env.ROBINHOOD_ROUTER ?? "",

    ROBINHOOD_WETH:
        process.env.ROBINHOOD_WETH ?? "",

    ROBINHOOD_EXPLORER:
        process.env.ROBINHOOD_EXPLORER ?? ""

};

if (!env.ETH_RPC) {
    throw new Error("ETH_RPC no está configurado en el archivo .env");
}

if (!env.UNISWAP_V2_FACTORY) {
    throw new Error("UNISWAP_V2_FACTORY no está configurado en el archivo .env");
}

if (!env.WETH_ADDRESS) {
    throw new Error("WETH_ADDRESS no está configurado en el archivo .env");
}

if (!env.BASE_RPC) {
    throw new Error("BASE_RPC no está configurado en el archivo .env");
}

if (!env.BASE_UNISWAP_V2_FACTORY) {
    throw new Error("BASE_UNISWAP_V2_FACTORY no está configurado en el archivo .env");
}

if (!env.BASE_WETH) {
    throw new Error("BASE_WETH no está configurado en el archivo .env");
}

if (!env.ROBINHOOD_RPC) {
    throw new Error("ROBINHOOD_RPC no está configurado en el archivo .env");
}

if (!env.ROBINHOOD_FACTORY) {
    throw new Error("ROBINHOOD_FACTORY no está configurado en el archivo .env");
}

if (!env.ROBINHOOD_ROUTER) {
    throw new Error("ROBINHOOD_ROUTER no está configurado en el archivo .env");
}

if (!env.ROBINHOOD_WETH) {
    throw new Error("ROBINHOOD_WETH no está configurado en el archivo .env");
}

console.log("BASE_RPC:", process.env.BASE_RPC);