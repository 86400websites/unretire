# Your Checklist — (Un)Retire

Tick each box as you go. Nothing here needs code. Do the sections **in order**.

> **The rule that protects everything:** your live Stripe account is shared with other projects
> (The Singapore Way, and others). **Sandbox/Test mode is a completely separate account** — Stripe gives it
> a different account ID entirely. Nothing you do in Sandbox can touch a real customer or a real payment.
> When this checklist says "Sandbox", you are safe. When it says "live", go slowly.

---

## PART 0 — Already working. Do not change these.

| Thing | State |
|---|---|
| Live site | ~~Served at **`https://unretire.vercel.app`** — working. The custom domain is NOT connected yet (Part 4).~~ **Served at `https://www.unretireproject.com` since 2026-08-27** — the custom domain is live. `https://unretireproject.com` (no www) redirects to it, and `https://unretire.vercel.app` still answers as a fallback. |
| Live Stripe product **UnRetire — Course** | $99 USD, one-time — correct |
| Live Stripe product **UnRetire — Premium** | $199 USD, **per year** — correct |
| Live webhook `brilliant-splendor` | ~~✅ Repointed to `https://unretire.vercel.app/api/stripe/webhook` on 2026-08-25 — verified receiving~~ ✅ Repointed to `https://www.unretireproject.com/api/stripe/webhook` on 2026-08-27 (Part 4B, L3) — verified 2026-08-27: I sent the endpoint a deliberately wrong signature and it answered "Invalid signature", which proves the route is live on the new address with the live secret in place |
| Sandbox products **Course (Test)** $99 and **Premium (Test)** $199/yr | Already exist |
| GitHub branch protection on `master` | Done — **PR-before-merge rule enabled (owner-confirmed 2026-08-26)**. ~~The required "Code Check" status is added in S2.1 once CI exists~~ The "Code Check" workflow is live on `master` since the S2.1 merge (PR #11, 2026-08-27) and ran green on that PR; ~~making it a **required** status is **your** action — see Part 1B (confirmation pending)~~ **— done 2026-08-27 and verified from GitHub's API: the rule requires the check `code-check`** |
| `.env.example` and the 5 Claude skills in the repo | Done — every clone gets them |
| Supabase test project `unretire-test` | Exists |

### Never touch these — they belong to other projects

- Stripe product **The Singapore Way (PDF)**
- Stripe webhook **the-singapore-way** to `thesingaporeway.com`
- Stripe webhook **upbeat-splendor** to `…amplifyapp.com` *(shows 100% errors — not ours)*
- Stripe products named **pkprobe** *(leftover test junk in the live account — harmless, leave alone)*

---

## PART 1A — 🔴 DO THIS FIRST · 2 minutes · live payments are affected

> **Superseded 2026-08-27 (Part 4B, L3):** the endpoint is back on `https://www.unretireproject.com/api/stripe/webhook`,
> which is live and verified. This section is kept for the record — nothing here is still to do.

I traced where your live Stripe webhook actually lands. It is configured to
`https://www.unretireproject.com/api/stripe/webhook`, ~~but that address is not connected to your site yet —~~
~~a request there gets redirected once and then hits a **GoDaddy "page not found"**~~ *(true on 2026-08-25; that address is live since 2026-08-27)*.

**What that means:** if a real customer pays today, Stripe cannot tell your site about it, so the customer
is charged and **does not get access**. (Checkout itself works fine — it is only the "tell the site" step
that is broken.)

- [x] **1A.1** Stripe → **live mode** (not Sandbox) → **Developers** → **Webhooks** → click
      **brilliant-splendor** → **Update details** → change the URL to exactly:
      ~~`https://unretire.vercel.app/api/stripe/webhook`~~ → Save. *(Done 2026-08-25; moved again to
      `https://www.unretireproject.com/api/stripe/webhook` on 2026-08-27 — Part 4B, L3.)*

> **Why this is safe:** editing the address keeps the same signing secret, so nothing in Vercel needs to
> change. You are touching one field on one destination. No other project is affected.

> ⚠ **Do not delete the `charming-dream` destination** (the half-a-life one) yet. It is still reachable and
> may be the only thing currently granting access to anyone who has paid. We remove it *after* 1A.1 is
> verified working.

- [x] **1A.2** Tell me when done — I will verify the endpoint responds correctly, and we can check Stripe's
      recent events together to see whether anyone paid without getting access.

---

## PART 1 — Stage 1 · MERGED — ~~stage gate in remediation (updated 2026-08-26)~~ stage gate STAGE APPROVED (owner-confirmed 2026-08-27; returned record to be pasted by the owner)

- [x] **1.1–1.3** Protection Bypass enabled ✓
- [x] **1.4** PR is **#1** — https://github.com/86400websites/unretire/pull/1 ✓ (I looked it up, no need to send it)
- [x] **1.5** ~~Re-run the Codex review with the prompt I give you, then **merge PR #1 yourself**.~~ Done 2026-08-26 — the per-PR review reached **APPROVE at round 9** and you merged PR #1 (merge commit `1309e01`) ✓
- [x] **1.6** *(closed 2026-08-27, S1.6 — all three of its actions completed on 2026-08-26; it had been
      left rendering as an open checkbox.)* The stage gate (Round 3, 2026-08-26) returned **STAGE NOT
      APPROVED** — 8 documentation findings, all fixed by sprint **S1.2** (branch
      `claude/s1.2-stage-remediation`, docs only). Your actions, in order:
      ~~(a) dispatch the S1.2 per-PR review; (b) merge the S1.2 PR on APPROVE; (c) dispatch stage-gate
      Round 4~~ — **all three done 2026-08-26**: S1.2 per-PR APPROVE (round 2) → PR #2 merged (`4c3d52e`)
      → Round 4 dispatched and returned **STAGE NOT APPROVED** (5 cumulative findings).
- [x] **1.7** ~~(added 2026-08-26) The Round-4 findings are being fixed by sprint S1.3…~~ **Done
      2026-08-26**: S1.3 per-PR APPROVE (round 2) → PR #3 merged (`ae78679`) → stage-gate **Round 5**
      dispatched and returned **STAGE NOT APPROVED** (1 Blocking + 2 Should-fix; 7 of 8 exit criteria
      VERIFIED).
- [x] **1.8** ~~(added 2026-08-26) The Round-5 findings are being fixed by sprint S1.4…~~ **Done
      2026-08-27**: S1.4 per-PR APPROVE (round 2) → PR #4 merged (`f61082c`) → stage-gate **Round 6**
      dispatched and returned **STAGE NOT APPROVED** (3 pinpoint findings; 7 of 9 exit criteria VERIFIED).
- [x] **1.9** ~~(added 2026-08-27) The Round-6 findings are being fixed by sprint S1.5…~~ **Done
      2026-08-27**: S1.5 per-PR **APPROVE on round 1** → PR #5 merged (`4c8228f`). That review also
      returned the complete 22-item enumeration now closed by S1.6.
- [x] **1.10** ~~(added 2026-08-27) Two decisions I need from you~~ — **both answered 2026-08-27: you
      chose to revert PRs #6/#7 wholesale and redo that work later through the normal process.** That
      resolved **D-15** (the disclaimers are back on the live pages, so the exposure is closed) and
      **D-16** (every contributor PR goes through the per-PR review, as WORKFLOW §6–§7 already says;
      reverted work needs no retroactive review record). Sprint **S1.7** performed the revert.
      *(Original text, struck for the record:)* ~~**Two decisions I need from you — neither blocks S1.6, both matter:**
      **(a) D-15 — unlabelled placeholder testimonials are live right now.** PR #7 removed the
      "these are placeholders" notes from the book and stories pages, but the four invented
      testimonials ("Reader name, former executive" …) are still on `/book`. Pick one: restore a
      one-line disclaimer, send me real attributions, or remove those four quotes. I will not change
      `src/` until you choose.
      **(b) D-16 — teammate PRs bypassed the review chain.** PRs #6 and #7 merged straight to `master`
      with no independent review. Until S2.1's CI exists, that review is the *only* live gate. Tell me
      whether every contributor's PR goes through it (recommended) or whether small content edits get a
      recorded exception — and whether those two PRs should get a retroactive review record.~~
- [x] **1.11** ~~(updated 2026-08-27) Two stacked PRs, merged in order.~~ **Done 2026-08-27:** S1.6 merged as PR #8 (`8062cbe`) — ⚠ before its review, which then ran post-merge and returned REQUEST CHANGES (**D-17**); S1.7 merged as PR #9 (`87e89c6`) after per-PR **APPROVE**. *(Original text, struck:)* ~~Your actions:
      (a) dispatch the S1.6 per-PR review brief `docs/code-reviews/S1.6-current-state-truth-pass-review.md`
      (PR open, head `692ed9d`) and **merge S1.6** on APPROVE;
      (b) dispatch the S1.7 per-PR review brief
      `docs/code-reviews/S1.7-revert-out-of-chain-changes-review.md` and **merge S1.7** on APPROVE — this
      is the revert, so `src/` returns to the last reviewed baseline;
      (c) dispatch stage-gate **Round 7** — `docs/code-reviews/S1-stage-review.md`, re-pinned per its
      Round 7 stub. **S2.1 starts only after Round 7 returns STAGE APPROVED.**
      *(The two teammate branches `feat/remove-life` and `feat/remove-2` were deleted from the remote at
      your request — their commits remain in `master`'s history, so nothing is lost.)*~~
- [ ] **1.12** ~~(added 2026-08-27) **The last two steps before Stage 2.**~~ **(updated 2026-08-27) Both
      steps are done — two review records still need to be pasted into the repo.**
      (a) ~~Dispatch the S1.8 per-PR review brief `docs/code-reviews/S1.8-state-sync-round7-repin-review.md`
      and **merge S1.8** on APPROVE — it closes the last Should-fix and re-pins the stage brief.~~
      **Done 2026-08-27:** S1.8 merged as **PR #10** (`9d838da`). You confirmed on 2026-08-27 that Codex
      **APPROVED** it. Please paste the returned review into
      `docs/code-reviews/S1.8-state-sync-round7-repin-review.md` so the record is complete.
      (b) ~~Dispatch stage-gate **Round 7** — `docs/code-reviews/S1-stage-review.md`, already pinned to
      `0983ad5..87e89c6` and dispatch-ready. **Two things that round must disposition, both disclosed in
      the brief:** the PR #8 merge-before-review deviation (**D-17** — you choose whether to accept it as a
      recorded deviation with its compensating controls), and the reverted out-of-chain commits.
      **S2.1 starts only after Round 7 returns STAGE APPROVED.**~~
      **Round 7 returned STAGE APPROVED** (you told me 2026-08-27; returned record to be pasted by the owner). Please
      paste the reviewer's returned record into the Round 7 stub in `docs/code-reviews/S1-stage-review.md`.
      Until it is filed I cannot read how the round dispositioned **D-17**, so D-17 stays open with a dated
      note. On your word, Stage 1 is closed and Stage 2 has started with **S2.1** (Part 1B).
  *(Superseded detail of items 1.7–1.9, preserved struck for the record — **not open actions**:)*
  ~~(added 2026-08-27, item 1.9) The Round-6 findings are being fixed by sprint **S1.5**
      (`claude/s1.5-stage-remediation-4`). Your actions, in order:
      (a) when the S1.5 PR is open and its Preview built, dispatch the per-PR review brief
      `docs/code-reviews/S1.5-stage-remediation-4-review.md`;
      (b) **merge the S1.5 PR** on APPROVE;
      (c) dispatch stage-gate **Round 7** — `docs/code-reviews/S1-stage-review.md`, re-pinned per its
      Round 7 stub. **S2.1 starts only after Round 7 returns STAGE APPROVED.**~~
  ~~(added 2026-08-26) The Round-5 findings are being fixed by sprint **S1.4**
      (`claude/s1.4-stage-remediation-3`). Your actions, in order:
      (a) when the S1.4 PR is open and its Preview built, dispatch the per-PR review brief
      `docs/code-reviews/S1.4-stage-remediation-3-review.md`;
      (b) **merge the S1.4 PR** on APPROVE;
      (c) dispatch stage-gate **Round 6** — `docs/code-reviews/S1-stage-review.md`, re-pinned per its
      Round 6 stub. **S2.1 starts only after Round 6 returns STAGE APPROVED.**
      *(Original 1.7 text, preserved struck for the record:)* ~~The Round-4 findings are being fixed by
      sprint **S1.3** (`claude/s1.3-stage-remediation-2`). Your actions, in order: (a) when the S1.3 PR is
      open and its Preview built, dispatch the per-PR review brief
      `docs/code-reviews/S1.3-stage-remediation-2-review.md`; (b) merge the S1.3 PR on APPROVE; (c)
      dispatch stage-gate Round 5 — `docs/code-reviews/S1-stage-review.md`, re-pinned per its Round 5 stub
      (same merge-base, new head = the S1.3 merge commit). S2.1 starts only after Round 5 returns STAGE
      APPROVED~~ (the standing reminder stays true: during S2.1 you add the required **"Code Check"**
      status to the existing `master` protection rule — the PR-before-merge half is already enabled,
      confirmed 2026-08-26).~~

---

## PART 1B — Stage 2 · S2.1 Code Check (added 2026-08-27)

Sprint **S2.1** was built on branch `claude/s2.1-code-check-ci` and **merged on 2026-08-27 as PR #11** after the
Codex review approved it. It adds the automatic **"Code Check"** that runs on every pull request — typecheck, lint, formatting
check, build and a dependency-vulnerability audit (plus unit tests, once they exist). The check **runs** on every PR ~~, but nothing **requires** it until you add it to the `master`
protection rule — and only you can do that~~ **and, since 2026-08-27, is a required status: a red PR cannot be
merged**. ~~Until then a red PR can still be merged by hand, so the gate
counts as pending until you confirm it locks.~~ **You did that on 2026-08-27: the `master` ruleset now requires
the `code-check` status (I confirmed it from GitHub's own API), so a red PR cannot be merged. The gate is closed.**

- [x] **1B.1** *(done 2026-08-27 — PR #11)* GitHub → **Pull requests** → **New pull request** → base `master`, compare
      `claude/s2.1-code-check-ci` → title suggestion: **"S2.1 — Code Check CI"** → Create.
- [x] **1B.2** *(done 2026-08-27 — green at `3f695a7`, run 33063383071, after the first runs failed at `actions/setup-node`: pnpm 11 needs Node 22.13+ and the workflow pinned Node 20; fixed by pinning Node 24)* On the PR's **Checks** tab, wait for **"Code Check"** to appear and go green. *(It should —
      I ran the same checks locally at the branch head and every one passed.)*
- [x] **1B.3** *(received 2026-08-27 — PR #11; Preview https://unretire-git-claude-s21-code-check-ci-86400-s-projects.vercel.app)* Send me the **PR number** and the **Preview URL**.
- [x] **1B.4** ✅ **DONE 2026-08-27 — and I confirmed it from GitHub's own API, so this is fact, not assumption:** the `master` rule now requires the check `code-check`, with "Require branches to be up to date" left off exactly as recommended. **A red PR can no longer be merged.** *(Original instruction, kept for the record:)* ~~This is the one open item~~ — and your screenshot of 2026-08-27 showed exactly where to do it.
      Your protection is a **Ruleset** called **"Protect master"** (not the older "branch protection rule"
      screen), and it is already **Active** with an **empty bypass list** — so nobody, including you, can
      slip past it. Three of its rules are on: *Restrict deletions*, *Require a pull request before
      merging*, *Block force pushes*. The one that is off is the one we need:

      GitHub → **Settings** → **Rules** → **Rulesets** → **Protect master** → scroll to **Branch rules** →
      1. tick **"Require status checks to pass"**;
      2. a panel opens under it — click **"+ Add checks"** (or the search box), type **Code Check**, and
         **select it** so it is listed;
      3. leave **"Require branches to be up to date before merging"** **unticked** *(optional and stricter:
         it forces every PR to re-run against the newest `master` before it can merge — useful on a busy
         repo, needless churn on this one; not part of the `docs/TECHNICAL-INTEGRITY.md` spec)*;
      4. click **Save changes** at the bottom.

      **Do not tick anything else** on that page — the other rules (linear history, signed commits,
      deployments, code scanning, code quality, coverage, Copilot review) are outside what this project
      needs, and each one adds a way for a PR to get stuck.
- [x] **1B.5** ✅ **Effectively done 2026-08-27** — PR #12 ran `code-check`, it concluded **success**, and the merge was gated behind it. If you noticed the merge button greyed out before the tick appeared, that was the gate working. *(Original:)* Open any later PR and confirm the **merge button stays locked** until "Code Check" passes.
      Tell me — an unverified gate is the same as no gate.

> **Nothing here touches Vercel, Stripe or Supabase.** This is GitHub only, and no secret is involved.

---

## PART 2 — Supabase login links · REVIEWED

### 2A — Production (`unretire-prod`) — two entries to REMOVE

Site URL `https://www.unretireproject.com` ✓ and 7 redirect URLs. Five are right. Two should go:

- [x] **2.7** Delete `https://half-a-life.vercel.app/**` — I checked it: that address serves a **different
      website** ("Half a Life"), which you confirmed is now a separate repo. Any address on this list is
      allowed to receive a login token, so leaving someone else's site on it is a needless risk.
- [x] **2.8** Delete `https://*-86400websites.vercel.app/**` — an old Vercel account name. Yours is now
      `86400-s-projects`, which is already on the list. *(If you still use that older account for this
      project, tell me and we keep it.)*

- [x] **2.9** ⚠ ~~Change **Site URL** to `https://unretire.vercel.app` for now. Your custom domain is not~~
      ~~live yet (see Part 4) — it currently shows a GoDaddy "Launching Soon" page. We switch Site URL to~~
      ~~the real domain on the day DNS goes live.~~ **Keep all the unretireproject.com entries in the redirect
      list** — they cost nothing and will be needed. *(Switched back to `https://www.unretireproject.com`
      on 2026-08-27 — Part 4B, L2. The redirect list was left unchanged.)*

> ✓ Keep these five: `www.unretireproject.com/**`, `unretireproject.com/**`,
> `*-86400-s-projects.vercel.app/**`, `unretire.vercel.app/**`, `localhost:3000/**`

### 2B — Test (`unretire-test`) — ✅ perfect, nothing to do

Site URL `http://localhost:3000` with `localhost:3000/**` and `*-86400-s-projects.vercel.app/**`.
Exactly right — minimal and correct.

---

## PART 3 — Preview separation

### 3A — Please confirm two things

I cannot check this from outside (the Preview is password-protected, and this particular setting never
reaches the public page), so I need you to verify:

- [x] **3.10** In Vercel → Environment Variables, use the **All Environments** dropdown → pick **Preview**.
      Confirm `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`
      all appear. Then switch it to **Production** and confirm they appear there too. Send me a screenshot
      of each.
- [x] **3.11** ⚠ Change the two `NEXT_PUBLIC_…` ones from **Secret** to **Config**. You saved them as
      Secret, which makes them permanently unreadable — so neither of us can ever check they hold the right
      value. Delete each and re-add with Type **Config**. *(They are a web address and a restricted key —
      both are meant to be public. This is exactly what Vercel's red warning is telling you.)*
- [x] **3.12** After any variable change, Vercel → **Deployments** → find the newest Preview → **Redeploy**.
      Environment values are baked in at build time; without a redeploy nothing actually changes.

### 3B — Stripe test setup · your webhook question answered

**You were right to worry.** A Preview address contains the branch name, so it changes every sprint and any
webhook pointed at it would break. The fix is a permanent branch that always has the same address:

- [x] **3.13** GitHub → **Branches** → **New branch** → name it `staging`, from `master`.
      That gives you one address that never changes:
      `https://unretire-git-staging-86400-s-projects.vercel.app`
- [x] **3.14** Sandbox → **Developers** → **Webhooks** → **Add destination**:
  - Destination type: **Webhook endpoint**
  - URL: `https://unretire-git-staging-86400-s-projects.vercel.app/api/stripe/webhook`
  - API version: leave as shown (`2026-06-24.dahlia` matches our code)
  - Events: **Selected events** → tick `checkout.session.completed` and `customer.subscription.deleted`
  - Save → copy the **Signing secret** (`whsec_…`)

> **Set this up once and it works forever.** All future testing runs against the `staging` branch, so the
> webhook address never changes again — whatever sprint or branch we happen to be on.

- [x] **3.15** ✅ **Yes — you only add the Preview ones.** Your four Stripe variables are already scoped
      **Production only**, which is correct. Do not touch them. Just **Add New** these four, each ticked
      **Preview only**, Type **Secret**:

| Name | Value comes from |
|---|---|
| `STRIPE_SECRET_KEY` | Sandbox → Developers → API keys → Secret key (`sk_test_…`) |
| `STRIPE_PRICE_COURSE` | Sandbox → **UnRetire — Course (Test)** → price ID |
| `STRIPE_PRICE_PREMIUM` | Sandbox → **UnRetire — Premium (Test)** → price ID |
| `STRIPE_WEBHOOK_SECRET` | step 3.14 |

---

## PART 4 — Domain

- [x] **4.3** ~~⚠ **Your domain is not live yet.** I checked both `unretireproject.com` and
      `www.unretireproject.com` — both return a **GoDaddy "Launching Soon" parking page**, not your site.
      Adding it in Vercel is only half the job; the **DNS records at GoDaddy must point to Vercel**.
      Vercel → **Settings** → **Domains** → click your domain → it shows the exact records to create.
      Copy those into GoDaddy → DNS. Then tell me and I will verify it end to end.~~ **Done 2026-08-27 —
      DNS is live.** `https://www.unretireproject.com` serves your site (from Vercel), and
      `https://unretireproject.com` (no www) redirects to it. I verified the domain and the webhook endpoint (the
      login-link proof is still owed — see L5). *(The domain itself
      is still registered at GoDaddy — only the DNS moved.)*
- [x] **4.4** ~~Until DNS is done, set `NEXT_PUBLIC_SITE_URL` to `https://unretire.vercel.app`
      (Production, Type **Config**). Right now it points at the parking page. We switch it on launch day.~~
      **Superseded 2026-08-27 by L1 below** — `NEXT_PUBLIC_SITE_URL` now points at
      `https://www.unretireproject.com`.

> ~~**Your real live site today is `https://unretire.vercel.app`.** That is what customers reach, and it is
> working fine. Nothing is broken — the pretty address just is not connected yet.~~
> **(2026-08-27) Your live site is now `https://www.unretireproject.com`.** The `unretire.vercel.app`
> address still answers as a fallback.

- [x] **4.2** `half-a-life.vercel.app` — answered: separate repo now. I will handle removing its leftover
      live Stripe webhook carefully in a later sprint; **do not delete anything there yourself yet.**

---

## PART 4B — 🚀 THE DAY YOUR DOMAIN GOES LIVE

Save this. When DNS is done and `https://www.unretireproject.com` shows your site (not the GoDaddy page),
do exactly these five, in this order. **You do not touch any secret — every value here is a public address.**

**Update 2026-08-27: DNS went live and you completed all five steps that day. Kept below for the record.**

- [x] **L1** Vercel → Environment Variables → `NEXT_PUBLIC_SITE_URL` (Production) →
      change to `https://www.unretireproject.com` — **done 2026-08-27** *(no trailing slash — the live page
      now reports its own address as exactly `https://www.unretireproject.com`, which also closes the old
      trailing-slash issue)*
- [x] **L2** Supabase → **unretire-prod** → Authentication → URL Configuration →
      **Site URL** → change to `https://www.unretireproject.com` → Save — **done 2026-08-27**
      *(Leave the redirect list alone — `unretire.vercel.app/**` stays as a useful fallback.)*
- [x] **L3** Stripe → **live mode** → Webhooks → **brilliant-splendor** → Update details →
      Endpoint URL → `https://www.unretireproject.com/api/stripe/webhook` → Save — **done 2026-08-27**
      *(Signing secret is preserved, so no Vercel change is needed — same as last time.)*
- [x] **L4** Vercel → Deployments → newest **Production** deployment → **Redeploy** — **done 2026-08-27**
      *(the live page already shows the new address, which proves the redeploy picked it up)*
- [x] **L5** ~~Tell me. I verify the domain, the webhook endpoint and the login links end to end.~~
      **Verified 2026-08-27:** the domain is live; the webhook endpoint answers on the new address with the
      live secret in place (a deliberately wrong signature gets "Invalid signature" back); and the no-www
      address redirects to www. **Still to prove later (S2.5):** a real login/reset email whose link lands
      on `https://www.unretireproject.com` — that proof needs a delivered email and is scheduled for S2.5.

> **That's the whole list.** Your instinct was right — it is the Supabase URL and the Stripe webhook, plus
> the site-URL variable and a redeploy. Nothing else moves.
>
> **Nothing here touches the Sandbox setup.** Test webhooks keep pointing at the `staging` address forever;
> that is the entire reason we used a permanent branch.

---

## PART 1C — Stage 2 · S2.2 prep (added 2026-08-27)

~~Three of the five things I asked for are now settled, so only **two** are left for you.~~ ~~**Updated 2026-08-27: four of the five are settled — only **1C.2** (sign in to the two database tools) is left, and S2.2 is waiting on it.**~~ **Updated 2026-08-28: all five are settled — you signed in to the two database tools on 2026-08-27 (1C.2) and the preview-site look (1C.3) was withdrawn because my instruction was wrong; that check moves to S2.3 and needs nothing from you. There is nothing left for you in S2.2.** Nothing here needs code.

**Settled already — nothing to do:**
- ~~Create a Mailchimp test audience~~ — **cancelled by your decision (D-22)**: one live audience, shared. See the
  warning below.
- ~~Land a commit on `staging`~~ — **done 2026-08-27**: you authorised me once, and I fast-forwarded `staging` to
  match `master` (it was 86 commits behind). Vercel has built it — the address answers now instead of 404'ing.
  **We are keeping the `staging` branch permanently** — it is the address your Sandbox webhook points at.
- ~~Confirm `unretire-test` is not paused~~ — you confirmed it.

- [x] **1C.1 — Stripe Sandbox webhook: put the bypass in the URL.** ✅ **Done 2026-08-27 (owner-reported).** I cannot verify it from here — the endpoint answers `401 Protected deployment` to anyone without the secret, which is the point. It is proven the first time a Sandbox payment's `checkout.session.completed` shows **delivered** in Stripe's recent-deliveries list; that is proof **P6**, owed by S2.5. *(This is the one I explained badly. Here it is
      plainly.)* Your `staging` address sits behind Vercel's login page. I tested it: a request to
      `…/api/stripe/webhook` comes back **"401 Protected deployment"** — which is exactly what **Stripe** gets when it
      tries to tell your site a payment succeeded. Stripe cannot send the secret header that would get it past the
      login page; the only thing it can carry is the web address itself. So the secret goes **into the address**.
      1. Vercel → project `unretire` → **Settings** → **Deployment Protection** → **Protection Bypass for
         Automation** → copy the secret. *(It already exists — you created it on 2026-08-25.)*
      2. Stripe → **Sandbox** (not live) → **Developers** → **Webhooks** → **captivating-triumph** →
         **Update details** → set the Endpoint URL to exactly this, with the secret pasted where shown:
         `https://unretire-git-staging-86400-s-projects.vercel.app/api/stripe/webhook?x-vercel-protection-bypass=PASTE_THE_SECRET_HERE`
      3. While you are on that screen, confirm the subscribed events are exactly **`checkout.session.completed`**
         and **`customer.subscription.deleted`** — those are the only two the code handles
         (`src/app/api/stripe/webhook/route.ts:36,61`); anything else is ignored.
      4. Save, then tell me. I will verify the endpoint answers.
      > **Never paste that secret into chat.** It goes from the Vercel screen into the Stripe field, nowhere else.
      > *(Alternative if you would rather not put a secret in a URL: give the `staging` branch its own subdomain in
      > Vercel, which makes it publicly reachable with no bypass at all. That also makes a test copy of the site
      > public, so I did not recommend it — your call.)*

- [x] **1C.2 — Sign in to the two database tools.** ✅ **Done 2026-08-27.** Your terminal showed "Authentication successful" for both servers, `claude mcp list` shows both **Connected**, and I then ran the
      safety checks: the test database answered, a throw-away table was created and deleted there, and a write to
      the **live** database was **refused** ("cannot execute UPDATE in a read-only transaction") — the read-only
      guard works. **Nothing here is outstanding.**
      > *How this item evolved, for the record: it was first written as "not yet possible" (my sequencing error —
      > the servers do not exist until S2.2 creates `.mcp.json`), then as "ready now, S2.2 is waiting on it", and
      > was completed the same day. The instructions were: run `claude` in the project folder, then `/mcp`, and
      > sign in with your browser once **per server** — they live in **different Supabase organisations**, so
      > `supabase-test` → org **"Test Databases"** and `supabase-prod-readonly` → org **"86400"**; approve the
      > project when Claude Code asks. No key, no token — browser sign-in only.*
      > `supabase-prod-readonly` is **read-only by construction** — it cannot write to your live database even if
      > something tried. That is the exception you approved on 2026-08-25 (D-11).

- [x] **1C.3 — ~~One look at the preview site~~ WITHDRAWN 2026-08-27 — nothing to do.** My instruction was wrong: the database address is not in the page source — and, as I found on 2026-08-28 while building S2.3, it is not in the site's JavaScript either: the site talks to the database only from the server, so nothing you could open in a browser would ever show it. I cannot see it from here either — the preview sends my browser to the Vercel login. This check moves to **S2.3**, where the test robot carries the proper key to get past that login and proves it a better way: it logs in with a test account that exists only in the test database — if that login works on the preview, the preview is using the test database. *(Original text, kept for the record:)* I need to prove the
      preview build talks to the **test** database, not the live one, and the preview sits behind Vercel's login so I
      cannot look myself. Open https://unretire-git-claude-s22-environment-isolation-86400-s-projects.vercel.app (sign in to Vercel
      if asked), then press **Ctrl+U** to view the page source and **Ctrl+F** for `supabase.co`. Tell me the word that
      appears just before `.supabase.co` — it should be **`dtdadtggahjsrmevwvbu`** (the test project). If it says
      `hcjivvlwxltyiycfbttc` instead, stop and tell me — that would mean the preview is pointed at production.
      *(These are public identifiers, not secrets — fine to paste.)*

> ### ⚠ What one shared Mailchimp audience means, in writing
> You chose to keep a single live audience (**D-22**), which I have recorded. The consequence is permanent: **any
> form submitted on a preview build, or on my machine, adds a real subscriber to your real list** and can trigger
> your real welcome emails.
>
> **The house rules that keep it harmless are written out once — as D-22 rules 1 and 2a–2e in**
> **`docs/PROJECT-STATUS.md` §8.** That is the only copy on purpose: a rule restated in several places drifts out
> of agreement with itself, which is exactly what an independent review caught here twice. In plain terms they
> say that test signups use your own plus-tagged address and never an invented one, that each test cleans up
> after itself, that email tests run only in the full suite and never in the daily morning check, and that no
> test triggers a campaign send — but if those words and D-22 ever disagree, **D-22 wins**.

---

## PART 5 — Testing setup · S2.3 (opened 2026-08-28) — four small things, ~15 minutes

The test robot (Playwright) is built and waiting on the branch `claude/s2.3-playwright-harness`. Of the four
things it needed from you, **5.1, 5.2 and 5.3 are done** (2026-08-28) and you gave Commit/Push for the
branch, which is now pushed; **5.4 and 5.5 are done too — PR #16 is merged. Part 5 is complete apart from the close-out pull request (5.5 a).** Nothing here needs code, and none of it touches the live site or the
live database.

- [x] **5.1 — Three fake test accounts in the TEST database — DONE for you, 2026-08-28.** You asked me to create
      them through the database tool so they are certainly right, and I did: three accounts in **`unretire-test`**
      only (email-confirmed, one shared password, nothing in the live database — I checked it holds none of
      these addresses). They use your own mailbox with plus-tags, so nothing can ever bounce:
      `thefalafeltheory+ur-e2e-signed-in@gmail.com`, `thefalafeltheory+ur-e2e-course@gmail.com`,
      `thefalafeltheory+ur-e2e-premium@gmail.com`. If you would rather use a different mailbox, say so and I
      will recreate them.
- [x] **5.2 — Give the robot its keys, in GitHub only — DONE 2026-08-28** (your screenshot shows all five
      names; I never see the values). If `tests/e2e/.auth/FIXTURES.local.md` still exists, delete it now.
      *(Original instructions, kept for reference:)* Open the local file
      **`tests/e2e/.auth/FIXTURES.local.md`** in your editor — it is ignored by git and exists only on your
      machine — and copy its four values into GitHub → the `unretire` repository → Settings → Secrets and
      variables → Actions → **New repository secret**: `E2E_FIXTURE_PASSWORD`, `E2E_SIGNED_IN_EMAIL`,
      `E2E_COURSE_EMAIL`, `E2E_PREMIUM_EMAIL`. The fifth, `VERCEL_AUTOMATION_BYPASS_SECRET`, you copy from
      Vercel → project `unretire` → Settings → Deployment Protection → Protection Bypass for Automation (I can
      never see that one). **Then delete `FIXTURES.local.md`.** *(You asked for these in `.env.example`; that
      file is committed and placeholder-only, so real values can never go there — the hand-off file is the
      safe equivalent. `.env.example` already lists `VERCEL_AUTOMATION_BYPASS_SECRET`; adding the four `E2E_*` names as placeholders was blocked by your `.env*` permission rule, so they are documented here instead.)*
- [x] **5.3 — Two decisions — confirmed by you on 2026-08-28 ("Ok").** **D-23** — the robot runs from
      GitHub Actions, which is where the keys above live. **D-24** — after any test that signs an address up to
      Mailchimp, the robot archives that contact again automatically (the code for that comes later, in S5.1).
- [x] **5.4 — DONE 2026-08-28.** PR #16 is open; "E2E — Preview" went green on it — twice, in fact: once as
      the pull-request check and once because Vercel's own deployment also triggers it. Proof P1 is closed:
      the preview is using the test database. *(Original instructions, kept for reference:)* Open
      https://github.com/86400websites/unretire/compare/master...claude/s2.3-playwright-harness?expand=1
      → *Create pull request* (title: `S2.3 — Playwright harness`). The **"E2E — Preview"** check appears on
      the PR within a minute, waits for Vercel to finish the preview, then tests it — there is no button to
      press. Green on all five lines = the preview is proven to use the test database (proof P1) and the robot
      is alive. Tell me the PR number and whether it went green; if it is red, send me the link and I will read
      it. *(The manual "Run workflow" button only starts working after this file reaches `master` — GitHub's
      rule, not ours.)*
- [x] **5.5 — DONE 2026-08-28.** Round 3 came back **APPROVE** with no findings and you merged PR #16. *(History: Round 1 — four findings, all fixed the same day; Round 2 — two more, one real: a Production deployment address could have passed the address check — both fixed.)* Two tiny things remain: **(a)** give me Commit/Push YES for the close-out branch `claude/s2.3-close-out` and merge its docs-only pull request (same as PR #15 last time); **(b)** delete `tests/e2e/.auth/FIXTURES.local.md` from your machine if it is still there. When I tell you the brief is pinned to the final head, run
      the Codex review from `docs/code-reviews/S2.3-playwright-harness-review.md` exactly as for S2.2, paste the
      returned record back to me, and merge only on **APPROVE**. After the merge, the "Run workflow" button for
      "E2E — Preview" also works from `master`, and I run the Production smoke (read-only).

Later: approving the feature list before any further test is written (S5.1); Sentry error alerts (S2.4)
come after the Launch Gate passes.

---

## PART 6 — Environment parity · S2.5 (opened 2026-08-28) — the proofs that turn "configured" into "verified"

Sprint S2.5 is built and waiting on the branch `claude/s2.5-environment-parity`. It does three things: copies the
**exact** definition of your live database tables into the test database (from a read-only capture — nothing is
typed by hand), writes down the login settings of both databases side by side, and then runs the test robot through
a real signup, two **sandbox** purchases and one newsletter signup on the preview site to prove each lands in the
test database / the Stripe sandbox / your one Mailchimp list — and nowhere else. **Nothing here touches the live
database or real money.** The first four items are needed before I can continue; the rest come as the sprint runs.

> **Status 2026-08-28 (same day):** 6.1 ✅ ("Yes please — but please also verify" → applied to `unretire-test` and
> verified line by line against production; an unauthorised role is refused), 6.2 ✅ ("ok yes" → `staging`
> fast-forwarded to `master`), 6.3 ✅ (`E2E_OWNER_MAILBOX` added; password confirmed > 8 characters), 6.4 ✅ (all
> screens read; the one mismatch — "Confirm email" — was switched OFF on the test project by you; two prod screens
> still welcome: *Providers → Email* detail and *Attack Protection*), 6.10 ✅ ("Ok"), 6.11 ✅ (deleted by me without
> opening it). ~~**Open: 6.5–6.9 (after the push and the PR) and the Commit/Push words for this branch.**~~
> **Later the same day:** Commit/Push YES ("Ok please proceed"); PR #18 opened; **6.5 ✅ — pressed twice: run #25 at
> `2958785` went 7/10 (two defects in my test code, fixed), run #28 at `d1b7d2f` went 10/10.** The robot bought the
> course and Premium in the Stripe Sandbox and the test database received both access rows; a test signup landed in
> the test database only; a password-reset e-mail was sent to your inbox (twice — once per run). ~~**Open: 6.6–6.9.**~~
> **2026-08-29 — Part 6 is complete except one deferred item.** 6.4 ✅ (the two missing live screens arrived; **P9**
> re-earned as PASS), 6.6 ✅ (all three reads), 6.7–6.9 ✅, 6.12 ✅ (secret rotated). 6.5 was pressed twice more —
> the last at the parity head `b3c9489` (run 33264100084, green 10/10) — and you archived every contact.
> **Open: only 6.13(b)** — rotate the three test accounts' password. **PR #18 merged 2026-08-29 (`ec6c7b7`), so this
> is now due.** Everything else in Part 6 is complete.
> ~~**Your next two actions are the review and the merge:** run the **Round 3** brief (Rounds 1 and 2 both returned
> REQUEST CHANGES; every finding is closed), send the record back, and merge PR #18 only on APPROVE.~~
> ✅ **Both done 2026-08-29: Round 3 returned APPROVE at reviewed head `34f01b9`, and you merged PR #18 as
> `ec6c7b7` and deleted the branch. The Production smoke passed.**

- [x] **6.1 — Say "yes" to building the test database from the captured files.** ✅ Done 2026-08-28. Two files,
      `supabase/migrations/0001_entitlements.sql` and `0002_book_downloads.sql`, are the live tables' definitions as
      read from `unretire-prod` on 2026-08-28. I will apply them to **`unretire-test` only** — never to the live
      database, which is where they came from. The plain-English records are `docs/database-changes/0001-entitlements.md`
      and `0002-book-downloads.md`. Two things I found while capturing, for your information (nothing to do): the
      live `status` column also allows a value `expired` that no document mentioned, and there is no database index on
      the subscription id (harmless at today's size; noted for S4.3).
- [x] **6.2 — Say "yes" to refreshing `staging` once more.** ✅ Done 2026-08-28 (your Stripe Sandbox webhook keeps the same address and bypass parameter; only the code behind it was refreshed). As on 2026-08-27, I fast-forward the `staging` branch to
      match `master` so the Sandbox webhook address runs the current code before any test payment. No code changes on
      it; it only mirrors what is already merged.
- [x] **6.3 — One new robot key, in GitHub only: `E2E_OWNER_MAILBOX`.** ✅ Done 2026-08-28 (no password of any kind was needed — only the address; the robot uses the S2.3 `E2E_FIXTURE_PASSWORD`, which you confirmed is longer than 8 characters). GitHub → the `unretire` repository → Settings →
      Secrets and variables → Actions → **New repository secret** → name `E2E_OWNER_MAILBOX`, value = your own bare
      mailbox address (the one the three test accounts use, without any `+tag`). The robot builds every test address
      from it with a plus-tag, so every test email lands in **your** inbox and nothing can ever bounce. Also confirm
      the shared test-account password is **at least 8 characters** (the signup form insists on it). *This is decision
      **D-25** — the parity tests run only when you press the button in 6.5, never on every pull request and never in
      the daily morning check.*
- [x] **6.4 — Read me the login settings of BOTH databases** — ~~⚠️ **re-opened 2026-08-29 (review Round 1, Finding 1): two screens of the LIVE database are still missing**, and the reviewer will not pass this proof (P9) on a table with empty cells.~~ *(Struck 2026-08-30: the screens arrived the same day it was re-opened; the clause below is the current state.)* ✅ **COMPLETE 2026-08-29.** Providers → Email and Attack Protection both received; **every setting matches the test database** (captcha off on both, leaked-password protection off on both, identical password and OTP rules). The parity table has no empty cell and proof P9 is PASS. Everything else was ✅ Done 2026-08-28 — recorded in `docs/ENVIRONMENT-PARITY.md` §5.3c. **One thing it found and you fixed the same day:** "Confirm email" was ON in the test database and OFF on the live one; you switched the test database to OFF, so both now behave the same way (the live database was never touched). Still welcome, not blocking: the live database's *Providers → Email* detail and *Attack Protection* screens. (Supabase → project → **Authentication**). Screenshots
      are perfect; none of these screens holds a secret (never send the API Keys page). For `unretire-prod` and then
      `unretire-test`: **URL Configuration** (the Site URL and the full Redirect URLs list); **Providers → Email**
      (is "Confirm email" on or off; secure email change; minimum password length; leaked-password protection);
      **Sign In / Providers** (which providers are enabled); **Rate Limits** (how many emails per hour); **Emails**
      (for the "Confirm signup" and "Reset password" templates, whether the link uses `{{ .ConfirmationURL }}` or
      `{{ .SiteURL }}` / `{{ .TokenHash }}`; and whether a custom SMTP provider is set — its name only); **Sessions**
      (JWT expiry, refresh-token rotation, OTP expiry). This becomes the written parity table the roadmap asks for.
- [x] **6.5 — Press the button (after 6.1–6.4 and after I tell you the branch is pushed).** ✅ Done 2026-08-28 — run #28 (`d1b7d2f`) green on all ten lines; run #25 before it was red on my code, not yours. **Pressed twice more since, both green 10/10 and both with no artefact uploaded: run #35 (`48b1ab2`) and — the last one, at the **parity head** — run #60 ([33264100084](https://github.com/86400websites/unretire/actions/runs/33264100084), `b3c9489`), whose contacts you archived. *(Corrected in the close-out: `b3c9489` is the **parity** head — the commit the last dispatch ran at. The **reviewed** head, the one the approval covers, is `34f01b9`.)* No further press is needed unless a review round changes a test file.** GitHub → Actions →
      "E2E — Preview" → **Run workflow** → *Use workflow from:* **`claude/s2.5-environment-parity`** → `sha` = the full
      commit id I give you → `parity` = **on** → Run. It takes about five minutes. Green on all ten lines = the proofs
      ran. Send me the link either way; if it is red, I will read it (a red caused by the test database's hourly email
      limit needs no change — we re-run the same commit an hour later).
- [x] **6.6 — Three inbox and Mailchimp reads (after 6.5).** ✅ (a) done 2026-08-28 — the reset link points back at the preview site (proof P3). ✅ (b) done 2026-08-29 — the contact profile you sent shows the tag **`starter-plan`**, First Name `E2E`, "Added via API"; with the robot's own `200 {success:true}` that proves the email-capture contract. ✅ **(c) done 2026-08-29** — the *Audience fields and merge tags* table arrived and **every tag the site sends exists on your audience, spelled exactly right** (`FNAME`, `WEAKEST`, `WEAKLOW`, `SCORE`, `BRIGHTEST` and the eight spoke fields). That was the last thing needed for the email-capture check, and it closes the risk that an assessment submission quietly loses data. **Re-supplied as text 2026-08-30 (review Round 2), and that paste is now the record.** The independent review caught that my earlier write-up of your screenshot contradicted itself, so you sent the screen again as copyable text; it is pasted unaltered into `docs/ENVIRONMENT-PARITY.md` §5.4 so any reviewer can check it without trusting my summary. It confirms every tag — and confirms your fields carry **named** tags rather than Mailchimp's numbered `MERGE<n>` defaults, which was the one way this could still have gone wrong. *(A separate list of **tag names** is still not required for data safety — Mailchimp creates a tag the first time it is used, so nothing is dropped. **One honest gap remains, and it is not a data risk:** a tag created under a name none of your Customer Journeys listens for would succeed silently and start no journey. That is an automation-wiring check for launch, tracked on the S5.1 list and on the launch checklist as part of Known issue 53 — **not something to do now, and this item stays ticked**: nothing about it is owed by S2.5.)* Those two close the last line of the email-capture check. ✅ **Archives done — Finding 3 closed** (~~all three~~ **all four** `ur-test-s25` contacts archived: three on 2026-08-29, and the fourth the same day after parity dispatch 4 — one per dispatch, matching the per-run ledger; D-22 rule 2b is met for every test run so far. *Corrected 2026-08-30: this line said "three" after dispatch 4 had added a fourth.*) *(Instruction kept for the next run:)* **archive the `ur-test-s25` contacts** (one per test run) — Audience → search `ur-test-s25` → select **all of them** → Actions → **Archive**. Our own rule D-22 (2b) says every email test cleans up after itself; while they sit there subscribed they can receive your real automations and count toward your contact billing. Tell me when they are archived and I record the date. **The review cannot be re-run until this is done.** (a) You will receive one or two emails from the test
      database (a signup confirmation if "Confirm email" is on; a password-reset for the signed-in test account). Click
      the link and tell me the **address at the top of the browser** on the page it lands on — it should start with the
      preview site's address (`https://unretire-git-claude-s25-…vercel.app`), never `www.unretireproject.com` and never
      `localhost`. A "page not found" there is expected (Known issue 2). If you would rather not click, copy the part of
      the link after `redirect_to=`. (b) Mailchimp → your audience → search **`ur-test-s25`**: tell me the tag and first
      name on the contact (expected: tag `starter-plan`, first name `E2E`), then **archive every match** (archive, not
      permanent delete — decision D-24). One such contact exists per button press — **two today:**
      `…+ur-test-s25-33196333939@…` and `…+ur-test-s25-33197903287@…`. (c) Send me the audience's list of
      merge fields and tags (Audience → Settings → Audience fields and *|MERGE|* tags; and the Tags page) — names only.
- [x] **6.7 — Two Stripe Sandbox reads (after 6.5).** ✅ Done 2026-08-28 — both payments Succeeded in the Sandbox; `captivating-triumph` delivered 2 events, 0 failed (proofs P4, P6). **⚠ See 6.12 — that webhook screenshot shows the bypass secret.** In the **Sandbox** (never live): (a) Payments — two new test
      payments (a $99 one-time and a $199/year subscription) from the test accounts, and **nothing new in live mode**;
      (b) Developers → Webhooks → `captivating-triumph` → recent deliveries — the `checkout.session.completed` event
      shows **200**. That 200 is proof P6.
- [x] **6.8 — One reset on the live site, for proof P13.** ✅ Done 2026-08-28 — the link landed on the live domain (proof P13). On https://www.unretireproject.com/forgot-password
      request a reset for **your own existing** account (do not create one). Open the email and tell me the address at
      the top of the browser after clicking (expected to start with `https://www.unretireproject.com/`; a "page not
      found" is expected — Known issue 2). If you have no account on the live site, tell me and this half waits for
      launch day.
- [x] **6.9 — Confirm nothing changed in Vercel's environment variables since 2026-08-28** ✅ "yes that's right" (proof P12 re-affirmed).
- [x] **6.12 — Required: rotate the Preview bypass secret** (Known issue 52). ✅ **DONE 2026-08-29 (owner-reported).** The old value that appeared in the webhook screenshot no longer opens anything. *(Instructions kept for the next time:)* The webhook screenshot you sent for
      6.7 shows the endpoint address with the secret inside it (it has to be in that address — Stripe cannot send it
      any other way), and that screenshot now lives in our chat history. It only opens preview builds (test database,
      Sandbox keys — never live data), so the damage is bounded — but our own rule (`docs/ENV-VARS-SAFETY.md`) is
      "rotate first", so please do it before the review rather than after. All three, in this order, or the robot
      goes red: (1) Vercel → project `unretire` → Settings → Deployment Protection → Protection Bypass for Automation
      → **regenerate**; (2) GitHub → Settings → Secrets and variables → Actions → edit
      `VERCEL_AUTOMATION_BYPASS_SECRET` with the new value; (3) Stripe **Sandbox** → Developers → Webhooks →
      `captivating-triumph` → Update details → put the new value after `?x-vercel-protection-bypass=`. Never paste it
      into chat again — the screens only. If you decide to postpone it, say so and I record that as your decision.
- [ ] **6.13 — The robot's own report was leaking the test password (Known issue 51) — two clean-ups.** My
      pre-review check found that the report file the robot uploads after every run lists each typing step with the
      text it typed — including the test accounts' password — and that upload has happened on every run since S2.3.
      Only people with access to **this** GitHub repository could download it, and it opens nothing but the three
      test accounts in the test database, but it should not exist. The robot no longer uploads that file (fixed on
      the branch, and proven by run 33253395067, which uploaded nothing at all).
      **(a) Deleting the old artefacts — NOT required; owner's decision 2026-08-29: leave them.** They expire by
      themselves on **2026-09-11** (14-day retention), they exist only in `86400websites/unretire` (artefacts are
      per-repository — nothing you do or don't do here can touch another repo's Playwright setup), and the rotation
      in (b) makes their contents worthless before then. The builder cannot delete them (no GitHub token here), and
      deleting them by hand is optional tidying, not a control.
      **(b) Rotate the three test accounts' password — the fix that actually closes it, and best done right after
      PR #18 merges** (doing it mid-review would make the next `E2E — Preview` run fail until the GitHub secret
      catches up). Two ways, your choice: **(i)** you do both halves — Supabase → `unretire-test` → SQL Editor →
      `update auth.users set encrypted_password = extensions.crypt('YOUR-NEW-PASSWORD', extensions.gen_salt('bf')) where email like 'thefalafeltheory+ur-e2e-%';`
      then GitHub → Secrets → `E2E_FIXTURE_PASSWORD` → the same value; or **(ii)** tell me and I set it through the
      database tool and hand it over in a gitignored local file exactly as in S2.3, and you paste it into the secret
      and delete the file. Either way, tell me when it is done and I record it.
- [x] **6.10 — Known issue 31 (Stripe API-version tidy-up) moves to S4.3.** ✅ "Ok" 2026-08-28 — recorded there.
- [x] **6.11 — Delete `tests/e2e/.auth/FIXTURES.local.md` from your machine.** ✅ Deleted by me on 2026-08-28 at
      your request, without opening it.

Also needed from you, as every sprint: the **Commit / Push** decision for this branch, then the pull request, then
the Codex review from `docs/code-reviews/S2.5-environment-parity-review.md` once I pin the brief.

---

## PART 7 — Clean up the Stripe **sandbox** subscriptions · S5.1b (added 2026-09-01) · ~10 minutes

**This is Known issue 34.** Every test run that buys Premium leaves a **live sandbox subscription**
behind. **Five** have accumulated (the fifth was created by the launch-gate run on 2026-09-01). They are
all in the **Sandbox account** — no real money, no real customer — but they are set to renew yearly on a
test card, so left alone they will start generating failed-renewal noise in a dashboard you will be
relying on to spot real problems.

> **You cannot break anything real here.** The sandbox is a **separate Stripe account**
> (`acct_1TsJbSFWySZWCfsj`), not a test toggle inside your live one. Nothing in this section can touch a
> real customer, a real payment, or your live products. If a screen ever shows **The Singapore Way**, or the
> webhook **brilliant-splendor**, you are in the LIVE account — back out and switch accounts.

### Do this AFTER the launch-gate test run, not before

The test run needs those subscriptions to exist. **Wait until I tell you the S5.1b run is finished**, then
do this. It is not urgent and it does not block launch.

### 7.1 — Turn the sandbox webhook off first ⚠️ do not skip this step

- [ ] **7.1** In the **Sandbox** account → **Developers → Webhooks** → click the endpoint named
      **`captivating-triumph`** → **Disable**.

**Why this step exists, in plain English.** When you cancel a subscription, Stripe *announces* it to our
website. Our website looks up which customer it belongs to — and for three of these four subscriptions
the answer is "nobody any more", because a later test replaced them. Our code treats "I should cancel
someone's access but I can't find them" as *a problem worth shouting about*, so it returns an error and
Stripe keeps re-announcing it for about three days. Nothing breaks, but your webhook log fills with red
that looks exactly like a real fault — and the next time something genuinely goes wrong, that red is what
you will have to read past. Switching the endpoint off for ten minutes avoids the whole thing.

It also means the test accounts keep working afterwards, which we want.

### 7.2 — Cancel the four subscriptions

- [ ] **7.2** Still in the **Sandbox** account → **Billing → Subscriptions**. Set the filter to **Active**.

You are looking for subscriptions billed to **`thefalafeltheory+ur-e2e-premium@gmail.com`** — the test
buyer. Expect up to **five**, all "(Un)Retire Premium, $199.00 / year":

| Created | How to recognise it |
|---|---|
| 2026-08-28, ~18:09 | the oldest one |
| 2026-08-31, ~16:34 | |
| 2026-08-31, later | |
| 2026-08-31, 17:28 | `sub_1UAYzxFWySZWCfsjPfRnbY3J` |
| **2026-09-01, 11:05** | **`sub_1UApVPFWySZWCfsjQOaGd7ff`** — created by the launch-gate run; customer `cus_VBBtRmCILCXVSy`. **This is the one the test accounts currently point at**, so cancel it last |

For **each** one: open it → **Actions** (top right) → **Cancel subscription** → choose **Immediately** →
confirm. Do this for **all** of them, including the last.

- [ ] **7.2a** All five cancelled.

**Leave these alone:**

- The **Course** payments ($99). Those are one-time payments, not subscriptions — there is nothing to
  cancel, and refunding them would prove nothing. There is no "Subscriptions" entry for them at all.
- The **six older payments** from the guest-preview era. Same reason — payments, not subscriptions.
- The **products and prices** (`Course (Test)`, `Premium (Test)`). The test suite needs them.
- Anything labelled **"Delete all test data"** — that would wipe the products too. Do not use it.

### 7.3 — Turn the webhook back on

- [ ] **7.3** **Developers → Webhooks → `captivating-triumph` → Enable.** Confirm it shows **Enabled**.

This matters: with it off, a future test purchase would complete at Stripe and never grant access, and
the test suite would report a failure that has nothing to do with the website.

### 7.4 — Tell me when it is done

- [ ] **7.4** Just say "sandbox cleaned". I will record it against Known issue 34 and confirm the test
      database is still in the state the suite expects.

### What to expect afterwards

- **The test accounts keep their access.** Because the webhook was off, our test database never heard
  about the cancellations, so the Premium test account still shows as entitled and the everyday test suite
  keeps passing. That is intended.
- **The next full payment test run needs a reset anyway.** Before any future `parity: on` run, both test
  entitlement rows get cleared so the run can buy for real — that was already the documented procedure.
- **This will recur.** Every future payment test run leaves one more sandbox subscription. Worth repeating
  this section after any run that buys Premium — it takes two minutes once you have done it once.

### The live account — nothing to cancel, one thing to remember

There is **no live subscription** and there has been **no live payment**. The only live object waiting on
you is the **100%-off coupon** you created for the launch test purchase. When you run that test after
launch (`MN-003`), the checklist reminds you to **deactivate the coupon immediately afterwards** and to
delete the $0 subscription it creates — a 100%-off subscription collects no card, so it is guaranteed to
fail its first real renewal. That is the *original* meaning of Known issue 34 and it is still open.

⚠️ One honest note on that test: a 100%-off checkout proves the *wiring* (session → webhook → access
granted) but it is **not a real payment** — no card is charged, so it does not exercise the card form,
3-D Secure, capture, receipts, or payout. `docs/ENVIRONMENT-PARITY.md` §6 C14 recommends a temporary
**$1 real charge, then refunded**, as the stronger check. Your call which one you run.

---

## PART 8 — 🚀 Launch sprint S5.2 · the morning check and the last checklist lines (added 2026-09-04) · ~15 minutes of clicks + a few decisions

> Everything a builder can do is done in the branch `claude/s5.2-launch` (~~uncommitted until you say so~~
> **committed and pushed 2026-09-04 on your authorisation**).
> The site is live and was checked line by line on 3 September — `docs/test-reports/2026-09-03-launch-report.md`
> is the plain-English write-up. What is left needs **your** hands: a few GitHub clicks, two decisions, and the
> manual checks only a real person with a real inbox and a real phone can do. **Nothing here is a site defect.**
>
> **✅ ANSWERED 2026-09-04 — 8.1 Approved · 8.2 Done · 8.3 Done · 8.4 Yes proceed · 8.5 declined (D-37).**
> Your words: *"8.1 Approved / 8.2 Done / 8.3 Done / 8.4 Yes proceed / 8.5 No need please - dont want to waste
> time, if we are all set then lets proceed further no need to fail deliberately at this moment now"*.
> Items 8.6–8.9 stay open and are not urgent. The one thing still to decide is **D-38**, the independent review
> — see the note under 8.4.

### 8.1 Approve the seven morning tests · 1 minute

The morning check re-runs these against the live site every day at 07:00 IST and e-mails you only if one fails.
All seven are read-only — no signup, no purchase, no form, no e-mail. Reply **"approved"**, or strike any you
do not want:

1. The home page loads with no browser errors (the existing smoke test)
2. Home, `/premium` and `/learn/course` still show $99 and $199 (PG-005)
3. A visitor who has not paid sees ten locked modules and a Buy button (PG-009)
4. The live response carries every required security header (PR-005)
5. A stranger asking for any worksheet is refused with 403 (AC-012)
6. `/account` sends a stranger to `/login` (AC-010)
7. `sitemap.xml`, `robots.txt` and the Google verification file answer on the www host, and nothing says `noindex` (SEO)

- [x] **8.1** Reply in writing: "approved" (or your edits). Your reply is the approval the acceptance criterion requires. — ✅ **"8.1 Approved", 2026-09-04.** All seven, unedited. That is the written owner approval the S5.2 acceptance criterion requires, and it is what makes the set "owner-approved" in `docs/FEATURE-LIST.md`.

### 8.2 Two repository variables · 2 minutes · no secrets

GitHub → the `unretire` repo → **Settings → Secrets and variables → Actions → Variables** tab → **New repository variable**:

- [x] **8.2a** Name `PRODUCTION_URL` · Value `https://www.unretireproject.com` (exactly that — no trailing slash; the harness accepts no other host for a morning run) — ✅ done 2026-09-04, and **verified from the GitHub API**: the stored value is an exact match, so `resolveTarget()` accepts it. Simulated with the real value under `E2E_MORNING=1 CI=1`: target accepted, 14 tests select.
- [x] **8.2b** Name `MORNING_CHECK_ENABLED` · Value `true` — ✅ done 2026-09-04, verified from the API.

That is all. No test account, no password, no secret — the seven tests are anonymous by design, so the template's
`MORNING_TEST_EMAIL` / `MORNING_TEST_PASSWORD` secrets are **not** needed and are not referenced by the workflow.

### 8.3 Make sure the failure e-mail can reach you · 1 minute

- [x] **8.3** GitHub → your avatar → **Settings → Notifications → Actions**: tick **"Only notify for failed workflows"** and make sure e-mail is a channel. — ✅ done 2026-09-04 (owner-confirmed). Note that this is the *setting*; whether an e-mail actually lands is what 8.5 would have proven, and 8.5 was declined — see **D-37**.

### 8.4 Authorise the branch · then I do the rest

- [x] **8.4** Reply **"Commit: YES, Push: YES for `claude/s5.2-launch`"**. I then commit, push, open the PR, dispatch **Morning Check** from the branch (Actions → Morning Check → Run workflow → branch `claude/s5.2-launch`; expect 14 passed), pin the review brief to the head, and hand you the review prompt. You merge on APPROVE; the schedule then fires at 01:30 UTC (07:00 IST) and I report the first scheduled run — that closes S5.2 and the five-stage plan. — ✅ **"8.4 Yes proceed", 2026-09-04.** Committed and pushed; PR open.

> **One correction you should have before you merge — decision D-38.** You asked whether the independent
> review can be skipped "since we did not changed anything in codes". Not quite: this branch changes **no
> `src/` file**, so no page, route or behaviour a visitor can reach is touched — but it is **not**
> documentation-only. It rewrites the test harness's target rule, adds three test files, and changes a CI
> workflow. That rule is the thing that decides **where the Vercel bypass secret may be sent**, and the
> workflow is a scheduled job that will hit the live site every day. Skipping the review is your call and
> there is precedent for it (S5.1a was waived for a zero-`src/` branch; D-31 waived S4.5c), but if you do,
> it gets recorded as a **waiver**, not as a passed review. My recommendation is to run it: the brief is
> already written, and the last two reviews each caught something I had missed.

### ~~8.5 Verify the failure e-mail once · after merge · 3 minutes~~ — DECLINED 2026-09-04 (D-37)

~~An alert channel that has never fired is the same as no alert channel. The safe way to test it needs no code change:~~

- [ ] ~~**8.5a** Temporarily set `PRODUCTION_URL` to `https://unretireproject.com` (the apex — the harness refuses it), run **Morning Check** manually from the Actions tab, and watch it go red.~~
- [ ] ~~**8.5b** Confirm the failure e-mail arrived, then set `PRODUCTION_URL` back to `https://www.unretireproject.com` and run it once more — green.~~

**Your call, recorded as D-37:** *"no need to fail deliberately at this moment now"*. What that means in
practice, stated plainly rather than buried: the whole design is **silence means green**, so if the
notification does not actually reach you, a genuine failure looks exactly like a healthy day. You have set the
setting (8.3), you can see every run in the Actions tab, and the two-minute test stays available in
`docs/POST-LAUNCH-BACKLOG.md` whenever you want it. Revisit the moment a run goes red and no e-mail arrives.

### 8.6 Two decisions to record · `docs/PROJECT-STATUS.md` §8

- [ ] **8.6a — D-35 · the one number that means "this worked".** My proposal: *paid enrollments per month* (course + Premium), read from the live Stripe dashboard and cross-checked as active rows in the `entitlements` table. You add the target and the window. Accept, or name your own.
- [ ] **8.6b — D-36 · six pre-launch lines that are open, none a site defect** (each is also a Parked row in `docs/POST-LAUNCH-BACKLOG.md`): (a) the QA checklist was never run in full on `master`; (b) no database-restore rehearsal was ever done; (c) images/alt text not audited; (d) page speed not measured; (e) no uptime monitor and no recorded domain-renewal alert; (f) whether the YouTube embeds need a cookie-consent gate for your audience. For each: **accept for now** (I record the date), or **schedule** (a/c/d = Sprint S4.1; b/e = a small ops sprint; f = your call).

### 8.7 The manual checks only you can do · when convenient

- [ ] **8.7a** Send one real message through the contact form from an **outside** address; confirm it lands in your inbox (not spam) **and** in the Formspree dashboard (IN-004 / MN-002).
- [ ] **8.7b** On the live site: request a password reset for your account and confirm the link in the e-mail starts with `https://www.unretireproject.com/` (mind the 2-per-hour cap, D-33).
- [ ] **8.7c** Phone pass: home, `/learn/course`, and one blog article on your iPhone — anything off?
- [ ] **8.7d** Tell me whether the 2 September **Course** purchase was a real $99 charge (charge ID from the Stripe dashboard) — that satisfies the "one real non-zero purchase" line; if both were $0 codes, the line stays open until a $1-and-refund test.
- [ ] **8.7e** Stripe live dashboard: `charges_enabled` / `payouts_enabled` on, nothing in "requirements due", payout bank verified; and on the `brilliant-splendor` webhook, both `checkout.session.completed` and `customer.subscription.deleted` ticked.
- [ ] **8.7f** One real `/assess` (Wheel of Life) submission from your own address, then check in Mailchimp that the scores landed in the merge fields and the `wheel-of-life` tag started the journey (Known issue 53); archive the contact afterwards.
- [ ] **8.7g** The client's written launch sign-off, dated — or confirm that your 1 September instruction stands as it.

### 8.8 Housekeeping

- [ ] **8.8** **Pull request #30** (`feat/live-9` → `master`, title "description") is open with **zero files changed**. Close it, or tell me what it is for.
- [ ] **8.9** Known issue 59: apply the `FREE` code on the **Course** checkout once (no need to complete) and tell me whether Stripe accepts it — MN-003 depends on it.

---

## PART 9 — Webinar funnel · S6.1 (added 2026-11-14) · about 80 minutes of yours, in three sittings

> **⛔ Retired on 2026-12-14 (S6.3). Nothing in this part is left to do. Go to Part 11.**

> The funnel is being built in the branch `claude/s6.1-webinar-funnel`: one page (`/conversation`) with two
> forms, the Mailchimp tags, three Segments, seven email drafts, and a tag that keeps buyers out of the last two
> sales emails. **It is switched off on the live site** until you give it a start date. Every click you need is
> in **`docs/WEBINAR-FUNNEL.md`** ("the runbook"). This part is only the order. Do the items **in order**.
> Nothing here needs code.
>
> **✅ ANSWERED 2026-11-13 — Gate 0 and Gate A.** Your words: *"all recommended - except for: 9. Its fine - dont
> worry about the email content - they will bechnaged later to fit the actual webinar 10. same 11. same (for
> offer) 12. ok no worries - and theres less chances that they will use different emails right? so lets not
> complicate 13. yes mailchimp default rest recommended"*, and on the Vercel values: *"if they are essential
> then I have no issues - I'll add the details then redeploy"*. Recorded in `docs/PROJECT-STATUS.md` §8:
> **D-40** (the whole-stage review is waived; a review of pull requests #35 and #37–#42 is on the backlog),
> **D-43** (the Mailchimp job may run on the pull request), **D-44** (the join address is public), **D-46** (I go
> from one step to the next without waiting; every other stop stays), **D-47** (one update of the test copy of
> the site after the merge), **D-48** (the privacy sentences — 9.1e below), **D-49** (three screenshots from my
> machine), **D-50** (S5.2's records closed out here) and **D-51** (Commit and Push).
>
> **One thing I read into your reply — tell me if it is wrong (D-51).** You were asked "Commit: YES or NO, and
> Push: YES or NO" and did not answer it by name. I read *"rest recommended"* as **Commit: YES and Push: YES, to
> this branch only**. If you meant otherwise, say so and I stop.

### 9.1 Already done · nothing to do

- [x] **9.1a** The two GitHub secrets `MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID` — ✅ added by you, 2026-11-13. ~~*(I cannot list secret names with my access; the first "Webinar Funnel" run on the pull request is what proves them — D-43.)*~~ **Proved 2026-11-14:** both names are listed, and the "Webinar Funnel" run on pull request #43 is green. Mailchimp refused the first key (HTTP 401), so you replaced the secret's value that day.
- [x] **9.1b** The Vercel value `WEBINAR_ZOOM_URL`, for Production, Preview and Development — ✅ added by you, 2026-11-13.
- [x] **9.1c** Gate 0 and Gate A — ✅ answered 2026-11-13 (quoted above).
- [x] **9.1d** The four Preview-only Vercel values `WEBINAR_STARTS_AT`, `WEBINAR_OFFER_ENDS_AT`, `WEBINAR_OFFER_CODE` and `WEBINAR_REPLAY_URL` — ✅ added by you for **Preview**, 2026-11-14 (your screenshot). Leave them there for good. Leave all four **empty in Production**. No Redeploy is needed: my next push builds a new Preview and it picks them up. What each one is for: runbook §2.4.
- [x] **9.1e** The three privacy-page sentences — webinar sign-ups, Zoom, and the hidden `purchased-course` label a buyer gets if they are already on your email list — ✅ approved by you, 2026-11-14. Your words: *"privacy ok"*. The record is `docs/content/page-copy/privacy.md`, section 13 (**D-48**). They are on the privacy page in this branch, word for word, and reach the live site with the merge. "Last updated" reads 14 November 2026; if the merge lands on a later day, I set it to that day first.

### 9.2 Gate B/C — build the Mailchimp side and test it · ✅ done 2026-11-14

- [x] **9.2-first** The 1-minute try on the draft `conv1-03` — ✅ Mailchimp let you paste your own HTML.
- [x] **9.2a** The two flows, built with your HTML files and switched on — ✅ `conv1-01` and `conv1-02`.
- [x] **9.2b** Your seven HTML files, pasted into the drafts — ✅ the check read them back.
- [x] **9.2c** The test on the Preview — ✅ "You're in" and "Your Toolkit is here" both arrived. The test found one fault: your browser's autofill filled a hidden anti-spam box, so the Toolkit form said "Invalid request". I fixed it the same day.
- [x] **9.2d** ✅ Your words: *"I received both the emails so I think toolkit is fixed as well"*.

### 9.3 The Codex review, then the merge · a few minutes

- [x] **9.3a** The Codex review — ✅ APPROVE, no findings (2026-11-14). The record is in `docs/code-reviews/S6.1-webinar-funnel-review.md`.
- [ ] **9.3b** When the review says APPROVE and I tell you the checks are green, merge the pull request on GitHub.

### 9.4 After the merge — one pretend purchase · 5 minutes

No money moves: this is the test copy of the site and Stripe's test card. It proves a buyer drops out of Emails 8 and 9.

- [ ] **9.4a** Wait for my message **"staging is ready"**. (I update the test copy of the site once — **D-47**.)
- [ ] **9.4b** Do runbook §8, then reply **"bought"**.
- [ ] **9.4c** I show you two clean-up statements for that one test account. Approve them and I run them.

### 9.5 Switch it on — the go-live checklist · about 90 minutes · not part of this sprint

- [ ] **9.5** Runbook §9, the go-live checklist, from top to bottom. *(Added 2026-11-14:)* for the emails (runbook §9.5) the easy way is to send me the real date, time and offer details; I return nine final files and you paste each one again.

---

## PART 10 — Webinar report · S6.2 (added 2026-11-20) · a few minutes at a time

> **⛔ Retired on 2026-12-14 (S6.3). Nothing in this part is left to do. Go to Part 11.**

> The report is being built in the branch `claude/s6.2-webinar-report`: one private page, `/report`, with your
> numbers for each webinar, and one fixed tracking link per platform for your team. Every click you need is in
> **`docs/WEBINAR-FUNNEL.md` §16** ("the runbook"). This part is only the order. Do the items **in order**.
> Nothing here needs code. The values go into Vercel and GitHub only — never into a chat, a document or this file.
>
> **✅ ANSWERED 2026-11-20 — Gate 0 items 1–3.** Your words: *"go, yes to all"*. Recorded in
> `docs/PROJECT-STATUS.md` §8: **D-59** (I may make the database change on the test database), **D-60** (Commit
> and Push, to this branch only), **D-61** (S6.1's records closed out here) and **D-62** (I go from one step to
> the next without waiting).

### 10.1 Before I can test · 5 minutes

- [x] **10.1a** Make up a **test** password: 12 or more letters and digits, no spaces. **Not** the one you will use on the live site: this one also goes to the test robot. Keep it in your password manager.
- [x] **10.1b** In Vercel, add `REPORT_PASSWORD` for **Preview** only, with that test password. Type: **Secret**. Steps: runbook §3.2, "To add a value that is not there yet" — but skip its step 6 (Redeploy): my next push builds a new Preview, and it picks the value up.
- [x] **10.1c** In Vercel, add `REPORT_SECRET` for **Preview** only: 40 or more random letters and digits from a password generator, used nowhere else. Type: **Secret**. Same steps, same skip. You never need it again, so you do not have to keep it.
- [x] **10.1d** In GitHub, add the repository secret `E2E_REPORT_PASSWORD`, with the same test password (steps below).
- [x] **10.1e** Tell me **"done"**. I check the GitHub secret by its name only. You tell me that `REPORT_PASSWORD` and `REPORT_SECRET` are listed for **Preview**. Never send me a value.

> **✅ DONE 2026-11-20.** Your words: *"Ok done"*, with screenshots: Vercel lists `REPORT_PASSWORD` and `REPORT_SECRET` for **Preview**, both locked, and GitHub says "Repository secret added" for `E2E_REPORT_PASSWORD` (I checked it by name only).

**10.1d, step by step:**

1. Open `https://github.com/86400websites/unretire`.
2. Under the repository name, click **Settings**.
3. In the sidebar, click **Secrets and variables**.
4. Click **Actions**.
5. Click the **Secrets** tab.
6. Click **New repository secret**.
7. In the **Name** field, paste `E2E_REPORT_PASSWORD`.
8. In the **Secret** field, paste your test password.
9. Click **Add secret**.

### 10.2 Gate B — look at the report and approve its words · 10 minutes

> **✅ First look, 2026-11-20.** You made the report simpler and kept the orange numbers. Your words, to my plan:
> *"go, yes keep orange"* (`docs/PROJECT-STATUS.md` D-65 quotes your whole message; the orange is D-63). Now
> look at the simpler page.

- [x] **10.2a** Wait for my message. It holds the Preview's report address, the report's words as a short list, the new privacy-page sentences in full, and the new feature lines (what the tests will check).
- [x] **10.2b** Open the address. Sign in to Vercel if asked.
- [x] **10.2c** Type your **test** password in the **Password** box.
- [x] **10.2d** Click **Open the report**.
- [x] **10.2e** Look at the page. The numbers are test numbers: only the words and the look matter now. What each part means: runbook §16.2; what the reset does: runbook §16.6. Check that you see, from the top:
  - **Webinar report**, and under it only the webinar's name, "When Work No Longer Defines You, What Does?";
  - three cards, with the numbers in orange: **Visits to the sign-up page**, **Registered** and **Conversion**;
  - the table **Where people came from**, with the columns **Where from**, **Visits**, **Registered** and **Conversion**, and a **Total** row;
  - at the bottom, **Start again for a new webinar**: one **Password** box and the **Reset the numbers** button;
  - no "Counting from", no "Showed up" and no **Save** button.
- [x] **10.2f** Read the privacy sentences and the feature lines in my message.
- [x] **10.2g** Reply **"approved"**, or tell me what to change. One reply covers the whole message.

> **✅ APPROVED 2026-11-21.** Your words: *"Ok approved, thank you. As for privacy policy, keep as is."* The report's words and the feature lines are
> approved. Asked about the privacy page, you chose **"Leave the page unchanged"**: it stays as it is
> (`docs/PROJECT-STATUS.md` D-66). You also tried the reset on the test copy: the test numbers went to zero.

### Between 10.2 and 10.3 — the Codex review · a few minutes

Do these when I tell you **"ready for the Codex review"**.

- [x] **10.2h** *(Done 2026-11-22, four rounds.)* Open Codex in the project folder, the way you did for S6.1 (PART 9.3a).
- [x] **10.2i** *(Done 2026-11-22.)* Ask it to run the review in `docs/code-reviews/S6.2-webinar-report-review.md`.
- [x] **10.2j** *(Done 2026-11-22: round 4 said **APPROVE**.)* When it finishes, copy its whole answer and paste it to me. If it finds problems, I fix them and we run it again. We go on to 10.3 only when it says **APPROVE**.

> **Round 1, 2026-11-21: REQUEST CHANGES** — three findings that had to be fixed and one that should be, all now
> fixed (the record and my answers are in `docs/code-reviews/S6.2-webinar-report-review.md`). You approved the
> new sentence for an out-of-date reset page, said yes to fixing the sign-up form's matching gap (D-67) and to
> updating the test database, and pasted that update yourself: *"ok done from my side"*. You then ran round 2
> the same way.
>
> **Round 2, 2026-11-21: REQUEST CHANGES** — round 1's two main points were found fixed; one new finding had to
> be fixed (the reset test must prove it is on the test database) and two should be (a tab opened by another
> tab; Toolkit-only sign-ups and the reset). All three are fixed, and this time I updated the test database
> myself. You accepted one rare, written-down counting limit on 2026-11-22: *"Yes, accept it (Recommended)"*
> (`docs/PROJECT-STATUS.md` D-68; in plain words in runbook §16.2). You then ran round 3 the same way.
>
> **Round 3, 2026-11-22: REQUEST CHANGES** — everything from rounds 1 and 2 was found fixed. One finding was left,
> and it had to be fixed: before the reset test deletes anything it checks that it is on the test database, and
> that check read only the first part of the database's address. It now needs the whole address to match,
> exactly. Fixed; nothing for you to do or decide, and nothing changed on the report you see or in either
> database. You then ran round 4 the same way.
>
> **Round 4, 2026-11-22: ✅ APPROVE — no findings.** The review is finished. Next is 10.3, below: the live
> database, the two live values, then the merge.

### 10.3 Before the merge — the live database, then the live values · 10 minutes

Do these when I tell you the checks are green and the review says APPROVE — **in this order**. The live database must be ready before the new code arrives. (If it is not, the report shows its error line until it is. Sign-ups are never affected.)

- [ ] **10.3a** Run the database change in Supabase, project `unretire-prod` (steps below).
- [ ] **10.3b** In Vercel, add `REPORT_PASSWORD` for **Production** only: your **real** report password — 12 or more letters and digits, used nowhere else, **not** your test password. Type: **Secret**. Steps: runbook §3.2, "To add a value that is not there yet" — but skip its step 6 (Redeploy): the merge builds the new live site, and it picks the value up. Keep the password in your password manager.
- [ ] **10.3c** In Vercel, add `REPORT_SECRET` for **Production** only: 40 or more **new** random letters and digits from a password generator — not the Preview one. Type: **Secret**. Same steps, same skip. Set it once and leave it: runbook §2.4 says why.
- [ ] **10.3d** Merge the pull request on GitHub.
- [ ] **10.3e** Tell me **"merged"**. I then check the live site, and read the shape of the live database's new tables (never their rows) to confirm the change.

**10.3a, step by step.** First copy the file:

1. Open `https://github.com/86400websites/unretire/blob/claude/s6.2-webinar-report/supabase/migrations/0005_campaign_report.sql`. (After the merge that address is gone; use `https://github.com/86400websites/unretire/blob/master/supabase/migrations/0005_campaign_report.sql` instead.)
2. In the upper-right corner of the file, click **Raw**. The page now shows the text only.
3. Press **Ctrl+A** (on a Mac: **Cmd+A**) to select all of it.
4. Press **Ctrl+C** (on a Mac: **Cmd+C**) to copy it.

Then run it:

5. Open `https://supabase.com/dashboard`. Sign in if asked.
6. Click the project `unretire-prod`. **Not** `unretire-test`.
7. Open the **SQL Editor**.
8. Open a new, empty query. (label not confirmed — tell me if your screen differs)
9. Click inside the empty editor.
10. Press **Ctrl+V** (on a Mac: **Cmd+V**) to paste.
11. Check the start and the end: the text starts with `-- 0005_campaign_report.sql` and ends with `service_role only.';`.
12. Click **Run**.
13. Read the message under the editor. It should say the query worked. (The exact words: label not confirmed — tell me if your screen differs.)
14. If you see an error, or a box that asks you to confirm something, stop. Click nothing in it. Send me a screenshot.

If you are not sure it ran, running it again does no harm.

### 10.4 At go-live — reset your report, put your links up, then the phone test · 10 minutes

Do this as runbook **§9.9**: after I tell you the live site is checked, **and** after every other go-live step for your real webinar is done (runbook §9.1 to §9.8). **Not before.** Putting a link in your bio or a post announces the sign-up page, and anyone who signs up gets Email 1 at once (the rule at the start of runbook §9). After each tap, close the page that opened.

- [ ] **10.4a** Open your report on the live site (runbook §16.1), with your **real** password. Reset it, just before your links go up (runbook §16.6): type the password again in the box under **Start again for a new webinar**, click **Reset the numbers**, and check that **Done. Counting starts again from zero.** appears. This deletes your team's practice visits and sign-ups.
- [ ] **10.4b** Put the Instagram link in your bio and in a Story, and the LinkedIn link in a post (runbook §16.4).
- [ ] **10.4c** Refresh the report. Write down the **Visits** in the **Instagram** row and in the **LinkedIn** row. Both are 0 after the reset, unless a follower has already tapped a link. Your own taps below stay in the numbers, a handful of visits; that is expected.
- [ ] **10.4d** On your phone, tap the link in your Instagram bio.
- [ ] **10.4e** On your phone, tap the **Link** sticker on your Instagram Story.
- [ ] **10.4f** On your phone, tap the link in your LinkedIn post.
- [ ] **10.4g** Refresh the report. **Instagram** should be up by at least two (one for each of your Instagram taps), and **LinkedIn** by at least one. More is fine: your followers may be tapping too.
- [ ] **10.4h** Tell me what you see. A screenshot of the table is perfect. Then give your team the links (runbook §16.3).

If a link opens a page that says "not found", the live sign-up page is switched off. Tell me.

**After the webinar there is nothing to type into the report.** It counts by itself. For the next webinar, reset it again at that go-live; take a screenshot first if you want to keep the old numbers (runbook §16.7).

---

## PART 11 — The new webinar system · S6.3 (added 2026-12-14) · about 40 minutes

These steps replace parts D1, D2 and D6 of `docs/WEBINAR-SYSTEM-COPY-GUIDE.md`. Values go into Supabase and Vercel only,
never into a chat or a document.

### 11A — Now · 5 minutes

- [x] *(Done 2026-12-14.)* **11A.1 Wake the test database.** Open [supabase.com/dashboard](https://supabase.com/dashboard), click the project
      **unretire-test**, then **Restore project**. It takes a few minutes. Tell me "test is awake".
- [x] *(Done 2026-12-14. Your words: "i have removed all the old campaigns".)* **11A.2 Stop the old webinar emails.** Mailchimp → **Campaigns** → filter **Scheduled**: pause everything named
      `conv1-…` and everything for the November webinar. If they are still on, the last one goes out on
      **17 December at 09:00**.
- [x] *(Done 2026-12-14. Your words: "i paused the old automations in mailchimp".)* **11A.3** Mailchimp → **Automations**: pause `conv1-01`, `conv1-02` and the one that starts on the tag
      `webinar-nov4-1900`, if it is there. Delete nothing.
- [ ] **11A.4** If you want to keep the old numbers, take a screenshot of `/report`.

### 11B — When I say "ready to merge" · 30 minutes · in this order

**Ready since 2026-12-14:** the independent review says APPROVE.

- [x] *(Done 2026-12-14.)* **11B.1 The live database.** Supabase → project **unretire-prod** (not unretire-test) → **SQL Editor**. Open
      [the two files](https://github.com/86400websites/unretire/tree/claude/s6.3-webinar-system/supabase/migrations) on
      GitHub. Copy the whole of `0006_webinar_report.sql`, paste it, press **Run**. Then do the same with
      `0007_webinar_manager.sql`. Run each one once.
      - If Supabase warns that the query can delete something, run it anyway. The file only describes a later reset.
      - If it says "already exists", stop and tell me. Nothing was changed.
      - Never run a file that ends in `.down.sql`.
- [x] *(Done 2026-12-14: checked, all correct.)* **11B.2** Tell me "database done". I check it, reading only.
- [ ] **11B.3 Vercel** → project **unretire** → **Settings** → **Environment Variables**. Add these seven, each for
      **Production only**:

  | Name | Type | Value |
  |---|---|---|
  | `BF_REPORT_PASSWORD` | Secret | Your `/report` password for the **live** site, 12 characters or more. Not the test password from 10.1a. It opens the report and the manager. Whoever has it can also send webinar emails |
  | `BF_REPORT_SECRET` | Secret | New: 60 random letters and digits from a password generator. Nobody ever types it |
  | `BF_REPORT_COLLECT` | Config | `on` |
  | `BF_WEBINAR_MANAGER` | Config | `on` |
  | `MAILCHIMP_AUDIENCE_ID` | Config | The ID of the (Un)Retire audience, never Bouncing Forward's. Mailchimp → **Audience** → **More options** → **Audience settings** → "Audience ID" |
  | `UPSTASH_REDIS_REST_URL` | Config | The same as Bouncing Forward. [Upstash console](https://console.upstash.com) → the database → **Connect** → **REST** → the `HTTPS` address |
  | `UPSTASH_REDIS_REST_TOKEN` | Secret | The token from the same Upstash page |

- [ ] **11B.4** Merge the pull request on GitHub, then tell me "merged". I check the live site, without sending any form.
- [ ] **11B.5 A first look.** `/conversation` says "not found", which is right. `/webinar` opens the home page.
      `/report` asks for your password, and **Manage the webinar** opens behind it.

### 11C — Before your first real webinar

- [ ] **11C.1** We talk about Mailchimp first: which people get which emails, and whether someone who had unsubscribed is
      subscribed again when they save a seat (D-71).
- [ ] **11C.2** Ask me to fix the one thing the review found: if a Vercel value is missing, the sign-up page shows a form that
      cannot work (Known issue 75). I fix it in Bouncing Forward first, then copy it here.
- [ ] **11C.3** Do the trial webinar with yourself: part E of `docs/WEBINAR-SYSTEM-COPY-GUIDE.md`. Part D4 has the Zoom
      settings. It is the first proof of the emails, so tell nobody about it.
- [ ] **11C.4** Tidy up when the new system has worked for a week. Vercel: the old `WEBINAR_…` values, `REPORT_PASSWORD` and
      `REPORT_SECRET`. GitHub secrets: `MAILCHIMP_API_KEY`, `MAILCHIMP_LIST_ID` and `E2E_REPORT_PASSWORD`. **Keep**
      `MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID` in Vercel: the newsletter needs them.

### If something goes wrong after the merge

- Only the webinar is wrong: switch the webinar page off in the manager and tell me.
- Payments, signing in or the whole site is broken: Vercel → **Deployments** → the last good Production one →
  **Instant Rollback**. Then tell me. The new database tables can stay.

---

## What I need back from you

*(Updated 2026-09-04 — **the current asks are Part 8.1–8.4 above** (the morning check and the branch), then 8.5–8.9 when convenient. Earlier, retained:)*

*(The original four asks are all received — struck for the record. Current asks, updated 2026-08-28 — **Part 6
items 6.1–6.4 first**, then the Commit/Push decision for `claude/s2.5-environment-parity`; earlier list retained:)*

1. ~~"Bypass is on" + the **pull request number**~~ → ~~the S2.1 pull request number and its Preview URL (Part 1B.3)~~ received. Now: your **Commit: YES / Push: YES** for the
   docs-only close-out branch `claude/s2.1-close-out`, then open its PR (#12)
2. ~~Confirmation when **Part 2** is done~~ → the **S1.8 per-PR review record** pasted into
   `docs/code-reviews/S1.8-state-sync-round7-repin-review.md` (you confirmed APPROVE on 2026-08-27 — item 1.12a)
3. ~~Confirmation when **Part 3A** is done, then again when **3B** is done~~ → the **Round 7 stage-gate
   record** pasted into the Round 7 stub in `docs/code-reviews/S1-stage-review.md` (item 1.12b)
4. ~~Your answer on `half-a-life.vercel.app`~~ ~~→ confirmation that "Code Check" is a required status on `master` and that the merge button stayed locked on a later PR (Part 1B.4–1B.5)~~ ✅ **done and verified 2026-08-27 — nothing owed**
5. *(Nothing to do — recorded 2026-08-27 as decision **D-18**:)* error tracking (Sentry, S2.4) moves to after testing and
   before launch, as you asked.

**Never paste a secret key into chat.** Values go into the Vercel or Supabase screens only; names are fine.
If a secret is ever exposed, **rotate it at the provider first**, then tell me.

*Your live publishable key `pk_live_…` appeared in a screenshot. That one is designed to be public and ships
in every visitor's browser, so no action is needed. Your secret keys stayed masked.*
