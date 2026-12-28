/** Facts shown on public pages and in the app. Change them here, not in the pages. */

export const COMPANY = {
  name: "BeddaTech, LLC",
  address: "7729 E Highland Ave, Scottsdale, AZ 85251, USA",
  email: "info@bedda.tech",
} as const;

/**
 * Paid checkout is closed until a payment provider is live. While closed, nothing in the app or on
 * the site may lead to a checkout. Reopen: NEXT_PUBLIC_PAID_CHECKOUT_OPEN=true.
 */
export const PAID_CHECKOUT_OPEN =
  process.env.NEXT_PUBLIC_PAID_CHECKOUT_OPEN === "true";

export const CHECKOUT_CLOSED_NOTE =
  "Not on sale yet. Checkout opens when our payment provider has finished its review. You can use the free plan today.";

/** Model families in lib/ai/models-data.json. Keep in step with that file. */
export const MODEL_FAMILIES = "Claude, GPT, Gemini, DeepSeek and GLM";
