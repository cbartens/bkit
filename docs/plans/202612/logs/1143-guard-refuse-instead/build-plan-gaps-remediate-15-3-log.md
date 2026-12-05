Verdict: PASS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: `cd` regression — `cdEntersControl` now counts a `cd` as entering the control folders only when its target names `bkit-outbox`, or is exactly the `git ... --git-common-dir` substitution (judged from the substitution's last command, so `dirname` of it is not), or a variable whose last assignment (`D=`, `export D=`, `declare`...) was exactly that substitution; `cd -P`/`--` options are skipped (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — Gap 2: glob under the common dir — an operand that is the common dir (substitution or variable) plus a first segment glob that can match `bkit-outbox` (`*`, `b*`, `?kit-outbox`, `[b]*`, `/"*`) is a control write, and the bare common dir is one for removals; `*.lock`, `hooks/*`, `gc.log`, `dirname` of the common dir stay allowed (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — Gap 3: `xargs` placeholder — the replace string (`-I{}`, `-I %`, `-J`, `--replace`, `-i`) inside an operand is judged as an unresolved word (so `{}/bkit-outbox/...` is a control name), and a placeholder operand fed by a pipe stage that prints the common dir is judged like the common-dir reference (`{}`, `{}/*`, `{}/b*` deny; `{}/gc.log` allowed) (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — Tests: three new `it` blocks in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` (denied shapes and allowed look-alikes, including the four gap-1 look-alikes, `cd "$(…--git-common-dir)" && ls` and `cd "$(git rev-parse --show-toplevel)" && rm x.txt`); no existing assertion changed
DONE — Local tests: `guardrails-tiers.integration.test.ts` 49/49, `guardrails-tiers.test.ts` 39/39, `local-asks.test.ts` 9/9, `guardrails-parity.integration.test.ts` 104/104, `gateguard-parity.integration.test.ts` 377/377, `readguard-parity.integration.test.ts` 139/139; `pnpm bkit:lint:file` clean on both changed files; `pnpm bkit:text:ceiling check` ok

## Notes

- Not closable (owner may accept): a common dir reached through a name the guard cannot see (`D="$(git rev-parse --git-common-dir | cat)"`, a variable set by `read` or `eval`, a function that prints it, or `cd "$GIT_COMMON_DIR"` from the environment) is not recognised as the common dir; only its literal `bkit-outbox` spelling is denied. A `cd` into the common dir through a relative `..` chain also resolves only when the literal path is known.
- Behaviour kept: after `cd` into the common dir, any relative write operand is denied (so `cd "$(git rev-parse --git-common-dir)" && rm -f gc.log` stays a deny, as the verify report's fix text asks).
- Mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/plugins/`, `dist/`) are stale until the caller regenerates them; not edited, `pnpm bkit:generate` not run.
