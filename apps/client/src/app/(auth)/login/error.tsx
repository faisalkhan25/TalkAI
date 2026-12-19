"use client";

import { AuthErrorBanner, AuthPrimaryButton, AuthShell } from "@/features/auth";

interface LoginErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LoginError({ error, reset }: LoginErrorProps) {
  return (
    <AuthShell
      title="Log in to TalkAI"
      footerPrompt="New to TalkAI?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <AuthErrorBanner
        message={
          error.message ||
          "Something went wrong while loading the login page."
        }
      />
      <AuthPrimaryButton type="button" onClick={() => reset()}>
        Try again
      </AuthPrimaryButton>
    </AuthShell>
  );
}
