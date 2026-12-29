Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

Diff coverage: partial diff coverage (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`); inspected truncated security-relevant files in full (`.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/test-identity.ts`, `.bkit/core/engine/commands/workflow/test-proof.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/friction.jsonl`).

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1197` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/tests-base.ts:1174-1201`, `.bkit/core/engine/commands/land.ts:89-94`, and `docs/security.md` § Shell-Edit Inspection (Known limit) · **Prior:** C1-15
  - **DONE WHEN:** `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and POSIX entries whose `uid` does not match `process.getuid()`, and only invokes `dropLandTree` on verified user-owned non-symlink replay directories
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its active linked-worktree target

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:630` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/run-facts.ts:613-632`, `.bkit/core/engine/commands/analysis.ts:254-281`, `.bkit/core/engine/commands/stats.ts:219-222`, and `scripts/harvest/bkit-harvest.mjs:3728-3750` · **Prior:** C1-16
  - **DONE WHEN:** `buildBlock` (`run-facts.ts`), `computeTestProofStats` (`analysis.ts`), and `renderReport` (`scripts/harvest/bkit-harvest.mjs`) aggregate `replaySkippedByReason` into null-prototype maps (`Object.create(null)` or `Map`) filtered against the closed `REPLAY_SKIP_REASONS` allowlist (ignoring prototype keys like `toString`, `constructor`, and `__proto__` and unknown keys), and table renderers escape `|` and newlines in cell text
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `ignores unknown and prototype skipReason keys when aggregating replaySkippedByReason in buildBlock` fails on `buildBlock` coercing inherited `Object.prototype.toString` into a string and retaining unallowlisted keys when `replay.skipReason` holds `"toString"` or `"bad|key"`
    - `scripts/harvest/bkit-harvest.test.mjs` `ignores unknown and prototype replaySkippedByReason keys when rendering harvest testProof table` fails on `renderReport` corrupting `totals.skipped.toString` and emitting unescaped `|` table-cell text when an outcome row carries `"toString"` or `"bad|key"` under `replaySkippedByReason`

<!-- bkit:task 2 end -->
