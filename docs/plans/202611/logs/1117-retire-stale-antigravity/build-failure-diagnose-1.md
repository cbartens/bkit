Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — The failure is pinpointed to three exact lines in `.bkit/core/engine/tools/instructions.test.ts` (`1539`, `1580`, `1584`) with a deterministic, concrete fix; no iterative instrumentation is needed.

## CI Run

None — local `build-run-tests` failure (`run-tests-1.md`). Checked `gh run list --branch feat/1117-retire-stale-antigravity --limit 3` (empty); the latest `bkit-ci` run on `origin/dev` is Run `#44708753223` (`success`) at `97a350fd6`, which predates the local `dev` commit `18fa1fc92` that introduced the failing lines.

## Prior Attempts Reviewed

None

## Prior Knowledge

None — queried `node dist/cli.js ledgers query --ledger=knowledge --status=ACTIVE` (`145` active rows, `coverage.status: clean`, `nextCursor: null`); no row matches `oxlint` / `vitest(no-conditional-in-test)` / `instructions.test.ts`. Checked reverted commits touching `.bkit/core/engine/tools/instructions.test.ts` and `.oxlintrc.json` on full git history (`git rev-parse --is-shallow-repository` → `false`): zero matches (corroborated against repo-wide reverts `152991894` and `8aee10037`).

## Related Issues

- #1066 — Code-writing prompts carry Verify symbols first and Dead code (closed)
- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (open)
- #1051 — Build: the code step leaves dist/ stale and its commit is refused once (closed)

## Failures

`pnpm bkit:gate:static-unit-integration` (`docs/plans/202611/logs/1117-retire-stale-antigravity/run-tests-1.md`) passed `pnpm typecheck` (`tsc --noEmit && pnpm bkit:typecheck:tests`) and failed during `pnpm lint` (`oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine`, exit code 1) with `0 warnings and 3 errors` across `373` files. All three errors are `vitest(no-conditional-in-test)` in `.bkit/core/engine/tools/instructions.test.ts`:

- Line `1539:7`: `if (!range) throw new Error(\`${name} has no **Rules:** block\`);`
- Line `1580:7`: `if (!range) throw new Error(\`${name} has no **Rules:** block\`);`
- Line `1584:58`: `expect(copies, \`${name}: ${label}\`).toHaveLength(recipients.includes(name) ? 1 : 0);`

Because `bkit:gate:static` chains checks with `&&`, `pnpm format:check`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`, `pnpm bkit:slop:delta`, `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, and `pnpm test:integration` did not run in `run-tests-1.md` and remain unverified by this run (earlier `build-holistic-gate-1-2.md` passed related unit/integration/bats suites, changed-file `oxlint`, changed-file `prettier --check`, and `pnpm typecheck`).

## Root Cause

