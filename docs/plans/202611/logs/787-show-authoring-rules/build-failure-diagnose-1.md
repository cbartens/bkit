Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the gate names the exact two catch blocks (`.bkit/core/hooks/gateguard-engine.js:49` and `:77`), a scratch scan reproduces them, and a concrete fix scanned clean with unchanged behaviour.

## CI Run

NOT CHECKED: this is the local `build-run-tests` gate (`pnpm bkit:gate:static-unit-integration`, log `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/787-show-authoring-rules/run-tests-1.log`); no remote CI run is part of this step, and the local log pinpoints the failure.

## Prior Attempts Reviewed

None. No earlier `build-failure-diagnose-*.md` or `build-failure-remediate-*-log.md` exists for this feature, and no `Repeat tests` were named.

## Prior Knowledge

- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: `bkit ci slop` scans the live tree against a clean base worktree, so untracked build output reads as added — applied as a ruled-out cause (Hypothesis 2: the flagged files are tracked and the base lacks the code).
- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: adding `console.error` to a fail-open catch trips `defensive.error-swallowing` — applied as a constraint: the fix must not log in the catch.
- Decision `gateguard-advisory-default-fail-open-pure-engine`: GateGuard "fails open through one top-level catch" and "Normal control paths use existence guards" — applied as the reason a rethrow of a non-filesystem error is safe: it reaches that top-level sink (and, in the guardrails hooks, the TASK 33 catch in `shellTargetBlocks`).
- Decision `guardrails-empty-catches-fail-open`: the guardrails hooks' empty catches are their fail-open contract — checked; it covers the existing empty catches, not these new default-return catches, so it does not exempt them.
- Prior diagnosis `docs/plans/202611/logs/1028-gate-fails-workflow/build-failure-diagnose-2.md`: the same rule was cleared by catching by error class or code and rethrowing the rest — applied as the fix shape.
- Reverted commits: `git log -i --grep=revert -- .bkit/core/hooks/gateguard-engine.js .bkit/core/hooks/session-rules-advisory.js` printed nothing; corroborated by the repo-wide `git log -i --grep=revert -n 5`, which does list reverts (`73e6b09b3`), so the search works and none touch these files.
- Web research not needed: the cause is in repo code and the installed slop-scan source, not an external tool fault.

## Related Issues

- #1197 — Most task groups fail first verify; half only on docs or missed checks (OPEN) — https://github.com/cbartens/bkit/issues/1197 (its item 3: "`bkit:gate:changed` omits checks verify enforces ... it does not run `bkit:slop:delta`", which is why this surfaced only at `build-run-tests`)

## Failures

One failure: `pnpm bkit:slop:delta` (`bkit ci slop`) inside `pnpm bkit:gate:static` exited 1 with `[bkit-ci] added 22, resolved 0, worsened 0; net findings 11, net score 26.40` and `[bkit-ci] FAIL — change adds/worsens slop on net.`

- All 22 findings are `defensive.error-obscuring`, 2 per file in 11 files: the source `.bkit/core/hooks/gateguard-engine.js` (lines 49, 77) and its 10 rendered copies in `.agents/plugins/bkit/hooks/`, `.claude/hooks/`, `.codex/hooks/`, `.cursor/hooks/` (`bkit-gateguard.cjs`, `bkit-guardrails.cjs`) and `.opencode/plugin/` (`bkit-gateguard.js`, `bkit-guardrails.js`). They are one defect copied 11 times.
- Typecheck, lint, Prettier, table formatting and prose (3 warnings, 0 errors, `passed: true`) all passed.
- Because the gate chains with `&&`, `test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake` and `test:integration` never ran; their state is unknown (Hypothesis 6).

## Root Cause

