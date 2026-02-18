import { body, param } from "express-validator";
import { UserRole } from "@prisma/client";

export const createUserRules = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("El nombre es obligatorio")
        .isLength({ min: 3, max: 100 })
        .withMessage("El nombre debe tener entre 3 y 100 caracteres")
        .matches(/^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/)
        .withMessage("El nombre solo puede contener letras y espacios"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Correo electrónico inválido")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8 })
        .withMessage("La contraseña debe tener al menos 8 caracteres")
        .matches(/[A-Z]/)
        .withMessage("La contraseña debe contener al menos una letra mayúscula")
        .matches(/[a-z]/)
        .withMessage("La contraseña debe contener al menos una letra minúscula")
        .matches(/[0-9]/)
        .withMessage("La contraseña debe contener al menos un número")
        .matches(/[\W_]/)
        .withMessage("La contraseña debe contener al menos un carácter especial"),

    body("role")
        .isIn(Object.values(UserRole))
        .withMessage(`El rol debe ser uno de: ${Object.values(UserRole).join(", ")}`),
];

export const updateUserRules = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("El ID debe ser un número entero positivo")
        .toInt(),

    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("El nombre no puede estar vacío")
        .isLength({ min: 3, max: 100 })
        .withMessage("El nombre debe tener entre 3 y 100 caracteres")
        .matches(/^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/)
        .withMessage("El nombre solo puede contener letras y espacios"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Correo electrónico inválido")
        .normalizeEmail(),

    body("isActive")
        .optional()
        .isBoolean()
        .withMessage("isActive debe ser un booleano")
        .toBoolean(),
];

export const userIdRules = [
    param("id")
        .isInt({ gt: 0 })
        .withMessage("El ID debe ser un número entero positivo")
        .toInt(),
];
