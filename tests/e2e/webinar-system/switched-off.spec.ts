import { test, expect } from "../fixtures";

/**
 * Sprint S6.3 — FEATURE-LIST line PG-017: with no webinar published, visitors
 * see no trace of the webinar system, and the old pages are gone.
 *
 * Every deployment this suite runs against is a Preview or a local build. The
 * webinar settings exist on Production only, so the system is off here by
 * design. The two POST bodies are invalid as well: even a switched-on system
 * would refuse them.
 */

for (const path of [
  "/conversation",
  "/conversation/join",
  "/conversation/replay",
  "/conversation/calendar.ics",
]) {
  test(`PG-017 ${path} is not found`, async ({ api }) => {
    const res = await api.get(path, {
      failOnStatusCode: false,
      maxRedirects: 0,
    });
    expect(res.status()).toBe(404);
  });
}

for (const path of ["/api/conversation", "/api/conversation/arrival"]) {
  test(`PG-017 POST ${path} is not found`, async ({ api }) => {
    const res = await api.post(path, {
      data: { email: "not-an-email" },
      failOnStatusCode: false,
    });
    expect(res.status()).toBe(404);
  });
}

test("PG-017 the old sign-up address is gone", async ({ api }) => {
  const read = await api.get("/api/webinar", { failOnStatusCode: false });
  expect(read.status()).toBe(404);

  // Vercel answers a POST to ANY address that does not exist with its "not
  // found" page and status 200 (seen on Production, 2026-12-14), so the
  // status proves nothing here. The old route always answered in JSON.
  const write = await api.post("/api/webinar", {
    data: { email: "not-an-email" },
    failOnStatusCode: false,
  });
  expect(write.headers()["content-type"]).toContain("text/html");
});

test("PG-017 the private pages say that they are switched off", async ({
  page,
}) => {
  await page.goto("/report");
  await expect(
    page.getByRole("heading", { name: "The report is switched off." }),
  ).toBeVisible();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);

  await page.goto("/report/webinar");
  await expect(
    page.getByRole("heading", {
      name: "The webinar manager is switched off.",
    }),
  ).toBeVisible();
});

test("PG-017 the old webinar page leads to the home page, for now", async ({
  api,
}) => {
  const res = await api.get("/webinar", {
    failOnStatusCode: false,
    maxRedirects: 0,
  });
  // 307, not 308: browsers must not remember it.
  expect(res.status()).toBe(307);
  expect(res.headers()["location"]).toMatch(/^(https?:\/\/[^/]+)?\/$/);
});
