// Feature flags read from the environment. Safe in both server and client code.

/** Image and video studio (/studio, /studio/video). Off unless explicitly enabled. */
export const STUDIO_ENABLED = process.env.NEXT_PUBLIC_STUDIO_ENABLED === "true";

/** Guest (no-account) sessions. On unless explicitly set to "false". */
export const GUEST_MODE_ENABLED = process.env.GUEST_MODE_ENABLED !== "false";

/** Web search tool and Deep Research. Off until a real search API key is set (BRAVE_SEARCH_API_KEY). */
export const WEB_SEARCH_ENABLED =
  process.env.NEXT_PUBLIC_WEB_SEARCH_ENABLED === "true";

/** Voice dictation, speech and code execution. Off: their provider keys are not set. */
export const VOICE_AND_CODE_ENABLED =
  process.env.NEXT_PUBLIC_VOICE_AND_CODE_ENABLED === "true";

/** Google Drive and Notion. Off: their OAuth apps are not configured. */
export const CONNECTORS_ENABLED =
  process.env.NEXT_PUBLIC_CONNECTORS_ENABLED === "true";

/** Google, GitHub and SSO sign-in buttons. Off unless their credentials are set. */
export const SOCIAL_LOGIN_ENABLED =
  process.env.NEXT_PUBLIC_SOCIAL_LOGIN_ENABLED === "true";

/** Old articles, comparison, roadmap, model and team pages. Off until they are rewritten to match the product. */
export const LEGACY_MARKETING_ENABLED =
  process.env.NEXT_PUBLIC_LEGACY_MARKETING_ENABLED === "true";
