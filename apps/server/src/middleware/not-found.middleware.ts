import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/app-error.js";

export const notFound = (req: Request, _res: Response, next: NextFunction) => {
  next(
    new AppError(
      `Route ${req.method} ${req.originalUrl} not found`,
      404,
      "ROUTE_NOT_FOUND",
    ),
  );
};

