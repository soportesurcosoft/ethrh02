import { getNetworkInfo } from "../../blockchain/ethereum/index.js";
export async function networkInfo(_req, res) {
    try {
        const info = await getNetworkInfo();
        res.json(info);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Error obteniendo información de Ethereum."
        });
    }
}
//# sourceMappingURL=blockchain.controller.js.map