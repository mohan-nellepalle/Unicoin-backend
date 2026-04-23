import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

export const listOffersController = asyncHandler(async (_req, res: Response) => {
  const offers = await prisma.offer.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" } });
  sendSuccess(res, offers);
});

export const createOfferController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  const offer = await prisma.offer.create({
    data: {
      storeId: store?.id,
      title: req.body.title,
      description: req.body.description,
      pointsBonus: req.body.pointsBonus,
      startsAt: req.body.startsAt ? new Date(req.body.startsAt) : undefined,
      endsAt: req.body.endsAt ? new Date(req.body.endsAt) : undefined,
      isActive: req.body.isActive ?? true
    }
  });
  sendSuccess(res, offer, 201);
});

export const patchOfferController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  let offer = await prisma.offer.findFirst({ where: { id: req.params.id, storeId: store?.id } });
  if (offer) {
    offer = await prisma.offer.update({
      where: { id: offer.id },
      data: req.body
    });
  }
  sendSuccess(res, offer);
});

export const deleteOfferController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  const offer = await prisma.offer.findFirst({ where: { id: req.params.id, storeId: store?.id } });
  if (offer) {
    await prisma.offer.delete({ where: { id: offer.id } });
  }
  sendSuccess(res, { deleted: true });
});
