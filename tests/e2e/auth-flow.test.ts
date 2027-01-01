import { expect, test } from "@playwright/test";

/**
 * Sign-in / sign-up must leave the auth page after success (both hung until PR #55).
 * Run against a preview: BASE_URL=https://<preview> E2E_EMAIL=... E2E_PASSWORD=... \
 *   pnpm exec playwright test tests/e2e/auth-flow.test.ts
 * Optional: VERCEL_BYPASS (protection-bypass header for protected previews).
 */
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const bypass = process.env.VERCEL_BYPASS;

test.use({
  extraHTTPHeaders: bypass ? { "x-vercel-protection-bypass": bypass } : {},
});

async function submit(
  page: import("@playwright/test").Page,
  path: string,
  em: string,
  pw: string
) {
  await page.goto(path);
  await page.fill("input[type=email]", em);
  await page.fill("input[type=password]", pw);
  await page.locator("button[type=submit]").first().click();
}

test.describe("auth flow", () => {
  test.skip(!(email && password), "E2E_EMAIL and E2E_PASSWORD are required");

  test("login leaves /login and shows the composer", async ({ page }) => {
    await submit(page, "/login", email as string, password as string);
    await page.waitForURL((u) => !/login|register/.test(u.pathname), {
      timeout: 25_000,
    });
    await expect(page.locator("textarea").first()).toBeVisible();
  });

  test("wrong password shows an error and stays on /login", async ({
    page,
  }) => {
    await submit(page, "/login", email as string, "wrong-pass-1");
    await expect(page.locator("body")).toContainText("Invalid credentials");
    expect(new URL(page.url()).pathname).toContain("login");
  });

  test("sign-up leaves /register and shows the composer", async ({ page }) => {
    const fresh = `e2e+${Date.now()}@example.com`;
    await submit(page, "/register", fresh, password as string);
    await page.waitForURL((u) => !/login|register/.test(u.pathname), {
      timeout: 25_000,
    });
    await expect(page.locator("textarea").first()).toBeVisible();
  });
});
