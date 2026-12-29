Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1257-feature-unblock-bkit-plan.md

**Q1 — Task 10 C1-9 [.bkit/core/engine/commands/workflow/worktrees.ts:417]:** The recommended Codex permission profile allows writing inside `.git` while keeping `.git/hooks` read-only, which leaves `.git/config` writable. Because Git config keys like `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, and `diff.external` can run commands on the next unsandboxed Git call, a prompt-injected session could bypass the `.git/hooks` protection; on the other hand, making `.git/config` read-only conflicts with `git worktree add --track`, `git switch --track`, and `git push -u`. How should we handle `.git/config` in the recommended Codex `[permissions.bkit]` profile (`.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/.bkit/providers.md`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on (specify whether to add `".git/config" = "read"` and avoid `--track`/`-u` writes in Codex, or keep `.git/config` writable while removing the `.git/hooks` sandbox-protection claim and documenting the accepted risk)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide the security-versus-usability tradeoff for `.git/config` write access in the recommended Codex profile
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 14 C1-10 [.bkit/core/engine/checks/after/host-permissions.ts:283]:** The recommended Codex snippet sets `default_permissions = "bkit"` with unrestricted `network.enabled = true` in `~/.codex/config.toml`, which applies globally to every Codex repository on the machine and turns off Codex's default outbound network block even in untrusted non-bkit repositories. How should we handle outbound network access and profile scope in the recommended Codex snippet (`.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/.bkit/providers.md`)?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on (specify whether to narrow `[permissions.bkit]` to per-project / opt-in profile activation or domain-limited egress, or keep global `network.enabled = true` with an explicit warning and accepted-risk record)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can decide whether to recommend unrestricted global outbound network access in `~/.codex/config.toml` or narrow the profile scope
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-16):
> - Q1: B (keep .git/config writable, drop OS-sandbox overclaim, document guardrail caveat in providers.md)
> - Q2: B (keep network.enabled = true, add workstation-wide warning and per-project/profile opt-in note)
