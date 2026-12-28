import Link from "next/link";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/site";

export default function SubscriptionCanceledPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6 text-center">
        <h1 className="font-bold text-3xl">Checkout closed</h1>
        <p className="text-muted-foreground">
          No charge was made. You are still on your current plan.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to chat</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/pricing">See plans</Link>
          </Button>
        </div>
        <p className="text-muted-foreground text-xs">
          Questions? Email{" "}
          <a className="underline" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
