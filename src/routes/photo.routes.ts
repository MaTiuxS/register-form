import { Router } from "express";
import { PhotoController } from "../controllers/photo.controller";
import { authJWT } from "../middleware/JWT";
import { validateRequest } from "../middleware/validationRequest";
import { createPhotoRules, photoIdRules } from "../validators/photo.validator";

const router: Router = Router();

// All routes require authentication
router.use(authJWT);

// POST /api/photos
router.post("/", validateRequest(createPhotoRules), PhotoController.addPhoto);

// DELETE /api/photos/:id
router.delete("/:id", validateRequest(photoIdRules), PhotoController.deletePhoto);

export default router;
