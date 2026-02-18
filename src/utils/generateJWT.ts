import jwt from "jsonwebtoken";
import { envs } from "../config/env";
import { UserRole } from "@prisma/client";

interface JwtPayloadInput {
    id: number;
    role: UserRole;
}

export const generateJWT = (payload: JwtPayloadInput): Promise<string> => {
    return new Promise((resolve, reject) => {
        jwt.sign(payload, envs.JWT_SECRET, { expiresIn: "24h" }, (err, token) => {
            if (err) {
                console.error(err);
                return reject(new Error("No se pudo generar el token"));
            }
            resolve(token as string);
        });
    });
};
