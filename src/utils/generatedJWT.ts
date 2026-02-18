import jwt from "jsonwebtoken";
import { envs } from "../config/env";

export const generateJWT = (payload: object): Promise<string> => {
  return new Promise((resolve, reject) => {
    jwt.sign(
      payload,
      envs.JWT_SECRET,
      {
        expiresIn: "24h",
      },
      (err, token) => {
        if (err) {
          console.log(err);
          return reject("No se pudo generar el token");
        }

        resolve(token as string);
      },
    );
  });
};
