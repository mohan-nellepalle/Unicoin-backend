import { NextFunction, Request, Response } from "express";
import { AppError } from "../common/errors/AppError";
import { verifyAccessToken } from "../common/utils/jwt";
import { UserRole } from "../common/types/auth";

export interface AuthRequest extends Request {
  user?: { id: string; role: UserRole };
}

export const requireAuth = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
  }
  const token = auth.slice(7);
  const payload = verifyAccessToken(token);
  req.user = { id: payload.sub, role: payload.role };
  next();
};

export const requireRole = (...roles: UserRole[]) => (req: AuthRequest, _res: Response, next: NextFunction) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError("Forbidden", 403, "FORBIDDEN"));
  }
  next();
};
