import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import {
  customerActivityController,
  customerHomeController,
  customerPointsSummaryController,
  customerStoreDetailsController
} from "./customers.controller";

const router = Router();

/**
 * @openapi
 * /customer/home:
 *   get:
 *     tags: [CustomerApp]
 *     summary: Get customer home page data
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Home page data
 */
router.get("/home", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerHomeController);
/**
 * @openapi
 * /customer/points/summary:
 *   get:
 *     tags: [CustomerApp]
 *     summary: Get customer points summary
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Points summary
 */
router.get("/points/summary", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerPointsSummaryController);
/**
 * @openapi
 * /customer/activity:
 *   get:
 *     tags: [CustomerApp]
 *     summary: Get customer activity history
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Activity history
 */
router.get("/activity", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerActivityController);
/**
 * @openapi
 * /customer/stores/{storeId}:
 *   get:
 *     tags: [CustomerApp]
 *     summary: Get details of a specific store for a customer
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: storeId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Store details for the customer
 */
router.get("/stores/:storeId", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerStoreDetailsController);

export default router;
