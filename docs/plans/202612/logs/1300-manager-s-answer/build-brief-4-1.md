# Brief: group 4 — What the build reads and shows, and the docs

Plan: Record who answered each decision pause (owner, manager or worker) Implementation Plan

## Why and what

### Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, on a point (`build.plan`) only the owner may answer.

This plan:

- Renames the `decision-answer.by` values per the owner's 2026-12-21 naming decision: `by` says who decided (`owner`, `manager`, `worker`), `why` says how (`headless`, `ask:false`, `settled`, `rerun`, `managed-run`).
- Adds `bkit decisions apply --by=manager`, which checks each chosen option against the managed-run authority rules and refuses an owner-only answer.
- Makes `bkit decisions answers` ignore a manager answer outside an active managed run bound to the decision file's FID.
- Prints, in a bound managed run, who may answer each option and the command for each (the issue's 2026-12-24 comment; settled as Assumption 7). The owner command takes the form for the manager's host, read from a `host` file the manager writes beside the run's `active` marker; a run with no `host` file prints both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`). `/bkit-manage` (#1073) writes that file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work.
- Fixes the readers that match `by` by exact value, and rewrites rows written before the rename once, during `bkit upgrade`, in the checkout it runs in only; another worktree's logs are rewritten by its own upgrade once it has merged the new engine (the owner's answers to Q2 and Q128, decision `1300-old-by-values-migrated-on-upgrade`).

**Source:** `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` (bug-shape issue body, four comments, owner naming decision). No design doc and no earlier plan exist. Workstreams: none named, so the whole issue is in scope. Plan caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

**Workstream dependencies:** None.

**Ledger rows this change closes at ship:** the issue's 2026-12-21 comment marks three deferrals as covered and asks to close them when this lands. This plan closes two of them: `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`. The third, `1153-manager-answer-command-and-attribution-readers`, is not closed by this plan: the plan builds only its command and summary parts, and its other parts are re-deferred under `1300-oos-manager-attribution-readers-rest` (`Out of Scope`); `Suggested Scope Expansion` row 1 leaves folding them in to the owner. The open failure `manager-try-again-rerun-grants-no-fix-round` is the same defect seen from the loop side: Task 6's route test covers it. No runbook task writes or closes a ledger row.

**Related Issues:**

- #1300 — A manager's answer can only be recorded as headless or owner (OPEN) — https://github.com/cbartens/bkit/issues/1300
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/1347
- #260 — Create and refine the bkit-manage prompt (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1153 — Who may answer each ask-the-human rule in a managed run (CLOSED) — https://github.com/cbartens/bkit/issues/1153
- #1193 — Status rows: one set of types for owner and manager directions (CLOSED) — https://github.com/cbartens/bkit/issues/1193
- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction (CLOSED) — https://github.com/cbartens/bkit/issues/1288
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/1046
- #1234 — Let the owner answer from any chat through the host's Allow prompt (CLOSED) — https://github.com/cbartens/bkit/issues/1234
- #1342 — Batch owner decisions throughout managed runs (CLOSED) — https://github.com/cbartens/bkit/issues/1342
- #1341 — Feature: Reduce interruptions in managed runs across hosts (CLOSED) — https://github.com/cbartens/bkit/issues/1341
- #1335 — Plan review ignores its ask setting in managed runs and at ship (OPEN) — https://github.com/cbartens/bkit/issues/1335
- #1073 — Prepare and install /bkit-manage across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1073

---

### Narrative

In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer.

### Success Criteria

1. `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
2. `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point.
3. Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
4. Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop.
5. `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID.

Source: the #1300 issue body, `### Narrative` and `### Success Criteria`, word for word; the owner had #1300 retyped as a Task with this wording on 2026-12-24 (answer to Q1).

### Out of Scope

The issue has no `Out of Scope` section. The plan review and scope check named these exclusions; each has a `docs/deferrals.jsonl` row.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A liveness contract for `<git-common>/bkit-outbox/manage/*/active` markers: who writes a marker, what it holds, and when it is removed (deferral `1300-oos-managed-run-marker-liveness`) | `Exempt`: the plan records and checks who answered; a liveness signal is a new contract with the manual manager prompt, which this repository does not hold; the owner chose to make marker removal the manager's job instead (answer to Q8). | The manager prompt on #260, or the managed-run marker work in #1073. |
| The rest of deferral `1153-manager-answer-command-and-attribution-readers`: `via` / `words` checks on `owner-answer` and `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note (deferral `1300-oos-manager-attribution-readers-rest`) | `Exempt`: the manager's command, its checks and the summary listing meet the issue's goal; the rest adds reporting on top of them. | #260 WS-5 and WS-14, and #1073, as the original row names. |
| Failure `later-group-takeover-invisible-to-gate-rerun`: the gate re-run in `decisions route` looks for pending takeovers in the current group only (deferral `1300-oos-later-group-takeover-gate-rerun`) | `Exempt`: it concerns takeover scoping in `decisions route`, not who answers; the plan does not change that code. | Its own fix, from the failure row. |
| Reconcile authority row `prompt:gate-opt-out-forbidden` (Group `2`, workers may take a manager `Fix now` for an opt-out) with `whoMayAnswer`, which makes the `forbids it` hard blocker owner only for every option (deferral `1300-oos-gate-opt-out-authority-reconcile`) | `Exempt`: `whoMayAnswer` fails closed to the owner, which is safe; letting the manager answer it widens manager authority, which is an owner decision. | A later change to `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `whoMayAnswer`. |

