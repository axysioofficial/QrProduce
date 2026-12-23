import QRCode from "qrcode";

export type QrStyle = "square" | "rounded" | "dots";

interface SvgBuildParams {
  url: string;
  size: number;
  foregroundColor: string;
  backgroundColor: string;
  errorCorrectionLevel: "L" | "M" | "Q" | "H";
  margin: number;
  style: QrStyle;
}

const isFinderPatternModule = (row: number, col: number, count: number): boolean => {
  const inTopLeft = row < 7 && col < 7;
  const inTopRight = row < 7 && col >= count - 7;
  const inBottomLeft = row >= count - 7 && col < 7;
  return inTopLeft || inTopRight || inBottomLeft;
};

const buildFinderEye = (x: number, y: number, fg: string, bg: string, style: QrStyle): string => {
  const outerRadius = style === "square" ? 0 : style === "rounded" ? 1.4 : 2.1;
  const innerBgRadius = style === "square" ? 0 : style === "rounded" ? 0.9 : 1.5;
  const centerRadius = style === "square" ? 0 : style === "rounded" ? 0.65 : 1.5;

  return [
    `<rect x="${x}" y="${y}" width="7" height="7" rx="${outerRadius}" ry="${outerRadius}" fill="${fg}"/>`,
    `<rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="${innerBgRadius}" ry="${innerBgRadius}" fill="${bg}"/>`,
    `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="${centerRadius}" ry="${centerRadius}" fill="${fg}"/>`,
  ].join("");
};

export const buildStyledQrSvg = (params: SvgBuildParams): string => {
  const qr = QRCode.create(params.url, {
    errorCorrectionLevel: params.errorCorrectionLevel,
  });

  const count = qr.modules.size;
  const viewBoxSize = count + params.margin * 2;
  const offset = params.margin;
  const parts: string[] = [];

  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      const active = qr.modules.get(row, col) === 1;
      const inFinder = isFinderPatternModule(row, col, count);

      const x = col + offset;
      const y = row + offset;

      const element =
        !active || inFinder
          ? ""
          : params.style === "dots"
            ? `<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.44" fill="${params.foregroundColor}"/>`
            : params.style === "rounded"
              ? `<rect x="${x + 0.04}" y="${y + 0.04}" width="0.92" height="0.92" rx="0.28" ry="0.28" fill="${params.foregroundColor}"/>`
              : `<rect x="${x}" y="${y}" width="1" height="1" fill="${params.foregroundColor}"/>`;

      element ? parts.push(element) : undefined;
    }
  }

  const eyes = [
    buildFinderEye(offset, offset, params.foregroundColor, params.backgroundColor, params.style),
    buildFinderEye(
      offset + count - 7,
      offset,
      params.foregroundColor,
      params.backgroundColor,
      params.style,
    ),
    buildFinderEye(
      offset,
      offset + count - 7,
      params.foregroundColor,
      params.backgroundColor,
      params.style,
    ),
  ].join("");

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${params.size}" height="${params.size}" viewBox="0 0 ${viewBoxSize} ${viewBoxSize}" shape-rendering="geometricPrecision" role="img" aria-label="Generated QR Code">`,
    `<rect width="${viewBoxSize}" height="${viewBoxSize}" fill="${params.backgroundColor}"/>`,
    eyes,
    parts.join(""),
    `</svg>`,
  ].join("");
};
