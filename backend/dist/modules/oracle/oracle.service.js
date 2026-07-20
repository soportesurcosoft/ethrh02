let ethPriceUSD = 0;
let lastUpdate = 0;
export function setETHPrice(price) {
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
//# sourceMappingURL=oracle.service.js.map