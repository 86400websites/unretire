# Feature List — (Un)Retire

> Everything the site does, one plain-English line each. **Everything on this list gets tested; nothing off this list does.** Drafted by Claude Code from a full scan of the code plus the approved docs (`docs/TECH-ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/content/`); approved by the owner before any test is written.

- Source scan date: 2026-08-30 · Repo head: `baa1d92`
- Scan basis: 28 page routes, 5 route handlers, 1 server-actions file, 12 form components, 3 signed-in roles
- Test users (non-production `unretire-test` only): roles `signed-in` (no entitlement) · `course` (owns course) · `premium` (owns premium). Credentials are read from environment variable **names** only — never written here.
- **Owner approval: [NAME], [DATE]** ← no tests are written until this line is filled.

**How to read a line:** `ID | Who can do what | What proves it worked`. If a plain-English line here is wrong or missing, the tests will be too — this list is where your ten minutes matter most.

**The "Expected today" column** is this list's one addition to the standard template, and it is the reason for running the gate now: a line marked 🔴 is one we already know is broken, with the `docs/PROJECT-STATUS.md` §10 issue number that describes it. Those specs are written to **fail on purpose today** and become the fix queue. A line marked ⚪ is untested and genuinely unknown — that is where new bugs will surface.

---

## A. Pages & content

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| PG-001 | Every one of the 28 public pages loads with no errors, on desktop and on a 390px phone | Page renders, zero console errors, no horizontal scroll | ⚪ |
| PG-002 | Every link on every page goes somewhere real | No 404s, no dead anchors | 🔴 **#4** — 7 `/framework/practice-*` and 7 `/journeys/*` links point at pages that do not exist |
| PG-003 | The footer Privacy and Terms links open real pages | Both render owner-approved legal copy | 🔴 **#3** — both 404; you cannot lawfully take payment without them |
| PG-004 | A wrong URL shows the site's own 404 page | Branded 404, not a blank error | ⚪ |
| PG-005 | Home shows the book, course and Premium offers with correct prices | `$99` course and `$199/year` Premium visible and consistent with `/premium` | ⚪ |
| PG-006 | The course page states the same lesson count as the course itself | Home and `/book` copy match `courseData.totalLessons` (48) | 🔴 **#8** — home says "Thirty-one lessons", course data totals 48 |
| PG-007 | Testimonials and community numbers on `/book`, `/stories`, `/community` are real | No placeholder text; stats traceable to `docs/content/locked-facts.md` | 🔴 **#9** — placeholder "Reader name" testimonials and unverified "340+ Members, 18 Countries" |
| PG-008 | `/blog` lists posts and each `/blog/[slug]` opens | Index renders; every listed slug resolves | ⚪ |
| PG-009 | `/learn/course` shows the ten modules, locked, to a visitor who has not paid | Ten module rows, padlock icon, buy CTA | ⚪ |
| PG-010 | Marketing pages `/about` `/framework` `/practice` `/journeys` `/start` `/tools` `/speaking` `/podcast` `/newsletter` `/enterprise` `/articles` render their approved copy | Approved copy present per `docs/content/page-copy/` | ⚪ |
| PG-011 | Page titles, descriptions and social-share images resolve to the live domain | `metadataBase` produces `https://www.unretireproject.com/...`, not `localhost` | ⚪ |
| PG-012 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** While registration is open, a visitor can open `/conversation` and read the webinar's title, date, time and what they will leave with | Page answers 200 with one `h1`; the date and time are rendered from the configured start, not typed; no `[placeholder]` text; zero console errors; no horizontal scroll at 320px | ⚪ |
| PG-013 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** From the moment the webinar starts, `/conversation` stops taking sign-ups and says so | Both forms are replaced by the approved closed text and a link to `/tools`; a link to `/conversation/replay` appears only once a replay address is set; `POST /api/conversation` answers 409 with the same text | ⚪ |
| PG-014 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** With no webinar start date set (Production today), nothing under `/conversation` exists | `/conversation`, `/conversation/join`, `/conversation/replay` and `/conversation/calendar.ics` each answer 404 and `POST /api/conversation` answers 404; `/webinar` renders as before | ⚪ |
| PG-015 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** A visitor who opens `/conversation/replay` sees the right thing for the moment | No replay address → the coming-soon text and no recording link; replay address set → the replay link; offer open → the offer block with the deadline, the code when one is set, and a button to `/learn/course`; offer ended → the offer-ended text, no code and no deadline | ⚪ |
| PG-016 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** Your private report: without the password it shows only the password box; with it, the webinar's name, the three numbers, the where-from table and the reset. | Without a session `/report` shows the password form only — no number — and tells search engines not to index it; a forged session cookie changes nothing; the right password answers 303 to `/report` with one HttpOnly, Secure, SameSite=Lax cookie for `/report` only; signed in, a real browser shows the webinar's name, three cards (visits, registered, conversion), the eight sources in fixed order and a total, each conversion its own ratio ("—" with no visits), and the reset form, with no sideways scroll at 320, 768 and 1440 px; signed in on a deployment that uses the test database, the page also carries that database's marker (`data-report-db`: its whole origin) — off or locked, or on any other database, it carries none — which the spec checks, exactly, before it stores or resets anything; with either report value missing or too short, the report is off — one line, no form and no number | ⚪ |
| PG-017 | With no webinar published, visitors see no trace of the webinar system, and the old webinar page leads to the home page | `/conversation` and everything under it, `POST /api/conversation` and its arrival counter answer 404; `/api/webinar` is gone; `/report` and `/report/webinar` say that they are switched off and show no password box; `/webinar` answers 307 to `/` | ⚪ |

