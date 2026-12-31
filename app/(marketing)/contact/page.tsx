import type { Metadata } from "next";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | bedda.ai",
  description: "How to contact BeddaTech, LLC, the company behind bedda.ai.",
};

export default function ContactPage() {
  return (
    <div className="container py-28 md:py-32">
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="font-bold text-3xl md:text-4xl">Contact</h1>
        <section className="space-y-3 text-muted-foreground leading-relaxed">
          <p>
            bedda.ai is operated by <strong>{COMPANY.name}</strong>, an Arizona
            limited liability company.
          </p>
          <p>Address: {COMPANY.address}</p>
          <p>
            Email:{" "}
            <a
              className="underline underline-offset-4"
              href={`mailto:${COMPANY.email}`}
            >
              {COMPANY.email}
            </a>
          </p>
          <p>
            Write to the same address for help with your account, billing and
            refunds, privacy requests, or to report misuse. We reply within five
            business days.
          </p>
        </section>
      </div>
    </div>
  );
}
