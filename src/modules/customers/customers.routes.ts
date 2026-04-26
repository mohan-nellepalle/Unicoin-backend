import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import {
  customerDetailsController,
  customerHistoryController,
  listCustomersController,
  sendMessageController
} from "./customers.controller";

const router = Router();

/**
 * @openapi
 * /customers:
 *   get:
 *     tags: [Customers]
 *     summary: List customers for a merchant
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of customers
 */
router.get("/", requireAuth, requireRole("MERCHANT", "ADMIN"), listCustomersController);
/**
 * @openapi
 * /customers/{customerId}:
 *   get:
 *     tags: [Customers]
 *     summary: Get details for a specific customer
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Customer details
 */
router.get("/:customerId", requireAuth, requireRole("MERCHANT", "ADMIN"), customerDetailsController);
/**
 * @openapi
 * /customers/{customerId}/history:
 *   get:
 *     tags: [Customers]
 *     summary: Get history for a specific customer
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Customer history
 */
router.get("/:customerId/history", requireAuth, requireRole("MERCHANT", "ADMIN"), customerHistoryController);
/**
 * @openapi
 * /customers/{customerId}/message:
 *   post:
 *     tags: [Customers]
 *     summary: Send a message to a customer
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customerId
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
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent
 */
router.post("/:customerId/message", requireAuth, requireRole("MERCHANT", "ADMIN"), sendMessageController);

export default router;
