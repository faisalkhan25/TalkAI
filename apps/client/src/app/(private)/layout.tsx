import type { ReactNode } from "react";
import { AppShell } from "@/features/dashboard";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
