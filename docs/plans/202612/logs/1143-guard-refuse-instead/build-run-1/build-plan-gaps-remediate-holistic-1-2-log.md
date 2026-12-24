Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap (TASK 20): OpenCode `guardrails` paragraph in `.bkit/core/.bkit/providers.md` (line 355) now lists all nine spliced parts (`guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`, plus `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js`, `guardrails-retry.js`) and the two new checks (`read` via `classifyRead`: private-key file denied every time, env file refused once; `webfetch` via `curlWgetHostAllowed`: off-allowlist host refused once). Verified against the `BKIT_PART` lines and `guardRead` / `guardFetch` in `.bkit/core/.opencode/plugin/bkit-guardrails.js` and the part table rows 336-343. Re-rendered with one `pnpm exec tsx .bkit/core/engine/cli.ts upgrade` run: updated 0, skipped 73, conflicts 0, re-rendered 1 (`.bkit/providers.md`); it also changed `.bkit/version` (hashes) and regenerated gitignored `.bkit/advisories.md` and the `bkit-cloud.md` files. `pnpm bkit:text:ceiling check`: ok (prompts 79615, workflows 56709). `parts.test.ts` 11 passed (the only test whose text mentions providers.md and checks part lines).
