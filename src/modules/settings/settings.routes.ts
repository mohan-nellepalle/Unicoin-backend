import { Router } from "express";
import multer from "multer";
import { requireAuth, requireRole } from "../../middlewares/auth";
import {
  getSettingsController,
  updateGatewayController,
  updateNotificationsController,
  updateUpiController,
  uploadQrController
} from "./settings.controller";

const upload = multer({ dest: "uploads/" });
const router = Router();

/**
 * @openapi
 * /settings:
 *   get:
 *     tags: [Settings]
 *     summary: Get merchant settings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Settings details
 */
router.get("/", requireAuth, requireRole("MERCHANT", "ADMIN"), getSettingsController);
/**
 * @openapi
 * /settings/notifications:
 *   patch:
 *     tags: [Settings]
 *     summary: Update notification settings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Notification settings updated
 */
router.patch("/notifications", requireAuth, updateNotificationsController);
/**
 * @openapi
 * /settings/payment/upi:
 *   patch:
 *     tags: [Settings]
 *     summary: Update payment UPI ID
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               upiId:
 *                 type: string
 *     responses:
 *       200:
 *         description: UPI ID updated
 */
router.patch("/payment/upi", requireAuth, requireRole("MERCHANT", "ADMIN"), updateUpiController);
/**
 * @openapi
 * /settings/payment/gateway:
 *   patch:
 *     tags: [Settings]
 *     summary: Update payment gateway
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               gatewayName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Gateway updated
 */
router.patch("/payment/gateway", requireAuth, requireRole("MERCHANT", "ADMIN"), updateGatewayController);
/**
 * @openapi
 * /settings/payment/qr:
 *   post:
 *     tags: [Settings]
 *     summary: Upload payment QR code
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               qr:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: QR uploaded
 */
router.post("/payment/qr", requireAuth, requireRole("MERCHANT", "ADMIN"), upload.single("qr"), uploadQrController);

export default router;
