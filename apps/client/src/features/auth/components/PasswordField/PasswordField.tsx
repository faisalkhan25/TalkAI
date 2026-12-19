"use client";

import { useState, type ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import {
  IconEyeClosedFillDuo18,
  IconEyeOpenFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import styles from "./PasswordField.module.css";

export interface PasswordFieldProps {
  name?: string;
  label?: string;
  placeholder?: string;
  autoComplete?: "current-password" | "new-password";
  labelAction?: ReactNode;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
}

export function PasswordField({
  name = "password",
  label = "Password",
  placeholder = "Your password",
  autoComplete = "current-password",
  labelAction,
  error,
  disabled = false,
  required = true,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Field
      name={name}
      disabled={disabled}
      invalid={error ? true : undefined}
      className={styles.field}
    >
      <div className={styles.labelRow}>
        <FieldLabel className={styles.label}>{label}</FieldLabel>
        {labelAction}
      </div>

      <div className={styles.inputWrap}>
        <Input
          type={isVisible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className={styles.input}
        />

        <Toggle
          pressed={isVisible}
          onPressedChange={(pressed) => setIsVisible(pressed)}
          disabled={disabled}
          aria-label="Show password"
          className={styles.visibilityToggle}
        >
          <ToggleIcon>
            {isVisible ? (
              <IconEyeClosedFillDuo18 size={16} />
            ) : (
              <IconEyeOpenFillDuo18 size={16} />
            )}
          </ToggleIcon>
        </Toggle>
      </div>

      {error ? (
        <FieldError match className={styles.error}>
          {error}
        </FieldError>
      ) : null}
    </Field>
  );
}
