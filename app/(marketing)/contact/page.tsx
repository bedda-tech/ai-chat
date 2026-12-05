import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | bedda.ai",
  description: "How to contact BeddaTech, LLC, the company behind bedda.ai.",
};

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="font-bold text-3xl md:text-4xl">Contact</h1>
        <section className="space-y-3 text-muted-foreground leading-relaxed">
          <p>
            bedda.ai is operated by <strong>BeddaTech, LLC</strong>, Arizona,
            USA.
          </p>
          <p>
            Email:{" "}
            <a
              className="underline underline-offset-4"
              href="mailto:matt@bedda.tech"
            >
              matt@bedda.tech
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
