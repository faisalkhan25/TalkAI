import AppError from "../../utils/app-error.js";
import {
  findUserById,
  findUserByIdWithRefreshToken,
  updateUserRefreshTokenHash,
  upsertGoogleUser,
} from "../users/user.repository.js";
import { toPublicUser, type PublicUser } from "../users/user.schema.js";
import { verifyGoogleCode } from "./google-oauth.service.js";
import {
  hashesMatch,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  type AuthTokens,
} from "./token.service.js";



async function issueSessionTokens(userId: string): Promise<AuthTokens> {
  const accessToken = signAccessToken(userId);
  const refreshToken = signRefreshToken(userId);
  await updateUserRefreshTokenHash(userId, hashToken(refreshToken));
  return { accessToken, refreshToken };
}
 
export async function authenticateWithGoogleCode(code: string):
 Promise<{ tokens: AuthTokens; user: PublicUser }> {

  const profile = await verifyGoogleCode(code);
  const user = await upsertGoogleUser(profile);
  const tokens = await issueSessionTokens(user._id.toString());

  return {
    tokens,
    user: toPublicUser(user),
  };
}

export async function refreshSession(refreshToken: string): Promise<AuthTokens> {
  const { userId } = verifyRefreshToken(refreshToken);

  const user = await findUserByIdWithRefreshToken(userId);
  if (!user || !user.refreshTokenHash) {
    throw new AppError("Session revoked", 401, "INVALID_REFRESH_TOKEN");
  }

  const incomingHash = hashToken(refreshToken);
  if (!hashesMatch(incomingHash, user.refreshTokenHash)) {
    await updateUserRefreshTokenHash(user._id.toString(), null);
    throw new AppError("Refresh token mismatch", 401, "INVALID_REFRESH_TOKEN");
  }

  return issueSessionTokens(user._id.toString());
}

export async function revokeSession(userId: string): Promise<void> {
  await updateUserRefreshTokenHash(userId, null);
}

export async function getCurrentUser(userId: string): Promise<PublicUser> {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError("User not found", 404, "USER_NOT_FOUND");
  }

  return toPublicUser(user);
}
