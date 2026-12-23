import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { buildError } from "../utils/response";

export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    next();
    return;
  }

  const errors = result.array({ onlyFirstError: true }).map((err) => ({
    field: err.type === "field" ? err.path : undefined,
    message: String(err.msg),
  }));

  res.status(400).json(buildError(errors[0]?.message ?? "Invalid request data.", errors));
};
