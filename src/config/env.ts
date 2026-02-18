import "dotenv/config";

import * as env from "env-var";

export const envs = {
  PORT: env.get("PORT").required().asPortNumber(),
  NODE_ENV: env
    .get("NODE_ENV")
    .required()
    .asEnum(["development", "production", "test"]),
  JWT_SECRET: env.get("JWT_SECRET").required().asString(),
  HOST_DB: env.get("HOST_DB").required().asString(),
  USER_DB: env.get("USER_DB").required().asString(),
  PASSWORD_DB: env.get("PASSWORD_DB").required().asString(),
  REGISTER_DB: env.get("REGISTER_DB").required().asString(),

  //   FRONTEND_URL: env.get("FRONTEND_URL").required().asUrlString(),
};
