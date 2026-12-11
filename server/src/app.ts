import express from "express";
import {httpLogger} from "./middleware/httpLogger.js"
import { notFound } from "./middleware/notFound-middleware.js";
import { globalErrorHandler } from "./utils/errorHandler.js";

const app = express();

app.use(httpLogger);
app.use(express.json());

// Routes go here


app.use(notFound);
app.use(globalErrorHandler);


export default app;