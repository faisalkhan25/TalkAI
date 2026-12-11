import AppError from "../../utils/AppError.js";
import { UserModel, type UserDocument } from "./user-model.js";
import type { GoogleUserProfile } from "./user-schema.js";

export async function findUserById(userId: string): Promise<UserDocument | null> {
  return UserModel.findById(userId).exec();
}

export async function upsertGoogleUser(profile: GoogleUserProfile): Promise<UserDocument> {
  const user = await UserModel.findOneAndUpdate(
    { googleId: profile.googleId },
    {
      $set: {
        email: profile.email,
        name: profile.name,
        avatar: profile.avatar,
        emailVerified: profile.emailVerified,
        lastLoginAt: new Date(),
      },
      $setOnInsert: {
        googleId: profile.googleId,
      },
    }, 
    {
      upsert: true,
      returnDocument: "after",
      runValidators: true,
    },
  ).exec();

  if (!user) {
    throw new AppError("Something went wrong. Please try again later", 503, "SERVICE_UNAVAILABLE");
  }

  return user;
}
