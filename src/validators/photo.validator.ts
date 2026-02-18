import { body, param } from "express-validator";
import { PhotoPhase } from "@prisma/client";

export const createPhotoRules = [
    body("url")
        .trim()
        .notEmpty()
        .withMessage("La URL de la foto es obligatoria")
        .isURL()
        .withMessage("La URL de la foto no es válida"),

    body("phase")
        .isIn(Object.values(PhotoPhase))
        .withMessage(`La fase debe ser una de: ${Object.values(PhotoPhase).join(", ")}`),

    body("annotations")
        .optional()
        .isObject()
        .withMessage("Las anotaciones deben ser un objeto JSON"),

    body("maintenanceId")
        .isInt({ gt: 0 })
        .withMessage("El ID del mantenimiento debe ser un número entero positivo")
        .toInt(),
];

export const photoIdRules = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("El ID debe ser un número entero positivo")
        .toInt(),
];
