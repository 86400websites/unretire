# Database change 0007 — webinar manager (copied webinar system)

Sprint **S6.3** (`docs/sprint-prompts/S6.3-webinar-system.md`, step 5). Run after 0006.

| Field | Value |
|---|---|
| Files | `supabase/migrations/0007_webinar_manager.sql` and `.down.sql` — byte for byte Bouncing Forward's `004_webinar_manager` at `00823a6` (also kept in `supabase/sql/`) |
| Projects | `unretire-test` (`dtdadtggahjsrmevwvbu`) first, then `unretire-prod` (`hcjivvlwxltyiycfbttc`) by the owner, by hand |
| Change class | **Additive.** Two tables (`webinar_manager_events`, `webinar_manager_current` with its one row: no live webinar) and eight functions. No existing object is touched; nothing is dropped |
| What is stored | Each webinar's date, words, links and offer, as a draft and a published copy. It holds the Zoom joining link, so it is server-only. No personal data |
| Access | RLS on with no policy. `anon` and `authenticated` hold no right on any object. Functions are `SECURITY INVOKER`, `search_path` pinned to `''`, executable by `service_role` only |
| Runs once | One transaction. A second run fails on the existing objects and changes nothing |
| Rollback | Roll the app back; the tables may stay. The down file **deletes every webinar** and is never run on a real project |

## The check after both files

The query of part D1, step 4 in `docs/WEBINAR-SYSTEM-COPY-GUIDE.md` must answer **4, 13, 0, 1**: four closed tables,
thirteen functions, nothing open to visitors, one switch row.

## Applied and verified

| Environment | Date | Applied by | Verified how |
|---|---|---|---|
| TEST | 2026-12-14 (migration `20261214133728`) | builder, `supabase-test` tools (the owner's yes of 2026-12-14, Gate 0 item 8) | The check above answered **4, 13, 0, 1**. The eight function bodies have the same MD5 as the file. RLS on, no policy; no right left for `anon`, `authenticated` or `PUBLIC`. All 32 refusal lines of Bouncing Forward's `supabase/sql/README.md` at `00823a6`, not copied here ("Verifying 004") refused; the `service_role` proof answered as written there, and a draft with another date was refused. Rolled back: no webinar, switched off |
| PROD | 2026-12-14 | the owner, SQL Editor (*"database done"*) | Builder, read-only tool. The check above answered **4, 13, 0, 1**. The eight functions and two tables have the same definitions, rights and settings as on `unretire-test`, compared as in 0006. No webinar stored; the switch row says none is live. Read only: nothing was called or written on the live project. The bodies were pasted from Windows, so they hold CRLF line ends; no quoted text in the file spans lines, so this changes nothing |
