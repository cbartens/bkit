## Session Prompt — this run's, newer than everything below

/bkit-plan #1015 publish=false

Applicable decisions & guidance: decision `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion`. Address both diagnosed root causes from the 2026-12-01 comment: (1) scope `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` by current branch `feat/{FID}` / active worktree lock first so stale committed `IN_PROGRESS` `status.jsonl` files on `dev` (`803`, `887`, `895`) never poison journaling (plus decide whether to clean/mark those 3 stale logs); (2) fix `status-holes.ts` Step 8 (`build-group-gate` vs `build-plan-verify`) multi-step attribution; (3) keep completeness advisory for one clean release per `384-tier3-promotion`. Target 1-2 cohesive task groups.

## Issue description — oldest

From [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012), finding E2. First wave of its order of work: move work from workflow prose into the engine (the `bkit` command line tool the workflows call).

### Failing test or CI run

none yet

### What happened

At each workflow close the engine writes a `completeness` row to the run's status log (`docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`). The row compares the engine calls each step should have made with the calls recorded in the journal (`.bkit/core/engine/commands/workflow/completeness.ts`).

- Of 73 rows, 39 are `HOLEY` (calls missing). For build it is 29 of 30. **[re-counted]**
- The rows list 762 missing calls. The most common: `status route` 139, `counters derive` 107, `tasks tick` 97. **[re-counted]**
- Decision `699-completeness-check-no-watermark` and its sibling `699-*` rows in `docs/decisions.jsonl` make the check advisory, so a flagged close changes nothing.

One of two things is true, and the data cannot say which: agents skip mechanical engine calls in nearly every build, or the table of expected calls is wrong.

### What should happen

A flagged close means a call was really skipped, and a build that made its calls is not flagged.

### Steps to reproduce

1. Count the `completeness` rows in the status logs under `docs/plans/*/logs/*/status.jsonl`, by workflow and by state.
2. Pick three flagged build runs. For `status route`, `counters derive` and `tasks tick`, compare the step where the call is expected with the `engine-call` rows of that step.

### How often

29 of 30 build runs; 39 of 73 runs over all workflows.

### Affected area

`.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/workflows/bkit-build.md`.

### Evidence

`docs/plans/202611/logs/914-build-planned-test/status.jsonl:626` is one flagged row.

### References

- Proposed fix, per call: where the skip is real, move the call inside `bkit steps finish` so no agent can skip it; where the table is wrong, correct the table.
- Owner's call once the rows are trustworthy: let a flagged close fail, or delete the audit. A check that flags 97% of builds teaches everyone to ignore it. Changing it from advisory needs a new decision row.
- [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910)
- [#905 — Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905)

**Audit provenance:** [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012).

## Issue comment — posted 2026-11-19T06:32:25.000Z

Moved to milestone v6.4 (2026-11-19, agreed with the owner).

Why: this issue needs a diagnosis before anything can be built. The body says so itself: either agents skip the engine calls in nearly every build, or the table of expected calls is wrong, "and the data cannot say which". Finding out is the debug workflow's job, and that workflow is not used in the v6.3 run until "Ship and debug in local mode" (https://github.com/cbartens/bkit/issues/938) lands, which is also in v6.4. The label stays `next:debug`.

First step when it is picked up (read-only, from the body's steps to reproduce): take three flagged build runs and, for `status route`, `counters derive` and `tasks tick`, compare the step where each call is expected with that step's `engine-call` rows.

## Issue comment — posted 2026-11-24T07:46:18.000Z

2026-11-24 · Tracker organisation

Filed [#1015 — Completeness audit flags 29 of 30 builds and nothing follows](https://github.com/cbartens/bkit/issues/1015) as a **Bug** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#1012](https://github.com/cbartens/bkit/issues/1012).

Former parent: [#1012](https://github.com/cbartens/bkit/issues/1012).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T07:33:31.000Z

2026-12-01 · Opening-round owner decision (v6.4 #1094, decision `1015-fix-resolve-active-run-keep-advisory-one-release`)

Relabeled `next:debug` → `next:plan` after read-only triage diagnosed both root causes behind the 70/71 `HOLEY` build rows:
1. **`resolveActiveRun()` poisoned by 3 stale `IN_PROGRESS` `status.jsonl` files committed on `dev`** (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`): every `--file`-less command falls back to scanning all committed logs, sees `found.length >= 4`, and returns `undefined` (`.bkit/core/engine/commands/lib.ts:602`), silently dropping journaling.
2. **`status-holes.ts` Step 8 attribution mismatch:** `build-group-gate` and `build-plan-verify` share Step 8 in `bkit-build.md`, causing Step 8 calls to be demanded on `build-group-gate` / repeat rounds.

**Owner decisions:**
- Scope `resolveActiveRun` by current branch `feat/{FID}` / active worktree lock first before scanning committed logs (and handle/clean the 3 stale committed logs if appropriate).
- Fix `status-holes.ts` Step 8 attribution.
- Keep completeness **advisory for one clean release** per `384-tier3-promotion` to prove zero false positives before promoting.
