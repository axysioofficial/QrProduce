import type {
  ApiResponse,
  GeneratedQrData,
  GenerateQrRequest,
  ValidateUrlData,
} from "@/types/qr";

const getApiBaseUrl = (): string => {
  const configured = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";
  return configured.replace(/\/+$/, "");
};

const parseJsonSafely = async <T>(response: Response): Promise<ApiResponse<T>> => {
  try {
    return (await response.json()) as ApiResponse<T>;
  } catch {
    return {
      success: false,
      message: "Received an unexpected response from the server.",
    };
  }
};

export const validateUrlClient = (rawInput: string): { valid: boolean; normalized: string; error: string } => {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a website URL.",
    };
  }

  if (trimmed.length > 2048) {
    return {
      valid: false,
      normalized: "",
      error: "URL must be 2048 characters or fewer.",
    };
  }

  if (/[\u0000-\u001F\u007F\s]/.test(trimmed)) {
    return {
      valid: false,
      normalized: "",
      error: "URL must not contain spaces.",
    };
  }

  try {
    const parsed = new URL(trimmed);
    const protocolOk = parsed.protocol === "http:" || parsed.protocol === "https:";
    const hostOk =
      parsed.hostname === "localhost" ||
      /^(\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname) ||
      /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(parsed.hostname);

    return !protocolOk
      ? {
          valid: false,
          normalized: "",
          error: "Only http:// and https:// URLs are supported.",
        }
      : !hostOk
        ? {
            valid: false,
            normalized: "",
            error: "Please enter a URL with a valid domain name.",
          }
        : {
            valid: true,
            normalized: parsed.toString(),
            error: "",
          };
  } catch {
    return {
      valid: false,
      normalized: "",
      error: "Please enter a valid URL starting with http:// or https://",
    };
  }
};

export const validateQrUrlApi = async (url: string): Promise<ValidateUrlData> => {
  const baseUrl = getApiBaseUrl();

  try {
    const response = await fetch(`${baseUrl}/qr/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const payload = await parseJsonSafely<ValidateUrlData>(response);

    if (!response.ok || !payload.success || !payload.data) {
      throw new Error(payload.message ?? "URL validation failed.");
    }

    return payload.data;
  } catch (error) {
    throw error instanceof Error
      ? error
      : new Error("Unable to reach the validation service. Please try again.");
  }
};

export const generateQrCodeApi = async (
  request: GenerateQrRequest,
  signal?: AbortSignal,
): Promise<GeneratedQrData> => {
  const baseUrl = getApiBaseUrl();

  try {
    const response = await fetch(`${baseUrl}/qr/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal,
    });

    const payload = await parseJsonSafely<GeneratedQrData>(response);

    if (!response.ok || !payload.success || !payload.data) {
      throw new Error(payload.message ?? "Failed to generate QR code.");
    }

    return payload.data;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }

    throw error instanceof TypeError
      ? new Error("Cannot connect to QrProduce API. Ensure the backend server is running.")
      : error instanceof Error
        ? error
        : new Error("Failed to generate QR code. Please try again.");
  }
};

export const buildDownloadFilename = (url: string, size: number, format: string): string => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").replace(/[^a-zA-Z0-9-]/g, "-");
    const slug = host.length > 0 ? host : "link";
    return `qrproduce-${slug}-${size}.${format}`;
  } catch {
    return `qrproduce-qrcode-${size}.${format}`;
  }
};

export const getContrastRatio = (hexA: string, hexB: string): number => {
  const toLuminance = (hex: string): number => {
    const clean = hex.replace("#", "");
    const expanded =
      clean.length === 3
        ? clean
            .split("")
            .map((ch) => `${ch}${ch}`)
            .join("")
        : clean;

    if (!/^[0-9a-fA-F]{6}$/.test(expanded)) {
      return 0;
    }

    const rgb = [0, 2, 4].map((index) => {
      const channel = parseInt(expanded.slice(index, index + 2), 16) / 255;
      return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };

  const lumA = toLuminance(hexA);
  const lumB = toLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
};
