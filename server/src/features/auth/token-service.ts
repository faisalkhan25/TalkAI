import crypto from "node:crypto";
import jwt, { type SignOptions } from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env-variables-config.js";
import AppError from "../../utils/AppError.js";

const tokenPayloadSchema = z.object({
  userId: z.string().min(1),
});


export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export function signAccessToken(userId: string): string {

  const expiresIn = env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"];
  return jwt.sign({ userId }, env.JWT_SECRET, { expiresIn });

}

export function signRefreshToken(userId: string): string {

  const expiresIn = env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"];
  return jwt.sign({ userId }, env.JWT_REFRESH_SECRET, { expiresIn });
  
}

export function verifyRefreshToken(token: string): { userId: string } {
  let decoded: unknown;
  try {
    decoded = jwt.verify(token, env.JWT_REFRESH_SECRET);
  } catch {
    throw new AppError(
      "Invalid or expired refresh token",
      401,
      "INVALID_REFRESH_TOKEN",
    );
  }

  const parsed = tokenPayloadSchema.safeParse(decoded);
  if (!parsed.success) {
    throw new AppError("Invalid refresh token", 401, "INVALID_REFRESH_TOKEN");
  }

  return parsed.data;
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function hashesMatch(hashA: string, hashB: string): boolean {
  const bufA = Buffer.from(hashA, "hex");
  const bufB = Buffer.from(hashB, "hex");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
