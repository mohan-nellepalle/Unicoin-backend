import { Router } from "express";
import {
  completeProfileController,
  logoutController,
  meController,
  refreshController,
  requestOtpController,
  verifyOtpController
} from "./auth.controller";
import { validate } from "../../middlewares/validate";
import { completeProfileSchema, requestOtpSchema, verifyOtpSchema } from "./auth.validation";
import { requireAuth } from "../../middlewares/auth";

const router = Router();

router.post("/otp/request", validate(requestOtpSchema), requestOtpController);
router.post("/otp/verify", validate(verifyOtpSchema), verifyOtpController);
router.post("/refresh", refreshController);
router.get("/me", requireAuth, meController);
router.post("/profile/complete", requireAuth, validate(completeProfileSchema), completeProfileController);
router.post("/logout", requireAuth, logoutController);

export default router;
