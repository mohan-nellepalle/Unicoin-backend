import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import {
  customerActivityController,
  customerHomeController,
  customerPointsSummaryController,
  customerStoreDetailsController
} from "./customers.controller";

const router = Router();

router.get("/home", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerHomeController);
router.get("/points/summary", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerPointsSummaryController);
router.get("/activity", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerActivityController);
router.get("/stores/:storeId", requireAuth, requireRole("CUSTOMER", "ADMIN"), customerStoreDetailsController);

export default router;
