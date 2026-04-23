import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { completeProfile, logout, refreshSession, requestOtp, verifyOtp } from "./auth.service";
import { prisma } from "../../config/prisma";

export const requestOtpController = asyncHandler(async (req, res: Response) => {
  const result = await requestOtp(req.body.phone);
  sendSuccess(res, result, 201);
});

export const verifyOtpController = asyncHandler(async (req, res: Response) => {
  const result = await verifyOtp(req.body.phone, req.body.code, req.body.role);
  sendSuccess(res, result, 200);
});

export const refreshController = asyncHandler(async (req, res: Response) => {
  const token = req.body.refreshToken;
  const result = await refreshSession(token);
  sendSuccess(res, result);
});

export const meController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user?.id },
    select: {
      id: true, phone: true, role: true, name: true, dob: true, lat: true, lng: true, isPhoneVerified: true, createdAt: true, updatedAt: true
    }
  });
  sendSuccess(res, user);
});

export const completeProfileController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await completeProfile(req.user!.id, req.body);
  sendSuccess(res, user);
});

export const logoutController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const data = await logout(req.user!.id);
  sendSuccess(res, data);
});
