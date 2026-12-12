import cors from "cors";
import { env } from "../config/env.js";

/**
 * Strict CORS middleware enforcing the configured allow-list.
 */
export const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser clients (curl, server-to-server health checks) when no Origin header is present
    if (!origin) {
      return callback(null, true);
    }

    if (env.allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error("Origin not allowed by CORS policy.");
    error.statusCode = 403;
    return callback(error);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: false,
  maxAge: 86400,
});
