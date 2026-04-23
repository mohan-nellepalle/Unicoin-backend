import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AppError } from "../../common/errors/AppError";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";
import { earnPoints } from "../points/points.service";

export const requestPaymentController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (!store) throw new AppError("Store not found", 404, "NOT_FOUND");
  
  const payment = await prisma.payment.create({
    data: {
      storeId: store.id,
      merchantId: req.user!.id,
      customerId: req.body.customerId,
      saleId: req.body.saleId ? req.body.saleId : undefined,
      amount: req.body.amount,
      method: req.body.method,
      status: "PENDING"
    }
  });
  sendSuccess(res, payment, 201);
});

export const scanInitiateController = asyncHandler(async (req: AuthRequest, res: Response) => {
  sendSuccess(res, { scanToken: `scan_${Date.now()}`, merchantId: req.user!.id }, 201);
});

export const confirmPaymentController = asyncHandler(async (req: AuthRequest, res: Response) => {
  let payment = await prisma.payment.findUnique({ where: { id: req.params.id } });
  if (!payment) throw new AppError("Payment not found", 404, "NOT_FOUND");

  payment = await prisma.payment.update({
    where: { id: req.params.id },
    data: { status: req.body.status, reference: req.body.reference }
  });

  if (payment.status === "SUCCESS") {
    if (payment.saleId) {
      await prisma.sale.update({ where: { id: payment.saleId }, data: { status: "PAID" } });
    }
    const points = Math.floor(payment.amount);
    await earnPoints({
      customerId: payment.customerId,
      storeId: payment.storeId,
      points,
      amount: payment.amount,
      sourceType: "SALE",
      sourceId: payment.id
    });
  }
  sendSuccess(res, payment);
});

export const receiptController = asyncHandler(async (req, res: Response) => {
  const payment = await prisma.payment.findUnique({ where: { id: req.params.id } });
  if (!payment) throw new AppError("Payment not found", 404, "NOT_FOUND");
  sendSuccess(res, {
    paymentId: payment.id,
    amount: payment.amount,
    method: payment.method,
    status: payment.status,
    reference: payment.reference,
    createdAt: payment.createdAt
  });
});
