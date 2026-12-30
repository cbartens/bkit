# Brief: group 1 — Evidence summaries in the diagnosis report

Plan: Evidence summaries in the diagnosis report Implementation Plan

## Why and what

### Context

The failure diagnosis agent is told to keep a running record of every hypothesis with a separate `Reason` entry, which a host can read as a request for private reasoning (#1272). A consumer reported two stops with `[reasoning_extraction]`. The trigger is not confirmed: this change removes the likely wording and does not claim to have reproduced the refusal.

### Narrative

The failure diagnosis agent delivers a concise, checkable diagnosis: observed symptoms, checks performed, redacted evidence, results, uncertainty and the recommended fix. Material negative results stay, so the next agent does not repeat failed attempts.

### Success Criteria

- The diagnosis prompt asks for each cause checked, the check, its evidence and its result. It names no ReAct block, no "Reason" entry and no running record.
- Refuted and inconclusive checks stay in the report, so the next round does not repeat them.
- The verdict lines, the `NORMAL` / `SOAK` routing, the hand-off to remediation and the resume checks work as before, and the gates still reject an incomplete report.
- The installed copies for all hosts match the source.
- A known lint failure and an inconclusive failure each give a complete report from the revised agent, started on its own, with host and version recorded.

### Out of Scope

- The four other agents named under Evidence.
- Turning off or weakening any host safeguard.
- A live run of the whole Build or Debug workflow around the agent.

The four agents are `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike` and `bkit-design-brainstorm-ideate-2`.

## Where it fits

- Group 1: Evidence summaries in the diagnosis report — this group
  - TASK 1: Replace the hypothesis record with a list of causes checked — done
  - TASK 2: Check the revised agent on two real failures — open

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Check the revised agent on two real failures
  - **READ:** `.bkit/core/workflows/bkit-build.md`: § Step 13, how it calls the agent and reads its report
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: § Step 6, how it calls the agent and reads its report
  - **DEPENDS ON:** 1
  - **DONE WHEN:** in a scratch project outside this repo, installed from this branch's packed tarball (`npm pack --ignore-scripts`) where `bkit install`, `bkit upgrade` and `bkit check` pass, a headless Claude Code session starts only the diagnosis agent, once per failure: a small lint failure with the instructions of Build § Step 13, and an inconclusive failure with the instructions of Debug § Step 6. Each report is complete, `bkit steps finish` accepts it, and a comment on #1272 records the host, its version, both results and what the check does not cover, with logs and errors redacted, kept apart from the static checks. The limits are those of the owner's answer (option A of https://github.com/cbartens/bkit/issues/1272#issuecomment-8202342566). **If** the host still stops the agent → that comment carries the redacted error and the issue stays open
  - **TEST FIRST:** n/a — `@live` tier only: a live check against the host

<!-- bkit:task 2 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Replace the hypothesis record with a list of causes checked — `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/engine/audits/repo/agent-wording.test.ts`, `.bkit/core/.bkit/prompts.md`, `.bkit/instructions.md`, `docs/testing.md`, `scripts/gate/bkit-text-ceiling.json`

## Deviations

Run constraints from the manager's brief:

- Allowed files: the files that the issue's two tasks name; the installed copies that `upgrade` renders from them; `.bkit/version`; `dist/`, docs and ledger rows that a rule requires; the run's own plan files.
- Word limit: if `pnpm bkit:text:ceiling check` asks for a raise, stop and report the exact old and new counts. Do not trim unrelated text to make room.
- Task 2 (live check): use a throwaway project in a scratch folder outside this repo, with no remote, so nothing can be pushed. Run each of the two failures once and keep both small. If a run through the whole Build or Debug workflow turns out to need a remote, a tracker or a pull request, stop and report instead of building around it.
- Ask rules on this host: bkit's guard refuses some commands or edits once, including an edit it calls "outside the repository", and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Use plain shell syntax that bash and zsh both read, no zsh-only expansions, and no `rm` with a variable in its path.
- Forbidden: `git push` in any form, `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`. Subagents do not commit.
- Never touch the worktrees or branches of other builds.
- Start no other agents. Never finish while a background command of yours is still running: wait for it with short bounded checks of its log.
- Give each shell call one purpose. Start each test run once. Other builds run on this machine, so a test command may wait for a slot; that is not a failure.
