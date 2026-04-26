import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import { createSaleController } from "./sales.controller";
import { createSaleSchema } from "./sales.validation";

const router = Router();

/**
 * @openapi
 * /sales:
 *   post:
 *     tags: [Sales]
 *     summary: Create a new sale
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerId:
 *                 type: string
 *               customerPhone:
 *                 type: string
 *               amount:
 *                 type: number
 *     responses:
 *       201:
 *         description: Sale created successfully
 */
router.post("/", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(createSaleSchema), createSaleController);

export default router;
