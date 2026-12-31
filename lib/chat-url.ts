/** The chat lives on its own address since 31 Dec 2026. This site only presents it. */
export const CHAT_ORIGIN = "https://chat.bedda.ai";

/** Link to the chat that says which button was pressed. */
export function chatUrl(content: string) {
  return `${CHAT_ORIGIN}/?utm_source=bedda.ai&utm_medium=site&utm_content=${content}`;
}
