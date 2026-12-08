# Brief: group 6 — Challenge round 2 findings (tests)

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
| wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 19 |
| parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 21 |
| ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 22 |
| env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 23 |
| package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 24 |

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
- Group 5: Planned tests the build took over — done
  - TASK 16: Take over `all five installed hooks give one verdict for the same command table` from TASK 3 — done
  - TASK 17: Take over `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers` from TASK 10 — done
  - TASK 18: Take over `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers` from TASK 11 — done
- Group 6: Challenge round 2 findings — this group
  - TASK 19: Wrapper option forms (`env -iS`, `env -S'...'`, `env --split-string`, `env --unset`, `env -`, `timeout --signal`, `sudo --user`) and `eval --` bypass `deny`, `ask`, and private-key `deny` tiers across all five hosts — open
  - TASK 20: Parameter expansion (`${...}`) in `shell-lex.js` skips nested `$(...)` and backtick substitutions and closes on the first literal `}`, bypassing `deny`, `ask`, and private-key `deny` tiers across all five hosts — open
  - TASK 21: Malformed character-class glob operands like `cat '[z-a]' ~/.ssh/id_rsa` throw `SyntaxError` in `mayNameKeyFile`, crashing `classifyShell` into fail-open and bypassing `ask`, `secret`, and Codex/OpenCode private-key `deny` tiers across all five hosts — open
  - TASK 22: ANSI-C (`$'...'`) and locale (`$"..."`) quoting in `shell-lex.js` leaves a literal `$` prefix on every quoted token, bypassing all shell `deny`, `ask`, and secret/private-key rules across all five hosts — open
  - TASK 23: Attached/clustered/long `env` split-string forms (`env -S'...'`, `env -iS '...'`, `env --split-string=...`) and long value-taking wrapper options (`env --unset FOO`, `sudo --user root`, `timeout --signal TERM 10`) bypass shell `deny`, `ask`, and Codex/OpenCode private-key `deny` tiers across all five hosts — open
- Group 7: Challenge round 2 findings — next
  - TASK 24: `shellAskRule` omits option-value specs for `pnpm`, `npm`, and `bun`, allowing package-publish commands with leading directory or filter flags (`pnpm -C`, `pnpm --filter`, `npm --prefix`, `bun --cwd`) to bypass the `ask` tier across all five hosts — open

## The work

