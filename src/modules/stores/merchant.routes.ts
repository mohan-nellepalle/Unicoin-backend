import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { sendSuccess } from "../../common/utils/apiResponse";
import { prisma } from "../../config/prisma";

const router = Router();

/**
 * @openapi
 * /merchant/dashboard:
 *   get:
 *     tags: [Merchant]
 *     summary: Get merchant dashboard statistics
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics including total balance, points, and customers
 */
router.get(
  "/dashboard",
  requireAuth,
  requireRole("MERCHANT", "ADMIN"),
  asyncHandler(async (req, res) => {
    const authReq = req as typeof req & { user: { id: string } };
    const store = await prisma.store.findFirst({ where: { ownerId: authReq.user.id } });
    
    if (!store) {
      return sendSuccess(res, { totalBalance: 0, pointsDistributed: 0, totalCustomers: 0, recentActivity: [] });
    }

    const [customerCount, pointsDistributed, recentActivity, salesTotal] = await Promise.all([
      prisma.membership.count({ where: { storeId: store.id } }),
      prisma.pointsLedger.aggregate({
        where: { storeId: store.id, type: "EARN" },
        _sum: { points: true }
      }),
      prisma.pointsLedger.findMany({
        where: { storeId: store.id },
        orderBy: { createdAt: "desc" },
        take: 10
      }),
      prisma.sale.aggregate({
        where: { storeId: store.id, status: "PAID" },
        _sum: { amount: true }
      })
    ]);

    sendSuccess(res, {
      totalBalance: salesTotal._sum.amount ?? 0,
      pointsDistributed: pointsDistributed._sum.points ?? 0,
      totalCustomers: customerCount,
      recentActivity
    });
  })
);

export default router;
