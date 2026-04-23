import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { AppError } from "../common/errors/AppError";

export const validate = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const parsed = schema.safeParse({ body: req.body, query: req.query, params: req.params });
  if (!parsed.success) {
    return next(new AppError("Validation failed", 400, "VALIDATION_ERROR", parsed.error.flatten()));
  }
  (req as Request & { body: unknown }).body = parsed.data.body;
  (req as Request & { query: unknown }).query = parsed.data.query ?? {};
  (req as Request & { params: unknown }).params = parsed.data.params ?? {};
  next();
};