- **Proximate cause:** Groups 10 and 11 (TASKS 32-35, commits `1a8abce80` and `c14340797`) added two catch blocks whose only statement returns a default literal: `readPackageJson`'s open catch (`catch { return null; }`, try at line 49) and `isBkitRepo`'s parse catch (`catch { return false; }`, try at line 77). slop-scan's `defensive.error-obscuring` rule flags exactly that shape when the try holds at most 2 statements (`node_modules/slop-scan/src/rules/error-obscuring.ts`, `findErrorObscuringSummaries`; `node_modules/slop-scan/src/facts/try-catch.ts:328-331`). The third catch in `readPackageJson` (try at line 54) is not flagged because its try holds more than 2 statements.
- **Design fragility:** Both catches turn every error into "not bkit's repo", including errors that would mean a bug in the hook (a `TypeError`), so they hide more than the cases they mean to handle (a filesystem error at open, a `SyntaxError` at parse). The owner-approved behaviour only needs those two classes.
- **Contributing factor:** The build's group and holistic gates run `pnpm bkit:gate:changed`, which runs no slop stage by design (`docs/testing.md:725`: "`prose`, never `bkit:slop:delta`"; `scripts/gate/bkit-gate-changed.test.mjs:287` `assert.doesNotMatch(out, /slop/);`). So the holistic gate passed at 2026-12-19T03:47:47Z and the finding first showed at `build-run-tests` at 04:29:15Z. Tracked in #1197.

## Rot Signals

tests

