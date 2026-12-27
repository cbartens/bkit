Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — the failing check names one file and line (`context.ts:1258`), the rule source explains why it fires, and a concrete edit clears it.

## CI Run

NOT CHECKED: the failure is from the local Step 12 gate (`pnpm bkit:gate:static-unit-integration` in `run-tests-1.md`), and no remote CI run is part of this attempt; the local log is sufficient evidence.

## Prior Attempts Reviewed

None — first diagnosis for this build; no `build-failure-diagnose-*.md` or `build-failure-remediate-*-log.md` existed, and `run-tests-1.md` is attempt 1.

## Prior Knowledge

- fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing: adding logging to a catch to "improve" it turns `bkit:slop:delta` red under another defensive rule — applied as the reason the fix removes the `try` instead of adding logging to the catch (Hypothesis 4).
- kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba: the slop delta can flag ignored build output in the live tree — applied as a ruled-out cause (Hypothesis 2); the flagged file is tracked source.
- Decisions ledger (paged to `nextCursor: null`, `coverage: clean`): no ACTIVE row governs error-obscuring catches in engine code.
- Reverted commits touching `.bkit/core/engine/commands/workflow/context.ts`: None (`git log --grep='[Rr]evert' -- <file>` empty; the same search without a path returns `73e6b09b3 Revert ...`, so the search works). Earlier repo fixes for the same rule exist (`2d6eaa21d fix: apply parse-or-sentinel idiom to new JSON.parse catch blocks`, `299825ec9 fix(308): drop error-obscuring catch in pnpm-workspace release-age read`) and all fix the catch shape in place.
- Web research not needed: the cause is in this build's own code, not an outside tool; the slop-scan 0.3.0 rule source was read locally.

## Related Issues

- #1197 — Most task groups fail first verify; half only on docs or missed checks (OPEN) — https://github.com/cbartens/bkit/issues/1197

## Failures

One failure. `pnpm bkit:gate:static` stopped at `bkit:slop:delta`:

```
[bkit-ci] added 4, resolved 3, worsened 0; net findings 1, net score 1.20
[bkit-ci]   added     .bkit/core/engine/commands/workflow/context.ts:1258  defensive.error-obscuring  Found 1 error-obscuring catch block
[bkit-ci] FAIL — change adds/worsens slop on net.
```

Typecheck, lint, Prettier, table check and prose lint all passed (prose lint reported 3 warnings and `passed: true`). The unit, bats, awake and integration steps never ran, because `bkit:gate:static` failed first and the `&&` chain stopped, so their state is unknown.

## Root Cause

- **Proximate cause:** TASK 24 (group 7, commit `e93f8f18d`) added `linkedSkillFiles` in `.bkit/core/engine/commands/workflow/context.ts`. Its first `try` (line 1258) wraps `fs.realpathSync(...)` and `fs.readFileSync(...)`, and its catch is `return [];`. slop-scan treats a single-statement catch that returns an empty array as a default return. A `try` that calls only `realpathSync` / `existsSync` / `statSync` counts as a plain existence probe and is exempt, but `readFileSync` is not on that list, so the exemption does not apply. The finding scores 3 × 0.4 = 1.2, the whole `netScore`; the other three added findings are offset by three resolved ones.
- **Design fragility:** the catch hides every error from both calls behind "no linked files". Its only caller (`context.ts:1911`) passes skill paths that `parseGroupSkills` already checked with `fs.existsSync(file) && fs.statSync(file).isFile()`, so the catch guards a case the caller has already ruled out.
- **Contributing factor:** the per-group and holistic gates run `bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`), which has no slop step, so the finding passed four holistic-gate attempts and first showed up at Step 12.

## Rot Signals

tests
- tests: `scripts/gate/bkit-gate-changed.mjs` has 0 `slop` matches, so a net-new slop finding from group 7 passed every group and holistic gate and surfaced only at Step 12 (Hypothesis 3).

## Recommended Remediation

