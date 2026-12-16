import { Router } from "express";
import { requireAuth } from "../../middleware/require-auth.middleware.js";
import {
  getMe,
  googleCallback,
  googleLogin,
  logout,
  refresh,
} from "./auth.controller.js";

const authRouter = Router();

authRouter.get("/google", googleLogin);
authRouter.get("/google/callback", googleCallback);
authRouter.post("/refresh", refresh);
authRouter.get("/me", requireAuth, getMe);
authRouter.post("/logout", logout);

export default authRouter;
