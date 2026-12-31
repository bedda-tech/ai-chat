import type { Metadata } from "next";
import { StarCanvas } from "@/components/marketing/star-canvas";
import { chatUrl } from "@/lib/chat-url";

const TITLE = "bedda.ai: start with a question";
const DESCRIPTION =
  "bedda chat answers, reads your files, and makes the document or the picture you needed. Free, in your browser.";
const IMAGE = "https://www.bedda.ai/images/og-image.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.bedda.ai",
    siteName: "bedda.ai",
    images: [{ url: IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  alternates: { canonical: "https://www.bedda.ai" },
};

// Add { shape: "search", title: "It looks things up.", text: "Ask about something that happened this morning. It searches the web
// before it answers." } as the first one when web search works for a new visitor (task #24507).
const sections = [
  {
    shape: "page",
    title: "It writes the document.",
    text: "Describe the letter, the plan or the report. Ask for changes, and every version is kept.",
  },
  {
    shape: "picture",
    title: "It draws the picture.",
    text: "Say what you have in mind. The picture appears in your chat.",
  },
  {
    shape: "devices",
    title: "It goes where you go.",
    text: "One account for your phone and your computer, with your chats, projects and files in it. Apps for iPhone and Android are on the way.",
  },
];

function Go({ from }: { from: string }) {
  return (
    <div className="stage-go">
      <a className="site-button" href={chatUrl(from)}>
        Open bedda chat
      </a>
      <span>Free. No card needed.</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <StarCanvas />
      <section className="stage" data-stage>
        <div>
          <h1>Start with a question.</h1>
          <p>
            bedda chat answers, reads your files, and makes the document or the
            picture you needed.
          </p>
          <Go from="hero" />
        </div>
      </section>
      {sections.map((s) => (
        <section
          className="stage"
          data-shape={s.shape}
          data-stage
          key={s.shape}
        >
          <div>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        </section>
      ))}
      <section className="stage" data-shape="word" data-stage>
        <div>
          <h2>What do you need today?</h2>
          <p>Ask it now. It works in the browser you already have open.</p>
          <Go from="end" />
        </div>
      </section>
    </>
  );
}
