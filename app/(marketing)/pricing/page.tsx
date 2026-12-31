import type { Metadata } from "next";
import Link from "next/link";
import { chatUrl } from "@/lib/chat-url";

export const metadata: Metadata = {
  title: "Pricing | bedda.ai",
  description:
    "bedda chat is free today. Plus, Pro and Max plans at $12, $25 and $50 a month are not on sale yet.",
  alternates: { canonical: "https://www.bedda.ai/pricing" },
};

const plans = [
  {
    name: "Plus",
    price: "$12",
    text: "More use every month, and you choose the model.",
  },
  { name: "Pro", price: "$25", text: "About twice as much use as Plus." },
  { name: "Max", price: "$50", text: "About four times as much use as Plus." },
];

export default function PricingPage() {
  return (
    <div className="container py-28 md:py-36">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-extrabold text-5xl tracking-tight md:text-6xl">
          Free today.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground leading-relaxed">
          Chat, files, documents and pictures, up to a monthly limit. No card
          needed.
        </p>
        <a className="site-button mt-8" href={chatUrl("pricing")}>
          Open bedda chat
        </a>

        <h2 className="mt-20 font-bold text-2xl">Paid plans, coming later</h2>
        <p className="mt-2 text-muted-foreground">
          Not on sale yet. Prices are in US dollars per month; tax is added at
          checkout where it applies.
        </p>
        <dl className="mt-6 divide-y divide-border border-border border-y">
          {plans.map((p) => (
            <div
              className="grid grid-cols-[4rem_4rem_1fr] items-baseline gap-4 py-5"
              key={p.name}
            >
              <dt className="font-bold text-lg">{p.name}</dt>
              <dd className="font-bold text-lg">{p.price}</dd>
              <dd className="text-muted-foreground">{p.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-muted-foreground">
          When they open: cancel any time, and a 7-day money-back guarantee. See
          the{" "}
          <Link className="underline underline-offset-4" href="/refund">
            refund policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
