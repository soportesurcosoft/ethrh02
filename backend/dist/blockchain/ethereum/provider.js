import { JsonRpcProvider } from "ethers";
import { env } from "../../core/config/env.js";
export const provider = new JsonRpcProvider(env.ETH_RPC);
export default provider;
//# sourceMappingURL=provider.js.map