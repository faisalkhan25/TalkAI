import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { env } from "./config/env-variables-config.js";
import authRouter from "./features/auth/auth-routes.js";
import { httpLogger } from "./middleware/httpLogger.js";
import { notFound } from "./middleware/notFound-middleware.js";
import { globalErrorHandler } from "./utils/errorHandler.js";

const app = express();

app.use(httpLogger);

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/v1/auth", authRouter);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
