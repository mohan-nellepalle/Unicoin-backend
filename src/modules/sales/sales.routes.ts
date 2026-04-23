import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import { createSaleController } from "./sales.controller";
import { createSaleSchema } from "./sales.validation";

const router = Router();

router.post("/", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(createSaleSchema), createSaleController);

export default router;
