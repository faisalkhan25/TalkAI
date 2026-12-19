"use client";

import { AuthErrorBanner, AuthPrimaryButton, AuthShell } from "@/features/auth";

interface RegisterErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RegisterError({ error, reset }: RegisterErrorProps) {
  return (
    <AuthShell
      title="Create your account"
      footerPrompt="Already have an account?"
      footerLinkLabel="Log in"
      footerLinkHref="/login"
    >
      <AuthErrorBanner
        message={
          error.message ||
          "Something went wrong while loading the register page."
        }
      />
      <AuthPrimaryButton type="button" onClick={() => reset()}>
        Try again
      </AuthPrimaryButton>
    </AuthShell>
  );
}
