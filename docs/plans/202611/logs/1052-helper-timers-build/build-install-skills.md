# Build Skills Installed

## Technologies Identified

- TypeScript
- Node.js
- Vitest
- Bash
- Git (worktrees, tree snapshots and private outbox)
- JUnit XML
- JSON Lines (JSONL)

## Already Installed

- `bash-scripting`
- `bats-testing-patterns`
- `bkit-auto`
- `bkit-build`
- `bkit-debug`
- `bkit-design`
- `bkit-plan`
- `bkit-ship`
- `brainstorming`
- `dispatching-parallel-agents`
- `executing-plans`
- `find-skills`
- `finishing-a-development-branch`
- `mcp-builder`
- `node`
- `perl-patterns`
- `property-based-testing`
- `receiving-code-review`
- `requesting-code-review`
- `setup`
- `setup-serena-mcp`
- `subagent-driven-development`
- `systematic-debugging`
- `test-driven-development`
- `typescript-advanced-types`
- `using-git-worktrees`
- `using-superpowers`
- `verification-before-completion`
- `vitest`
- `writing-plans`
- `writing-skills`

## Newly Installed

None

## Not Found

- JUnit XML (`npx skills find junit`, `npx skills find "junit xml"`):
  - `testland/qa@junit-xml-analysis` — skipped because it has 7 installs (< 1000) and is not from an official publisher.
  - `github/awesome-copilot@java-junit` — skipped because it covers Java JUnit 5 test authoring rather than JUnit XML report parsing.
  - `lambdatest/agent-skills@junit-5-skill` (300 installs), `full-stack-skills/java-skills@junit-mockito-patterns` (128 installs), `skydoves/android-testing-skills@configuring-junit4-on-android` (103 installs), `skydoves/android-testing-skills@running-instrumented-tests-with-androidjunit4` (98 installs), `partme-ai/full-stack-skills@junit` (89 installs), `full-stack-skills/testing-skills@junit` (79 installs), `vekzz-dev/opencode-skills@java-junit` (58 installs), `claude-dev-suite/claude-dev-suite@junit` (52 installs), `thebushidocollective/han@junit-fundamentals` (38 installs) — skipped because they target Java or Android JUnit test authoring rather than JUnit XML report parsing and each has fewer than 1000 installs.
- JSON Lines (`npx skills find jsonl`):
  - `hainrixz/claude-seo-ai@seo-schema-jsonld` (256 installs), `yonderlab/kota.agent.skills@jsonlogic-validator` (21 installs), `skills.volces.com@jsonlint` (12 installs), `jsonlee12138/agent-team@*` (53-122 installs) — skipped because none covers JSON Lines, none comes from an official publisher, and each has fewer than 1000 installs (`jsonlee12138/*` is also an unverified personal repository).
- Git snapshot and common-directory plumbing (`npx skills find git`; worktree operations are already covered by `using-git-worktrees`):
  - `github/awesome-copilot@git-commit` (49.5K installs) and `github/awesome-copilot@git-flow-branch-creator` (10K installs) — skipped because they cover commit message formatting and git-flow branch naming rather than Git snapshot trees or `git-common-dir` plumbing.
  - `mattpocock/skills@git-guardrails-claude-code` (597.1K installs), `addyosmani/agent-skills@git-workflow-and-versioning` (81K installs), `wshobson/agents@git-advanced-workflows` (20.5K installs), `wshobson/agents@gitops-workflow` (12.6K installs), `affaan-m/ecc@git-workflow` (12.2K installs) — skipped because they come from personal repositories rather than an official Git publisher and cover CLI guardrails, GitOps or interactive branching workflows rather than programmatic Git plumbing.
