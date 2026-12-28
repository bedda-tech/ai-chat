import { redirect } from "next/navigation";
import { auth } from "@/app/(auth)/auth";
import { UpgradeInitiator } from "@/components/upgrade-initiator";
import { PAID_CHECKOUT_OPEN } from "@/lib/site";
import { getUserTierRecord } from "@/lib/usage/tracking";

const VALID_PLANS = ["plus", "pro", "max"] as const;
const VALID_PERIODS = ["monthly", "annual"] as const;
type PlanName = (typeof VALID_PLANS)[number];
type BillingPeriod = (typeof VALID_PERIODS)[number];

export default async function UpgradePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; billing?: string }>;
}) {
  const { plan, billing } = await searchParams;

  // Validate params
  const validPlan = VALID_PLANS.includes(plan as PlanName)
    ? (plan as PlanName)
    : "plus";
  const validBilling = VALID_PERIODS.includes(billing as BillingPeriod)
    ? (billing as BillingPeriod)
    : "monthly";

  // No checkout while paid plans are closed: the pricing page says so.
  if (!PAID_CHECKOUT_OPEN) {
    redirect("/pricing");
  }

  const session = await auth();

  // If no session or guest user, redirect to register with plan context
  const isGuest = /^guest-\d+$/.test(session?.user?.email ?? "");
  if (!session?.user || isGuest || !session.user.email) {
    redirect(`/register?plan=${validPlan}`);
  }

  // Trial users already have an active subscription — send them to settings
  // so they can add a payment method via the Stripe billing portal rather
  // than accidentally creating a duplicate subscription.
  const record = await getUserTierRecord(session.user.id).catch(() => null);
  if (record?.subscriptionStatus === "trialing") {
    redirect("/settings");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <UpgradeInitiator billingPeriod={validBilling} plan={validPlan} />
    </div>
  );
}
