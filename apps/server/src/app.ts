
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { httpLogger } from "./middleware/http-logger.middleware.js";
import { notFound } from "./middleware/not-found.middleware.js";
import { globalErrorHandler } from "./middleware/error-handler.middleware.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./config/auth.js";

const app = express();

app.use(httpLogger);

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

// Routes

app.use(notFound);
app.use(globalErrorHandler);

export default app;
