import type { Metadata } from "next";
import { Suspense } from "react";
import { StoreProvider } from "@/providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "TalkAI: Remember what you learn, for good.",
  description:
    "TalkAI brings back key ideas right before they fade, turning quick notes into lasting memory through timed repetition.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Suspense fallback={null}>
          <StoreProvider>{children}</StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
