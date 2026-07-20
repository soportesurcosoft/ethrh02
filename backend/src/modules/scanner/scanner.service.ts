import { listPairs as listStoredPairs } from "./scanner.store.js";
import type { PairInfo } from "./scanner.types.js";

export function listPairs(): PairInfo[] {
    return listStoredPairs();
}