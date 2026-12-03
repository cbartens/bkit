# Brief: group 1 — Shared shell lexer, fail-closed templates, and five-host `classifyShell` (tests)

Plan: Make Shell Hooks Own the Deny, Ask and Secret Rules Implementation Plan

## Why and what

### Context & Goals

Consolidate bkit's shell guardrails so all five hosts (`claude`, `codex`, `cursor`, `antigravity`, `opencode`) evaluate `deny`, `ask`, and `secret` shell rules through `classifyShell`, while `bkit install` and `bkit upgrade` generate Claude Code and OpenCode shell permission lists directly from the hook's own rule tables (retiring stale shipped rows via `#985`). Eliminate the duplicate tokenizer in `readguard-engine.js` in favour of `lexShell`, trim unused GateGuard and edit/network code from OpenCode's `bkit-guardrails.js` plugin, make unrendered hook templates fail closed on direct execution, add `/private/tmp` to `isQuietLiteral`, and verify deprecated `permission.bash` behaviour live on the installed OpenCode CLI.

**Related Issues:**

- `#1006` — Make shell hooks own the deny, ask and secret rules (open) — https://github.com/cbartens/bkit/issues/1006
- `#985` — Install: settings merge cannot take back a permission bkit shipped (closed) — https://github.com/cbartens/bkit/issues/985
- `#999` — Shell guard: one private-key rule and one parse per command (closed) — https://github.com/cbartens/bkit/issues/999
- `#964` — Review since v6.1.1: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| ReadGuard engine uses shared `lexShell` and defines no separate `shellWords` tokenizer | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| ReadGuard tracks a plain shell read whose file operand contains a backslash-escaped space | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| Shell redirects under `/private/tmp/` outside the workspace root stay silent in `isQuietLiteral` | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| Direct execution of an unrendered CJS guardrails hook template exits non-zero and emits no allow JSON | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Direct import of an unrendered OpenCode guardrails plugin template rejects instead of allowing commands | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Installed Claude Code hook returns `permissionDecision: "ask"` on wrapped ask-tier and secret-read commands (`env -u FOO git reset --hard`, `cat .env`) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Installed OpenCode plugin holds ask-tier and secret-read commands once (`env -u FOO git reset --hard`, `cat .env`), allows the identical retry, and still throws every time on deny-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Rendered OpenCode guardrails plugin excludes GateGuard file checklists, `KNOWN_WRITERS`, and network-allowlist code | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Five-host verdict parity holds across `deny`, `ask`, and `secret` command tables including wrapped ask-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Upgrading an untouched v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver replaces it with the ask-capable driver, while an edited driver without `"ask"` handling is kept with a warning | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| Hook-table permission generator produces complete Claude `Bash(...)` `deny`/`ask` lists and OpenCode `permission.bash` rules with zero hand-written shell rows in `.bkit/shared/` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Drift guard fails whenever a generated Claude or OpenCode permission pattern disagrees with `classifyShell` on representative commands | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 4 |
| Fresh install renders generated `permissions.deny`/`ask` in `.claude/settings.json` and `permission.bash` in `.opencode/opencode.json` satisfying all `SHELL_GATES` rows | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Rendered `.opencode/opencode.json` preserves `"git push --force-with-lease*": "ask"` ordering ahead of anywhere-force deny globs | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 4 |
| Retiring stale bkit-shipped shell permission entries prunes exact matches in `.claude/settings.json` and preserves consumer-added rules | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |
| Reconciling an old `.opencode/opencode.json` prunes retired bkit-shipped `permission.bash` keys while keeping consumer keys | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 5 |
| `bkit upgrade` removes retired shell permission entries and upgrades stale v6.2.0 Claude guardrails drivers end to end | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 5 |
| `checkPermissions` and `checkHooks` validate `.bkit/instructions.md` against hook-generated permissions and split hook parts | Unit | `.bkit/core/engine/tools/instructions-sources.test.ts` | 6 |

## Where it fits

- Group 1: Shared shell lexer, fail-closed templates, and five-host `classifyShell` — this group
  - TASK 1: Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral` — open
  - TASK 2: Fail closed when unrendered guardrails hook templates are executed or imported directly — open
  - TASK 3: Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell` — open
