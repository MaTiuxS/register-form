import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { UserRole } from "@prisma/client";

import { envs } from "../config/env";
import { prisma } from "../config/db";

export interface UserPayload extends JwtPayload {
  id: number;
  role: UserRole;
}

export async function authJWT(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "No autorizado: token requerido" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, envs.JWT_SECRET) as UserPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true, isActive: true },
    });

    if (!user) {
      res.status(401).json({ error: "El usuario no existe" });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ error: "Acceso denegado: usuario inactivo" });
      return;
    }

    req.user = user;
    next();
  } catch {
    res.status(403).json({ error: "Token inválido o expirado" });
  }
}
