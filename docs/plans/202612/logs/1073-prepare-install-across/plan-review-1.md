Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **The router never sees `bkit-manage`, because no task updates the workflow gate in `AGENTS.md`.** Task 2 adds `manage` to `.bkit/core/.bkit/router.md`, but an agent reads the router only when the prompt names one of the six commands that `.bkit/core/AGENTS.md`'s `- **Workflows:**` line lists, so a `bkit-manage #N` prompt is treated as an ordinary request and Success Criterion 1 ("discoverable through the router") is not met. Add `.bkit/core/AGENTS.md` to Task 2's UPDATE lines. Extend `ROUTED` in `workflow-shape.test.ts` with `manage` in Task 4, after its `upgrade`, because the existing test "router.md names an existing command file for every host and command" needs the five `bkit-manage` mirror files on disk, and only Task 4 writes them. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:621` (Task 2 router line), `:665` (Task 4)
  **Confidence:** likely
  **Evidence:** `.bkit/core/AGENTS.md:8` on local `dev` lists `bkit-design` to `bkit-auto` only; `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:2911-2919` (`ROUTED`, "AGENTS.md sends only a bkit-{command} prompt to router.md") and `:2934-2943` (a mirror file must exist for every host row and routed command); a search of the plan for `AGENTS` and `ROUTED` returns no hit (the same search hit `real parent`, so it ran).
- **Two in-scope design items are neither planned nor parked.** The plan takes WS-16 and the manager's part of WS-17 as its scope, but two of their items map to no task, test or out-of-scope note: WS-16's `DETAILS.md` recovery section with each host's dated facts, and WS-17's flaky re-run (D40), which the plan keeps word for word as the Edge Case "A gate is red only on tests already recorded as flaky … it is re-run once". Newer #1073 text puts recovery guidance in the `.bkit/core/.bkit/` docs and drops the engine that D40 needs, but the plan says neither. For `DETAILS.md`, either add a Task 3 line (take over from the `active` marker and the run journal, orphaned workers, comments that fail to post) or add a coverage note that the newer issue Task 2 text places recovery guidance in `providers.md`. For the flaky row, either add a "Newer #1073 text" note saying what the manager does without #1052's test identity field (the design's own fallback is that every red stops the push), or add a Task 2 line and test that delivers it. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:125` (flaky Edge Case row), `:645-656` (Task 3)
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:1539` (WS-16: "`DETAILS.md` recovery section (take over, end or abandon, … comments not posting) and the measured facts of each host with dates"); `plan-input-1.md:1558` (WS-17 flaky re-run) and `:1226` ("until that exists, no red counts as flaky and every red stops the push"); a search of the plan for `DETAILS` returns no hit while the same search hit `flaky` at `:125`; `DETAILS.md:141` names the manager only by model.
- **The plan departs from owner decision `260-host-failures-write-friction` without saying so.** That ACTIVE row says the manage engine, not the agent, writes a `.bkit/friction.jsonl` row when a host fails to start, stop or list a worker or to wake the manager, and it rejects "an instruction in the workflow file telling the agent to write a friction row". This plan builds no engine, yet its Edge Case says the manager "records the limit" and names no way to do it. State the departure with its key and its approval (the owner's 2026-12-23 scope revision moved WS-9, which holds the detectors, out of #1073). Say where a host limit is recorded in an ordinary run, for example the run's tracker report plus Task 5's `providers.md` § Smooth managed runs status, so the build does not write friction rows by hand. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:143` (Edge Case "A host cannot do something the run needs"), `:321` (Project Context decisions list)
  **Confidence:** likely
  **Evidence:** `related-decisions.md:19582-19599` (`260-host-failures-write-friction`, answered by the owner on 2026-12-04, with the agent-written alternative rejected); `plan-input-1.md:506` (scope revision drops WS-7 through WS-13), `:1422` (the D59 detectors sit in WS-9); a search of the plan for `friction` returns no hit.
