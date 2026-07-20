let ethPriceUSD = 0;

let lastUpdate = 0;

export function setETHPrice(price: number) {

    ethPriceUSD = price;

    lastUpdate = Date.now();

}

export function getETHPrice() {

    return {

        symbol: "ETH",

        priceUSD: ethPriceUSD,

        updatedAt: lastUpdate

    };

}