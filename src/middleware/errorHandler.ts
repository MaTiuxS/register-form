import { Request, Response, NextFunction } from "express";
import { CustomError } from "../errors/custom.errors";

export function errorHandler(
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction,
) {
    if (err instanceof CustomError) {
        res.status(err.statusCode).json({ error: err.message });
        return;
    }

    console.error("[Unhandled Error]", err);
    res.status(500).json({ error: "Error interno del servidor" });
}
