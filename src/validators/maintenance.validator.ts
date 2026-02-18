import { body, param, query } from "express-validator";
import { MaintenanceStatus } from "@prisma/client";

export const createMaintenanceRules = [
    // Client info
    body("responsible")
        .trim()
        .notEmpty()
        .withMessage("El nombre del responsable es obligatorio")
        .isLength({ max: 150 })
        .withMessage("El nombre del responsable no puede exceder 150 caracteres"),

    body("ci")
        .trim()
        .notEmpty()
        .withMessage("El CI es obligatorio")
        .isLength({ max: 20 })
        .withMessage("El CI no puede exceder 20 caracteres"),

    body("branch")
        .trim()
        .notEmpty()
        .withMessage("La sucursal es obligatoria")
        .isLength({ max: 50 })
        .withMessage("La sucursal no puede exceder 50 caracteres"),

    body("phone")
        .optional()
        .trim()
        .isLength({ max: 20 })
        .withMessage("El teléfono no puede exceder 20 caracteres"),

    // Equipment info
    body("assetCode")
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage("El código de activo no puede exceder 50 caracteres"),

    body("equipmentType")
        .trim()
        .notEmpty()
        .withMessage("El tipo de equipo es obligatorio")
        .isLength({ max: 50 })
        .withMessage("El tipo de equipo no puede exceder 50 caracteres"),

    body("brandModel")
        .trim()
        .notEmpty()
        .withMessage("La marca/modelo es obligatoria")
        .isLength({ max: 100 })
        .withMessage("La marca/modelo no puede exceder 100 caracteres"),

    body("serialNumber")
        .trim()
        .notEmpty()
        .withMessage("El número de serie es obligatorio")
        .isLength({ max: 100 })
        .withMessage("El número de serie no puede exceder 100 caracteres"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("La descripción del problema es obligatoria")
        .isLength({ max: 255 })
        .withMessage("La descripción no puede exceder 255 caracteres"),

    body("entryNotes").optional().trim(),
    body("clientSignatureInUrl").optional().trim().isURL().withMessage("URL de firma inválida"),
    body("techSignatureInUrl").optional().trim().isURL().withMessage("URL de firma inválida"),
    body("specifications").optional().isObject().withMessage("Las especificaciones deben ser un objeto JSON"),
];

export const updateMaintenanceRules = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("El ID debe ser un número entero positivo")
        .toInt(),

    body("status")
        .optional()
        .isIn(Object.values(MaintenanceStatus))
        .withMessage(`Estado inválido. Valores permitidos: ${Object.values(MaintenanceStatus).join(", ")}`),

    body("exitDate")
        .optional()
        .isISO8601()
        .withMessage("La fecha de salida debe ser una fecha válida (ISO 8601)"),

    body("techDiagnosis").optional().trim(),
    body("exitNotes").optional().trim(),
    body("specifications").optional().isObject().withMessage("Las especificaciones deben ser un objeto JSON"),
    body("clientSignatureOutUrl").optional().trim().isURL().withMessage("URL de firma inválida"),
    body("techSignatureOutUrl").optional().trim().isURL().withMessage("URL de firma inválida"),
];

export const maintenanceIdRules = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("El ID debe ser un número entero positivo")
        .toInt(),
];

export const maintenanceFilterRules = [
    query("status")
        .optional()
        .isIn(Object.values(MaintenanceStatus))
        .withMessage("Estado inválido"),

    query("branch").optional().trim(),

    query("dateFrom")
        .optional()
        .isISO8601()
        .withMessage("dateFrom debe ser una fecha válida (ISO 8601)"),

    query("dateTo")
        .optional()
        .isISO8601()
        .withMessage("dateTo debe ser una fecha válida (ISO 8601)"),
];