- Group 2: Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync — next
  - TASK 4: Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade — open
  - TASK 5: Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md` — open
  - TASK 6: Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral`
  - **CREATE:** `.bkit/core/hooks/shell-lex.js`: shared quote-aware `matchParen` and `lexShell` part (defaulting `st` and `depth` when omitted so ReadGuard calls `lexShell(cmd)` without evidence state)
  - **UPDATE:** `isQuietLiteral` in `.bkit/core/hooks/guardrails-shell.js`: remove inline `matchParen` and `lexShell` (now spliced from `shell-lex.js`) and add `private\/tmp` to the quiet path regex
  - **UPDATE:** `shellReadTargets` in `.bkit/core/hooks/readguard-engine.js`: remove `SHELL_COMPLEX_CHARS` and `shellWords` and extract plain single-command read words from `lexShell` (ignoring pipes, multi-command lists, subshells, redirects, heredocs, stdin redirects, here-strings, process substitutions, and dynamic words)
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-readguard.js`: splice `shell-lex.js` above `readguard-engine.js`
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: splice `shell-lex.js` above `guardrails-shell.js`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`: assert `readguard-engine.js` has no `shellWords` function and tracks plain shell reads with backslash-escaped spaces across all five hosts
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`: assert redirects under `/private/tmp/` outside the workspace root stay silent
  - **READ:** `.bkit/core/engine/render/parts.test.ts`: verify every hook part is referenced by at least two templates and parses cleanly
  - **READ:** `docs/testing.md`: unit vs integration test placement rules
  - **DONE WHEN:** `.bkit/core/hooks/shell-lex.js` is spliced into all ten guardrails and ReadGuard hooks, `readguard-engine.js` defines no `shellWords` tokenizer, `isQuietLiteral` covers `/private/tmp/`, and `readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, and `parts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `readguard-engine uses lexShell and defines no separate shellWords tokenizer` fails on `readguard-engine.js` still defining `shellWords`
    - `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `tracks a plain shell read whose path escapes spaces with backslashes` fails on `shellWords` returning null on backslash escapes
    - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `redirects under /private/tmp outside the workspace root are silent` fails on `/private/tmp/` targets emitting a shell-edit advisory

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Fail closed when unrendered guardrails hook templates are executed or imported directly
  - **UPDATE:** `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: guard inside the managed block (above the driver `try`/`catch`) so running the unrendered template without spliced parts throws an unrendered-template error and exits non-zero with empty stdout
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: add the same managed-block unrendered-template guard above the driver `try`/`catch`
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-guardrails.js`: add the same managed-block unrendered-template guard so importing the unrendered plugin rejects at load time
  - **UPDATE:** `.bkit/core/engine/render/parts.test.ts`: test that running each unrendered CJS guardrails template on a dangerous payload exits non-zero without emitting an allow verdict and importing the unrendered OpenCode guardrails template rejects
  - **READ:** `.bkit/core/engine/render/parts.ts`: confirm `readTemplate` splices hoisted part functions so the guard is inert in rendered hooks
  - **READ:** `docs/security.md`: fail-open vs fail-closed hook boundary rules
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Running any unrendered `.bkit/core/.../bkit-guardrails.cjs` template directly exits non-zero with no stdout JSON, importing unrendered `.bkit/core/.opencode/plugin/bkit-guardrails.js` rejects, rendered hooks continue to pass `node --check` and fail open on malformed stdin, and `parts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/render/parts.test.ts` `unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly` fails on the driver catch swallowing the missing-part ReferenceError and exiting 0
    - `.bkit/core/engine/render/parts.test.ts` `unrendered OpenCode guardrails template rejects when imported directly` fails on the unrendered ES module loading and letting `execute.before` swallow the missing-part ReferenceError

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell`
  - **CREATE:** `.bkit/core/hooks/guardrails-cmd.js`: command wrappers, `VALUE_OPTIONS`, `shellCommandText`, `shellScriptSource`, `literalOutput`, `cutUtf8`, `heredocSubstitutions`, `shellCommands`, `stripCommandPrefix`, `operands`, `hookContext`, `newEvidence`, `evidenceLimit`, `evidenceExpired`, `EVIDENCE_LIMITS`, and `cpuMs`
  - **CREATE:** `.bkit/core/hooks/guardrails-advice.js`: `ADVICE_BUDGETS`, `adviceSize`, `ADVICE_HOST_LABELS`, `ADVICE_COMMAND_CHARS`, `adviceCommand`, and `composeAdvice` (delegating `fetch`/`edit` block selection only when `shellEditAdvisory` and `selectAdvice` are spliced in)
  - **UPDATE:** `.bkit/core/hooks/guardrails-shell.js`: retain only `usesFetch`, `KNOWN_WRITERS`, `shellEditTargets`, `hasEditEvidence`, `shellEditAdvisory`, `isQuietLiteral`, and `.bkit/allowlist.json` URL-host helpers for the four CJS hosts
  - **UPDATE:** `.bkit/core/hooks/gateguard-engine.js`: remove duplicated `ADVICE_BUDGETS`, `adviceSize`, and `composeAdvice` now owned by `guardrails-advice.js` (or splice `guardrails-advice.js` wherever needed)
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: guard `usesFetch` and `shellEditTargets` behind `typeof usesFetch === "function"` so OpenCode evaluates `deny`, `ask`, and `secret` without splicing `guardrails-shell.js` or `gateguard-engine.js`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.claude/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js`, `guardrails-cmd.js`, and `guardrails-tiers.js`, call `classifyShell(c, "claude", ctx)` returning `verdict: "deny"` for `deny` and `verdict: "ask"` for `ask` and `secret` (keeping `fetch` and `edit` as `additionalContext`), and update the driver below `// bkit:end` to emit `permissionDecision: result.verdict` for both `"deny"` and `"ask"`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.opencode/plugin/bkit-guardrails.js`: splice only `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, and `guardrails-tiers.js` (dropping `gateguard-engine.js` and `guardrails-shell.js`), call `classifyShell(c, "opencode", ctx)`, throw every time on `deny`, and hold once per `(sessionID, workdir, command)` with the retry line on `ask` and `secret` so wrapped ask/secret commands stop on first call and allow an intentional retry
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: splice `guardrails-advice.js` and `guardrails-cmd.js`
  - **UPDATE:** `RETIRED_DRIVER_HASHES` in `.bkit/core/engine/install/write.ts`: add the v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver sha256 (which ignored `verdict === "ask"`) and update `EDITED_DRIVER_FIXES` to warn when an edited Claude driver lacks `"ask"` handling
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: assert ask-tier and secret-tier parity across all five hosts including wrapped commands (`env -u FOO git reset --hard`, `cat .env`), OpenCode hold-once retry semantics, and absence of `KNOWN_WRITERS` / `GATE_CONFIG_PATTERNS` in rendered OpenCode `bkit-guardrails`
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: test retiring the v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver and warning on an edited driver missing `"ask"` handling
  - **READ:** `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`: confirm GateGuard hooks still have every symbol they use
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** Claude Code and OpenCode hooks both evaluate `deny`, `ask`, and `secret` via `classifyShell`, wrapped ask commands such as `env -u FOO git reset --hard` return `"ask"` on all five hosts in `guardrails-parity.integration.test.ts`, the rendered OpenCode `bkit-guardrails.js` excludes `gateguard-engine.js` and `guardrails-shell.js`, and `guardrails-parity.integration.test.ts` and `write.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed Claude hook returns ask permissionDecision for env-wrapped git reset --hard and cat .env` fails on the Claude hook returning no `permissionDecision` for `ask` and `secret` tiers
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed OpenCode plugin holds env-wrapped git reset --hard and cat .env once and allows the identical retry` fails on the OpenCode plugin allowing `ask` and `secret` commands without holding once
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS` fails on the rendered OpenCode plugin still containing `GATE_CONFIG_PATTERNS` and `KNOWN_WRITERS`
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` fails on Claude and OpenCode returning `allow` instead of `ask` on prompted rows
    - `.bkit/core/engine/install/write.test.ts` `replaces an unedited v6.2.0 Claude guardrails driver and warns when an edited driver drops ask verdicts` fails on the v6.2.0 Claude driver hash not being retired in `RETIRED_DRIVER_HASHES`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| ReadGuard engine uses shared `lexShell` and defines no separate `shellWords` tokenizer | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| ReadGuard tracks a plain shell read whose file operand contains a backslash-escaped space | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 1 |
| Shell redirects under `/private/tmp/` outside the workspace root stay silent in `isQuietLiteral` | Integration | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | 1 |
| Direct execution of an unrendered CJS guardrails hook template exits non-zero and emits no allow JSON | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Direct import of an unrendered OpenCode guardrails plugin template rejects instead of allowing commands | Unit | `.bkit/core/engine/render/parts.test.ts` | 2 |
| Installed Claude Code hook returns `permissionDecision: "ask"` on wrapped ask-tier and secret-read commands (`env -u FOO git reset --hard`, `cat .env`) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Installed OpenCode plugin holds ask-tier and secret-read commands once (`env -u FOO git reset --hard`, `cat .env`), allows the identical retry, and still throws every time on deny-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Rendered OpenCode guardrails plugin excludes GateGuard file checklists, `KNOWN_WRITERS`, and network-allowlist code | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Five-host verdict parity holds across `deny`, `ask`, and `secret` command tables including wrapped ask-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Upgrading an untouched v6.2.0 `.claude/hooks/bkit-guardrails.cjs` driver replaces it with the ask-capable driver, while an edited driver without `"ask"` handling is kept with a warning | Unit | `.bkit/core/engine/install/write.test.ts` | 3 |
| Retiring stale bkit-shipped shell permission entries prunes exact matches in `.claude/settings.json` and preserves consumer-added rules | Unit | `.bkit/core/engine/install/write.test.ts` | 5 |

### Planned tests that already exist

- TASK 3 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:362`; update that test in place: add expectations, never remove or loosen one
