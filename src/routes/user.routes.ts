import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authJWT } from "../middleware/JWT";
import { authorize } from "../middleware/authorize";
import { validateRequest } from "../middleware/validationRequest";
import { createUserRules, updateUserRules, userIdRules } from "../validators/user.validator";

const router: Router = Router();

// All routes require authentication + ADMIN role
router.use(authJWT, authorize("ADMIN"));

// GET /api/users
router.get("/", UserController.getAll);

// GET /api/users/:id
router.get("/:id", validateRequest(userIdRules), UserController.getById);

// POST /api/users
router.post("/", validateRequest(createUserRules), UserController.create);

// PUT /api/users/:id
router.put("/:id", validateRequest(updateUserRules), UserController.update);

// PATCH /api/users/:id/toggle — activate/deactivate
router.patch("/:id/toggle", validateRequest(userIdRules), UserController.toggleActive);

export default router;
