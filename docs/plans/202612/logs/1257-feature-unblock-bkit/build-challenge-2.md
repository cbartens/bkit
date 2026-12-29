Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Codex sandbox docs, `bkit check` advisory, and `addWorktree` guidance falsely instruct operators to rely on `bkit-guardrails.cjs` to protect writable `.git/config`, allowing prompt-injected Git config directives (`core.fsmonitor`, `core.sshCommand`, `credential.helper`, `diff.external`) or direct `.git/config` writes to bypass guardrails and trigger unsandboxed host code execution
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:82` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/.bkit/providers.md:82`, `.bkit/core/engine/commands/workflow/worktrees.ts:421`, `.bkit/core/engine/checks/after/host-permissions.ts:277,283`, `.bkit/core/hooks/guardrails-deny.js:28-37,228-236`, `.bkit/core/hooks/guardrails-tiers.js:261-268,1154-1160`, `.bkit/core/hooks/gateguard-engine.js:384`, `docs/security.md:279-280` · **Prior:** C1-9
  - **DONE WHEN:** Under owner decision `Q1` in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` keep `.git/config` writable without editing `bkit-guardrails.cjs`, remove the claim to rely on `bkit-guardrails.cjs` / `bkit guardrails` for `.git/config`, and accurately state the guardrail caveat (`bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor` / `core.sshCommand` / `credential.helper` / `diff.external`, so use `[permissions.bkit]` only on trusted repositories), then mirrors are refreshed (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and `dist/` is rebuilt (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `CODEX_WORKTREE_GUIDANCE` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `alignmentFindings` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Documented per-session `codex --profile bkit` opt-in mitigation for workstation-wide `network.enabled = true` breaks Codex configuration loading or silently leaves `[permissions.bkit]` inactive, pushing operators back to global outbound network access across untrusted repositories
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:80` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/.bkit/providers.md:79-80`, `.bkit/core/engine/checks/after/host-permissions.ts:277,283`, `.bkit/core/engine/commands/workflow/worktrees.ts:420`, `docs/plans/202612/1257-feature-unblock-bkit-plan.md:83`, `docs/security.md:105-113` · **Prior:** C1-10
  - **DONE WHEN:** Under owner decision `Q2` in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` keep `network.enabled = true` and replace the broken instruction to omit `default_permissions` in `~/.codex/config.toml` with the working `codex-cli 0.166.0` opt-in setup: place `default_permissions = "bkit"` and `[permissions.bkit]` either in a trusted repository's `.codex/config.toml` or in `~/.codex/bkit.config.toml` (leaving `~/.codex/config.toml` without `[permissions.bkit]` or legacy `sandbox_mode`) and run `codex --profile bkit`, then refresh mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and rebuild `dist/` (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in` fails on `alignmentFindings` naming `codex --profile bkit` without instructing operators to place the profile in `~/.codex/bkit.config.toml`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in` fails on `CODEX_WORKTREE_GUIDANCE` naming `codex --profile bkit` without instructing operators to place the profile in `~/.codex/bkit.config.toml`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a replaced external linked-worktree path to spawn `git` inside an unrelated repository and return an unrelated repository or symlink path to block branch cleanup and detached-HEAD adoption
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1768` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/worktrees.ts:1761-1769,2128`, `.bkit/core/engine/commands/workflow/runtime.ts:247-279`, `docs/security.md:19-22` · **Prior:** C1-8
  - **DONE WHEN:** `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` resolves `root`'s `--git-common-dir` and passes it to `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` (permitting `root` itself as the main checkout while validating every other stanza with `isRegisteredLinkedWorktree` before returning it or spawning `git` in a detached stanza), so a stale external linked worktree replaced by an unrelated repository or symlink is ignored rather than entered or returned, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktreeHolding ignores a replaced unrelated repository or symlink at a stale linked-worktree path` fails on `worktreeHolding` calling `parseWorktreeHolding` without `rootCommon` and returning the unrelated repository or symlink path instead of `null`

<!-- bkit:task 3 end -->
