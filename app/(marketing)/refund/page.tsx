import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | bedda.ai",
  description: "Refund policy for bedda.ai paid plans.",
};

export default function RefundPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-bold text-3xl md:text-4xl">Refund Policy</h1>
          <p className="mt-2 text-muted-foreground">
            Effective date: December 1, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">7-day money-back guarantee</h2>
          <p className="text-muted-foreground leading-relaxed">
            We offer a 7-day money-back guarantee on all paid bedda.ai plans. If
            you are not satisfied, request a refund within 7 days of your
            payment and we will refund that payment in full.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">How to request a refund</h2>
          <p className="text-muted-foreground leading-relaxed">
            Email{" "}
            <a className="underline" href="mailto:matt@bedda.tech">
              matt@bedda.tech
            </a>{" "}
            from the address on your account. Approved refunds are returned to
            the original payment method.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">Cancellation</h2>
          <p className="text-muted-foreground leading-relaxed">
            You can cancel your subscription at any time. Cancelling stops
            future renewals; you keep access until the end of the period you
            have paid for.
          </p>
        </section>
      </div>
    </div>
  );
}
