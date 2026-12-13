import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env-variables-config.js";
import AppError from "../utils/AppError.js";

const tokenPayloadSchema = z.object({
  userId: z.string().min(1),
});

export const ACCESS_TOKEN_COOKIE_NAME = "access_token";

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {

  const token = req.cookies?.[ACCESS_TOKEN_COOKIE_NAME];

  if (typeof token !== "string" || token.length === 0) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    const parsed = tokenPayloadSchema.safeParse(decoded);

    if (!parsed.success) {
      throw new AppError("Invalid authentication token", 401, "UNAUTHORIZED");
    }

    req.user = { userId: parsed.data.userId };
    next();
  } catch (error) {

    if (error instanceof AppError) {
      return next(error);
    }

    return next( new AppError(
      "Invalid or expired authentication token",
      401,
      "UNAUTHORIZED",
    ));
    
  }
}
