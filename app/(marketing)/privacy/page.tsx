import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | bedda.ai",
  description: "What personal data bedda.ai collects, why, and your rights.",
};

const GDPR_PORTAL =
  "https://gdpr.euverify.com/verify/5ea48384-e5f0-4636-ad7b-96dd9d0c31e7";

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 28, 2026">
      <LegalSection title="1. Controller">
        <p>
          <strong>{COMPANY.name}</strong>, {COMPANY.address}. Privacy contact:{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> (subject
          &quot;Privacy&quot;). This policy covers www.bedda.ai.
        </p>
        <p>
          If you are in the EU, the EEA or the UK, you can also contact our
          representative under Article 27 of the GDPR and the UK GDPR:
        </p>
        <ul>
          <li>
            EU: Euverify Limited, Unit 3D North Point House, North Point
            Business Park, New Mallow Road, Cork, T23 AT2P, Ireland.
            gdpr@euverify.com
          </li>
          <li>
            UK: Euverify Ltd, 3rd Floor, 86-90 Paul Street, London, EC2A 4NE,
            United Kingdom. gdpr@euverify.com
          </li>
        </ul>
        <p>
          You can use <a href={GDPR_PORTAL}>Euverify&apos;s secure portal</a>{" "}
          for any GDPR request.
        </p>
      </LegalSection>

      <LegalSection title="2. What we collect">
        <ul>
          <li>
            <strong>Account:</strong> email address and a hash of your password,
            or your sign-in provider&apos;s identifier if you use one; your plan
            and settings.
          </li>
          <li>
            <strong>Content:</strong> your messages, the replies, conversation
            titles, projects, documents and images you upload, and what you ask
            the assistant to remember.
          </li>
          <li>
            <strong>Usage records:</strong> model used, number of tokens, cost,
            response time, tools used and message counts.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, approximate location
            derived from it (city and country), browser type, server logs, and
            visits to our pages.
          </li>
          <li>
            <strong>Payments:</strong> plan, status and renewal dates. Card
            details go only to the payment provider; we never see them.
          </li>
          <li>
            <strong>Support:</strong> what you write to us.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Why, and on what legal basis">
        <ul>
          <li>
            To provide the chat, store your history and enforce plan limits:
            contract.
          </li>
          <li>
            To keep the service secure and working, prevent abuse, and measure
            visits: legitimate interest.
          </li>
          <li>
            To send service emails, such as email confirmation and password
            reset: contract.
          </li>
          <li>To meet tax and other legal duties: legal obligation.</li>
        </ul>
        <p>
          We do not sell your data, show ads, or use your conversations to train
          our own models.
        </p>
      </LegalSection>

      <LegalSection title="4. Who we share data with">
        <ul>
          <li>
            <strong>Vercel Inc.</strong> (USA): hosting, file storage, visit
            statistics, and AI Gateway, which routes requests to the models.
          </li>
          <li>
            <strong>AI model providers through Vercel AI Gateway:</strong>{" "}
            Anthropic, OpenAI, Google and hosts of open models such as DeepSeek
            and GLM. They receive your message, the conversation context, the
            attached files and your approximate location, to generate the reply.
            Some are outside the USA and the EU. They may keep requests for a
            limited time to detect abuse, under their own policies.
          </li>
          <li>
            <strong>Neon</strong> (USA): database.
          </li>
          <li>
            <strong>Redis</strong> (USA): short-lived data for running replies.
          </li>
          <li>
            <strong>Cloudflare Turnstile</strong>: protection of forms against
            bots.
          </li>
          <li>
            <strong>Resend</strong> (USA): service emails.
          </li>
          <li>
            <strong>Dodo Payments</strong> (merchant of record, once paid plans
            are on sale): checkout, billing and tax.
          </li>
          <li>
            Services you connect yourself, such as your own API keys or plugins.
          </li>
        </ul>
        <p>
          Uploaded files are stored at a long random address. Anyone who has
          that exact address can open the file, so do not share it.
        </p>
      </LegalSection>

      <LegalSection title="5. International transfers">
        <p>
          We are a US company and our main providers are in the USA. Transfers
          from the EU and the UK rely on the EU-US Data Privacy Framework where
          the recipient is certified, otherwise on the European
          Commission&apos;s Standard Contractual Clauses and the UK addendum.
        </p>
      </LegalSection>

      <LegalSection title="6. How long we keep data">
        <p>
          Your account and conversations are kept until you delete them or ask
          us to delete your account. You can delete conversations yourself. When
          you ask us to delete your account, we remove your personal data within
          30 days, except records that tax or other law requires us to keep.
        </p>
      </LegalSection>

      <LegalSection title="7. Cookies">
        <p>
          We use strictly necessary cookies for sign-in, security and your
          settings. Our visit statistics (Vercel Web Analytics) do not use
          cookies. We do not use advertising cookies.
        </p>
      </LegalSection>

      <LegalSection title="8. Your rights">
        <p>
          You can ask to access, correct, delete or export your data, to
          restrict or object to its use, and to withdraw a consent. Write to{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>; we answer
          within one month. In the EU and the UK you can also complain to your
          data protection authority.
        </p>
      </LegalSection>

      <LegalSection title="9. Children">
        <p>
          bedda.ai is for people aged 18 and over. We delete accounts we learn
          belong to a minor.
        </p>
      </LegalSection>

      <LegalSection title="10. Security and changes">
        <p>
          Data is encrypted in transit and at rest, and access is limited to
          staff who need it. We tell you on this page or by email before a
          material change to this policy applies.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
