Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit upgrade` opens the network and writable `.git` and home folders in a profile the consumer had set to read-only, because the merge compares strictness only on the exact same key
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:209` · **Goal:** in · **Confidence:** proven · **Evidence:** the compiled `mergeCodexConfigToml` was run in memory on three stricter files. (a) `[permissions.bkit]` with `extends = ":read-only"` keeps that line but gains `network.enabled = true`, `".git" = "write"` and both home write grants. (b) `[permissions.bkit.filesystem]` with `"~/.cache" = "deny"` and `"~/.local/share/direnv" = "read"` gains the more specific `"write"` keys below both folders. (c) `default_tools_approval_mode = "prompt"` on the `codex_app` server gains four per-tool `"approve"` entries. `codex-config.ts:209` looks only at the value of the same path, and `addEntry` runs for every missing one. The effect inside Codex was not run (no Codex binary here). The plan's Success Criteria say stricter consumer values survive, and `.bkit/core/.bkit/providers.md:84` promises the same
  - **DONE WHEN:** the merge adds no looser entry under a stricter consumer setting that already covers it: no network, `.git` or home write grant in a `[permissions.bkit]` that extends `":read-only"`; no write key below a consumer filesystem key set to `"read"`, `"deny"` or `"none"`; no per-tool approval under a `codex_app` server default stricter than `"approve"`. A second merge changes nothing, `bkit check` reports no drift for these files, and `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only` fails on `network.enabled = true` and the three `"write"` entries being added beside `extends = ":read-only"`
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only` fails on `"~/.cache/bkit" = "write"` being added beside `"~/.cache" = "deny"`
    - `.bkit/core/engine/install/codex-config.test.ts` `adds no per-tool approval under a stricter codex_app server default` fails on `create_thread.approval_mode = "approve"` being added under `default_tools_approval_mode = "prompt"`

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An Antigravity `/swarm` worker under Turbo can delete a repository, publish a package or skip git hooks with nothing to stop it, while `bkit check` reports the `Deny` list as complete
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:273` · **Goal:** in · **Confidence:** proven · **Evidence:** `ANTIGRAVITY_DENY_GRANTS` holds eight prefixes. The hard-deny rows bkit ships to Codex in `.codex/rules/bkit.rules` also refuse `--no-verify` and `git commit -n`, `doas`, `npm` / `pnpm` / `bun publish`, `gh repo delete`, `pnpm bkit manage end` and `rm -rf` on the home folder. The compiled `detectUserHostSettings`, run on a temp fixture with the Turbo preset and only the eight grants, returned `[]`. `.bkit/core/.bkit/providers.md:734` recommends Turbo with the terminal sandbox off for managed workers and calls these grants the only hard stop for a `/swarm` worker, and `providers.md:1177` confirms that no bkit hook runs there. An honest mistake by a worker is enough
  - **DONE WHEN:** the advisory lists every hard-deny row of `SHELL_DENY_TABLE` that a literal command prefix can state without refusing safe commands, and § Permissions / auto-approve and § Smooth managed runs of `providers.md` name the rows that a prefix cannot state as not stopped for a `/swarm` worker. The owner approved exactly eight grants on 2026-12-20, so the longer list has the owner's recorded approval as a sensitive-file change. The planned test `lists missing Antigravity Deny grants only when the project installs Antigravity` carries the longer list through a takeover task, and `dist/` and the mirrors are rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `flags an Antigravity Deny list that lacks the other hard-deny commands` fails on a file with only today's eight grants yielding no finding that names `gh repo delete`, `npm publish`, `doas` and `git commit --no-verify`

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A Codex agent misled by untrusted text can approve its own edited `.envrc`, which the person's direnv-enabled shell then runs outside the sandbox, and no doc warns of it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/codex-config.ts:54` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** the shipped profile makes the workspace and `~/.local/share/direnv/allow` writable, so one sandboxed session can both change `.envrc` and record the approval for it. bkit treats that approval as a human's: `allowDirenv` (`.bkit/core/engine/commands/workflow/worktrees.ts:1714`) refuses a `.envrc` that differs from the main checkout's and leaves it "for a human to read". `.bkit/core/.bkit/providers.md:88-91` states the same kind of leftover risk for `.git/config`, but nothing for this grant, and `docs/security.md` § Trust boundaries and § Authorization do not mention the Codex profile or its two home write grants, although that file asks for an update when a permission changes. Read from the code and docs, not run: neither direnv nor Codex is installed here
  - **DONE WHEN:** the grant stays as the owner approved it (plan § Sensitive-file changes, 2026-12-20, `[permissions.bkit.filesystem]`). `providers.md` § Codex sandbox profile for worktrees says that a sandboxed agent can approve a changed `.envrc`, that direnv then runs it outside the sandbox, and that setting `"~/.local/share/direnv/allow" = "read"` turns the grant off and is kept by bkit. `docs/security.md` records the profile, its network access and its two home write grants, and the mirrors are refreshed
  - **TEST FIRST:**
    - `.bkit/core/engine/install/codex-config.test.ts` `providers.md states the risk of the direnv approval grant beside the profile` fails on the text of § Codex sandbox profile for worktrees, outside its code block, naming neither `.envrc` nor the direnv folder

<!-- bkit:task 3 end -->
