import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import storeRoutes from "../modules/stores/store.routes";
import merchantRoutes from "../modules/stores/merchant.routes";
import salesRoutes from "../modules/sales/sales.routes";
import paymentRoutes from "../modules/payments/payments.routes";
import customersRoutes from "../modules/customers/customers.routes";
import customerAppRoutes from "../modules/customers/customer-app.routes";
import offersRoutes from "../modules/offers/offers.routes";
import settingsRoutes from "../modules/settings/settings.routes";
import notificationsRoutes from "../modules/notifications/notifications.routes";
import campaignsRoutes from "../modules/campaigns/campaigns.routes";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok" } });
});

router.use("/auth", authRoutes);
router.use("/stores", storeRoutes);
router.use("/merchant", merchantRoutes);
router.use("/sales", salesRoutes);
router.use("/payments", paymentRoutes);
router.use("/customers", customersRoutes);
router.use("/customer", customerAppRoutes);
router.use("/offers", offersRoutes);
router.use("/settings", settingsRoutes);
router.use("/notifications", notificationsRoutes);
router.use("/campaigns", campaignsRoutes);

export default router;
