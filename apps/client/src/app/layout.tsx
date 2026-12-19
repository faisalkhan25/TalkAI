import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "allo-font";
import { StoreProvider, ThemeProviderToHtml } from "@/providers";
import "@/styles/globals.css";
import { THEME_STORAGE_KEY } from "@/shared/constants/theme";

export const metadata: Metadata = {
  title: "TalkAI: Remember what you learn, for good.",
  description:
    "TalkAI brings back key ideas right before they fade, turning quick notes into lasting memory through timed repetition.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

const themeInitScript = `
try{
  var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
  if(saved === "dark") {
    document.documentElement.classList.add("dark");
  }
}
catch(e){}
`

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <Suspense fallback={null}>
          <StoreProvider>
            <ThemeProviderToHtml>
              {children}
            </ThemeProviderToHtml>
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
