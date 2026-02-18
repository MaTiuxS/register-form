import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { validateRequest } from "../middleware/validationRequest";
import { loginRules, registerRules } from "../validators/auth.validator";

const router: Router = Router();

// POST /api/auth/login
router.post("/login", validateRequest(loginRules), AuthController.login);

// POST /api/auth/register
router.post(
  "/register",
  validateRequest(registerRules),
  AuthController.register,
);

export default router;
