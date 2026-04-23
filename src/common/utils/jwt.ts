import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../../config/env";
import { UserRole } from "../types/auth";

export interface JwtPayload {
  sub: string;
  role: UserRole;
}

const accessSignOptions: SignOptions = { expiresIn: env.jwtAccessTtl as SignOptions["expiresIn"] };
const refreshSignOptions: SignOptions = { expiresIn: env.jwtRefreshTtl as SignOptions["expiresIn"] };

export const signAccessToken = (payload: JwtPayload): string =>
  jwt.sign(payload, env.jwtAccessSecret, accessSignOptions);

export const signRefreshToken = (payload: JwtPayload): string =>
  jwt.sign(payload, env.jwtRefreshSecret, refreshSignOptions);

export const verifyAccessToken = (token: string): JwtPayload =>
  jwt.verify(token, env.jwtAccessSecret) as JwtPayload;

export const verifyRefreshToken = (token: string): JwtPayload =>
  jwt.verify(token, env.jwtRefreshSecret) as JwtPayload;