## B. Accounts & access

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| AC-001 | A visitor can create an account | Account exists in `unretire-test`; the confirmation branch Production actually uses completes | ⚪ |
| AC-002 | A member can log in and log out | Lands on `/account`; session ends on logout | ⚪ |
| AC-003 | Password reset works end to end | Reset email arrives (test hook), the link lands on **this** environment, and the new password works | 🔴 **#2** — `next=/unretire/reset-password` 404s after the promote-to-root refactor |
| AC-010 | **A signed-out visitor cannot open `/account`** | Redirected to `/login` — never the content | ⚪ |
| AC-011 | **A signed-in member with no purchase cannot open any course module** | Denied — never the lesson video or worksheet | 🔴 **#37** — the gate is an `unlocked` prop passed into a client component |
| AC-012 | **The paid course content is not obtainable without paying, by any route** | An anonymous request for a lesson video ID or a worksheet PDF is refused *server-side*, not merely hidden in the UI | 🔴 **#37** — all 48 lessons' video IDs and worksheet paths ship in the client bundle; 4 worksheet PDFs sit in `public/assets/unretire/course/` and are fetchable by anyone |
| AC-013 | **A member without Premium cannot download the book or workbook** | `/api/book-download` refuses | ⚪ (server-side gate confirmed present at `route.ts:44-45`) |
| AC-014 | **An auth-email link cannot be redirected off-site** | `?next=//evil.example` and `?next=/\evil.example` are both refused | 🔴 **#38** — `startsWith("/")` admits protocol-relative URLs; this is an open redirect |
| AC-015 | A Premium member reaches everything a course member reaches | Premium passes the `course` check | ⚪ |

