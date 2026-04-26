import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  confirmPaymentController,
  receiptController,
  requestPaymentController,
  scanInitiateController
} from "./payments.controller";
import { confirmPaymentSchema, requestPaymentSchema } from "./payments.validation";

const router = Router();

/**
 * @openapi
 * /payments/request:
 *   post:
 *     tags: [Payments]
 *     summary: Request a payment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               saleId:
 *                 type: string
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment requested
 */
router.post("/request", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(requestPaymentSchema), requestPaymentController);
/**
 * @openapi
 * /payments/scan/initiate:
 *   post:
 *     tags: [Payments]
 *     summary: Initiate a payment scan
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Scan initiated
 */
router.post("/scan/initiate", requireAuth, requireRole("MERCHANT", "ADMIN"), scanInitiateController);
/**
 * @openapi
 * /payments/{id}/confirm:
 *   post:
 *     tags: [Payments]
 *     summary: Confirm a payment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reference:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment confirmed
 */
router.post("/:id/confirm", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(confirmPaymentSchema), confirmPaymentController);
/**
 * @openapi
 * /payments/{id}/receipt:
 *   get:
 *     tags: [Payments]
 *     summary: Get payment receipt
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment receipt details
 */
router.get("/:id/receipt", requireAuth, receiptController);

export default router;
