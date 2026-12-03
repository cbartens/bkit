Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the slop report names every failing file and line, the baseline comparison shows exactly which change added each finding, and a scratch slop-scan 0.3.0 probe showed the proposed catch shape clears the error-obscuring rule.

## CI Run

NOT CHECKED: this is a local Step 12 gate failure (`pnpm bkit:gate:static-unit-integration`, `source: "local"` in `status.jsonl`). No remote CI run was requested or needed, because the local slop table is complete and deterministic.

## Prior Attempts Reviewed

None (`Strategy: STANDARD`, first run-tests attempt).

## Prior Knowledge

- `380-slop-delta-net-new-log-and-continue-catches-in-telemetry-migrate` (`docs/failures.jsonl`, CLOSED): a catch that returns a default is what `defensive.error-obscuring` flags. The fix is to assign the fallback inside the catch and return once after the block — applied as the fix shape for `mayNameKeyFile` and confirmed with a scratch probe.
- `fail-open-empty-catch-is-a-documented-contract-adding-console-error-triggers-defensive-error-swallowing`: never add `console.error` to a hook catch, because log-only catches trip `defensive.error-swallowing` — applied as a constraint: the fix must not log inside the catch.
- `kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba`: phantom findings can come from untracked build output — checked and ruled out, because every flagged path is a tracked file (Hypothesis 6).
- `rendered-mirror-diff-nonempty-by-construction-tracker-resolution`: `bkit check` decides mirror drift, not a raw source-to-mirror diff — applied in Verification Commands.
- Reverted commits: `git log -i --grep=revert` over `slop-scan.config.json`, `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-shell.js` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` returned only `5f68cf202` (a capstone-verdict change, unrelated). No reverted attempt matches.
- Web research: not run. The failure is this repo's own lint gate on its own files, not a third-party or version issue (step 10 does not apply).

## Related Issues

None. `gh issue list --search "slop duplicate-function-signatures"` and `--search "error-obscuring"` returned only the general standing tracker `#294 — Slop Audit (OPEN) — https://github.com/cbartens/bkit/issues/294` and unrelated closed issues. None is a prior incident of this failure.

## Failures

`bkit:slop:delta` (`bkit ci slop`, base `6a667ba92e828fc3f3a55a2844fb455ffe6ce0dc`) reported `added 43, resolved 3, worsened 0; net findings 9, net score 36.00` and `FAIL — change adds/worsens slop on net.` Every other static step passed (typecheck, lint, format, tables, prose with 3 pre-existing warnings). Unit, bats and integration did not run because the static gate failed first.

The 43 rows come from two independent problems:

