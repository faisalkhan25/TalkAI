"use client";

import type { HTMLInputTypeAttribute } from "react";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import styles from "./AuthTextField.module.css";

export interface AuthTextFieldProps {
  name: string;
  label: string;
  value?: string;
  onValueChange?: (value: string) => void;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
  error?: string | null;
  disabled?: boolean;
  required?: boolean;
}

export function AuthTextField({
  name,
  label,
  value,
  onValueChange,
  type = "text",
  placeholder,
  autoComplete,
  error,
  disabled = false,
  required = true,
}: AuthTextFieldProps) {
  return (
    <Field
      name={name}
      disabled={disabled}
      invalid={error ? true : undefined}
      className={styles.field}
    >
      <FieldLabel className={styles.label}>{label}</FieldLabel>
      <Input
        type={type}
        value={value}
        onValueChange={
          onValueChange ? (nextValue) => onValueChange(nextValue) : undefined
        }
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        className={styles.input}
      />
      {error ? (
        <FieldError match className={styles.error}>
          {error}
        </FieldError>
      ) : null}
    </Field>
  );
}
