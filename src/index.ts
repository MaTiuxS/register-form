import colors from "colors";

import server from "./server";
import { envs } from "./config/env";

const port = envs.PORT || 4000;

server.listen(port, () => {
  console.log(colors.cyan.bold(`REST API en el puerto ${port}`));
});
