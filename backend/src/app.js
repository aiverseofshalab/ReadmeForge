import express from "express";
import helmet from "helmet";
import { corsMiddleware } from "./middleware/cors.js";
import { apiRateLimiter } from "./middleware/rateLimit.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { createReadmeRouter } from "./routes/readmeRoutes.js";

/**
 * Create configured Express application.
 */
export function createApp(deps = {}) {
  const app = express();

  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(corsMiddleware);
  app.use(express.json({ limit: "100kb" }));

  app.use("/api", apiRateLimiter, createReadmeRouter(deps));

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint not found." });
  });

  app.use(errorHandler);

  return app;
}
