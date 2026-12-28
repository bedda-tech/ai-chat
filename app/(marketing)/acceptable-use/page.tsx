import type { Metadata } from "next";
import Link from "next/link";
import { AcceptableUseText } from "@/components/acceptable-use-text";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Acceptable Use | bedda.ai",
  description: "What you may and may not do with bedda.ai.",
};

export default function AcceptableUsePage() {
  return (
    <LegalPage title="Acceptable Use" updated="December 28, 2026">
      <p className="text-muted-foreground">
        This is section 5 of our{" "}
        <Link className="underline underline-offset-4" href="/terms">
          Terms of Service
        </Link>
        .
      </p>
      <LegalSection title="5. Acceptable use">
        <AcceptableUseText />
      </LegalSection>
    </LegalPage>
  );
}