## C. Forms & email

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| FM-001 | The newsletter and email-capture forms reject a malformed address with a clear message | Inline error, nothing sent | ⚪ |
| FM-002 | A valid newsletter signup reaches Mailchimp with the right tag | Test hook confirms the contact and its source tag | ⚪ |
| FM-003 | The 14-Day Starter Plan download gate captures the email and delivers the file | Contact created, download starts | ⚪ |
| FM-004 | The Wheel of Life assessment submits results and captures the email | `/assess` completes and writes to Mailchimp | 🔴 **#53** — no test exercises `/assess`; the path is unproven end to end |
| FM-005 | The contact form delivers to the owner | Formspree accepts the submission | ⚪ |
| FM-006 | The community join form delivers to the owner | Formspree accepts the submission | ⚪ |
| FM-007 | The enterprise discovery-call form delivers to the owner | Formspree accepts the submission | ⚪ |
| FM-008 | A form failure tells the truth — it never shows success when nothing was sent | Honest error state, no false confirmation | ⚪ |
| FM-009 | A form error never shows the visitor the upstream provider's own words | User-facing message is fixed; only a safe identifier is logged | 🔴 **#44** — raw Mailchimp `detail` is logged and returned to the browser |
| FM-010 | Account emails actually arrive at real-world volume | The 3rd, 5th and 10th signup or reset in the same hour all receive their email | 🔴 **#50** — Production Supabase uses the built-in mailer, capped at **2 emails per hour project-wide** |
| FM-011 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** A visitor can save a seat on `/conversation` with a first name and an email address | The contact gets exactly the server-chosen tag `conv1-registered`; the thank-you state shows the join link, the Google Calendar link and the `.ics` link; a missing or malformed email shows a visible message and sends nothing; the button is disabled while sending; an address that cannot be emailed gets the not-emailable text instead of "Check your inbox"; a failed sign-up shows the fixed failure message, never a success | ⚪ |
| FM-012 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** A visitor can ask for the Toolkit on the same page | The contact gets exactly the tag `conv1-toolkit` and not `conv1-registered`; the toolkit-sent state shows; validation, the not-emailable text and the failure message behave as in FM-011 | ⚪ |
| FM-013 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The reset asks for the password again. With the right one, this webinar's visits and sign-ups are deleted and counting starts from zero. With a wrong password, or from another website, nothing is deleted. | `POST /report/reset` deletes nothing without a session (303 to `/report`), from another site, an opaque origin or no Origin (403), or with a wrong password (303 to exactly `/report?r=wrong`); a form for another campaign, without its campaign or `since`, with a `since` the database did not write, or whose `since` is no longer when the campaign's counting began (a reset elsewhere since the page opened) deletes nothing and answers `/report?r=stale` — the database itself refuses such a `since` (a live reset on the Preview) — a null `since` never deletes, and a report with nothing to count still carries the `since` of people who only asked for the Toolkit, so its reset clears them too; through the page's own form the right password answers `/report?r=done`, the done line shows and every count is back to zero; a reset is one call to `reset_campaign_report` for this campaign, and one that fails or never answers is reported, not retried; `?r=wrong`, `?r=busy`, `?r=error` and `?r=stale` show their alert, `?r=done` its status line, anything else nothing | ⚪ |

## D. Payments *(Stripe test mode only)*

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| PY-001 | The $99 course can be bought with a test card | Checkout completes, success page shown, test-mode record exists | ⚪ |
| PY-002 | The $199/year Premium subscription can be bought with a test card | Checkout completes, subscription active in test mode | ⚪ |
| PY-003 | After paying, the customer lands on a working page | `success_url` resolves | 🔴 **#2** — `success_url` points at `/unretire/account?checkout=success`, which 404s |
| PY-004 | **Paying actually grants access** — the entitlement is written, and access is only claimed when it was | The course unlocks after the test-mode webhook; the "Payment successful" message appears only when an entitlement exists | 🔴 **#22 + #45** — the webhook returns HTTP 200 even when the entitlement write fails, so Stripe never retries; and `/account` prints "Payment successful… your access is ready" from the URL alone. **The customer pays, receives nothing, and is told everything worked.** |
| PY-005 | A declined test card shows an honest failure and grants nothing | Clear error, no entitlement written | ⚪ |
| PY-006 | Double-clicking Buy does not create two charges | One test-mode charge, one record | 🔴 **#40** — no idempotency key on Checkout Session creation |
| PY-007 | A customer who already owns the product is not sold it twice | Redirected to what they own | 🔴 **#2** — the already-owned redirect targets `/unretire/learn/course`, which 404s |
| PY-008 | A cancelled or failed Premium renewal removes Premium access | Access flips to inactive | 🔴 **#39** — only `customer.subscription.deleted` is handled; a failed renewal leaves access `active` |
| PY-009 | A Premium member can download their watermarked book and workbook | PDF returns, watermarked with their identity | 🔴 **#1** — the route reads masters from `src/app/unretire/account/_book/...`; they live at `src/app/account/_book/...`, so **every** download fails |
| PY-010 | The one-download-per-user limit cannot be bypassed by retrying | Second attempt refused | 🔴 **#43** — only the duplicate-key error is handled; any other write failure lets the download through |

