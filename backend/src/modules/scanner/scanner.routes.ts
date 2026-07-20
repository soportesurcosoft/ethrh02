import { Router } from "express";

import { getLatestPairs } from "./scanner.controller.js";

const router = Router();

router.get("/pairs", getLatestPairs);

export default router;