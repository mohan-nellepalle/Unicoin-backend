import { Router } from "express";
import { requireAuth } from "../../middlewares/auth";
import { sendSuccess } from "../../common/utils/apiResponse";

const router = Router();

/**
 * @openapi
 * /campaigns:
 *   get:
 *     tags: [Campaigns]
 *     summary: Get marketing campaigns
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Campaigns details
 */
router.get("/", requireAuth, (_req, res) => {
  sendSuccess(res, {
    status: "COMING_SOON",
    message: "Marketing campaigns module is not released yet."
  });
});

export default router;
