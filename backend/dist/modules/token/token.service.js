import { Contract } from "ethers";
import { ERC20_ABI } from "./abi/erc20.js";
export async function getTokenInfo(provider, address) {
    const token = new Contract(address, ERC20_ABI, provider);
    const [name, symbol, decimals, totalSupply] = await Promise.all([
        token.name(),
        token.symbol(),
        token.decimals(),
        token.totalSupply()
    ]);
    return {
        address,
        name,
        symbol,
        decimals,
        totalSupply: totalSupply.toString()
    };
}
//# sourceMappingURL=token.service.js.map