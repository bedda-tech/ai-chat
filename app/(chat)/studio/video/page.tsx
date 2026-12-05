import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideoStudio } from "@/components/video-studio";
import { STUDIO_ENABLED } from "@/lib/flags";

export const metadata: Metadata = {
  title: "Video Studio — bedda.ai",
  description: "Generate videos with Kling AI powered by fal.ai.",
};

export default function VideoStudioPage() {
  if (!STUDIO_ENABLED) {
    notFound();
  }
  return <VideoStudio />;
}
