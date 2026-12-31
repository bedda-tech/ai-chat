import type { Metadata } from "next";
import Link from "next/link";
import { CHAT_ORIGIN, chatUrl } from "@/lib/chat-url";
import { COMPANY } from "@/lib/site";
import "./site.css";

export const metadata: Metadata = { other: { "color-scheme": "dark" } };

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark site">
      <header className="site-top">
        <Link className="site-name" href="/">
          bedda.ai
        </Link>
        <a className="site-button small" href={chatUrl("top")}>
          Open chat
        </a>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-foot">
        <div>
          &copy; {new Date().getFullYear()} {COMPANY.name}
          <br />
          {COMPANY.address}
        </div>
        <nav>
          <Link href="/pricing">Pricing</Link>
          <a href={`${CHAT_ORIGIN}/privacy`}>Privacy</a>
          <a href={`${CHAT_ORIGIN}/terms`}>Terms</a>
          <Link href="/refund">Refunds</Link>
          <Link href="/acceptable-use">Acceptable use</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </footer>
    </div>
  );
}
