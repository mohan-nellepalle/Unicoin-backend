import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  getMyStoreController,
  nearbyStoresController,
  onboardStep1Controller,
  onboardStep2Controller,
  patchMyStoreController
} from "./store.controller";
import { onboardStep1Schema, onboardStep2Schema } from "./store.validation";

const router = Router();

/**
 * @openapi
 * /stores/onboard/step1:
 *   post:
 *     tags: [Stores]
 *     summary: Store onboarding step 1 (Basic Info)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               address:
 *                 type: string
 *               lat:
 *                 type: number
 *               lng:
 *                 type: number
 *     responses:
 *       200:
 *         description: Step 1 completed
 */
router.post("/onboard/step1", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(onboardStep1Schema), onboardStep1Controller);
/**
 * @openapi
 * /stores/onboard/step2:
 *   post:
 *     tags: [Stores]
 *     summary: Store onboarding step 2 (Payment Details)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               paymentUpiId:
 *                 type: string
 *               paymentGatewayName:
 *                 type: string
 *               paymentQrCodeUrl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Step 2 completed
 */
router.post("/onboard/step2", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(onboardStep2Schema), onboardStep2Controller);
/**
 * @openapi
 * /stores/me:
 *   get:
 *     tags: [Stores]
 *     summary: Get merchant's store details
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Store details
 */
router.get("/me", requireAuth, requireRole("MERCHANT", "ADMIN"), getMyStoreController);
/**
 * @openapi
 * /stores/me:
 *   patch:
 *     tags: [Stores]
 *     summary: Update merchant's store details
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
 *         description: Store updated
 */
router.patch("/me", requireAuth, requireRole("MERCHANT", "ADMIN"), patchMyStoreController);
/**
 * @openapi
 * /stores/nearby:
 *   get:
 *     tags: [Stores]
 *     summary: Get nearby stores for customers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: lat
 *         schema:
 *           type: number
 *         required: true
 *         description: Latitude
 *       - in: query
 *         name: lng
 *         schema:
 *           type: number
 *         required: true
 *         description: Longitude
 *       - in: query
 *         name: radius
 *         schema:
 *           type: number
 *         description: Radius in km
 *     responses:
 *       200:
 *         description: List of nearby stores
 */
router.get("/nearby", requireAuth, nearbyStoresController);

export default router;
