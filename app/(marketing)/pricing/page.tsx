import type { Metadata } from "next";
import Link from "next/link";
import { PricingSection } from "@/components/pricing-section";
import { GUEST_MODE_ENABLED } from "@/lib/flags";

export const metadata: Metadata = {
  title: "Pricing — bedda.ai",
  description:
    "Free: 50 messages a day. Plus $12, Pro $25 and Max $50 a month with daily message caps of 300, 1,500 and 5,000.",
  alternates: {
    canonical: "https://bedda.ai/pricing",
  },
};

export default function PricingPage() {
  return (
    <div className="container py-12 md:py-24">
      {/* Hero */}
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h1 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
          One assistant,
          <br />
          the major AI models.
        </h1>
        <p className="max-w-[85%] text-muted-foreground leading-normal sm:text-lg sm:leading-7">
          Claude, GPT, Gemini, DeepSeek and GLM in one chat. Every plan has a
          daily message cap. Prices are in US dollars, billed monthly; tax is
          added at checkout where it applies.
        </p>
      </div>

      {/* Pricing toggle + cards */}
      <PricingSection />

      {GUEST_MODE_ENABLED && (
        <p className="mt-6 text-center text-muted-foreground text-sm">
          Not ready to commit?{" "}
          <Link
            className="underline underline-offset-4 transition-colors hover:text-foreground"
            href="/api/auth/guest?redirectUrl=/"
          >
            Try bedda without an account →
          </Link>
        </p>
      )}

      {/* FAQ */}
      <div className="mx-auto mt-20 max-w-3xl">
        <h2 className="mb-8 text-center font-bold text-2xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 font-semibold text-lg">
              Where do the models come from?
            </h3>
            <p className="text-muted-foreground">
              We route through the Vercel AI Gateway, a paid commercial API
              service, under the providers&apos; terms. We do not sell API keys,
              API access or credits.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-lg">
              Can I switch between models mid-conversation?
            </h3>
            <p className="text-muted-foreground">
              Yes! You can switch models at any time during a conversation. For
              example, draft with Claude and check the result with Gemini in the
              same chat.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-lg">
              What happens when I hit my daily limit?
            </h3>
            <p className="text-muted-foreground">
              Your daily limit resets every day. Free allows 50 messages a day
              and 500 a month, Plus 300 messages a day, Pro 1,500 and Max 5,000.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-lg">
              Can I cancel anytime?
            </h3>
            <p className="text-muted-foreground">
              Yes, you can cancel anytime from your account settings. Your
              subscription will remain active until the end of your billing
              period, and you won&apos;t be charged again.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-lg">
              Do you offer refunds?
            </h3>
            <p className="text-muted-foreground">
              Yes. Paid plans have a 7-day money-back guarantee. See our{" "}
              <Link className="underline underline-offset-4" href="/refund">
                refund policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
