/** Section 5 of the terms, also shown on /acceptable-use. */
export function AcceptableUseText() {
  return (
    <>
      <p>Do not use bedda.ai to:</p>
      <ul>
        <li>break the law, or infringe the rights of others;</li>
        <li>
          create sexual content, companion or role-play characters of a sexual
          nature, or any sexual content involving minors;
        </li>
        <li>harass, threaten or defame anyone;</li>
        <li>
          impersonate a real person in a misleading way, or create deepfakes;
        </li>
        <li>develop weapons or malware, or attack systems;</li>
        <li>commit fraud or generate spam;</li>
        <li>
          get around usage limits, our security or the safety systems of our
          model providers;
        </li>
        <li>scrape the service, or resell or share access to it;</li>
        <li>train a model that competes with bedda.ai on its output.</li>
      </ul>
      <p>
        The usage policies of the model providers also apply:{" "}
        <a href="https://www.anthropic.com/legal/aup">Anthropic</a>,{" "}
        <a href="https://openai.com/policies/usage-policies/">OpenAI</a>,{" "}
        <a href="https://ai.google.dev/gemini-api/docs/usage-policies">
          Google
        </a>{" "}
        and, for open models, the policy of the model&apos;s maker. We may
        refuse a request, remove content, or suspend or close an account that
        breaks these rules. To report misuse, write to info@bedda.tech.
      </p>
    </>
  );
}
