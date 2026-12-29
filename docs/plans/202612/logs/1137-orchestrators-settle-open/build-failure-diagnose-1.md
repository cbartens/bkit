Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — the failure is localised to three unescaped pipes inside an inline-code span at `.bkit/core/.bkit/workflows.md:315`, and a concrete mechanical fix exists.

## CI Run

NOT CHECKED: local build gate failure (`run-tests-1.md`, `pnpm bkit:gate:static-unit-integration`); no remote CI run is involved.

## Prior Attempts Reviewed

None

## Prior Knowledge

None

## Related Issues

- #1180 — Rules: one decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180

## Failures

`pnpm bkit:gate:static-unit-integration` (`run-tests-1.md`) exited 1 inside `pnpm bkit:gate:static` at `pnpm format:tables:check`:

- `typecheck`, `lint`, and `format:check` (`prettier --check .`) passed.
- `format:tables:check` (`node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit`) failed with `needs formatting: .bkit/core/.bkit/workflows.md` (`1/156 files need formatting`).
- Because `bkit:gate:static` short-circuits on the first failing command, `pnpm bkit:lint:prose`, `pnpm bkit:slop:delta`, `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:integration` did not run in `run-tests-1.md` and remain unchecked until remediation re-runs the full gate.

## Root Cause

- **Proximate cause:** Commit `ae2f88b5c` (Task 8) added `` `ladder:{rung}` (`usability|maintainability|speed|cost`) `` inside the 3-column `decision-answer` Markdown table row at `.bkit/core/.bkit/workflows.md:315`. In GFM Markdown tables, unescaped `|` characters split table cells even inside inline-code spans. `scripts/prettier/bkit-insert-ignore.mjs` (`maybeEscape` / `escapeCodeSpanPipes`) requires inline-code pipes inside table rows to be escaped as `\|` (`` `usability\|maintainability\|speed\|cost` ``), so `--check` flags `.bkit/core/.bkit/workflows.md` as needing formatting.
- **Design fragility:** None in the gate itself — `bkit-insert-ignore.mjs` is working as intended to prevent GFM table cell truncation.
- **Contributing factors:** Earlier build verification used `pnpm bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`), which does not invoke `pnpm format:tables:check`, so the unescaped table pipes were not caught until Step 12 ran `pnpm bkit:gate:static-unit-integration` (which runs `pnpm bkit:gate:static` -> `pnpm format:tables:check`). Because `.bkit/workflows.md` is the installed mirror of `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md:315` carries the same unescaped pipes and must be re-rendered via `bkit upgrade`.

## Rot Signals

None

## Recommended Remediation

1. **`.bkit/core/.bkit/workflows.md:315`** (in scope via Plan Task 8): Run `pnpm format:tables` (or escape the three pipes in `` `usability|maintainability|speed|cost` `` to `` `usability\|maintainability\|speed\|cost` `` on line 315 of `.bkit/core/.bkit/workflows.md`).
2. **`.bkit/workflows.md:315`** (installed mirror of `.bkit/core/.bkit/workflows.md`, in scope via Plan Task 8 and `.agents/rules.md` § `Install to mirror`): Run `pnpm tsx .bkit/core/engine/cli.ts upgrade` after formatting `.bkit/core/.bkit/workflows.md` so `.bkit/workflows.md` is re-rendered in sync with the canonical source and `bkit check` reports no mirror drift.

## Out-of-Scope Recommendations

None

## Blast Radius

- **`.bkit/workflows.md`** (installed mirror of `.bkit/core/.bkit/workflows.md`): Handled — re-running `pnpm tsx .bkit/core/engine/cli.ts upgrade` syncs the mirror and keeps `bkit check` clean. No runtime code, CLI contract, or other host mirror is affected.

## Suggested Tests

None — `pnpm format:tables:check` (`scripts/prettier/bkit-insert-ignore.mjs --check`) and `pnpm tsx .bkit/core/engine/cli.ts check` already enforce table-pipe escaping and mirror parity.

## Verification Commands

```bash
pnpm format:tables:check
pnpm tsx .bkit/core/engine/cli.ts check
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: Unescaped pipes inside an inline-code span in a Markdown table row of `.bkit/core/.bkit/workflows.md` fail `format:tables:check`

#### Reason

`run-tests-1.md` failed on `pnpm format:tables:check` (`node scripts/prettier/bkit-insert-ignore.mjs --check ...`) with `needs formatting: .bkit/core/.bkit/workflows.md` (`1/156 files need formatting`). Commit `ae2f88b5c` (Task 8) edited the `decision-answer` table row in `.bkit/core/.bkit/workflows.md`. `bkit-insert-ignore.mjs` checks for missing `<!-- prettier-ignore -->`, cell padding, separator normalization, and unescaped `|` inside inline-code spans in GFM table rows (`maybeEscape` / `escapeCodeSpanPipes`).

#### Act

Ran `processText` and `auditText` from `scripts/prettier/bkit-insert-ignore.mjs` read-only against `.bkit/core/.bkit/workflows.md` and its installed mirror `.bkit/workflows.md`, and checked `git log -S "usability|maintainability" --oneline -- .bkit/core/.bkit/workflows.md`.

#### Observe

```text
> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit

needs formatting: .bkit/core/.bkit/workflows.md

1/156 files need formatting
```

Read-only diff from `processText` on `.bkit/core/.bkit/workflows.md` (and identically on `.bkit/workflows.md`):

```text
=== FILE: .bkit/core/.bkit/workflows.md changed: true audit: []
Line 315:
  - ... `ladder:{rung}` (`usability|maintainability|speed|cost`), ...
  + ... `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), ...
```

`git log -S "usability|maintainability"` returned:

```text
ae2f88b5c chore(1137-orchestrators-settle-open): plan-execute group 2 attempt 1
```

#### Result

CONFIRMED — Line 315 of `.bkit/core/.bkit/workflows.md` contains three unescaped pipes inside `` `usability|maintainability|speed|cost` `` in a 3-column GFM table row, which `bkit-insert-ignore.mjs` requires to be escaped as `` `usability\|maintainability\|speed\|cost` `` (and mirrored to `.bkit/workflows.md`).
