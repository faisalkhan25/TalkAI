import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";
import surfaceStyles from "./Surface.module.css";

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Surface({
  interactive = false,
  className,
  ...props
}: SurfaceProps) {
  return (
    <div
      {...props}
      className={cn(
        surfaceStyles.surface,
        interactive && surfaceStyles.interactive,
        className,
      )}
    />
  );
}

export { surfaceStyles };
