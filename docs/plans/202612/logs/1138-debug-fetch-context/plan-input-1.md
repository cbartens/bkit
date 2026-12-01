## Session Prompt — this run's, newer than everything below

/bkit-plan #1138

## Issue description — oldest

### Failing test or CI run

none yet

### What happened

In `.bkit/core/workflows/bkit-debug.md` Step 4 — Fetch Context (lines 495–502):

- Line 497 says: `**If** {DEBUG_ATTEMPT} > 1 → vary the customisations from prior attempts.`
- Line 498 writes the customised script to `docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh`.
- Line 520 writes related issues to `context-related-{DEBUG_ATTEMPT}.md` and line 526 finalises with `attempt {DEBUG_ATTEMPT}`.

`{DEBUG_ATTEMPT}` is the **debug run number**, which stays `1` across every fix and soak round inside a single `/bkit-debug` run. When Step 3 routes to a second fix round or escalates to SOAK inside the same run, `{DEBUG_ATTEMPT}` does not advance:

1. The instruction to vary query customisations (time window, severity, filters, query) never triggers on round 2+ of run 1.
2. Re-running Step 4 overwrites the prior round's `context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh` and `context-*-{DEBUG_ATTEMPT}.md` artifacts instead of preserving per-round evidence.
3. `bkit-debug-failure-diagnose` has no clean way to signal that the fetched log window missed the failure so the next round widens or shifts it.

### What should happen

- Step 4 — Fetch Context keys its per-round variation and artifacts on the **round** within the debug run (e.g., `{NORMAL_ATTEMPT}` or `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}`), not `{DEBUG_ATTEMPT}` alone, so round 2+ inside a single run triggers query/window variation and preserves each round's fetched context.
- When `bkit-debug-failure-diagnose` (or a failed round) notes that the fetched logs missed the relevant window or filter, the next Step 4 pass adjusts the `context-fetch` script accordingly.

### Steps to reproduce

1. Start a `/bkit-debug` run (`DEBUG_ATTEMPT = 1`) on a failing test or CI run.
2. Let fix attempt 1 (`NORMAL_ATTEMPT = 1`) fail and loop back from Step 3 to Step 4 (`NORMAL_ATTEMPT = 2`, still `DEBUG_ATTEMPT = 1`).
3. Observe Step 4 line 497 (`{DEBUG_ATTEMPT} > 1` is false) and lines 498/501/526 overwriting run 1's context script and artifacts with unchanged attempt numbering.

### How often

Every `/bkit-debug` run that takes more than one fix or soak round in the same invocation.

### Affected area

- `.bkit/core/workflows/bkit-debug.md` Step 4 — Fetch Context (lines 485–534)
- `.bkit/core/engine/commands/workflow/context.ts` (artifact naming / `context fetch` / `context finalise` / `context clamp-log` attempt handling)
- `.bkit/core/prompts/bkit-debug-failure-diagnose.md` (signalling missing/narrow context windows for the next round)
- `.bkit/core/.bkit/workflows.md` § `/bkit-debug` Context fetch

### Evidence

- `.bkit/core/workflows/bkit-debug.md:491`, `:497-502`, `:520`, `:526`
- Surfaced during review of [#906 — Fetch Context: agents pick the search terms and log queries](https://github.com/cbartens/bkit/issues/906) (closed 2026-12-01; this defect is independent of orchestrator model strength).

### References

- Split out as the surviving defect from [#906 — Fetch Context: agents pick the search terms and log queries](https://github.com/cbartens/bkit/issues/906).
- Related: [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979).

## Issue comment — posted 2026-12-01T06:27:25.000Z

**2026-12-01 — Build-readiness audit: returned to `next:plan`.**

Verified against `dev`: fixing this requires cross-step workflow contract changes across `/bkit-debug` Steps 3, 4, 5, 6 and 8, `bkit-debug-failure-diagnose.md`, `context.ts`, `clamp-log.ts`, `steps.ts`, and `.agents/context.md`, plus settling four contract details during `/bkit-plan`:
1. Compound `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` keying (`--round` flag on `context` verbs) vs `{NORMAL_ATTEMPT}` alone (recommended: compound so neither round 2+ nor run 2 overwrites prior artifacts).
2. Keying Step 3's `context-tests-local` artifact on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` as well so `context finalise` globs only the current round.
3. Feedback channel from `bkit-debug-failure-diagnose.md` to Step 4 (`## Context Gaps` section vs parsed header field; recommended: `## Context Gaps`).
4. Selected-CI re-fetch behavior on round 2+ within the same `ciGeneration`.
