Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — The single test failure is localised to a pre-existing two-hunk header comment mismatch above `// bkit:start` in `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, with a concrete fix and clear scope boundary.

## CI Run

NOT CHECKED: failure occurred in the local `build-run-tests` gate (`pnpm bkit:gate:static-unit-integration`). GitHub Actions has no `bkit-ci` run on `dev` at `25dc18285`, `11b0f69bd`, or `e7dcea5b3` (latest `bkit-ci` run on `dev` is [Run #44708753223](https://github.com/cbartens/bkit/actions/runs/44708753223) at `97a350fd`, predating commit `25dc18285`).

## Prior Attempts Reviewed

None

## Prior Knowledge

- `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`: A host driver below `// bkit:end` in an opencode plugin / Codex / Antigravity hook template is consumer-owned so `bkit install` and `bkit check` never carry out-of-block edits into an existing install — applied as explaining why `writeTier2` preserved the pre-`#1114` header comments above `// bkit:start` in `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and why `bkit check` still reports `0 write(s) would occur`.
- `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`: Editing a core template or core `.bkit/` doc reds dogfood parity tests until the repo re-renders mirrors — applied as distinguishing standard managed-block mirror drift (fixed by `bkit upgrade`) from Tier-2 out-of-block comment drift (which requires deleting the mirror before `bkit install --antigravity` or retiring the old driver hash).

## Related Issues

- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114) (closed)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (open)
- [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) (open)
- [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118) (open)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119) (open)

## Failures

In `run-tests-1.md` (`pnpm bkit:gate:static-unit-integration`), all static checks (`typecheck`, `lint`, `format:check`, `format:tables:check`, `bkit:lint:prose`, `bkit:slop:delta`), all unit tests, Bats tests, awake tests, and 64 of 65 integration test files (2,533 of 2,534 integration tests) passed. Exactly one test failed:

- `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:1064` — `T6 — guardrails.cjs installed mirror is its rendered template > agents: mirror matches its template`
- Assertion: `AssertionError: .agents/plugins/bkit/hooks/bkit-guardrails.cjs is stale — run 'pnpm bkit install'`
- Exact diff: only two header comment hunks above `// bkit:start` (lines 8–9 and 22–23) differ between `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` (`matcher view_file|read_file|run_command` — Antigravity's IDE/CLI and App 2.0 tool names) and `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` (`matcher view_file|run_command` — Antigravity's canonical tool names). Everything inside `// bkit:start`..`// bkit:end` and below `// bkit:end` matches byte-for-byte.
- Reproduced locally with `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (1 failed | 123 passed).

## Root Cause

- **Proximate cause (pre-existing on `dev`, untouched by `#1119`):** Commit `25dc18285` (`fix(1114): use native subagents, App 2.0 hooks and SessionStart on Antigravity`, merged onto `dev` before `#1119` branched from `11b0f69bd`) edited `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` both inside `// bkit:start`..`// bkit:end` (adding `read_file` / `input.Path`) and above `// bkit:start` (updating header comments at lines 8–9 and 22–23). When `bkit upgrade` / `bkit install` ran in `25dc18285`, `writeTier2` updated only the managed block inside `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and left the pre-`#1114` header comments above `// bkit:start` unchanged. Both `11b0f69bd` (branch base) and `e7dcea5b3` (`dev`) carry this exact mismatch (`tmplHead len: 1869`, `mirHead len: 1839`). `#1119` never modified `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, or `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (`git diff --name-only 11b0f69bd..HEAD` confirms zero overlap).
- **Design fragility:** `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` is installed as a Tier-2 markered-text file via `writeTier2` (`.bkit/core/engine/install/modules/antigravity.ts:223` → `.bkit/core/engine/install/write.ts:768-806`). `writeTier2` treats every line outside `// bkit:start`..`// bkit:end` (both the top header comments and the bottom driver) as consumer-owned and only replaces the whole file when the destination is missing or `sha256(driverText)` matches an entry in `RETIRED_DRIVER_HASHES`. The mirror's current `driverText` SHA-256 (`bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524`) is not in `RETIRED_DRIVER_HASHES[".agents/plugins/bkit/hooks/bkit-guardrails.cjs"]` (which holds only the 5.1.0 Claude-shaped driver hash `8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14`).
- **Contributing factors:** Because `bkit check` uses `writeTier2` in dry-run mode, `node dist/cli.js check` reports `0 write(s) would occur` even while `guardrails-cursor.integration.test.ts:1064` asserts whole-file equality (`expect(m.actual).toBe(m.rendered)`). Additionally, commit `25dc18285` landed on `dev` after the latest `bkit-ci` run (`97a350fd`), and `T6`'s failure message prints ``run `pnpm bkit install` ``, which cannot update out-of-block header text on an existing Tier-2 file. No prior reverted commits touch these candidate files (verified against full non-shallow git history).

