import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/site";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link className="mr-4 flex items-center space-x-2 sm:mr-6" href="/">
              <Image
                alt="Bedda Logo"
                className="h-6 w-6"
                height={24}
                priority
                src="/images/bedda-coral-icon-background-transparent.png"
                unoptimized
                width={24}
              />
              <span className="hidden font-bold sm:inline-block">bedda.ai</span>
            </Link>
            <nav className="flex items-center gap-6 font-medium text-sm">
              <Link
                className="hidden text-foreground/60 transition-colors hover:text-foreground/80 sm:inline"
                href="/home"
              >
                Home
              </Link>
              <Link
                className="text-foreground/60 transition-colors hover:text-foreground/80"
                href="/pricing"
              >
                Pricing
              </Link>
              <Link
                className="hidden text-foreground/60 transition-colors hover:text-foreground/80 sm:inline"
                href="/contact"
              >
                Contact
              </Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center space-x-2">
              <Button asChild size="sm" variant="ghost">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:min-h-24 md:flex-row md:py-4">
          <p className="text-center text-muted-foreground text-sm leading-loose md:text-left">
            &copy; {new Date().getFullYear()} bedda.ai, a product of{" "}
            {COMPANY.name}
            <br />
            {COMPANY.address}
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-4 text-muted-foreground text-sm">
            <Link
              className="transition-colors hover:text-foreground/80"
              href="/privacy"
            >
              Privacy
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80"
              href="/terms"
            >
              Terms
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80"
              href="/refund"
            >
              Refunds
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80"
              href="/acceptable-use"
            >
              Acceptable use
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80"
              href="/contact"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
