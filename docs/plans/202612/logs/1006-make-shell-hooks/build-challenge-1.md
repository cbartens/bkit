Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage (see `tmp/bkit-diff-1006-make-shell-hooks.md`).

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Wrapper option forms (`env -iS`, `env -S'...'`, `env --split-string`, `env --unset`, `env -`, `timeout --signal`, `sudo --user`) and `eval --` bypass `deny`, `ask`, and private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-cmd.js:278`
  - **DONE WHEN:** In `.bkit/core/hooks/guardrails-cmd.js`, `VALUE_OPTIONS` declares long value-taking options for `env` (`--unset`, `--chdir`, `--split-string`), `timeout` (`--kill-after`, `--signal`), `sudo` (`--user`, `--group`, `--host`, `--prompt`, `--chdir`, `--chroot`, `--close-from`, `--other-user`, `--role`, `--type`), `nice` (`--adjustment`), `stdbuf` (`--input`, `--output`, `--error`), and `xargs` (`--replace`, `--max-args`, `--max-procs`, `--max-lines`, `--max-chars`, `--delimiter`, `--eof`, `--arg-file`); `stripCommandPrefix` also skips bare `"-"` after `env` (POSIX synonym for `-i`); `judge` extracts `env -S` scripts from clustered short flags (`-iS arg`), attached short-option values (`-Sarg`), and long options (`--split-string arg`, `--split-string=arg`) instead of only exact `w === "-S"`, and strips a leading `"--"` option terminator before joining `eval` arguments; all five rendered `bkit-guardrails` hook mirrors are refreshed; and `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, `sudo --user root git push --force origin main`, `eval -- "git push --force origin main"`, and `eval -- "cat ~/.ssh/id_rsa"` enforce the same `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts` fails on `env -iS 'git push --force origin main'`, `env -S'rm -rf /'`, `env --split-string='git push --force origin main'`, `env --unset FOO git push --force origin main`, `env - git reset --hard`, `timeout --signal KILL 30 git push --force origin main`, and `eval -- "git push --force origin main"` returning `allow` on all five hosts, `sudo --user root git push --force origin main` downgrading from `deny` to `ask`, and `eval -- "cat ~/.ssh/id_rsa"` downgrading from `deny` to `allow` on Codex and retryable `ask` on OpenCode.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Parameter expansion (`${...}`) in `shell-lex.js` skips nested `$(...)` and backtick substitutions and closes on the first literal `}`, bypassing `deny`, `ask`, and private-key `deny` tiers across all five hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/shell-lex.js:149`
  - **DONE WHEN:** `expansion` in `.bkit/core/hooks/shell-lex.js` scans `${...}` with balanced brace, quote, and escape tracking instead of `text.indexOf("}", i + 2)`, invoking `subshell(...)` (respecting `maxDepth`) for any nested `$(...)` or backtick command substitution inside `${...}` and ignoring `}` inside quotes or nested `${...}`; all rendered `bkit-guardrails` and `bkit-readguard` mirrors are refreshed; and `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` enforce the expected `deny`, `ask`, and Codex/OpenCode private-key `deny` verdicts across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers` fails on `: ${X:=$(git push --force origin main)}`, `echo ${X:-$(rm -rf /)}`, `echo ${X:-$(git reset --hard)}`, `: ${X:=$(cat ~/.ssh/id_rsa)}`, and `echo ${X:-"}"}; git push --force origin main` returning `allow` across all five hosts.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `shellAskRule` omits option-value specs for `pnpm`, `npm`, and `bun`, allowing package-publish commands with leading directory or filter flags (`pnpm -C`, `pnpm --filter`, `npm --prefix`, `bun --cwd`) to bypass the `ask` tier across all five hosts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:190`
  - **DONE WHEN:** `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js` declares value-taking root options for `pnpm` (`-C`, `-F`, `--dir`, `--filter`, `--workspace-concurrency`), `npm` (`-C`, `--prefix`, `--workspace`, `--userconfig`), and `bun` (`--cwd`, `--config`), `shellAskRule` in `.bkit/core/hooks/guardrails-tiers.js` calls `operands(c.words.slice(1), VALUE_OPTIONS[c.program])`, all five rendered `bkit-guardrails` hook mirrors are refreshed, and `pnpm -C packages/pkg publish`, `pnpm --filter @scope/pkg publish`, `npm --prefix packages/pkg publish`, and `bun --cwd packages/pkg publish` return `ask` across all five hosts per `docs/security.md` § Trust boundaries and § Input validation and `.bkit/core/.bkit/providers.md` § Supported hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts` fails on `pnpm -C packages/pkg publish`, `pnpm --filter @scope/pkg publish`, `npm --prefix packages/pkg publish`, and `bun --cwd packages/pkg publish` returning `allow` on all five hosts because `operands(c.words.slice(1))` treats the option value as `ops[0]`.

<!-- bkit:task 3 end -->
