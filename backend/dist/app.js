import express from "express";
import cors from "cors";
import blockchainRoutes from "./blockchain/blockchain.routes.js";
import scannerRoutes from "./modules/scanner/scanner.routes.js";
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/blockchain", blockchainRoutes);
app.use("/api/scanner", scannerRoutes);
export default app;
//# sourceMappingURL=app.js.map