1. `.bkit/core/engine/commands/workflow/context.ts:1254-1263` (`linkedSkillFiles`, in scope: the plan's `[MODIFY]` target and TASK 24's `DONE WHEN`). Replace the `let root` / `let text` declarations and the `try { ... } catch { return []; }` block with the guard pattern `parseGroupSkills` already uses a few lines above, and no `try`:

   ```ts
   const folder = path.dirname(skill);
   const file = path.join(top, skill);
   if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return [];
   const root = fs.realpathSync(path.join(top, folder));
   const text = fs.readFileSync(file, "utf-8");
   ```

   Leave the rest of the function as it is, including the per-link `try { real = fs.realpathSync(...) } catch { continue; }` (not flagged), the `root + path.sep` containment check and the `isFile()` check. Do not add logging to a catch, and do not keep `readFileSync` inside a `try` that returns a default (Hypothesis 4). Decided by Decision order step 5: it has fewer moving parts than the other option that clears the rule (a `try` around only `realpathSync` plus a separate read), and it matches the existing `parseGroupSkills` code.
2. Run `pnpm build` so `dist/` matches (rules.md `Engine builds`); the caller stages `dist/` with the change.
3. No change to workflows, prompts or `scripts/gate/bkit-text-ceiling.json`; word counts are unaffected. No sensitive file is edited.

## Out-of-Scope Recommendations

