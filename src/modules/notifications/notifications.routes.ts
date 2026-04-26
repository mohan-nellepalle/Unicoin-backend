import { Router } from "express";
import { requireAuth } from "../../middlewares/auth";
import { asyncHandler } from "../../common/utils/asyncHandler";
import { sendSuccess } from "../../common/utils/apiResponse";
import { AuthRequest } from "../../middlewares/auth";
import { prisma } from "../../config/prisma";

const router = Router();

/**
 * @openapi
 * /notifications:
 *   get:
 *     tags: [Notifications]
 *     summary: Get user notifications
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of notifications
 */
router.get(
  "/",
  requireAuth,
  asyncHandler(async (req: AuthRequest, res) => {
    const notifications = await prisma.notification.findMany({ 
      where: { userId: req.user!.id },
      orderBy: { createdAt: "desc" },
      take: 50
    });
    sendSuccess(res, notifications);
  })
);

export default router;
