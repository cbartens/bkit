Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An attacker on the network path who can use a Node TLS flaw fixed since 24.22.2 gets a client without those fixes in Cursor's `install` step, because the new `PATH` prefix swaps Cursor's patched Node 22.24.0 for the image's pinned 24.22.2
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.cursor/environment.json:5` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `.cursor/environment.json:5` and its template now put `/usr/local/bin` first, and `.cursor/Dockerfile:30` unpacks Node 24.22.2 there. `https://nodejs.org/dist/index.json`, read on 2026-12-29, marks 24.22.3 (2026-11-10) and 24.24.0 (2026-12-07) as security releases, and also 22.24.0 (2026-12-07), the version recorded for Cursor's own Node. The Node 24 changelog lists tls fixes rated High in both later 24.x releases. `.bkit/shared/.claude/bkit-cloud.md:55` pins the same 24.22.2 for the Claude, Codex and Antigravity cloud machines. The move of `.nvmrc` to 24.24.0 covers the GitHub Actions jobs only. The outdated version is proven; no usable attack was shown. Rated LOW because Cursor's agent shells already ran the pinned Node before this build, and `--frozen-lockfile` checks each registry package against its recorded hash.
  - **DONE WHEN:** the owner has decided whether the cloud pins move to 24.24.0 or newer, or stay at 24.22.2 until the next Renovate update of the pinned tools. No agent can settle this, because `Q8 A` allows only a comment change in the three protected files that hold the pins, and `Q14 A` names only `.nvmrc`. If they move: `NODE_VERSION` and `NODE_SHA256` change together in `.bkit/shared/.claude/bkit-cloud.md`, `.bkit/templates/.cursor/Dockerfile` and `.cursor/Dockerfile`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/cloud-env.test.ts` `the pinned cloud Node is not older than the 24.24.0 security release` fails on `NODE_VERSION` naming 24.22.2

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On a root machine an agent that puts the newly recommended `setpriv` prefix in front of a git command gets a forbidden push past the shell guard, because the guard does not know that wrapper
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/knowledge.jsonl:186` · **Goal:** out · **Confidence:** likely · **Evidence:** unchanged since round 1. The row at `docs/knowledge.jsonl:186` still tells agents to prefix test commands with `setpriv` and says the guard does not look behind it. `CMD_WRAPPERS` in `.bkit/core/hooks/guardrails-cmd.js:5-21` still does not list `setpriv`, so `stripCommandPrefix` (`:346`) stops there, and `parseGit` (`.bkit/core/hooks/guardrails-deny.js:145`) returns null unless the first word is `git`. The gap is older than this build; the row makes the prefix a habit. Rated LOW because the row itself says never to prefix a git command. The deferral `1320-set-node-floor-challenge-low-docs-knowledge-jsonl-186-9538a93e` is `OPEN` and no plan task covers it. Read in source, not run. · **Prior:** C1-6
  - **DONE WHEN:** the guard reads the command behind `setpriv` as it does behind `nohup` and `env`, with the owner's approval of the protected hook edit, and the knowledge row no longer relies on a warning
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `hard tier › a force push behind setpriv is refused on every call` fails on the guard allowing the wrapped command

<!-- bkit:task 2 end -->
