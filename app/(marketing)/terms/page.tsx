import type { Metadata } from "next";
import Link from "next/link";
import { AcceptableUseText } from "@/components/acceptable-use-text";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { COMPANY, PAID_CHECKOUT_OPEN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service | bedda.ai",
  description: "Terms of service for bedda.ai, operated by BeddaTech, LLC.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 28, 2026">
      <LegalSection title="1. Who we are">
        <p>
          bedda.ai is operated by <strong>{COMPANY.name}</strong>, an Arizona
          limited liability company, {COMPANY.address} (&quot;we&quot;,
          &quot;us&quot;). Contact:{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. By using
          bedda.ai you agree to these terms.
        </p>
      </LegalSection>

      <LegalSection title="2. Who can use bedda.ai">
        <p>
          You must be 18 or older. If you use bedda.ai for an organization, you
          confirm that you may bind it to these terms. One person per account.
          Keep your sign-in safe; you are responsible for activity in your
          account.
        </p>
        <p>
          You may not use bedda.ai from mainland China, Cuba, Iran, North Korea,
          Syria, or the Crimea, Donetsk or Luhansk regions of Ukraine, or if you
          appear on a US sanctions list. We may limit or close access where US
          export-control or sanctions law requires it.
        </p>
      </LegalSection>

      <LegalSection title="3. What bedda.ai is">
        <p>
          An AI assistant for writing, code and research. You send messages,
          documents and images; language models from third-party providers
          generate the replies, text and code (&quot;Outputs&quot;). bedda.ai
          does not generate images, voice or video.
        </p>
        <p>
          <strong>
            Outputs are produced by AI and can be wrong, incomplete or out of
            date.
          </strong>{" "}
          They are not legal, medical, financial or other professional advice.
          Check anything important before you rely on it.
        </p>
      </LegalSection>

      <LegalSection title="4. Your content">
        <p>
          You keep the rights you have in what you send. As between you and us,
          and as far as the law allows, you own the Outputs created for you. You
          give us a license to store, process and transmit your content only to
          run, secure and support the service. Other users may receive similar
          Outputs.
        </p>
        <p>
          A conversation you set to public can be read by anyone who has its
          link, until you set it back to private.
        </p>
      </LegalSection>

      <LegalSection title="5. Acceptable use">
        <AcceptableUseText />
      </LegalSection>

      <LegalSection title="6. Plans, payment and limits">
        <p>
          The free and paid plans, their prices in US dollars and their message
          limits are on the <Link href="/pricing">pricing page</Link>.
          {!PAID_CHECKOUT_OPEN && (
            <>
              {" "}
              <strong>Paid plans are not on sale yet.</strong> When they are,
              this section applies.
            </>
          )}
        </p>
        <p>
          Paid plans are sold on our website through Dodo Payments as merchant
          of record: Dodo Payments sells the plan to you as our authorized
          reseller, appears on your card statement, collects any sales tax or
          VAT, and handles payment questions and refunds with us. Its{" "}
          <a href="https://dodopayments.com/legal/buyer-terms">Buyer Terms</a>{" "}
          apply to the purchase.
        </p>
        <p>
          Paid plans renew automatically each month until you cancel. You can
          cancel at any time from your account settings or by writing to us;
          cancelling stops the next renewal and you keep the plan until the end
          of the paid period. We tell you about a price change at least 30 days
          before your next renewal. Refunds, including the 7-day money-back
          guarantee, are described in our{" "}
          <Link href="/refund">refund policy</Link>.
        </p>
      </LegalSection>

      <LegalSection title="7. Changes and availability">
        <p>
          We add and remove models and features, and may limit use to keep the
          service fair and running. The service can be unavailable at times. We
          tell you about material changes to these terms at least 30 days before
          they apply, on this page or by email.
        </p>
      </LegalSection>

      <LegalSection title="8. Ending">
        <p>
          You can stop using bedda.ai at any time, and you can ask us to delete
          your account by writing to{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. We may
          suspend or close an account that breaks these terms or the law, with
          notice where the law requires it.
        </p>
      </LegalSection>

      <LegalSection title="9. Warranty and liability">
        <p>
          bedda.ai is provided &quot;as is&quot;. As far as the law allows, we
          exclude implied warranties and are not liable for indirect or
          consequential loss, and our total liability is capped at the greater
          of what you paid us in the 12 months before the claim and USD 50.
          Nothing in these terms limits liability that cannot be limited by law,
          including the statutory rights of consumers in the EU and the UK.
        </p>
      </LegalSection>

      <LegalSection title="10. Law and disputes">
        <p>
          Arizona law applies, and the courts of Maricopa County, Arizona have
          jurisdiction. If you are a consumer in the EU or the UK, you also keep
          the protection of the mandatory laws of your country and may bring
          claims in your local courts.
        </p>
      </LegalSection>

      <LegalSection title="11. Contact">
        <p>
          {COMPANY.name}, {COMPANY.address}.{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
