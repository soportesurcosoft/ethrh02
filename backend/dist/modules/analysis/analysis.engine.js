import { analyzePair } from "./analysis.service.js";
export async function runAnalysis(provider, pairAddress) {
    return await analyzePair(provider, pairAddress);
}
//# sourceMappingURL=analysis.engine.js.map