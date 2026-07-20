export function analyzeMarket(token, price, ethPriceUSD) {
    const tokenPriceUSD = price.tokenPriceETH * ethPriceUSD;
    const supply = Number(token.totalSupply) /
        Math.pow(10, Number(token.decimals));
    const marketCapUSD = supply * tokenPriceUSD;
    const liquidityUSD = price.wethReserve *
        ethPriceUSD *
        2;
    return {
        ethPriceUSD,
        tokenPriceETH: price.tokenPriceETH,
        tokenPriceUSD,
        liquidityUSD,
        marketCapUSD,
        fdvUSD: marketCapUSD
    };
}
//# sourceMappingURL=marketcap.analyzer.js.map