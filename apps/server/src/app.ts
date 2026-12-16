import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import authRouter from "./features/auth/auth.routes.js";
import { httpLogger } from "./middleware/http-logger.middleware.js";
import { notFound } from "./middleware/not-found.middleware.js";
import { globalErrorHandler } from "./middleware/error-handler.middleware.js";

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
