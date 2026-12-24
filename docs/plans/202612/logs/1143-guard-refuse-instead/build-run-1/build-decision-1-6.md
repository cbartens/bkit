Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1143-guard-refuse-instead-plan.md
Group: 6
Verify attempt: 2

**Q2 — Task 21:** the live check on the Claude desktop app in `auto` mode was never run. Only headless runs were made (`--permission-mode acceptEdits`, `--permission-mode auto` and a subagent), and in all of them the first call was refused with the reason and the identical retry ran. A desktop `auto` session needs a person at the desktop app, so no agent can run it.
A) Accept — the gap is recorded as accepted (headless proof only) and the build moves on.
B) Fix now — one more fix round runs, but an agent cannot drive the desktop app, so only an owner direction changes anything.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — only a person at the desktop app can run this check; no agent can settle it.
Default if unanswered: the run stops when nobody can be asked.

**Q3 — Task 21:** the Antigravity live check (`agy` 1.5.19) could not run. It answered: `RESOURCE_EXHAUSTED (code 429): Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 93h55m17s.` Whether it refuses once and runs the retry in Turbo mode is unproven.
A) Accept — the gap is recorded as accepted (not live-checked, with that error) and the build moves on.
B) Fix now — one more fix round runs, but the quota does not reset for about four days, so only an owner direction changes anything.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — only the owner can change the quota or wait for the reset; no agent can settle it.
Default if unanswered: the run stops when nobody can be asked.

**Q4 — Task 21:** the Cursor live check (`cursor-agent`) could not run. It answered: `Authentication required. Please run 'agent login' first, or set CURSOR_API_KEY environment variable.` Whether the refuse-once and the production ask work on Cursor is unproven.
A) Accept — the gap is recorded as accepted (not live-checked, with that error) and the build moves on.
B) Fix now — one more fix round runs, but an agent has no Cursor login, so only an owner direction (for example "owner logs in first") changes anything.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — only the owner can log in to Cursor; no agent can settle it.
Default if unanswered: the run stops when nobody can be asked.

**Q5 — Task 21:** the Codex live check (0.166.0) could not prove anything. The scratch project's `.codex/` layer is untrusted, so the guard hook never fired and the command ran on the first call. Trusting the folder for one run was rejected: `Codex is ignoring 1 unrecognized configuration setting. session-flags: projects."<scratch>" is ignored`. The only routes left are trusting the hook in the owner's own Codex user config, or Codex's hook-trust bypass flag, and both are the owner's choice.
A) Accept — the gap is recorded as accepted (not live-checked, with that error) and the build moves on.
B) Fix now — one more fix round runs, but it needs the owner's trust choice first, so only an owner direction changes anything.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — trusting a hook in Codex changes the owner's own Codex settings; no agent may settle it.
Default if unanswered: the run stops when nobody can be asked.

**Q6 — Task 21:** the OpenCode row in `.bkit/core/.bkit/providers.md` § Guardrails live checks still says the production-ask handling is "Not proven", although the OpenCode probe now runs: the refusal and the identical retry are proven once the probe starts with its folder and `$PWD` both set to the scratch project. The production-command probe should be run the same way and its result recorded. The earlier "no refusal on the first call" came from the main checkout's older plugin copy loading first, not from a defect in the shipped plugin.
A) Accept — the gap is recorded as accepted and the build moves on with the row left as "Not proven".
B) Fix now — one more fix round runs the production probe in the scratch project only and records what OpenCode shows.
Recommended: B) Fix now — the probe now runs, so the row can be proven rather than left open.
Default if unanswered: the run waits for you; taken as B when nobody can be asked.

**Q7 — Task 19:** three rule bullets still say nothing about the tiers: § Pushes, § Other parallel agents and § Production merge in `.bkit/core/.agents/rules.md` (lines 104, 106 and 112). The plan asks for all six named sections to describe the tiers in edits that add no words, and the other three were done that way. The text ceiling has no slack (prompts 79590, workflows 56689), and each of these bullets is copied into many prompts.
A) Accept — the owner accepts the three bullets as written (they already agree with the tiers) and the build moves on.
B) Fix now — one more fix round rewords the three bullets without adding words, then the instructions entry is updated and the owner runs the sync.
Recommended: B) Fix now — the plan already chose word-neutral rewording, so the plan makes the choice.
Default if unanswered: the run waits for you; taken as B when nobody can be asked.

**Q8 — Task 20:** `.bkit/core/.bkit/providers.md` still calls an off-allowlist `curl`/`wget` and shell reads of `.env` files "advisory" on Claude and Codex, but the code refuses them once on every host (`.bkit/core/hooks/guardrails-tiers.js:1041-1078`), and both the Claude and the Codex hooks hold the first call. The stale lines are 289, 290, 541, 543, 561 and 562.
A) Accept — the gap is recorded as accepted and the build moves on with the wrong wording left in the doc.
B) Fix now — one more fix round corrects those lines to what the code does.
Recommended: B) Fix now — the doc contradicts the code, and a doc that disagrees with the code is a regression.
Default if unanswered: the run waits for you; taken as B when nobody can be asked.

**Q9 — Task 22:** the last "done when" clause cannot pass as written. It says that after `node dist/cli.js upgrade` on a copy of `tests/fixtures/local-asks-6.2.0/`, no local ask is left and `node dist/cli.js check` reports none. The migration keeps any row that is not a plain shell command, by design (`.bkit/core/engine/install/local-asks.ts:7`), so the fixture's `WebFetch(domain:example.org)` ask stays and `check` reports it. The fixture also has no `package.json`, so its `vercel deploy` and `supabase db push` rows cannot move. The upgrade test (`upgrade.integration.test.ts`) installs first and checks only that no `Bash(` row is kept.
A) Accept — a reported leftover non-shell ask counts as meeting the clause, and the build moves on.
B) Fix now — one more fix round changes the fixture or makes the migration drop `WebFetch` asks, which needs your direction on which.
C) Stop — the run stops and hands over; the next run resumes here.
Recommended: none — the three ways out change what the migration promises; only the owner can choose.
Default if unanswered: the run stops when nobody can be asked.

Owner (2026-12-04), relayed by the manager:
> Q1=B Q2=A Q3=A Q4=A Q5=A Q6=B Q7=B Q8=B Q9=A
