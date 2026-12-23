import dotenv from "dotenv";

dotenv.config();

const parsePort = (rawPort: string | undefined): number => {
  const parsed = Number(rawPort ?? "5000");
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : 5000;
};

const parseAllowedOrigins = (rawOrigins: string | undefined): string[] => {
  const fallback = "http://localhost:3000";
  const source = rawOrigins ?? fallback;
  const list = source
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter((origin) => origin.length > 0);
  return list.length > 0 ? list : [fallback];
};

export const env = {
  port: parsePort(process.env.PORT),
  nodeEnv: process.env.NODE_ENV ?? "development",
  isProduction: (process.env.NODE_ENV ?? "development") === "production",
  allowedOrigins: parseAllowedOrigins(process.env.FRONTEND_URL),
} as const;
