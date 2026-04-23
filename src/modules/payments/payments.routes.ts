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

router.post("/request", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(requestPaymentSchema), requestPaymentController);
router.post("/scan/initiate", requireAuth, requireRole("MERCHANT", "ADMIN"), scanInitiateController);
router.post("/:id/confirm", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(confirmPaymentSchema), confirmPaymentController);
router.get("/:id/receipt", requireAuth, receiptController);

export default router;
