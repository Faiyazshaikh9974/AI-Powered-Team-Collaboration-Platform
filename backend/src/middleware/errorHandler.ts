import type { Request, Response, NextFunction } from "express";
import { logger } from "@/utils/logger.js";
import type { ApiResponse } from "@/types/index.js";

/**
 * Global error handling middleware
 */
export const errorHandler = (
  err: any,
  _req: Request,
  res: Response<ApiResponse>,
  _next: NextFunction
): void => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  logger.error("Unhandled error", {
    status,
    message,
    stack: err.stack,
  });

  res.status(status).json({
    success: false,
    error: message,
    timestamp: new Date().toISOString(),
  });
};
