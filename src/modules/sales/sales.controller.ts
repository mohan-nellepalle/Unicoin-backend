import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AppError } from "../../common/errors/AppError";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

export const createSaleController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (!store) throw new AppError("Store not found", 404, "NOT_FOUND");

  let customer = await prisma.user.findUnique({ where: { phone: req.body.customerPhone } });
  if (!customer) {
    customer = await prisma.user.create({
      data: { phone: req.body.customerPhone, role: "CUSTOMER", isPhoneVerified: false }
    });
  }

  const sale = await prisma.sale.create({
    data: {
      storeId: store.id,
      merchantId: req.user!.id,
      customerId: customer.id,
      customerPhone: req.body.customerPhone,
      amount: req.body.amount,
      status: "PAID"
    }
  });

  const pointsEarned = Math.floor(req.body.amount * store.pointSystemRatio);
  if (pointsEarned > 0) {
    const membership = await prisma.membership.findFirst({
      where: { storeId: store.id, customerId: customer.id }
    });

    if (membership) {
      await prisma.membership.update({
        where: { id: membership.id },
        data: {
          pointsBalance: membership.pointsBalance + pointsEarned,
          totalEarned: membership.totalEarned + pointsEarned
        }
      });
    } else {
      await prisma.membership.create({
        data: {
          storeId: store.id,
          customerId: customer.id,
          pointsBalance: pointsEarned,
          totalEarned: pointsEarned
        }
      });
    }

    await prisma.pointsLedger.create({
      data: {
        storeId: store.id,
        customerId: customer.id,
        type: "EARN",
        points: pointsEarned,
        sourceType: "SALE",
        sourceId: sale.id,
        note: "Points earned from purchase"
      }
    });
  }

  sendSuccess(res, sale, 201);
});
