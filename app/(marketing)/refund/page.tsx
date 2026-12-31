import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | bedda.ai",
  description: "Refund policy for bedda.ai subscriptions.",
};

export default function RefundPage() {
  return (
    <div className="container py-28 md:py-32">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-bold text-3xl md:text-4xl">Refund Policy</h1>
          <p className="mt-2 text-muted-foreground">
            Effective date: December 28, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">Subscriptions</h2>
          <p className="text-muted-foreground leading-relaxed">
            bedda.ai is a digital service: access starts right after payment,
            and nothing is shipped. Subscriptions are billed monthly in advance.
            You can cancel at any time from your account settings. Cancelling
            stops the next charge, and you keep access until the end of the
            period you have paid for. We do not give partial-month refunds when
            you cancel mid-period.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">7-day money-back guarantee</h2>
          <p className="text-muted-foreground leading-relaxed">
            New subscriptions come with a 7-day money-back guarantee. If you are
            not satisfied, ask for a refund within 7 days of your first payment
            and we will refund that payment in full.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">Charges made in error</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you were charged in error (for example, a duplicate charge),
            contact us and we will refund the incorrect amount in full.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">Your legal rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            Where the law gives you a refund right, we honour it. For consumers
            in the European Union and European Economic Area, this includes the
            14-day right of withdrawal for online purchases, unless you asked us
            to start the service before that period ends.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-xl">How to request a refund</h2>
          <p className="text-muted-foreground leading-relaxed">
            Email{" "}
            <a className="underline" href="mailto:info@bedda.tech">
              info@bedda.tech
            </a>{" "}
            from the address on your account, with the date of the charge and
            the reason for the request. We reply within five business days.
            Approved refunds are returned to the original payment method; your
            bank may take several business days to show them.
          </p>
        </section>
      </div>
    </div>
  );
}
