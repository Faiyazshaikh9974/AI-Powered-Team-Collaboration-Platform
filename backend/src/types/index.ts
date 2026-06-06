/**
 * Global type definitions
 */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface ServerConfig {
  port: number;
  nodeEnv: "development" | "production" | "test";
  corsOrigin: string;
  apiPrefix: string;
  logLevel: string;
}
