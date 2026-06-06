import "dotenv/config";
import type { ServerConfig } from "@/types/index.js";

export const config: ServerConfig = {
  port: parseInt(process.env.PORT || "3000", 10),
  nodeEnv: (process.env.NODE_ENV as any) || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3001",
  apiPrefix: process.env.API_PREFIX || "/api/v1",
  logLevel: process.env.LOG_LEVEL || "info",
};

/**
 * Validate required environment variables
 */
export const validateConfig = (): void => {
  const requiredEnvVars = ["NODE_ENV"];

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }
};