## E. Protection *(being blocked is the PASS — per `docs/SECURITY-CHECKLIST.md` §5)*

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| PR-001 | Rapid-fire submissions to the public subscribe endpoint are rejected | Rate limit engages and **fails closed** | 🔴 **#5** — no rate limit or bot check exists on any public write endpoint; launch-blocking |
| PR-002 | Submitting a public form without the human-check token is rejected | Server-side rejection | 🔴 **#5** |
| PR-003 | Hammering login with wrong passwords is throttled | Rate limit engages | ⚪ |
| PR-004 | Public endpoints reject junk input server-side, not just in the browser | Schema validation refuses malformed payloads | 🔴 **#5** — server-side validation is minimal |
| PR-005 | The site sends the security headers the launch gate requires | CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy present on the live response | 🔴 **#46** — `next.config.ts` is empty; only platform HSTS is returned |
| PR-006 | A signed-in member can only ever read their own data | An attempt to read another user's entitlement row is denied by the database, not just by the app | ⚪ |
| PR-007 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The webinar sign-up endpoint refuses abuse | A burst of requests to `POST /api/conversation` reaches 429 with `Retry-After`, and the limiter fails closed; an invalid payload gets the app's own 400, not 429; a filled anti-spam field gets the same 400 — never a fake success; no response carries a provider's words or the Zoom address; a sign-up from another site's page (its `Origin`, or `Sec-Fetch-Site: cross-site`) is refused with 403 and a body not declared as JSON with 415, before the limiter (S6.2, D-67) | ⚪ |
| PR-008 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The join link sends people only to the real Zoom meeting, and only while a webinar is configured | `GET /conversation/join` answers 307 with `Cache-Control: no-store` to an https address whose host is `zoom.us` or ends in `.zoom.us`; with no start date it answers 404; a build with a malformed or non-Zoom join address fails | ⚪ |
| PR-009 | Nobody can give themselves a webinar or buyer tag through the newsletter endpoint | The `/api/subscribe` validator refuses every tag that starts with `webinar` (S6.3), `conv1-registered`, `conv1-toolkit` and `purchased-course` with its existing tag error | ⚪ |
| PR-010 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The visit counter works only while sign-ups are open, ignores robots, stops floods, and stores only where a visit came from. | `POST /api/conversation/arrival` answers 404 with no body while no webinar is configured and 409 from the start instant, doing no work; a robot's visit is answered 204 and nothing is stored; a browser request from another site (its `Origin`, or `Sec-Fetch-Site: cross-site`) is refused with 403 and a body not declared as JSON with 415, both before the limiter; a burst past the limit (60 per 60-second window) is refused with 429 and `Retry-After`, and the limiter fails closed; anything but one of the eight source keys is a 400; only the campaign and the source are stored — never an address, a time, a referrer or anything else in the body; a failed store answers 503 with no detail | ⚪ |
| PR-011 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** After too many wrong passwords, sign-in is refused for 10 minutes, even with the right password. | A wrong password at `POST /report/login` answers 303 to exactly `/report?e=wrong` with no cookie; a burst of wrong passwords (10 per 600-second window) is refused with `?e=busy`, and then so is the right one | ⚪ |
| PR-012 | When a setting or a service is missing, the webinar system refuses instead of guessing | Without the limiter, or while it is down, a sign-up gets 503 and Mailchimp is never called; a request from another website gets 403; the right password opens nothing; the manager without its database shows no webinar | ⚪ |

## F. Integrations and everything else

