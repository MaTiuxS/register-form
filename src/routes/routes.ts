import { Router } from "express";

import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import maintenanceRoutes from "./maintenance.routes";
import photoRoutes from "./photo.routes";

const router: Router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/maintenances", maintenanceRoutes);
router.use("/photos", photoRoutes);

export default router;
