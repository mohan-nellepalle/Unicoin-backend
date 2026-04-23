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

router.get("/", requireAuth, requireRole("MERCHANT", "ADMIN"), getSettingsController);
router.patch("/notifications", requireAuth, updateNotificationsController);
router.patch("/payment/upi", requireAuth, requireRole("MERCHANT", "ADMIN"), updateUpiController);
router.patch("/payment/gateway", requireAuth, requireRole("MERCHANT", "ADMIN"), updateGatewayController);
router.post("/payment/qr", requireAuth, requireRole("MERCHANT", "ADMIN"), upload.single("qr"), uploadQrController);

export default router;
