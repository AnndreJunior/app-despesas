import type { ErrorRequestHandler } from "express";
import { AppError } from "#/errors/app.error";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof AppError) {
    const { statusCode, code, message, details } = err;
    return res.status(statusCode).json({
      error: {
        code,
        message,
        details,
      },
    });
  }

  console.error(err);

  return res.status(500).json({
    error: {
      code: "internal_error",
      message: "Ocorreu um erro inesperado",
    },
  });
};
