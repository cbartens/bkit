Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Task 4 has no stop for the owner when the Antigravity App check fails.** The design says a failed check 5 on the App is recorded in `providers.md` and the build stops for the owner, through the manager, before WS-2 starts; Tasks 1, 2 and 3 carry that stop, but Task 4's `DONE WHEN` only records a row, so a failed App check would let Group 2 start on an unproven route. Give Task 4 the same split as Task 2: no `CHECKPOINT` record found → the row records the fallback; record found but the agent does not follow the fixed text → the row records the failure and the build stops for the owner before Group 2. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:649` (Task 4 `DONE WHEN`)
  **Confidence:** likely
  **Evidence:** design `docs/plans/202612/1305-compaction-re-read-design.md:320` ("**If** a check fails → record the result and version in `providers.md` and stop for the owner ... before WS-2 starts") and `:465` (WS-10: "on failure, record it in `providers.md` and stop for the owner"); plan `:614` (Task 1 stop), `:626` (Task 2 stop), `:637` (Task 3 "The same failure split as Task 2 applies"), `:649` (Task 4, no failure branch).
- **Two design-required `providers.md` facts have no task.** WS-7 requires `compactionRulesRereads` to be named as the run-time signal (D30), and WS-11 requires `rootConversationId` to be recorded as Antigravity's subagent marker (D11); Task 15's `UPDATE` list and the `Documentation Updates` row name neither, and neither name is in `.bkit/core/.bkit/providers.md` today, so the build would finish without them. Add both to Task 15's `UPDATE` line and to its `DONE WHEN` (for example, an `rg` that finds both names in the file). (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:875` (Task 15 `UPDATE`), `:573` (`Documentation Updates`, `providers.md` row)
  **Confidence:** likely
  **Evidence:** design `:411` ("`compactionRulesRereads` named as the run-time signal (D30)") and `:486` ("`rootConversationId` as the subagent marker"); a search of the plan finds no `rootConversationId`, and `compactionRulesRereads` only at `:97` (Outcome) and `:456` (Architecture `USE` row); a search of `.bkit/core/.bkit/providers.md` finds neither name (they appear only in `.bkit/jsonl.md` and `.bkit/core/.bkit/jsonl.md`).
- **The stale-driver check promised by the design and the Edge Cases has no task, test row or `DONE WHEN`.** WS-7's dogfood item says old installed drivers keep the rules-only line and `bkit check` reports them, and the plan's Edge Cases row promises the same, but no `Derived Test Matrix` row covers it and Task 17 only checks a fresh tarball install, upgrade and check. Add a matrix row with its task, and a Task 17 `DONE WHEN` clause (a scratch consumer holding a pre-change driver, checked with the new package, shows the stale managed block), or name the existing managed-block drift test that proves it. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:122` (Edge Cases row), `:899` (Task 17 `DONE WHEN`)
  **Confidence:** likely
  **Evidence:** design `:414` ("old installed drivers keep the rules-only line and `bkit check` reports them (Risks)"); plan `:122` ("`bkit check` reports the stale managed block"); `Derived Test Matrix` rows `:132`-`:185` name no stale-driver case (`:164` covers `bkit upgrade` adding the new driver, not a stale one); Task 17 `:899` names only `bkit install`, `bkit upgrade` and `bkit check` on a fresh folder.

## OPTIONAL

- **Three `DEPENDS ON` lines leave out tasks whose output they use.** The runbook order already puts every producer first, so nothing breaks, but the lines should name what each task consumes: Task 4's re-render publishes the Task 2 and Task 3 rows (add 2, 3); Task 8 re-renders the Claude and Cursor preflight mirrors that carry Task 5's and Task 7's `preflight-rules.sh` changes (add 5, 7); Task 16's `docs/testing.md` rows describe the coverage Tasks 5-11 add (add 5-11).
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:648`, `:728`, `:887`
  **Confidence:** likely
  **Evidence:** Task 4 `DEPENDS ON: 1`; Task 8 `DEPENDS ON: 6` while it lists `.claude/hooks/bkit-preflight.sh` and `.cursor/hooks/bkit-preflight.sh` (`:722`-`:723`); Task 16 `DEPENDS ON: 13` while `:886` names the Task 5-11 test files.
