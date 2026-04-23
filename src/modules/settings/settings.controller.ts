import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

export const getSettingsController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  sendSuccess(res, {
    storeProfile: store
      ? { name: store.name, category: store.category, address: store.address, logoUrl: store.logoUrl }
      : null,
    paymentSetup: store ? { upiId: store.paymentUpiId, gatewayName: store.paymentGatewayName, qrCodeUrl: store.paymentQrCodeUrl } : {},
    notificationsEnabled: true
  });
});

export const updateNotificationsController = asyncHandler(async (req, res: Response) => {
  sendSuccess(res, { notificationsEnabled: Boolean(req.body.enabled) });
});

export const updateUpiController = asyncHandler(async (req: AuthRequest, res: Response) => {
  let store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (store) {
    store = await prisma.store.update({
      where: { id: store.id },
      data: { paymentUpiId: req.body.upiId }
    });
  }
  sendSuccess(res, store ? { upiId: store.paymentUpiId } : {});
});

export const updateGatewayController = asyncHandler(async (req: AuthRequest, res: Response) => {
  let store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (store) {
    store = await prisma.store.update({
      where: { id: store.id },
      data: { paymentGatewayName: req.body.gatewayName }
    });
  }
  sendSuccess(res, store ? { gatewayName: store.paymentGatewayName } : {});
});

export const uploadQrController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const qrCodeUrl = req.file ? `/uploads/${req.file.filename}` : req.body.qrCodeUrl;
  let store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (store) {
    store = await prisma.store.update({
      where: { id: store.id },
      data: { paymentQrCodeUrl: qrCodeUrl }
    });
  }
  sendSuccess(res, store ? { qrCodeUrl: store.paymentQrCodeUrl } : {});
});
