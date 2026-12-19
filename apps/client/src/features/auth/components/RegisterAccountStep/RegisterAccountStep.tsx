"use client";

import {
  IconPen3FillDuo18,
  IconUserFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import { AuthPrimaryButton } from "../AuthPrimaryButton";
import { AuthTextField } from "../AuthTextField";
import { PasswordField } from "../PasswordField";
import styles from "./RegisterAccountStep.module.css";

export function RegisterAccountStep() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className={styles.form}
      noValidate
    >
      <div className={styles.avatarRow}>
        <button
          type="button"
          aria-label="Choose profile photo"
          className={styles.avatarButton}
        >
          <IconUserFillDuo18 size={26} aria-hidden="true" />
          <span className={styles.avatarEditBadge} aria-hidden="true">
            <IconPen3FillDuo18 size={12} />
          </span>
        </button>
      </div>

      <AuthTextField
        name="fullName"
        label="Full name"
        type="text"
        placeholder="Your full name"
        autoComplete="name"
      />

      <PasswordField
        name="password"
        label="Password"
        placeholder="Minimum 6 characters"
        autoComplete="new-password"
      />

      <PasswordField
        name="confirmPassword"
        label="Confirm password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
      />

      <AuthPrimaryButton type="submit" className={styles.submit}>
        Create account
      </AuthPrimaryButton>
    </form>
  );
}
