import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ error: "ValidationError", details: error.flatten() });
    return;
  }
  res.status(500).json({
    error: "InternalServerError",
    message: error instanceof Error ? error.message : "Unknown error"
  });
};
