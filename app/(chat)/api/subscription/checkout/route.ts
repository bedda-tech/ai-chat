import { NextResponse } from "next/server";
import { auth } from "@/app/(auth)/auth";
import { getUser } from "@/lib/db/queries";
import { CHECKOUT_CLOSED_NOTE, PAID_CHECKOUT_OPEN } from "@/lib/site";
import { createCheckoutSession } from "@/lib/stripe";
import {
  checkoutDenialResponse,
  consumeCheckoutAttempt,
  getClientIp,
  verifyTurnstile,
} from "@/lib/stripe/checkout-guard";
import {
  type BillingPeriod,
  mapPlanToStripePrice,
  type PlanName,
} from "@/lib/stripe/config";
import { getUserTier } from "@/lib/usage/tracking";

const VALID_PLANS: PlanName[] = ["plus", "pro", "max"];
const VALID_PERIODS: BillingPeriod[] = ["monthly", "annual"];

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!PAID_CHECKOUT_OPEN) {
      return NextResponse.json(
        { error: `Paid plans: ${CHECKOUT_CLOSED_NOTE}` },
        { status: 503 }
      );
    }

    const denial = checkoutDenialResponse(session.user);
    if (denial) {
      return NextResponse.json(denial, { status: 403 });
    }

    const body = await req.json();
    const { plan, billingPeriod, turnstileToken } = body as {
      plan?: string;
      billingPeriod?: string;
      turnstileToken?: string;
    };

    if (!plan || !VALID_PLANS.includes(plan as PlanName)) {
      return NextResponse.json(
        { error: "Invalid plan. Must be one of: plus, pro, max" },
        { status: 400 }
      );
    }

    const period: BillingPeriod =
      billingPeriod && VALID_PERIODS.includes(billingPeriod as BillingPeriod)
        ? (billingPeriod as BillingPeriod)
        : "monthly";

    const priceId = mapPlanToStripePrice(plan as PlanName, period);

    if (!priceId) {
      return NextResponse.json(
        {
          error: `Price ID not configured for plan: ${plan}. Set STRIPE_${plan.toUpperCase()}_PRICE_ID.`,
        },
        { status: 500 }
      );
    }

    const ip = getClientIp(req);

    if (!(await verifyTurnstile(turnstileToken, ip))) {
      return NextResponse.json(
        {
          error: "Bot verification failed. Please try again.",
          code: "bot_check_failed",
        },
        { status: 403 }
      );
    }

    const [userAllowed, ipAllowed] = await Promise.all([
      consumeCheckoutAttempt(`user:${session.user.id}`),
      consumeCheckoutAttempt(`ip:${ip}`),
    ]);
    if (!userAllowed || !ipAllowed) {
      return NextResponse.json(
        {
          error: "Too many checkout attempts. Please try again later.",
          code: "rate_limited",
        },
        { status: 429 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Offer a free trial for free-tier users upgrading to Plus monthly for the first time.
    // Referred users get 14 days; everyone else gets 7 days.
    const [currentTier, users] = await Promise.all([
      getUserTier(session.user.id),
      getUser(session.user.email),
    ]);
    let trialDays: number | undefined;
    if (plan === "plus" && period === "monthly" && currentTier === "free") {
      const wasReferred = !!users[0]?.referredBy;
      trialDays = wasReferred ? 14 : 7;
    }

    const checkoutSession = await createCheckoutSession({
      userId: session.user.id,
      userEmail: session.user.email,
      priceId,
      successUrl: `${baseUrl}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/subscription/canceled`,
      trialDays,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