- tests: `scripts/gate/bkit-gate-changed.mjs` (the build's group and holistic gate) runs no `bkit:slop:delta` stage (`docs/testing.md:725`), so this new-code slop finding passed `build-holistic-gate` attempt 3 and was caught only at `build-run-tests`. Already tracked in #1197, so no new `docs/failures.jsonl` row was added.

## Recommended Remediation

In scope: `.bkit/core/hooks/gateguard-engine.js` (plan TASKS 32-35, and the plan's `Sensitive-file changes` 2026-12-18 and 2026-12-19 entries). Sensitive file: `.bkit/core/hooks/gateguard-engine.js` is an agent guard. The change below edits only the two catch blocks inside `readPackageJson` and `isBkitRepo`, the functions the owner approved on 2026-12-19 (plan line 166). It keeps every approved behaviour: the non-blocking `O_RDONLY | O_NONBLOCK` open, the regular-file check on the descriptor, the 64 KiB + 1 read cap, and `false` for a pipe, device, directory, oversized, missing, unreadable or unparseable `package.json` (probed, Hypothesis 4). The only path that changes is one where the error is neither a filesystem error at open nor a `SyntaxError` at parse, which no `package.json` can cause; that error now propagates to the existing fail-open catches instead of becoming `false`. I judge this inside the approval, which covers these two functions' failure handling; the caller should confirm with the owner if they read "Any other change to a sensitive file" more strictly. Add no `slop-scan.config.json` override, no rule opt-out, no `console.error`, and touch no other line.

1. `.bkit/core/hooks/gateguard-engine.js:49-53`, `readPackageJson` open catch. Replace

   ```js
   } catch {
     return null;
   }
   ```

   with

   ```js
   } catch (err) {
     // every filesystem error (missing, no permission, symlink loop) means unreadable
     if (err && typeof err.code === "string") return null;
     throw err;
   }
   ```

   Do not narrow this to `ENOENT`, as `.bkit/core/hooks/session-rules-advisory.js:85` does: the approval needs `false` for an unreadable file too (`EACCES`, `ELOOP`, `ENOTDIR`, `ENXIO`), and all of those carry a string `code`.

2. `.bkit/core/hooks/gateguard-engine.js:77-82`, `isBkitRepo` parse catch. Keep the comment line and replace `return false;` so the block reads

   ```js
   } catch (err) {
     // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
     if (err instanceof SyntaxError) return false;
     throw err;
   }
   ```

3. Leave the second `readPackageJson` catch (lines 66-70, with `finally { fs.closeSync(fd); }`) unchanged: the gate does not flag it, and `bkit ci slop` says "ONLY fix net-new, NEVER the baseline".
4. Re-render the 10 installed copies with `pnpm tsx .bkit/core/engine/cli.ts upgrade`; never edit `.claude/`, `.cursor/`, `.codex/`, `.opencode/` or `.agents/plugins/` copies by hand. The plan's 2026-12-19 approval covers these re-rendered mirrors.

## Out-of-Scope Recommendations

- `scripts/gate/bkit-gate-changed.mjs`: add a `bkit:slop:delta` stage for changed code files so new-code slop fails at the group or holistic gate, not at `build-run-tests`. Owned by #1197; changing it here would break `scripts/gate/bkit-gate-changed.test.mjs:287` and widen this feature's scope.

## Blast Radius

Localised. `readPackageJson` and `isBkitRepo` are file-local to the managed GateGuard engine block (no exports; `isBkitRepo`'s only caller is `isTemplateCopy`, which feeds `isGateConfig`). Signatures and return values are unchanged.

- The 10 rendered hook copies (Claude, Codex, Cursor, OpenCode, `.agents/plugins`): re-rendered byte-identically by `upgrade` — compatible.
- Callers of `isBkitRepo` on a non-filesystem, non-`SyntaxError` throw: in `shellTargetBlocks` the TASK 33 `catch { continue; }` keeps the fetch note and shell-edit notice; elsewhere the GateGuard top-level catch fails open (decision `gateguard-advisory-default-fail-open-pure-engine`) — compatible, and the path is not reachable from any `package.json` content.
- The engine's TypeScript `readPackageJson` in `.bkit/core/engine/shared/package-json.ts` is a different function with the same name and is untouched.

## Suggested Tests

No new test is required: the existing tests cover the approved behaviour, and the slop gate covers the shape.

- Keep `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "keeps the fetch hold when package.json is a FIFO" (line 1004) and "... is a named pipe" (line 1018) green.
- Optional regression for the parse path: an `isBkitRepo` case for a `package.json` holding `null` and one holding conflict markers, both treated as not bkit's repo (the probe showed `nullJson: false` and `badJson: false`), if not already covered by the TASK 32/33 tests.

## Verification Commands

Wait for load first: `i=0; while [ $i -lt 120 ]; do l=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$l" -lt 10 ] && break; sleep 30; i=$((i+1)); done`

1. `pnpm tsx .bkit/core/engine/cli.ts upgrade` — re-render the hook copies.
2. `git diff --stat` — expect `.bkit/core/hooks/gateguard-engine.js` plus the 10 hook copies named in `run-tests-1.md:121-142`, and nothing else from this fix.
3. `pnpm bkit:slop:delta` — expect `passed: true` and no `defensive.error-obscuring` line for these 11 files.
4. `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`
5. `pnpm bkit:gate:static-unit-integration` — the full gate that failed; the unit, bats, awake and integration tiers did not run in attempt 1.

## Hypotheses

### Hypothesis 1: The 22 findings are two new single-statement default-return catches in `.bkit/core/hooks/gateguard-engine.js`, copied into 10 rendered hook mirrors

#### Reason

Every finding is `defensive.error-obscuring` with "Found 2 error-obscuring catch blocks", and the source file `.bkit/core/hooks/gateguard-engine.js` is flagged at lines 49 and 77. The other 10 paths are the host hook files that `bkit upgrade` renders from that source (11 files x 2 lines = 22).

#### Act

Read the rule (`node_modules/slop-scan/src/rules/error-obscuring.ts`, `node_modules/slop-scan/src/facts/try-catch.ts:328-331`), ran `git diff b0b5c2f544f163f21fd98c00319e5d64dd0949a2 -- .bkit/core/hooks/gateguard-engine.js`, then copied the file into a scratch dir and ran `node_modules/.bin/slop-scan scan . --json` on it.

#### Observe

Rule: `summary.tryStatementCount <= 2 && (summary.catchReturnsDefault || ...)`, where `catchReturnsDefault = catchStatements.length === 1 && ts.isReturnStatement(catchStatements[0]) && isDefaultLiteral(catchStatements[0].expression)`.

Diff (added by commits `1a8abce80` group 10 and `c14340797` group 11):

```
+  try {
+    fd = fs.openSync(file, flags);
+  } catch {
+    return null;
+  }
...
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    // an unparseable package.json (mid-edit, BOM, conflict markers) names no package
+    return false;
+  }
```

Scratch scan of the unchanged copy: `[{"r":"defensive.error-obscuring","l":[49,77],"e":["line 49: default-return, boundary=filesystem","line 77: default-return, boundary=config"]}]`. The third catch in `readPackageJson` (line 66) is not flagged because its try holds more than 2 statements; the `shellTargetBlocks` catch ends in `continue`, not a default literal.

#### Result

CONFIRMED — the scratch scan reproduces exactly the gate's two source lines (49, 77); the mirrors carry the same text.

### Hypothesis 2: The findings are phantom "added" findings from the live tree versus a clean base worktree

#### Reason

Knowledge row `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba` says untracked or gitignored output in the live tree reads as net-new.

#### Act

Checked that every flagged path is tracked and that the base really lacks the code (`git diff b0b5c2f544f163f21fd98c00319e5d64dd0949a2 -- .bkit/core/hooks/gateguard-engine.js`, `git status --short`).

#### Observe

The diff shows the base version of `isBkitRepo` as `return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";` with no try/catch, and `git status --short` lists only `docs/plans/202611/logs/787-show-authoring-rules/status.jsonl` and this file.

#### Result

REFUTED — the catches are real, committed code in tracked files, not build output.

### Hypothesis 3: The findings are a line-shift artefact of slop-scan's position-keyed delta

#### Reason

`docs/deployments.md:580` notes that a pure line shift of an existing finding shows as resolved+added at net zero.

#### Act

Read the gate's own totals in `run-tests-1.md:78`.

#### Observe

`[bkit-ci] added 22, resolved 0, worsened 0; net findings 11, net score 26.40`

#### Result

REFUTED — nothing was resolved, so no finding moved; the base had no catch at these spots.

### Hypothesis 4: Narrowing each catch to the error class it expects clears the rule and keeps the owner-approved behaviour

#### Reason

The rule only flags a catch whose single statement returns a default literal. A catch that checks the error and rethrows the rest has two statements, which is also the honest shape. The repo already uses it in hook code: `.bkit/core/hooks/session-rules-advisory.js:84-87` (`if (err && err.code === "ENOENT") return null; throw err;`) and `.bkit/core/hooks/antigravity-hook.js:197`. The diagnosis `docs/plans/202611/logs/1028-gate-fails-workflow/build-failure-diagnose-2.md` prescribed the same shape for the same rule. A narrow `ENOENT`-only check would break the approval ("false for ... unreadable file"), so the open catch must accept every filesystem error, not only `ENOENT`.

#### Act

In a scratch copy only (`/private/tmp/claude-501/s/957004861651/scratchpad/slopprobe/fixed/gateguard-engine.js`), replaced the open catch with `catch (err) { if (err && typeof err.code === "string") return null; throw err; }` and the parse catch with `catch (err) { if (err instanceof SyntaxError) return false; throw err; }`. Re-scanned both copies, then ran `isBkitRepo` from each copy against 11 `package.json` shapes with `/private/tmp/claude-501/s/957004861651/scratchpad/probe-scripts/isbkitrepo-probe.cjs`. Also probed which errors `fs.openSync(..., O_RDONLY|O_NONBLOCK)` and `JSON.parse` throw.

#### Observe

```
asis defensive.error-obscuring@49,77
fixed none
```

Behaviour, identical for both copies:

```
bkit: true (0ms)
other: false (0ms)
missing: false (0ms)
badJson: false (0ms)
nullJson: false (0ms)
noRead: false (0ms)
loop: false (0ms)
fifo: false (0ms)
devZero: false (0ms)
dir: false (0ms)
oversized: false (0ms)
```

Error probes: `noread string EACCES`, `loop1 string ELOOP`, `/nonexistent/package.json string ENOENT`, `/dev/zero/x string ENOTDIR`, `fifo opened isFile= false`; `JSON.parse` of `"{"`, a BOM-prefixed `"{}"` and `"<<<<<<< HEAD"` each threw `SyntaxError`; 32000-deep nested arrays parsed (`deep ok`).

#### Result

CONFIRMED — the narrowed catches scan clean and every approved case (pipe, device, directory, oversized, unreadable, missing, unparseable) still returns false at once.

### Hypothesis 5: The fix needs a slop-scan override or rule opt-out for the hook files

#### Reason

`slop-scan.config.json` already carries per-file overrides for some hook files.

#### Act

Dismissed a priori — the run instructions forbid weakening the gate or opting out of a rule, and Hypothesis 4 shows an in-place fix exists. Knowledge row `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing` also shows that adding `console.error` to such a catch trips `defensive.error-swallowing` instead.

#### Observe

`slop-scan.config.json:48-49`: `"defensive.error-obscuring": { "enabled": true }`.

#### Result

REFUTED — no override is needed or allowed.

### Hypothesis 6: The unit, bats, awake and integration tiers also fail

#### Reason

The gate chains `pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake`, then `&& pnpm test:integration`; a failure in the static tier stops everything after it.

#### Act

Read `run-tests-1.md:23` and `:143-146`.

#### Observe

`> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'` followed by four ` ELIFECYCLE  Command failed with exit code 1.` lines and no unit or integration output.

#### Result

INCONCLUSIVE — those tiers never ran in this attempt, so their state is unknown; the last holistic gate (`build-holistic-gate` attempt 3, `pnpm bkit:gate:changed (13 changed files)`) passed at 2026-12-19T03:47:47Z.
