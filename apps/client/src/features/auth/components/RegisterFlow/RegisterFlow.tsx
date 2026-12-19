"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AuthShell } from "../AuthShell";
import { RegisterAccountStep } from "../RegisterAccountStep";
import { RegisterEmailStep } from "../RegisterEmailStep";
import { RegisterVerifyStep } from "../RegisterVerifyStep";
import styles from "./RegisterFlow.module.css";

type RegisterStep = "email" | "verify" | "account";

// Demo-only code to preview valid vs invalid OTP states; replace with real verification later.
const DEMO_VALID_OTP = "123456";

export function RegisterFlow() {
  const [step, setStep] = useState<RegisterStep>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const transition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.24, bounce: 0 };

  function handleOtpChange(nextValue: string) {
    setOtp(nextValue);
    if (otpError) {
      setOtpError(null);
    }
  }

  function handleVerifyContinue() {
    if (otp !== DEMO_VALID_OTP) {
      setOtpError("The OTP you entered is invalid. Please try again.");
      return;
    }

    setOtpError(null);
    setStep("account");
  }

  const shellConfig =
    step === "email"
      ? {
          title: "Create your account",
          subtitle: "We'll send a verification code to this email.",
          footerPrompt: "Already have an account?",
          footerLinkLabel: "Log in",
          footerLinkHref: "/login",
          onBack: undefined,
        }
      : step === "verify"
        ? {
            title: "Verify your email",
            subtitle: (
              <>
                We sent a code to{" "}
                <strong className={styles.emailHighlight}>{email.trim()}</strong>
              </>
            ),
            onBack: () => {
              setOtpError(null);
              setStep("email");
            },
          }
        : {
            title: "Create your account",
            subtitle: undefined,
            onBack: () => setStep("verify"),
          };

  return (
    <AuthShell {...shellConfig}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={transition}
        >
          {step === "email" ? (
            <RegisterEmailStep
              email={email}
              onEmailChange={setEmail}
              onContinue={() => {
                setOtp("");
                setOtpError(null);
                setStep("verify");
              }}
            />
          ) : step === "verify" ? (
            <RegisterVerifyStep
              otp={otp}
              error={otpError}
              onOtpChange={handleOtpChange}
              onResend={() => setOtpError(null)}
              onContinue={handleVerifyContinue}
            />
          ) : (
            <RegisterAccountStep />
          )}
        </motion.div>
      </AnimatePresence>
    </AuthShell>
  );
}
