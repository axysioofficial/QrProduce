export interface UrlValidationResult {
  isValid: boolean;
  normalizedUrl: string;
  reason?: string;
}

const MAX_URL_LENGTH = 2048;
const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F\s]/;
const HOSTNAME_REGEX =
  /^(localhost|(\d{1,3}\.){3}\d{1,3}|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/;

const isValidIpv4 = (hostname: string): boolean => {
  const parts = hostname.split(".");
  return parts.length === 4
    ? parts.every((part) => {
        const num = Number(part);
        return /^\d+$/.test(part) && num >= 0 && num <= 255;
      })
    : false;
};

const isValidHostname = (hostname: string): boolean => {
  const lower = hostname.toLowerCase();
  const isIpv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/.test(lower);
  return isIpv4Pattern ? isValidIpv4(lower) : HOSTNAME_REGEX.test(lower);
};

export const validateHttpUrl = (rawInput: unknown): UrlValidationResult => {
  const raw = typeof rawInput === "string" ? rawInput.trim() : "";

  if (!raw) {
    return {
      isValid: false,
      normalizedUrl: "",
      reason: "Please enter a website URL.",
    };
  }

  if (raw.length > MAX_URL_LENGTH) {
    return {
      isValid: false,
      normalizedUrl: "",
      reason: `URL must be ${MAX_URL_LENGTH} characters or fewer.`,
    };
  }

  if (CONTROL_CHAR_REGEX.test(raw)) {
    return {
      isValid: false,
      normalizedUrl: "",
      reason: "URL must not contain spaces or control characters.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return {
      isValid: false,
      normalizedUrl: "",
      reason: "Please enter a valid URL starting with http:// or https://",
    };
  }

  const protocolAllowed = ALLOWED_PROTOCOLS.has(parsed.protocol);
  const hostAllowed = isValidHostname(parsed.hostname);

  return !protocolAllowed
    ? {
        isValid: false,
        normalizedUrl: "",
        reason: "Only HTTP and HTTPS URLs are supported.",
      }
    : !hostAllowed
      ? {
          isValid: false,
          normalizedUrl: "",
          reason: "Please enter a URL with a valid domain name.",
        }
      : {
          isValid: true,
          normalizedUrl: parsed.toString(),
        };
};

export const normalizeHexColor = (color: string | undefined, fallback: string): string => {
  const value = (color ?? fallback).trim().toUpperCase();
  const shortMatch = /^#([0-9A-F]{3})$/.exec(value);
  const expanded = shortMatch
    ? `#${shortMatch[1][0]}${shortMatch[1][0]}${shortMatch[1][1]}${shortMatch[1][1]}${shortMatch[1][2]}${shortMatch[1][2]}`
    : value;
  return /^#[0-9A-F]{6}$/.test(expanded) ? expanded : fallback;
};
