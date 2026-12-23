import sharp from "sharp";
import { buildStyledQrSvg, QrStyle } from "../utils/qrSvgBuilder";
import { normalizeHexColor } from "../utils/urlValidator";

export type QrFormat = "png" | "svg" | "jpeg";
export type QrSize = 256 | 512 | 1024;
export type QrErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export interface GenerateQrInput {
  url: string;
  size?: number;
  foregroundColor?: string;
  backgroundColor?: string;
  errorCorrectionLevel?: QrErrorCorrectionLevel;
  margin?: number;
  format?: QrFormat;
  style?: QrStyle;
}

export interface GenerateQrResult {
  imageData: string;
  originalUrl: string;
  format: QrFormat;
  mimeType: string;
  size: QrSize;
  foregroundColor: string;
  backgroundColor: string;
  errorCorrectionLevel: QrErrorCorrectionLevel;
  margin: number;
  style: QrStyle;
}

const VALID_SIZES = new Set<number>([256, 512, 1024]);
const MIME_TYPES: Record<QrFormat, string> = {
  png: "image/png",
  svg: "image/svg+xml",
  jpeg: "image/jpeg",
};

const normalizeSize = (size: number | undefined): QrSize => {
  const candidate = size ?? 512;
  return VALID_SIZES.has(candidate) ? (candidate as QrSize) : 512;
};

const normalizeMargin = (margin: number | undefined): number => {
  const candidate = margin ?? 2;
  return Number.isInteger(candidate) && candidate >= 0 && candidate <= 10 ? candidate : 2;
};

export const generateQrCode = async (input: GenerateQrInput): Promise<GenerateQrResult> => {
  const size = normalizeSize(input.size);
  const foregroundColor = normalizeHexColor(input.foregroundColor, "#000000");
  const backgroundColor = normalizeHexColor(input.backgroundColor, "#FFFFFF");
  const errorCorrectionLevel: QrErrorCorrectionLevel = input.errorCorrectionLevel ?? "H";
  const margin = normalizeMargin(input.margin);
  const format: QrFormat = input.format ?? "png";
  const style: QrStyle = input.style ?? "square";

  const svgString = buildStyledQrSvg({
    url: input.url,
    size,
    foregroundColor,
    backgroundColor,
    errorCorrectionLevel,
    margin,
    style,
  });

  const mimeType = MIME_TYPES[format];
  let imageData = "";

  try {
    if (format === "svg") {
      const encoded = Buffer.from(svgString, "utf-8").toString("base64");
      imageData = `data:${mimeType};base64,${encoded}`;
    } else {
      const svgBuffer = Buffer.from(svgString, "utf-8");
      const outputBuffer =
        format === "jpeg"
          ? await sharp(svgBuffer, { density: 150 })
              .resize(size, size, { fit: "contain", background: backgroundColor })
              .flatten({ background: backgroundColor })
              .jpeg({ quality: 95, chromaSubsampling: "4:4:4" })
              .toBuffer()
          : await sharp(svgBuffer, { density: 150 })
              .resize(size, size, { fit: "contain", background: backgroundColor })
              .png({ compressionLevel: 9 })
              .toBuffer();

      imageData = `data:${mimeType};base64,${outputBuffer.toString("base64")}`;
    }
  } catch (error) {
    throw new Error(
      error instanceof Error ? `QR rendering failed: ${error.message}` : "QR rendering failed",
    );
  }

  return {
    imageData,
    originalUrl: input.url,
    format,
    mimeType,
    size,
    foregroundColor,
    backgroundColor,
    errorCorrectionLevel,
    margin,
    style,
  };
};
