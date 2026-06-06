import { Router } from "express";
import { config } from "@/config/index.js";

const router = Router();

/**
 * Example health check route
 */
router.get("/status", (_req, res) => {
  res.json({
    success: true,
    data: {
      status: "healthy",
      environment: config.nodeEnv,
      timestamp: new Date().toISOString(),
    },
    timestamp: new Date().toISOString(),
  });
});

/**
 * Example info route
 */
router.get("/info", (_req, res) => {
  res.json({
    success: true,
    data: {
      name: "Real-time Collaboration Backend",
      version: "1.0.0",
      environment: config.nodeEnv,
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
