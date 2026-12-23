import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { buildError } from "../utils/response";

export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json(buildError(`Route ${req.method} ${req.originalUrl} not found.`));
};

export const errorHandler = (
  err: Error & { statusCode?: number; status?: number; type?: string },
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const isMalformedJson = err.type === "entity.parse.failed" || err instanceof SyntaxError;
  const isPayloadTooLarge = err.type === "entity.too.large";

  const statusCode = isMalformedJson
    ? 400
    : isPayloadTooLarge
      ? 413
      : (err.statusCode ?? err.status ?? 500);

  const clientMessage = isMalformedJson
    ? "Malformed JSON request body."
    : isPayloadTooLarge
      ? "Request payload is too large."
      : statusCode < 500
        ? err.message
        : "An unexpected server error occurred. Please try again.";

  env.isProduction
    ? undefined
    : console.error(`[ERROR ${statusCode}]`, err.message);

  res.status(statusCode).json(buildError(clientMessage));
};
