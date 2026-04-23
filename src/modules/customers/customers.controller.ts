import { Response } from "express";
import { sendSuccess } from "../../common/utils/apiResponse";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

const parsePage = (value: unknown, fallback: number) => Number(value ?? fallback);

export const listCustomersController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  const page = parsePage(req.query.page, 1);
  const limit = parsePage(req.query.limit, 10);
  
  if (!store) return sendSuccess(res, [], 200, { page, limit, total: 0, hasNext: false });

  const [items, total] = await Promise.all([
    prisma.membership.findMany({
      where: { storeId: store.id },
      include: { customer: { select: { name: true, phone: true } } },
      orderBy: { pointsBalance: "desc" },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.membership.count({ where: { storeId: store.id } })
  ]);
  sendSuccess(res, items, 200, { page, limit, total, hasNext: page * limit < total });
});

export const customerDetailsController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const store = await prisma.store.findFirst({ where: { ownerId: req.user!.id } });
  if (!store) return sendSuccess(res, null);

  const membership = await prisma.membership.findFirst({
    where: { storeId: store.id, customerId: req.params.customerId },
    include: { customer: { select: { name: true, phone: true } } }
  });
  sendSuccess(res, membership);
});

export const customerHistoryController = asyncHandler(async (_req: AuthRequest, res: Response) => {
  const page = parsePage(_req.query.page, 1);
  const limit = parsePage(_req.query.limit, 10);
  const filter: any = { customerId: _req.params.customerId };
  if (_req.query.type) filter.type = String(_req.query.type);
  
  const [items, total] = await Promise.all([
    prisma.pointsLedger.findMany({
      where: filter,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.pointsLedger.count({ where: filter })
  ]);
  sendSuccess(res, items, 200, { page, limit, total, hasNext: page * limit < total });
});

export const sendMessageController = asyncHandler(async (req: AuthRequest, res: Response) => {
  sendSuccess(res, {
    sent: true,
    customerId: req.params.customerId,
    message: req.body.message,
    provider: "stub"
  });
});

export const customerHomeController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userId = req.user!.id;
  const user = await prisma.user.findUnique({ where: { id: userId } });

  const [activity, offers, memberships] = await Promise.all([
    prisma.pointsLedger.findMany({ where: { customerId: userId }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.offer.findMany({ where: { isActive: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.membership.findMany({
      where: { customerId: userId },
      include: { store: { select: { name: true, category: true, logoUrl: true, lat: true, lng: true } } }
    })
  ]);

  const totals = memberships.reduce(
    (acc: { balance: number; pointsRedeemed: number }, item: any) => {
      acc.balance += item.pointsBalance;
      acc.pointsRedeemed += item.totalRedeemed;
      return acc;
    },
    { balance: 0, pointsRedeemed: 0 }
  );

  let nearbyStores: any[] = [];
  if (user?.lat != null && user?.lng != null) {
    nearbyStores = await prisma.$queryRaw`
      SELECT id, name, category, address, "logoUrl", lat, lng
      FROM "Store"
      WHERE (
        6371000 * acos(
          cos(radians(${user.lat})) * cos(radians(lat)) *
          cos(radians(lng) - radians(${user.lng})) +
          sin(radians(${user.lat})) * sin(radians(lat))
        )
      ) <= 5000
      LIMIT 5
    `;
  } else {
    nearbyStores = await prisma.store.findMany({ take: 5 });
  }

  sendSuccess(res, { 
    pointsBalance: totals.balance,
    pointsRedeemed: totals.pointsRedeemed,
    nearbyStores,
    recentActivity: activity, 
    specialOffers: offers,
    memberships
  });
});

export const customerPointsSummaryController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const memberships = await prisma.membership.findMany({
    where: { customerId: req.user!.id },
    include: { store: { select: { name: true, category: true } } }
  });
  const totals = memberships.reduce(
    (acc: { pointsEarned: number; pointsRedeemed: number; balance: number }, item: any) => {
      acc.pointsEarned += item.totalEarned;
      acc.pointsRedeemed += item.totalRedeemed;
      acc.balance += item.pointsBalance;
      return acc;
    },
    { pointsEarned: 0, pointsRedeemed: 0, balance: 0 }
  );
  sendSuccess(res, { totals, memberships });
});

export const customerActivityController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const page = parsePage(req.query.page, 1);
  const limit = parsePage(req.query.limit, 10);
  const filter: any = { customerId: req.user!.id };
  if (req.query.type) filter.type = String(req.query.type);
  const [items, total] = await Promise.all([
    prisma.pointsLedger.findMany({
      where: filter,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.pointsLedger.count({ where: filter })
  ]);
  sendSuccess(res, items, 200, { page, limit, total, hasNext: page * limit < total });
});

export const customerStoreDetailsController = asyncHandler(async (req: AuthRequest, res: Response) => {
  const [membership, payments] = await Promise.all([
    prisma.membership.findFirst({
      where: { customerId: req.user!.id, storeId: req.params.storeId },
      include: { store: true }
    }),
    prisma.payment.findMany({
      where: { customerId: req.user!.id, storeId: req.params.storeId, status: "SUCCESS" },
      orderBy: { createdAt: "desc" },
      take: 20
    })
  ]);
  sendSuccess(res, { membership, purchaseHistory: payments });
});
