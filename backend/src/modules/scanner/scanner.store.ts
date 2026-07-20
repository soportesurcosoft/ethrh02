import type { PairInfo } from "./scanner.types.js";

const latestPairs: PairInfo[] = [];

export function addPair(pair: PairInfo) {
  latestPairs.unshift(pair);

  if (latestPairs.length > 100) {
    latestPairs.pop();
  }
}

export function listPairs(): PairInfo[] {
  return latestPairs;
}