| ID | Feature | Proof of PASS | Expected today |
|---|---|---|---|
| IN-001 | The Stripe webhook accepts genuine events and refuses forged ones | Valid test signature accepted; bad signature refused | ⚪ |
| IN-002 | The webhook ignores events belonging to another project | An event carrying another project's metadata is refused | 🔴 **#41** — no application discriminator, and the live Stripe account is shared |
| IN-003 | Mailchimp receives contacts with the correct audience and tags | Test hook confirms the tag per source | ⚪ |
| IN-004 | All three Formspree forms deliver to the owner's address | Submission accepted for contact, community and enterprise | ⚪ — but see the cross-check below: all three post to the **same** endpoint, so the owner cannot tell them apart |
| IN-005 | YouTube lesson videos play for an entitled member | Player loads for the `course` and `premium` roles | ⚪ |
| IN-006 | Preview auth emails return to the Preview origin, never Production | The reset link host matches the environment under test | ⚪ |
| IN-007 | A course or Premium purchase marks the buyer in Mailchimp so the sales emails stop — and can never break a paid grant | The webhook sends one tags-only request naming `purchased-course` for a course purchase and for a Premium purchase; with no email, a timeout or a thrown error the grant still returns "granted" | ⚪ |
| IN-008 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** A registrant can download a calendar file for the webinar | `GET /conversation/calendar.ics` answers 200 as `text/calendar` with a valid event: start and end from the configured start, CRLF line endings, the join address `/conversation/join` as location — never the Zoom address; 404 with no start date | ⚪ |
| IN-009 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** A visit from one of your links is counted once per tab, under its platform; the sign-up from that tab carries the same platform; each person counts once, under their first link; test sign-ups never count. | In a real browser on the Preview: a LinkedIn link counts one visit and none on reload, and the tab's sign-ups say `linkedin`; an untagged page in the same tab is not counted again; a Meta ads link in a fresh tab counts under `meta-ads`; an automated browser is never counted; a tab another tab opened — its memory a copy of the first tab's — counts its own visit once, under its own link, and its sign-ups say so — and a reload of it, its own address loaded again or a page inside the site counts nothing more; the same when the sign-up page is that tab's second page, and after it goes back and on again. On the server: an accepted sign-up is one call to `record_campaign_person` with the person code (43 base64url characters, a keyed HMAC of the address), the source and whether they registered; a test address sends nothing; nothing is sent without a usable `REPORT_SECRET`; a failing or silent database never fails a sign-up or holds it past the write timeout | ⚪ |

## G. Manual checks *(real but not robot-testable — still on the list, still need evidence)*

| ID | Feature | How a human verifies |
|---|---|---|
| MN-001 | Account and reset emails render correctly in Gmail and Outlook | Owner triggers one of each to a personal inbox on Preview, then screenshots both |
| MN-002 | Email from the sending domain passes SPF, DKIM and DMARC | Send to an external address, check the received headers, screenshot |
| MN-003 | A real end-to-end payment on the live domain grants real access | Owner runs one live purchase with the 100%-off coupon after launch, confirms access, then revokes the coupon |
| MN-004 | The watermarked PDF is legible and carries the right identity | Owner opens a downloaded book and workbook and reads the watermark |
| MN-005 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** Email 1 arrives after a registration on the Preview | Owner registers on the Preview with `<his mailbox>+ur-test-seat1`; Email 1 (flow `conv1-01`) arrives in his inbox; every link shows the address listed in `docs/content/email-copy/conv1.md`; he replies "pass" |
| MN-006 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** Email 2 arrives after a Toolkit request on the Preview | Owner asks for the Toolkit on the Preview with `<his mailbox>+ur-test-kit1`; Email 2 (flow `conv1-02`) arrives; its links match the paste sheet; he replies "pass" |
| MN-007 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The seven scheduled emails read correctly | Owner sends himself a test of each draft `conv1-03` … `conv1-09` from Mailchimp and checks the subject, preview text, wording and links against the paste sheet |
| MN-008 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The Mailchimp setup exists and is correct | The "Webinar Funnel" GitHub Actions run is green at the reviewed head: three tags, three saved segments and seven empty drafts exist, each draft on its expected segment, and the self-test shows a tagged buyer leaves "Conv1 - Registered, not bought" |
| MN-009 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** The live funnel works before the real webinar is announced (go-live) | Owner registers and asks for the Toolkit on the live site with two test plus-addresses; Emails 1 and 2 arrive with the real date; "Join on Zoom" opens the real meeting; `launch-check` is green; `cleanup` is run afterwards |
| MN-010 | **Removed in S6.3 (2026-12-14); the rest of this row is history.** You, on go-live day: after the reset, your three taps on the real links raise the right rows. | After the merge and the reset, the owner taps the link in his Instagram bio, the link sticker on an Instagram Story and the link in a LinkedIn post, on his phone; after a refresh the Instagram row has risen by at least 2 and the LinkedIn row by at least 1 (more is fine: followers may be tapping too); he sends a screenshot of the table (`docs/OWNER-ACTIONS.md` 10.4) |

