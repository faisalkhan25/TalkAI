"use client";

import type { FormEvent } from "react";
import { AuthDivider } from "../AuthDivider";
import { AuthPrimaryButton } from "../AuthPrimaryButton";
import { AuthTextField } from "../AuthTextField";
import { GoogleAuthButton } from "../GoogleAuthButton";
import styles from "./RegisterEmailStep.module.css";

export interface RegisterEmailStepProps {
  email: string;
  onEmailChange: (value: string) => void;
  onContinue: () => void;
}

export function RegisterEmailStep({
  email,
  onEmailChange,
  onContinue,
}: RegisterEmailStepProps) {
  const canContinue = email.trim().length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canContinue) {
      return;
    }
    onContinue();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <AuthTextField
          name="email"
          label="Email"
          type="email"
          value={email}
          onValueChange={onEmailChange}
          placeholder="you@domain.com"
          autoComplete="email"
        />

        <AuthPrimaryButton
          type="submit"
          disabled={!canContinue}
          className={styles.submit}
        >
          Send OTP
        </AuthPrimaryButton>
      </form>

      <AuthDivider />

      <GoogleAuthButton />
    </div>
  );
}
