import { NextFunction, Request, Response } from "express";
import {
  generateQrCode,
  QrErrorCorrectionLevel,
  QrFormat,
  QrSize,
} from "../services/qr.service";
import { QrStyle } from "../utils/qrSvgBuilder";
import { buildError, buildSuccess } from "../utils/response";
import { validateHttpUrl } from "../utils/urlValidator";

interface GenerateQrBody {
  url: string;
  size?: QrSize;
  foregroundColor?: string;
  backgroundColor?: string;
  errorCorrectionLevel?: QrErrorCorrectionLevel;
  margin?: number;
  format?: QrFormat;
  style?: QrStyle;
}

export const validateUrlController = (req: Request, res: Response): void => {
  const result = validateHttpUrl((req.body as { url?: unknown })?.url);

  result.isValid
    ? res.status(200).json(
        buildSuccess("URL is valid and ready for QR generation.", {
          valid: true,
          url: result.normalizedUrl,
        }),
      )
    : res.status(400).json(
        buildError(result.reason ?? "Invalid URL provided.", [
          { field: "url", message: result.reason ?? "Invalid URL provided." },
        ]),
      );
};

export const generateQrController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const body = req.body as GenerateQrBody;
    const validation = validateHttpUrl(body.url);

    if (!validation.isValid) {
      res.status(400).json(
        buildError(validation.reason ?? "Invalid URL provided.", [
          { field: "url", message: validation.reason ?? "Invalid URL provided." },
        ]),
      );
      return;
    }

    const result = await generateQrCode({
      url: validation.normalizedUrl,
      size: body.size,
      foregroundColor: body.foregroundColor,
      backgroundColor: body.backgroundColor,
      errorCorrectionLevel: body.errorCorrectionLevel,
      margin: body.margin,
      format: body.format,
      style: body.style,
    });

    res.status(200).json(buildSuccess("QR code generated successfully.", result));
  } catch (error) {
    next(error);
  }
};
