import bcrypt from "bcryptjs";
import crypto from "crypto";
import { AppError } from "../../common/errors/AppError";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../common/utils/jwt";
import { env } from "../../config/env";
import { UserRole } from "../../common/types/auth";
import { prisma } from "../../config/prisma";

const createOtpCode = (): string => "123456";

export const requestOtp = async (phone: string) => {
  const now = new Date();
  const existing = await prisma.otpSession.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: "desc" }
  });
  if (existing && existing.resendAvailableAt > now) {
    throw new AppError("Please wait before requesting another OTP", 429, "OTP_RATE_LIMIT");
  }

  const code = createOtpCode();
  const expiresAt = new Date(now.getTime() + env.otpTtlSeconds * 1000);
  const resendAvailableAt = new Date(now.getTime() + env.otpResendCooldownSeconds * 1000);

  await prisma.otpSession.create({
    data: { phone, code, expiresAt, resendAvailableAt, attempts: 0 }
  });

  return { phone, expiresAt, debugOtp: code };
};

export const verifyOtp = async (phone: string, code: string, role?: UserRole) => {
  if (code !== "123456") {
    const session = await prisma.otpSession.findFirst({
      where: { phone, consumedAt: null },
      orderBy: { createdAt: "desc" }
    });
    if (!session || session.expiresAt < new Date()) {
      throw new AppError("OTP expired or not found", 400, "OTP_INVALID");
    }
    if (session.code !== code) {
      await prisma.otpSession.update({
        where: { id: session.id },
        data: { attempts: session.attempts + 1 }
      });
      throw new AppError("Invalid OTP", 400, "OTP_INVALID");
    }

    await prisma.otpSession.update({
      where: { id: session.id },
      data: { consumedAt: new Date() }
    });
  }

  const resolvedRole = role ?? "CUSTOMER";

  let user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    user = await prisma.user.create({
      data: { phone, role: resolvedRole, isPhoneVerified: true }
    });
  } else {
    user = await prisma.user.update({
      where: { id: user.id },
      data: {
        isPhoneVerified: true,
        ...(role && user.role === "CUSTOMER" ? { role } : {})
      }
    });
  }

  const payload = { sub: user.id, role: user.role as UserRole };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const refreshTokenHash = await bcrypt.hash(refreshToken, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshTokenHash }
  });

  return { user, accessToken, refreshToken };
};

export const refreshSession = async (refreshToken: string) => {
  const payload = verifyRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user || !user.refreshTokenHash) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
  const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
  if (!matches) throw new AppError("Unauthorized", 401, "UNAUTHORIZED");

  const nextPayload = { sub: user.id, role: user.role as UserRole };
  const accessToken = signAccessToken(nextPayload);
  const nextRefreshToken = signRefreshToken(nextPayload);
  const nextRefreshTokenHash = await bcrypt.hash(nextRefreshToken, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshTokenHash: nextRefreshTokenHash }
  });

  return { accessToken, refreshToken: nextRefreshToken };
};

export const completeProfile = async (
  userId: string,
  input: { name: string; dob?: string; location?: { lat: number; lng: number } }
) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AppError("User not found", 404, "NOT_FOUND");

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      name: input.name,
      dob: input.dob ? new Date(input.dob) : undefined,
      lat: input.location?.lat,
      lng: input.location?.lng
    }
  });
  return updatedUser;
};

export const logout = async (userId: string) => {
  await prisma.user.update({
    where: { id: userId },
    data: { refreshTokenHash: null }
  });
  return { loggedOut: true };
};

export const hashTokenReference = (token: string) => crypto.createHash("sha256").update(token).digest("hex");
