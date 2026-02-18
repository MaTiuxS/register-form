import { Router } from "express";
import { MaintenanceController } from "../controllers/maintenance.controller";
import { authJWT } from "../middleware/JWT";
import { authorize } from "../middleware/authorize";
import { validateRequest } from "../middleware/validationRequest";
import {
    createMaintenanceRules,
    updateMaintenanceRules,
    maintenanceIdRules,
    maintenanceFilterRules,
} from "../validators/maintenance.validator";

const router: Router = Router();

// All routes require authentication
router.use(authJWT);

// GET /api/maintenances?status=&branch=&dateFrom=&dateTo=
router.get("/", validateRequest(maintenanceFilterRules), MaintenanceController.getAll);

// GET /api/maintenances/:id
router.get("/:id", validateRequest(maintenanceIdRules), MaintenanceController.getById);

// POST /api/maintenances
router.post("/", validateRequest(createMaintenanceRules), MaintenanceController.create);

// PUT /api/maintenances/:id
router.put("/:id", validateRequest(updateMaintenanceRules), MaintenanceController.update);

// DELETE /api/maintenances/:id — soft delete (ANULADO), only ADMIN
router.delete(
    "/:id",
    authorize("ADMIN"),
    validateRequest(maintenanceIdRules),
    MaintenanceController.cancel,
);

export default router;
