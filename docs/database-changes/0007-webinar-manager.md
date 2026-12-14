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
| TEST | _waiting: `unretire-test` was paused on 2026-12-14 (its host name does not resolve)_ | builder, `supabase-test` tools (the owner's yes of 2026-12-14, Gate 0 item 8) | |
| PROD | | the owner, SQL Editor | builder, read-only tool, after the owner has run it (owner, 2026-12-14) |
