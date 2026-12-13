import type { CookieOptions, Response } from "express";
import { env } from "../../config/env-variables-config.js";
import { ACCESS_TOKEN_COOKIE_NAME } from "../../middleware/requireAuth-middleware.js";
import type { AuthTokens } from "./token-service.js";

export const OAUTH_STATE_COOKIE_NAME = "oauth_state";
export const REFRESH_TOKEN_COOKIE_NAME = "refresh_token";

const isProduction = env.NODE_ENV === "production";

const TEN_MINUTES_MS = 10 * 60 * 1000;
const THREE_MINUTES_MS = 3 * 60 * 1000;
const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
};
 
const oauthStateCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  path: "/api/v1/auth",
  maxAge: THREE_MINUTES_MS,
};

const accessTokenCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  path: "/",
  maxAge: FIFTEEN_MINUTES_MS,
};

const refreshTokenCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  path: "/api/v1/auth",
  maxAge: THIRTY_DAYS_MS,
};

export function setOAuthStateCookie(res: Response, state: string): void {
  res.cookie(OAUTH_STATE_COOKIE_NAME, state, oauthStateCookieOptions);
}

export function clearOAuthStateCookie(res: Response): void {
  res.clearCookie(OAUTH_STATE_COOKIE_NAME, {
    ...baseCookieOptions,
    path: "/api/v1/auth",
  });
}

export function setAuthCookies(res: Response, tokens: AuthTokens): void {
  res.cookie(
    ACCESS_TOKEN_COOKIE_NAME,
    tokens.accessToken,
    accessTokenCookieOptions,
  );
  res.cookie(
    REFRESH_TOKEN_COOKIE_NAME,
    tokens.refreshToken,
    refreshTokenCookieOptions,
  );
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie(ACCESS_TOKEN_COOKIE_NAME, {
    ...baseCookieOptions,
    path: "/",
  });
  res.clearCookie(REFRESH_TOKEN_COOKIE_NAME, {
    ...baseCookieOptions,
    path: "/api/v1/auth",
  });
}
