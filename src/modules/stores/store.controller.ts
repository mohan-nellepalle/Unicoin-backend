import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AppError } from "../../common/errors/AppError";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

export const onboardStep1Controller = asyncHandler(async (req: AuthRequest, res: Response) => {
  const ownerId = req.user!.id;
  const existingStore = await prisma.store.findFirst({ where: { ownerId } });

  const data = {
    ownerId,
    logoUrl: req.body.logoUrl,
    name: req.body.name,
    category: req.body.category,
    address: req.body.address,
    lat: req.body.location.lat,
    lng: req.body.location.lng
  };

  let store;
  if (existingStore) {
    store = await prisma.store.update({ where: { id: existingStore.id }, data });
  } else {
    store = await prisma.store.create({ data });
  }

  sendSuccess(res, store, 201);
});

export const onboardStep2Controller = asyncHandler(async (req: AuthRequest, res: Response) => {
  const ownerId = req.user!.id;
  const existingStore = await prisma.store.findFirst({ where: { ownerId } });
  if (!existingStore) throw new AppError("Store profile not found", 404, "NOT_FOUND");

  const store = await prisma.store.update({
    where: { id: existingStore.id },
    data: { pointSystemRatio: req.body.ratio, pointExpiryMonths: req.body.expiryMonths }
  });
  
  sendSuccess(res, store);
});

export const getMyStoreController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  sendSuccess(res, store);
});

export const patchMyStoreController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const ownerId = req.user!.id;
  const existingStore = await prisma.store.findFirst({ where: { ownerId } });
  if (!existingStore) throw new AppError("Store profile not found", 404, "NOT_FOUND");

  const data: any = {};
  if (req.body.name) data.name = req.body.name;
  if (req.body.category) data.category = req.body.category;
  if (req.body.address) data.address = req.body.address;
  if (req.body.logoUrl) data.logoUrl = req.body.logoUrl;
  if (req.body.location) {
    data.lat = req.body.location.lat;
    data.lng = req.body.location.lng;
  }

  const store = await prisma.store.update({ where: { id: existingStore.id }, data });
  sendSuccess(res, store);
});

export const nearbyStoresController = asyncHandler(async (req, res: Response) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  const radiusMeters = Number(req.query.radiusMeters ?? 5000);

  // Raw SQL for Haversine distance in PostgreSQL
  const stores = await prisma.$queryRaw`
    SELECT id, "ownerId", name, category, address, "logoUrl", lat, lng, "pointSystemRatio", "pointExpiryMonths"
    FROM "Store"
    WHERE (
      6371000 * acos(
        cos(radians(${lat})) * cos(radians(lat)) *
        cos(radians(lng) - radians(${lng})) +
        sin(radians(${lat})) * sin(radians(lat))
      )
    ) <= ${radiusMeters}
    LIMIT 20
  `;
  
  sendSuccess(res, stores);
});
