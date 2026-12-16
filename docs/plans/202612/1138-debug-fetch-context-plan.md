<!-- bkit:anchor
baseSha: f0bd90fd3cf59eb172d61a6f4f5eb94120ca47bc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Debug Fetch Context Per-Round Keying Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

In `.bkit/core/workflows/bkit-debug.md`, `{DEBUG_ATTEMPT}` numbers the debug workflow invocation (`1` for the first run, `2` for a later run), while `{NORMAL_ATTEMPT}` numbers the test round inside the active invocation (`1`, `2`, `3`, derived from `debug-run-tests` rows). Today Step 3 (`Run Tests`) and Step 4 (`Fetch Context`) name `context-tests-local-{DEBUG_ATTEMPT}.md`, `context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh`, `context-*-{DEBUG_ATTEMPT}.md`, `context-related-{DEBUG_ATTEMPT}.md`, and `tmp/bkit-clamp-{FID}-context-fetch-{DEBUG_ATTEMPT}.jsonl` after `{DEBUG_ATTEMPT}` alone, and Step 4 gates customisation variation on `{DEBUG_ATTEMPT} > 1`. Inside a single multi-round `/bkit-debug` run (`DEBUG_ATTEMPT = 1`, `NORMAL_ATTEMPT = 1 -> 2 -> 3`), Step 4 never varies its queries, every later round overwrites round 1's scripts and fetched evidence, and `@bkit-debug-failure-diagnose` has no structured section to tell the next Step 4 pass which log window or filter missed the failure.

