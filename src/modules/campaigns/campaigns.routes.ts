import { Router } from "express";
import { requireAuth } from "../../middlewares/auth";
import { sendSuccess } from "../../common/utils/apiResponse";

const router = Router();

router.get("/", requireAuth, (_req, res) => {
  sendSuccess(res, {
    status: "COMING_SOON",
    message: "Marketing campaigns module is not released yet."
  });
});

export default router;
