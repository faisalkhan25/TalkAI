"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Flow } from "@/shared/components/ui/Flow";
import { AuthErrorBanner } from "../AuthErrorBanner";
import { AuthOtpField } from "../AuthOtpField";
import { AuthPrimaryButton } from "../AuthPrimaryButton";
import styles from "./RegisterVerifyStep.module.css";

const OTP_DURATION_SECONDS = 120;

function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export interface RegisterVerifyStepProps {
  otp: string;
  error?: string | null;
  onOtpChange: (value: string) => void;
  onResend?: () => void;
  onContinue: () => void;
}

export function RegisterVerifyStep({
  otp,
  error = null,
  onOtpChange,
  onResend,
  onContinue,
}: RegisterVerifyStepProps) {
  const [secondsLeft, setSecondsLeft] = useState(OTP_DURATION_SECONDS);
  const isComplete = otp.length === 6;

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [secondsLeft]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isComplete) {
      return;
    }
    onContinue();
  }

  function handleResend() {
    if (secondsLeft > 0) {
      return;
    }
    onOtpChange("");
    onResend?.();
    setSecondsLeft(OTP_DURATION_SECONDS);
  }

  return (
    <div>
      <AuthErrorBanner message={error} />

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <AuthOtpField
          label="OTP code"
          value={otp}
          onValueChange={onOtpChange}
          invalid={Boolean(error)}
        />

        <div className={styles.metaRow}>
          <span className={styles.timerText}>
            {secondsLeft > 0 ? (
              <>
                <span>OTP expires in</span>
                <Flow
                  value={secondsLeft}
                  format={formatCountdown}
                  className={styles.timerValue}
                />
              </>
            ) : (
              <span>Code expired</span>
            )}
          </span>

          <button
            type="button"
            onClick={handleResend}
            disabled={secondsLeft > 0}
            className={styles.resendButton}
          >
            Resend OTP
          </button>
        </div>

        <AuthPrimaryButton type="submit" disabled={!isComplete}>
          Continue
        </AuthPrimaryButton>
      </form>
    </div>
  );
}
