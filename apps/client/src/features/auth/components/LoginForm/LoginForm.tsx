"use client";

import Link from "next/link";
import { AuthDivider } from "../AuthDivider";
import { AuthPrimaryButton } from "../AuthPrimaryButton";
import { AuthTextField } from "../AuthTextField";
import { GoogleAuthButton } from "../GoogleAuthButton";
import { PasswordField } from "../PasswordField";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  return (
    <div>
      <form
        onSubmit={(event) => event.preventDefault()}
        className={styles.form}
        noValidate
      >
        <AuthTextField
          name="email"
          label="Email"
          type="email"
          placeholder="you@domain.com"
          autoComplete="email"
        />

        <PasswordField
          autoComplete="current-password"
          labelAction={
            <Link href="/forgot-password" className={styles.forgotLink}>
              Forgot password
            </Link>
          }
        />

        <AuthPrimaryButton type="submit" className={styles.submit}>
          Log in
        </AuthPrimaryButton>
      </form>

      <AuthDivider />

      <GoogleAuthButton />
    </div>
  );
}