## Rot Signals

- `docs-drift`: `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` lines 8–9 and 22–23 still document `matcher view_file|run_command` instead of `matcher view_file|read_file|run_command` after `#1114` (`25dc18285`).
- `tests`: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts:1064` fails with ``.agents/plugins/bkit/hooks/bkit-guardrails.cjs is stale — run `pnpm bkit install` ``, but `bkit install` / `bkit upgrade` is a no-op for Tier-2 out-of-block header drift unless the mirror is deleted first or its `driverText` hash is retired.

## Recommended Remediation

**No in-scope `#1119` file is broken — do NOT modify `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` on the `#1119` branch.**

- **Scope boundary for [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119):** `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/engine/install/write.ts`, and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` are outside `#1119`'s allowed-files boundary and explicitly excluded by `docs/plans/202611/1119-fix-antigravity-skill-plan.md` § Out of Scope. Sibling issue [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118) owns the Antigravity hook updates and already carries the fix for `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`.
- **Workflow action for `#1119`:** Pause Build failure remediation without editing out-of-scope hook files; let [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118) land on `dev` first, then rebase/sync `feat/1119-fix-antigravity-skill` onto updated `dev` and re-run `build-run-tests`.
- **Concrete technical fix (for reference, owned by `#1118` — NOT to be executed inside `#1119`):** Delete `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and re-run `pnpm tsx .bkit/core/engine/cli.ts install --antigravity` so `writeTier2` writes the full rendered template from `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` (syncing lines 8–9 and 22–23) and updates `.bkit/version`.

## Out-of-Scope Recommendations

- `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` (lines 8–9, 22–23) — Pre-existing header comment drift from `#1114` (`25dc18285`), owned by [#1118 — Fix Antigravity ReadGuard pagination, parallel retries, and cwd](https://github.com/cbartens/bkit/issues/1118); fix by deleting the mirror and running `pnpm tsx .bkit/core/engine/cli.ts install --antigravity` (already addressed in `#1118`), then pull onto `#1119` from `dev`.
- `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` (line 1064) — Update the failure hint so it notes that out-of-block header/driver drift on Tier-2 hooks requires deleting the mirror before re-running `pnpm bkit install --<host>` (a bare `pnpm bkit install` cannot overwrite out-of-block text).
- `.bkit/core/engine/install/write.ts` (lines 740–742, `RETIRED_DRIVER_HASHES`) — Out of `#1119` scope (and note [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) manages retired Antigravity driver hashes); no migration entry is strictly required for `bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524` because the runtime driver below `// bkit:end` is byte-identical (`after equal: true`) and only comments differ.

## Blast Radius

- **For `#1119` (rebase/sync after `#1118` lands on `dev`):** Localised — zero changes to `#1119`'s in-scope files (`hosts.ts`, `codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, skills, and unit tests).
- **For the concrete hook-mirror fix on `#1118`:** Regenerating `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` changes only lines 8–9 and 22–23 (comments above `// bkit:start`) and updates its recorded hash in `.bkit/version`. Executable logic inside `// bkit:start`..`// bkit:end` and below `// bkit:end` is byte-identical (`after equal: true`), so Antigravity hook runtime behavior and existing consumer installs remain backwards-compatible (`PASS`).

## Suggested Tests

- None required inside `#1119` (no `#1119` code or test defect exists).
- Out-of-scope follow-up (if the `T6` hint is tightened separately): verify in `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` that `agents: mirror matches its template` passes after `#1118` lands on `dev`.

## Verification Commands

