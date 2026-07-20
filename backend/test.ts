import { JsonRpcProvider } from "ethers";

const provider = new JsonRpcProvider(
    "https://ethereum-rpc.publicnode.com"
);

async function main() {

    const block = await provider.getBlockNumber();

    console.log(block);

}

main();