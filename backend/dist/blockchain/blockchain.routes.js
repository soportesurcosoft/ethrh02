import { Router } from "express";
import { networkInfo } from "./blockchain.controller.js";
const router = Router();
router.get("/network", networkInfo);
export default router;
//# sourceMappingURL=blockchain.routes.js.map