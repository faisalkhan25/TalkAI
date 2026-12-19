import type { Metadata } from "next";
import { RegisterFlow } from "@/features/auth";

export const metadata: Metadata = {
  title: "Create account | TalkAI",
  description: "Create your TalkAI account to start reviewing your decks.",
};

export default function RegisterPage() {
  return <RegisterFlow />;
}
