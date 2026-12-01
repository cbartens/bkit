Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-v1-draft.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/related-deferrals.md`, `docs/plans/202612/logs/1138-debug-fetch-context/related-failures.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-review-1.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-review-2.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-v2-reviewed.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1138-debug-fetch-context/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-v1-draft.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/related-deferrals.md`, `docs/plans/202612/logs/1138-debug-fetch-context/related-failures.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-review-1.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-review-2.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1138-debug-fetch-context/plan-v2-reviewed.md`, `docs/plans/202612/logs/1138-debug-fetch-context/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1138
```

Or, to address the reasons first: `/bkit-plan #1138`
