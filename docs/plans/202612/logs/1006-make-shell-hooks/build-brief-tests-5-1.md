# Brief: group 5 — Planned tests the build took over (tests)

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
| generated OpenCode permission.bash denies git push -fu combined with --force-with-lease | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 7 |
| replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID | Unit | `.bkit/core/engine/install/write.test.ts` | 8 |
| renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 9 |
| path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 10 |
| double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 12 |
| detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 13 |
| generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads | Integration | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` | 15 |
| Take over all five installed hooks give one verdict for the same command table from TASK 3 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 16 |
| Take over path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers from TASK 10 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |
| Take over double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers from TASK 11 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 18 |

## Where it fits

- Group 1: Shared shell lexer, fail-closed templates, and five-host `classifyShell` — done
  - TASK 1: Extract `shell-lex.js` for ReadGuard and guardrails, delete `shellWords`, and add `/private/tmp` to `isQuietLiteral` — done
  - TASK 2: Fail closed when unrendered guardrails hook templates are executed or imported directly — done
  - TASK 3: Trim OpenCode guardrails parts and route Claude Code and OpenCode through `classifyShell` — done
- Group 2: Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync — done
  - TASK 4: Express shell `deny` and `ask` rules as declarative hook tables and generate Claude and OpenCode permission rows at install and upgrade — done
  - TASK 5: Retire stale bkit-shipped shell permission rows from old installs and update `docs/migrations.md` — done
  - TASK 6: Verify OpenCode `permission.bash` live, sync `.bkit/instructions.md` and `.bkit/core/.bkit/providers.md`, and regenerate mirrors — done
- Group 3: Challenge round 1 findings — done
  - TASK 7: `appendOpencodeDenyEntries` places `git push -f*` before `git push * --force-with-lease*` and only re-denies `git push -f *`, downgrading short-flag cluster force pushes (`git push -fu origin feat --force-with-lease`) from `deny` to `ask` in `.opencode/opencode.json` — done
  - TASK 8: Upgrading an existing v6.2.0 OpenCode install leaves the 2-argument `.opencode/plugin/bkit-guardrails.js` driver untouched, dropping `sessionID` on every call and allowing one session's held destructive or secret command to execute unheld in another session — done
  - TASK 9: `renderOpencodeJson` catches errors from `buildOpencodeShellPermissions` and returns the unguarded template containing only `* -> allow`, silently wiping all OpenCode shell `deny` and `ask` rules on hook-table load failure — done
  - TASK 10: Path-qualified wrappers (`/usr/bin/env`, `/usr/bin/timeout`, `/usr/bin/sudo`) bypass all shell `deny`, `ask`, and Codex private-key `deny` rules across all five hosts — done
  - TASK 11: Double-quoted `sh -c` / `bash -c` scripts containing any variable expansion (`$VAR`) bypass all shell `deny`, `ask`, and secret rules across all five hosts — done
- Group 4: Challenge round 1 findings — done
  - TASK 12: OpenCode guardrails plugin allows shell private-key content reads and exfiltration on immediate retry with zero human confirmation — done
  - TASK 13: `detectTier2JsonDrift` compares `.claude/settings.json` against raw `.bkit/shared/.claude/settings.json` instead of `renderClaudeSettingsJson`, silently missing all deleted or stale generated `Bash(...)` `deny` and `ask` rows in Phase 1 preflight — done
  - TASK 14: `SHELL_DENY_TABLE` `rootGlobs` collapses `~`, `$HOME`, and `${HOME}` and their `/*` forms into un-delimited `~*`, `$HOME*`, and `${HOME}*`, hard-denying unrelated commands (`rm -rf $HOME_CACHE`, `rm -rf ${HOME}_tmp`, `rm -rf ~backup`) on Claude and OpenCode while `classifyShell` allows them — done
  - TASK 15: Replacing `shellWords` with `lexShell` causes `shellReadTargets` to track unbalanced quotes (`cat 'a.txt`), closed/fd redirects (`cat a.txt >&-`), and backgrounded or trailing-pipe commands (`cat a.txt &`, `cat a.txt |`), emitting false repeat-read advisories — done
- Group 5: Planned tests the build took over — this group
  - TASK 16: Take over `all five installed hooks give one verdict for the same command table` from TASK 3 — open
  - TASK 17: Take over `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` from TASK 10 — open
  - TASK 18: Take over `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` from TASK 11 — open

## The work

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Take over `all five installed hooks give one verdict for the same command table` from TASK 3
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 3 at blob a7d175849cb395a0deda84871c04a25fb3048948

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Take over `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` from TASK 10
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 10 at blob 983e619158d26a90b81581aa6555d8f083acb449

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Take over `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` from TASK 11
  - **DEPENDS ON:** 15
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` fails until TASK 15's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 11 at blob 983e619158d26a90b81581aa6555d8f083acb449

<!-- bkit:task 18 end -->

### Earlier tasks this group depends on

- TASK 15 (group 4, done): Replacing `shellWords` with `lexShell` causes `shellReadTargets` to track unbalanced quotes (`cat 'a.txt`), closed/fd redirects (`cat a.txt >&-`), and backgrounded or trailing-pipe commands (`cat a.txt &`, `cat a.txt |`), emitting false repeat-read advisories

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Installed Claude Code hook returns `permissionDecision: "ask"` on wrapped ask-tier and secret-read commands (`env -u FOO git reset --hard`, `cat .env`) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Installed OpenCode plugin holds ask-tier and secret-read commands once (`env -u FOO git reset --hard`, `cat .env`), allows the identical retry, and still throws every time on deny-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Rendered OpenCode guardrails plugin excludes GateGuard file checklists, `KNOWN_WRITERS`, and network-allowlist code | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Five-host verdict parity holds across `deny`, `ask`, and `secret` command tables including wrapped ask-tier commands | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 10 |
| double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 12 |
| Take over all five installed hooks give one verdict for the same command table from TASK 3 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 16 |
| Take over path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers from TASK 10 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 17 |
| Take over double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers from TASK 11 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 18 |

### Planned tests that already exist

- TASK 16 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `all five installed hooks give one verdict for the same command table` — exists at `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:529`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 17 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 18 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` — taken over from TASK 11; rewrite that test case so it fails until this task's code exists
