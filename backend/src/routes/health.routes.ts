import { Request, Response, Router } from "express";
import { buildSuccess } from "../utils/response";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.status(200).json(
    buildSuccess("QrProduce API is healthy.", {
      status: "ok",
      service: "qrproduce-backend",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
    }),
  );
});

export default router;
