import type { Request, Response } from "express";

import { listPairs } from "./scanner.service.js";

export function getLatestPairs(
    _req: Request,
    res: Response
) {
    res.json(listPairs());
}