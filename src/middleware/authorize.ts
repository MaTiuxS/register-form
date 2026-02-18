import { Request, Response, NextFunction } from "express";
import { UserRole } from "@prisma/client";

export function authorize(...roles: UserRole[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            res.status(401).json({ error: "No autorizado" });
            return;
        }

        if (!roles.includes(req.user.role)) {
            res.status(403).json({ error: "Acceso denegado: permisos insuficientes" });
            return;
        }

        next();
    };
}
