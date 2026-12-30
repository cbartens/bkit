Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-expect.md`
DONE — Gap 1: hook test folder not compared (Tasks 3, 10 and 25) — tests first: the 5 new tests failed before the code and pass after it; `GUARD_FILE`, `CASE_TEST` and the `git ls-tree` list take the folder from `HOOK_CASE_DIR` (`.bkit/core/engine/commands/workflow/decisions.ts`); `node tmp/1376-verifyh4/casefile.mjs` gives exit 7 and `FAIL` in every case
DONE — Gap 1 note: a bare file name without the folder starts the comparison only where an older name rule takes it (`guardrails-*`, `gateguard-*`); `codex-hook-commands.integration.test.ts`, `readguard-parity.integration.test.ts` and `netguard-new-host.test.ts` named bare do not; no list of names was added
DONE — Gap 1 note: tracked files that newly match `GUARD_FILE` (6 of 15646, none lost), all in `.bkit/core/engine/audits/hooks/`: `antigravity-hook-commands.integration.test.ts`, `claude-hook-commands.integration.test.ts`, `codex-hook-commands.integration.test.ts`, `preflight-sh.integration.test.ts`, `readguard-parity.integration.test.ts`, `session-rules-advisory.integration.test.ts`
DONE — Gap 2: manager's Q2, texts name the network allowlist — `decisions record` refusal and exit-code help, and the two `sensitive-file` rows in `.bkit/core/.bkit/workflows.md`; `bkit:text:ceiling check` reads rules 6095, prompts 89731, workflows 59146
DONE — Local checks: 18 named test files (2183 passed, 3 skipped) and `cli-doc.test.ts` (7 passed), `pnpm typecheck`, file lint, prettier, `bkit:lint:prose` and `node dist/cli.js check` (0 writes) exit 0; `bkit tests changed` and `pnpm bkit:generate` not run, because the caller's order forbids an equivalent of the refused gate command and test runs over a folder
