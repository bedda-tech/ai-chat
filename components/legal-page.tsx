import type { ReactNode } from "react";

/** Shared shell for the terms, privacy and acceptable-use pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-bold text-3xl md:text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">Last updated: {updated}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 text-muted-foreground leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-6 [&_li]:list-disc [&_strong]:text-foreground [&_ul]:space-y-2">
      <h2 className="font-semibold text-foreground text-xl">{title}</h2>
      {children}
    </section>
  );
}
