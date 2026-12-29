Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An attacker who can use a Node flaw fixed since 24.22.0 reaches the CI and cloud agent jobs, because `.nvmrc` moves them from the newest cached 24.x to exactly 24.22.0, which misses three security releases
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.nvmrc:1` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `.nvmrc:1` changes from `24` to `24.22.0`. `.github/workflows/bkit-ci.yml:359,604,712,779` and `.github/workflows/bkit-cloud.yml:221,868,969` install exactly that version, and the `opencode` and `codex` jobs that use it hold provider keys and `contents: write` (`bkit-cloud.yml:846,891-895,930,990`). `https://nodejs.org/dist/index.json`, read on 2026-12-29, marks 24.22.1, 24.22.3 and 24.24.0 as security releases. The Node 24 changelog lists CVEs rated High in 24.22.3 (http2, tls, http) and in 24.24.0 (http2, tls, crypto). `build-plan-verify-holistic-1-1.md` records that the runner image caches 24.22.3, so this is a step down. `.bkit/core/engine/audits/repo/package-json.test.ts:171` requires `.nvmrc` to equal `24.22.0`, so a pull request that raises it, as Renovate did in `cdf0119e9`, turns the unit tests red. The outdated version is proven; no reachable exploit in these jobs was shown.
  - **DONE WHEN:** the owner has decided whether `.nvmrc` moves to a patched release or stays at 24.22.0 with the risk accepted. No agent can settle this, because the value 24.22.0 is a success criterion of the plan and an owner-approved sensitive-file edit (`Q8 A`, `build-decision-1-1.md`), and neither names the later security releases. If it moves: `.nvmrc` pins 24.24.0 or newer, `engines.node` stays `>=24.22.0`, and the planned floor test accepts any `.nvmrc` at or above the floor
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `the pinned development Node is not older than the 24.24.0 security release` fails on `.nvmrc` naming 24.22.0

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On a root machine an agent that puts the newly recommended `setpriv` prefix in front of a git command gets a forbidden push past the shell guard, because the guard does not know that wrapper
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/knowledge.jsonl:186` · **Goal:** out · **Confidence:** likely · **Evidence:** the row this build adds at `docs/knowledge.jsonl:186` tells agents to prefix test commands with `setpriv` and says the guard does not look behind it. `CMD_WRAPPERS` in `.bkit/core/hooks/guardrails-cmd.js:5-21` does not list `setpriv`, so `stripCommandPrefix` (`:346`) stops there, and `parseGit` (`.bkit/core/hooks/guardrails-deny.js:145`) returns null unless the first word is `git`. The installed `.claude/hooks/bkit-guardrails.cjs` has the same list. The gap is older than this build; the row is what makes the prefix a habit. Rated LOW because the row itself says never to prefix a git command. Read in source, not run.
  - **DONE WHEN:** the guard reads the command behind `setpriv` as it does behind `nohup` and `env`, with the owner's approval of the protected hook edit, and the knowledge row no longer relies on a warning
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a force push behind setpriv is refused on every call` fails on the guard allowing the wrapped command

<!-- bkit:task 2 end -->
