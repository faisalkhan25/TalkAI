import { z } from "zod";
import type { UserDocument } from "./user-model.js";

export const googleUserProfileSchema = z.object({
  googleId: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  avatar: z.string().url().nullable(),
  emailVerified: z.boolean(),
});

export type GoogleUserProfile = z.infer<typeof googleUserProfileSchema>;

export const publicUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  avatar: z.string().nullable(),
  createdAt: z.date(),
});

export type PublicUser = z.infer<typeof publicUserSchema>;

export function toPublicUser(user: UserDocument): PublicUser {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    avatar: user.avatar ?? null,
    createdAt: user.createdAt,
  };
}
