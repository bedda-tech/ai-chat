// Feature flags read from the environment. Safe in both server and client code.

/** Image and video studio (/studio, /studio/video). Off unless explicitly enabled. */
export const STUDIO_ENABLED = process.env.NEXT_PUBLIC_STUDIO_ENABLED === "true";

/** Guest (no-account) sessions. On unless explicitly set to "false". */
export const GUEST_MODE_ENABLED = process.env.GUEST_MODE_ENABLED !== "false";
