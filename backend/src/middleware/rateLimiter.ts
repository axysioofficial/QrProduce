import rateLimit from "express-rate-limit";
import { buildError } from "../utils/response";

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: buildError("Too many requests. Please try again in a few minutes."),
});

export const qrGenerateRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: buildError("QR generation limit reached. Please wait a moment and try again."),
});