After `#1118` lands on `dev` and `feat/1119-fix-antigravity-skill` is synced onto `dev`:

```bash
pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
node dist/cli.js check
pnpm bkit:gate:static-unit-integration
```

## Hypotheses

### Hypothesis 1: `#1119`'s render/install changes or `bkit upgrade` caused the `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` mismatch

#### Reason

The failure surfaced during `#1119`'s `build-run-tests` step (`pnpm bkit:gate:static-unit-integration`), and `#1119` ran `pnpm tsx .bkit/core/engine/cli.ts upgrade` to regenerate Antigravity and Codex mirrors.

#### Act

Checked `git diff --name-only 11b0f69bd..HEAD` and ran a node comparison of `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` against `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` at `#1119`'s branch base (`11b0f69bd`), current `dev` (`e7dcea5b3`), and `HEAD` (`25dcddb47`).

#### Observe

```text
11b0f69bd header equal: false tmplHead len: 1869 mirHead len: 1839
e7dcea5b3 header equal: false tmplHead len: 1869 mirHead len: 1839
HEAD header equal: false tmplHead len: 1869 mirHead len: 1839
```

`git diff --name-only 11b0f69bd..HEAD` does not include `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, or `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`.

#### Result

REFUTED — The mismatch was already present on `dev` (`11b0f69bd` and `e7dcea5b3`) before `#1119` branched, and `#1119` never modified any guardrails hook file.

### Hypothesis 2: `#1114` (`25dc18285`) edited header comments above `// bkit:start` in the template, and `writeTier2` preserved the pre-`#1114` mirror header because out-of-block text is consumer-owned

#### Reason

`run-tests-1.md` lines 4390–4420 show the failure diff is restricted to two comment hunks above `// bkit:start`, and `docs/knowledge.jsonl` key `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it` documents that `writeTier2` never updates out-of-block text unless the file is missing or its `driverText` hash is in `RETIRED_DRIVER_HASHES`.

#### Act

Inspected `git show 25dc18285 -- .agents/plugins/bkit/hooks/bkit-guardrails.cjs .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, read `.bkit/core/engine/install/write.ts:735-794` and `.bkit/core/engine/install/modules/antigravity.ts:213-226`, ran `node dist/cli.js check`, compared pre-block/post-block sections and computed the mirror's `driverText` SHA-256, and reproduced the test failure via `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`.

#### Observe

```text
commit 25dc18285e66ee6990f510d9eec091aecaca821e
    fix(1114): use native subagents, App 2.0 hooks and SessionStart on Antigravity
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
-// `.agents/plugins/bkit/hooks.json`, matcher `view_file|run_command` — Antigravity's
-// canonical tool names for file reads and shell execution.
+// `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command` —
+// Antigravity's IDE/CLI and App 2.0 tool names for file reads and shell execution.
...
-// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher `view_file|run_command`. See
-// .bkit/providers.md § Permissions / auto-approve.
+// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher `view_file|read_file|run_command`.
+// See .bkit/providers.md § Permissions / auto-approve.
```

```text
[bkit-check] 0 write(s) would occur.
before equal: false
after equal: true
mirror driver sha256: bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524
```

```text
 FAIL  .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts > T6 — guardrails.cjs installed mirror is its rendered template > agents: mirror matches its template
AssertionError: .agents/plugins/bkit/hooks/bkit-guardrails.cjs is stale — run `pnpm bkit install`: expected '#!/usr/bin/env node\n// bkit-guardrai…' to be '#!/usr/bin/env node\n// bkit-guardrai…' // Object.is equality
...
 Test Files  1 failed (1)
      Tests  1 failed | 123 passed (124)
```

`RETIRED_DRIVER_HASHES[".agents/plugins/bkit/hooks/bkit-guardrails.cjs"]` in `.bkit/core/engine/install/write.ts:740-742` contains only `8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14` (not `bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524`).

#### Result

CONFIRMED — `25dc18285` updated outer header comments above `// bkit:start` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, which `writeTier2` intentionally skips on existing Tier-2 installs, leaving `bkit check` green (`0 write(s)`) while failing `guardrails-cursor.integration.test.ts:1064`'s whole-file equality check.
