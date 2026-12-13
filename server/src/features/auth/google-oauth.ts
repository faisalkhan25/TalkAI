import crypto from "node:crypto";
import { OAuth2Client } from "google-auth-library";
import { env } from "../../config/env-variables-config.js";
import AppError from "../../utils/AppError.js";

import {
  googleUserProfileSchema,
  type GoogleUserProfile,
} from "../users/user-schema.js";

const oauthClient = new OAuth2Client(
  env.GOOGLE_CLIENT_ID,
  env.GOOGLE_CLIENT_SECRET,
  env.GOOGLE_CALLBACK_URL,
);

export function generateOAuthState(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function generateGoogleAuthUrl(state: string): string {
  return oauthClient.generateAuthUrl({
    access_type: "online",
    scope: ["openid", "email", "profile"],
    state,
    prompt: "select_account",
  });
}

export async function verifyGoogleCode(code: string): Promise<GoogleUserProfile> {

  const { tokens } = await oauthClient.getToken(code);

  if (!tokens.id_token) {
    throw new AppError(
      "Google did not return an ID token",
      401,
      "GOOGLE_AUTH_FAILED",
    );
  }

  const ticket = await oauthClient.verifyIdToken({
    idToken: tokens.id_token,
    audience: env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  if (!payload) {
    throw new AppError(
      "Failed to verify Google ID token",
      401,
      "GOOGLE_AUTH_FAILED",
    );
  }

  const parsedProfile = googleUserProfileSchema.safeParse({
    googleId: payload.sub,
    email: payload.email,
    name: payload.name ?? payload.email?.split("@")[0] ?? "User",
    avatar: payload.picture ?? null,
    emailVerified: payload.email_verified ?? false,
  });

  if (!parsedProfile.success) {
    throw new AppError(
      "Incomplete Google profile data",
      401,
      "GOOGLE_AUTH_FAILED",
    );
  }

  return parsedProfile.data;
}
