import type { Request, Response } from "express";

import { NETWORKS } from "../networks/index.js";

export async function networkInfo(
    _req: Request,
    res: Response
) {

    res.json(NETWORKS);

}