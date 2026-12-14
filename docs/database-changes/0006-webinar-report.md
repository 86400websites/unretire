# Database change 0006 — webinar report (copied webinar system)

Sprint **S6.3** (`docs/sprint-prompts/S6.3-webinar-system.md`, step 5).

| Field | Value |
|---|---|
| Files | `supabase/migrations/0006_webinar_report.sql` and `.down.sql` — byte for byte Bouncing Forward's `003_webinar_report` at `00823a6` (also kept in `supabase/sql/`) |
| Projects | `unretire-test` (`dtdadtggahjsrmevwvbu`) first, then `unretire-prod` (`hcjivvlwxltyiycfbttc`) by the owner, by hand |
| Change class | **Additive.** One sequence, two tables (`webinar_report_visits`, `webinar_report_people`), five functions. No existing object is touched; nothing is dropped |
| What is stored | Campaign id, platform key, times, and one scrambled code per person. Never a name, an email address, an IP address or a device detail |
| Access | RLS on with no policy. `anon` and `authenticated` hold no right on any object. Functions are `SECURITY INVOKER`, `search_path` pinned to `''`, executable by `service_role` only |
| Runs once | One transaction. A second run fails on the existing objects and changes nothing |
| Rollback | Roll the app back; the tables may stay. The down file **deletes every count** and is never run on a real project |
| The tables of 0005 | Not used by any code since S6.3. They stay; dropping them is a later change of its own |

## Applied and verified

| Environment | Date | Applied by | Verified how |
|---|---|---|---|
| TEST | 2026-12-14 (migration `20261214133626`) | builder, `supabase-test` tools (the owner's yes of 2026-12-14, Gate 0 item 8) | The five function bodies have the same MD5 as the file. RLS on, no policy; no right left for `anon`, `authenticated` or `PUBLIC`; the older policies are unchanged. All 28 refusal lines of Bouncing Forward's `supabase/sql/README.md` at `00823a6`, not copied here ("Verifying 003") refused; the `service_role` proof answered as written there. Rolled back: no row left |
| PROD | 2026-12-14 | the owner, SQL Editor (*"database done"*) | Builder, read-only tool. The five functions, two tables and the sequence have the same definitions, rights and settings as on `unretire-test` (MD5 of bodies, columns, constraints and indexes, line endings aside). RLS on, no policy, nothing for `anon`, `authenticated` or `PUBLIC`. The older tables, functions and policies are also the same as on TEST. No rows yet. Read only: nothing was called or written on the live project. The bodies were pasted from Windows, so they hold CRLF line ends; no quoted text in the file spans lines, so this changes nothing |
