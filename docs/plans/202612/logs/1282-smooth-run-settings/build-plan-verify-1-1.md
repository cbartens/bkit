Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 1, 2 and 3 are satisfied. Tasks 4 and 5 each have one gap.

**Run in this review:**

- The five unit test files of the group: 422 of 422 tests pass.
- `index.integration.test.ts` and `upgrade.integration.test.ts`: 360 of 360 tests pass.
- `pnpm typecheck`: exit 2, with three TS2550 errors, all in `cloud-env.test.ts`.
- `pnpm bkit:text:ceiling check`: ok. `pnpm bkit:lint:prose`: 0 errors, 3 warnings.
- `mergeCodexConfigToml` returns this repo's `.codex/config.toml` byte-identical.

**Taken from the build log, not re-run:** the `pnpm build` and `upgrade` runs, `bkit check` exit 0, the scratch consumer run, and the byte-identical guard seen red once.

**Test-first audit:** `Enforced: true`, no gaps, nothing unproven. The seven rewritten cases in `host-permissions.test.ts` drop only assertions about the removed home-file advice, and the build log names each one, as the task and the manager asked.

**Accepted by the brief's `Deviations`:**

- Real Codex was not run, because this machine has no trusted Codex checkout. That check and the packed package check stay with the owner before the landing.
- `pnpm bkit:graph:refresh` was not run, because `graphify` is missing.
- The `listStampedFiles` edit is covered by the owner's Accept in `build-decision-1-1.md` ("Q32 A").

**Open, but no gap, because no task field or `DONE WHEN` requires it:**

- The opening comment of `.codex/config.toml` still says "bkit writes no config.toml" and calls the file user-owned, which is no longer true. The manager asked for the correction, and GateGuard refused the edit. The refusal says to change a permission file through its source in bkit and `bkit upgrade`, and this comment has no such source. The approved items cover the file as `codex-config.ts` writes it and do not name a hand edit. The owner has to decide who applies `build-codex-config-comment.patch`.
- Two finding ids differ from the plan's § Breaking Changes & Naming Review, which the brief did not carry. The plan has `host-user-permissions-selector-…` and `host-user-permission-grants-…`; the code has `host-user-default-permissions-…` and `host-user-antigravity-deny-grants-…`.
- `.bkit/core/.bkit/providers.md` § Smooth managed runs, Antigravity row: "terminal sandbox off)." has a closing bracket with no opening one.
- `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts` still tells people to add the profile to `~/.codex/config.toml`. The plan does not name this file, so it is a follow-up to propose.
- The prepared closing row for `1143-claude-default-mode-manual-not-flagged` still says "Not yet done" in its description. Correct that text before appending the row.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none` — the planned test calls `toSorted()` on lines 1941, 1942 and 1947, so `pnpm typecheck` exits 2 with TS2550 (`tsconfig.json` targets ES2022) and the static gate cannot pass. The test passes at runtime. Close it by sending the test back for `[...x].sort()` on those three lines, with every assertion unchanged — Fixable: true
TASK 5: `docs/decisions.jsonl` and `docs/deferrals.jsonl` — none of the three decision rows and two deferral closures the task names is written: both deferrals still read `TRIAGED`, `1280-managed-run-host-access-advice-kept` still recommends `Custom (config.toml)`, and no per-host winners row exists. `bkit ledgers append` refuses these kinds from `bkit-build-plan-tasks`; `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts` allows the build orchestrator, which closes the gap by appending the prepared rows as itself — Fixable: true
