import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";

import router from "./routes/routes";
import { errorHandler } from "./middleware/errorHandler";

const app: Application = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

// Global error handler — must be last
app.use(errorHandler);

export default app;
