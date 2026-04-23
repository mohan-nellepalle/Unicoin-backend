import { NextFunction, Request, Response } from "express";
import { AppError } from "../common/errors/AppError";
import { logger } from "../config/logger";

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction): void => {
  next(new AppError("Route not found", 404, "NOT_FOUND"));
};

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction): void => {
  const appErr = err instanceof AppError ? err : new AppError(err.message || "Internal error");
  logger.error("request_error", { message: appErr.message, code: appErr.code, stack: err.stack });
  res.status(appErr.statusCode).json({
    success: false,
    error: { code: appErr.code, message: appErr.message, details: appErr.details }
  });
};
