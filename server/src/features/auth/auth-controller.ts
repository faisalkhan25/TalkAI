import type { Request, Response } from "express";
import { z } from "zod";
import ResponseBuilder from "../../builders/response-builder.js";
import { env } from "../../config/env-variables-config.js";
import AppError from "../../utils/AppError.js";
import {
  clearAuthCookies,
  clearOAuthStateCookie,
  OAUTH_STATE_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
  setAuthCookies,
  setOAuthStateCookie,
} from "./auth-cookies.js";
import {
  authenticateWithGoogleCode,
  getCurrentUser,
  refreshSession,
  revokeSession,
} from "./auth-service.js";
import { generateGoogleAuthUrl, generateOAuthState } from "./google-oauth.js";
import { verifyRefreshToken } from "./token-service.js";


const googleCallbackQuerySchema = z.object({
  code: z.string().min(1),
  state: z.string().min(1),
});

export function googleLogin(_req: Request, res: Response): void {
  const state = generateOAuthState();
  setOAuthStateCookie(res, state);

  const authUrl = generateGoogleAuthUrl(state);
  res.redirect(authUrl);
}

export async function googleCallback(req: Request, res: Response): Promise<void> {
  const savedState = req.cookies?.[OAUTH_STATE_COOKIE_NAME];
  clearOAuthStateCookie(res);

  const parsedQuery = googleCallbackQuerySchema.safeParse(req.query);
  if (
    !parsedQuery.success ||
    typeof savedState !== "string" ||
    parsedQuery.data.state !== savedState
  ) {
    res.redirect(`${env.FRONTEND_URL}/login?error=oauth_failed`);
    return;
  }

  try {
    const { tokens } = await authenticateWithGoogleCode(parsedQuery.data.code);
    setAuthCookies(res, tokens);
    res.redirect(env.FRONTEND_URL);
  } catch {
    res.redirect(`${env.FRONTEND_URL}/login?error=oauth_failed`);
  }
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const refreshToken = req.cookies?.[REFRESH_TOKEN_COOKIE_NAME];
  if (typeof refreshToken !== "string" || refreshToken.length === 0) {
    throw new AppError("Refresh token missing", 401, "INVALID_REFRESH_TOKEN");
  }

  const tokens = await refreshSession(refreshToken);
  setAuthCookies(res, tokens);

  res.status(200).json(
    new ResponseBuilder<null>()
      .setMessage("Session refreshed successfully")
      .build(),
  );
}

export async function getMe(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }

  const user = await getCurrentUser(req.user.userId);

  res.status(200).json(
    new ResponseBuilder()
      .setMessage("Authenticated user fetched")
      .setData(user)
      .build(),
  );
}

export async function logout(req: Request, res: Response): Promise<void> {
  const refreshToken = req.cookies?.[REFRESH_TOKEN_COOKIE_NAME];

  if (typeof refreshToken === "string" && refreshToken.length > 0) {
    try {
      const { userId } = verifyRefreshToken(refreshToken);
      await revokeSession(userId);
    } catch {
      // Ignore invalid/expired token on logout; cookies are still cleared below
    }
  }

  clearAuthCookies(res);

  res.status(200).json(
    new ResponseBuilder<null>().setMessage("Logged out successfully").build(),
  );
}
