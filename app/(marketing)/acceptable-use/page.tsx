import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acceptable Use | bedda.ai",
  description: "What you may and may not do with bedda.ai.",
};

export default function AcceptableUsePage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-bold text-3xl md:text-4xl">Acceptable Use</h1>
          <p className="mt-2 text-muted-foreground">
            This is section 3 of our{" "}
            <Link className="underline underline-offset-4" href="/terms">
              Terms of Use
            </Link>
            .
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">3. Acceptable Use</h2>
          <p className="text-muted-foreground leading-relaxed">
            You agree not to use the service to:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>Violate any applicable laws or regulations</li>
            <li>
              Generate content that is harmful, abusive, threatening, or
              harassing
            </li>
            <li>
              Generate child sexual abuse material or non-consensual intimate
              imagery
            </li>
            <li>Impersonate others or misrepresent your identity</li>
            <li>
              Attempt to gain unauthorized access to the service or its systems
            </li>
            <li>Interfere with or disrupt the service for other users</li>
            <li>
              Use automated means to access the service beyond provided APIs
            </li>
            <li>Circumvent usage limits or subscription restrictions</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