- **Task 15's `DONE WHEN` search misses two of the stale lines it deletes, and one more goes stale.** The `rg` pattern finds only "hold no state on disk" and "never reset on a summary"; add "neither host exposes a verified native post-compaction" (`providers.md:448`) and "2.0 none" (`providers.md:584`). The § GateGuard line at `providers.md:491` lists the rules-read advisory hooks as "`bkit-rules.cjs` on Codex and Antigravity, `bkit-rules.js` on OpenCode", which is wrong once the Cursor driver lands; add it to Task 15.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:877`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/providers.md:448`, `:452`, `:491`, `:584`, `:591`.
- **Task 5 names one of the three paths that return the post-compaction line.** `rulesReadAdviceOnce` returns `RULES_COMPACT_ADVISORY` on the on-disk pending branch, on the in-process re-arm with no state file, and in its catch path; Task 5 says only "the pending branch", so `BKIT_COMPACT_REREAD=off` could still send the wider line on the other two. Name all three returns, and add the catch path to the off-switch cases (the existing read-only-state test at `session-rules-advisory.integration.test.ts:786` reaches it).
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:666`
  **Confidence:** likely
  **Evidence:** `.bkit/core/hooks/session-rules-advisory.js:213`, `:220`, `:226`.
- **Task 6's random temp-file name has no stated source, and three hosts cannot reach `crypto`.** The plan's Pre-Flight says the hooks use `node:crypto`, but the Codex `bkit-rules.cjs`, OpenCode `bkit-rules.js` and OpenCode `bkit-readguard.js` (which Task 8 makes splice the part) import only `fs`, `os` and `path`, and `advisoryHook`'s `vm` context passes no `crypto`; a `crypto` call there would throw, be swallowed by the fail-open catch, and silently drop the message. Name a source every splice host has (for example `process.pid` plus `Math.random()`), or add `crypto` to those drivers and to the `vm` context in Task 6.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:687`, `:351`
  **Confidence:** possible
  **Evidence:** imports at `.bkit/core/.codex/hooks/bkit-rules.cjs:39`-`:41`, `.bkit/core/.opencode/plugin/bkit-rules.js:32`-`:34`, `.bkit/core/.opencode/plugin/bkit-readguard.js:36`-`:38`; only the Antigravity drivers import `node:crypto` (`.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs:41`, `bkit-readguard.cjs:43`); `advisoryHook` context at `.bkit/core/engine/commands/workflow/run-facts.ts:744`.
- **The renamed parts test still carries a wrong count.** The test named "seventeen host hooks" already lists 20 templates, and the Cursor driver makes 21, so "eighteen" is wrong too; use a name with no count, or "twenty-one".
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:751`, `:762`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/render/parts.test.ts:83`-`:105` (20 entries).
- **New hook cases can pick up the developer's shell variables.** Several JS hook cases spawn with `{ ...process.env, ... }`, so a shell with `BKIT_COMPACT_REREAD=off`, or a Grok shell with `GROK_SESSION_ID` set, changes the result of existing and new cases. Have the Task 5, 7, 9 and 11 cases set or delete `BKIT_COMPACT_REREAD`, `GROK_SESSION_ID` and `CURSOR_PROJECT_DIR` explicitly.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:668`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts:488` (`runHook` defaults `env` to `process.env`) and `:897` (`{ ...process.env, TMPDIR: tmpMode }`); the shell runner at `preflight-sh.integration.test.ts:47`-`:49` already passes a clean env.
- **One matrix row points at the wrong file for half its behaviour.** The resume / startup / clear row covers Claude and Codex but names only `preflight-sh.integration.test.ts`; the Codex case lives in `session-rules-advisory.integration.test.ts`. Split it into one row per file.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:143`
  **Confidence:** likely
  **Evidence:** Task 5 `DONE WHEN` (`:671`) names `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise`, a `session-rules-advisory.integration.test.ts` case.
- **Q1 could cite the design's own boundary and the right splice count.** The design puts the stand-in in `antigravity-hook.js` (WS-11) yet limits it to "Antigravity drivers only" (component table) and says it "runs inside the Antigravity read guard's managed block" (Reuse); `antigravity-hook.js` is spliced into 12 drivers, gateguard and guardrails on all five hosts among them, not 11. The departure is surfaced as Q1 for the manager, so it is not a finding; stating the 12 and the design's two lines makes the B reasoning checkable.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:248`, `:448`
  **Confidence:** proven
  **Evidence:** design `:87`, `:120`, `:480`; 12 files under `.bkit/core` hold `// {{BKIT_PART antigravity-hook.js}}`.