Keying on `{NORMAL_ATTEMPT}` alone would invert the collision across runs (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1` would overwrite run 1 round 1, especially alongside `#979` resetting fix/soak budgets per run). Per `#1138` (`### What should happen`) and the 2026-12-01 build-readiness audit comment, Step 4 must key per-round variation and artifacts on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`, Step 3's `context-tests-local` capture must use `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` so `context finalise` globs only the current round, `bkit-debug-failure-diagnose.md` must expose `## Context Gaps` so Step 4 adjusts missed windows/filters on the next round, and selected-CI blocks must preserve pinned evidence within the same `ciGeneration`. This plan implements that contract across `clamp-log.ts`, `steps.ts`, `context.ts`, `bkit-debug.md` Steps 3, 4, 5, 6 and 8, `bkit-debug-failure-diagnose.md`, and `.bkit/core/.agents/context.md`.

**Related Issues:**

- #1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds (open) — https://github.com/cbartens/bkit/issues/1138
- #906 — Fetch Context: agents pick the search terms and log queries (closed) — https://github.com/cbartens/bkit/issues/906
- #979 — Debug: fix attempts never reset when a later run starts (open) — https://github.com/cbartens/bkit/issues/979

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Process Sketch

- **WHEN** Step 3 (`Run Tests`) runs round `NORMAL_ATTEMPT` of debug run `DEBUG_ATTEMPT` **→ THEN** it writes `{OUTBOX}/context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.log` and `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`, preserving prior rounds' test captures.
- **WHEN** `@bkit-debug-failure-diagnose` finds that a fetched `context-*` source missed the failure window, severity, filter or tail limit **→ THEN** it records the concrete adjustment per source under `## Context Gaps` (`None` when fetched evidence covered the failure or when no `context-*` source was supplied, as in `/bkit-build` Step 13).
- **WHEN** Step 3 fails on round 2+ (`NORMAL_ATTEMPT > 1`) and loops to Step 4 (`Fetch Context`) **→ THEN** Step 4 reads `## Context Gaps` (and soak logs in `SOAK` mode), varies unpinned block customisations, writes `context-fetch-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}-{IDX}.sh` and `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`, and `context finalise` records `step-done` with `attempt = NORMAL_ATTEMPT` and only that round's non-empty `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` artifacts.
- **WHEN** CI is selected and Step 4 runs on round 2+ within the same `ciGeneration` with an unchanged `context=ci` script **→ THEN** `bkit context fetch` re-validates the prior artifact's payload against the active selection (`ciSelectionIdentity`, `ciEvidenceProblem`) and reuses it into `context-ci-<name>-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` without a redundant remote API fetch; **IF** `## Context Gaps` widened the `ci` script's log tail or filter (keeping `BKIT_CI_*` pins and receipt), `ciGeneration` advanced, **or** the prior artifact is missing, empty or fails re-validation **→ THEN** `bkit context fetch` executes the script and validates the receipt fresh.
- **IF** a caller passes both `--round` and `--attempt` (with or without `--log`), a malformed `--round` value, or a `--round` that disagrees with the active run in `--file` **→ THEN** the command exits `2` (`EXIT.USAGE`) with stderr naming that refusal reason, before writing any artifact or clamping any file.
- **IF** a second `/bkit-debug` invocation starts (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1`) **→ THEN** its artifacts key on `2-1`, leaving run 1's `1-1` and `1-2` artifacts untouched regardless of whether fix/soak budgets reset per run (`#979`).

### Concrete Example

**Setup:** An operator starts `/bkit-debug #42` (`DEBUG_ATTEMPT = 1`) in a repository with `vercel` (`context=runtime`) and `github` (`context=ci`) enabled in `.agents/context.md`, targeting a selected failing GitHub Actions run (`runId = 123`, `ciGeneration = 1`).

**Steps:**

1. Round 1 (`NORMAL_ATTEMPT = 1`): Step 3 records `context-tests-local-1-1.md` (`source: ci`, `Verdict: FAIL`). Step 4 writes `context-fetch-1-1-1.sh` and `context-fetch-1-1-2.sh`, fetches `context-ci-github-1-1.md` and `context-runtime-vercel-1-1.md` (last 15 minutes), and `context finalise --round=1-1` commits those round `1-1` artifacts (`attempt: 1`).
2. Step 6 (`@bkit-debug-failure-diagnose`) diagnoses the failure, notes under `## Context Gaps` that `context-runtime-vercel-1-1.md` covered only 15 minutes and missed the deploy cold-start 45 minutes earlier (`widen --since to 1h`), and Step 7 commits a first fix (`ciFixDone = true`).
3. Round 2 (`NORMAL_ATTEMPT = 2`, still `DEBUG_ATTEMPT = 1`, `ciGeneration = 1`): Step 3 runs the local gate (`source: local`), fails (`Verdict: FAIL`), and writes `context-tests-local-1-2.md` without touching `context-tests-local-1-1.md`.
4. Step 4 sees `NORMAL_ATTEMPT = 2 > 1`, reads `debug-failure-diagnose-1.md` § `Context Gaps`, keeps `context-fetch-1-2-1.sh` (`ci`) pinned and unchanged (so `context fetch` reuses the validated `ciGeneration = 1` CI payload into `context-ci-github-1-2.md`), widens `context-fetch-1-2-2.sh` (`runtime`) to `--since 1h` (writing `context-runtime-vercel-1-2.md`), and `context finalise --round=1-2` commits only `context-*-1-2.md` (`attempt: 2`).

**Outcome:** Both `context-*-1-1.md` and `context-*-1-2.md` (along with `context-fetch-1-1-*.sh` and `context-fetch-1-2-*.sh`) remain intact on disk; Step 6 round 2 receives the widened `1-2` runtime logs alongside the preserved `1-2` CI evidence, and Step 7 lands the verified fix.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Round 2+ in run 1 (`DEBUG_ATTEMPT = 1`, `NORMAL_ATTEMPT = 2`) | Writes `context-*-1-2.md` and `context-fetch-1-2-{IDX}.sh`; `context finalise` globs `^context-.*-1-2\.md$` and ignores `1-1` artifacts. |
| Fresh run 2 after run 1 (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1`, with or without `#979` budget reset) | Writes `context-*-2-1.md` and `context-fetch-2-1-{IDX}.sh`; run 1's `1-1` and `1-2` files remain untouched. |
| Resumed `IN_PROGRESS` run after Step 3 round 2 (`status resume` restores `NORMAL_ATTEMPT = 2`) | Step 4 uses `1-2` (`--round=1-2` matching `--file`); no round skew or duplicate counter increment. |
| Escalation to `SOAK` mid-run (round 3, `DEBUG_MODE = SOAK`) | Step 4 keys on `1-3`, reads `## Context Gaps` and `debug-failure-soak-*-log.md` to vary unpinned blocks, and Step 8 reads the `1-3` artifacts plus accumulated active-run history. |
| Selected CI on round 2+ within same `ciGeneration`, `context=ci` script unchanged | `context fetch` verifies an earlier `DONE` `context-fetch` row for the same `ciGeneration` and `ciSelectionIdentity`, a clamp record whose basename matches this block exactly with matching script `source` and compatible `render` (`undefined` matches `undefined`; `"raw"` matches `"raw"`; `"table"` accepts `"raw"` or `"table"` and emits `render: record.render`), and a prior payload that passes `ciEvidenceProblem` against the active selection, then copies the validated `context-ci` artifact to `1-2` without hitting the remote CI API, and emits `outcome: "checked"`. |
| Selected CI on round 2+ within same `ciGeneration`, prior `context-ci` artifact unchecked (missing or mismatched receipt, `complete: false`, `===== TRUNCATED:`), missing or empty | `context fetch` does not reuse it: it executes the `context=ci` script and validates the receipt fresh, never emitting `outcome: "checked"` for the prior payload. |
| Selected CI on round 2+ within same `ciGeneration`, `## Context Gaps` widens `CI_LOG_TAIL` in `context=ci` script | Script differs from prior `source`, so `context fetch` executes the updated script with `BKIT_CI_*` pins and validates the `bkit-ci-evidence:` receipt fresh. |
| Selected CI replaced by a new prompt URL (`ciGeneration` advances `1 -> 2` in run 1) | `ciGeneration` differs from prior `context-fetch` row, forcing a fresh `context fetch` execution and receipt check against the new selection. |
| Duplicate unnamed or same-pair consumer blocks (`context=e2e`, `idx = 2`) | Artifact path preserves block ordinal before the round key (`context-e2e-2-1-2.md`), never colliding with round `2-1` of a single block (`context-e2e-2-1.md` vs named/indexed `suffix`). |
| Legacy `--attempt=1` caller without `--round` | Continues to write `context-*-1.md` and `tmp/bkit-clamp-{fid}-{step}-1.jsonl`; passing both `--round` and `--attempt`, or malformed `--round` (`0-1`, `1`, `1-a`), exits `2`. |
| Bare-integer `finalise` key (`--attempt=2`, or `--file`-only on run 2 before any `DONE` `debug-run-tests` row) in a directory that also holds compound artifacts (`context-ci-github-1-2.md`) | `finalise` excludes compound `*-<d>-<n>.md` files unless they match an enabled known block's `${prefix}-${suffix}${key}.md` (covering both duplicate blocks and digit-suffixed single blocks such as `prod-1`), so run 1 round 2 artifacts never join the bare-key set. |
| `--round` disagrees with active debug run's `debugAttempt` or `debug-run-tests` count in `--file` (including `--round=1-2` against `0` `DONE` `debug-run-tests` rows) | `context` verbs exit `2` (`EXIT.USAGE`) before running the script or recording a row. |
| Run 2 round 1 (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1`) after run 1 wrote `## Context Gaps` | Step 4 varies unpinned blocks from prior-run scripts but applies no `## Context Gaps` adjustment from run 1's diagnosis reports. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `clampLogPath` and `roundKey` accept compound `{debugAttempt}-{normalAttempt}` suffixes (`1-2`) alongside positive integers | Unit | `.bkit/core/engine/ledgers/clamp-log.test.ts` | 1 |
| `roundKey` rejects malformed round strings (`0-1`, `1-0`, `1`, `a-b`, `1--2`) with `EXIT.USAGE` | Unit | `.bkit/core/engine/ledgers/clamp-log.test.ts` | 1 |
| `bkit steps finish --clamp-log` reads clamp records from a compound `{debugAttempt}-{normalAttempt}` clamp log | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit context clamp-log`, `run-block`, `fetch` and `finalise` key artifacts and clamp logs on `--round=1-2`, isolating `1-2` from `1-1` and `2-1` and recording `attempt: 2` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 2 |
| `bkit context run-block` and `finalise` derive `{debugAttempt}-{normalAttempt}` from `--file` when `debug-run-tests` DONE rows exist, and keep bare `{debugAttempt}` when none exist | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 2 |
| `bkit context` verbs refuse `--round` combined with `--attempt`, malformed `--round`, or `--round` mismatching `--file` (zero-row count included) with exit `2` and stderr naming each refusal reason (not `unknown flag`), across `LOG_FLAGS` verbs (`clamp`, `clamp-log`) and `ATTEMPT_FLAGS` verbs (`run-block`, `finalise`), leaving the `context clamp` target file unchanged | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 2 |
| `bkit context finalise` with a bare-integer key excludes compound `*-<d>-<n>.md` artifacts of other runs while keeping any enabled known block's `${prefix}-${suffix}${key}.md` (including digit-suffixed single blocks) | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 2 |
| `bkit context run-block` exposes `DEBUG_ATTEMPT`, `NORMAL_ATTEMPT` and `DEBUG_ROUND` in the child block environment on compound rounds | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 2 |
| `bkit context fetch` reuses the validated `context-ci` artifact on round 2+ within the same `ciGeneration` when the `ci` script is unchanged | Unit | `.bkit/core/engine/commands/workflow/context-fetch.test.ts` | 2 |
| `bkit context fetch` re-executes and re-validates the `context=ci` script on round 2+ when the script changes (`## Context Gaps`) or `ciGeneration` advances | Unit | `.bkit/core/engine/commands/workflow/context-fetch.test.ts` | 2 |
| `bkit context fetch` never reuses an unchecked (invalid or missing receipt, `===== TRUNCATED:`), missing or empty prior `context-ci` artifact, or one from a differently named block sharing its stem, and falls back to fresh execution | Unit | `.bkit/core/engine/commands/workflow/context-fetch.test.ts` | 2 |
| `bkit-debug.md` keys Step 3 `context-tests-local` and Step 4 scripts, `context-related`, `clamp-log`, `fetch` and `finalise` on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` and varies on `{NORMAL_ATTEMPT} > 1` using `## Context Gaps` | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 3 |
| `bkit-debug.md` Step 3 `tests run` writes `--artifact` to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-debug-failure-diagnose.md` defines `## Context Gaps` in Process and Output format | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 3 |
| Compound `context-related-1-2.md` stays excluded from summary documentation warnings | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| Compound `context-tests-local-1-2.md` keeps the log-file template classification of `context-tests-local-1.md` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| Multi-round `/bkit-debug` run (`DEBUG_ATTEMPT = 1`, `NORMAL_ATTEMPT = 1 -> 2`) preserves `1-1` and `1-2` `context-tests-local` and `context-ci` artifacts without mutating `DEBUG_ATTEMPT` | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |
| Run 2 (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1`) and `ciGeneration` replacement (`1 -> 2`) write isolated `2-1` and `1-3` context artifacts and pass `status-holes` evidence checks | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Additive CLI flag `--round` (`{debugAttempt}-{normalAttempt}`):** Added to `bkit context clamp`, `clamp-log`, `ledger-scan`, `diff`, `run-block`, `fetch`, and `finalise` (mutually exclusive with `--attempt`), and accepted as the `<key>` suffix of `bkit steps finish --clamp-log=<step>:<key>`. Existing `--attempt` callers remain supported with unchanged single-integer naming. The compound `steps finish --clamp-log` suffix keeps parity with `clampLogPath`; no workflow caller passes it yet, because Step 3's `{CLAMP_FLAG}` keeps `--clamp-log=debug-run-tests:{NORMAL_ATTEMPT}` (see `Out of Scope`).
- **Per-round debug context artifact and script names:** Inside `/bkit-debug`, Step 3 and Step 4 artifacts move from `context-*-{DEBUG_ATTEMPT}.md` and `context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh` to `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` and `context-fetch-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}-{IDX}.sh` (and `--file`-only calls to `bkit context run-block|fetch|finalise` derive `{debugAttempt}-{normalAttempt}` once the active debug run holds at least one `DONE` `debug-run-tests` row). Child block scripts additionally receive `NORMAL_ATTEMPT` and `DEBUG_ROUND` in their environment alongside `DEBUG_ATTEMPT`.
- **New diagnosis output section `## Context Gaps`:** Added to `.bkit/core/prompts/bkit-debug-failure-diagnose.md` between `## Related Issues` and `## Failures`. No change to the machine-parsed header above `<!-- verdict:end -->`.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Existing single-number `--attempt` callers of `bkit context` keep their current behaviour unchanged when `--round` is omitted and no active-run `debug-run-tests` row exists in `--file` → if a caller passed `--attempt` expecting compound naming, its artifacts would still carry a single number.
- **Assumption:** Subagent report filenames in Steps 5, 6, 7 and 8 (`debug-failure-reproduce-{NORMAL_ATTEMPT}.md`, `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`, `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md`, `debug-failure-soak-{NORMAL_ATTEMPT}-log.md`) remain unchanged → if those filenames change independently of this plan, Step 4's lookup of the active run's previous-round `debug-failure-diagnose-*.md` and `debug-failure-soak-*-log.md` would miss `## Context Gaps` or read a report from the wrong run.
- **Assumption:** The build can add the new `bkit-debug.md` and `bkit-debug-failure-diagnose.md` prose word-neutrally, trimming an equal number of filler words in the same files, so `pnpm bkit:text:ceiling check` stays at `scripts/gate/bkit-text-ceiling.json` without an owner-run `raise` → if the edit cannot stay word-neutral without losing an instruction, the build step records a `BLOCKED` line asking the owner to run the interactive ceiling `raise`.
- **Assumption:** `#979 — Debug: fix attempts never reset when a later run starts` (https://github.com/cbartens/bkit/issues/979) keeps `DEBUG_ATTEMPT` as the 1-based run number while resetting `FIX_ATTEMPT` and `SOAK_ATTEMPT` per run → if `#979` ever reset `DEBUG_ATTEMPT` to `1` on every run, run 2 round 1 would collide with run 1 round 1 under `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`.
- **Q1 — Reusing checked CI logs on later rounds:** When a debug run starts from a pinned failing CI run and loops to a second fix round without changing which CI run is selected, should the context step reuse the already-checked CI log capture unless the diagnosis asked to widen or change the CI log query? → The owner confirms at Gate 1, or the default applies.
  - A) Reuse the checked CI log capture when the CI script is unchanged — avoids redundant network calls and rate-limit failures against an immutable completed CI run, while still re-fetching whenever the diagnosis asks for more CI log lines or the selected CI run changes
  - B) Re-download the pinned CI run logs over the network on every round — exercises the remote CI fetch on every pass, at the cost of extra API calls and aborting the run if the CI host has a transient outage during a local-test round
  - Recommended: A) Reuse the checked CI log capture when the CI script is unchanged — a completed CI run's logs never change between local fix rounds, so re-downloading identical script output adds failure risk without adding new evidence
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16: Q1:A)_

---

## Alternative Approaches & Recommendations

- **Keying on `{NORMAL_ATTEMPT}` alone (`context-*-{NORMAL_ATTEMPT}.md`):** Rejected because a second `/bkit-debug` invocation (`DEBUG_ATTEMPT = 2`, `NORMAL_ATTEMPT = 1`, especially once `#979` resets per-run budgets) starts `NORMAL_ATTEMPT` at `1` again and would overwrite run 1's round-1 scripts and fetched context. Compound `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` follows the `{RUN}-{HOLISTIC_ATTEMPT}` precedent in `bkit-build.md` and keeps every run and every round distinct.
- **Leaving Step 3's `context-tests-local` artifact keyed on `{DEBUG_ATTEMPT}` alone:** Rejected because round 2+ in run 1 would still overwrite round 1's test capture, and `context finalise --round={DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` globs `^context-.*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}\.md$` to assemble the current round's complete context set.
- **Passing context gaps as a parsed header field above `<!-- verdict:end -->` in `bkit-debug-failure-diagnose.md`:** Rejected because multiple consumer blocks (`runtime`, `ci`, `diff`, `e2e`, `web`) can miss different windows or filters in one round; a prose `## Context Gaps` section carries concrete per-source adjustments without complicating `steps finish` header parsing (`steps.ts`).
- **Skipping `bkit context fetch` altogether in prose on round 2+ when CI is selected:** Rejected because `status-holes.ts` requires a journaled `context fetch` call before each `context-fetch` `step-done` row in a selected-CI run, and omitting `context-ci-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` from round 2's finalized artifacts would starve Steps 6 and 8 of the CI failure logs. Reusing the validated generation artifact inside `context fetch` when the `ci` script is unchanged satisfies both constraints (`Q1`).

## Out of Scope

<!-- prettier-ignore -->
| Item | Status | Why | Where it belongs |
| --- | --- | --- | --- |
| Keying Steps 5-8 subagent report filenames (`debug-failure-reproduce-{NORMAL_ATTEMPT}.md`, `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`, `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md`, `debug-failure-soak-{NORMAL_ATTEMPT}-log.md`) on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` | Exempt | No `Success Criteria`, `Acceptance Scenario` line or `Derived Test Matrix` row needs it; `#1138` covers context artifacts only, and Step 4 reads the active run's previous-round report, which run 2 rewrites before it is read | A separate issue; deferral `1138-debug-subagent-report-filenames-compound-round` |
| Keying `bkit tests run`'s gitignored temporary clamp log (`tmp/bkit-clamp-{fid}-debug-run-tests-{NORMAL_ATTEMPT}.jsonl`, Step 3 `{CLAMP_FLAG}`) on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` | Exempt | No acceptance item needs it; the file is temporary, read by the same round's `steps finish`, and safely overwritten across sequential runs | A separate issue; deferral `1138-debug-tests-run-clamp-log-compound-round` |
| Resetting debug fix and soak attempt budgets per `/bkit-debug` run | Exempt | No acceptance item needs it; compound keying holds whether or not budgets reset | `#979 — Debug: fix attempts never reset when a later run starts` (https://github.com/cbartens/bkit/issues/979); deferral `1138-debug-fix-soak-budget-reset-via-979` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Reset debug fix and soak attempt budgets on each new `/bkit-debug` run | `#979 — Debug: fix attempts never reset when a later run starts` (open) — https://github.com/cbartens/bkit/issues/979 | `.bkit/core/workflows/bkit-debug.md` Step 3, `.bkit/core/.bkit/workflows.md`, `counter-prose-audit.test.ts` | Keep separate on `#979` — its change-shape tasks touch disjoint budget-counting lines and compose cleanly with `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` |
| Triage stale `gh run list` missing-`--workflow` failure entry | `docs/failures.jsonl` key `context-ci-fetch-picks-newest-run-any-workflow` (`OPEN`) | `.agents/context.md` `context=ci` block | Keep deferred for `@bkit-utility-update-failures` — shipped `bkit-github.md` and `.agents/context.md` already pass `--workflow "$CI_WORKFLOW"` |
| Step 3 `parentSha` advancing only transitively via Step 4+ commits | `docs/deferrals.jsonl` key `58-debug-run-tests-parentsha-advances-only-transitively` (`OPEN`) | `.bkit/core/workflows/bkit-debug.md` Steps 3 and 4 | Keep deferred — Step 4's `context finalise --record` commit continues to advance `parentSha` on every failing round |
| Clear a `debug-failure-diagnose` `FAIL` verdict on a later passing `debug-run-tests` run | `docs/deferrals.jsonl` key `903-diagnose-fail-resolved-by-later-passing-run` (`TRIAGED`) | `.bkit/core/workflows/bkit-debug.md` Step 6, `.bkit/core/.bkit/workflows.md` | Keep separate — belongs to `summary.ts` `RESOLVED_BY` work |
| Treat `source: ci` test rounds with different `ciGeneration` values as distinct scopes in `loopProgress` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435` (`OPEN`, `LOW`) | `/bkit-debug` multi-round `ciGeneration` handling | Keep separate — disjoint `counters.ts` surface |
| Remove the `Strategy` field from build / debug fix loops and `bkit-debug-failure-diagnose.md` | `docs/deferrals.jsonl` key `911-ship-strategy-field-removal-via-907` (`OPEN`) | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | Keep separate — orthogonal to adding `## Context Gaps` |

`related-failures.md` was clamped to 5 of 15 lines during review, so the 10 unread `docs/failures.jsonl` lines were not cross-checked for overlap.

## Security & Privacy

- [x] **User Input** — `--round` on `bkit context` verbs and `--clamp-log` on `bkit steps finish` is validated strictly against `/^([1-9][0-9]*)-([1-9][0-9]*)$/` (`roundKey` in `clamp-log.ts`) before constructing any filesystem path or `RegExp`, blocking path traversal (`..`, `/`) and regex metacharacter injection. Every fetched or reused `context-*` payload remains wrapped in the untrusted-content fence (`FENCE_INSTRUCTION_LINES` .. `FENCE_CLOSE`).

No new API routes, database tables, role-gated mutations, PII logging, redirect URLs, webhooks, or secrets/env vars are introduced.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No new packages added; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** Checked Node `v24.16.0`, pnpm `10.34.9`, and `pnpm run bkit:deps:outdated` (dev-only minor/major updates on `vitest`, `@vitest/coverage-v8`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite`; none block this TypeScript/Markdown change).
- [ ] **Existing-Solution Search (reuse over duplicate):** In-repo symbol/text searches and `docs/capabilities.md` checks are recorded in `Reuse Inventory`.
- [ ] **User Context:** Access confirmed to `.bkit/core/engine/ledgers/clamp-log.ts`, `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/.agents/context.md`, and their test/doc files; `Q1` is recorded in `Open Questions & Assumptions`.
- [ ] **Project Context:** Queried `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` (`status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps`, `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`, `58-prose-audit-bans-bare-attempt-names-allows-brace-placeholders`, `489-one-context-fetch-parser`, `467-gate-checks-run-inside-steps-finish`).
- [ ] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/components.md`, `docs/capabilities.md`, `docs/observability.md`, `docs/deployments.md`, `.agents/context.md`, `.bkit/workflows.md`, `.bkit/prompts.md`, and `.bkit/cli.md` via `.agents/docs.md`; recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#979 — Debug: fix attempts never reset when a later run starts` — https://github.com/cbartens/bkit/issues/979 touches disjoint Step 1 / Step 3 budget-counting lines and composes cleanly in either merge order).

### Conditional

- [ ] **Architecture & UI:** File placement follows `docs/architecture.md` § File placement (`.bkit/core/engine/`, `.bkit/core/workflows/`, `.bkit/core/prompts/`, `.bkit/core/.agents/`, `.bkit/core/.bkit/`); no UI surface.
- [ ] **Observability:** Correlation and evidence rules follow `docs/observability.md` § Correlation and `.agents/context.md` § Selected CI evidence.
- [ ] **Deployments & Setup:** `dist/`, CLI docs, shared instructions, host mirrors, and render snapshots refresh via `pnpm bkit:generate` in TASK 4 per `docs/technology.md` § Build & Output and `.agents/rules.md` § Repo Authoring. Because `pnpm bkit:generate` refreshes the capability graph from the staged index (knowledge row `bkit-generate-graph-refresh-reads-index-not-worktree`), TASK 4 rebuilds and registers the graph from the working tree before `pnpm bkit:graph:check` when `graphify` is installed.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. Changes stay inside existing engine, workflow, prompt and managed-doc boundaries. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | Rebuild `dist/` and refresh mirrors via `pnpm bkit:generate`, then run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` when `graphify` is installed (TASK 4), because the generate-time graph refresh reads the staged index. |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | covered | None. Validate `--round` strictly (`^[1-9][0-9]*-[1-9][0-9]*$`) to prevent path traversal or regex injection, and preserve untrusted-content fencing on every reused or fetched `context-*` artifact. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, and test-inventory rows (lines 752, 797, 982, 986) | covered | Update `clamp-log.test.ts`, `context.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts` descriptions in `docs/testing.md` in TASK 4. TASK 3 also updates `workflow-shape.test.ts` (Step 3 `tests run` artifact path) and must keep `agent-text-ceiling.test.ts` (`pnpm bkit:text:ceiling check`) green through word-neutral prose edits. |
| components | `docs/components.md` | yes | `docs/components.md` § Primary workflows, § Delivery and ownership | covered | None. High-level Debug workflow purpose is unchanged. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Import-time side effects | covered | None. No new capability owner or module-scope side effect added. |
| data-schema | `docs/data-schema.md` | no — no database or new persistent schema table; `status.jsonl` `context-fetch` `step-done` keeps its existing `attempt` integer field | `none` | none | None. Not applicable. |
| design | `docs/design.md` | no — CLI, workflow and prompt change with no UI surface | `none` | none | None. Not applicable. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Correlation | covered | None. Selected CI receipt correlation (`repo`, `runId`, `runAttempt`, `headSha`) stays intact. |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Environments, § Release path | covered | None. No CI workflow or release trigger changes. |
| context-fetch contract | `.bkit/core/.agents/context.md` | yes | `.bkit/core/.agents/context.md` § Context Fetch (`Contexts` table and artifact naming prose) | partial | Artifact column still says `context-*-{DEBUG_ATTEMPT}.md`; update `.bkit/core/.agents/context.md` to `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` and mirror to `.agents/context.md` in TASK 4. |
| workflow & CLI catalogs | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md` | yes | `.bkit/core/.bkit/workflows.md` § Related-issues scan, § Context artifact clamping, § `/bkit-debug`; `.bkit/core/.bkit/cli.md` § `context`; `.bkit/core/.bkit/prompts.md` | partial | Update `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/prompts.md`, and regenerate `.bkit/core/.bkit/cli.md` via `pnpm cli:sync` in TASK 4. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None — bkit has no database. `status.jsonl` keeps its existing `step-done` schema (`attempt` remains a positive integer, set to `normalAttempt` on compound rounds of `context-fetch`). TASK 2 only declares the `clamped` field that `steps finish` / `context finalise` already write on `step-done` rows in the `Step` TypeScript type.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Validate compound `{debugAttempt}-{normalAttempt}` round keys and build clamp-log paths | `.bkit/core/engine/ledgers/clamp-log.ts` | `git grep -n clampLogPath .bkit/core/engine/`; checked `docs/capabilities.md`, `clamp-log.ts`, Node `path.join` | `clampLogPath` in `.bkit/core/engine/ledgers/clamp-log.ts` — builds `tmp/bkit-clamp-{fid}-{step}[-{attempt}].jsonl` for numeric `attempt` | EXTEND | Add `roundKey(value, label)` validator (`^[1-9][0-9]*-[1-9][0-9]*$`) and widen `clampLogPath`'s suffix parameter to `number \| string` |
| Accept compound clamp-log suffixes on `bkit steps finish --clamp-log` | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n clampLog .bkit/core/engine/commands/workflow/steps.ts`; read `steps.ts:1590-1600` | `--clamp-log=<step>:<attempt>` handling in `.bkit/core/engine/commands/workflow/steps.ts` — parses integer suffix only | EXTEND | Accept either `positiveInt` or `roundKey` after `:` so `steps finish` reads compound clamp logs without a second flag |
| Resolve `--round` and `--file` active-round keys across `bkit context` verbs and reuse validated same-generation selected-CI artifacts | `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n -E 'debugAttempt\|ATTEMPT_FLAGS\|LOG_FLAGS\|runBlock\|finalise' .bkit/core/engine/commands/workflow/context.ts`; read `context.ts:620-835, 1355-2185`; checked `docs/capabilities.md` | `LOG_FLAGS`, `logPath`, `ATTEMPT_FLAGS`, `debugAttempt`, `runBlock`, and `finalise` in `.bkit/core/engine/commands/workflow/context.ts` | EXTEND | Extend `LOG_FLAGS` and `ATTEMPT_FLAGS` with `--round`, replace `debugAttempt` with `resolveContextRound` (deriving `{debugAttempt}-{normalAttempt}` from `--round` or `--file` and checking agreement), and reuse same-`ciGeneration` checked `context-ci` output in `runBlock` when `--script` matches prior `source` and the prior payload re-passes `ciEvidenceProblem` (reusing `ciSelectionIdentity` from `.bkit/core/engine/ledgers/status.ts` for the selection check) |
| Signal missed log windows, severities, filters or queries from diagnosis to the next context-fetch round | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | `git grep -l context- .bkit/core/prompts/`; read `bkit-debug-failure-diagnose.md` and `bkit-debug-failure-soak.md` in full | `bkit-debug-failure-diagnose.md` (`Process` step 8, `Output format`) | EXTEND | Add `## Context Gaps` to `bkit-debug-failure-diagnose.md` while keeping shared `context-web-*.md` clauses unchanged |
| Wire `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` keying and round-2+ variation across `/bkit-debug` Steps 3, 4, 5, 6 and 8 | `.bkit/core/workflows/bkit-debug.md` | `git grep -n -E 'DEBUG_ATTEMPT\|NORMAL_ATTEMPT\|context-' .bkit/core/workflows/bkit-debug.md`; read `bkit-debug.md` in full and `bkit-build.md` `{RUN}-{HOLISTIC_ATTEMPT}` precedent | Steps 3, 4, 5, 6 and 8 in `.bkit/core/workflows/bkit-debug.md` | EXTEND | Key Step 3 `context-tests-local` and Step 4 `clamp-log`, `context-fetch` scripts, `fetch`, `context-related`, and `finalise` on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`, trigger Step 4 variation on `{NORMAL_ATTEMPT} > 1` **or** `{DEBUG_ATTEMPT} > 1`, applying `## Context Gaps` only from the active run's previous-round diagnosis, and update Steps 5, 6 and 8 `Read:` lines |
| Document compound `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` context artifacts and `--round` CLI flags | `.bkit/core/.agents/context.md` | `git grep -n DEBUG_ATTEMPT .bkit/core/.agents/context.md .bkit/core/.bkit/workflows.md .bkit/core/.bkit/cli.md`; read all three | `.bkit/core/.agents/context.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md` | EXTEND | Update artifact patterns in `.bkit/core/.agents/context.md` and `.bkit/core/.bkit/workflows.md`, note `## Context Gaps` in `.bkit/core/.bkit/prompts.md`, and run `pnpm bkit:generate` |

## Architecture & Component Changes

Engine clamp-log and `bkit context` CLI commands gain compound `{debugAttempt}-{normalAttempt}` round support and same-generation selected-CI artifact reuse; `/bkit-debug` Steps 3, 4, 5, 6 and 8, `bkit-debug-failure-diagnose.md`, and the shipped context/workflow catalogs align on per-round artifacts and `## Context Gaps` feedback.

High-risk shared surfaces for build review: `clamp-log.ts` (used by `context.ts`, `steps.ts` and `tests.ts`), `steps.ts` `--clamp-log` (used by `/bkit-build`, `/bkit-debug` and `/bkit-plan`), `context.ts` (used by `/bkit-debug`, `/bkit-build` and `/bkit-plan`), and `bkit-debug-failure-diagnose.md` (used by `/bkit-debug` Step 6 and `/bkit-build` Step 13).

**Ledger rows:** `debug-context-fetch-compound-round-keying`, `1138-debug-subagent-report-filenames-compound-round`, `1138-debug-tests-run-clamp-log-compound-round`, `1138-debug-fix-soak-budget-reset-via-979`

### Database Migrations

None

### Engine: Clamp Log & Workflow Context Commands

#### [MODIFY] `.bkit/core/engine/ledgers/clamp-log.ts`

- **Existence Check:** the file exists (32 lines).
- Export `roundKey(value: unknown, label = "round"): { key: string; debugAttempt: number; normalAttempt: number } | undefined`, returning `undefined` when `value === undefined` and throwing `CommandError(EXIT.USAGE, ...)` unless `String(value)` matches `/^([1-9][0-9]*)-([1-9][0-9]*)$/`.
- Widen `clampLogPath(cwd: string, fid: string, step: string, attempt?: number | string): string` so a positive integer or validated `roundKey` string produces `tmp/bkit-clamp-{fid}-{step}-{attempt}.jsonl`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists (2802 lines).
- In `stepsCommand` (`finish` verb `--clamp-log` parsing around line 1592), accept either a positive integer or `roundKey(clampAttempt, "clamp-log attempt")?.key` when resolving `clampLogPath`; keep a suffix-less `--clamp-log=<step>` (as `bkit-plan.md` passes) resolving to no suffix, and reject malformed suffixes (`abc`, `0-1`) with `EXIT.USAGE`.
- Update the `--clamp-log` flag help (around line 2439) to `<step>[:<attempt|round>]`, so `pnpm cli:sync` documents the compound suffix in `.bkit/core/.bkit/cli.md`. The compound suffix keeps parity with `clampLogPath`; no workflow caller passes it yet.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** the file exists (2225 lines).
- Add `--round` (`{debugAttempt}-{normalAttempt}`, mutually exclusive with `--attempt`) to `LOG_FLAGS` and `ATTEMPT_FLAGS`. In `logPath(ctx)`, first throw `CommandError(EXIT.USAGE, ...)` naming the `--round` / `--attempt` conflict whenever both flags are given and validate `roundKey(ctx.flags.round)` up front (before both the `--log` explicit-path branch and the `fid === undefined && step === undefined` early return), then pass that validated key `?? positiveInt(ctx.flags.attempt, "attempt")` to `clampLogPath`. In `context clamp`, resolve `logPath(ctx)` before `clampFile(...)`, so a refused call leaves the target file unchanged.
- Replace `debugAttempt(ctx)` with `resolveContextRound(ctx): { key: string; debugAttempt: number; normalAttempt: number | null; attempt: number }`:
  - Rejects passing both `--round` and `--attempt` (`EXIT.USAGE`, stderr naming the conflict).
  - With `--round`: parses `{ key, debugAttempt, normalAttempt, attempt: normalAttempt }`; if `--file` is also given, reads the active `debug` run and requires `active.debugAttempt === debugAttempt` and the count of `DONE` `debug-run-tests` rows in the active run to equal `normalAttempt` exactly (a missing `debugAttempt` or a zero count is a mismatch), throwing `CommandError(EXIT.USAGE, ...)` naming the mismatch.
  - With `--attempt`: returns `{ key: String(a), debugAttempt: a, normalAttempt: null, attempt: a }`.
  - With `--file` alone: reads `debugAttempt` from `lastRun(readRuns(...), "debug")` (throwing `EXIT.USAGE` when missing/`<= 0`), counts `DONE` `debug-run-tests` rows in the active run as `normalCount`, and returns `{ key: "${debugAttempt}-${normalCount}", debugAttempt, normalAttempt: normalCount, attempt: normalCount }` when `normalCount >= 1`, else `{ key: String(debugAttempt), debugAttempt, normalAttempt: null, attempt: debugAttempt }`.
- In `runBlock`:
  - Name the artifact `${block.prefix}-${block.suffix}${round.key}.md` and append clamp records to `clampLogPath(ctx.cwd, fid, "context-fetch", round.key)`.
  - Pass `DEBUG_ATTEMPT: String(round.debugAttempt)`, `DEBUG_ROUND: round.key`, and (when `round.normalAttempt !== null`) `NORMAL_ATTEMPT: String(round.normalAttempt)` in child `env`.
  - Same-generation selected-CI reuse: when `selection?.mode === "ci"`, `block.context === "ci"`, and `str(ctx.flags.file)` is provided, inspect the active `debug` run for an earlier `DONE` `context-fetch` row and reuse its artifact only when every check holds:
    - The row's `ciGeneration === active.ciGeneration`, and `ciSelectionIdentity(active.ciSelection) === ciSelectionIdentity(selection)`.
    - Its `clamped` array holds a record whose artifact basename matches this block exactly, `^{regex-escaped block.prefix-block.suffix}(?:[1-9][0-9]*-[1-9][0-9]*|[1-9][0-9]*)\.md$` (so an unnamed `context-ci-` block never matches a named `context-ci-github-*` record), with `source === fs.readFileSync(script, "utf-8")` and compatible `render` (`render === undefined` for `run-block` requires `record.render === undefined`; `render === "raw"` requires `record.render === "raw"`; `render === "table"` accepts `record.render === "raw" || record.render === "table"`).
    - The artifact on disk is non-empty, has no `[context-fetch:` skip line, and its unfenced payload (resolving `record.raw` relative to `path.dirname(path.dirname(outboxRoot(ctx.cwd)))`, the main checkout root, rather than `ctx.cwd`, so linked worktrees where `.git` is a file still locate `.git/bkit-outbox/<fid>/...` when the record is clamped) passes `ciEvidenceProblem(..., selection)` with no problem.
    - When reused: copy that artifact to `out` when `priorAbs !== out` (and copy its resolved outbox `.raw` file if present and distinct to the new round's raw path), append a `ClampRecord` carrying the new `artifact` and `raw` paths and the prior `fetchedAt`, `source` and `render`, log `${shown} CHECKED — reused validated generation ${active.ciGeneration} evidence`, and emit `outcome: "checked"` and `render: record.render` without spawning `bash`.
    - Otherwise (no candidate, missing or empty artifact, failed re-validation): execute `bash [script]` and validate `ciEvidenceProblem` as today.
- In `finalise`:
  - Match `new RegExp(\`^context-.*-${round.key}\\.md$\`)` (`round.key`is strictly digits and`-`), read `clampLogPath(ctx.cwd, fid, "context-fetch", round.key)`, and record `attempt: round.attempt`on the`context-fetch` `step-done`row when`--record` is set.
  - When `round.normalAttempt === null` (bare-integer key), exclude compound `*-<d>-<n>.md` files unless the name equals any enabled known block's `${b.prefix}-${b.suffix}${round.key}.md` (covering both duplicate blocks and digit-suffixed single blocks such as `prod-1`), so a bare key never collects another run's compound artifacts.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** the file exists.
- Declare the `clamped` field that `step-done` rows already carry on the `Step` type, so `runBlock` reads prior clamp records from `WorkflowRun.steps` through a type guard, with no type-system escape.

#### [MODIFY] `.bkit/core/engine/ledgers/clamp-log.test.ts`

- **Existence Check:** the file exists (59 lines).
- Add unit tests for `clampLogPath` with compound round keys and `roundKey` validation errors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.test.ts`

- **Existence Check:** the file exists (4858 lines).
- Add a unit test verifying `steps finish --clamp-log` reads records from a compound `{debugAttempt}-{normalAttempt}` clamp log.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.test.ts`

- **Existence Check:** the file exists (2247 lines).
- Add unit tests for `--round` across `clamp-log`, `run-block` and `finalise`, `--file` compound derivation vs bare `debugAttempt` fallback, flag conflict/mismatch refusals (stderr reasons across `LOG_FLAGS` and `ATTEMPT_FLAGS` verbs, `context clamp` target unchanged), bare-key `finalise` exclusion of compound artifacts, and `DEBUG_ATTEMPT` / `NORMAL_ATTEMPT` / `DEBUG_ROUND` child env vars.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context-fetch.test.ts`

- **Existence Check:** the file exists (282 lines).
- Add unit tests for selected-CI round-2+ reuse when the script is unchanged within the same `ciGeneration`, fresh execution + receipt validation when the script changes or `ciGeneration` advances, and the no-reuse fallback for an unchecked, missing or empty prior artifact or a same-stem record of another block.

### Prompts, Workflows & Shipped Docs

#### [MODIFY] `.bkit/core/prompts/bkit-debug-failure-diagnose.md`

- **Existence Check:** the file exists (208 lines).
- In `**Process:**` step 8, add a sub-bullet instructing the agent to record each fetched `context-*` source whose time window, severity, filter, limit or query missed the failure (with the concrete adjustment for the next round) under `## Context Gaps`, or `None` when none missed or when no `context-*` source was supplied (as in `/bkit-build` Step 13).
- In `**Output format:**`, add `## Context Gaps` right after `## Related Issues` (leaving the shared `context-web-*.md` clauses in step 10 untouched so `.bkit/instructions.md` § Clauses stays clean).
- Keep the edit word-neutral against `scripts/gate/bkit-text-ceiling.json` (`prompts`) by trimming an equal number of filler words in this file, and update each matching local line in `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists (968 lines).
- Step 3 (`Run Tests`, sub-steps 1–2): key `--log` and `--artifact` / `{TEST_ARTIFACT_FLAG}` on `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.{log,md}`.
- Step 4 (`Fetch Context`, sub-steps 1–5):
  - Sub-step 1: pass `--round={DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` to `bkit context clamp-log --reset`.
  - Sub-step 2: when `{NORMAL_ATTEMPT}` > 1 **or** `{DEBUG_ATTEMPT}` > 1, read prior `context-fetch-*-{IDX}.sh` scripts and vary unpinned blocks' customisations from prior rounds; when `{NORMAL_ATTEMPT}` > 1, also read § `Context Gaps` of the diagnosis report written in the active run's previous round (and `debug-failure-soak-*-log.md` in `SOAK` mode) and apply its named gap adjustments, while run 2+ round 1 applies no earlier run's gaps; for a selected `context=ci` block within an unchanged `CI_GENERATION`, preserve all `BKIT_CI_*` pins and the `bkit-ci-evidence:` receipt, keeping the prior `ci` script unchanged unless `## Context Gaps` names a `ci` log-tail or filter gap; write `docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}-{IDX}.sh` and pass `--round={DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` to `bkit context fetch`.
  - Sub-step 3: check `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`.
  - Sub-step 4: write related-issues output (and error breadcrumbs) to `docs/plans/{YYYYMM}/logs/{FID}/context-related-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`, and put the `{NORMAL_ATTEMPT}` > 1 search-phrasing variation (when new failure terms surfaced) in its own sentence or bullet outside the shared tracker-search clause substrings (`.bkit/instructions.md` `{{out}}` slot), so `instructions.test.ts` and `instructions-sources.test.ts` see no clause drift.
  - Sub-step 5: pass `--round={DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` and `--message="chore({FID}): fetch-context round {DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}"` to `bkit context finalise`.
- Steps 5, 6 and 8 (`Read:` lines): name the current-round `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` artifacts recorded in Step 4 (with Step 8 also permitted to inspect earlier active-run `context-*-{DEBUG_ATTEMPT}-*.md` captures when comparing `[DEBUG-OBSERVE]` passes).
- Keep the edit word-neutral against `scripts/gate/bkit-text-ceiling.json` (`workflows`) by trimming an equal number of filler words in this file, and update each matching local line in `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

- **Existence Check:** the file exists.
- Update the `debug` entry of the `tests run --artifact` table (around lines 358-361) to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`, matching Step 3.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.test.ts`

- **Existence Check:** the file exists.
- Add a compound `context-related-1-2.md` case beside the `context-related-1.md` case of `excludes the debug tracker sweep context-related-N.md from documentation warnings` (around line 2136).

#### [MODIFY] `.bkit/core/engine/audits/templates/templates-content.test.ts`

- **Existence Check:** the file exists.
- Add a compound `context-tests-local-1-2.md` row beside the `context-tests-local-1.md` row (around line 765).

#### [MODIFY] `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`

- **Existence Check:** the file exists (834 lines).
- Add unit assertions verifying Step 3/4 `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` wiring and variation trigger in `bkit-debug.md` and `## Context Gaps` presence in `bkit-debug-failure-diagnose.md`.

#### [MODIFY] `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`

- **Existence Check:** the file exists (668 lines).
- Update the Step 3/4 harness for `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` script/clamp paths, drop synthetic `DEBUG_ATTEMPT` mutations on in-run round 2+, and add integration assertions proving round `1-1` -> `1-2`, run `2-1`, and `ciGeneration` `1 -> 2` (`1-3`) preserve separate artifacts and pass `status-holes` checks.
- Fix the existing harness spots the change exposes: `vars.CLAMP_FLAG` (around line 290) uses `${vars.NORMAL_ATTEMPT}` as `bkit-debug.md` Step 3 does, not `${vars.DEBUG_ATTEMPT}`; `vars.ROUND` (around lines 191, 215 and 320) tracks `NORMAL_ATTEMPT` instead of staying `"1"`; rounds 2 and 3 (around lines 553-583) call `f.finishRound()` before `f.context()`, and `blocks missing logs and wrong-branch evidence before source edits` (around lines 639-642) calls `missing.finishRound()` between `missing.round()` and `missing.context()`, so the `DONE` `debug-run-tests` count matches `--round`.

#### [MODIFY] `.bkit/core/.agents/context.md`

- **Existence Check:** the file exists (163 lines).
- Update the `Contexts` table and artifact naming prose from `{DEBUG_ATTEMPT}` to `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** the file exists (1965 lines).
- Update § Related-issues scan, § Context artifact clamping, and § `/bkit-debug` (`Test round identity`, `Context fetch (Step 4)`, Step 4 and Step 6 rows) for `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` artifacts, `## Context Gaps`, and same-generation selected-CI reuse.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

- **Existence Check:** the file exists.
- Update the `bkit-debug-failure-diagnose` entry if its scope notes describe output sections, keeping prompt index parity.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** the file exists (421 lines).
- Regenerate the `context` verb table via `pnpm cli:sync` so `--round` appears on `clamp`, `clamp-log`, `ledger-scan`, `diff`, `run-block`, `fetch` and `finalise`.

#### [MODIFY] `.bkit/core/.bkit/authoring.md`

- **Existence Check:** the file exists.
- Update the shortened Step 3 example (around line 609) from `context-tests-local-{DEBUG_ATTEMPT}` to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` (both `--log` and `--artifact`) and align its trailing `--attempt={DEBUG_ATTEMPT}` to `--attempt={NORMAL_ATTEMPT}` (matching `bkit-debug.md:423`), mirrored to `.bkit/authoring.md` via `bkit upgrade`.

#### [MODIFY] `docs/testing.md`

- **Existence Check:** the file exists (1143 lines).
- Update the inventory rows for `clamp-log.test.ts`, `context.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts`.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Architectural decision `debug-context-fetch-compound-round-keying` appended during planning |
| `docs/knowledge.jsonl` | Gotcha `plan-test-first-gt-separator-splits-as-junit-suite-path` appended during planning |
| `.bkit/core/.agents/context.md` | Update `Contexts` table and artifact naming prose from `context-*-{DEBUG_ATTEMPT}.md` to `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` (mirrored to `.agents/context.md` via `bkit upgrade`) |
| `.bkit/core/.bkit/workflows.md` | Update § Related-issues scan, § Context artifact clamping, and § `/bkit-debug` (`Test round identity`, `Context fetch (Step 4)`, Step 4 and Step 6 rows) for `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` keying, `## Context Gaps`, and same-generation selected-CI reuse |
| `.bkit/core/.bkit/prompts.md` | Update § Special Behaviors (`Loop context accumulation`) to note `bkit-debug-failure-diagnose` emitting `## Context Gaps` for Step 4 |
| `.bkit/core/.bkit/cli.md` | Regenerate `context` verb flags table via `pnpm cli:sync` (`--round`) |
| `.bkit/core/.bkit/authoring.md` | Update the shortened Step 3 example to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` |
| `.bkit/instructions.md` | Hand-add new local entries in `#### bkit-debug-failure-diagnose` and `#### bkit-debug` (`refreshLocal` only rewrites in-place rewordings, never net-new lines) and run `pnpm instructions:sync` (`instructions.test.ts` and `instructions-coverage.test.ts`) |
| `docs/testing.md` | Update inventory rows for `clamp-log.test.ts`, `context.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts` |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database. |
| **Code** | `git revert {COMMIT}` | Restores `{DEBUG_ATTEMPT}`-only context naming and single-integer clamp-log suffixes; supersede `debug-context-fetch-compound-round-keying` in `docs/decisions.jsonl` via a same-key `SUPERSEDED` append if rolling back the design permanently. |
| **Risk window** | None | Single atomic npm package / repository merge; active worktrees run their own checkout's workflow and CLI together. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Compound `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` debug context keying and `## Context Gaps` feedback

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Support compound `{debugAttempt}-{normalAttempt}` round keys in clamp-log paths and `steps finish --clamp-log`
  - **UPDATE:** `clampLogPath` in `.bkit/core/engine/ledgers/clamp-log.ts`: add and export `roundKey(value, label)` validating `/^([1-9][0-9]*)-([1-9][0-9]*)$/` (throwing `CommandError(EXIT.USAGE, ...)` on malformed input) and widen `clampLogPath`'s suffix parameter to accept a positive integer or validated compound round string
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: accept either `positiveInt` or `roundKey(... )?.key` after `:` in `--clamp-log=<step>:<key>`, keep a suffix-less `--clamp-log=<step>` unsuffixed, reject malformed suffixes with exit `2`, and update the `--clamp-log` help to `<step>[:<attempt|round>]`
  - **UPDATE:** `.bkit/core/engine/ledgers/clamp-log.test.ts`: add unit cases for compound round suffixes and invalid `roundKey` inputs
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add a unit case proving `steps finish --clamp-log` reads records from a compound `1-2` clamp log
  - **READ:** `docs/architecture.md`: package and ledger helper boundaries
  - **READ:** `docs/security.md`: CLI flag input validation rules
  - **READ:** `docs/testing.md`: unit test conventions and runner rules
  - **DONE WHEN:** `clampLogPath(repo, "1-x", "context-fetch", "1-2")` resolves to `tmp/bkit-clamp-1-x-context-fetch-1-2.jsonl`, `roundKey` rejects malformed strings (`0-1`, `1-0`, `1`, `a-b`, `1--2`) with exit `2`, `steps finish --clamp-log` loads records from a compound clamp log, a suffix-less `--clamp-log=<step>` still resolves unsuffixed, the `--clamp-log` help reads `<step>[:<attempt|round>]`, and `pnpm bkit:test:file .bkit/core/engine/ledgers/clamp-log.test.ts .bkit/core/engine/commands/workflow/steps.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/clamp-log.test.ts` `accepts a compound debugAttempt-normalAttempt round suffix alongside positive integers` fails on `roundKey` being absent and `clampLogPath` only typing numeric attempts
    - `.bkit/core/engine/ledgers/clamp-log.test.ts` `rejects malformed compound round keys with EXIT.USAGE` fails on `roundKey` being absent instead of throwing exit code 2 on `0-1`, `1-0`, `1`, `a-b`, and `1--2`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `reads clamp records from a compound round clamp-log suffix` fails on `steps finish --clamp-log=debug-run-tests:1-2` rejecting `1-2` in `positiveInt` with exit code 2

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `--round`, active-round `--file` derivation, and same-generation selected-CI reuse to `bkit context`, and rebuild `dist/`
  - **UPDATE:** `LOG_FLAGS` in `.bkit/core/engine/commands/workflow/context.ts`: add `--round` (`{debugAttempt}-{normalAttempt}`, mutually exclusive with `--attempt`), make `logPath` throw exit `2` naming the conflict whenever both flags are given and validate `roundKey(ctx.flags.round)` up front (before both the `--log` explicit-path branch and the `fid === undefined && step === undefined` early return), wire `logPath` to `roundKey`, and resolve `logPath` before `clampFile` in `context clamp`
  - **UPDATE:** `ATTEMPT_FLAGS` in `.bkit/core/engine/commands/workflow/context.ts`: add `--round` alongside `--attempt` and `--file`
  - **UPDATE:** `debugAttempt` in `.bkit/core/engine/commands/workflow/context.ts`: replace with `resolveContextRound` returning `{ key, debugAttempt, normalAttempt, attempt }`, refusing `--round` + `--attempt` or `--round` vs `--file` mismatches (exact `debugAttempt` and exact `DONE` `debug-run-tests` count, zero included) with exit `2` and a stderr reason, and deriving `{debugAttempt}-{normalAttempt}` from `--file` whenever the active debug run holds at least one `DONE` `debug-run-tests` row
  - **UPDATE:** `runBlock` in `.bkit/core/engine/commands/workflow/context.ts`: key artifacts and clamp logs on `round.key`, export `DEBUG_ATTEMPT`, `NORMAL_ATTEMPT` and `DEBUG_ROUND` in child `env`, and reuse an earlier `DONE` `context-fetch` row's `context-ci` artifact within the same `ciGeneration` only when `selection?.mode === "ci"`, `block.context === "ci"`, `ciSelectionIdentity` matches the active selection, the clamp record's basename matches this block exactly with the same `source` and compatible `render` (`undefined` matches `undefined`; `"raw"` matches `"raw"`; `"table"` accepts `"raw"` or `"table"` and emits `render: record.render`), and the prior payload (resolving `record.raw` from the main checkout root `path.dirname(path.dirname(outboxRoot(ctx.cwd)))` so linked worktrees locate `.git/bkit-outbox/<fid>/...`) re-passes `ciEvidenceProblem`, guarding `priorAbs !== out` before copying; otherwise (missing, empty or invalid prior artifact) execute the script and validate fresh
  - **UPDATE:** `contextCommand` in `.bkit/core/engine/commands/workflow/context.ts`: update `finalise` to match `^context-.*-${round.key}\.md$`, exclude compound `*-<d>-<n>.md` files on bare-integer keys unless they match any enabled known block's `${b.prefix}-${b.suffix}${round.key}.md` (covering both duplicate blocks and digit-suffixed single blocks), read `clampLogPath(..., round.key)`, and record `attempt: round.attempt` on `step-done`
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: declare the `clamped` field `step-done` rows already carry, read through a type guard in `runBlock`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add unit tests for `--round` isolation (`1-1` vs `1-2` vs `2-1`), `--file` compound derivation, flag conflict/mismatch refusals with stderr reasons, bare-key `finalise` exclusion, and child `env` variables
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context-fetch.test.ts`: add unit tests for selected-CI round-2+ reuse when the script is unchanged, fresh execution + receipt check when the script changes or `ciGeneration` advances, and no reuse of an unchecked, missing or empty prior artifact or a same-stem record of another block
  - **READ:** `.bkit/core/engine/ledgers/status.ts`: `WorkflowRun`, `Step`, `ciSelectionIdentity` and `validateCiSelection` shapes
  - **READ:** `docs/architecture.md`: CLI command boundaries
  - **READ:** `docs/technology.md`: engine build (`pnpm build`) convention
  - **READ:** `docs/security.md`: untrusted-content fence invariants
  - **READ:** `docs/observability.md`: selected CI correlation fields
  - **READ:** `docs/testing.md`: unit boundary rules for `context.test.ts` and `context-fetch.test.ts`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context-fetch.test.ts` passes, and `pnpm build` exits `0` so `dist/cli.js` carries the updated `context` and `steps` commands
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `keys clamp-log, run-block and finalise on --round=1-2 without matching 1-1 or 2-1` fails on `--round` being rejected as an unknown flag with exit code 2
    - `.bkit/core/engine/commands/workflow/context.test.ts` `derives compound debugAttempt-normalAttempt from --file once debug-run-tests has a DONE row` fails on `run-block` and `finalise` naming the artifact `context-runtime-vercel-1.md` instead of `context-runtime-vercel-1-2.md`
    - `.bkit/core/engine/commands/workflow/context.test.ts` `refuses --round with --attempt, malformed --round, or --round mismatching --file` fails on stderr reading "unknown flag --round" instead of naming each refusal reason across `clamp`, `clamp-log`, `run-block` and `finalise`, on a zero-row `--file` accepting `--round=1-2`, or on `context clamp` changing its target file before refusing
    - `.bkit/core/engine/commands/workflow/context.test.ts` `finalise with a bare-integer key excludes compound artifacts of other runs` fails on `finalise --attempt=2` collecting run 1 round 2's `context-ci-github-1-2.md` into its artifact set
    - `.bkit/core/engine/commands/workflow/context.test.ts` `exposes DEBUG_ATTEMPT, NORMAL_ATTEMPT and DEBUG_ROUND to the block script on compound rounds` fails on `NORMAL_ATTEMPT` and `DEBUG_ROUND` being empty in the block's environment
    - `.bkit/core/engine/commands/workflow/context-fetch.test.ts` `reuses validated context-ci evidence on round 2+ within the same ciGeneration when script is unchanged` fails on `context fetch` re-executing the child script instead of reusing the validated `1-1` artifact into `1-2`
    - `.bkit/core/engine/commands/workflow/context-fetch.test.ts` `re-executes and validates context=ci on round 2+ when the script changes or ciGeneration advances` fails on `--round=1-2` being rejected before executing the modified `ci` script
    - `.bkit/core/engine/commands/workflow/context-fetch.test.ts` `does not reuse unchecked, missing, empty or same-stem prior context-ci evidence` fails on an invalid-receipt or `===== TRUNCATED:` round `1-1` artifact, or a named block's record matched by an unnamed `context-ci-` block, being copied into `1-2` with `outcome: "checked"` instead of re-executing the script

<!-- bkit:task 2 end -->

<!-- prettier-ignore-start -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add `## Context Gaps` to `@bkit-debug-failure-diagnose` and wire `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` across `/bkit-debug` Steps 3, 4, 5, 6 and 8
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: instruct `Process` step 8 to record missed windows, severities, filters, limits or queries under `## Context Gaps` (`None` when none missed or when no `context-*` source was supplied, as in `/bkit-build` Step 13), and add `## Context Gaps` to `Output format` after `## Related Issues`, keeping the file's word count unchanged by trimming an equal number of filler words
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: key Step 3 `context-tests-local` and Step 4 `clamp-log`, `context-fetch` scripts, `fetch`, `context-related` and `finalise` on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`, trigger Step 4 variation on `{NORMAL_ATTEMPT}` > 1 **or** `{DEBUG_ATTEMPT}` > 1, applying `## Context Gaps` only from the active run's previous-round diagnosis when `{NORMAL_ATTEMPT}` > 1 (preserving selected `context=ci` pins/receipt and keeping the `ci` script unchanged within `CI_GENERATION` unless `## Context Gaps` names a `ci` gap), keep the sub-step 4 search-phrasing variation outside the shared tracker-search clause substrings, update Steps 5, 6 and 8 `Read:` lines to the current round's `context-*-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md` artifacts, and keep the file's word count unchanged by trimming an equal number of filler words
  - **UPDATE:** `.bkit/instructions.md`: add new per-file local entries under `#### bkit-debug-failure-diagnose` and `#### bkit-debug` (`refreshLocal` rewrites in-place rewordings >= 0.5 alike only and leaves net-new lines uncovered), update each local line the word-neutral trims change, and run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: add unit assertions checking Step 3/4 `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` wiring and `## Context Gaps` in `bkit-debug-failure-diagnose.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: change the `debug` entry of the `tests run --artifact` table to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: update Step 3/4 fixture script paths to `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`, remove manual `DEBUG_ATTEMPT` mutations on in-run round 2+, set `vars.CLAMP_FLAG` from `vars.NORMAL_ATTEMPT`, make `vars.ROUND` track `NORMAL_ATTEMPT`, call `f.finishRound()` before `f.context()` on rounds 2 and 3 and `missing.finishRound()` before `missing.context()` in `blocks missing logs and wrong-branch evidence before source edits`, and prove round `1-1 -> 1-2`, run `2-1`, and `ciGeneration` `1 -> 2` (`1-3`) artifact preservation and `status-holes` cleanliness
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add a compound `context-related-1-2.md` case to the `context-related-N.md` documentation-warning exclusion test (regression pin; passes before the change)
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add a compound `context-tests-local-1-2.md` row beside `context-tests-local-1.md` (regression pin; passes before the change)
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, and § Workflows Only
  - **READ:** `.bkit/core/engine/tools/instructions-coverage.test.ts`: two-way standing-line coverage contract on `.bkit/instructions.md`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: `workflows` and `prompts` word ceilings the edits must hold exactly (knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`)
  - **READ:** `.bkit/core/engine/checks/status-holes.ts`: `context-fetch` evidence-hole check on selected-CI runs
  - **READ:** `.agents/context.md`: `context-fetch` block and selected-CI receipt rules
  - **READ:** `docs/security.md`: untrusted `Read:` spawn-line contract
  - **READ:** `docs/testing.md`: integration fixture rules for `debug-ci-evidence.integration.test.ts`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit-debug.md` has no `{DEBUG_ATTEMPT}`-only `context-tests-local`, `context-fetch`, or `context-related` paths, `bkit-debug-failure-diagnose.md` defines `## Context Gaps`, `pnpm bkit:text:ceiling check` exits `0` with `scripts/gate/bkit-text-ceiling.json` unchanged, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts` and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `debug Step 3 and Step 4 key context artifacts on DEBUG_ATTEMPT-NORMAL_ATTEMPT and vary after round 1` fails on `bkit-debug.md` still writing `context-tests-local-{DEBUG_ATTEMPT}.md`, `context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh` and `**If** {DEBUG_ATTEMPT} > 1`
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `debug-failure-diagnose prompt defines Context Gaps in Process and Output format` fails on `bkit-debug-failure-diagnose.md` lacking `## Context Gaps`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug writes the trimmed gate log with \`tests run --artifact\`` fails on `bkit-debug.md` Step 3 still passing `--artifact` with `context-tests-local-{DEBUG_ATTEMPT}.md` instead of `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}.md`
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `preserves 1-1 and 1-2 context-tests-local and context-ci artifacts across rounds of run 1 without mutating DEBUG_ATTEMPT` fails on round 2 overwriting round 1's `context-tests-local-1.md` and `context-ci-github-1.md`
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `isolates run 2 round 1 and replacement ciGeneration round 3 artifacts and passes status-holes` fails on `context-ci-github-2-1.md` and `context-ci-github-1-3.md` being absent

<!-- bkit:task 3 end -->
<!-- prettier-ignore-end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update context, workflow, prompt and testing docs, and refresh CLI tables, mirrors, snapshots and `dist/`
  - **UPDATE:** `.bkit/core/.agents/context.md`: update `Contexts` table and artifact naming prose from `{DEBUG_ATTEMPT}` to `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update § Related-issues scan, § Context artifact clamping, and § `/bkit-debug` (`Test round identity`, `Context fetch (Step 4)`, Step 4 and Step 6 rows) for `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` keying, `## Context Gaps`, and same-generation selected-CI reuse
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update § Special Behaviors (`Loop context accumulation`) to note `bkit-debug-failure-diagnose` emitting `## Context Gaps` for Step 4
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate `context` verb flags (`--round`) and the `steps finish` `--clamp-log` help via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: update the shortened Step 3 example (around line 609) to `context-tests-local-{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` for both `--log` and `--artifact` and align its trailing `--attempt={DEBUG_ATTEMPT}` to `--attempt={NORMAL_ATTEMPT}`
  - **UPDATE:** `.bkit/instructions.md`: sync per-file prompt and workflow blocks via `pnpm instructions:sync`
  - **UPDATE:** `docs/testing.md`: update inventory rows for `clamp-log.test.ts`, `context.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/technology.md`: canonical source and `pnpm bkit:generate` conventions
  - **READ:** `docs/deployments.md`: local gate verification rules
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `pnpm bkit:generate` exits `0` (refreshing `dist/`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, `.agents/context.md`, host mirrors, and `.bkit/core/engine/render/__snapshots__/bkit-debug.*.txt`); when `graphify` is installed, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` then exits `0`, so `docs/capabilities.md` and `DETAILS.md` match the working tree rather than the staged index; `pnpm bkit:test:file .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/render`, and `pnpm bkit check` all exit `0`
  - **TEST FIRST:** n/a — documentation, generated CLI table, shared-instruction register, rendered host mirrors and snapshots; verified by existing drift suites (`cli-doc.test.ts`, `context-fetch-contexts.test.ts`, `instructions.test.ts`, `render`, and `bkit check`)

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `pnpm bkit check` pass cleanly.
- [ ] **Unit — Clamp Log & Steps (`.bkit/core/engine/ledgers/clamp-log.test.ts`, `.bkit/core/engine/commands/workflow/steps.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/ledgers/clamp-log.test.ts .bkit/core/engine/commands/workflow/steps.test.ts` passes with compound `{debugAttempt}-{normalAttempt}` validation and `--clamp-log` reading.
- [ ] **Unit — Context Verbs & Selected CI Reuse (`.bkit/core/engine/commands/workflow/context.test.ts`, `.bkit/core/engine/commands/workflow/context-fetch.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context-fetch.test.ts` passes with `--round`, `--file` active-round derivation, and same-`ciGeneration` reuse vs re-fetch.
- [ ] **Unit — Workflow & Prompt Audit (`.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/audits/templates/context-fetch-contexts.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts`):** all workflow prose, Step 3 `tests run` shape, word-ceiling, CLI doc sync, shared-instruction, standing-line coverage, `.agents/context.md` vocabulary and compound-filename checks pass, and `pnpm bkit:text:ceiling check` exits `0`.
- [ ] **Integration — Multi-Round Debug CI Evidence (`.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` passes against compiled `dist/cli.js` across round `1-1 -> 1-2`, run `2-1`, and `ciGeneration` `1 -> 2` (`1-3`).
- [ ] **Build Configuration:** `tsconfig.test.json` continues to type-check `*.test.ts` and `*.integration.test.ts` without emitting test files into `dist/` (`pnpm bkit:check:dist`).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer under `tmp/`, run `node dist/cli.js context fetch --idx=1 --script=<script> --fid=1-demo --month=202612 --round=1-1` followed by `--round=1-2` and `node dist/cli.js context finalise --fid=1-demo --month=202612 --round=1-2`, confirming `1-1` and `1-2` artifacts coexist on disk and `finalise` lists only the `1-2` artifacts.
