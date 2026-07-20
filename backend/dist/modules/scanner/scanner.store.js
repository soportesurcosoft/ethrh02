const latestPairs = [];
export function addPair(pair) {
    latestPairs.unshift(pair);
    if (latestPairs.length > 100) {
        latestPairs.pop();
    }
}
export function listPairs() {
    return latestPairs;
}
//# sourceMappingURL=scanner.store.js.map