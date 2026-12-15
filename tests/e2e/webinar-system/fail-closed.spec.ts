import { readFileSync } from "fs";
import { test, expect } from "../fixtures";
import { BUYER_TAG } from "../../../src/lib/mailchimp/tags";
import { campaignFor } from "@/lib/webinar-campaign/campaign";
import type { Env } from "@/lib/webinar-campaign/config";
import { EVENT } from "@/lib/webinar-campaign/event";
import {
  clearCampaignCache,
  loadCampaignContext,
} from "@/lib/webinar-campaign/event-source";
import { handleConversationPost } from "@/lib/webinar-campaign/handler";
import { handleReportLogin } from "@/lib/webinar-campaign/report-handlers";

/**
 * Sprint S6.3 — FEATURE-LIST line PR-012: the copied webinar system does
 * nothing when a setting or a service is missing.
 *
 * The system itself is tested in Bouncing Forward. These are the few answers
 * this site must never lose, checked on the copy that ships here. The
 * handlers are called directly, with a fake `fetch` that records every
 * address it is asked for. No request leaves the machine, so nothing can
 * reach the one live Mailchimp audience (D-22). Every value is made up.
 */

const ORIGIN = "http://localhost:3000";
const NOW = () => new Date("2027-03-01T10:00:00+02:00");

/** An approved webinar: the shipped one is not, so it would refuse anything. */
const WEBINAR = campaignFor({
  ...EVENT,
  approved: true,
  id: "webinar-2027-03-10",
});

const OPEN: Env = {
  BF_WEBINAR_STARTS_AT: "2027-03-10T08:00:00+02:00",
  BF_WEBINAR_ZOOM_URL: "https://us06web.zoom.us/j/1234567890",
  MAILCHIMP_API_KEY: `${"0".repeat(32)}-us99`,
  MAILCHIMP_AUDIENCE_ID: "dummylist0",
};
const UPSTASH: Env = {
  UPSTASH_REDIS_REST_URL: "https://dummy-name.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "dummy-token",
};
const REPORT: Env = {
  BF_REPORT_PASSWORD: "dummy password for a test",
  BF_REPORT_SECRET: "d".repeat(60),
  NEXT_PUBLIC_SUPABASE_URL: `https://${"a".repeat(20)}.supabase.co`,
  SUPABASE_SECRET_KEY: "dummy-secret-key-for-a-test",
};

/**
 * localhost is this site's own address only off Vercel. Playwright reuses a
 * worker across files and another spec sets VERCEL_ENV, so it is cleared for
 * each test here and put back afterwards.
 */
let vercelEnv: string | undefined;
test.beforeEach(() => {
  vercelEnv = process.env.VERCEL_ENV;
  delete process.env.VERCEL_ENV;
});
test.afterEach(() => {
  if (vercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = vercelEnv;
});

/** A fetch that writes down each host and always fails. */
function failingFetch() {
  const hosts: string[] = [];
  const fake: typeof fetch = async (input) => {
    const url = input instanceof Request ? input.url : String(input);
    hosts.push(new URL(url).hostname);
    return new Response("{}", { status: 500 });
  };
  return { fake, hosts };
}

function signUp(origin = ORIGIN): Request {
  return new Request(`${ORIGIN}/api/conversation`, {
    method: "POST",
    headers: {
      origin,
      host: "localhost:3000",
      "content-type": "application/json",
      "x-real-ip": "192.0.2.1",
    },
    body: JSON.stringify({
      intent: "seat",
      email: "reader@example.com",
      first_name: "Reader",
    }),
  });
}

function login(): Request {
  return new Request(`${ORIGIN}/report/login`, {
    method: "POST",
    headers: {
      origin: ORIGIN,
      host: "localhost:3000",
      "content-type": "application/x-www-form-urlencoded",
      "x-real-ip": "192.0.2.1",
    },
    body: new URLSearchParams({
      password: REPORT.BF_REPORT_PASSWORD ?? "",
    }).toString(),
  });
}

test("PR-012 a sign-up is 'not found' while no webinar is set", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleConversationPost(signUp(), {
    env: {},
    now: NOW,
    fetch: fake,
  });
  expect(answer.status).toBe(404);
  expect(hosts).toEqual([]);
});

test("PR-012 without the limiter's settings a sign-up is refused and nobody is called", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleConversationPost(signUp(), {
    env: OPEN,
    now: NOW,
    fetch: fake,
    definition: WEBINAR,
  });
  expect(answer.status).toBe(503);
  expect(hosts).toEqual([]);
});

test("PR-012 with the limiter down a sign-up is refused before Mailchimp", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleConversationPost(signUp(), {
    env: { ...OPEN, ...UPSTASH },
    now: NOW,
    fetch: fake,
    definition: WEBINAR,
  });
  expect(answer.status).toBe(503);
  // The limiter was asked, which proves the request got that far.
  expect(hosts.length).toBeGreaterThan(0);
  expect(new Set(hosts)).toEqual(new Set(["dummy-name.upstash.io"]));
});

test("PR-012 a sign-up sent from another website is refused", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleConversationPost(signUp("https://example.com"), {
    env: { ...OPEN, ...UPSTASH },
    now: NOW,
    fetch: fake,
    definition: WEBINAR,
  });
  expect(answer.status).toBe(403);
  expect(hosts).toEqual([]);
});

test("PR-012 the right password opens nothing without the report's settings", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleReportLogin(login(), {
    env: UPSTASH,
    now: NOW,
    fetch: fake,
  });
  expect(answer.status).toBe(303);
  expect(answer.headers.get("location")).toBe("/report");
  expect(answer.headers.get("set-cookie")).toBeNull();
  expect(hosts).toEqual([]);
});

test("PR-012 the right password opens nothing while the limiter is down", async () => {
  const { fake, hosts } = failingFetch();
  const answer = await handleReportLogin(login(), {
    env: { ...REPORT, ...UPSTASH },
    now: NOW,
    fetch: fake,
  });
  expect(answer.status).toBe(303);
  expect(answer.headers.get("set-cookie")).toBeNull();
  expect(new Set(hosts)).toEqual(new Set(["dummy-name.upstash.io"]));
});

test("PR-012 the manager without its database shows no webinar", async () => {
  clearCampaignCache();
  for (const env of [
    { BF_WEBINAR_MANAGER: "on" },
    { ...REPORT, ...OPEN, BF_WEBINAR_MANAGER: "on" },
  ]) {
    const { fake } = failingFetch();
    const context = await loadCampaignContext({ env, fetch: fake, now: NOW });
    expect(context.mode).toBe("manager");
    expect(context.config.kind).toBe("invalid");
  }
  clearCampaignCache();
});

test("IN-007 the webinar system and the payment webhook name the same buyer tag", () => {
  // One skips buyers by it and the other applies it. Two names would send the
  // sales e-mails to people who have already bought.
  const site = JSON.parse(readFileSync("docs/webinar-site.json", "utf8")) as {
    buyerTag: string;
  };
  expect(site.buyerTag).toBe(BUYER_TAG);
  expect(WEBINAR.buyerTags).toEqual([BUYER_TAG]);
});
