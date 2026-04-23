import { Response } from "express";

export const sendSuccess = (res: Response, data: unknown, statusCode = 200, meta?: unknown): void => {
  res.status(statusCode).json({ success: true, data, meta });
};
