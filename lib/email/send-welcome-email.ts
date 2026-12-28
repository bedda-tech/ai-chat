import { Resend } from "resend";
import { COMPANY, MODEL_FAMILIES } from "@/lib/site";

/** Sends the post-registration welcome email via Resend. */
export async function sendWelcomeEmail(email: string): Promise<void> {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.bedda.ai";

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Bedda <onboarding@resend.dev>",
    to: email,
    subject: "Welcome to bedda.ai",
    html: `
      <div style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: #111;">
        <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 8px;">Welcome to bedda.ai</h1>
        <p style="color: #555; font-size: 15px; line-height: 1.6; margin-bottom: 24px;">
          Your account is ready. Write, code and research with ${MODEL_FAMILIES} in one chat,
          and switch models in the middle of a conversation.
        </p>
        <a href="${appUrl}" style="display: inline-block; background: #000; color: #fff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 15px; margin-bottom: 24px;">
          Start chatting
        </a>
        <p style="color: #888; font-size: 13px; line-height: 1.6; border-top: 1px solid #eee; padding-top: 20px; margin-top: 8px;">
          You are on the <strong>Free plan</strong>: 50 messages a day, up to 500 a month, with the standard models.
          <a href="${appUrl}/pricing" style="color: #000; font-weight: 600;">See all plans</a>
        </p>
        <p style="color: #999; font-size: 12px; margin-top: 16px;">
          You receive this because you created a bedda.ai account. ${COMPANY.name}, ${COMPANY.address}.
          Questions: ${COMPANY.email}
        </p>
      </div>
    `,
  });
}