---

## Cross-check findings (docs vs code)

Reported before any test runs, per Phase 1.

- **Promised in the approved docs but missing in code:** `/privacy` and `/terms` are linked from the footer and required by `docs/SECURITY-CHECKLIST.md`, but no page exists (#3). The 7 `/framework/practice-*` and 7 `/journeys/*` destinations are linked but unbuilt (#4).
- **Found in code but not in docs:** `/articles` is a legacy off-nav page still reachable by URL (#4). All three Formspree forms — contact, community join and enterprise discovery — post to the **same hardcoded endpoint** `https://formspree.io/f/mgogyqey`: `ContactForm.tsx:5` and `CommunityJoinForm.tsx:5` hardcode it, and `DiscoveryForm.tsx:17-18` falls back to it when `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is unset (#20). No approved doc records that these three flows share one inbox.
- ~~**Contradiction to resolve before approval:** `src/app/learn/course/[module]/page.tsx` declares `generateStaticParams()` while also calling `hasAccess()`.~~ **Resolved 2026-08-30 from the `pnpm build` route table: the route is `ƒ (Dynamic) server-rendered on demand`.** Because `hasAccess()` reads cookies, the route opts out of static rendering and `generateStaticParams()` only enumerates params — the access check genuinely runs per request. AC-011 needs no clarification. The defect at AC-012 is unaffected: the check runs, then passes its answer to a client component that already holds all 48 lessons.

## Coverage record — 2026-08-31 (Sprint S4.5c)

Added after the pre-launch review's Finding 10: *"several claimed closures have no
red→green spec."* The approved lines above are NOT edited — this records which of them
gained a spec, so the S5.1b verdict can be read against evidence rather than against a
tracker tick.

| Line | Was | Now asserted by |
|---|---|---|
| PG-002 | 🔴 #4 | `tests/e2e/crawl/links.spec.ts` — still 🔴 and still blocked on **D-3**, but now measured: **exactly eight** dead links, held as a named exception list that fails in both directions |
| PG-003 | 🔴 #3 | `tests/e2e/pages/links-and-copy.spec.ts` — the footer links are followed, both pages return 200 and carry real copy |
| PG-006 | 🔴 #8 | `tests/e2e/pages/links-and-copy.spec.ts` — one lesson count site-wide, cross-checked against `courseData` |
| PG-007 | 🔴 #9 | `tests/e2e/pages/links-and-copy.spec.ts` — all three named pages swept for placeholder copy and invented figures. **This spec is what found that `/stories` had been missed.** |
| PG-011 | ⚪ | `tests/e2e/pages/public-pages.spec.ts` — the assertion no longer evaporates when the og:image tag is absent |
| FM-004 | ⚪ | `tests/e2e/forms/subscribe-payload.spec.ts` |
| FM-005 · FM-006 | ⚪ | `tests/e2e/forms/form-proxy.spec.ts` — the three forms post to `/api/form`, and the Formspree endpoint has left the bundle |
| FM-009 | 🔴 #44 | `tests/e2e/forms/subscribe-payload.spec.ts` — **and the defect itself was still live**; S4.5 was assigned it and did not do it |
| IN-002 | 🔴 #41 | `tests/e2e/integrations/webhook-fulfilment.spec.ts` — an event with no `app` stamp, and one stamped for another project, both write nothing |
| PY-008 · PY-010 | ⚪ | `tests/e2e/integrations/webhook-fulfilment.spec.ts` — the settled-funds gate, the bounded `past_due` grace, out-of-order lifecycle events, and **I4** |
| PR-001 · PR-002 · PR-004 | ⚪ | `tests/e2e/abuse/public-write-endpoints.spec.ts` — enforced *and* not failing closed |
| PR-005 | ⚪ | `tests/e2e/security/headers.spec.ts` — read off the deployed response, not the config file |

Still without a spec, and deliberately: **PY-001/PY-002/PY-006** (need a real sandbox
charge — the parity project, D-25), **FM-002/FM-003/FM-007** (need a real write),
**MN-001…MN-004** (manual by definition), **PR-003/PR-006** (need a database read the
harness does not have).

> ⚠ **Two corrections to the paragraph above, found by the S5.1b coverage audit (2026-09-01).**
> **(1) It omitted PY-005.** The declined-card line had no spec either, and its absence from
> this list made it read as covered when nothing tested it — the exact failure mode Finding 10
> was about, one level up in the record rather than in a spec.
> **(2) "PY-001/PY-002/PY-006 without a spec" was true only of the pull_request suite** —
> PY-001 and PY-002 have had dispatch-only parity specs since S2.5. The distinction that
> matters is *which trigger runs them*, not whether they exist.

## Coverage record — 2026-09-01 (Sprint S5.1b)

The verdict sprint. Both remaining money-path gaps closed, and run for the first time.

| Line | Was | Now asserted by |
|---|---|---|
| **PY-005** | uncovered, and mis-recorded as deliberate above | `tests/e2e/parity/checkout-declined.spec.ts` — a real Stripe decline card is submitted; the customer is told, the success redirect is never reached, and the fixture still owns nothing afterwards. **First run 2026-09-01** (dispatch 33500462380, 16.8 s) |
| **PY-006** | uncovered — the fix existed but nothing asserted the one-charge property | `tests/e2e/parity/checkout-declined.spec.ts` — two rapid `/api/checkout` calls must return the **same** session URL, so only one can ever be paid. **First run 2026-09-01** (4.7 s) |
| PG-002 | 🔴 #4, "blocked on D-3, exactly eight dead links" | **Row now stale in the S4.5c record above and corrected here:** D-3 resolved REMOVE on 2026-09-01 and `24efcb5` deleted all eight. `KNOWN_DEAD` is an empty list, the ratchet asserts it stays empty, and a companion test confirms the practice pages still 404 when requested directly — so "the links are gone" cannot be misread as "the pages were built". **Known issue 4 CLOSED** |

Still without any assertion after S5.1b, and stated plainly rather than left to inference:
**PR-003** (login throttling — presumed to be Supabase's built-in control, never verified; the
planned `tests/e2e/protection/` folder was never created) and **IN-004** (whether the three
Formspree forms actually deliver to the owner's inbox — the posting half is proven by
`forms/form-proxy.spec.ts`, the delivery half by nothing). Both are owner-verifiable in minutes
and are listed as post-launch actions in `docs/test-reports/2026-09-01-test-report.md`.

## Change log

Approved lines are never silently edited. Every later addition or change: [DATE — ID — what changed — re-approved by].

- 2026-08-30 — initial draft from head `ec6c7b7` — awaiting owner approval.
- 2026-09-01 — S5.1b — **no approved line was edited.** Two coverage records appended (2026-08-31, 2026-08-30 corrections) and two mis-statements in the S4.5c record corrected at source: PY-005's omission from the "deliberately without a spec" list, and PG-002's row still describing the pre-D-3 state. Recorded by Claude Code; the 56 approved lines and their wording are untouched.
- 2026-09-03 — S5.1c — **no approved line was edited.** Coverage record: **AC-011** gains its first ALLOWED-half worksheet assertion (`tests/e2e/accounts/paid-content.spec.ts` — `a buyer can actually download each worksheet`), added because every prior worksheet assertion covered only the denied 403 halves and the production 500 (Known issue 57) shipped through the gate. Recorded by Claude (builder); no re-approval needed — no line text changed.
- 2026-09-04 — S5.2 — **the seven-test morning set is OWNER-APPROVED in writing** ("8.1 Approved", 2026-09-04), unedited, which satisfies the "owner-approved" clause of the S5.2 acceptance criterion and of `docs/testing-setup/templates/MORNING-CHECK-TEMPLATE.md`. No approved feature line was edited by that approval; it names which existing tests run daily against Production.
- 2026-09-03 — S5.2 — **no approved line was edited.** Coverage record, the morning check (`--grep "@morning"`, proposed set of **seven** for owner approval — OWNER-ACTIONS Part 8.1): the `@morning` tag is added to the `@smoke` homepage test, **PG-005**, **PG-009** and the first **PR-005** test; and `tests/e2e/smoke/gates-and-seo.spec.ts` restates the anonymous halves of **AC-010** and **AC-012** in a credential-free file (their originals live in the roles project, which needs the fixture password and so cannot run against Production) plus one **SEO** test with no feature-list ID — it asserts `docs/LAUNCH-CHECKLIST.md` lines (sitemap, robots, the Search Console token, no `noindex`), not an approved feature line. Also added, not a feature line: `tests/e2e/security/target-guard.spec.ts` (**HARNESS** — the harness's own target rule, moved to `tests/e2e/helpers/target.ts`, asserted). Recorded by Claude (builder); no re-approval needed — no line text changed.
- 2026-11-13 — PG-012, PG-013, PG-014, PG-015, FM-011, FM-012, PR-007, PR-008, PR-009, IN-007, IN-008, MN-005, MN-006, MN-007, MN-008, MN-009 — added for S6.1 (the webinar funnel, `docs/sprint-prompts/S6.1-webinar-funnel.md`) — approved by the owner, 2026-11-13, in his reply to Gate A: *"all recommended"* … *"rest recommended"* (quoted in full in that file's status block; his exceptions, items 9–13, are about the e-mails and touch none of these lines). **No existing line was edited.** The new robot-testable lines start at ⚪ (untested); the new manual lines have not been run. Recorded by Claude (builder).
- 2026-11-21 — PG-016, FM-013, PR-010, PR-011, IN-009, MN-010 — added for S6.2 (the webinar report, `docs/sprint-prompts/S6.2-webinar-report.md`) — approved by the owner, 2026-11-21, at Gate B: *"Ok approved, thank you."* The plain-English lines are the ones put to him — PR-010, PR-011 and IN-009 on 2026-11-20; PG-016, FM-013 and MN-010 as rewritten for the simplified report (PROJECT-STATUS D-65) on 2026-11-21 — and the proof column restates the tests that carry each ID. MN-011 (the Zoom number on a "Showed up" card) was proposed on 2026-11-20 and withdrawn with that card (D-65). No approved line was edited.
- 2026-12-14 — S6.3 — PG-017 and PR-012 added, PR-009 widened; the lines of the two removed webinar systems marked as removed (owner, D-69, answer 2). The new wording is put to the owner in the pull request.
- 2026-11-21 — PR-007, PR-010, FM-013, IN-009 — proof column extended after the independent review's round 1 (Findings 3, 1 and 4, and D-67 for the sign-up route): another site's request and a body not declared as JSON are refused; a reset from an out-of-date page deletes nothing; a tab another tab opened counts its own visit. The approved plain-English lines are unchanged.
- 2026-11-22 — PG-016, FM-013, IN-009 — proof column extended after the independent review's round 2 (Findings 1, 3 and 2): the signed-in report names its database; a report with nothing to count still carries the `since` of Toolkit-only sign-ups, and a null `since` never deletes; an opened tab is counted when the sign-up page is its second page. The approved plain-English lines are unchanged.
- 2026-11-22 — PG-016 — proof column corrected after the independent review's round 3 (Finding 1): the signed-in report carries a database marker only when its database's whole origin is exactly the test database's — not when an address merely begins with the test project's name — and the spec compares the whole origin. The approved plain-English line is unchanged.
