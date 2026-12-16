import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import ErrorBuilder from "../builders/error-response.builder.js";
import { logger } from "../config/logger.js";
import AppError from "../utils/app-error.js";

export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  
  if (err instanceof AppError) {
    const response = new ErrorBuilder()
      .setMessage(err.message)
      .setCode(err.code)
      .setErrors(err.errors)
      .build();

    return res.status(err.statusCode).json(response);
  }


  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    const response = new ErrorBuilder()
      .setMessage("Validation failed")
      .setCode("VALIDATION_ERROR")
      .setErrors(errors)
      .build();

    return res.status(400).json(response);
  }

  
  logger.error({ err }, "Unhandled error");

  const response = new ErrorBuilder().build(); 
  return res.status(500).json(response);
};
