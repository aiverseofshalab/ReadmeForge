/**
 * Maps internal or upstream errors to user-friendly HTTP responses.
 */
export function mapAnthropicError(error) {
  if (error?.message?.includes("ANTHROPIC_API_KEY")) {
    return {
      status: 503,
      message: "The generation service is not configured yet. Please add ANTHROPIC_API_KEY on the server.",
    };
  }

  const status = error?.status || error?.statusCode;

  if (status === 429) {
    return {
      status: 429,
      message: "The AI service is currently busy. Please wait a moment and try again.",
    };
  }

  if (status === 401 || status === 403) {
    return {
      status: 503,
      message: "The generation service is not configured properly. Please check the server API key.",
    };
  }

  if (status === 400) {
    return {
      status: 400,
      message: "The request could not be processed. Please review your entries and try again.",
    };
  }

  if (status >= 500 || error?.code === "ECONNREFUSED" || error?.code === "ETIMEDOUT") {
    return {
      status: 503,
      message: "Unable to reach the AI service right now. Please try again shortly.",
    };
  }

  return {
    status: 502,
    message: "Something went wrong while generating your README. Please try again.",
  };
}

export function errorHandler(err, _req, res, _next) {
  if (err?.type === "entity.too.large") {
    return res.status(413).json({
      error: "Your request is too large. Please shorten some descriptions and try again.",
    });
  }

  if (err?.statusCode === 403 && err?.message?.includes("CORS")) {
    return res.status(403).json({
      error: "This origin is not permitted to access the API.",
    });
  }

  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON payload.",
    });
  }

  const status = err?.statusCode || 500;
  const message =
    status < 500
      ? err.message
      : "An unexpected server error occurred. Please try again shortly.";

  if (status >= 500) {
    console.error("[ServerError]", err);
  }

  return res.status(status).json({ error: message });
}
