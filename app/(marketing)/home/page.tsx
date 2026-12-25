import {
  ArrowRight,
  Brain,
  Clock,
  Database,
  FileUp,
  GitCompare,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GUEST_MODE_ENABLED } from "@/lib/flags";

export const metadata: Metadata = {
  title: "bedda.ai — One assistant, the major AI models",
  description:
    "Write, code and research with Claude, GPT, Gemini, Grok, Mistral and DeepSeek in one chat. Switch models in the middle of a conversation.",
  openGraph: {
    title: "bedda.ai — One assistant, the major AI models",
    description:
      "Write, code and research with Claude, GPT, Gemini, Grok, Mistral and DeepSeek in one chat.",
    url: "https://bedda.ai",
    images: [
      {
        url: "https://bedda.ai/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "bedda.ai — One assistant, the major AI models",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "bedda.ai — One assistant, the major AI models",
    images: ["https://bedda.ai/images/og-image.png"],
  },
  alternates: {
    canonical: "https://bedda.ai",
  },
};

const models = [
  { name: "Claude", provider: "Anthropic", tag: "Best for writing" },
  { name: "GPT-5", provider: "OpenAI", tag: "Best for coding" },
  { name: "Gemini", provider: "Google", tag: "Best for research" },
  { name: "Grok", provider: "xAI", tag: "Best for current events" },
  { name: "Mistral", provider: "Mistral AI", tag: "Fast & efficient" },
  { name: "DeepSeek", provider: "DeepSeek", tag: "Deep reasoning" },
  { name: "Llama", provider: "Meta", tag: "Open source" },
];

const features = [
  {
    icon: GitCompare,
    title: "Model switching and comparison",
    description:
      "Switch models in the middle of a conversation, or compare responses side by side.",
  },
  {
    icon: Search,
    title: "Web search with sources",
    description: "Search the web and get answers with the sources cited.",
  },
  {
    icon: Database,
    title: "Ask about your documents",
    description: "Upload documents and ask questions about them.",
  },
  {
    icon: Brain,
    title: "Memory across conversations",
    description: "bedda.ai can remember what you tell it between chats.",
  },
  {
    icon: FileUp,
    title: "File uploads",
    description: "Attach images and documents to a conversation.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="container py-20 text-center md:py-32">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-6 font-bold text-4xl tracking-tight sm:text-5xl md:text-7xl">
            One assistant,
            <br />
            the major AI models.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Write, code and research with Claude, GPT, Gemini, Grok, Mistral and
            DeepSeek in one chat. Switch models in the middle of a conversation.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild className="h-12 px-8 text-base" size="lg">
              <Link href="/register">
                Get started free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              className="h-12 px-8 text-base"
              size="lg"
              variant="outline"
            >
              <Link href="/pricing">See plans</Link>
            </Button>
          </div>
          {GUEST_MODE_ENABLED && (
            <p className="mt-4 text-muted-foreground text-sm">
              <Link
                className="underline underline-offset-4 transition-colors hover:text-foreground"
                href="/try"
              >
                Or try 3 models without an account →
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y bg-muted/30">
        <div className="container py-12">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <h2 className="font-bold text-2xl">How it works</h2>
            <p className="text-muted-foreground leading-relaxed">
              bedda.ai is a productivity assistant made by BeddaTech, LLC
              (Arizona, USA). It calls the models through Vercel AI Gateway, a
              paid commercial API service, under the providers&apos; terms. We
              do not resell API keys or credits. Every account has a confirmed
              email and a daily message cap.
            </p>
            <h2 className="pt-4 font-bold text-2xl">What it is not</h2>
            <p className="text-muted-foreground leading-relaxed">
              No companion or role-play characters, no adult content, no image,
              voice or video generation, no face swap.{" "}
              <Link
                className="underline underline-offset-4 transition-colors hover:text-foreground"
                href="/acceptable-use"
              >
                Acceptable use
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Model showcase */}
      <section className="container py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-bold text-3xl">
            The major AI models, in one place
          </h2>
          <p className="text-lg text-muted-foreground">
            Switch models anytime and compare responses.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
          {models.map((model) => (
            <div
              className="rounded-lg border bg-card p-4 text-center transition-colors hover:border-primary/50"
              key={model.name}
            >
              <div className="mb-1 font-bold text-xl">{model.name}</div>
              <div className="mb-2 text-muted-foreground text-xs">
                {model.provider}
              </div>
              <div className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs">
                {model.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-bold text-3xl">What you get</h2>
          <p className="text-lg text-muted-foreground">
            Only what works today.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div className="rounded-lg border bg-card p-6" key={feature.title}>
              <feature.icon className="mb-4 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-semibold text-lg">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust signals */}
      <section className="border-t">
        <div className="container py-12">
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
            <div className="flex flex-col items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <div className="font-medium">7-day money-back guarantee</div>
              <div className="text-muted-foreground text-sm">
                See our{" "}
                <Link className="underline underline-offset-4" href="/refund">
                  refund policy
                </Link>
                .
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="h-6 w-6 text-primary" />
              <div className="font-medium">Cancel anytime</div>
              <div className="text-muted-foreground text-sm">
                No lock-in. Cancel from your account settings.
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              <div className="font-medium">Daily message caps</div>
              <div className="text-muted-foreground text-sm">
                Free: 50 a day. Plus 300, Pro 1,500, Max 5,000.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace */}
      <section className="border-t">
        <div className="container py-12 text-center">
          <p className="text-muted-foreground">
            Coming soon: bedda.ai Workspace, a shared space for teams and AI
            agents.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h2 className="mb-4 font-bold text-3xl">Ready to try it?</h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Start free: 50 messages a day. Paid plans open soon.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              className="h-12 px-8 text-base"
              size="lg"
              variant="secondary"
            >
              <Link href="/register">
                Get started free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              className="h-12 border-primary-foreground/30 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10"
              size="lg"
              variant="outline"
            >
              <Link href="/pricing">See plans</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