- **Proximate cause:** Three conditional expressions (`if (!range)` at lines `1539` and `1580`, and ternary `recipients.includes(name) ? 1 : 0` at line `1584`) sit directly inside Vitest `it(...)` test callbacks in `.bkit/core/engine/tools/instructions.test.ts`, violating `.oxlintrc.json:14` (`"vitest/no-conditional-in-test": "error"`).
- **Pre-existing origin (not caused by `#1117`):** `git diff 11b0f69bdb3387b544d417c44dc6057c59be4d0a..HEAD -- .bkit/core/engine/tools/instructions.test.ts` is empty, and all three `.ts` files modified by `#1117` (`.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`) pass `oxlint` with `0 warnings and 0 errors`. `git blame -L 1520,1588` attributes lines `1520–1588` (including `1539`, `1580`, and `1584`) to commit `18fa1fc92` (`docs(1066): assign verification rules to the prompts that use them`, 2026-11-27). Later commits touching `instructions.test.ts` — `4f50a5adb` (latest on `#1117`'s base `11b0f69bd`) and `dev` (`e3625f5ec`) — left lines `1520–1588` unchanged, so all three errors remain pre-existing on both `11b0f69bd` and `dev` (`e3625f5ec`).
- **Contributing factors / design fragility:** Local `dev` is 60+ commits ahead of `origin/dev` (`97a350fd6`, 2026-11-20), so neither the pre-push gate nor remote CI has executed repo-wide `pnpm lint` since `18fa1fc92` landed on local `dev`. Meanwhile, `#1117`'s `build-holistic-gate` runs `bkit:gate:changed` (`scripts/gate/bkit-gate-changed.mjs`), which intentionally scopes `oxlint` to changed `.ts` files only, leaving pre-existing `dev` lint errors invisible until Step 12 (`build-run-tests`) runs repo-wide `pnpm bkit:gate:static-unit-integration`.

## Rot Signals

`tests` — `.bkit/core/engine/tools/instructions.test.ts:1539,1580,1584` embeds three conditionals (`if (!range) throw ...` and `recipients.includes(name) ? 1 : 0`) inside Vitest `it(...)` callbacks from commit `18fa1fc92` on unpushed local `dev`, breaking repo-wide `pnpm lint` for every downstream worktree.

## Recommended Remediation

**Scope-boundary observation:** No in-scope `#1117` file is failing. `.bkit/core/engine/tools/instructions.test.ts` is **outside `#1117`'s allowed-files boundary** (`.bkit/core/engine/install/write.ts`, `write.test.ts`, `upgrade.integration.test.ts`, `docs/migrations.md`, `dist/**`, `.agents/plugins/bkit/hooks/bkit-readguard.cjs`, `.bkit/version`, `docs/plans/**`, ledgers) and pre-exists on `dev` (`11b0f69bd` / `e3625f5ec`).

- **Preferred path (preserves `#1117` scope discipline):** Land the concrete fix below directly on `dev` (outside `#1117`), sync/rebase `#1117` onto updated `dev`, and re-run Step 12 (`build-run-tests`).
- **Alternative path (requires explicit coordinator/owner authorization):** Grant an explicit scope-boundary exception allowing `@bkit-debug-failure-remediate` to apply the concrete fix below to `.bkit/core/engine/tools/instructions.test.ts` in this worktree so `pnpm bkit:gate:static-unit-integration` can pass. Do not edit `.bkit/core/engine/tools/instructions.test.ts` without that authorization, and do not weaken `.oxlintrc.json` or add lint disables (`Fix code not gates`).

**Concrete code-level fix (`.bkit/core/engine/tools/instructions.test.ts`):**

1. Directly after the `describe`-scoped `bullet` helper (lines `1528–1532`), add a `describe`-scoped `rulesLines` helper so the `if (!range) throw` guard sits outside `it(...)` callbacks (matching `bullet` at line `1530`, which passes `vitest/no-conditional-in-test`):

   ```ts
   const rulesLines = (name: string) => {
     const body = fs.readFileSync(path.join(REPO_ROOT, `.bkit/core/prompts/${name}.md`), "utf-8");
     const range = blockRanges(body).rules;
     if (!range) throw new Error(`${name} has no **Rules:** block`);
     return body.split("\n").slice(range.from + 1, range.to);
   };
   ```

2. At lines `1537–1540` (first `it`), replace the file read, `blockRanges(body).rules`, `if (!range) throw ...`, and slice with:

   ```ts
   const block = rulesLines(name);
   ```

3. At lines `1578–1581` (second `it`), replace the file read, `blockRanges(body).rules`, `if (!range) throw ...`, and slice with:

   ```ts
   const rules = rulesLines(name);
   ```

4. At line `1584` (second `it`), replace the ternary `recipients.includes(name) ? 1 : 0` with a branchless `Number(...)` conversion:

   ```ts
   expect(copies, `${name}: ${label}`).toHaveLength(Number(recipients.includes(name)));
   ```

## Out-of-Scope Recommendations

- `.bkit/core/engine/tools/instructions.test.ts` (`1539`, `1580`, `1584`): Pre-existing `vitest(no-conditional-in-test)` violations introduced on local `dev` by `18fa1fc92` (`#1066`), outside `#1117`'s allowed-files boundary — fix on `dev` (or via an explicitly authorized scope exception) and record in `docs/failures.jsonl` if tracked separately.

## Blast Radius

Localised — The remediation touches only test-internal helper structure and a boolean-to-number expression in `.bkit/core/engine/tools/instructions.test.ts`, preserving identical runtime assertions and error messages; no production code, shipped templates, `dist/` output, or public contracts change.

## Suggested Tests

None — `.bkit/core/engine/tools/instructions.test.ts` already asserts the rule-carrier invariants across every prompt file in `.bkit/core/prompts`, and `.oxlintrc.json`'s `vitest/no-conditional-in-test` rule enforces the constraint across all `*.test.ts` files.

## Verification Commands

```bash
pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/tools/instructions.test.ts
pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts
pnpm lint
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: Changes on `#1117` introduced the `oxlint` errors in `.bkit/core/engine/tools/instructions.test.ts` or in another modified TypeScript file

#### Reason

`build-run-tests` (`run-tests-1.md`) failed during `pnpm lint` with three `vitest(no-conditional-in-test)` errors in `.bkit/core/engine/tools/instructions.test.ts:1539,1580,1584`. The first check is whether the `#1117` branch touched that file or introduced any lint error in its own modified TypeScript files.

#### Act

Ran `git diff 11b0f69bdb3387b544d417c44dc6057c59be4d0a..HEAD -- .bkit/core/engine/tools/instructions.test.ts`, `git diff --stat 11b0f69bdb3387b544d417c44dc6057c59be4d0a..HEAD`, and `pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/install/write.ts .bkit/core/engine/install/write.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts`.

#### Observe

```text
=== DIFF instructions.test.ts 11b0f69bd..HEAD ===
(empty — 0 lines changed)

=== OXLINT ON CHANGED FILES ===
Found 0 warnings and 0 errors.
Finished in 431ms on 3 files with 5 rules using 10 threads.
```

#### Result

REFUTED — `#1117` did not touch `.bkit/core/engine/tools/instructions.test.ts`, and all three `.ts` files modified by `#1117` pass `oxlint` with 0 warnings and 0 errors.

### Hypothesis 2: The three `vitest(no-conditional-in-test)` errors at `instructions.test.ts:1539,1580,1584` are pre-existing on `dev` (`11b0f69bd` and `e3625f5ec`) and surfaced only when `build-run-tests` ran repo-wide `pnpm lint`

#### Reason

`build-holistic-gate` passed twice on `#1117`, whereas `build-run-tests` failed immediately in `pnpm lint` on an untouched file. Checking git blame, the `11b0f69bd..dev` diff, `origin/dev`, and `scripts/gate/bkit-gate-changed.mjs` tests whether the errors originated on `dev` before `#1117` branched and were masked by changed-file-only linting.

#### Act

Ran `git rev-parse --is-shallow-repository`, `git blame -L 1520,1588 .bkit/core/engine/tools/instructions.test.ts`, `git log -n 10 --oneline -- .bkit/core/engine/tools/instructions.test.ts .oxlintrc.json`, `git diff 11b0f69bdb3387b544d417c44dc6057c59be4d0a..dev -- .bkit/core/engine/tools/instructions.test.ts`, `git rev-parse origin/dev dev`, and `git grep -n "oxlint\|lint" scripts/gate/bkit-gate-changed.mjs`.

#### Observe

```text
false
18fa1fc92 (Christian Bartens 2026-11-27 10:28:16 +1000 1539)       if (!range) throw new Error(`${name} has no **Rules:** block`);
18fa1fc92 (Christian Bartens 2026-11-27 10:28:16 +1000 1580)       if (!range) throw new Error(`${name} has no **Rules:** block`);
18fa1fc92 (Christian Bartens 2026-11-27 10:28:16 +1000 1584)         expect(copies, `${name}: ${label}`).toHaveLength(recipients.includes(name) ? 1 : 0);

4f50a5adb docs(1113): apply five owner answers on rule wording
fb263b98b docs(1113): reword 17 agent rules and delete File edits
18fa1fc92 docs(1066): assign verification rules to the prompts that use them

origin/dev: 97a350fd6c2b006ba2491395459a1516cfa740dc
merge-base: 11b0f69bdb3387b544d417c44dc6057c59be4d0a
dev:        e3625f5ecb0067ea5ad29db43655a08afba6db8b

scripts/gate/bkit-gate-changed.mjs:9: *   lint     → oxlint on the changed engine .ts files (the `lint` script's scope)
```

#### Result

CONFIRMED — Commit `18fa1fc92` (`docs(1066)`) introduced all three failing conditionals on local `dev` after `origin/dev` (`97a350fd6`); neither `4f50a5adb`, `11b0f69bd`, nor `dev` (`e3625f5ec`) fixed them, and `bkit:gate:changed` masked them because it only lints changed `.ts` files.

### Hypothesis 3: An `oxlint` version or `.oxlintrc.json` config change caused previously valid tests to fail, or other files under `.bkit/core/engine` also fail `pnpm lint`

#### Reason

Checking tool version, `.oxlintrc.json` history, and the `oxlint` summary confirms whether this is a toolchain/config regression or strictly isolated to those three lines.

#### Act

Read `.oxlintrc.json`, ran `pnpm exec oxlint --version` and `git log -n 5 --oneline -- .oxlintrc.json`, and inspected `run-tests-1.md:23-55`.

#### Observe

```text
Version: 1.92.0
a539aeff2 feat(612): ship an Oxlint template that fails lint on tests that cannot fail
02c5503d5 test(612): every test asserts unconditionally, so the test linter passes
54eda9842 build(612): lint test files with Oxlint, including the type-aware unawaited-promise rule

Found 0 warnings and 3 errors.
Finished in 919ms on 373 files with 5 rules using 10 threads.
```

#### Result

REFUTED — `.oxlintrc.json` has enforced `"vitest/no-conditional-in-test": "error"` since `#612` (`54eda9842`), and all 373 files under `.bkit/core/engine` have exactly these 3 errors and 0 warnings.