## OUT OF SCOPE

- **The design's Process Sketch still says the compaction recommendation "carries the estimate in its output".** D20 and the design's second revision moved the estimate to a stderr warning, and the plan follows D20 (Task 13), so the plan is right; the stale line sits in the design (`docs/plans/202612/1305-compaction-re-read-design.md:59`) and belongs to a design touch-up, not to this plan.
- **No open blocker or prerequisite issue is ignored.** Of the issues in `plan-related-issues.md`, the open ones are #690, #1301 and #1306; none blocks this plan, and the plan's own `Suggested Scope Expansion` and `Pre-Flight` already order the open builds that share its files (#1290, #1356, #1357). Only part of that file was read in full (#690, #1304, #1301, #947, the start of #1170 and the head of #1306); the rest was read by its section headings only.

## SUGGESTED SCOPE EXPANSION

- `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` (FIFO at the state path hangs the JS writer) — source `related-deferrals.md` (OPEN) — overlaps Task 6, whose rewrite and FIFO test remove the hang; recommend the human decide whether ship closes the row once Task 6 lands (the plan's own table already says so).
- `1289-live-cursor-checks-deferred-to-owner-use` (live Cursor checks of `hooks.json` and the owner-answer refusal) — source `related-deferrals.md` (OPEN) — overlaps Tasks 2 and 3, which run live Cursor sessions on this repo's `hooks.json`; recommend offering the owner the option to run them in the Task 3 session, else keep deferred.
- `1198-compaction-advice-mid-step-hooks` (context size checked mid-step through hooks) — source `related-deferrals.md` (OPEN) — overlaps the Antigravity stand-in's transcript read in Task 11; recommend keep deferred (the stand-in reads no size; decision `1198-compaction-advice-at-steps-finish-only` stands).
- `1198-cursor-docs-moved-to-grok-build` (Cursor doc links in `providers.md` now redirect to docs.grok.com) — source `related-deferrals.md` (TRIAGED) — overlaps Tasks 2, 3 and 15, which rewrite Cursor lines in `providers.md`; recommend keep separate under #690 unless the human pulls it in.
- `1041-json-drift-paths-not-gated-on-installed-host` (JSON drift advisory fires for an uninstalled host's `.cursor/hooks.json`) — source `related-deferrals.md` (OPEN, low) — overlaps Task 10, which adds two entries to the installed `.cursor/hooks.json`; recommend keep separate.
- `688-oos-cursor-token-counts` (token counts for Cursor runs) — source `related-deferrals.md` (OPEN) — overlaps the Cursor driver's `postToolUse` hook in Task 9; recommend keep deferred (the payload carries no token count, as the plan's `1198-cursor-live-context-size-source` row already says).
- `260-manage-on-other-hosts` (`/bkit-manage` on hosts other than the Claude desktop app) — source `related-deferrals.md` (OPEN) — overlaps the manager re-read line this plan parks as `1305-bkit-manage-reread-line`; recommend keep separate.
- `1171-use-each-host-challenge-low-bkit-core-hooks-guardrails-tiers-js-1115` (an agent rewriting `.cursor/cli.json` drops Cursor's hard-deny list) — source `related-deferrals.md` (OPEN, low) — overlaps the Cursor host files only loosely (Task 10 touches `.cursor/hooks.json`, not `cli.json`); recommend keep separate.
- Partial sources: `related-deferrals.md` kept 32 of 42 lines and `related-failures.md` kept 2 of 16 lines (both engine-truncated); the dropped rows were not read, so this list may miss candidates, including the `1289-holistic-gate-git-timeouts-and-red-dev` failure row the plan cites. #1290, #1356 and #1357 appear in the plan's own table with keep-separate recommendations.
