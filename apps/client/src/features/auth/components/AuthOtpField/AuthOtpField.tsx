"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSlot,
} from "@ui-sdk/react/otp-input";
import styles from "./AuthOtpField.module.css";

const OTP_SLOTS = [0, 1, 2, 3, 4, 5] as const;

export interface AuthOtpFieldProps {
  label?: string;
  value: string;
  onValueChange: (value: string) => void;
  onComplete?: (value: string) => void;
  invalid?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
}

export function AuthOtpField({
  label = "Verification code",
  value,
  onValueChange,
  onComplete,
  invalid = false,
  disabled = false,
  autoFocus = true,
}: AuthOtpFieldProps) {
  return (
    <Field
      name="otp"
      disabled={disabled}
      invalid={invalid ? true : undefined}
      className={styles.field}
    >
      <FieldLabel className={styles.label}>{label}</FieldLabel>
      <OTPInput
        maxLength={6}
        pattern="digits"
        value={value}
        onValueChange={(nextValue) => onValueChange(nextValue)}
        onValueCommit={
          onComplete ? (nextValue) => onComplete(nextValue) : undefined
        }
        autoFocus={autoFocus}
        className={styles.root}
      >
        <OTPInputGroup className={styles.group}>
          {OTP_SLOTS.map((index) => (
            <OTPInputSlot key={index} index={index} className={styles.slot} />
          ))}
        </OTPInputGroup>
      </OTPInput>
    </Field>
  );
}
