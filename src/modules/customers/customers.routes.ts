import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import {
  customerDetailsController,
  customerHistoryController,
  listCustomersController,
  sendMessageController
} from "./customers.controller";

const router = Router();

router.get("/", requireAuth, requireRole("MERCHANT", "ADMIN"), listCustomersController);
router.get("/:customerId", requireAuth, requireRole("MERCHANT", "ADMIN"), customerDetailsController);
router.get("/:customerId/history", requireAuth, requireRole("MERCHANT", "ADMIN"), customerHistoryController);
router.post("/:customerId/message", requireAuth, requireRole("MERCHANT", "ADMIN"), sendMessageController);

export default router;
