import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import { createOfferSchema } from "./offers.validation";
import { createOfferController, deleteOfferController, listOffersController, patchOfferController } from "./offers.controller";

const router = Router();

router.get("/", requireAuth, listOffersController);
router.post("/", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(createOfferSchema), createOfferController);
router.patch("/:id", requireAuth, requireRole("MERCHANT", "ADMIN"), patchOfferController);
router.delete("/:id", requireAuth, requireRole("MERCHANT", "ADMIN"), deleteOfferController);

export default router;