1. **`structure.duplicate-function-signatures`, 34 rows in 3 files**: `.bkit/core/hooks/guardrails-cmd.js` (18 rows), `.bkit/core/hooks/shell-lex.js` (14 rows), `.bkit/core/hooks/guardrails-advice.js` (2 rows). All three files are NEW on this branch: `git cat-file -e 6a667ba92:<path>` fails for each of them. **Net-new: yes, all 34.**
2. **`defensive.error-obscuring`, 6 rows, one root**: the source `.bkit/core/hooks/guardrails-tiers.js:359` plus its five rendered copies `.claude/hooks/bkit-guardrails.cjs:2572`, `.codex/hooks/bkit-guardrails.cjs:2573`, `.cursor/hooks/bkit-guardrails.cjs:2563`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs:2574`, `.opencode/plugin/bkit-guardrails.js:1654`. Each copy is the same spliced `mayNameKeyFile` catch. At base, `mayNameKeyFile` (`git show 6a667ba92:.bkit/core/hooks/guardrails-tiers.js`, lines 209-216) has no `try`, and the base file has 0 `catch` blocks. **Net-new: yes, all 6.** TASK 21 added the catch.

None of the 43 findings is baseline, so all of them are the branch's to fix.

## Root Cause

**Issue 1: duplicate-function-signatures in the three new hook parts**

- **Proximate cause:** TASK 1 and TASK 3 took functions out of files that already had an opt-out and put them in three new part files that have none. `lexShell`, `matchParen`, `shellCommands`, `stripCommandPrefix`, `operands` and the rest came from `.bkit/core/hooks/guardrails-shell.js`, and `adviceSize`, `adviceCommand` and `composeAdvice` came from `.bkit/core/hooks/gateguard-engine.js` (checked function by function with `git grep` at `6a667ba92`). The old files are listed in `slop-scan.config.json` overrides with `"structure.duplicate-function-signatures": { "enabled": false }` (block at lines 111-151, and the guardrails block at lines 152-175). The new files `shell-lex.js`, `guardrails-cmd.js` and `guardrails-advice.js` are listed in neither block.
- **Design fragility:** the hook build copies each part's function bodies, byte for byte, into five rendered hooks per host (`git grep -l 'function envSplitValue('` hits the source plus all five `bkit-guardrails` mirrors). So every hook part has duplicate signatures by design, and every part needs a per-file opt-out. Nothing enforces that a new part gets one. The opt-out lists are also pinned word for word in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` (the `"the core hook sources share their mirrors' opt-outs"` `with:` strings at lines 461 and 467), so the config cannot change alone.
- **Not real duplication:** each moved function is now defined once across the sources (Hypothesis 2). The only copies are the generated mirrors.

**Issue 2: error-obscuring catch in `mayNameKeyFile`**

- **Proximate cause:** TASK 21 wrapped `new RegExp(...)` in `try { base = new RegExp(...) } catch { return false; }` at `.bkit/core/hooks/guardrails-tiers.js:358-363`. slop-scan 0.3.0 flags a catch whose body returns a default (`summary.catchReturnsDefault` in `node_modules/slop-scan/dist/node-entry.js`, rule `defensive.error-obscuring`). Overrides disable only `defensive.empty-catch` and `structure.duplicate-function-signatures` for `guardrails-tiers.js` and the CJS mirrors, not `defensive.error-obscuring`, so the finding counts once in the source and once in each of the five mirrors.
- **Design fragility:** one catch in a shared part costs six findings, because the mirrors are scanned too.
- **Keep the guard:** TASK 21's Done-when requires `mayNameKeyFile` to guard `new RegExp(...)`. If that call throws, the error reaches each host's fail-open catch and the command is allowed, skipping the deny/ask tiers. `globClassSource` (lines 304-323) already sanitizes class bodies, so the catch is probably unreachable, but removing it would drop a security backstop. Change the catch's shape and keep its behaviour.

**Contributing factor:** the per-group and holistic gate (`pnpm bkit:gate:changed`, `scripts/gate/bkit-gate-changed.mjs`) does not run `bkit:slop:delta` (that file has no `slop` reference outside test names). So slop added in groups 1-6 surfaced only at the Step 12 full gate.

## Rot Signals

config, tests

