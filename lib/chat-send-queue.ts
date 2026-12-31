export type SubmitDecision = "send" | "queue" | "ignore";

/**
 * Decides what to do when the user presses Enter. While an answer is still
 * streaming (or being resumed after reopening a chat) the text must never be
 * lost: it is queued and sent when the status returns to ready.
 */
export function decideSubmit(status: string, text: string): SubmitDecision {
  if (text.trim().length === 0) {
    return "ignore";
  }
  return status === "streaming" || status === "submitted" ? "queue" : "send";
}
