import { Router } from "express";
import { body } from "express-validator";
import { generateQrController, validateUrlController } from "../controllers/qr.controller";
import { qrGenerateRateLimiter } from "../middleware/rateLimiter";
import { validateRequest } from "../middleware/validateRequest";
import { validateHttpUrl } from "../utils/urlValidator";

const router = Router();
const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const urlFieldValidator = body("url")
  .exists({ values: "falsy" })
  .withMessage("Website URL is required.")
  .bail()
  .isString()
  .withMessage("Website URL must be a string.")
  .bail()
  .trim()
  .isLength({ min: 1, max: 2048 })
  .withMessage("Website URL must be between 1 and 2048 characters.")
  .bail()
  .custom((value: string) => {
    const result = validateHttpUrl(value);
    if (!result.isValid) {
      throw new Error(result.reason ?? "Please enter a valid HTTP or HTTPS URL.");
    }
    return true;
  });

router.post("/validate", [urlFieldValidator], validateRequest, validateUrlController);

router.post(
  "/generate",
  qrGenerateRateLimiter,
  [
    urlFieldValidator,
    body("size")
      .optional()
      .isInt()
      .toInt()
      .isIn([256, 512, 1024])
      .withMessage("Size must be 256, 512, or 1024."),
    body("foregroundColor")
      .optional()
      .isString()
      .trim()
      .matches(HEX_COLOR_REGEX)
      .withMessage("Foreground color must be a valid hex color (e.g. #000000)."),
    body("backgroundColor")
      .optional()
      .isString()
      .trim()
      .matches(HEX_COLOR_REGEX)
      .withMessage("Background color must be a valid hex color (e.g. #FFFFFF)."),
    body("errorCorrectionLevel")
      .optional()
      .isString()
      .trim()
      .toUpperCase()
      .isIn(["L", "M", "Q", "H"])
      .withMessage("Error correction level must be L, M, Q, or H."),
    body("margin")
      .optional()
      .isInt({ min: 0, max: 10 })
      .toInt()
      .withMessage("Margin must be an integer between 0 and 10."),
    body("format")
      .optional()
      .isString()
      .trim()
      .toLowerCase()
      .isIn(["png", "svg", "jpeg"])
      .withMessage("Format must be png, svg, or jpeg."),
    body("style")
      .optional()
      .isString()
      .trim()
      .toLowerCase()
      .isIn(["square", "rounded", "dots"])
      .withMessage("Style must be square, rounded, or dots."),
  ],
  validateRequest,
  generateQrController,
);

export default router;