<!-- bkit:task 19 start -->
- [ ] **TASK 19:** Wrapper option forms (`env -iS`, `env -S'...'`, `env --split-string`, `env --unset`, `env -`, `timeout --signal`, `sudo --user`) and `eval --` bypass `deny`, `ask`, and private-key `deny` tiers across all five hosts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:278` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/hooks/guardrails-cmd.js`, `VALUE_OPTIONS` declares long value-taking options for `env` (`--unset`, `--chdir`, `--split-string`), `timeout` (`--kill-after`, `--signal`), `sudo` (`--user`, `--group`, `--host`, `--prompt`, `--chdir`, `--chroot`, `--close-from`, `--other-user`, `--role`, `--type`), `nice` (`--adjustment`), `stdbuf` (`--input`, `--output`, `--error`), and `xargs` (`--replace`, `--max-args`, `--max-procs`, `--max-lines`, `--max-chars`, `--delimiter`, `--eof`, `--arg-file`); `stripCommandPrefix` also skips bare `"-"` after `env` (POSIX synonym for `-i`); `judge` extracts `env -S` scripts from clustered short flags (`-iS arg`), attached short-option values (`-Sarg`), and long options (`--split-string arg`, `--split-string=arg`) instead of only exact `w === "-S"`, and strips a leading `"--"` option terminator before joining `eval` arguments; all five rendered `bkit-guardrails` hook mirrors are refreshed; and `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, `sudo --user root git push --force origin main`, `eval -- "git push --force origin main"`, and `eval -- "cat ~/.ssh/id_rsa"` enforce the same `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` fails on `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, and `eval -- "git push --force origin main"` returning `allow` on all five hosts, `sudo --user root git push --force origin main` downgrading from `deny` to `ask`, and `eval -- "cat ~/.ssh/id_rsa"` downgrading from `deny` to `allow` on Codex and retryable `ask` on OpenCode.
<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->
- [ ] **TASK 20:** Parameter expansion (`${...}`) in `shell-lex.js` skips nested `$(...)` and backtick substitutions and closes on the first literal `}`, bypassing `deny`, `ask`, and private-key `deny` tiers across all five hosts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:149` · **Round:** 2
  - **DONE WHEN:** `expansion` in `.bkit/core/hooks/shell-lex.js` scans `${...}` with balanced brace, quote, and escape tracking instead of `text.indexOf("}", i + 2)`, invoking `subshell(...)` (respecting `maxDepth`) for any nested `$(...)` or backtick command substitution inside `${...}` and ignoring `}` inside quotes or nested `${...}`; all rendered `bkit-guardrails` and `bkit-readguard` mirrors are refreshed; and `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` enforce the expected `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers` fails on `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` returning `allow` across all five hosts.
<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->
- [ ] **TASK 21:** Malformed character-class glob operands like `cat '[z-a]' ~/.ssh/id_rsa` throw `SyntaxError` in `mayNameKeyFile`, crashing `classifyShell` into fail-open and bypassing `ask`, `secret`, and Codex/OpenCode private-key `deny` tiers across all five hosts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:337` · **Round:** 2
  - **DONE WHEN:** `mayNameKeyFile` in `.bkit/core/hooks/guardrails-tiers.js` guards `new RegExp(...)` against invalid glob character classes (returning `false` instead of throwing `SyntaxError`, and `globSource` sanitizes character-class contents at line 312), all rendered guardrails mirrors are refreshed, and `cat '[z-a]' ~/.ssh/id_rsa`, `cat '[z-a]' .env`, and `cat '[z-a]'; env -u FOO git reset --hard` never throw into host fail-open catches and return their expected `deny` (Codex/OpenCode private-key reads) or `ask` verdicts across all five hosts (per `docs/security.md` § Trust boundaries / § Input validation / § Secrets and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses` fails on `cat '[z-a]' ~/.ssh/id_rsa`, `cat '[z-a]' .env`, and `cat '[z-a]'; env -u FOO git reset --hard` throwing `SyntaxError` in `mayNameKeyFile` and returning allow across hosts (`deny` bypassed on Codex/OpenCode, `ask` bypassed on Claude/Cursor/Antigravity/OpenCode)
<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->
- [ ] **TASK 22:** ANSI-C (`$'...'`) and locale (`$"..."`) quoting in `shell-lex.js` leaves a literal `$` prefix on every quoted token, bypassing all shell `deny`, `ask`, and secret/private-key rules across all five hosts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:137` · **Round:** 2
  - **DONE WHEN:** `lexShell` (and `matchParen`) in `.bkit/core/hooks/shell-lex.js` handles `$'...'` ANSI-C quoting (omitting the leading `$`, decoding standard backslash escapes including `\'`, `\\`, `\n`, `\r`, `\t`, `\xHH`, `\0NNN`, and marking `unterminated` when unclosed) and `$"..."` locale quoting (omitting the leading `$` and parsing the double-quoted body), all rendered guardrails and ReadGuard mirrors are refreshed, and `bash -c $'git push --force origin main'`, `bash -c $'rm -rf /'`, `rm -rf $'/'`, `$'git' push --force origin main`, `cat $'.env'`, `cat $'id_rsa'`, and `bash -c $'cat ~/.ssh/id_rsa'` receive their expected `deny` or `ask` verdicts across all five hosts (per `docs/security.md` § Trust boundaries / § Input validation and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers` fails on `bash -c $'git push --force origin main'`, `bash -c $'rm -rf /'`, `rm -rf $'/'`, `$'git' push --force origin main`, `cat $'.env'`, and `cat $'id_rsa'` returning allow on all five hosts and `bash -c $'cat ~/.ssh/id_rsa'` downgrading from deny to secret on Codex and OpenCode
<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->
- [ ] **TASK 23:** Attached/clustered/long `env` split-string forms (`env -S'...'`, `env -iS '...'`, `env --split-string=...`) and long value-taking wrapper options (`env --unset FOO`, `sudo --user root`, `timeout --signal TERM 10`) bypass shell `deny`, `ask`, and Codex/OpenCode private-key `deny` tiers across all five hosts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:71` · **Round:** 2
  - **DONE WHEN:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js` lists long value-taking options for wrappers (`env`: `--unset`, `--chdir`, `--split-string`, `--block-signal`, `--default-signal`, `--ignore-signal`, `--argv0`; `sudo`: `--user`, `--group`, `--host`, `--prompt`, `--close-from`, `--chdir`, `--role`, `--type`, `--other-user`; `timeout`: `--kill-after`, `--signal`; `nice`: `--adjustment`; `stdbuf`: `--input`, `--output`, `--error`), `judge` (lines 346–353) extracts the split-string payload for attached `-S<script>`, clustered `-*S <script>` / `-*S<script>`, `--split-string=<script>`, and `--split-string <script>`, all rendered guardrails mirrors are refreshed, and `env -S'git push --force origin main'`, `env -iS 'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `sudo --user root git push --force origin main`, and `env --unset FOO cat ~/.ssh/id_rsa` enforce the same `deny` verdicts across all five hosts as their bare equivalents (per `docs/security.md` § Trust boundaries and `.bkit/core/.bkit/providers.md` § Guardrails)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers` fails on `env -S'git push --force origin main'`, `env -iS 'rm -rf /'`, `env --split-string='git push --force origin main'`, and `env --unset FOO git push --force origin main` returning allow on all five hosts, `sudo --user root git push --force origin main` downgrading from deny to ask, and `env --unset FOO cat ~/.ssh/id_rsa` downgrading from deny to secret on Codex and OpenCode
<!-- bkit:task 23 end -->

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
| wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 19 |
| parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 21 |
| ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 22 |
| env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 23 |
| package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 24 |
