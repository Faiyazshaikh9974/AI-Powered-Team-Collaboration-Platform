import express from "express";
import { config, validateConfig } from "@/config/index.js";
import { logger } from "@/utils/logger.js";
import { setupMiddleware } from "@/middleware/index.js";
import apiRoutes from "@/routes/index.js";

// Validate configuration
validateConfig();

// Create Express app
const app = express();

// Setup middleware
setupMiddleware(app);

// Register API routes
app.use(config.apiPrefix, apiRoutes);

// Start server
const server = app.listen(config.port, () => {
  logger.info("Server started", {
    port: config.port,
    environment: config.nodeEnv,
    apiPrefix: config.apiPrefix,
  });
});

// Graceful shutdown
process.on("SIGTERM", () => {
  logger.info("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  logger.info("SIGINT signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

export default app;
