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

/**
 * @openapi
 * /auth/otp/request:
 *   post:
 *     tags: [Auth]
 *     summary: Request an OTP code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *     responses:
 *       201:
 *         description: OTP requested successfully
 */
router.post("/otp/request", validate(requestOtpSchema), requestOtpController);
/**
 * @openapi
 * /auth/otp/verify:
 *   post:
 *     tags: [Auth]
 *     summary: Verify an OTP code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               code:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [CUSTOMER, MERCHANT, ADMIN]
 *     responses:
 *       200:
 *         description: OTP verified successfully, returns tokens
 */
router.post("/otp/verify", validate(verifyOtpSchema), verifyOtpController);
/**
 * @openapi
 * /auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Refresh access token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tokens refreshed successfully
 */
router.post("/refresh", refreshController);
/**
 * @openapi
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get current authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user profile
 */
router.get("/me", requireAuth, meController);
/**
 * @openapi
 * /auth/profile/complete:
 *   post:
 *     tags: [Auth]
 *     summary: Complete user profile
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               dob:
 *                 type: string
 *               location:
 *                 type: object
 *                 properties:
 *                   lat:
 *                     type: number
 *                   lng:
 *                     type: number
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.post("/profile/complete", requireAuth, validate(completeProfileSchema), completeProfileController);
/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully logged out
 */
router.post("/logout", requireAuth, logoutController);

export default router;
