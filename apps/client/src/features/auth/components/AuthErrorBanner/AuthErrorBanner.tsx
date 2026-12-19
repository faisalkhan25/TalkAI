import { IconTriangleWarningFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import styles from "./AuthErrorBanner.module.css";

export interface AuthErrorBannerProps {
  message: string | null;
}

export function AuthErrorBanner({ message }: AuthErrorBannerProps) {
  if (!message) {
    return null;
  }

  return (
    <div className={styles.banner} role="alert" aria-live="polite">
      <span className={styles.icon} aria-hidden="true">
        <IconTriangleWarningFillDuo18 size={16} />
      </span>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
