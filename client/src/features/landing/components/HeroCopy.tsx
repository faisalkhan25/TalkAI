import Link from "next/link";
import { Fragment } from "react";
import { RECALL_RHYTHM_STEPS } from "../constants/recallStages";

export function HeroCopy() {
  return (
    <div className="flex flex-col items-start lg:col-span-5">
      <h1
        className="text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] sm:text-[40px] lg:text-[42px] xl:text-[48px]"
        style={{ color: "var(--text-primary)" }}
      >
        Remember what
        <br />
        you learn, for good.
      </h1>

      <p
        className="mt-4 max-w-[390px] text-[15px] leading-[1.55] sm:text-[16px]"
        style={{ color: "var(--text-secondary)" }}
      >
        TalkAI brings back key ideas right before they fade, turning quick notes
        into lasting memory through timed repetition.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3.5">
        <Link
          href="/signup"
          className="btn-soft inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-[14px] font-semibold tracking-[-0.01em] transition-colors"
        >
          Start remembering
        </Link>
      </div>

      {/* Timed recall rhythm strip */}
      <div
        className="mt-8 w-full max-w-[360px] border-t pt-5 transition-colors duration-200"
        style={{ borderColor: "var(--border-hairline)" }}
      >
        <div
          className="mb-2.5 text-[12px] font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          Timed recall rhythm
        </div>
        <div
          className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 text-[12px] font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          {RECALL_RHYTHM_STEPS.map((step, index) => (
            <Fragment key={step.label}>
              {index > 0 && (
                <span aria-hidden="true" style={{ color: "var(--rhythm-arrow)" }}>
                  →
                </span>
              )}
              <span
                className={`flex items-center gap-1.5 ${
                  step.isFinal ? "font-semibold text-emerald-500" : ""
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    step.isFinal ? "bg-emerald-500" : (step.dotOpacityClass ?? "")
                  }`}
                  style={
                    step.isFinal
                      ? undefined
                      : { backgroundColor: "var(--text-primary)" }
                  }
                />
                {step.label}
              </span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