- **Q2's recommendation passes over two earlier owner decisions and a documented run rule.** Q2 A runs the five live checks inside the build, while two earlier owner rows moved owner-run live checks out of the build and kept the issue open until they finished (`719-live-checks-deferred-to-owner-use`, `1079-task13-manual-post-release-check`), which is the shape of Q2 B; the recommendation cites only `Decision order` step 1 and names neither row (step 2). Q2 A also has the owner start each manager "from the build's worktree mirrors", while `.bkit/providers.md` § Smooth managed runs says "Run from the main checkout on `dev`", and the plan does not say where workers and their `.worktrees/{FID}` folders end up when the manager runs inside `.worktrees/1073-prepare-install-across`. Re-argue Q2 with both rows and the doc rule named, and state the trade-off each option has against them. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:224-229` (Q2)
  **Confidence:** likely
  **Evidence:** `related-decisions.md:8645-8659` ("The build runs no live checks … the owner's own use after ship is the live check", answered by the owner); `related-decisions.md:19482-19500` ("the feature issue stays open until that check completes"); `.bkit/core/.bkit/providers.md:734` on local `dev`.
- **Task 5 needs real parent issues that no task or question names.** Task 5's DONE WHEN and the issue's matrix row require "a reviewed delivery on a real parent" on each host, and the Concrete Example needs one child that waits on an owner answer and one that does not, but the plan never names those parents or says who picks them, so Task 5 has no defined input and the build stalls there. Add the parent issues each host run uses, or an owner question with a default (for example, the next eligible issues of the #1094 run). (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:676-689` (Task 5)
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:166`, `:683` and `:739` say "a real parent" or "a small real parent" with no issue number; `plan-v1-draft.md:101` (Concrete Example parent #P with children #A and #B).

## OPTIONAL

- **Existing audits that scan every workflow will also scan `bkit-manage.md`, and Task 2 does not name them.** `owner-wait-rows.test.ts` expects exactly the five phase workflows to contain "end turn → wait for the answer(s)" and then requires `owner-pause` status rows, which the manager cannot write without a status file. `ask-point-authority.test.ts` flags any unclassified `**Q{n} — …:**` pause heading, `PAUSE_QUESTION` or owner-pause command in any workflow, and scans every workflow for Group 4 authority handed to the manager. `hosts.test.ts` requires a `- **Narrate:**` progress clause in every workflow. Name these in Task 2's DONE WHEN. Say that the manager's owner-question shape avoids the pause markers, or, if it needs authority rows, that those rows go into § Managed-run ask-point authority after #1300 lands, because #1300 edits that section.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:628-631` (Task 2 DONE WHEN)
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:30-54`; `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1509-1514`, `:1714-1716`; `.bkit/core/engine/render/hosts.test.ts:770-803`.
- **The existing header test measures the manager before host selection, and the shared render matrices use the wrong Claude copy.** `workflow-shape.test.ts` measures `substituteWorkflow(workflow(name), tracker).output`, so with `manage` in `ALL` it measures a header that still holds all five hosts' blocks, not any host's copy. `catalog-parity.test.ts` and `hosts.test.ts` use the tracker-only text as the Claude copy, not `applyClaudeCommand`. Say whether the new per-host header test replaces or adds to the all-host check. Switch the Claude entry of those matrices to `applyClaudeCommand`, so the shared contract tests check the copy Claude actually receives.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:633` (header test), `:502-513` (test changes)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3707-3715`; `.bkit/core/engine/audits/workflows/catalog-parity.test.ts:95`; `.bkit/core/engine/render/hosts.test.ts:777-778`.
- **The CLI-call test checks verbs and flags, but not flag values.** `bkit issues comment --workflow-heading` accepts only `design|plan|build|debug|ship|auto`, and comment diagnostics skip any other workflow name. A manager report that copies `bkit-auto`'s `--workflow=auto --workflow-heading` pattern with `manage` would pass the planned test and fail at run time. Extend `manage calls only verbs and flags the CLI has` to flags that take a fixed set of values.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:634`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/issues.ts:473-480`, `:620`; `.bkit/core/engine/commands/workflow/tracker.ts:1615`; `.bkit/core/workflows/bkit-auto.md:132`.
- **The Rules-file test passes when the line names only one of the two sections.** The planned test fails only "on a **Rules file:** line that names neither", while the manager's plan-check input asks for the standard line plus pointers to both sections. Make the test fail unless both sections are named. Say whether the standard `- **Rules file:** Read .agents/rules.md → follow all rules.` clause, which all six workflows carry word for word, stays as it is with the pointers added beside it, or `bkit-manage.md` joins that clause's `except` list.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:636`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:13`; `.bkit/core/workflows/bkit-*.md:12`.
- **The live runs can start before the full test suite has run, and a defect they find has no route.** With one group, the group gate runs after Task 5, so the five live runs can use code that later changes. Add `pnpm bkit:gate:static-unit-integration` to Task 4's DONE WHEN. Say what happens when a live run finds a defect in `bkit-manage.md`: a fix inside Task 5, with a second owner ceiling raise under Q3, or a follow-up issue. Today Task 5 can only record it as a "limitation".
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:667-670`, `:682-686`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:579` (one group of five tasks); `scripts/gate/bkit-text-ceiling.mjs:39` (the ceiling counts `.bkit/core/workflows/*.md`).
- **Open host defects that the Cursor and Antigravity live runs depend on are named only as overlaps.** #1289 (Cursor ignores all bkit hooks, so its guardrails do not run) and #1305 (the rules re-read after compaction on Cursor and Antigravity) decide whether a manager on those hosts keeps § Manager Rules and the owner-answer guard. Say whether Task 5's Cursor and Antigravity runs wait for them, or record them as host limits.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:24-27`, `:43`
  **Confidence:** possible
  **Evidence:** `plan-v1-draft.md:43` lists #1289 as related only; `:27` says the plan relies on today's compaction re-read.
- **Some audits list the workflows by name and will not cover the new one.** `workflow-fence-syntax.test.ts`, `runtime-prose-audit.test.ts` and `generated-marker.test.ts` name the six workflows explicitly, so `bkit-manage.md`'s bash blocks and prose get no check there. Add `manage` to those lists where the check applies to a non-step workflow.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:500-517` (Tests)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts:101`; `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:23`; `.bkit/core/engine/audits/workflows/generated-marker.test.ts:33`.
- **One of Task 3's grep checks already passes today.** `.bkit/core/.bkit/prompts.md` already contains "bkit-manage run", so `git grep -n 'bkit-manage'` hitting that file proves nothing. Check for `/bkit-manage <issue>` instead.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:654`
  **Confidence:** proven
  **Evidence:** `.bkit/core/.bkit/prompts.md:262` on local `dev`.

## OUT OF SCOPE

- One shared per-host workflow render function, used by the install modules and by every test matrix (`catalog-parity.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` each build the five-host list by hand), so that a new render step such as host selection reaches every path at once.
- A `manage` heading for `bkit issues comment --workflow-heading` (`.bkit/core/engine/commands/workflow/issues.ts:473`), so manager reports get a standard heading; this is an engine change outside "no new CLI" and belongs with #1352.

## SUGGESTED SCOPE EXPANSION

- `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` — `related-deferrals.md` (OPEN, LOW) — overlaps the `providers.md` edits in Tasks 1, 3 and 5, including Cursor's row — keep deferred unless the owner folds it into Task 5's Cursor status edit.
- `1053-upgrade-leaves-stale-challenge-low-bkit-core-engine-install-modules-index-ts-202` — `related-deferrals.md` (OPEN, LOW) — overlaps Task 4's install and upgrade of the new mirror paths (`listRenderedMirrors`) — keep deferred.
- `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` — `related-deferrals.md` (OPEN, LOW) — overlaps the compaction re-read the manager relies on — keep with #1305.
- #1294 Let a manager run workers on other hosts by a configured order — `plan-related-issues.md` (open) — overlaps the host-tools sections of `bkit-manage.md` — keep separate.
- `related-failures.md` is truncated (2 of 5 lines kept, both CLOSED); the dropped lines were not read, so failure-ledger candidates beyond the plan's own two rows are unknown, not absent.