### Sensitive-file changes

**Sensitive-file changes:**
- `.bkit/core/engine/install/version-file.ts` (Task 1): `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today, so `bkit check` never records a drift hash for a run log the upgrade rewrites. It removes no hash that exists today, because the install never wrote a status log. Listed because the file decides what `bkit check` treats as drift. Approved by the owner exactly as written: "Q115 A", 24 December 2026, https://github.com/cbartens/bkit/issues/1300#issuecomment-8033302510.

## Where it fits

- Group 1: Rows name who decided — done
  - TASK 1: Rewrite old `by` values once during `bkit upgrade` — gaps carried by TASK 11 — done
  - TASK 2: Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun` — done
  - TASK 3: Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11 — done
  - TASK 4: Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run — done
- Group 2: The upgrade migration stays in its own checkout — done
  - TASK 11: Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal — done
- Group 3: Who may answer, and the manager's answer command — done
  - TASK 5: Decide in the engine who may answer each option of a build pause — done
  - TASK 6: Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — done
  - TASK 7: Refuse a manager answer that only the owner may give, before anything is written — done
  - TASK 12: Read a challenge task's severity and fixable line through `parsePlanBlocks` in `whoMayAnswer` — done
- Group 4: What the build reads and shows, and the docs — this group
  - TASK 8: Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it — open
  - TASK 9: Show who may answer each option, with the commands, at a bound managed-run pause — open
  - TASK 10: Bring the catalogs, rules and project docs in line with the new values and the manager command — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it
  - **UPDATE:** `answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: an item whose `by` is `manager` prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"` unless `managedRunFor(cwd, fid)` holds; other items unchanged; the `output` description names `flag`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Decision Pause step 5 treats an item that `decisions answers` prints with a `flag` as unanswered: step 4 asks the owner about it, and step 5 records only his reply with `--by=owner`, never the manager's choice; word-neutral, balancing added words by trimming filler in the same file (knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`)
  - **UPDATE:** `.bkit/instructions.md`: the matching `## Local Instructions` lines, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now`, which keeps passing
  - **READ:** `docs/testing.md`: § A guard asserts the rule, not the sentence that explains it
  - **DEPENDS ON:** 3, 4, 6
  - **DONE WHEN:** the two tests below pass, and `answers prints a manager answer inside a bound managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` pass; `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged. A marker that lists other FIDs is covered by Task 4's `managedRunFor` tests (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer outside an active managed run and flags it` fails on the manager's answer being printed with no `flag`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 asks the owner about an item decisions answers flags` fails on step 5 holding no rule for an item `decisions answers` prints with a `flag`, so a flagged manager `Fix now` falls to `--by=owner --answer`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Show who may answer each option, with the commands, at a bound managed-run pause
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: when `managedRunFor` returns a run folder, build `Who may answer:`, one line per unanswered question (`Q{n}: manager may answer {letters and options}. Only the owner may answer {letters and options}.`, or `Q{n}: owner only ({point}).`), then the manager command and the owner command, each with the absolute decision file path and the bkit path from `resolveBkitBinary`; build the block before the early return for a pause with no loop `decision-counts` row (line 296), so a `PLAN_REVIEW` or unclassified pause shows it too
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: the owner command's form comes from the first line of `{run folder}/host`, trimmed: `codex` → the Codex form (`npx bkit decisions apply --by=owner …`); `claude`, `cursor`, `opencode` or `antigravity` → the other-hosts form (`"<BKIT>" decisions apply --by=owner …`); a missing or unreadable file, or any other name, → both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`); the file is only compared against those names, never run or joined into a path
  - **READ:** `ModuleName` in `.bkit/core/engine/install/manifest.ts`: the five host module names the `host` file holds
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the absolute bkit path, which falls back to a `PATH` search; tests pin `node_modules/.bin/bkit` in the temporary checkout or assert the command's shape, so they do not depend on the machine
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` per-option answer
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails, the `Owner answers` row, for the two standard owner forms
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** the five tests below pass, and `counts show is unchanged outside a managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes; `pnpm build` leaves `dist/` matching the source. A plan review takes the same early-return path as the unclassified pause below, and Task 5's `a plan review is the owner's and names ask:build.plan` proves its point (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who may answer each option in a bound managed run` fails on `show` holding no "Who may answer" block
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows an unclassified pause as owner only` fails on `show` holding no "owner only (unclassified)" line
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (one `it.each` over a run with no `host` file and one whose `host` file names no known host, its title without `%s`, so both rows report this name) fails on `show` holding no `--by=manager` command line and no owner form labelled with its host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows only the owner command form for the host the run's host file names` (one `it.each` over `codex` and `claude`, its title without `%s`, so both rows report this name) fails on `show` holding no owner command, or both owner forms, instead of only the form for the named host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check shows the same who-may-answer lines on resume` fails on the `check` output's `show` holding no "Who may answer" block

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Bring the catalogs, rules and project docs in line with the new values and the manager command
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: status row table `decision-answer` (`by` and `why` values, line 316, keeping `ship`); the verify-pause coverage row that says `by` = `rerun` records a resume (line 539) reads `why` = `rerun`; § Ask points `--by=worker` and `by: worker` (lines 1020, 1024 and 1054, naming `--by=headless` and `by` `headless`); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, an owner-only answer exits 7, and a bound pause shows the `Who may answer` block
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority **Active-run boundary and resolution** gains one bullet: at run start the manager writes its host name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`, and the `Who may answer` block prints that host's owner command form, or both forms, each labelled with its host, when the file is missing or names another host (the owner's answer to Q5); word-neutral, balanced by trimming filler in the same file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority's stale-marker sentence says that removing a finished run's marker is the manager's job, because the engine treats any marker that lists the FID as live (the owner's answer to Q8)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: replace the `headless` / `rerun` note with the `by` values (`owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`) and the `why` values, including that a re-run row says `by: manager` in a bound managed run, else `by: owner`; § Ledgers & Writers names `bkit decisions apply --by=worker`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails `Owner answers` row (line 323): `--by=manager` and `--by=worker` get no ask and no refusal on any host
  - **UPDATE:** `.bkit/core/.agents/rules.md`: **Decide or ask** names `bkit decisions apply --by=worker` and records the manager's answer with `bkit decisions apply --by=manager`, word-neutral
  - **UPDATE:** `.bkit/instructions.md`: synced by `pnpm instructions:sync` after the dry run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records `decision-answer` rows (`by`, `why` values; `build.plan` row "owner or worker answers")
  - **UPDATE:** `docs/testing.md`: § Key test files: only the rows whose description this change makes wrong (for example `owner-wait-rows.test.ts`, line 806, which names `--by=headless`); add no row that copies a test name (the owner's test-trim answer)
  - **UPDATE:** `docs/observability.md`: § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file rules.md` before editing the rule
  - **READ:** `docs/testing.md`: § Authoring rule test coverage for the tests a rule edit runs
  - **DEPENDS ON:** 1, 2, 3, 4, 6, 7, 8, 9
  - **DONE WHEN:** ``git grep -n -E 'by=headless|by: headless|by=rerun|by: rerun|`headless`, `rerun`|`by` = `rerun`|`by` `headless`' -- .bkit/core/.bkit .bkit/core/.agents .bkit/core/workflows docs/data-schema.md docs/testing.md`` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `pnpm bkit:gate:static` passes (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts`, `pnpm bkit:text:ceiling check` with `scripts/gate/bkit-text-ceiling.json` unchanged).
  - **TEST FIRST:** n/a — docs and generated mirrors only; the Static tier checks them.

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Rewrite old `by` values once during `bkit upgrade` — gaps carried by TASK 11 — `.bkit/core/engine/ledgers/migrate.ts`, `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/install/version-file.ts`, `docs/migrations.md`
- TASK 2 (group 1, done): Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun` — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`
- TASK 3 (group 1, done): Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11 — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/plans.test.ts`, `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/checks/tips/index.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`
- TASK 4 (group 1, done): Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run — `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`
- TASK 5 (group 3, done): Decide in the engine who may answer each option of a build pause — `.bkit/core/engine/shared/settings.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/plan-blocks.ts`, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/commands/workflow/summary.ts`
- TASK 6 (group 3, done): Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/.bkit/cli.md`
- TASK 7 (group 3, done): Refuse a manager answer that only the owner may give, before anything is written — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/.bkit/cli.md`

Reuse Inventory rows left out: 8; Architecture entries left out: 3 — read them in docs/plans/202612/1300-manager-s-answer-plan.md § Reuse Inventory and § Architecture & Component Changes.
