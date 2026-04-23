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

router.post("/onboard/step1", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(onboardStep1Schema), onboardStep1Controller);
router.post("/onboard/step2", requireAuth, requireRole("MERCHANT", "ADMIN"), validate(onboardStep2Schema), onboardStep2Controller);
router.get("/me", requireAuth, requireRole("MERCHANT", "ADMIN"), getMyStoreController);
router.patch("/me", requireAuth, requireRole("MERCHANT", "ADMIN"), patchMyStoreController);
router.get("/nearby", requireAuth, nearbyStoresController);

export default router;
