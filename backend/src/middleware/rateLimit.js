import rateLimit from "express-rate-limit";

/**
 * Rate limiter: 10 requests per minute per IP on API endpoints.
 */
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler(_req, res) {
    res.status(429).json({
      error: "You have made too many requests. Please wait a minute and try again.",
    });
  },
});
