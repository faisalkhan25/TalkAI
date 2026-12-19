import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/features/auth";

export const metadata: Metadata = {
  title: "Log in | TalkAI",
  description: "Log in to your TalkAI account to review your decks.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Log in to TalkAI"
      footerPrompt="New to TalkAI?"
      footerLinkLabel="Create an account"
      footerLinkHref="/register"
    >
      <LoginForm />
    </AuthShell>
  );
}