- `scripts/gate/bkit-gate-changed.mjs`: consider a slop step for changed engine `.ts` files (or a cheaper per-file slop check), so a net-new slop finding fails at the group gate rather than at Step 12. This file controls checks, so it is sensitive; it needs owner approval and its own issue (relates to #1197).

## Blast Radius

- `linkedSkillFiles` (exported from `context.ts`) — one caller, `contextCommand.verbs.brief` at `context.ts:1911`; no other importer (`git grep -n linkedSkillFiles -- '*.ts' ':!dist/**'`). For a missing SKILL.md or one that is not a file it still returns `[]`; for a readable file the output is unchanged. If SKILL.md exists but cannot be read (a permissions error), the error now surfaces instead of silently listing no links, which is the same as `parseGroupSkills`'s own `statSync` call on that path. Compatible.
- `dist/` engine build — rebuilt by `pnpm build`; no public CLI output shape changes. Compatible.

## Suggested Tests

- Keep `.bkit/core/engine/commands/workflow/context.test.ts` `brief lists the linked skill files each skill path allows` green (it covers the inside link listed and the outside link left out).
- Optional, in the same `describe`: call `linkedSkillFiles` directly with a skill path whose `SKILL.md` is absent, and with one where `SKILL.md` is a directory, and expect `[]` for both, which pins the guard that replaces the catch.

## Verification Commands

```sh
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read"
pnpm exec vitest run .bkit/core/engine/commands/workflow/context.test.ts
pnpm typecheck
pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/context.ts
pnpm bkit:slop:delta
pnpm build
```

Expect `bkit:slop:delta` to print `net findings 0` and `passed: true`; then the caller re-runs Step 12 `pnpm bkit:gate:static-unit-integration`.

## Hypotheses

### Hypothesis 1: The new `try` in `linkedSkillFiles` (`context.ts:1258`) is the one net-new `defensive.error-obscuring` finding, because its catch returns `[]` and its body reads a file

#### Reason

`run-tests-1.md` names exactly one net-new finding at `.bkit/core/engine/commands/workflow/context.ts:1258`. The function at that line was added by TASK 24 in group 7 (`e93f8f18d`), after the run's slop base `2e781011`.

#### Act

Read `context.ts:1250-1280`; read `node_modules/slop-scan/src/facts/try-catch.ts` (`summarizeTryStatement`, `FILE_SYSTEM_EXISTENCE_METHODS`, `isFilesystemExistenceProbe`), `node_modules/slop-scan/src/rules/error-obscuring.ts` and `try-catch-rule-helpers.ts` (`scoreTryCatch`); ran `git log --oneline -S 'linkedSkillFiles' -- .bkit/core/engine/commands/workflow/context.ts`.

#### Observe

```
  try {
    root = fs.realpathSync(path.join(top, folder));
    text = fs.readFileSync(path.join(top, skill), "utf-8");
  } catch {
    return [];
  }
```

`try {` is line 1258. slop-scan 0.3.0: `catchReturnsDefault = catchStatements.length === 1 && ts.isReturnStatement(...) && isDefaultLiteral(...)`, and `isDefaultLiteral` is true for `ts.isArrayLiteralExpression(unwrapped) && unwrapped.elements.length === 0`. The probe exemption needs every boundary call in `FILE_SYSTEM_EXISTENCE_METHODS` (`access`, `accessSync`, `existsSync`, `lstat`, `lstatSync`, `realpath`, `realpathSync`, `stat`, `statSync`); `readFileSync` is not in it. `scoreTryCatch`: `let score = 3;` and with a boundary category `score *= 0.4;`, so 1.2, which equals the reported `netScore: 1.2000000000000028`. The second catch (`catch { continue; }` at `:1271`) is not a default return and wraps only `realpathSync`, so it is not flagged. `git log -S` prints only `e93f8f18d chore(1127-build-agents-read): plan-execute group 7 attempt 1`.

#### Result

CONFIRMED — the `readFileSync` inside the `try` removes the existence-probe exemption and `return [];` is a default-literal return; its 1.2 score is the whole net score, so removing this one finding clears the gate (`netFindingCount > 0 || netRepoScore > SCORE_EPSILON` in `.bkit/core/engine/commands/ci/ci.ts:147`).

### Hypothesis 2: The finding is a phantom from untracked or ignored build output in the live tree (knowledge row `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`)

#### Reason

That row records `bkit ci slop` flagging live-tree build output that the clean base worktree lacks.

#### Act

Checked the flagged path against git and `slop-scan.config.json` ignores.

#### Observe

The flagged path `.bkit/core/engine/commands/workflow/context.ts` is a tracked source file changed by commit `e93f8f18d`; `slop-scan.config.json` ignores `"**/dist/**"`, `"**/coverage/**"`, `"**/node_modules/**"`.

#### Result

REFUTED — the finding is in tracked source that this build changed, not in build output.

### Hypothesis 3: The group and holistic gates should have caught this earlier, and missed it because `bkit:gate:changed` does not run the slop delta

#### Reason

Group 7 landed the code before four holistic-gate attempts, yet the failure first appears at Step 12 run-tests.

#### Act

`command grep -n -i -c 'slop' scripts/gate/bkit-gate-changed.mjs`; read `.bkit/workflows.md:1864-1892`; grepped `build-holistic-gate-1-4.md` for slop.

#### Observe

`0` matches for `slop` in `scripts/gate/bkit-gate-changed.mjs`. `.bkit/workflows.md:1892`: "`bkit:gate:changed` checks only what an agent step changed, so build and debug agents do not re-run a whole gate after every change." The only `slop` lines in `build-holistic-gate-1-4.md` are passing test names such as "✓ bkit ci slop — gate decision (7)".

#### Result

CONFIRMED — contributing factor only: the changed-file gate runs lint, prose and types but not the slop delta, so a net-new slop finding reaches Step 12 unseen. Not the root cause, and the gate script is outside this build's scope.

### Hypothesis 4: Logging inside the catch, or a comment, would clear the finding

#### Reason

A quick in-place tweak of the catch body is the obvious low-effort edit.

#### Act

Read `error-obscuring.ts` (`findErrorObscuringSummaries`) and knowledge row `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`.

#### Observe

`(summary.catchHasLogging && summary.catchHasDefaultReturn)` is itself a flagged shape (`"log+default"`). The knowledge row: "adding console.error to improve them triggers defensive.error-swallowing and turns a GREEN bkit:slop:delta RED". `isDocumentedLocalFallback` needs `tryResolvesLocalValues`, which this error-obscuring rule does not consult.

#### Result

REFUTED — logging plus `return []` is still flagged, and a comment does not exempt this rule; the `try` has to go or shrink to a pure existence probe.