- `config`: every hook part must be added by hand to the `slop-scan.config.json` override `files` lists and to the matching pinned `with:` string in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:461`/`:467`. Three new parts on this branch were missed, and nothing failed until the full gate.
- `tests`: `pnpm bkit:gate:changed`, the per-group and holistic gate, never runs `bkit:slop:delta`, so slop findings built up across 8 task groups and showed only at Step 12.

## Recommended Remediation

Fix both issues in place. Do not delete, move or merge the part files, and do not rewire splice lists or callers (`.agents/rules.md` § Slop gate).

1. **`.bkit/core/hooks/guardrails-tiers.js:358-363` (`mayNameKeyFile`), error-obscuring.** Keep the guard and its behaviour, but assign inside the catch and return once after the block (the shape from `380-slop-delta-net-new-log-and-continue-catches-in-telemetry-migrate`):

   ```js
   let base = null;
   try {
     base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
   } catch {
     base = null;
   }
   if (!base) return false;
   ```

   Do not add `console.error` or any other logging inside the catch, because that trips `defensive.error-swallowing`. Do not remove the `try` (see Root Cause, "Keep the guard").

2. **`slop-scan.config.json`, duplicate-function-signatures.** In the override block whose `rules` disable only `structure.duplicate-function-signatures` (the `files` array at lines 112-145), insert these three lines directly after line 125 `".bkit/core/hooks/readguard-payload.js",`:

   ```
           ".bkit/core/hooks/shell-lex.js",
           ".bkit/core/hooks/guardrails-cmd.js",
           ".bkit/core/hooks/guardrails-advice.js",
   ```

   Use this block, not the guardrails block at lines 152-175. That block also disables `defensive.empty-catch`, which the new files do not need: none of them has a `catch`.

3. **`.bkit/core/engine/audits/repo/dogfood-templates.test.ts:461`.** In the same change, update the `with:` string of that `"the core hook sources share their mirrors' opt-outs"` edit: insert `        ".bkit/core/hooks/shell-lex.js",\n        ".bkit/core/hooks/guardrails-cmd.js",\n        ".bkit/core/hooks/guardrails-advice.js",\n` directly after `        ".bkit/core/hooks/readguard-payload.js",\n`. The root `slop-scan.config.json` is an adopted template copy, and this test pins the bkit-only insert word for word. Leave `.bkit/templates/slop-scan.config.json` unchanged, because consumers have no `.bkit/core/hooks/`.

4. **Mirrors.** After the last source edit (step 1), run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once to re-render the five `bkit-guardrails` copies. Never hand-edit `.claude/`, `.codex/`, `.cursor/`, `.agents/plugins/` or `.opencode/`.

Scope note: the plan names `.bkit/core/hooks/guardrails-tiers.js` (TASK 21) and the three new parts (TASKS 1 and 3) as work targets. `slop-scan.config.json` and `dogfood-templates.test.ts` are not in the plan's file lists, but they are the only in-place way to clear Issue 1: slop-scan 0.3.0 has no inline suppression, and merging files is forbidden. They follow the per-file opt-out already used for every other hook part.

## Out-of-Scope Recommendations

- `scripts/gate/bkit-gate-changed.mjs`: consider running `bkit:slop:delta`, or a scoped equivalent, in the per-group and holistic gate, so slop shows up in the group that adds it rather than at Step 12. This needs a separate decision, because it adds gate time.
- `.bkit/core/engine/render/parts.test.ts` (or a new audit test): consider asserting that every `.bkit/core/hooks/*.js` part spliced into a mirror appears in a `slop-scan.config.json` override that disables `structure.duplicate-function-signatures`, so a new part cannot miss its opt-out.

## Blast Radius

- `mayNameKeyFile` callers (`guardrails-tiers.js` `secretFileKind`, `.bkit/core/hooks/guardrails-read.js` `classifyRead`, and the five rendered `bkit-guardrails` mirrors): compatible. The return value is unchanged for every input: `false` when the RegExp cannot be built, the same tests otherwise.
- `slop-scan.config.json` overrides: compatible. They add per-file opt-outs for one rule on three files and widen nothing else. `.bkit/templates/slop-scan.config.json` (shipped to consumers) is untouched.
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` adopted-copy parity: a break if the config changes alone. It is handled by remediation step 3 in the same change.
- Rendered mirrors and `bkit check` drift: handled by remediation step 4 (`upgrade` after the source edit). The `.claude/hooks/bkit-guardrails.cjs` and `.opencode/plugin/bkit-guardrails.js` driver hashes in `RETIRED_DRIVER_HASHES` describe old v6.2.0 files and are not affected by a change inside the managed block.

## Suggested Tests

- No new test is required. The existing `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses` already covers the behaviour the reshaped catch must keep. Re-run it.
- Optional regression (out of scope, see above): a test that every spliced hook part has a duplicate-signature opt-out in `slop-scan.config.json`.

## Verification Commands

```sh
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks"
pnpm tsx .bkit/core/engine/cli.ts upgrade
pnpm bkit check
SLOP_BASE_REF=6a667ba92 pnpm bkit:slop:delta
pnpm exec vitest run .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/render/parts.test.ts
pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
SLOP_BASE_REF=6a667ba92 pnpm bkit:gate:static-unit-integration
```

Expected: `bkit check` reports no `DRIFT DETECTED`, and `bkit ci slop` prints `net findings` <= 0 with no `added` rows for the four hook sources or the five mirrors. `package.json` runs integration tests with the default `vitest.config.ts` (`test:integration = ... vitest run integration.test`), so the plain `vitest run <file>` above uses the same config.

## Hypotheses

### Hypothesis 1: The 34 duplicate-signature rows are net-new because the three new hook parts lack the per-file opt-out every other hook part has

#### Reason

Every flagged file is a hook part that is spliced into rendered mirrors, and the hook parts that existed at base raised no such finding.

#### Act

`git cat-file -e 6a667ba92:<path>` for each flagged file. Mapped each function in the new parts to its base home with `git grep -E "function <fn>\(" 6a667ba92 -- '.bkit/core/hooks/*.js'`. Read the `slop-scan.config.json` overrides at lines 95-175.

#### Observe

```
.bkit/core/hooks/guardrails-cmd.js base=no
.bkit/core/hooks/shell-lex.js base=no
.bkit/core/hooks/guardrails-advice.js base=no
.bkit/core/hooks/guardrails-shell.js base=yes
lexShell -> .bkit/core/hooks/guardrails-shell.js
shellCommands -> .bkit/core/hooks/guardrails-shell.js
composeAdvice -> .bkit/core/hooks/gateguard-engine.js
envSplitValue -> NEW
```

`slop-scan.config.json:160-161` lists `".bkit/core/hooks/guardrails-shell.js"` and `".bkit/core/hooks/guardrails-tiers.js"` under `"structure.duplicate-function-signatures": { "enabled": false }`. No override lists `shell-lex.js`, `guardrails-cmd.js` or `guardrails-advice.js`.

#### Result

CONFIRMED — the functions moved from opted-out files into three new files that have no opt-out.

### Hypothesis 2: The duplicate signatures are real source duplication (moved functions left behind in the old files)

#### Reason

A split refactor can leave a copy of a function in the old file.

#### Act

`git grep -n -E 'function (lexShell|matchParen|shellCommands|stripCommandPrefix|operands|composeAdvice|adviceSize|adviceCommand|envSplitValue|decodeAnsiCQuote)\(' -- '.bkit/core/hooks/*.js' '.bkit/core/.claude/**' '.bkit/core/.opencode/**' '.bkit/core/.cursor/**' '.bkit/core/.codex/**' '.bkit/core/.agents/**'`, then `git grep -l -F 'function envSplitValue('`.

#### Observe

Each function is defined once across the sources (for example `.bkit/core/hooks/shell-lex.js:147:function lexShell(text, st = null, depth = 0) {`). `function envSplitValue(` appears in `.bkit/core/hooks/guardrails-cmd.js` and in the five rendered mirrors `.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and `.opencode/plugin/bkit-guardrails.js`.

#### Result

REFUTED — the only duplicates are the generated mirrors, which exist by design of the splice model.

### Hypothesis 3: The six error-obscuring rows are one net-new catch added by TASK 21, plus its five spliced copies

#### Reason

All six rows share one rule and one count, and the mirror line numbers fall inside the spliced `guardrails-tiers.js` body.

#### Act

Read `.bkit/core/hooks/guardrails-tiers.js:325-375` and `.claude/hooks/bkit-guardrails.cjs:2570-2576`. Ran `git show 6a667ba92:.bkit/core/hooks/guardrails-tiers.js | grep -n -A14 'function mayNameKeyFile'` and a base `catch` count.

#### Observe

HEAD:

```
  let base;
  try {
    base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");
  } catch {
    return false;
  }
```

Base, line 213: `  const base = new RegExp("^" + globSource(p.split("/").pop()) + "$", "i");`. The base `catch` count is `0`. The mirror at `.claude/hooks/bkit-guardrails.cjs:2572` has the same `try { ... } catch { return false; }`.

#### Result

CONFIRMED — net-new from TASK 21. One source catch accounts for all six findings.

### Hypothesis 4: The fix is to delete the try/catch, because globClassSource already makes new RegExp safe

#### Reason

The `globClassSource` doc comment says "Sanitize the inside of a `[...]` glob class so `new RegExp` never throws `SyntaxError`."

#### Act

Read `globClassSource` (`.bkit/core/hooks/guardrails-tiers.js:304-323`) and TASK 21's Done-when in the plan.

#### Observe

TASK 21 Done-when: "`mayNameKeyFile` in `.bkit/core/hooks/guardrails-tiers.js` guards `new RegExp(...)` against invalid glob character classes (returning `false` instead of throwing `SyntaxError`, and `globSource` sanitizes character-class contents ...)". A throw would reach each host's fail-open catch and allow the command.

#### Result

REFUTED — as a fix. Deleting the guard breaks TASK 21's Done-when and removes a security backstop against a fail-open bypass. Reshape the catch instead.

### Hypothesis 5: Assigning inside the catch and returning once after the block clears defensive.error-obscuring

#### Reason

`docs/failures.jsonl` row `380-slop-delta-net-new-log-and-continue-catches-in-telemetry-migrate` records this shape as the fix. slop-scan 0.3.0's rule keys on `summary.catchReturnsDefault`.

#### Act

Read the rule in `node_modules/slop-scan/dist/node-entry.js` (`// src/rules/error-obscuring.ts`). Wrote two scratch files under the session scratchpad `probe/a` (current shape) and `probe/b` (proposed shape) and ran `node_modules/.bin/slop-scan scan <dir> --lint` on each. No repo file was touched.

#### Observe

```
== a
strong  Found 1 error-obscuring catch block  defensive.error-obscuring
  at current.js:4:1
1 finding
== b
0 findings
```

#### Result

CONFIRMED — the proposed shape clears the rule under slop-scan 0.3.0 defaults, and no other rule fires on it.

### Hypothesis 6: The findings are artefacts of a wrong or stale base, or of untracked build output (KN-32)

#### Reason

The caller noted that `origin/dev` is stale, and KN-32 records phantom "added" rows from gitignored output.

#### Act

`git merge-base --is-ancestor 6a667ba92 HEAD`, `git merge-base --is-ancestor origin/dev 6a667ba92`, and `git grep -l` (tracked files only) on the flagged content.

#### Observe

`ancestor` and `origin/dev is ancestor of base`. The run header reads `[bkit-ci] base 6a667ba92e828fc3f3a55a2844fb455ffe6ce0dc (6a667ba92) vs working tree`. Every flagged path is returned by `git grep -l`, so every one is tracked.

#### Result

REFUTED — the base is the branch's cut point and every flagged file is tracked, so the findings belong to this branch.

### Hypothesis 7: Changing the root slop-scan.config.json alone breaks the adopted-template parity test

#### Reason

The root `slop-scan.config.json` is an adopted copy of `.bkit/templates/slop-scan.config.json`, but the template has none of the hook overrides.

#### Act

`grep -n -E 'guardrails-shell.js|readguard-engine.js|guardrails-tiers.js' .bkit/templates/slop-scan.config.json slop-scan.config.json`. Read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:436-480`.

#### Observe

Only the root config has those paths. The test declares `"slop-scan.config.json": { status: "adopted", edits: [...] }` with `what: "the core hook sources share their mirrors' opt-outs"` and `with:` strings (lines 461 and 467) that spell out each hook-source path, for example `".bkit/core/hooks/readguard-payload.js",\n`.

#### Result

CONFIRMED — the config opt-out must be mirrored in the pinned `with:` string at `dogfood-templates.test.ts:461` in the same change.
