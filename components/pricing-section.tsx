"use client";

import { Check, Crown, Rocket, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CHECKOUT_CLOSED_NOTE, PAID_CHECKOUT_OPEN } from "@/lib/site";

const paidCheckoutOpen = PAID_CHECKOUT_OPEN;

const tiers = [
  {
    name: "Free",
    monthlyPrice: "$0",
    period: "",
    description: "Try the standard AI models",
    icon: null,
    features: [
      "50 messages per day, up to 500 per month",
      "Standard AI models (Claude Haiku, Gemini Flash, GPT-5 Nano and Mini, DeepSeek, GLM)",
      "Basic text and code artifacts",
      "File uploads (images, documents)",
    ],
    cta: "Get started free",
    href: "/register",
    highlighted: false,
    planKey: null,
  },
  {
    name: "Plus",
    monthlyPrice: "$12",
    period: "/month",
    description: "All models, 300 messages a day",
    icon: Zap,
    features: [
      "300 messages per day",
      "Every model in the app (Claude, GPT, Gemini, DeepSeek, GLM)",
      "Ask questions about your documents",
      "Memory across conversations",
      "File uploads (25MB)",
    ],
    cta: "Choose Plus",
    href: "/upgrade?plan=plus",
    highlighted: true,
    planKey: "plus",
  },
  {
    name: "Pro",
    monthlyPrice: "$25",
    period: "/month",
    description: "For power users and professionals",
    icon: Crown,
    features: ["1,500 messages per day", "Everything in Plus"],
    cta: "Start Pro",
    href: "/upgrade?plan=pro",
    highlighted: false,
    planKey: "pro",
  },
  {
    name: "Max",
    monthlyPrice: "$50",
    period: "/month",
    description: "Maximum capacity for heavy users",
    icon: Rocket,
    features: ["5,000 messages per day", "Everything in Pro"],
    cta: "Start Max",
    href: "/upgrade?plan=max",
    highlighted: false,
    planKey: "max",
  },
];

export function PricingSection() {
  return (
    <>
      {/* Pricing Cards */}
      <div className="mx-auto mt-10 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => {
          const displayPrice = tier.monthlyPrice;
          const isPaid = tier.planKey !== null;
          const checkoutClosed = isPaid && !paidCheckoutOpen;
          let href = tier.href;
          if (checkoutClosed) {
            href = "/register";
          }

          return (
            <Card
              className={
                tier.highlighted
                  ? "relative scale-[1.02] border-primary shadow-lg"
                  : "relative"
              }
              key={tier.name}
            >
              {tier.highlighted && (
                <div className="absolute top-0 right-0 rounded-tr-lg rounded-bl-lg bg-primary px-3 py-1 font-medium text-primary-foreground text-sm">
                  Best Value
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2">
                  {tier.icon && <tier.icon className="h-5 w-5" />}
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline space-x-1">
                  <span className="font-bold text-4xl">{displayPrice}</span>
                  {tier.period && (
                    <span className="text-muted-foreground text-sm">
                      {tier.period}
                    </span>
                  )}
                </div>
                <ul className="space-y-2.5">
                  {tier.features.map((feature) => (
                    <li className="flex items-start space-x-3" key={feature}>
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button
                  asChild
                  className="w-full"
                  variant={tier.highlighted ? "default" : "outline"}
                >
                  <Link href={href}>
                    {checkoutClosed ? "Start with Free" : tier.cta}
                  </Link>
                </Button>
                {checkoutClosed && (
                  <p className="text-center text-muted-foreground text-xs">
                    {CHECKOUT_CLOSED_NOTE}
                  </p>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}
