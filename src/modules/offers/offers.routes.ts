import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import { createOfferSchema } from "./offers.validation";
import { createOfferController, deleteOfferController, listOffersController, patchOfferController } from "./offers.controller";

const router = Router();

/**
 * @openapi
 * /offers:
 *   get:
 *     tags: [Offers]
 *     summary: List offers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of active offers
 */
router.get("/", requireAuth, listOffersController);
/**
 * @openapi
 * /offers:
 *   post:
 *     tags: [Offers]
 *     summary: Create a new offer
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               pointsBonus:
 *                 type: number
 *               startsAt:
 *                 type: string
 *               endsAt:
 *                 type: string
 *     responses:
 *       201:
 *         description: Offer created
 */
router.post("/", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(createOfferSchema), createOfferController);
/**
 * @openapi
 * /offers/{id}:
 *   patch:
 *     tags: [Offers]
 *     summary: Update an offer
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
 *     responses:
 *       200:
 *         description: Offer updated
 */
router.patch("/:id", requireAuth, requireRole("MERCHANT", "ADMIN"), patchOfferController);
/**
 * @openapi
 * /offers/{id}:
 *   delete:
 *     tags: [Offers]
 *     summary: Delete an offer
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
 *         description: Offer deleted
 */
router.delete("/:id", requireAuth, requireRole("MERCHANT", "ADMIN"), deleteOfferController);

export default router;
