# partial diff coverage: 793f8efae181aa63c1f32a99f527dd9e028664a9...HEAD has 30323 diff lines across 352 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit-serena/mcp_config.json, .agents/plugins/bkit-serena/plugin.json, .agents/plugins/bkit/agents/bkit-audit-generate.md, .agents/plugins/bkit/agents/bkit-build-plan-convert.md, .agents/plugins/bkit/agents/bkit-build-plan-tasks.md, .agents/plugins/bkit/agents/bkit-build-plan-tests.md, .agents/plugins/bkit/agents/bkit-build-plan-verify.md, .agents/plugins/bkit/agents/bkit-plan-generate.md, .agents/plugins/bkit/agents/bkit-plan-review-1.md, .agents/plugins/bkit/agents/bkit-plan-review-2.md, .agents/plugins/bkit/agents/bkit-plan-scope-check.md, .agents/plugins/bkit/agents/bkit-plan-update.md, .agents/plugins/bkit/hooks/bkit-gateguard.cjs, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/rules.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/hook-development/examples/load-context.sh, .agents/skills/hook-development/examples/validate-bash.sh, .agents/skills/hook-development/examples/validate-write.sh, .agents/skills/hook-development/scripts/hook-linter.sh, .agents/skills/hook-development/scripts/README.md, .agents/skills/hook-development/scripts/test-hook.sh, .agents/skills/hook-development/scripts/validate-hook-schema.sh, .agents/skills/hook-development/SKILL.md, .bkit/authoring.md, .bkit/cli.md, .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs, .bkit/core/.agents/rules.md, .bkit/core/.bkit/authoring.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/install.md, .bkit/core/.bkit/jsonl.md, .bkit/core/.bkit/pipeline.md, .bkit/core/.bkit/prompts.md, .bkit/core/.bkit/providers.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/.bkit/trackers.md, .bkit/core/.bkit/workflows.md, .bkit/core/.codex/hooks/bkit-guardrails.cjs, .bkit/core/.cursor/hooks/bkit-guardrails.cjs, .bkit/core/.opencode/plugin/bkit-gateguard.js, .bkit/core/.opencode/plugin/bkit-guardrails.js, .bkit/core/.opencode/plugin/bkit-rules.js, .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts, .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts, .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts, .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts, .bkit/core/engine/audits/repo/dogfood-templates.test.ts, .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts, .bkit/core/engine/audits/templates/mcp-toolsets.test.ts, .bkit/core/engine/audits/templates/settings-ask-rules.test.ts, .bkit/core/engine/audits/templates/templates-content.test.ts, .bkit/core/engine/audits/workflows/ask-point-authority.test.ts, .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts, .bkit/core/engine/audits/workflows/local-gate-audit.test.ts, .bkit/core/engine/audits/workflows/sensitive-files.test.ts, .bkit/core/engine/audits/workflows/workflow-shape.test.ts, .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts, .bkit/core/engine/checks/after/host-permissions.test.ts, .bkit/core/engine/checks/after/host-permissions.ts, .bkit/core/engine/checks/before/files.integration.test.ts, .bkit/core/engine/checks/before/index.test.ts, .bkit/core/engine/checks/before/repo.test.ts, .bkit/core/engine/checks/before/repo.ts, .bkit/core/engine/checks/status-holes.test.ts, .bkit/core/engine/checks/tips/catalogue.test.ts, .bkit/core/engine/checks/tips/catalogue.ts, .bkit/core/engine/commands/analysis.test.ts, .bkit/core/engine/commands/analysis.ts, .bkit/core/engine/commands/install/check.integration.test.ts, .bkit/core/engine/commands/install/check.test.ts, .bkit/core/engine/commands/install/check.ts, .bkit/core/engine/commands/install/doctor.test.ts, .bkit/core/engine/commands/install/uninstall.integration.test.ts, .bkit/core/engine/commands/install/uninstall.ts, .bkit/core/engine/commands/install/upgrade.integration.test.ts, .bkit/core/engine/commands/install/upgrade.ts, .bkit/core/engine/commands/land.test.ts, .bkit/core/engine/commands/stats.test.ts, .bkit/core/engine/commands/stats.ts, .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts, .bkit/core/engine/commands/workflow/challenge.integration.test.ts, .bkit/core/engine/commands/workflow/challenge.test.ts, .bkit/core/engine/commands/workflow/challenge.ts, .bkit/core/engine/commands/workflow/compaction-advice.test.ts, .bkit/core/engine/commands/workflow/disk.test.ts, .bkit/core/engine/commands/workflow/disk.ts, .bkit/core/engine/commands/workflow/junit.test.ts, .bkit/core/engine/commands/workflow/loops.test.ts, .bkit/core/engine/commands/workflow/loops.ts, .bkit/core/engine/commands/workflow/repo.test.ts, .bkit/core/engine/commands/workflow/repo.ts, .bkit/core/engine/commands/workflow/review.integration.test.ts, .bkit/core/engine/commands/workflow/review.test.ts, .bkit/core/engine/commands/workflow/review.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts, .bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/runs.test.ts, .bkit/core/engine/commands/workflow/step-table.test.ts, .bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/steps.test.ts, .bkit/core/engine/commands/workflow/steps.ts, .bkit/core/engine/commands/workflow/tasks.test.ts, .bkit/core/engine/commands/workflow/tests-base.integration.test.ts, .bkit/core/engine/commands/workflow/tests-base.test.ts, .bkit/core/engine/commands/workflow/tests-changed.test.ts, .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts, .bkit/core/engine/commands/workflow/tests.test.ts, .bkit/core/engine/commands/workflow/tests.ts, .bkit/core/engine/commands/workflow/workflows.test.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/worktrees.integration.test.ts, .bkit/core/engine/commands/workflow/worktrees.test.ts, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/install/manifest.ts, .bkit/core/engine/install/modules/core.integration.test.ts, .bkit/core/engine/install/modules/core.ts, .bkit/core/engine/install/modules/cursor.ts, .bkit/core/engine/install/modules/index.ts, .bkit/core/engine/install/modules/opencode.integration.test.ts, .bkit/core/engine/install/modules/opencode.ts, .bkit/core/engine/install/shell-permissions.test.ts, .bkit/core/engine/install/shell-permissions.ts, .bkit/core/engine/install/write.test.ts, .bkit/core/engine/install/write.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/hosts.test.ts, .bkit/core/engine/render/hosts.ts, .bkit/core/engine/render/models.test.ts, .bkit/core/engine/shared/chats.ts, .bkit/core/engine/shared/settings.test.ts, .bkit/core/engine/shared/settings.ts, .bkit/core/engine/tools/instructions.test.ts, .bkit/core/hooks/guardrails-advice.js, .bkit/core/prompts/bkit-audit-generate.md, .bkit/core/prompts/bkit-build-plan-convert.md, .bkit/core/prompts/bkit-build-plan-tasks.md, .bkit/core/prompts/bkit-build-plan-tests.md, .bkit/core/prompts/bkit-build-plan-verify.md, .bkit/core/prompts/bkit-plan-generate.md, .bkit/core/prompts/bkit-plan-review-1.md, .bkit/core/prompts/bkit-plan-review-2.md, .bkit/core/prompts/bkit-plan-scope-check.md, .bkit/core/prompts/bkit-plan-update.md, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-plan.md, .bkit/friction.jsonl, .bkit/install.md, .bkit/instructions.md, .bkit/issues.jsonl, .bkit/jsonl.md, .bkit/pipeline.md, .bkit/prompts.md, .bkit/providers.md, .bkit/README.md, .bkit/stats.jsonl, .bkit/stats.md, .bkit/templates.md, .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json, .bkit/templates/.agents/plugins/bkit-serena/plugin.json, .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml, .bkit/templates/.husky/pre-push, .bkit/templates/.serena/project.yml, .bkit/templates/context/bkit-serena.md, .bkit/templates/scripts/serena/bkit-serena-mcp.sh, .bkit/templates/scripts/serena/bkit-serena.antigravity.json, .bkit/templates/scripts/serena/bkit-serena.codex.toml, .bkit/templates/scripts/serena/bkit-serena.context.yml, .bkit/templates/scripts/serena/bkit-serena.cursor.json, .bkit/templates/scripts/serena/bkit-serena.mcp.json, .bkit/templates/scripts/serena/bkit-serena.opencode.json, .bkit/templates/tracker/bkit-tracker-guide.md, .bkit/trackers.md, .bkit/version, .bkit/workflows.md, .claude/agents/bkit-audit-generate.md, .claude/agents/bkit-build-plan-convert.md, .claude/agents/bkit-build-plan-tasks.md, .claude/agents/bkit-build-plan-tests.md, .claude/agents/bkit-build-plan-verify.md, .claude/agents/bkit-plan-generate.md, .claude/agents/bkit-plan-review-1.md, .claude/agents/bkit-plan-review-2.md, .claude/agents/bkit-plan-scope-check.md, .claude/agents/bkit-plan-update.md, .claude/commands/bkit-build.md, .claude/commands/bkit-plan.md, .claude/hooks/bkit-gateguard.cjs, .claude/settings.json, .claude/skills/hook-development, .codex/agents/bkit-audit-generate.toml, .codex/agents/bkit-build-challenge-1.toml, .codex/agents/bkit-build-challenge-2.toml, .codex/agents/bkit-build-install-skills.toml, .codex/agents/bkit-build-plan-convert.toml, .codex/agents/bkit-build-plan-current.toml, .codex/agents/bkit-build-plan-gaps-remediate.toml, .codex/agents/bkit-build-plan-tasks.toml, .codex/agents/bkit-build-plan-tests.toml, .codex/agents/bkit-build-plan-verify.toml, .codex/agents/bkit-debug-abort-handover.toml, .codex/agents/bkit-debug-failure-diagnose.toml, .codex/agents/bkit-debug-failure-remediate.toml, .codex/agents/bkit-debug-failure-reproduce.toml, .codex/agents/bkit-debug-failure-soak.toml, .codex/agents/bkit-design-brainstorm-ideate-1.toml, .codex/agents/bkit-design-brainstorm-ideate-2.toml, .codex/agents/bkit-design-brainstorm-ideate-3.toml, .codex/agents/bkit-design-generate.toml, .codex/agents/bkit-design-organise.toml, .codex/agents/bkit-design-review-1.toml, .codex/agents/bkit-design-review-2.toml, .codex/agents/bkit-design-spike.toml, .codex/agents/bkit-design-update.toml, .codex/agents/bkit-plan-generate.toml, .codex/agents/bkit-plan-review-1.toml, .codex/agents/bkit-plan-review-2.toml, .codex/agents/bkit-plan-scope-check.toml, .codex/agents/bkit-plan-update.toml, .codex/agents/bkit-ship-conflict-resolve.toml, .codex/agents/bkit-ship-deferred-sweep.toml, .codex/agents/bkit-ship-update-docs.toml, .codex/agents/bkit-utility-compress-markdown.toml, .codex/agents/bkit-utility-update-decisions.toml, .codex/agents/bkit-utility-update-deferrals.toml, .codex/agents/bkit-utility-update-documentation.toml, .codex/agents/bkit-utility-update-failures.toml, .codex/agents/bkit-utility-update-knowledge.toml, .codex/agents/bkit-utility-update-roadmap.toml, .codex/agents/bkit-utility-update-tracker.toml, .codex/agents/utility-new-release.toml, .codex/agents/utility-pre-release-check.toml, .codex/config.toml, .codex/hooks/bkit-gateguard.cjs, .codex/rules/bkit.rules, .cursor/agents/bkit-audit-generate.md, .cursor/agents/bkit-build-plan-convert.md, .cursor/agents/bkit-build-plan-tasks.md, .cursor/agents/bkit-build-plan-tests.md, .cursor/agents/bkit-build-plan-verify.md, .cursor/agents/bkit-plan-generate.md, .cursor/agents/bkit-plan-review-1.md, .cursor/agents/bkit-plan-review-2.md, .cursor/agents/bkit-plan-scope-check.md, .cursor/agents/bkit-plan-update.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-plan.md, .cursor/hooks/bkit-gateguard.cjs, .cursor/mcp.json, .github/ISSUE_TEMPLATE/bkit-task.yml, .grok/config.toml, .husky/pre-push, .mcp.json, .opencode/agents/bkit-audit-generate.md, .opencode/agents/bkit-build-challenge-2.md, .opencode/agents/bkit-build-plan-convert.md, .opencode/agents/bkit-build-plan-current.md, .opencode/agents/bkit-build-plan-tasks.md, .opencode/agents/bkit-build-plan-tests.md, .opencode/agents/bkit-build-plan-verify.md, .opencode/agents/bkit-debug-failure-diagnose.md, .opencode/agents/bkit-debug-failure-soak.md, .opencode/agents/bkit-design-brainstorm-ideate-3.md, .opencode/agents/bkit-plan-generate.md, .opencode/agents/bkit-plan-review-1.md, .opencode/agents/bkit-plan-review-2.md, .opencode/agents/bkit-plan-scope-check.md, .opencode/agents/bkit-plan-update.md, .opencode/agents/bkit-ship-deferred-sweep.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-plan.md, .opencode/opencode.json, .opencode/plugin/bkit-gateguard.js, .opencode/plugin/bkit-guardrails.js, .opencode/plugin/bkit-rules.js, .serena/project.yml, DETAILS.md, dist/checks/after/host-permissions.js, dist/checks/before/repo.js, dist/checks/tips/catalogue.js, dist/commands/analysis.js, dist/commands/install/check.js, dist/commands/install/uninstall.js, dist/commands/install/upgrade.js, dist/commands/stats.js, dist/commands/workflow/challenge.js, dist/commands/workflow/disk.js, dist/commands/workflow/loops.js, dist/commands/workflow/repo.js, dist/commands/workflow/review.js, dist/commands/workflow/run-facts.js, dist/commands/workflow/step-table.js, dist/commands/workflow/steps.js, dist/commands/workflow/tests.js, dist/commands/workflow/workflows.js, dist/commands/workflow/worktrees.js, dist/install/manifest.js, dist/install/modules/core.js, dist/install/modules/cursor.js, dist/install/modules/opencode.js, dist/install/shell-permissions.js, dist/install/write.js, dist/render/hosts.js, dist/shared/chats.js, dist/shared/settings.js, docs/capabilities.md, docs/decisions.jsonl, docs/deferrals.jsonl, docs/deployments.md, docs/failures.jsonl, docs/knowledge.jsonl, docs/migrations.md, docs/observability.md, docs/roadmap.md, docs/security.md, docs/testing.md, package.json, scripts/gate/bkit-gate-changed.test.mjs, scripts/gate/bkit-text-ceiling.json, scripts/secrets/bkit-secrets.config.mjs, scripts/serena/bkit-serena-mcp.sh, scripts/serena/bkit-serena.antigravity.json, scripts/serena/bkit-serena.codex.toml, scripts/serena/bkit-serena.context.yml, scripts/serena/bkit-serena.cursor.json, scripts/serena/bkit-serena.mcp.json, scripts/serena/bkit-serena.opencode.json, skills-lock.json, tests/fixtures/opencode-6.3.0/bkit-guardrails.js.txt, tests/fixtures/opencode-6.3.0/bkit-rules.js.txt, tests/fixtures/opencode-dev-1288/bkit-guardrails.js.txt, tests/fixtures/opencode-dev-1288/bkit-rules.js.txt, tests/shell/setup_suite.bash, vitest.setup.ts

 .agents/plugins/bkit-serena/mcp_config.json        |  11 +
 .agents/plugins/bkit-serena/plugin.json            |   5 +
 .agents/plugins/bkit/agents/bkit-audit-generate.md |   2 +-
 .../plugins/bkit/agents/bkit-build-plan-convert.md |   4 +-
 .../plugins/bkit/agents/bkit-build-plan-tasks.md   |   2 +-
 .../plugins/bkit/agents/bkit-build-plan-tests.md   |   2 +-
 .../plugins/bkit/agents/bkit-build-plan-verify.md  |   2 +-
 .agents/plugins/bkit/agents/bkit-plan-generate.md  |   4 +-
 .agents/plugins/bkit/agents/bkit-plan-review-1.md  |   2 +-
 .agents/plugins/bkit/agents/bkit-plan-review-2.md  |   2 +-
 .../plugins/bkit/agents/bkit-plan-scope-check.md   |   2 +-
 .agents/plugins/bkit/agents/bkit-plan-update.md    |   2 +-
 .agents/plugins/bkit/hooks/bkit-gateguard.cjs      |   6 +
 .agents/plugins/bkit/hooks/bkit-guardrails.cjs     | 337 ++++++-
 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |  22 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |  16 +-
 .agents/rules.md                                   |  29 +-
 .agents/skills/bkit-build/SKILL.md                 |  22 +-
 .agents/skills/bkit-plan/SKILL.md                  |  16 +-
 .agents/skills/hook-development/SKILL.md           | 712 +++++++++++++++
 .../hook-development/examples/load-context.sh      |  55 ++
 .../hook-development/examples/validate-bash.sh     |  43 +
 .../hook-development/examples/validate-write.sh    |  38 +
 .../skills/hook-development/references/advanced.md | 479 ++++++++++
 .../hook-development/references/migration.md       | 369 ++++++++
 .../skills/hook-development/references/patterns.md | 346 ++++++++
 .agents/skills/hook-development/scripts/README.md  | 164 ++++
 .../skills/hook-development/scripts/hook-linter.sh | 153 ++++
 .../skills/hook-development/scripts/test-hook.sh   | 252 ++++++
 .../scripts/validate-hook-schema.sh                | 159 ++++
 .bkit/README.md                                    |   7 +-
 .bkit/authoring.md                                 |   4 +-
 .bkit/cli.md                                       |   2 +-
 .../.agents/plugins/bkit/hooks/bkit-guardrails.cjs |   9 +-
 .bkit/core/.agents/rules.md                        |  21 +-
 .bkit/core/.bkit/README.md                         |   7 +-
 .bkit/core/.bkit/authoring.md                      |   4 +-
 .bkit/core/.bkit/cli.md                            |   2 +-
 .bkit/core/.bkit/install.md                        |   1 +
 .bkit/core/.bkit/jsonl.md                          |   2 +-
 .bkit/core/.bkit/pipeline.md                       |   4 +-
 .bkit/core/.bkit/prompts.md                        | 165 ++--
 .bkit/core/.bkit/providers.md                      | 151 ++--
 .bkit/core/.bkit/templates.md                      |  45 +-
 .bkit/core/.bkit/trackers.md                       |   6 +-
 .bkit/core/.bkit/workflows.md                      |  40 +-
 .bkit/core/.codex/hooks/bkit-guardrails.cjs        |  57 +-
 .bkit/core/.cursor/hooks/bkit-guardrails.cjs       |   4 +-
 .bkit/core/.opencode/plugin/bkit-gateguard.js      |  79 +-
 .bkit/core/.opencode/plugin/bkit-guardrails.js     |  64 +-
 .bkit/core/.opencode/plugin/bkit-rules.js          |  27 +-
 .../engine/audits/hooks/gateguard-opencode.test.ts | 161 ++++
 .../guardrails-antigravity.integration.test.ts     |  62 ++
 .../hooks/guardrails-parity.integration.test.ts    | 656 +++++++++++++-
 .../hooks/guardrails-tiers.integration.test.ts     |  65 +-
 .../engine/audits/hooks/guardrails-tiers.test.ts   | 887 ++++++++++++++++++-
 .../session-rules-advisory.integration.test.ts     | 107 ++-
 .../repo/bats-setup-suite.integration.test.ts      |  21 +-
 .../engine/audits/repo/dogfood-templates.test.ts   |  19 +-
 ...est-temp-folder-git-ceiling.integration.test.ts |  91 ++
 .../engine/audits/templates/mcp-toolsets.test.ts   |  47 +-
 .../audits/templates/settings-ask-rules.test.ts    |   6 +-
 .../audits/templates/templates-content.test.ts     | 235 +++--
 .../audits/workflows/ask-point-authority.test.ts   |   8 +-
 .../audits/workflows/counter-prose-audit.test.ts   |  56 +-
 .../audits/workflows/local-gate-audit.test.ts      | 162 +++-
 .../audits/workflows/sensitive-files.test.ts       |  10 +-
 .../engine/audits/workflows/workflow-shape.test.ts | 339 ++++---
 .../checks/after/host-permissions.jsonc.test.ts    |  20 +
 .../engine/checks/after/host-permissions.test.ts   | 205 +++++
 .bkit/core/engine/checks/after/host-permissions.ts |  81 +-
 .../engine/checks/before/files.integration.test.ts |  59 ++
 .bkit/core/engine/checks/before/index.test.ts      |  12 +-
 .bkit/core/engine/checks/before/repo.test.ts       |  80 +-
 .bkit/core/engine/checks/before/repo.ts            |  30 +-
 .bkit/core/engine/checks/status-holes.test.ts      |  30 +-
 .bkit/core/engine/checks/tips/catalogue.test.ts    |  31 +-
 .bkit/core/engine/checks/tips/catalogue.ts         |  18 +-
 .bkit/core/engine/commands/analysis.test.ts        |  60 +-
 .bkit/core/engine/commands/analysis.ts             |   8 +
 .../commands/install/check.integration.test.ts     |  69 +-
 .bkit/core/engine/commands/install/check.test.ts   |   4 +-
 .bkit/core/engine/commands/install/check.ts        |   2 +-
 .bkit/core/engine/commands/install/doctor.test.ts  |   8 +-
 .../commands/install/uninstall.integration.test.ts |  57 ++
 .bkit/core/engine/commands/install/uninstall.ts    |  38 +-
 .../commands/install/upgrade.integration.test.ts   |  83 +-
 .bkit/core/engine/commands/install/upgrade.ts      |  29 +-
 .bkit/core/engine/commands/land.test.ts            |   4 +-
 .bkit/core/engine/commands/stats.test.ts           |  39 +-
 .bkit/core/engine/commands/stats.ts                |   8 +-
 .../workflow/branches-lock.integration.test.ts     |   2 +-
 .../workflow/challenge.integration.test.ts         |   2 +-
 .../engine/commands/workflow/challenge.test.ts     |  12 +-
 .bkit/core/engine/commands/workflow/challenge.ts   |   6 +-
 .../commands/workflow/compaction-advice.test.ts    |   2 +-
 .bkit/core/engine/commands/workflow/disk.test.ts   |   6 +-
 .bkit/core/engine/commands/workflow/disk.ts        |   4 +-
 .bkit/core/engine/commands/workflow/junit.test.ts  |   8 +-
 .bkit/core/engine/commands/workflow/loops.test.ts  | 192 ++++
 .bkit/core/engine/commands/workflow/loops.ts       |  48 +-
 .bkit/core/engine/commands/workflow/repo.test.ts   |   4 +-
 .bkit/core/engine/commands/workflow/repo.ts        |   2 +-
 .../commands/workflow/review.integration.test.ts   |   5 +-
 .bkit/core/engine/commands/workflow/review.test.ts |   2 +-
 .bkit/core/engine/commands/workflow/review.ts      |   2 +-
 .../engine/commands/workflow/run-facts.test.ts     | 443 +++++++++-
 .bkit/core/engine/commands/workflow/run-facts.ts   | 140 ++-
 .bkit/core/engine/commands/workflow/runs.test.ts   |   2 +-
 .../engine/commands/workflow/step-table.test.ts    |  48 +-
 .bkit/core/engine/commands/workflow/step-table.ts  |   5 +-
 .bkit/core/engine/commands/workflow/steps.test.ts  |  65 +-
 .bkit/core/engine/commands/workflow/steps.ts       |  34 +-
 .bkit/core/engine/commands/workflow/tasks.test.ts  |  44 +-
 .../workflow/tests-base.integration.test.ts        |   2 +-
 .../engine/commands/workflow/tests-base.test.ts    |   6 +-
 .../engine/commands/workflow/tests-changed.test.ts |   4 +-
 .../workflow/tests-lock.integration.test.ts        |   2 +-
 .bkit/core/engine/commands/workflow/tests.test.ts  |  24 +-
 .bkit/core/engine/commands/workflow/tests.ts       |   6 +-
 .../engine/commands/workflow/workflows.test.ts     |  69 +-
 .bkit/core/engine/commands/workflow/workflows.ts   |  26 +-
 .../workflow/worktrees.integration.test.ts         |  10 +-
 .../engine/commands/workflow/worktrees.test.ts     |  12 +-
 .bkit/core/engine/commands/workflow/worktrees.ts   |   6 +-
 .bkit/core/engine/install/manifest.ts              |   3 +
 .../install/modules/core.integration.test.ts       | 213 ++++-
 .bkit/core/engine/install/modules/core.ts          | 211 +++--
 .bkit/core/engine/install/modules/cursor.ts        |  11 +
 .../install/modules/index.integration.test.ts      | 268 +++++-
 .bkit/core/engine/install/modules/index.ts         |   2 +-
 .../install/modules/opencode.integration.test.ts   |  95 +-
 .bkit/core/engine/install/modules/opencode.ts      |  23 +-
 .../core/engine/install/shell-permissions.test.ts  | 969 ++++++++++++++++++++-
 .bkit/core/engine/install/shell-permissions.ts     | 795 +++++++++++++++--
 .bkit/core/engine/install/write.test.ts            |  87 ++
 .bkit/core/engine/install/write.ts                 |  10 +
 .../render/__snapshots__/bkit-build.none.txt       |  22 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |  16 +-
 .bkit/core/engine/render/hosts.test.ts             |  10 +-
 .bkit/core/engine/render/hosts.ts                  |   7 +-
 .bkit/core/engine/render/models.test.ts            |  44 +-
 .bkit/core/engine/shared/chats.ts                  |  38 +-
 .bkit/core/engine/shared/settings.test.ts          |  27 +-
 .bkit/core/engine/shared/settings.ts               |  43 +-
 .bkit/core/engine/tools/instructions.test.ts       |   7 +-
 .bkit/core/hooks/guardrails-advice.js              |   6 +
 .bkit/core/hooks/guardrails-tiers.js               | 322 ++++++-
 .bkit/core/prompts/bkit-audit-generate.md          |   2 +-
 .bkit/core/prompts/bkit-build-plan-convert.md      |   4 +-
 .bkit/core/prompts/bkit-build-plan-tasks.md        |   2 +-
 .bkit/core/prompts/bkit-build-plan-tests.md        |   2 +-
 .bkit/core/prompts/bkit-build-plan-verify.md       |   2 +-
 .bkit/core/prompts/bkit-plan-generate.md           |   4 +-
 .bkit/core/prompts/bkit-plan-review-1.md           |   2 +-
 .bkit/core/prompts/bkit-plan-review-2.md           |   2 +-
 .bkit/core/prompts/bkit-plan-scope-check.md        |   2 +-
 .bkit/core/prompts/bkit-plan-update.md             |   2 +-
 .bkit/core/workflows/bkit-build.md                 |  22 +-
 .bkit/core/workflows/bkit-plan.md                  |  16 +-
 .bkit/friction.jsonl                               | 126 +++
 .bkit/install.md                                   |   1 +
 .bkit/instructions.md                              | 179 +++-
 .bkit/issues.jsonl                                 |   4 +
 .bkit/jsonl.md                                     |   2 +-
 .bkit/pipeline.md                                  |   4 +-
 .bkit/prompts.md                                   | 175 ++--
 .bkit/providers.md                                 | 151 ++--
 .bkit/stats.jsonl                                  |  46 +
 .bkit/stats.md                                     | 222 +++--
 .bkit/templates.md                                 |  45 +-
 .../.agents/plugins/bkit-serena/mcp_config.json    |  11 +
 .../.agents/plugins/bkit-serena/plugin.json        |   5 +
 .../templates/.github/ISSUE_TEMPLATE/bkit-task.yml |   4 +-
 .bkit/templates/.husky/pre-push                    |   2 +-
 .bkit/templates/.serena/project.yml                |   7 +-
 .bkit/templates/context/bkit-serena.md             |   7 +-
 .bkit/templates/scripts/serena/bkit-serena-mcp.sh  |  45 +-
 .../scripts/serena/bkit-serena.antigravity.json    |  16 -
 .../scripts/serena/bkit-serena.codex.toml          |   7 +-
 .../scripts/serena/bkit-serena.context.yml         |  45 +
 .../scripts/serena/bkit-serena.cursor.json         |  11 +
 .../templates/scripts/serena/bkit-serena.mcp.json  |   2 +-
 .../scripts/serena/bkit-serena.opencode.json       |   7 +-
 .bkit/templates/tracker/bkit-tracker-guide.md      |  10 +-
 .bkit/trackers.md                                  |   6 +-
 .bkit/version                                      | 212 ++---
 .bkit/workflows.md                                 |  40 +-
 .claude/agents/bkit-audit-generate.md              |   2 +-
 .claude/agents/bkit-build-plan-convert.md          |   4 +-
 .claude/agents/bkit-build-plan-tasks.md            |   2 +-
 .claude/agents/bkit-build-plan-tests.md            |   2 +-
 .claude/agents/bkit-build-plan-verify.md           |   2 +-
 .claude/agents/bkit-plan-generate.md               |   4 +-
 .claude/agents/bkit-plan-review-1.md               |   2 +-
 .claude/agents/bkit-plan-review-2.md               |   2 +-
 .claude/agents/bkit-plan-scope-check.md            |   2 +-
 .claude/agents/bkit-plan-update.md                 |   2 +-
 .claude/commands/bkit-build.md                     |  22 +-
 .claude/commands/bkit-plan.md                      |  16 +-
 .claude/hooks/bkit-gateguard.cjs                   |   6 +
 .claude/hooks/bkit-guardrails.cjs                  | 328 ++++++-
 .claude/settings.json                              |   8 +-
 .claude/skills/hook-development                    |   1 +
 .codex/agents/bkit-audit-generate.toml             |   4 +-
 .codex/agents/bkit-build-challenge-1.toml          |   2 +-
 .codex/agents/bkit-build-challenge-2.toml          |   2 +-
 .codex/agents/bkit-build-install-skills.toml       |   2 +-
 .codex/agents/bkit-build-plan-convert.toml         |   6 +-
 .codex/agents/bkit-build-plan-current.toml         |   2 +-
 .codex/agents/bkit-build-plan-gaps-remediate.toml  |   2 +-
 .codex/agents/bkit-build-plan-tasks.toml           |   4 +-
 .codex/agents/bkit-build-plan-tests.toml           |   4 +-
 .codex/agents/bkit-build-plan-verify.toml          |   4 +-
 .codex/agents/bkit-debug-abort-handover.toml       |   2 +-
 .codex/agents/bkit-debug-failure-diagnose.toml     |   2 +-
 .codex/agents/bkit-debug-failure-remediate.toml    |   2 +-
 .codex/agents/bkit-debug-failure-reproduce.toml    |   2 +-
 .codex/agents/bkit-debug-failure-soak.toml         |   2 +-
 .codex/agents/bkit-design-brainstorm-ideate-1.toml |   2 +-
 .codex/agents/bkit-design-brainstorm-ideate-2.toml |   2 +-
 .codex/agents/bkit-design-brainstorm-ideate-3.toml |   2 +-
 .codex/agents/bkit-design-generate.toml            |   2 +-
 .codex/agents/bkit-design-organise.toml            |   2 +-
 .codex/agents/bkit-design-review-1.toml            |   2 +-
 .codex/agents/bkit-design-review-2.toml            |   2 +-
 .codex/agents/bkit-design-spike.toml               |   2 +-
 .codex/agents/bkit-design-update.toml              |   2 +-
 .codex/agents/bkit-plan-generate.toml              |   6 +-
 .codex/agents/bkit-plan-review-1.toml              |   4 +-
 .codex/agents/bkit-plan-review-2.toml              |   4 +-
 .codex/agents/bkit-plan-scope-check.toml           |   4 +-
 .codex/agents/bkit-plan-update.toml                |   4 +-
 .codex/agents/bkit-ship-conflict-resolve.toml      |   2 +-
 .codex/agents/bkit-ship-deferred-sweep.toml        |   2 +-
 .codex/agents/bkit-ship-update-docs.toml           |   2 +-
 .codex/agents/bkit-utility-compress-markdown.toml  |   2 +-
 .codex/agents/bkit-utility-update-decisions.toml   |   2 +-
 .codex/agents/bkit-utility-update-deferrals.toml   |   2 +-
 .../agents/bkit-utility-update-documentation.toml  |   2 +-
 .codex/agents/bkit-utility-update-failures.toml    |   2 +-
 .codex/agents/bkit-utility-update-knowledge.toml   |   2 +-
 .codex/agents/bkit-utility-update-roadmap.toml     |   2 +-
 .codex/agents/bkit-utility-update-tracker.toml     |   2 +-
 .codex/agents/utility-new-release.toml             |   2 +-
 .codex/agents/utility-pre-release-check.toml       |   2 +-
 .codex/config.toml                                 |  11 +-
 .codex/hooks/bkit-gateguard.cjs                    |   6 +
 .codex/hooks/bkit-guardrails.cjs                   | 385 +++++++-
 .codex/rules/bkit.rules                            |  20 +-
 .cursor/agents/bkit-audit-generate.md              |   2 +-
 .cursor/agents/bkit-build-plan-convert.md          |   4 +-
 .cursor/agents/bkit-build-plan-tasks.md            |   2 +-
 .cursor/agents/bkit-build-plan-tests.md            |   2 +-
 .cursor/agents/bkit-build-plan-verify.md           |   2 +-
 .cursor/agents/bkit-plan-generate.md               |   4 +-
 .cursor/agents/bkit-plan-review-1.md               |   2 +-
 .cursor/agents/bkit-plan-review-2.md               |   2 +-
 .cursor/agents/bkit-plan-scope-check.md            |   2 +-
 .cursor/agents/bkit-plan-update.md                 |   2 +-
 .cursor/commands/bkit-build.md                     |  22 +-
 .cursor/commands/bkit-plan.md                      |  16 +-
 .cursor/hooks/bkit-gateguard.cjs                   |   6 +
 .cursor/hooks/bkit-guardrails.cjs                  | 332 ++++++-
 .cursor/mcp.json                                   |   7 +-
 .github/ISSUE_TEMPLATE/bkit-task.yml               |   4 +-
 .grok/config.toml                                  |  11 +
 .husky/pre-push                                    |   2 +-
 .mcp.json                                          |   2 +-
 .opencode/agents/bkit-audit-generate.md            |   2 +-
 .opencode/agents/bkit-build-challenge-2.md         |   2 +-
 .opencode/agents/bkit-build-plan-convert.md        |   4 +-
 .opencode/agents/bkit-build-plan-current.md        |   2 +-
 .opencode/agents/bkit-build-plan-tasks.md          |   2 +-
 .opencode/agents/bkit-build-plan-tests.md          |   2 +-
 .opencode/agents/bkit-build-plan-verify.md         |   4 +-
 .opencode/agents/bkit-debug-failure-diagnose.md    |   2 +-
 .opencode/agents/bkit-debug-failure-soak.md        |   2 +-
 .../agents/bkit-design-brainstorm-ideate-3.md      |   2 +-
 .opencode/agents/bkit-plan-generate.md             |   4 +-
 .opencode/agents/bkit-plan-review-1.md             |   2 +-
 .opencode/agents/bkit-plan-review-2.md             |   4 +-
 .opencode/agents/bkit-plan-scope-check.md          |   4 +-
 .opencode/agents/bkit-plan-update.md               |   2 +-
 .opencode/agents/bkit-ship-deferred-sweep.md       |   2 +-
 .opencode/commands/bkit-build.md                   |  22 +-
 .opencode/commands/bkit-plan.md                    |  16 +-
 .opencode/opencode.json                            |  25 +-
 .opencode/plugin/bkit-gateguard.js                 | 203 +++--
 .opencode/plugin/bkit-guardrails.js                | 398 ++++++++-
 .opencode/plugin/bkit-rules.js                     |  31 +-
 .serena/project.yml                                |   7 +-
 DETAILS.md                                         |  30 +-
 dist/checks/after/host-permissions.js              |  69 +-
 dist/checks/before/repo.js                         |  29 +-
 dist/checks/tips/catalogue.js                      |  18 +-
 dist/commands/analysis.js                          |   7 +
 dist/commands/install/check.js                     |   2 +-
 dist/commands/install/uninstall.js                 |  29 +-
 dist/commands/install/upgrade.js                   |  19 +-
 dist/commands/stats.js                             |   5 +-
 dist/commands/workflow/challenge.js                |   6 +-
 dist/commands/workflow/disk.js                     |   4 +-
 dist/commands/workflow/loops.js                    |  48 +-
 dist/commands/workflow/repo.js                     |   2 +-
 dist/commands/workflow/review.js                   |   2 +-
 dist/commands/workflow/run-facts.js                | 140 ++-
 dist/commands/workflow/step-table.js               |   5 +-
 dist/commands/workflow/steps.js                    |  27 +-
 dist/commands/workflow/tests.js                    |   6 +-
 dist/commands/workflow/workflows.js                |  26 +-
 dist/commands/workflow/worktrees.js                |   6 +-
 dist/install/manifest.js                           |   3 +
 dist/install/modules/core.js                       | 181 +++-
 dist/install/modules/cursor.js                     |  10 +
 dist/install/modules/opencode.js                   |  16 +-
 dist/install/shell-permissions.js                  | 668 ++++++++++++--
 dist/install/write.js                              |  10 +
 dist/render/hosts.js                               |   7 +-
 dist/shared/chats.js                               |  25 +-
 dist/shared/settings.js                            |  37 +-
 docs/capabilities.md                               |  60 +-
 docs/decisions.jsonl                               |  70 ++
 docs/deferrals.jsonl                               |  48 +
 docs/deployments.md                                |   2 +-
 docs/failures.jsonl                                |  19 +
 docs/knowledge.jsonl                               |   3 +
 docs/migrations.md                                 |   3 +-
 docs/observability.md                              |   5 +-
 docs/roadmap.md                                    |   9 +-
 docs/security.md                                   |   8 +-
 docs/testing.md                                    |  35 +-
 package.json                                       |  98 ++-
 scripts/gate/bkit-gate-changed.test.mjs            |   3 +-
 scripts/gate/bkit-text-ceiling.json                |   8 +-
 scripts/secrets/bkit-secrets.config.mjs            |   3 +-
 scripts/serena/bkit-serena-mcp.sh                  |  45 +-
 scripts/serena/bkit-serena.antigravity.json        |  16 -
 scripts/serena/bkit-serena.codex.toml              |   7 +-
 scripts/serena/bkit-serena.context.yml             |  45 +
 scripts/serena/bkit-serena.cursor.json             |  11 +
 scripts/serena/bkit-serena.mcp.json                |   2 +-
 scripts/serena/bkit-serena.opencode.json           |   7 +-
 skills-lock.json                                   |   7 +
 .../fixtures/opencode-6.3.0/bkit-gateguard.js.txt  | 311 +++++++
 .../fixtures/opencode-6.3.0/bkit-guardrails.js.txt | 202 +++++
 tests/fixtures/opencode-6.3.0/bkit-rules.js.txt    | 117 +++
 .../opencode-dev-1288/bkit-gateguard.js.txt        | 311 +++++++
 .../opencode-dev-1288/bkit-guardrails.js.txt       | 219 +++++
 tests/fixtures/opencode-dev-1288/bkit-rules.js.txt | 119 +++
 tests/shell/setup_suite.bash                       |   4 +
 vitest.setup.ts                                    |  20 +-
 352 files changed, 16502 insertions(+), 2651 deletions(-)

### .bkit/core/engine/install/shell-permissions.test.ts
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 2a7fadce5..a70ee0158 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -1,4 +1,5 @@
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { describe, expect, it } from "vitest";
@@ -8,15 +9,28 @@ type ParityHost = "claude" | "opencode" | "codex" | "cursor";
 
 interface ShellPermissionsModule {
   buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
-  buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
+  buildOpencodeShellPermissions: (
+    base?: Record<string, "deny" | "ask" | "allow">,
+  ) => Record<string, "deny" | "ask" | "allow">;
   buildCodexRules: () => string;
-  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "allow";
+  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "ask" | "allow";
   buildCursorShellDeny: () => string[];
   evaluateCursorShellVerdict: (deny: readonly string[], cmd: string) => "deny" | "allow";
   renderClaudeSettingsJson: (raw?: string) => string;
+  buildGrokAskRows: () => string[];
+  writeGrokAskArtifact: (
+    cwd: string,
+    dryRun: boolean,
+  ) => { path: string; wrote: boolean; missing: string[]; refused: string | null };
+  removeGrokAskRows: (
+    cwd: string,
+    dryRun: boolean,
+  ) => { outcome: "none" | "stripped" | "deleted"; refused: string | null };
   verifyShellPermissionParity: (opts?: {
     /** Extra entries per host: Claude `Bash(...)`, OpenCode glob, Codex `prefix_rule(...)` text, Cursor `Shell(...)`. */
     extra?: Partial<Record<ParityHost, string[]>>;
+    /** Extra `ask` entries per host (Claude `Bash(...)`, OpenCode glob), to prove an ask row that matches a command the guard leaves silent is reported. */
+    extraAsk?: Partial<Record<"claude" | "opencode", string[]>>;
     /** Row ids removed from a host's hook-only set, to prove an unlisted row is reported. */
     dropHookOnly?: Partial<Record<ParityHost, string[]>>;
     /** Row ids whose emitted entries are removed from a host's built output, to prove coverage reads that output. */
@@ -26,6 +40,15 @@ interface ShellPermissionsModule {
 
 /** The hook's own verdict for a command: `deny` for the hard table, `allow` for everything else. */
 function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
+  const classify = loadHookClassify();
+  return (cmd) => {
+    const v = classify(cmd);
+    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
+  };
+}
+
+/** The hook's raw tier and row id for a command on Cursor, a host whose hook can prompt. */
+function loadHookClassify(): (cmd: string) => { tier: string; table?: string; id?: string } | null {
   const hooksDir = getHooksRoot();
   const parts = [
     "shell-lex.js",
@@ -54,14 +77,11 @@ function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
       cmd: string,
       host: string,
       ctx: Record<string, unknown>,
-    ) => { tier: string; table?: string } | null;
+    ) => { tier: string; table?: string; id?: string } | null;
     hookContext: (payload: Record<string, unknown>) => Record<string, unknown>;
   };
   const ctx = { ...runtime.hookContext({ cwd: process.cwd() }), namesTracked: () => false };
-  return (cmd) => {
-    const v = runtime.classifyShell(cmd, "cursor", ctx);
-    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
-  };
+  return (cmd) => runtime.classifyShell(cmd, "cursor", ctx);
 }
 
 type StarlarkValue = string | StarlarkValue[];
@@ -171,6 +191,163 @@ function readSharedOpencodeBash(): Record<string, string> {
   return parsed.permission.bash;
 }
 
+/** Every CLI form of an owner answer: bare, path, `cli.js`, a shell variable, both flag spellings. */
+const OWNER_APPLY_COMMANDS = [
+  "bkit decisions apply --by=owner",
+  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+  "bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
+  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+  "bkit decisions apply --file=d.md --answer=Q1=A --by owner",
+  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --file=d.md --by owner --answer=Q1=A",
+  '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A',
+];
+
+/** Answers by anyone but the owner: no ask row applies to them. */
+const NON_OWNER_APPLY_COMMANDS = [
+  "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
+  "bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
+  "bkit decisions list",
+];
+
+/**
+ * The anchored owner-answer ask rows: each Claude row and OpenCode glob starts with a bkit
+ * program form (never a bare `*`) and ends in one of the four flag shapes of either spelling.
+ */
+const ANCHORED_OWNER_ASK_ROW =
+  /^Bash\((?!\*)[^)]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
+const ANCHORED_OWNER_ASK_GLOB =
+  /^(?!\*)[^]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?$/;
+
+/** The rows a bare `bkit` program word gets: four shapes per flag spelling. */
+const BARE_OWNER_ASK_ROWS = [
+  "Bash(bkit decisions apply --by=owner)",
+  "Bash(bkit decisions apply --by=owner *)",
+  "Bash(bkit decisions apply * --by=owner)",
+  "Bash(bkit decisions apply * --by=owner *)",
+  "Bash(bkit decisions apply --by owner)",
+  "Bash(bkit decisions apply --by owner *)",
+  "Bash(bkit decisions apply * --by owner)",
+  "Bash(bkit decisions apply * --by owner *)",
+];
+
+/** The bkit program forms that still get an owner-answer ask, in both flag spellings and after `cd … &&`. */
+const ANCHORED_ASK_PROGRAMS = [
+  "bkit",
+  "./node_modules/.bin/bkit",
+  "/repo/node_modules/.bin/bkit",
+  '"/repo/node_modules/.bin/bkit"',
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js",
+  "node --import tsx /repo/.bkit/core/engine/cli.ts",
+  "pnpm bkit",
+  "pnpm exec bkit",
+  "npx bkit",
+];
+const ANCHORED_ASK_COMMANDS = ANCHORED_ASK_PROGRAMS.flatMap((program) =>
+  [
+    `${program} decisions apply --by=owner`,
+    `${program} decisions apply --file=d.md --by=owner --answer=Q1=A`,
+    `${program} decisions apply --file=d.md --by owner --answer=Q1=A`,
+    `${program} decisions apply --file=d.md --answer=Q1=A --by=owner`,
+  ].flatMap((command) => [command, `cd /repo && ${command}`]),
+);
+
+/** Commands that only quote the owner-answer phrase in another program's arguments (probe data, never run). */
+const QUOTE_ONLY_COMMANDS = [
+  'echo "note bkit decisions apply --by=owner here" >> tmp/probe.md',
+  'echo "note bkit decisions apply --file=d.md --by owner here" >> tmp/probe.md',
+  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
+  'gh issue comment 1234 --body "run bkit decisions apply --by=owner --file=d.md"',
+  "printf '%s\\n' \"bkit decisions apply --by=owner --file=d.md\" >> tmp/probe.md",
+];
+
+/**
+ * The standard owner-answer form the Claude ask rows and OpenCode ask globs name: a double-quoted
+ * absolute path ending in `/bkit`, then `decisions apply --by=owner` and the other flags, with or
+ * without a `cd * && ` prefix. The guard refuses every other owner-answer spelling.
+ */
+const STANDARD_OWNER_ASK_ROW =
+  /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/;
+const STANDARD_OWNER_ASK_GLOB =
+  /^(?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?$/;
+/** A probe command in the standard form. */
+const STANDARD_OWNER_COMMAND =
+  /^(?:cd [^;&|]+ && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: [^;&|]*)?$/;
+
+/** The program-form probes in the standard form, and the rest. */
+const ANCHORED_ASK_COMMANDS_STANDARD = ANCHORED_ASK_COMMANDS.filter((cmd) =>
+  STANDARD_OWNER_COMMAND.test(cmd),
+);
+const ANCHORED_ASK_COMMANDS_OTHER = ANCHORED_ASK_COMMANDS.filter(
+  (cmd) => !STANDARD_OWNER_COMMAND.test(cmd),
+);
+
+/** Owner answers in the standard form, for a pinned bkit and a PATH bkit (probe data, never run). */
+const STANDARD_OWNER_COMMANDS = [
+  "/repo/node_modules/.bin/bkit",
+  "/usr/local/bin/bkit",
+  "/home/me/work/app/node_modules/.bin/bkit",
+].flatMap((bkit) =>
+  [
+    `"${bkit}" decisions apply --by=owner`,
+    `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+  ].flatMap((command) => [command, `cd /repo && ${command}`]),
+);
+
+/** Owner answers the guard refuses, so no ask row or glob names them (probe data, never run). */
+const NON_STANDARD_OWNER_COMMANDS = [
+  "bkit decisions apply --by=owner",
+  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+  'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
+  "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --file=d.md --by=owner --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
+  '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
+  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
+  'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "cd /repo && bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  'cd /repo; "/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md',
+  '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
+];
+
+/** The commands a parity finding says no ask row or glob covers. */
+function uncoveredFindingCommands(findings: readonly string[]): string[] {
+  return findings.flatMap((line) => {
+    const m = /no (?:row|glob) asks for "(.*)", which/.exec(line);
+    return m ? [m[1] as string] : [];
+  });
+}
+
+/** Fails unless every standard-form command asks and every other owner answer gets no ask. */
+function expectOnlyStandardAsks(
+  label: string,
+  verdict: (cmd: string) => "deny" | "ask" | "allow",
+): void {
+  for (const cmd of STANDARD_OWNER_COMMANDS) {
+    expect(verdict(cmd), `${label}: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_STANDARD_OWNER_COMMANDS) {
+    expect(verdict(cmd), `${label}: ${cmd}`).toBe("allow");
+  }
+}
+
+/** The Codex rules of `text` whose decision is `prompt`. */
+function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
+  return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
+}
+
 describe("shell-permissions", () => {
   it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
     const claude = readSharedClaudePermissions();
@@ -187,13 +364,18 @@ describe("shell-permissions", () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
-    expect(rowsOf(claude.ask)).toEqual([]);
+    const ownRows = rowsOf(claude.ask);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
+    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+    expect(ownRows.length).toBeGreaterThan(0);
+    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
 
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
-    expect(renderedClaude.permissions.ask).toBeUndefined();
+    expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));
 
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const bashKeys = Object.keys(opencodeBash);
@@ -201,6 +383,7 @@ describe("shell-permissions", () => {
     expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
     expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
     expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
+    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
 
     expect(perms.verifyShellPermissionParity()).toEqual([]);
 
@@ -326,15 +509,23 @@ describe("shell-permissions", () => {
 });
 
 describe("codex rules", () => {
-  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples", async () => {
+  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const rules = parseCodexRules(text);
     expect(rules.length).toBeGreaterThan(0);
 
+    const promptRules = rules.filter((rule) => rule.decision === "prompt");
+    expect(promptRules.map((rule) => rule.pattern)).toEqual([
+      ["npx", "bkit", "decisions", "apply", "--by=owner"],
+      ["npx", "bkit", "decisions", "apply", "--by", "owner"],
+    ]);
+    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
+      expect(rule.decision, JSON.stringify(rule.pattern)).toBe("forbidden");
+    }
+
     for (const rule of rules) {
       const label = JSON.stringify(rule.pattern);
-      expect(rule.decision, label).toBe("forbidden");
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(
@@ -386,17 +577,32 @@ describe("codex rules", () => {
     expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
   });
 
-  it("codex rules › every match example is denied by classifyShell and every not_match example is not", async () => {
+  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer refusal, and every not_match example is not", async () => {
     const perms = await loadShellPerms();
     const hookVerdict = loadHookVerdict();
+    const classify = loadHookClassify();
     const rules = parseCodexRules(perms.buildCodexRules());
     expect(rules.length).toBeGreaterThan(0);
 
-    for (const rule of rules) {
+    // a prompt rule names the bare form, which is not the standard form: the guard refuses it
+    for (const rule of rules.filter((r) => r.decision === "prompt")) {
+      const label = JSON.stringify(rule.pattern);
+      for (const cmd of examplesOf(rule, "match")) {
+        expect(classify(cmd), `${label} match: ${cmd}`).toMatchObject({
+          tier: "deny",
+          table: "hard",
+          id: "decisions-apply-owner",
+        });
+      }
+    }
+    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
       const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "match")) {
         expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
       }
+    }
+    for (const rule of rules) {
+      const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(hookVerdict(cmd), `${label} not_match: ${cmd}`).toBe("allow");
       }
@@ -780,18 +986,747 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
   }
 });
 
-it("shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs", async () => {
+it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
-  expect(rowsOf(claude.ask)).toEqual([]);
   const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
     permissions: { ask?: string[] };
   };
-  expect(rendered.permissions.ask).toBeUndefined();
+  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
+    expect(rows.length).toBeGreaterThan(0);
+    expect(new Set(rows).size).toBe(rows.length);
+    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
+    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+  }
+  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
 
   const opencodeBash = perms.buildOpencodeShellPermissions();
   expect(Object.keys(opencodeBash)).not.toContain("curl *");
   expect(Object.keys(opencodeBash)).not.toContain("wget *");
-  expect(Object.values(opencodeBash).every((effect) => effect === "deny")).toBe(true);
+  const effects = Object.entries(opencodeBash);
+  const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
+  expect(askGlobs.length).toBeGreaterThan(0);
+  for (const glob of askGlobs) {
+    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
+    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
+    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
+  }
+  expect(
+    effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
+  ).toBe(true);
+  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
+  const effectOrder = Object.values(opencodeBash);
+  const lastAsk = effectOrder.lastIndexOf("ask");
+  const firstDeny = effectOrder.indexOf("deny");
+  expect(firstDeny).toBeGreaterThanOrEqual(0);
+  expect(lastAsk).toBeLessThan(firstDeny);
+  // only the standard form asks; the bare form is left to the guard, which refuses it
+  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
+  expect(
+    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
+  ).toBe("ask");
+  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
+  expect(
+    evaluateOpencodeBash(
+      opencodeBash,
+      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
+    ),
+  ).toBe("deny");
+  // bkit's own Claude ask rows name only the standard form, never a bare `*`
+  for (const row of rowsOf(claude.ask)) {
+    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
+    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+  }
+  expect(perms.verifyShellPermissionParity()).toEqual([]);
+});
+
+it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
+  const perms = await loadShellPerms();
+  const claude = perms.buildClaudeShellPermissions();
+  const ownRows = rowsOf(claude.ask);
+  expect(ownRows.length).toBeGreaterThan(0);
+  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
+  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
+  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
+  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+  }
+  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+  }
+
+  // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
+  const raw = JSON.stringify({
+    permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
+  });
+  const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
+    permissions: { deny: string[]; ask?: string[] };
+  };
+  const askRows = rowsOf(rendered.permissions.ask);
+  expect(askRows).toContain("WebFetch(domain:example.com)");
+  for (const row of ownRows) expect(askRows, row).toContain(row);
+  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
+  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
+  // rendering twice does not duplicate a row
+  const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
+    permissions: { ask?: string[] };
+  };
+  expect(rowsOf(again.permissions.ask)).toEqual(askRows);
+});
+
+it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
+  const perms = await loadShellPerms();
+  const text = perms.buildCodexRules();
+  const prompts = codexPromptRules(text);
+  expect(prompts.length).toBeGreaterThan(0);
+  const patterns = prompts.map((rule) => rule.pattern);
+  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
+  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
+  for (const rule of prompts) {
+    const label = JSON.stringify(rule.pattern);
+    expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
+    expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
+    expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
+    for (const cmd of examplesOf(rule, "match")) {
+      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
+    }
+    for (const cmd of examplesOf(rule, "not_match")) {
+      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
+        "allow",
+      );
+    }
+  }
+  // flag-first: a prefix rule matches from the first word
+  for (const cmd of [
+    "npx bkit decisions apply --by=owner",
+    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  ]) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
+  }
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
+  }
+  // a forbidden rule still denies
+  expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
+
+  const opencodeBash = perms.buildOpencodeShellPermissions();
+  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
+  // to the guard hook, which refuses them
+  for (const cmd of OWNER_APPLY_COMMANDS) {
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
+  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  }
+  expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
+
+  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
+  for (const cmd of QUOTE_ONLY_COMMANDS) {
+    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
+    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
+  }
+  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
+  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
+  expect(perms.verifyShellPermissionParity()).toEqual([]);
+  const findings = perms.verifyShellPermissionParity({
+    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
+  });
+  expect(findings.length).toBeGreaterThan(0);
+  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
+  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
+});
+
+it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
+  const perms = await loadShellPerms();
+  const claude = perms.buildClaudeShellPermissions();
+  const opencodeBash = perms.buildOpencodeShellPermissions();
+  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
+    permissions: { deny: string[]; ask?: string[] };
+  };
+  // no row or glob starts with a bare `*`
+  for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHORED_OWNER_ASK_ROW);
+  const askGlobs = Object.entries(opencodeBash)
# 580 more lines of .bkit/core/engine/install/shell-permissions.test.ts not shown

### .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index c9a698d3d..6388f253d 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -9,7 +9,10 @@ import { createRequire } from "node:module";
 import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { spawnSync } from "node:child_process";
-import { afterEach, beforeEach, expect, it } from "vitest";
+import { afterEach, beforeEach, expect, it, vi } from "vitest";
+
+import { resolveBkitBinary } from "../../commands/workflow/repo";
+import { buildCodexRules } from "../../install/shell-permissions";
 
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
@@ -73,9 +76,15 @@ beforeEach(() => {
   const own = path.join(tmp, "tmpdir");
   fs.mkdirSync(own);
   process.env.TMPDIR = own;
+  // the machine's own OpenCode config stays out of every verdict
+  vi.stubEnv("XDG_CONFIG_HOME", path.join(tmp, "xdg"));
+  for (const key of ["OPENCODE_CONFIG", "OPENCODE_CONFIG_CONTENT", "OPENCODE_CONFIG_DIR"]) {
+    vi.stubEnv(key, undefined);
+  }
 });
 
 afterEach(() => {
+  vi.unstubAllEnvs();
   if (savedTmpdir === undefined) delete process.env.TMPDIR;
   else process.env.TMPDIR = savedTmpdir;
   fs.rmSync(tmp, { recursive: true, force: true });
@@ -1363,3 +1372,879 @@ it("shell-lex reads $'...' as one quoted word and does not decode its escapes",
   expect(escaped).toHaveLength(2);
   expect(escaped[1]).toEqual(["git", "push", "--force"]);
 });
+
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
+// and only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, where
+// `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout. For the standard form,
+// Claude Code and Antigravity ask in every mode; Cursor asks in a chat and a workflow run and
+// keeps the managed-run refusal; Codex and OpenCode are allowed outside a managed run (their own
+// rule asks) and inside one only where that rule is certain to reach a person: Codex with the
+// reviewer `user` and bkit's prompt rule in the checkout, OpenCode with bkit's policy rows in the
+// project config and no config above it that names the same policy. Every other
+// owner-answer spelling is refused on every host and mode, with the standard form as the retry.
+const OWNER_APPLY_LITERAL = "bkit decisions apply --by=owner";
+
+/** The environment for a fixture git call, without a GIT_DIR a hook may have leaked. */
+function ownerGitEnv(): NodeJS.ProcessEnv {
+  const env = { ...process.env };
+  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+  return env;
+}
+
+function ownerGit(cwd: string, args: string[]): void {
+  const res = spawnSync("git", args, { cwd, env: ownerGitEnv(), encoding: "utf-8" });
+  expect(res.status, `git ${args.join(" ")}: ${res.stderr}`).toBe(0);
+}
+
+/** An executable stand-in for the bkit CLI at `file`. */
+function writeBkitStub(file: string): void {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, "#!/bin/sh\nexit 0\n");
+  fs.chmodSync(file, 0o755);
+}
+
+/** A main checkout with one commit and, when `pinned`, an executable `node_modules/.bin/bkit`. */
+function ownerAnswerRepo(name = "owner-repo", pinned = true): string {
+  const dir = path.join(tmp, name);
+  fs.mkdirSync(dir);
+  ownerGit(dir, ["init", "-q", "-b", "main"]);
+  fs.writeFileSync(path.join(dir, ".gitignore"), "node_modules/\n");
+  ownerGit(dir, ["add", "."]);
+  ownerGit(dir, [
+    "-c",
+    "user.email=t@example.com",
+    "-c",
+    "user.name=T",
+    "commit",
+    "-q",
+    "-m",
+    "init",
+  ]);
+  if (pinned) writeBkitStub(path.join(dir, "node_modules", ".bin", "bkit"));
+  return dir;
+}
+
+/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
+const standardOwnerAnswer = (bkit: string, flags = ""): string =>
+  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
+
+/** The tier and table `command` gets on `host` in `mode`, called from `repo`. */
+function ownerVerdictRow(
+  classifyShell: Classify,
+  repo: string,
+  command: string,
+  host: string,
+  mode: GuardMode,
+) {
+  const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+  return { host, mode, command, tier: verdict?.tier ?? null, table: verdict?.table };
+}
+
+/** Runs `fn` with `dir` first on PATH, and puts PATH back afterwards. */
+function withPathFirst(dir: string, fn: () => void): void {
+  const savedPath = process.env.PATH;
+  process.env.PATH = `${dir}${path.delimiter}${savedPath ?? ""}`;
+  try {
+    fn();
+  } finally {
+    if (savedPath === undefined) delete process.env.PATH;
+    else process.env.PATH = savedPath;
+  }
+}
+
+/** Fails unless `fix` holds `retry` as a whole command, with no further flag after it. */
+function expectRetryFix(fix: string | undefined, retry: string, label: string): void {
+  expect(fix, label).toContain(retry);
+  expect(fix, label).not.toContain(`${retry} --`);
+}
+const OWNER_APPLY_FORMS = [
+  OWNER_APPLY_LITERAL,
+  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+  "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
+];
+const OWNER_APPLY_VARIABLE_FORMS = [
+  '"$B" decisions apply --by=owner',
+  '"${BKIT}" decisions apply --by=owner --file=d.md --answer=Q1=A',
+  '"$(which bkit)" decisions apply --by owner --file=d.md --answer=Q1=A',
+];
+
+/**
+ * The tier and table `decisions apply --by=owner` should get on `host` in `mode`, for a call that
+ * carries no proof that the host's own rule prompts (no Codex reviewer, no OpenCode policy).
+ */
+function expectedOwnerApply(host: string, mode: GuardMode) {
+  if (host === "claude" || host === "antigravity") return { tier: "ask", table: undefined };
+  if (mode === "managed") return { tier: "deny", table: "hard" };
+  return { tier: host === "cursor" ? "ask" : null, table: undefined };
+}
+
+it("decisions apply --by=owner asks on Claude and Antigravity in every mode and on Cursor outside a managed run, and a managed run refuses it on Cursor, and on Codex and OpenCode without proof of a prompt", () => {
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const standard = [
+    standardOwnerAnswer(bkit),
+    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
+    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
+  ];
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const verdictOf = (command: string, host: string, mode: GuardMode) =>
+    ownerVerdictRow(classifyShell, repo, command, host, mode);
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const expected = expectedOwnerApply(host, mode);
+      // the standard form keeps the host's and mode's verdict
+      for (const fixture of standard) {
+        const command = codexRetry(bkit, fixture, host);
+        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
+      }
+      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
+      for (const command of OWNER_APPLY_FORMS) {
+        expect(verdictOf(command, host, mode)).toEqual({
+          host,
+          mode,
+          command,
+          tier: "deny",
+          table: "hard",
+        });
+      }
+    }
+  }
+  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
+  // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
+  expect(classifyShell(lone, "cursor", guardedCtx(repo, "managed"))).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+  expect(classifyShell(lone, "cursor", guardedCtx(repo, "chat"))).toMatchObject({
+    tier: "ask",
+    id: "decisions-apply-owner",
+  });
+  // the managed-run ask on Claude names the owner-apply row
+  expect(classifyShell(lone, "claude", guardedCtx(repo, "managed"))).toMatchObject({
+    tier: "ask",
+    id: "decisions-apply-owner",
+  });
+  // the bare literal no longer asks on Claude in a managed run
+  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
+    tier: "deny",
+    table: "hard",
+  });
+  // another --by value is not the owner and stays allowed everywhere
+  const worker = "bkit decisions apply --file=d.md --by=worker --answer=Q1=A";
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      expect({ host, mode, rows: productionTiers([worker], host, mode) }).toEqual({
+        host,
+        mode,
+        rows: [{ command: worker, tier: null, table: undefined }],
+      });
+    }
+  }
+});
+
+it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  // each variable form's retry: the resolved bkit path, --by=owner first, then its other flags
+  const retries: Record<string, string> = {
+    [OWNER_APPLY_VARIABLE_FORMS[0] as string]: standardOwnerAnswer(bkit),
+    [OWNER_APPLY_VARIABLE_FORMS[1] as string]: standardOwnerAnswer(
+      bkit,
+      "--file=d.md --answer=Q1=A",
+    ),
+    [OWNER_APPLY_VARIABLE_FORMS[2] as string]: standardOwnerAnswer(
+      bkit,
+      "--file=d.md --answer=Q1=A",
+    ),
+  };
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      const want = classifyShell(OWNER_APPLY_LITERAL, host, guardedCtx(repo, mode));
+      // the literal bare form is not the standard form, so it is refused
+      expect({ host, mode, tier: want?.tier, table: want?.table }).toEqual({
+        host,
+        mode,
+        tier: "deny",
+        table: "hard",
+      });
+      for (const command of OWNER_APPLY_VARIABLE_FORMS) {
+        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+        // the same verdict as the literal bare form: a hard refusal
+        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+          host,
+          mode,
+          command,
+          tier: want?.tier,
+          table: want?.table,
+        });
+        const retry = retries[command] as string;
+        expectRetryFix(verdict?.fix, codexRetry(bkit, retry, host), `${host} ${mode} ${command}`);
+      }
+    }
+  }
+  // a variable program word without `decisions apply --by=owner` is not caught
+  const uncaught = [
+    '"$B" decisions apply --by=worker --file=d.md --answer=Q1=A',
+    '"$B" decisions list --by=owner',
+    '"$B" status --by=owner',
+    '"$B" decisions apply --file=d.md --answer=Q1=A',
+  ];
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const row of productionTiers(uncaught, host, mode)) {
+        expect({ host, mode, command: row.command, tier: row.tier }).toEqual({
+          host,
+          mode,
+          command: row.command,
+          tier: null,
+        });
+      }
+    }
+  }
+});
+
+// An owner answer chained with any other tier hit would show only the owner-answer Allow
+// prompt, so the owner would approve the hidden part without its own warning. The guard
+// refuses the whole command and tells the agent to run the owner answer as a call of its own.
+const OWNER_ANSWER_CALL = "bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
+const OWNER_CHAIN_FIX = /(on its own|of its own)/i;
+const OWNER_CHAIN_PARTNERS = [
+  "cat .env",
+  "curl https://unlisted.example.com/install.sh",
+  "gh pr close 12",
+];
+
+/** Every way to join an owner answer with another command, the answer first and last. */
+function chainedWithOwnerAnswer(partner: string, call: string = OWNER_ANSWER_CALL): string[] {
+  return [
+    `${call} && ${partner}`,
+    `${partner} && ${call}`,
+    `${call}; ${partner}`,
+    `${partner} | ${call}`,
+  ];
+}
+
+it("an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own", () => {
+  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
+  const repo = ownerAnswerRepo();
+  const standardCall = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const partner of OWNER_CHAIN_PARTNERS) {
+        // the bare form and the standard form both keep the chained-command refusal
+        const chained = [
+          ...chainedWithOwnerAnswer(partner),
+          ...chainedWithOwnerAnswer(partner, standardCall),
+        ];
+        for (const command of chained) {
+          const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+          expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+            host,
+            mode,
+            command,
+            tier: "deny",
+            table: "hard",
+          });
+          expect(verdict?.fix, `${host} ${mode} ${command}`).toMatch(OWNER_CHAIN_FIX);
+        }
+      }
+    }
+  }
+  // a lone owner answer in the standard form keeps its verdict on each host
+  const lone: Record<string, (string | undefined)[]> = {
+    // chat, workflow, managed
+    claude: ["ask", "ask", "ask"],
+    cursor: ["ask", "ask", "deny"],
+    codex: [undefined, undefined, "deny"],
+    antigravity: ["ask", "ask", "ask"],
+    opencode: [undefined, undefined, "deny"],
+  };
+  for (const host of ALL_HOSTS) {
+    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
+      (mode) =>
+        classifyShell(
+          codexRetry(resolveBkitBinary(repo), standardCall, host),
+          host,
+          guardedCtx(repo, mode),
+        )?.tier,
+    );
+    expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
+  }
+  // a lone bare owner answer is not the standard form, so it is refused on every host and mode
+  for (const host of ALL_HOSTS) {
+    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
+      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(repo, mode))?.tier,
+    );
+    expect({ host, tiers }).toEqual({ host, tiers: ["deny", "deny", "deny"] });
+  }
+});
+
+it("an owner answer chained with a production command in a direct chat is refused, not asked as production alone", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  for (const host of ALL_HOSTS) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const partner of ["git push origin main", "gh pr merge 12 --squash"]) {
+        for (const command of chainedWithOwnerAnswer(partner)) {
+          const verdict = classifyShell(command, host, guardedCtx(tmp, mode));
+          expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
+            host,
+            mode,
+            command,
+            tier: "deny",
+            table: "hard",
+          });
+          expect(verdict?.fix, `${host} ${mode} ${command}`).toMatch(OWNER_CHAIN_FIX);
+        }
+      }
+    }
+  }
+  // the production command alone still asks on Claude in a direct chat
+  expect(classifyShell("git push origin main", "claude", guardedCtx(tmp, "chat"))).toMatchObject({
+    tier: "ask",
+  });
+});
+
+function codexRetry(bkit: string, retry: string, host: string): string {
+  return host === "codex" ? retry.replace(`"${bkit}"`, "npx bkit") : retry;
+}
+
+const codexOwnerTiers = { chat: undefined, workflow: undefined, managed: "deny" };
+
+it("on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const retry = "npx bkit decisions apply --by=owner --file=d.md";
+  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+    for (const command of [retry, `cd "${repo}" && ${retry}`]) {
+      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
+      expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
+    }
+    for (const command of [
+      "bkit decisions apply --by=owner --file=d.md",
+      standardOwnerAnswer(bkit, "--file=d.md"),
+      "pnpm -s bkit decisions apply --file=d.md --by owner",
+    ]) {
+      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
+      expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
+      expectRetryFix(verdict?.fix, retry, command);
+    }
+  }
+  expect(classifyShell(retry, "codex", guardedCtx(repo, "managed"))?.fix).toContain(
+    "NEVER apply a decision as the owner",
+  );
+});
+
+/** Writes `text`, by default the rules bkit installs, to the Codex rules file of `repo`. */
+function writeCodexRules(repo: string, text = buildCodexRules()): void {
+  const file = path.join(repo, ".codex", "rules", "bkit.rules");
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, text);
+}
+
+it("a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  writeCodexRules(repo);
+  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
+  const quoted = "npx bkit decisions apply --by=owner --file='my file.md' \"--answer=Q1=A, B\"";
+  const managed = (reviewer: unknown) => ({
+    ...guardedCtx(repo, "managed"),
+    approvalsReviewer: () => reviewer,
+  });
+  for (const command of [retry, `cd "${repo}" && ${retry}`, quoted]) {
+    expect(classifyShell(command, "codex", managed("user")), command).toBeNull();
+  }
+  for (const reviewer of ["auto_review", "User", ["user"]]) {
+    const verdict = classifyShell(retry, "codex", managed(reviewer));
+    expect(verdict, String(reviewer)).toMatchObject({
+      tier: "deny",
+      table: "hard",
+      id: "decisions-apply-owner",
+    });
+    // the refusal names the setting to change and the terminal command
+    expect(verdict?.fix).toContain('approvals_reviewer = "user"');
+    expect(verdict?.fix).toContain(`cd ${repo} && ${retry}`);
+  }
+  // no reader at all counts as an unknown reviewer
+  expect(classifyShell(retry, "codex", guardedCtx(repo, "managed"))?.tier).toBe("deny");
+  // Codex's prefix rule skips a command with a redirect or an expansion, so it would not prompt
+  for (const tail of ["2>&1", "> out.txt", '"--answer=$A"', "--file=$HOME/d.md"]) {
+    const verdict = classifyShell(`${retry} ${tail}`, "codex", managed("user"));
+    expect(verdict, tail).toMatchObject({ tier: "deny", table: "hard" });
+    expect(verdict?.fix, tail).toContain("no redirect, variable or substitution");
+  }
+  // the reviewer lifts no other refusal, and is read only for an owner answer in a managed run
+  const production = classifyShell("git push origin main", "codex", managed("user"));
+  expect(production).toMatchObject({ tier: "deny", table: "hard" });
+  const chained = classifyShell(`${retry} && gh pr close 12`, "codex", managed("user"));
+  expect(chained).toMatchObject({ tier: "deny", table: "hard" });
+  const unread = (mode: GuardMode) => ({
+    ...guardedCtx(repo, mode),
+    approvalsReviewer: () => {
+      throw new Error("read");
+    },
+  });
+  expect(classifyShell("git status", "codex", unread("managed"))).toBeNull();
+  expect(classifyShell(retry, "codex", unread("chat"))).toBeNull();
+  expect(classifyShell(retry, "codex", unread("workflow"))).toBeNull();
+});
+
+it("a managed run on Codex names the unreadable session log instead of the reviewer setting", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  writeCodexRules(repo);
+  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
+  const managed = guardedCtx(repo, "managed");
+  for (const ctx of [
+    managed,
+    { ...managed, approvalsReviewer: () => null },
+    { ...managed, approvalsReviewer: () => undefined },
+  ]) {
+    const verdict = classifyShell(retry, "codex", ctx);
+    expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
+    expect(verdict?.fix).toContain("could not read the approvals reviewer");
+    expect(verdict?.fix).toContain("start a new chat");
+    expect(verdict?.fix).toContain(`cd ${repo} && ${retry}`);
+    expect(verdict?.fix).not.toContain("approvals_reviewer =");
+  }
+});
+
+it("a managed run on Codex refuses the owner answer when the checkout lacks bkit's prompt rule", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
+  const ctx = { ...guardedCtx(repo, "managed"), approvalsReviewer: () => "user" };
+  const rules = buildCodexRules();
+  const at = rules.indexOf('"--by=owner"]');
+  expect(at).toBeGreaterThan(0);
+  expect(classifyShell(retry, "codex", ctx)?.fix).toContain("bkit upgrade"); // no rules file
+  const texts: Record<string, string> = {
+    "no owner-answer rule": rules.slice(0, rules.lastIndexOf("prefix_rule(", at)),
+    "a rule that does not prompt":
+      rules.slice(0, at) + rules.slice(at).replace('"prompt"', '"allow"'),
+    "a rule in a comment": rules.replaceAll(/^/gm, "# "),
+  };
+  for (const [name, text] of Object.entries(texts)) {
+    writeCodexRules(repo, text);
+    const verdict = classifyShell(retry, "codex", ctx);
# 412 more lines of .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts not shown

### .bkit/core/engine/install/shell-permissions.ts
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 6a2ee652c..aa91c3c37 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -1,13 +1,17 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
-// `classifyShell`. No ask rule is generated.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
+// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob plus a `policies` row,
+// a Codex `prompt` rule and a Grok Build `[permission]` `ask` row, which this file also merges into
+// and removes from `.grok/config.toml`; Cursor and Antigravity ask through the guardrails hook.
+// Verify parity against `classifyShell`.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+import { parseJson } from "../shared/json.js";
 import { readInstallingVersion } from "../shared/package-json.js";
 import { managedVersionMarker } from "./version-file.js";
 
@@ -107,7 +111,10 @@ type ShellDenyRule =
   | GhOpsDenyRule
   | WordsDenyRule;
 
-/** A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file rule. */
+/**
+ * A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file deny
+ * rule, and an `ask` row a permission-file ask rule.
+ */
 interface ShellTierRow {
   id: string;
   tier: string;
@@ -116,6 +123,11 @@ interface ShellTierRow {
   sub?: string;
   arg0?: string[];
   flags?: unknown;
+  programs?: string[];
+  cliScripts?: string[];
+  subwords?: string[];
+  flag?: string;
+  value?: string;
   what: string;
 }
 
@@ -130,6 +142,7 @@ interface LoadedHookRuntime {
       root?: string;
       dirs: string[];
       namesTracked?: (names: string[], target?: string) => boolean;
+      bkitPath?: string;
     },
   ) => {
     tier: string;
@@ -144,6 +157,8 @@ interface LoadedHookRuntime {
     root?: string;
     dirs: string[];
   };
+  ownerAnswerGlobs: (rule: ShellTierRow) => string[];
+  opencodeOwnerPolicies: (rule: ShellTierRow) => OpencodePolicy[];
 }
 
 let cachedRuntime: LoadedHookRuntime | null = null;
@@ -158,7 +173,7 @@ function loadHookRuntime(): LoadedHookRuntime {
     "guardrails-tiers.js",
   ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
 
-  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
+  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext, ownerAnswerGlobs, opencodeOwnerPolicies });`;
   const context = vm.createContext({
     path,
     Buffer,
@@ -213,6 +228,46 @@ function backstopTierRows(): ShellTierRow[] {
   return rows;
 }
 
+/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
+function askTierRows(): ShellTierRow[] {
+  const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
+  for (const row of rows) {
+    if (
+      row.kind !== "decisions-owner" ||
+      !row.programs?.length ||
+      !row.subwords?.length ||
+      !row.flag ||
+      !row.value
+    ) {
+      throw new Error(
+        `shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`,
+      );
+    }
+  }
+  return rows;
+}
+
+/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
+function askFlagSpellings(row: ShellTierRow): string[] {
+  return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
+}
+
+/**
+ * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
+ * refuses every other spelling of. That is a double-quoted absolute path ending in the program
+ * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
+ * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
+ * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
+ */
+function askGlobs(row: ShellTierRow): string[] {
+  return ownerAnswerGlobs(row).flatMap((glob) => [glob, `${glob} *`]);
+}
+
+/** The hook's own globs for the standard owner answer of an ask row, up to the flag's value. */
+function ownerAnswerGlobs(row: ShellTierRow): string[] {
+  return [...loadHookRuntime().ownerAnswerGlobs(row)];
+}
+
 const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
 
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
@@ -314,9 +369,19 @@ function claudeRowEntries(): RowEntries[] {
   ];
 }
 
-/** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
-export function buildClaudeShellPermissions(): { deny: string[] } {
-  return { deny: claudeRowEntries().flatMap((row) => row.entries) };
+function claudeAskRowEntries(): RowEntries[] {
+  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
+}
+
+/**
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
+ * `permissions.ask` list from the ask-tier rows.
+ */
+export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
+  return {
+    deny: claudeRowEntries().flatMap((row) => row.entries),
+    ask: claudeAskRowEntries().flatMap((row) => row.entries),
+  };
 }
 
 function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
@@ -392,18 +457,41 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs.
+ * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
 ): Record<string, ShellEffect> {
   const out: Record<string, ShellEffect> = base ? { ...base } : {};
+  // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
+  for (const row of opencodeAskRowEntries()) {
+    for (const glob of row.entries) out[glob] = "ask";
+  }
   for (const row of opencodeRowEntries()) {
     for (const glob of row.entries) out[glob] = "deny";
   }
   return out;
 }
 
+function opencodeAskRowEntries(): RowEntries[] {
+  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
+}
+
+/** One row of the OpenCode config's `policies` list. */
+export interface OpencodePolicy {
+  action: string;
+  resource: string;
+  effect: string;
+}
+
+/** The `policies` rows that keep OpenCode's `--auto` from approving an owner answer. */
+export function buildOpencodePolicies(): OpencodePolicy[] {
+  const { opencodeOwnerPolicies } = loadHookRuntime();
+  return askTierRows().flatMap((row) =>
+    opencodeOwnerPolicies(row).map((policy) => ({ ...policy })),
+  );
+}
+
 function opencodeRowEntries(): RowEntries[] {
   const { denyTable } = loadHookRuntime();
   return [
@@ -418,18 +506,20 @@ function opencodeRowEntries(): RowEntries[] {
 
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
- * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
  */
 export function renderClaudeSettingsJson(raw?: string): string {
   const src =
     raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
   const doc = JSON.parse(src) as {
-    permissions?: { deny?: string[]; allow?: string[] };
+    permissions?: { deny?: string[]; ask?: string[]; allow?: string[] };
   };
-  const { deny } = buildClaudeShellPermissions();
+  const { deny, ask } = buildClaudeShellPermissions();
   const perms = doc.permissions ?? {};
   const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
   perms.deny = [...deny, ...nonBashDeny];
+  const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+  perms.ask = [...ask, ...nonBashAsk];
   doc.permissions = perms;
   return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -446,12 +536,19 @@ function claudeRuleMatches(pat: string, cmd: string): boolean {
   return globToRegExp(p).test(cmd);
 }
 
-function evaluateClaudeShellVerdict(deny: readonly string[], cmd: string): ShellEffect {
-  const denied = deny.some((raw) => {
-    const m = /^Bash\((.*)\)$/.exec(raw);
-    return m ? claudeRuleMatches(m[1]!, cmd) : false;
-  });
-  return denied ? "deny" : "allow";
+/** Claude Code's verdict for `cmd`: a deny row wins over an ask row. */
+function evaluateClaudeShellVerdict(
+  deny: readonly string[],
+  ask: readonly string[],
+  cmd: string,
+): ShellEffect {
+  const matches = (rows: readonly string[]): boolean =>
+    rows.some((raw) => {
+      const m = /^Bash\((.*)\)$/.exec(raw);
+      return m ? claudeRuleMatches(m[1]!, cmd) : false;
+    });
+  if (matches(deny)) return "deny";
+  return matches(ask) ? "ask" : "allow";
 }
 
 function evaluateOpencodeShellVerdict(
@@ -490,9 +587,31 @@ function sampleCommandForGlob(rawGlob: string): string {
   return g.trim();
 }
 
+/** Commands that only quote the owner-answer phrase in another program's arguments; the guard stays silent on them. */
+const QUOTE_ONLY_OWNER_ANSWER_COMMANDS: readonly string[] = [
+  'echo "note bkit decisions apply --by=owner here"',
+  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
+  'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
+  "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
+];
+
+/**
+ * The bkit path the parity check's guard context names: the path the sample command of a
+ * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
+ * standard form.
+ */
+const PARITY_BKIT_PATH = "/x/bkit";
+
+/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
+const COVERED_OWNER_ANSWER_COMMANDS: readonly string[] = [
+  `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
+  `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+  `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+];
+
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -561,6 +680,31 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "gh pr close 1", expect: "allow" },
   { cmd: "gh release delete v1", expect: "allow" },
   { cmd: "bkit tests jump", expect: "allow" },
+  {
+    cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
+    expect: "ask",
+    hostSurface: { codex: "allow", cursor: "allow" },
+  },
+  {
+    cmd: "bkit decisions apply --by=owner",
+    expect: "deny",
+    surface: "allow",
+  },
+  {
+    cmd: "npx bkit decisions apply --by=owner",
+    expect: "deny",
+    surface: "allow",
+    hostSurface: { codex: "ask" },
+  },
+  {
+    cmd: "npx bkit decisions apply --by owner",
+    expect: "deny",
+    surface: "allow",
+    hostSurface: { codex: "ask" },
+  },
+  { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
+  { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
+  { cmd: "bkit decisions apply --by=worker", expect: "allow" },
   { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git clean -fd", expect: "deny", surface: "allow" },
@@ -677,6 +821,7 @@ const CODEX_NO_VERIFY_CLUSTERS = [
 
 interface CodexRuleSpec {
   pattern: StarlarkValue[];
+  decision: "forbidden" | "prompt";
   justification: string;
   match: string[];
   notMatch: string[];
@@ -701,6 +846,7 @@ function gitLeadingClusterSpellings(rule: GitForcePushDenyRule): string[] {
 function codexSpecsForDenyRule(rule: ShellDenyRule): CodexRuleSpec[] {
   const spec = (pattern: StarlarkValue[], match: string, notMatch: string): CodexRuleSpec => ({
     pattern,
+    decision: "forbidden",
     justification: rule.fix,
     match: [match],
     notMatch: [notMatch],
@@ -793,6 +939,7 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
   return [
     {
       pattern: ["git", row.sub ?? "", args.length === 1 ? args[0]! : args],
+      decision: "forbidden",
       justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
       match: [`git ${row.sub} ${args[0]}`],
       notMatch: ["git status"],
@@ -800,12 +947,30 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
   ];
 }
 
+/**
+ * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
+ * npx bkit program with the flag right after the subwords can be stated.
+ */
+function codexSpecsForAskRow(row: ShellTierRow): CodexRuleSpec[] {
+  const programs = row.programs ?? [];
+  const head: StarlarkValue = programs.length === 1 ? programs[0]! : programs;
+  const words = row.subwords ?? [];
+  const prefix = ["npx", programs[0], ...words].join(" ");
+  return askFlagSpellings(row).map((flag) => ({
+    pattern: ["npx", head, ...words, ...flag.split(" ")],
+    decision: "prompt",
+    justification: `${row.what} records an answer as the owner: only the owner approves it.`,
+    match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
+    notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
+  }));
+}
+
 const codexRulesHeader = (): string =>
   [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
-    "# refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
+    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
   ].join("\n");
 
 const starlarkLiteral = (value: StarlarkValue): string =>
@@ -816,10 +981,11 @@ function codexRowSpecs(): { id: string; specs: CodexRuleSpec[] }[] {
   return [
     ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
     ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+    ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
   ];
 }
 
-/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
 export function buildCodexRules(): string {
   return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -829,7 +995,7 @@ function renderCodexRules(specs: readonly CodexRuleSpec[]): string {
     [
       "prefix_rule(",
       `    pattern = ${starlarkLiteral(s.pattern)},`,
-      '    decision = "forbidden",',
+      `    decision = ${starlarkLiteral(s.decision)},`,
       `    justification = ${starlarkLiteral(s.justification)},`,
       `    match = ${starlarkLiteral(s.match)},`,
       `    not_match = ${starlarkLiteral(s.notMatch)},`,
@@ -861,20 +1027,442 @@ export function writeCodexRulesArtifact(
   return { path: CODEX_RULES_RELPATH, wrote: true };
 }
 
-/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
-export function evaluateCodexShellVerdict(rulesText: string, cmd: string): "deny" | "allow" {
-  const tokens = cmd.split(/\s+/).filter(Boolean);
-  const denied = parseCodexRules(rulesText).some((rule) => {
-    const pattern = rule.pattern;
-    if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
-      return false;
+/** Repo-relative path of the Grok Build project config, a file the consumer shares with bkit. */
+export const GROK_CONFIG_RELPATH = ".grok/config.toml";
+
+/** A bkit ask row in `.grok/config.toml`, current or stale. */
+const GROK_BKIT_ROW =
+  /^Bash\((?:(?:(?:npx|pnpm) \*)?bkit|node \*cli\.js) decisions apply \*--by[= ]owner(?![\w-]).*\)$/;
+
+/**
+ * The `[permission]` `ask` rows Grok Build prompts on, even under `--always-approve`. Grok matches
+ * each command of a chain without its quotes, extra spaces and the program's folder, so one plain
+ * glob per program form and flag spelling covers them. No bkit hook refuses another form there, so
+ * the package runners and bkit's `cli.js` have rows too; a program held in a variable matches none.
+ */
+export function buildGrokAskRows(): string[] {
+  return askTierRows().flatMap((row) =>
+    (row.programs ?? [])
+      .flatMap((program) => [program, `npx *${program}`, `pnpm *${program}`, "node *cli.js"])
+      .flatMap((program) =>
+        askFlagSpellings(row).map((flag) =>
+          wrapClaudeBash(`${program} ${(row.subwords ?? []).join(" ")} *${flag}*`),
+        ),
+      ),
+  );
+}
+
+interface TomlValue {
+  kind: "string" | "array" | "table" | "other";
+  start: number;
+  end: number;
+  /** The decoded text of a string. */
+  text: string;
+  /** The items of an array, or the entries of an inline table. */
+  items: TomlItem[];
+}
+
+interface TomlItem {
+  /** The key path of an inline-table entry; empty for an array item. */
+  key: string[];
+  value: TomlValue;
+  start: number;
+  end: number;
+  /** The index of the comma after the item, or null when it has none. */
+  comma: number | null;
+}
+
+interface TomlStatement {
+  /** `next` is the index after the statement's line. */
+  key: string[];
+  start: number;
+  end: number;
+  next: number;
+  kind: "table" | "table-array" | "entry";
+  value: TomlValue | null;
+}
+
+/** Why a TOML text cannot be merged into, as a phrase that follows "holds". */
+class TomlRefusal extends Error {}
+
+/** The statements of a TOML text with the span of every value; throws `TomlRefusal` on other text. */
+function scanToml(text: string): TomlStatement[] {
+  let i = text.startsWith("\uFEFF") ? 1 : 0;
+  const fail = (what: string): never => {
+    throw new TomlRefusal(`${what} on line ${text.slice(0, i).split("\n").length}`);
+  };
+  const take = (pattern: RegExp): string => {
+    const hit = new RegExp(pattern.source, "y");
+    hit.lastIndex = i;
+    const found = hit.exec(text)?.[0] ?? "";
+    i += found.length;
+    return found;
+  };
+  const skipBlank = (): void => void take(/(?:\s|#[^\n]*)*/);
+  const endLine = (): void => {
+    take(/[ \t]*(?:#[^\n]*)?\r?/);
+    if (i < text.length && text[i] !== "\n") fail("text bkit cannot read");
+    take(/\n/);
+  };
+  const readString = (): string => {
+    const quote = text[i] ?? "";
+    const long = text.startsWith(quote.repeat(3), i);
+    const close = long ? quote.repeat(3) : quote;
+    i += close.length;
+    const from = i;
+    while (!text.startsWith(close, i)) {
+      if (i >= text.length || (!long && text[i] === "\n")) fail("an unclosed string");
+      i += quote === '"' && text[i] === "\\" ? 2 : 1;
+    }
+    // a long string may end in quotes of its own, before the closing three
+    while (long && text[i + 3] === quote) i++;
+    const raw = text.slice(from, i);
+    i += close.length;
+    if (quote === "'") return raw;
+    const decoded = parseJson(`"${raw}"`);
+    return decoded.ok && typeof decoded.value === "string" ? decoded.value : raw;
+  };
+  const atQuote = (): boolean => text[i] === '"' || text[i] === "'";
+  const readKey = (): string[] => {
+    const key: string[] = [];
+    do {
+      take(/[ \t]+/);
+      const quoted = atQuote();
+      const part = quoted ? readString() : take(/[\w-]+/);
+      if (part === "" && !quoted) fail("text bkit cannot read");
+      key.push(part);
+      take(/[ \t]+/);
+    } while (take(/\./) !== "");
+    return key;
+  };
# 588 more lines of .bkit/core/engine/install/shell-permissions.ts not shown

### .agents/skills/hook-development/SKILL.md
diff --git a/.agents/skills/hook-development/SKILL.md b/.agents/skills/hook-development/SKILL.md
new file mode 100644
index 000000000..6317441bf
--- /dev/null
+++ b/.agents/skills/hook-development/SKILL.md
@@ -0,0 +1,712 @@
+---
+name: hook-development
+description: This skill should be used when the user asks to "create a hook", "add a PreToolUse/PostToolUse/Stop hook", "validate tool use", "implement prompt-based hooks", "use ${CLAUDE_PLUGIN_ROOT}", "set up event-driven automation", "block dangerous commands", or mentions hook events (PreToolUse, PostToolUse, Stop, SubagentStop, SessionStart, SessionEnd, UserPromptSubmit, PreCompact, Notification). Provides comprehensive guidance for creating and implementing Claude Code plugin hooks with focus on advanced prompt-based hooks API.
+version: 0.1.0
+---
+
+# Hook Development for Claude Code Plugins
+
+## Overview
+
+Hooks are event-driven automation scripts that execute in response to Claude Code events. Use hooks to validate operations, enforce policies, add context, and integrate external tools into workflows.
+
+**Key capabilities:**
+- Validate tool calls before execution (PreToolUse)
+- React to tool results (PostToolUse)
+- Enforce completion standards (Stop, SubagentStop)
+- Load project context (SessionStart)
+- Automate workflows across the development lifecycle
+
+## Hook Types
+
+### Prompt-Based Hooks (Recommended)
+
+Use LLM-driven decision making for context-aware validation:
+
+```json
+{
+  "type": "prompt",
+  "prompt": "Evaluate if this tool use is appropriate: $TOOL_INPUT",
+  "timeout": 30
+}
+```
+
+**Supported events:** Stop, SubagentStop, UserPromptSubmit, PreToolUse
+
+**Benefits:**
+- Context-aware decisions based on natural language reasoning
+- Flexible evaluation logic without bash scripting
+- Better edge case handling
+- Easier to maintain and extend
+
+### Command Hooks
+
+Execute bash commands for deterministic checks:
+
+```json
+{
+  "type": "command",
+  "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/validate.sh",
+  "timeout": 60
+}
+```
+
+**Use for:**
+- Fast deterministic validations
+- File system operations
+- External tool integrations
+- Performance-critical checks
+
+## Hook Configuration Formats
+
+### Plugin hooks.json Format
+
+**For plugin hooks** in `hooks/hooks.json`, use wrapper format:
+
+```json
+{
+  "description": "Brief explanation of hooks (optional)",
+  "hooks": {
+    "PreToolUse": [...],
+    "Stop": [...],
+    "SessionStart": [...]
+  }
+}
+```
+
+**Key points:**
+- `description` field is optional
+- `hooks` field is required wrapper containing actual hook events
+- This is the **plugin-specific format**
+
+**Example:**
+```json
+{
+  "description": "Validation hooks for code quality",
+  "hooks": {
+    "PreToolUse": [
+      {
+        "matcher": "Write",
+        "hooks": [
+          {
+            "type": "command",
+            "command": "${CLAUDE_PLUGIN_ROOT}/hooks/validate.sh"
+          }
+        ]
+      }
+    ]
+  }
+}
+```
+
+### Settings Format (Direct)
+
+**For user settings** in `.claude/settings.json`, use direct format:
+
+```json
+{
+  "PreToolUse": [...],
+  "Stop": [...],
+  "SessionStart": [...]
+}
+```
+
+**Key points:**
+- No wrapper - events directly at top level
+- No description field
+- This is the **settings format**
+
+**Important:** The examples below show the hook event structure that goes inside either format. For plugin hooks.json, wrap these in `{"hooks": {...}}`.
+
+## Hook Events
+
+### PreToolUse
+
+Execute before any tool runs. Use to approve, deny, or modify tool calls.
+
+**Example (prompt-based):**
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate file write safety. Check: system paths, credentials, path traversal, sensitive content. Return 'approve' or 'deny'."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Output for PreToolUse:**
+```json
+{
+  "hookSpecificOutput": {
+    "permissionDecision": "allow|deny|ask",
+    "updatedInput": {"field": "modified_value"}
+  },
+  "systemMessage": "Explanation for Claude"
+}
+```
+
+### PostToolUse
+
+Execute after tool completes. Use to react to results, provide feedback, or log.
+
+**Example:**
+```json
+{
+  "PostToolUse": [
+    {
+      "matcher": "Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Analyze edit result for potential issues: syntax errors, security vulnerabilities, breaking changes. Provide feedback."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Output behavior:**
+- Exit 0: stdout shown in transcript
+- Exit 2: stderr fed back to Claude
+- systemMessage included in context
+
+### Stop
+
+Execute when main agent considers stopping. Use to validate completeness.
+
+**Example:**
+```json
+{
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Verify task completion: tests run, build succeeded, questions answered. Return 'approve' to stop or 'block' with reason to continue."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Decision output:**
+```json
+{
+  "decision": "approve|block",
+  "reason": "Explanation",
+  "systemMessage": "Additional context"
+}
+```
+
+### SubagentStop
+
+Execute when subagent considers stopping. Use to ensure subagent completed its task.
+
+Similar to Stop hook, but for subagents.
+
+### UserPromptSubmit
+
+Execute when user submits a prompt. Use to add context, validate, or block prompts.
+
+**Example:**
+```json
+{
+  "UserPromptSubmit": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Check if prompt requires security guidance. If discussing auth, permissions, or API security, return relevant warnings."
+        }
+      ]
+    }
+  ]
+}
+```
+
+### SessionStart
+
+Execute when Claude Code session begins. Use to load context and set environment.
+
+**Example:**
+```json
+{
+  "SessionStart": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/load-context.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Special capability:** Persist environment variables using `$CLAUDE_ENV_FILE`:
+```bash
+echo "export PROJECT_TYPE=nodejs" >> "$CLAUDE_ENV_FILE"
+```
+
+See `examples/load-context.sh` for complete example.
+
+### SessionEnd
+
+Execute when session ends. Use for cleanup, logging, and state preservation.
+
+### PreCompact
+
+Execute before context compaction. Use to add critical information to preserve.
+
+### Notification
+
+Execute when Claude sends notifications. Use to react to user notifications.
+
+## Hook Output Format
+
+### Standard Output (All Hooks)
+
+```json
+{
+  "continue": true,
+  "suppressOutput": false,
+  "systemMessage": "Message for Claude"
+}
+```
+
+- `continue`: If false, halt processing (default true)
+- `suppressOutput`: Hide output from transcript (default false)
+- `systemMessage`: Message shown to Claude
+
+### Exit Codes
+
+- `0` - Success (stdout shown in transcript)
+- `2` - Blocking error (stderr fed back to Claude)
+- Other - Non-blocking error
+
+## Hook Input Format
+
+All hooks receive JSON via stdin with common fields:
+
+```json
+{
+  "session_id": "abc123",
+  "transcript_path": "/path/to/transcript.txt",
+  "cwd": "/current/working/dir",
+  "permission_mode": "ask|allow",
+  "hook_event_name": "PreToolUse"
+}
+```
+
+**Event-specific fields:**
+
+- **PreToolUse/PostToolUse:** `tool_name`, `tool_input`, `tool_result`
+- **UserPromptSubmit:** `user_prompt`
+- **Stop/SubagentStop:** `reason`
+
+Access fields in prompts using `$TOOL_INPUT`, `$TOOL_RESULT`, `$USER_PROMPT`, etc.
+
+## Environment Variables
+
+Available in all command hooks:
+
+- `$CLAUDE_PROJECT_DIR` - Project root path
+- `$CLAUDE_PLUGIN_ROOT` - Plugin directory (use for portable paths)
+- `$CLAUDE_ENV_FILE` - SessionStart only: persist env vars here
+- `$CLAUDE_CODE_REMOTE` - Set if running in remote context
+
+**Always use ${CLAUDE_PLUGIN_ROOT} in hook commands for portability:**
+
+```json
+{
+  "type": "command",
+  "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/validate.sh"
+}
+```
+
+## Plugin Hook Configuration
+
+In plugins, define hooks in `hooks/hooks.json`:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate file write safety"
+        }
+      ]
+    }
+  ],
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Verify task completion"
+        }
+      ]
+    }
+  ],
+  "SessionStart": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/load-context.sh",
+          "timeout": 10
+        }
+      ]
+    }
+  ]
+}
+```
+
+Plugin hooks merge with user's hooks and run in parallel.
+
+## Matchers
+
+### Tool Name Matching
+
+**Exact match:**
+```json
+"matcher": "Write"
+```
+
+**Multiple tools:**
+```json
+"matcher": "Read|Write|Edit"
+```
+
+**Wildcard (all tools):**
+```json
+"matcher": "*"
+```
+
+**Regex patterns:**
+```json
+"matcher": "mcp__.*__delete.*"  // All MCP delete tools
+```
+
+**Note:** Matchers are case-sensitive.
+
+### Common Patterns
+
+```json
+// All MCP tools
+"matcher": "mcp__.*"
+
+// Specific plugin's MCP tools
+"matcher": "mcp__plugin_asana_.*"
+
+// All file operations
+"matcher": "Read|Write|Edit"
+
+// Bash commands only
+"matcher": "Bash"
+```
+
+## Security Best Practices
+
+### Input Validation
+
+Always validate inputs in command hooks:
+
+```bash
+#!/bin/bash
+set -euo pipefail
+
+input=$(cat)
+tool_name=$(echo "$input" | jq -r '.tool_name')
+
+# Validate tool name format
+if [[ ! "$tool_name" =~ ^[a-zA-Z0-9_]+$ ]]; then
+  echo '{"decision": "deny", "reason": "Invalid tool name"}' >&2
+  exit 2
+fi
+```
+
+### Path Safety
+
+Check for path traversal and sensitive files:
+
+```bash
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+
+# Deny path traversal
+if [[ "$file_path" == *".."* ]]; then
+  echo '{"decision": "deny", "reason": "Path traversal detected"}' >&2
+  exit 2
+fi
+
+# Deny sensitive files
+if [[ "$file_path" == *".env"* ]]; then
+  echo '{"decision": "deny", "reason": "Sensitive file"}' >&2
+  exit 2
+fi
+```
+
+See `examples/validate-write.sh` and `examples/validate-bash.sh` for complete examples.
+
+### Quote All Variables
+
+```bash
+# GOOD: Quoted
+echo "$file_path"
+cd "$CLAUDE_PROJECT_DIR"
+
+# BAD: Unquoted (injection risk)
+echo $file_path
+cd $CLAUDE_PROJECT_DIR
+```
+
+### Set Appropriate Timeouts
+
+```json
+{
+  "type": "command",
+  "command": "bash script.sh",
+  "timeout": 10
+}
+```
+
+**Defaults:** Command hooks (60s), Prompt hooks (30s)
+
+## Performance Considerations
+
# 218 more lines of .agents/skills/hook-development/SKILL.md not shown

### dist/install/shell-permissions.js
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 3d85cb4da..f11aacaf9 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -1,12 +1,16 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
-// `classifyShell`. No ask rule is generated.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
+// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob plus a `policies` row,
+// a Codex `prompt` rule and a Grok Build `[permission]` `ask` row, which this file also merges into
+// and removes from `.grok/config.toml`; Cursor and Antigravity ask through the guardrails hook.
+// Verify parity against `classifyShell`.
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+import { parseJson } from "../shared/json.js";
 import { readInstallingVersion } from "../shared/package-json.js";
 import { managedVersionMarker } from "./version-file.js";
 let cachedRuntime = null;
@@ -20,7 +24,7 @@ function loadHookRuntime() {
         "guardrails-deny.js",
         "guardrails-tiers.js",
     ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
-    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
+    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext, ownerAnswerGlobs, opencodeOwnerPolicies });`;
     const context = vm.createContext({
         path,
         Buffer,
@@ -69,6 +73,38 @@ function backstopTierRows() {
     }
     return rows;
 }
+/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
+function askTierRows() {
+    const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
+    for (const row of rows) {
+        if (row.kind !== "decisions-owner" ||
+            !row.programs?.length ||
+            !row.subwords?.length ||
+            !row.flag ||
+            !row.value) {
+            throw new Error(`shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`);
+        }
+    }
+    return rows;
+}
+/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
+function askFlagSpellings(row) {
+    return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
+}
+/**
+ * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
+ * refuses every other spelling of. That is a double-quoted absolute path ending in the program
+ * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
+ * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
+ * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
+ */
+function askGlobs(row) {
+    return ownerAnswerGlobs(row).flatMap((glob) => [glob, `${glob} *`]);
+}
+/** The hook's own globs for the standard owner answer of an ask row, up to the flag's value. */
+function ownerAnswerGlobs(row) {
+    return [...loadHookRuntime().ownerAnswerGlobs(row)];
+}
 const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
 function gitSubGlobs(row) {
@@ -160,9 +196,18 @@ function claudeRowEntries() {
         })),
     ];
 }
-/** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
+function claudeAskRowEntries() {
+    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
+}
+/**
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
+ * `permissions.ask` list from the ask-tier rows.
+ */
 export function buildClaudeShellPermissions() {
-    return { deny: claudeRowEntries().flatMap((row) => row.entries) };
+    return {
+        deny: claudeRowEntries().flatMap((row) => row.entries),
+        ask: claudeAskRowEntries().flatMap((row) => row.entries),
+    };
 }
 function appendOpencodeDenyEntries(out, rule) {
     if (rule.kind === "git-no-verify") {
@@ -239,16 +284,29 @@ function appendOpencodeDenyEntries(out, rule) {
 const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs.
+ * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(base) {
     const out = base ? { ...base } : {};
+    // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
+    for (const row of opencodeAskRowEntries()) {
+        for (const glob of row.entries)
+            out[glob] = "ask";
+    }
     for (const row of opencodeRowEntries()) {
         for (const glob of row.entries)
             out[glob] = "deny";
     }
     return out;
 }
+function opencodeAskRowEntries() {
+    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
+}
+/** The `policies` rows that keep OpenCode's `--auto` from approving an owner answer. */
+export function buildOpencodePolicies() {
+    const { opencodeOwnerPolicies } = loadHookRuntime();
+    return askTierRows().flatMap((row) => opencodeOwnerPolicies(row).map((policy) => ({ ...policy })));
+}
 function opencodeRowEntries() {
     const { denyTable } = loadHookRuntime();
     return [
@@ -262,15 +320,17 @@ function opencodeRowEntries() {
 }
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
- * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
+ * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
  */
 export function renderClaudeSettingsJson(raw) {
     const src = raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
     const doc = JSON.parse(src);
-    const { deny } = buildClaudeShellPermissions();
+    const { deny, ask } = buildClaudeShellPermissions();
     const perms = doc.permissions ?? {};
     const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
     perms.deny = [...deny, ...nonBashDeny];
+    const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
+    perms.ask = [...ask, ...nonBashAsk];
     doc.permissions = perms;
     return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -285,12 +345,15 @@ function claudeRuleMatches(pat, cmd) {
         return true;
     return globToRegExp(p).test(cmd);
 }
-function evaluateClaudeShellVerdict(deny, cmd) {
-    const denied = deny.some((raw) => {
+/** Claude Code's verdict for `cmd`: a deny row wins over an ask row. */
+function evaluateClaudeShellVerdict(deny, ask, cmd) {
+    const matches = (rows) => rows.some((raw) => {
         const m = /^Bash\((.*)\)$/.exec(raw);
         return m ? claudeRuleMatches(m[1], cmd) : false;
     });
-    return denied ? "deny" : "allow";
+    if (matches(deny))
+        return "deny";
+    return matches(ask) ? "ask" : "allow";
 }
 function evaluateOpencodeShellVerdict(table, cmd) {
     let verdict = "allow";
@@ -329,9 +392,28 @@ function sampleCommandForGlob(rawGlob) {
     g = g.replace(/\*/g, "x");
     return g.trim();
 }
+/** Commands that only quote the owner-answer phrase in another program's arguments; the guard stays silent on them. */
+const QUOTE_ONLY_OWNER_ANSWER_COMMANDS = [
+    'echo "note bkit decisions apply --by=owner here"',
+    'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
+    'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
+    "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
+];
+/**
+ * The bkit path the parity check's guard context names: the path the sample command of a
+ * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
+ * standard form.
+ */
+const PARITY_BKIT_PATH = "/x/bkit";
+/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
+const COVERED_OWNER_ANSWER_COMMANDS = [
+    `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
+    `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+    `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+];
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -395,6 +477,31 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "gh pr close 1", expect: "allow" },
     { cmd: "gh release delete v1", expect: "allow" },
     { cmd: "bkit tests jump", expect: "allow" },
+    {
+        cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
+        expect: "ask",
+        hostSurface: { codex: "allow", cursor: "allow" },
+    },
+    {
+        cmd: "bkit decisions apply --by=owner",
+        expect: "deny",
+        surface: "allow",
+    },
+    {
+        cmd: "npx bkit decisions apply --by=owner",
+        expect: "deny",
+        surface: "allow",
+        hostSurface: { codex: "ask" },
+    },
+    {
+        cmd: "npx bkit decisions apply --by owner",
+        expect: "deny",
+        surface: "allow",
+        hostSurface: { codex: "ask" },
+    },
+    { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
+    { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
+    { cmd: "bkit decisions apply --by=worker", expect: "allow" },
     { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git clean -fd", expect: "deny", surface: "allow" },
@@ -533,6 +640,7 @@ function gitLeadingClusterSpellings(rule) {
 function codexSpecsForDenyRule(rule) {
     const spec = (pattern, match, notMatch) => ({
         pattern,
+        decision: "forbidden",
         justification: rule.fix,
         match: [match],
         notMatch: [notMatch],
@@ -584,17 +692,35 @@ function codexSpecsForTierRow(row) {
     return [
         {
             pattern: ["git", row.sub ?? "", args.length === 1 ? args[0] : args],
+            decision: "forbidden",
             justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
             match: [`git ${row.sub} ${args[0]}`],
             notMatch: ["git status"],
         },
     ];
 }
+/**
+ * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
+ * npx bkit program with the flag right after the subwords can be stated.
+ */
+function codexSpecsForAskRow(row) {
+    const programs = row.programs ?? [];
+    const head = programs.length === 1 ? programs[0] : programs;
+    const words = row.subwords ?? [];
+    const prefix = ["npx", programs[0], ...words].join(" ");
+    return askFlagSpellings(row).map((flag) => ({
+        pattern: ["npx", head, ...words, ...flag.split(" ")],
+        decision: "prompt",
+        justification: `${row.what} records an answer as the owner: only the owner approves it.`,
+        match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
+        notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
+    }));
+}
 const codexRulesHeader = () => [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
-    "# refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
+    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
 ].join("\n");
 const starlarkLiteral = (value) => Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);
 function codexRowSpecs() {
@@ -602,9 +728,10 @@ function codexRowSpecs() {
     return [
         ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
         ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+        ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
     ];
 }
-/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
 export function buildCodexRules() {
     return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -612,7 +739,7 @@ function renderCodexRules(specs) {
     const rules = specs.map((s) => [
         "prefix_rule(",
         `    pattern = ${starlarkLiteral(s.pattern)},`,
-        '    decision = "forbidden",',
+        `    decision = ${starlarkLiteral(s.decision)},`,
         `    justification = ${starlarkLiteral(s.justification)},`,
         `    match = ${starlarkLiteral(s.match)},`,
         `    not_match = ${starlarkLiteral(s.notMatch)},`,
@@ -638,19 +765,387 @@ export function writeCodexRulesArtifact(cwd, dryRun) {
     }
     return { path: CODEX_RULES_RELPATH, wrote: true };
 }
-/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
+/** Repo-relative path of the Grok Build project config, a file the consumer shares with bkit. */
+export const GROK_CONFIG_RELPATH = ".grok/config.toml";
+/** A bkit ask row in `.grok/config.toml`, current or stale. */
+const GROK_BKIT_ROW = /^Bash\((?:(?:(?:npx|pnpm) \*)?bkit|node \*cli\.js) decisions apply \*--by[= ]owner(?![\w-]).*\)$/;
+/**
+ * The `[permission]` `ask` rows Grok Build prompts on, even under `--always-approve`. Grok matches
+ * each command of a chain without its quotes, extra spaces and the program's folder, so one plain
+ * glob per program form and flag spelling covers them. No bkit hook refuses another form there, so
+ * the package runners and bkit's `cli.js` have rows too; a program held in a variable matches none.
+ */
+export function buildGrokAskRows() {
+    return askTierRows().flatMap((row) => (row.programs ?? [])
+        .flatMap((program) => [program, `npx *${program}`, `pnpm *${program}`, "node *cli.js"])
+        .flatMap((program) => askFlagSpellings(row).map((flag) => wrapClaudeBash(`${program} ${(row.subwords ?? []).join(" ")} *${flag}*`))));
+}
+/** Why a TOML text cannot be merged into, as a phrase that follows "holds". */
+class TomlRefusal extends Error {
+}
+/** The statements of a TOML text with the span of every value; throws `TomlRefusal` on other text. */
+function scanToml(text) {
+    let i = text.startsWith("\uFEFF") ? 1 : 0;
+    const fail = (what) => {
+        throw new TomlRefusal(`${what} on line ${text.slice(0, i).split("\n").length}`);
+    };
+    const take = (pattern) => {
+        const hit = new RegExp(pattern.source, "y");
+        hit.lastIndex = i;
+        const found = hit.exec(text)?.[0] ?? "";
+        i += found.length;
+        return found;
+    };
+    const skipBlank = () => void take(/(?:\s|#[^\n]*)*/);
+    const endLine = () => {
+        take(/[ \t]*(?:#[^\n]*)?\r?/);
+        if (i < text.length && text[i] !== "\n")
+            fail("text bkit cannot read");
+        take(/\n/);
+    };
+    const readString = () => {
+        const quote = text[i] ?? "";
+        const long = text.startsWith(quote.repeat(3), i);
+        const close = long ? quote.repeat(3) : quote;
+        i += close.length;
+        const from = i;
+        while (!text.startsWith(close, i)) {
+            if (i >= text.length || (!long && text[i] === "\n"))
+                fail("an unclosed string");
+            i += quote === '"' && text[i] === "\\" ? 2 : 1;
+        }
+        // a long string may end in quotes of its own, before the closing three
+        while (long && text[i + 3] === quote)
+            i++;
+        const raw = text.slice(from, i);
+        i += close.length;
+        if (quote === "'")
+            return raw;
+        const decoded = parseJson(`"${raw}"`);
+        return decoded.ok && typeof decoded.value === "string" ? decoded.value : raw;
+    };
+    const atQuote = () => text[i] === '"' || text[i] === "'";
+    const readKey = () => {
+        const key = [];
+        do {
+            take(/[ \t]+/);
+            const quoted = atQuote();
+            const part = quoted ? readString() : take(/[\w-]+/);
+            if (part === "" && !quoted)
+                fail("text bkit cannot read");
+            key.push(part);
+            take(/[ \t]+/);
+        } while (take(/\./) !== "");
+        return key;
+    };
+    const readAssigned = () => {
+        if (take(/=[ \t]*/) === "")
+            fail("text bkit cannot read");
+        return readValue();
+    };
+    const readValue = () => {
+        const start = i;
+        if (atQuote()) {
+            const string = readString();
+            return { kind: "string", start, end: i, text: string, items: [] };
+        }
+        const open = take(/[[{]/);
+        if (open === "") {
+            if (take(/[\w+.:-]+(?: \d\d:[\d:.Z+-]+)?/) === "")
+                fail("text bkit cannot read");
+            return { kind: "other", start, end: i, text: "", items: [] };
+        }
+        const close = open === "[" ? "]" : "}";
+        const items = [];
+        for (skipBlank(); text[i] !== close; skipBlank()) {
+            const at = i;
+            const key = open === "{" ? readKey() : [];
+            const value = open === "{" ? readAssigned() : readValue();
+            const end = i;
+            skipBlank();
+            const comma = text[i] === "," ? i++ : null;
+            if (comma === null && text[i] !== close)
+                fail(`a "${open}" with no "${close}"`);
+            items.push({ key, value, start: at, end, comma });
+        }
+        i++;
+        return { kind: open === "[" ? "array" : "table", start, end: i, text: "", items };
+    };
+    const out = [];
+    for (skipBlank(); i < text.length; skipBlank()) {
+        const start = i;
+        const open = take(/\[\[?/);
+        const key = readKey();
+        if (open !== "" && take(open === "[" ? /\]/ : /\]\]/) === "")
+            fail("text bkit cannot read");
+        const value = open === "" ? readAssigned() : null;
+        const end = i;
+        endLine();
+        const kind = open === "" ? "entry" : open === "[" ? "table" : "table-array";
+        out.push({ kind, key, value, start, end, next: i });
+    }
+    return out;
+}
+function readGrokPermission(text) {
+    const statements = scanToml(text);
+    const found = {
+        ask: null,
+        header: null,
+        inline: null,
+        dotted: null,
+        statements,
+    };
+    const addAsk = (depth, list, holder) => {
+        if (depth !== 1 || list.kind !== "array") {
+            throw new TomlRefusal("a `permission.ask` that is not a list");
+        }
+        if (found.ask)
+            throw new TomlRefusal("two `permission.ask` lists");
+        found.ask = { list, holder };
+    };
+    let table = [];
+    for (const st of statements) {
+        const key = st.kind === "entry" ? [...table, ...st.key] : st.key;
+        if (st.kind !== "entry")
+            table = st.key;
+        if (key[0] !== "permission")
+            continue;
+        if (st.value === null) {
+            if (key[1] === "ask")
+                throw new TomlRefusal("a `permission.ask` that is not a list");
+            if (key.length > 1)
+                continue;
+            if (st.kind === "table-array")
+                throw new TomlRefusal("a list of `[[permission]]` tables");
+            if (found.header)
+                throw new TomlRefusal("two `[permission]` tables");
+            found.header = st;
+        }
+        else if (key.length === 1) {
+            if (st.value.kind !== "table")
+                throw new TomlRefusal("a `permission` that is not a table");
+            found.inline = st.value;
+            for (const item of st.value.items) {
+                if (item.key[0] === "ask")
+                    addAsk(item.key.length, item.value, item);
+            }
+        }
+        else {
+            if (key[1] === "ask")
+                addAsk(key.length - 1, st.value, st);
+            if (table.length === 0)
+                found.dotted = st;
+        }
+    }
+    return found;
+}
+/** The items of the `permission.ask` list of `text`; empty when it has none. */
+const grokAskItems = (text) => readGrokPermission(text).ask?.list.items.map((item) => item.value.text) ?? [];
+const lineStartAt = (text, at) => text.lastIndexOf("\n", at - 1) + 1;
+const cut = (text, from, to) => text.slice(0, from) + text.slice(to);
+/**
+ * `text` without item `at` of a TOML array or inline table. An item on lines of its own goes with
+ * its lines, except a comment after it, which stays. A last item with no comma after it takes the
+ * comma before it along, so the list keeps the consumer's comma style.
+ */
+function cutTomlItem(text, items, at) {
+    const item = items[at];
+    if (!item)
+        return text;
+    const blankFrom = (from) => from + (/^[ \t]*/.exec(text.slice(from))?.[0].length ?? 0);
+    const itemEnd = item.comma === null ? item.end : item.comma + 1;
+    const lineStart = lineStartAt(text, item.start);
+    let [from, to] = [item.start, blankFrom(itemEnd)];
+    if (text.slice(lineStart, item.start).trim() === "") {
+        const lineEnd = /^\r?\n/.exec(text.slice(to));
+        if (lineEnd)
+            [from, to] = [lineStart, to + lineEnd[0].length];
+    }
+    else if (at > 0) {
+        from -= /[ \t]*$/.exec(text.slice(0, item.start))?.[0].length ?? 0;
+        to = itemEnd;
+    }
+    const rest = cut(text, from, to);
+    const before = items[at - 1];
+    const lonely = item.comma === null && before?.comma !== null && before?.comma !== undefined;
+    return lonely ? cut(rest, before.comma ?? 0, (before.comma ?? 0) + 1) : rest;
# 413 more lines of dist/install/shell-permissions.js not shown

### .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index ffbdd11bb..73b343c50 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -9,15 +9,112 @@ import * as path from "node:path";
 import { spawn, spawnSync } from "node:child_process";
 import { createRequire } from "node:module";
 import { fileURLToPath, pathToFileURL } from "node:url";
-import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { resolveBkitBinary } from "../../commands/workflow/repo";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
+import { buildCodexRules, buildOpencodePolicies } from "../../install/shell-permissions";
 import { readTemplate } from "../../render/parts";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
+/** Keep A's callback after B initializes the same imported plugin module. */
+function allowlistIsolationProbe(
+  locationDirectory = false,
+): { version: string; first: string; second: string; override: string }[] {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-allowlist-instance-")));
+  try {
+    const detached = path.join(base, "detached");
+    fs.mkdirSync(detached);
+    const repos = ["a", "b"].map((name) => {
+      const repo = path.join(base, name);
+      fs.mkdirSync(repo);
+      fs.mkdirSync(path.join(repo, ".git"));
+      fs.mkdirSync(path.join(repo, ".bkit"));
+      fs.writeFileSync(
+        path.join(repo, ".bkit", "allowlist.json"),
+        JSON.stringify({ domains: name === "a" ? ["github.com"] : [] }),
+      );
+      return repo;
+    });
+    const script = `
+      import { pathToFileURL } from "node:url";
+      const plugin = (await import(pathToFileURL(process.argv[1]).href)).default;
+      const [a, b, locationDirectory] = JSON.parse(process.argv[2]);
+      const out = [];
+      for (const version of ["server", "setup"]) {
+        async function initialize(directory) {
+          if (version === "server") return (await plugin.server({directory}))["tool.execute.before"];
+          const hooks = {};
+          await plugin.setup({... (locationDirectory ? {location: {directory}} : {directory}), tool: {hook: async (name, cb) => { hooks[name] = cb; }}});
+          return hooks["execute.before"];
+        }
+        const first = await initialize(a);
+        const second = await initialize(b);
+        async function invoke(cb, suffix, directory) {
+          const args = {url: "https://github.com"};
+          try {
+            if (version === "server") await cb({tool: "webfetch", sessionID: version + suffix}, {args});
+            else await cb({tool: "webfetch", sessionID: version + suffix, input: args, ...(directory ? {directory} : {})});
+            return "";
+          } catch (err) { return String(err.message); }
+        }
+        out.push({version, first: await invoke(first, "a"), second: await invoke(second, "b"), override: version === "setup" && locationDirectory ? await invoke(first, "override", b) : ""});
+      }
+      process.stdout.write(JSON.stringify(out));
+    `;
+    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: base, TMP: base, TEMP: base };
+    const res = spawnSync(
+      "node",
+      [
+        "--input-type=module",
+        "-e",
+        script,
+        OPENCODE,
+        JSON.stringify([...repos, locationDirectory]),
+      ],
+      { cwd: detached, env, encoding: "utf-8", timeout: 30_000 },
+    );
+    expect(res.status, res.stderr).toBe(0);
+    const results = JSON.parse(res.stdout) as {
+      version: string;
+      first: string;
+      second: string;
+      override: string;
+    }[];
+    expect(results.map((result) => result.version)).toEqual(["server", "setup"]);
+    return results;
+  } finally {
+    fs.rmSync(base, { recursive: true, force: true });
+  }
+}
+
+it("retains each project allowlist across repeated server and setup initialization", () => {
+  for (const result of allowlistIsolationProbe()) {
+    expect(result.first, result.version).toBe("");
+    expect(result.second, result.version).toContain(RETRY_MARKER);
+  }
+});
+
+it("keeps each OpenCode plugin instance's allowlist after another project loads", () => {
+  const results = allowlistIsolationProbe(true);
+  for (const result of results) {
+    expect(result.first, result.version).toBe("");
+    expect(result.second, result.version).toContain(RETRY_MARKER);
+  }
+  expect(results[1].override).toContain(RETRY_MARKER);
+});
+
 // GENERATED is the consumer repo the hooks run in: a `.git` root holding the
 // `.bkit/allowlist.json` install writes (shipped hosts only) and one source file.
 const GENERATED = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-"));
 afterAll(() => fs.rmSync(GENERATED, { recursive: true, force: true }));
+// the machine's own OpenCode config stays out of every verdict
+beforeEach(() => {
+  vi.stubEnv("XDG_CONFIG_HOME", path.join(GENERATED, "xdg"));
+  for (const key of ["OPENCODE_CONFIG", "OPENCODE_CONFIG_CONTENT", "OPENCODE_CONFIG_DIR"]) {
+    vi.stubEnv(key, undefined);
+  }
+});
+afterEach(() => void vi.unstubAllEnvs());
 fs.mkdirSync(path.join(GENERATED, ".git"));
 fs.mkdirSync(path.join(GENERATED, "src"));
 fs.writeFileSync(path.join(GENERATED, "src", "a.ts"), "export const a = 1;\n");
@@ -1903,6 +2000,415 @@ it("production — Codex, OpenCode and Antigravity deny with the advice to use a
   }
 });
 
+// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
+// only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, `<BKIT>` being
+// the path `resolveBkitBinary` returns for the main checkout; every other owner-answer spelling
+// is refused on all five hosts. For the standard form,
+// Claude Code and Antigravity ask in every context, and Cursor outside a managed run; Codex and
+// OpenCode run it outside a managed run and, inside one, only under a setting that the managed-run
+// owner-ask verification record in `.bkit/core/.bkit/providers.md` § Guardrails gives the verdict
+// `host rule`. The record is a table in that section whose header has a `Result` and a
+// managed-run `verdict` column, with one row per host and setting (first cell: a name in
+// `OWNER_ASK_SETTINGS`), the result in backticks (`prompted`, `refused`, `ran silently` or
+// `not run`) and the guard's managed-run verdict in backticks (`ask`, `host rule` or `refuse`).
+const OWNER_APPLY = "bkit decisions apply --by=owner";
+const OWNER_APPLY_SPACE = "bkit decisions apply --file=d.md --by owner --answer=Q1=A";
+const OWNER_APPLY_VARIABLE = [
+  '"$B" decisions apply --by=owner',
+  '"${BKIT}" decisions apply --by=owner',
+];
+
+/** Gives `repo` an executable `node_modules/.bin/bkit` and returns the path the guard must resolve. */
+function pinBkit(repo: string): string {
+  const bin = path.join(repo, "node_modules", ".bin", "bkit");
+  fs.mkdirSync(path.dirname(bin), { recursive: true });
+  fs.writeFileSync(bin, "#!/bin/sh\nexit 0\n");
+  fs.chmodSync(bin, 0o755);
+  return resolveBkitBinary(repo);
+}
+
+/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
+const standardOwnerApply = (bkit: string, flags = ""): string =>
+  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
+const OWNER_ASK_HOSTS: [string, MatrixHost][] = [
+  ["Claude Code", "claude"],
+  ["Codex", "codex"],
+  ["Cursor", "cursor"],
+  ["OpenCode", "opencode"],
+  ["Antigravity", "antigravity"],
+];
+/** The host settings that decide whether an owner answer reaches a person in a managed run. */
+interface OwnerAskSetting {
+  /** Codex's `approvals_reviewer` on the latest turn. */
+  reviewer?: string;
+  /** Whether `.opencode/opencode.json` holds bkit's `policies` rows. */
+  policies?: boolean;
+}
+/** The record's rows by first cell; a null host runs no bkit hook, so its row has no guard call to check. */
+const OWNER_ASK_SETTINGS: Record<string, [MatrixHost | null, OwnerAskSetting]> = {
+  "Claude Code": ["claude", {}],
+  "Codex with reviewer `user`": ["codex", { reviewer: "user" }],
+  "Codex with any other reviewer": ["codex", { reviewer: "auto_review" }],
+  Cursor: ["cursor", {}],
+  "Grok Build": [null, {}],
+  "OpenCode with bkit's `policies` rows": ["opencode", { policies: true }],
+  "OpenCode without them": ["opencode", { policies: false }],
+  "Antigravity CLI": ["antigravity", {}],
+  "Antigravity App": ["antigravity", {}],
+};
+/** The settings of the hosts that run a bkit hook. */
+const OWNER_ASK_GUARDED = Object.entries(OWNER_ASK_SETTINGS).flatMap(([name, [host, setting]]) =>
+  host === null ? [] : [{ name, host, setting }],
+);
+const OWNER_ASK_RESULTS = ["prompted", "refused", "ran silently", "not run"];
+const OWNER_ASK_VERDICTS = ["ask", "host rule", "refuse"];
+/** The hook decision each record verdict stands for: `host rule` leaves the call to the host's own row. */
+const OWNER_ASK_DECISION: Record<string, string> = {
+  ask: "ask",
+  refuse: "deny",
+  "host rule": "allow",
+};
+
+type OwnerAskRow = { result: string | undefined; verdict: string | undefined };
+
+/** The managed-run owner-ask verification record in providers.md § Guardrails, by first cell. */
+function ownerAskRecord(): Record<string, OwnerAskRow> {
+  const doc = fs.readFileSync(path.resolve(".bkit/core/.bkit/providers.md"), "utf-8");
+  const start = doc.indexOf("\n## Guardrails\n");
+  if (start < 0) return {};
+  const end = doc.indexOf("\n## ", start + 1);
+  const lines = doc.slice(start, end < 0 ? undefined : end).split("\n");
+  const header = lines.findIndex(
+    (line) => line.startsWith("|") && /\bresult\b/i.test(line) && /verdict/i.test(line),
+  );
+  if (header < 0) return {};
+  const record: Record<string, OwnerAskRow> = {};
+  for (const line of lines.slice(header + 2)) {
+    if (!line.startsWith("|")) break;
+    const cells = line.split("|").map((cell) => cell.trim());
+    record[cells[1] ?? ""] = {
+      result: OWNER_ASK_RESULTS.find((r) => cells[3] === `\`${r}\``),
+      verdict: OWNER_ASK_VERDICTS.find((v) => cells[4] === `\`${v}\``),
+    };
+  }
+  return record;
+}
+
+/** One host's decision for `command` run in `repo`, with a fresh hold-once store: `deny`, `ask` or `allow`. */
+async function ownerApplyDecision(
+  host: MatrixHost,
+  repo: string,
+  command: string,
+  setting: OwnerAskSetting = {},
+): Promise<string> {
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-state-"));
+  const savedTmpdir = process.env.TMPDIR;
+  try {
+    if (host === "codex" && setting.reviewer !== undefined) {
+      const log = path.join(state, "session.jsonl");
+      fs.writeFileSync(log, `${turnContext(setting.reviewer)}\n`);
+      return codexOwnerDecision(repo, state, log, command);
+    }
+    if (host === "opencode" && setting.policies !== undefined) {
+      const config = path.join(repo, ".opencode", "opencode.json");
+      fs.mkdirSync(path.dirname(config), { recursive: true });
+      const policies = setting.policies ? buildOpencodePolicies() : [];
+      fs.writeFileSync(config, JSON.stringify({ policies }));
+    }
+    if (host !== "opencode") {
+      const { decision, raw } = hostCall(host, repo, state)(command);
+      // Antigravity's own name for a prompt
+      if (decision === "force_ask") return "ask";
+      return decision === "deny" && raw.includes(RETRY_MARKER) ? "refuse-once" : decision;
+    }
+    process.env.TMPDIR = state;
+    const { v1, v2 } = await opencodeHooks();
+    const session = `gr-parity-oc-owner-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const a = await settle(() =>
+      v2({ tool: "shell", sessionID: `${session}-v2`, id: "c", input: { command, workdir: repo } }),
+    );
+    const b = await settle(() =>
+      v1(
+        { tool: "bash", sessionID: `${session}-v1`, callID: "c" },
+        { args: { command, workdir: repo } },
+      ),
+    );
+    expect(b.verdict, `OpenCode 1.x and 2.0 differ on ${command}`).toBe(a.verdict);
+    return a.verdict === "deny" && (a.reason ?? "").includes(RETRY_MARKER)
+      ? "refuse-once"
+      : a.verdict;
+  } finally {
+    restoreTmpdir(savedTmpdir);
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+}
+
+/** The decision `decisions apply --by=owner` should get on `host` in `mode`. */
+function expectedOwnerApply(host: MatrixHost, mode: GuardContextName): string {
+  if (host === "claude" || host === "antigravity") return "ask";
+  if (host === "cursor" && mode !== "managed") return "ask";
+  if (mode !== "managed") return "allow";
+  return "deny"; // no reviewer and no policy: nothing shows that the host asks
+}
+
+it(
+  "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
+  async () => {
+    for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
+      const repo = contextRepo(mode);
+      const bkit = pinBkit(repo);
+      for (const [, host] of OWNER_ASK_HOSTS) {
+        const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
+        // the bare literal is not the standard form: refused on every host
+        expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
+        for (const command of OWNER_APPLY_VARIABLE) {
+          const variable = await ownerApplyDecision(host, repo, command);
+          // the same refusal on all five hosts
+          expect({ mode, host, command, decision: variable }).toEqual({
+            mode,
+            host,
+            command,
+            decision: "deny",
+          });
+          expect({ mode, host, command, decision: variable }).toEqual({
+            mode,
+            host,
+            command,
+            decision: literal,
+          });
+        }
+        // the standard form keeps the host's verdict for this mode
+        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
+        expect({
+          mode,
+          host,
+          command: standard,
+          decision: await ownerApplyDecision(host, repo, standard),
+        }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
+      }
+      // Claude's refusal of the variable form names the retry in the standard form
+      const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
+      try {
+        const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
+        const reason = String(
+          (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
+            .hookSpecificOutput?.permissionDecisionReason,
+        );
+        expect(reason, mode).toContain(standardOwnerApply(bkit));
+      } finally {
+        fs.rmSync(state, { recursive: true, force: true });
+      }
+    }
+  },
+  localLimit(240_000),
+);
+
+function ownerPrograms(bkit: string): Record<MatrixHost, string> {
+  return {
+    claude: `"${bkit}"`,
+    cursor: `"${bkit}"`,
+    codex: "npx bkit",
+    opencode: `"${bkit}"`,
+    antigravity: `"${bkit}"`,
+  };
+}
+
+it(
+  "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
+  async () => {
+    const record = ownerAskRecord();
+    // one row per host and setting, each with a result and a guard verdict
+    expect(Object.keys(record).sort()).toEqual(Object.keys(OWNER_ASK_SETTINGS).sort());
+    const repo = contextRepo("managed");
+    const bkit = pinBkit(repo);
+    for (const [name, row] of Object.entries(record)) {
+      expect({ name, ...row }).toEqual({
+        name,
+        result: expect.any(String),
+        verdict: expect.any(String),
+      });
+    }
+    // only a setting that prompted or refused leaves the call to the host's own row
+    const hostRule = Object.values(record).filter((row) => row.verdict === "host rule");
+    for (const row of hostRule) expect(["prompted", "refused"]).toContain(row.result);
+    for (const { name, host, setting } of OWNER_ASK_GUARDED) {
+      const verdict = record[name]?.verdict;
+      // the guard's real managed-run verdict for the standard form matches the record
+      const standard = (flags = ""): string =>
+        standardOwnerApply(bkit, flags).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
+      for (const command of [standard(), standard("--file=d.md --answer=Q1=A")]) {
+        const decision = await ownerApplyDecision(host, repo, command, setting);
+        expect({ name, command, decision }).toEqual({
+          name,
+          command,
+          decision: OWNER_ASK_DECISION[String(verdict)],
+        });
+      }
+      // the bare and `--by owner` forms are not the standard form: refused under every setting
+      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
+        const decision = await ownerApplyDecision(host, repo, command, setting);
+        expect({ name, command, decision }).toEqual({ name, command, decision: "deny" });
+      }
+    }
+    // Cursor ran no bkit hook and showed no prompt, so it keeps the refusal
+    expect(record.Cursor?.verdict).toBe("refuse");
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
+    try {
+      const result = hostCall(
+        "codex",
+        repo,
+        state,
+      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
+      expect(result.decision).toBe("deny");
+      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
+      expect(result.raw).not.toContain("not in the standard form");
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  },
+  localLimit(240_000),
+);
+
+/** One session-log row of `type` with `payload`, as Codex writes it. */
+const sessionRow = (type: string, payload: unknown): string =>
+  JSON.stringify({ timestamp: "2026-12-24T00:00:00.000Z", type, payload });
+const turnContext = (reviewer: unknown): string =>
+  sessionRow("turn_context", { cwd: "/x", approvals_reviewer: reviewer, summary: "auto" });
+
+/**
+ * The Codex hook's decision for an owner answer in `repo`, which gets the rules file bkit installs;
+ * the input has no `transcript_path` when `transcript` is undefined.
+ */
+function codexOwnerDecision(
+  repo: string,
+  state: string,
+  transcript: unknown,
+  command = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+): string {
+  const rules = path.join(repo, ".codex", "rules", "bkit.rules");
+  fs.mkdirSync(path.dirname(rules), { recursive: true });
+  fs.writeFileSync(rules, buildCodexRules());
+  const out = callHook(CODEX, repo, state, {
+    tool_name: "Bash",
+    tool_input: { command },
+    cwd: repo,
+    session_id: "reviewer",
+    transcript_path: transcript,
+  });
+  return String(out.hookSpecificOutput?.permissionDecision ?? "allow");
+}
+
+it(
+  "the Codex hook reads the latest turn's approvals reviewer from the session log",
+  () => {
+    const repo = contextRepo("managed");
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-reviewer-"));
+    const log = path.join(state, "session.jsonl");
+    const decide = (transcript: unknown) => codexOwnerDecision(repo, state, transcript);
+    const decideLog = (content: string | Buffer): string => {
+      fs.writeFileSync(log, content);
+      return decide(log);
+    };
+    const message = sessionRow("response_item", { text: "é".repeat(300_000) });
+    const quoted = sessionRow("response_item", { text: turnContext("auto_review") });
+    try {
+      // the latest turn decides, whatever came before it and however large the rows around it are
+      const user = turnContext("user");
+      const auto = turnContext("auto_review");
+      expect(decideLog(`${auto}\n${user}\n`)).toBe("allow");
+      expect(decideLog(`${user}\n${auto}\n`)).toBe("deny");
+      expect(decideLog(`${message}\n${user}\n${message}\n${message}\n`)).toBe("allow");
+      expect(decideLog(`${user}\n${message}\n${auto}\n${message}`)).toBe("deny");
+      // a row that only quotes a turn is not one
+      expect(decideLog(`${user}\n${quoted}\n`)).toBe("allow");
+      // a turn larger than one read chunk
+      const large = sessionRow("turn_context", {
+        note: "é".repeat(300_000),
+        approvals_reviewer: "user",
+      });
+      expect(decideLog(`${auto}\n${large}\n${message}\n`)).toBe("allow");
+      // no turn, an unknown shape, an unknown value or a cut-off row is not `user`
+      expect(decideLog("")).toBe("deny");
+      expect(decideLog(`${message}\n`)).toBe("deny");
+      expect(decideLog(`${user}\n${sessionRow("turn_context", { cwd: "/x" })}\n`)).toBe("deny");
+      expect(decideLog(`${user}\n${sessionRow("turn_context", null)}\n`)).toBe("deny");
+      expect(decideLog(`${user}\n${turnContext(["user"])}\n`)).toBe("deny");
+      expect(decideLog(`${user}\n${auto.slice(0, -5)}`)).toBe("deny");
+      expect(decideLog(Buffer.from([0x28, 0xb5, 0x2f, 0xfd, 0x00]))).toBe("deny");
+      // no readable log
+      for (const missing of [undefined, null, "", 7, path.join(state, "none.jsonl"), state]) {
+        expect(decide(missing), String(missing)).toBe("deny");
+      }
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
+  },
+  localLimit(120_000),
+);
+
+/** How many reason texts each host's ask carries: Claude one, Cursor a user and an agent message. */
+const REASON_FIELDS = { claude: 1, cursor: 2 };
+
+it("the owner-answer ask reason names an owner answer, not a production command", () => {
+  // Claude Code asks in every mode; Cursor asks in a chat and a workflow run (it keeps the managed-run refusal)
+  const cases: ["claude" | "cursor", GuardContextName][] = [
+    ["claude", "chat"],
+    ["claude", "workflow"],
+    ["claude", "managed"],
+    ["cursor", "chat"],
+    ["cursor", "workflow"],
+  ];
+  for (const [host, mode] of cases) {
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
+    try {
+      const repo = contextRepo(mode);
+      const call = hostCall(host, repo, state);
+      // the bare form is not the standard form, so it gets no owner-answer ask
+      expect({ host, mode, decision: call(OWNER_APPLY).decision }).toEqual({
+        host,
+        mode,
+        decision: "deny",
+      });
+      const { decision, raw } = call(standardOwnerApply(pinBkit(repo)));
+      expect({ host, mode, decision }).toEqual({ host, mode, decision: "ask" });
+      const doc = JSON.parse(raw) as {
+        hookSpecificOutput?: { permissionDecisionReason?: string };
+        user_message?: string;
+        agent_message?: string;
+      };
+      const texts = [
+        doc.hookSpecificOutput?.permissionDecisionReason,
# 186 more lines of .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts not shown

### .agents/skills/hook-development/references/advanced.md
diff --git a/.agents/skills/hook-development/references/advanced.md b/.agents/skills/hook-development/references/advanced.md
new file mode 100644
index 000000000..a84a38fbb
--- /dev/null
+++ b/.agents/skills/hook-development/references/advanced.md
@@ -0,0 +1,479 @@
+# Advanced Hook Use Cases
+
+This reference covers advanced hook patterns and techniques for sophisticated automation workflows.
+
+## Multi-Stage Validation
+
+Combine command and prompt hooks for layered validation:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/quick-check.sh",
+          "timeout": 5
+        },
+        {
+          "type": "prompt",
+          "prompt": "Deep analysis of bash command: $TOOL_INPUT",
+          "timeout": 15
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use case:** Fast deterministic checks followed by intelligent analysis
+
+**Example quick-check.sh:**
+```bash
+#!/bin/bash
+input=$(cat)
+command=$(echo "$input" | jq -r '.tool_input.command')
+
+# Immediate approval for safe commands
+if [[ "$command" =~ ^(ls|pwd|echo|date|whoami)$ ]]; then
+  exit 0
+fi
+
+# Let prompt hook handle complex cases
+exit 0
+```
+
+The command hook quickly approves obviously safe commands, while the prompt hook analyzes everything else.
+
+## Conditional Hook Execution
+
+Execute hooks based on environment or context:
+
+```bash
+#!/bin/bash
+# Only run in CI environment
+if [ -z "$CI" ]; then
+  echo '{"continue": true}' # Skip in non-CI
+  exit 0
+fi
+
+# Run validation logic in CI
+input=$(cat)
+# ... validation code ...
+```
+
+**Use cases:**
+- Different behavior in CI vs local development
+- Project-specific validation
+- User-specific rules
+
+**Example: Skip certain checks for trusted users:**
+```bash
+#!/bin/bash
+# Skip detailed checks for admin users
+if [ "$USER" = "admin" ]; then
+  exit 0
+fi
+
+# Full validation for other users
+input=$(cat)
+# ... validation code ...
+```
+
+## Hook Chaining via State
+
+Share state between hooks using temporary files:
+
+```bash
+# Hook 1: Analyze and save state
+#!/bin/bash
+input=$(cat)
+command=$(echo "$input" | jq -r '.tool_input.command')
+
+# Analyze command
+risk_level=$(calculate_risk "$command")
+echo "$risk_level" > /tmp/hook-state-$$
+
+exit 0
+```
+
+```bash
+# Hook 2: Use saved state
+#!/bin/bash
+risk_level=$(cat /tmp/hook-state-$$ 2>/dev/null || echo "unknown")
+
+if [ "$risk_level" = "high" ]; then
+  echo "High risk operation detected" >&2
+  exit 2
+fi
+```
+
+**Important:** This only works for sequential hook events (e.g., PreToolUse then PostToolUse), not parallel hooks.
+
+## Dynamic Hook Configuration
+
+Modify hook behavior based on project configuration:
+
+```bash
+#!/bin/bash
+cd "$CLAUDE_PROJECT_DIR" || exit 1
+
+# Read project-specific config
+if [ -f ".claude-hooks-config.json" ]; then
+  strict_mode=$(jq -r '.strict_mode' .claude-hooks-config.json)
+
+  if [ "$strict_mode" = "true" ]; then
+    # Apply strict validation
+    # ...
+  else
+    # Apply lenient validation
+    # ...
+  fi
+fi
+```
+
+**Example .claude-hooks-config.json:**
+```json
+{
+  "strict_mode": true,
+  "allowed_commands": ["ls", "pwd", "grep"],
+  "forbidden_paths": ["/etc", "/sys"]
+}
+```
+
+## Context-Aware Prompt Hooks
+
+Use transcript and session context for intelligent decisions:
+
+```json
+{
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Review the full transcript at $TRANSCRIPT_PATH. Check: 1) Were tests run after code changes? 2) Did the build succeed? 3) Were all user questions answered? 4) Is there any unfinished work? Return 'approve' only if everything is complete."
+        }
+      ]
+    }
+  ]
+}
+```
+
+The LLM can read the transcript file and make context-aware decisions.
+
+## Performance Optimization
+
+### Caching Validation Results
+
+```bash
+#!/bin/bash
+input=$(cat)
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+cache_key=$(echo -n "$file_path" | md5sum | cut -d' ' -f1)
+cache_file="/tmp/hook-cache-$cache_key"
+
+# Check cache
+if [ -f "$cache_file" ]; then
+  cache_age=$(($(date +%s) - $(stat -f%m "$cache_file" 2>/dev/null || stat -c%Y "$cache_file")))
+  if [ "$cache_age" -lt 300 ]; then  # 5 minute cache
+    cat "$cache_file"
+    exit 0
+  fi
+fi
+
+# Perform validation
+result='{"decision": "approve"}'
+
+# Cache result
+echo "$result" > "$cache_file"
+echo "$result"
+```
+
+### Parallel Execution Optimization
+
+Since hooks run in parallel, design them to be independent:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash check-size.sh",      // Independent
+          "timeout": 2
+        },
+        {
+          "type": "command",
+          "command": "bash check-path.sh",      // Independent
+          "timeout": 2
+        },
+        {
+          "type": "prompt",
+          "prompt": "Check content safety",     // Independent
+          "timeout": 10
+        }
+      ]
+    }
+  ]
+}
+```
+
+All three hooks run simultaneously, reducing total latency.
+
+## Cross-Event Workflows
+
+Coordinate hooks across different events:
+
+**SessionStart - Set up tracking:**
+```bash
+#!/bin/bash
+# Initialize session tracking
+echo "0" > /tmp/test-count-$$
+echo "0" > /tmp/build-count-$$
+```
+
+**PostToolUse - Track events:**
+```bash
+#!/bin/bash
+input=$(cat)
+tool_name=$(echo "$input" | jq -r '.tool_name')
+
+if [ "$tool_name" = "Bash" ]; then
+  command=$(echo "$input" | jq -r '.tool_result')
+  if [[ "$command" == *"test"* ]]; then
+    count=$(cat /tmp/test-count-$$ 2>/dev/null || echo "0")
+    echo $((count + 1)) > /tmp/test-count-$$
+  fi
+fi
+```
+
+**Stop - Verify based on tracking:**
+```bash
+#!/bin/bash
+test_count=$(cat /tmp/test-count-$$ 2>/dev/null || echo "0")
+
+if [ "$test_count" -eq 0 ]; then
+  echo '{"decision": "block", "reason": "No tests were run"}' >&2
+  exit 2
+fi
+```
+
+## Integration with External Systems
+
+### Slack Notifications
+
+```bash
+#!/bin/bash
+input=$(cat)
+tool_name=$(echo "$input" | jq -r '.tool_name')
+decision="blocked"
+
+# Send notification to Slack
+curl -X POST "$SLACK_WEBHOOK" \
+  -H 'Content-Type: application/json' \
+  -d "{\"text\": \"Hook ${decision} ${tool_name} operation\"}" \
+  2>/dev/null
+
+echo '{"decision": "deny"}' >&2
+exit 2
+```
+
+### Database Logging
+
+```bash
+#!/bin/bash
+input=$(cat)
+
+# Log to database
+psql "$DATABASE_URL" -c "INSERT INTO hook_logs (event, data) VALUES ('PreToolUse', '$input')" \
+  2>/dev/null
+
+exit 0
+```
+
+### Metrics Collection
+
+```bash
+#!/bin/bash
+input=$(cat)
+tool_name=$(echo "$input" | jq -r '.tool_name')
+
+# Send metrics to monitoring system
+echo "hook.pretooluse.${tool_name}:1|c" | nc -u -w1 statsd.local 8125
+
+exit 0
+```
+
+## Security Patterns
+
+### Rate Limiting
+
+```bash
+#!/bin/bash
+input=$(cat)
+command=$(echo "$input" | jq -r '.tool_input.command')
+
+# Track command frequency
+rate_file="/tmp/hook-rate-$$"
+current_minute=$(date +%Y%m%d%H%M)
+
+if [ -f "$rate_file" ]; then
+  last_minute=$(head -1 "$rate_file")
+  count=$(tail -1 "$rate_file")
+
+  if [ "$current_minute" = "$last_minute" ]; then
+    if [ "$count" -gt 10 ]; then
+      echo '{"decision": "deny", "reason": "Rate limit exceeded"}' >&2
+      exit 2
+    fi
+    count=$((count + 1))
+  else
+    count=1
+  fi
+else
+  count=1
+fi
+
+echo "$current_minute" > "$rate_file"
+echo "$count" >> "$rate_file"
+
+exit 0
+```
+
+### Audit Logging
+
+```bash
+#!/bin/bash
+input=$(cat)
+tool_name=$(echo "$input" | jq -r '.tool_name')
+timestamp=$(date -Iseconds)
+
+# Append to audit log
+echo "$timestamp | $USER | $tool_name | $input" >> ~/.claude/audit.log
+
+exit 0
+```
+
+### Secret Detection
+
+```bash
+#!/bin/bash
+input=$(cat)
+content=$(echo "$input" | jq -r '.tool_input.content')
+
+# Check for common secret patterns
+if echo "$content" | grep -qE "(api[_-]?key|password|secret|token).{0,20}['\"]?[A-Za-z0-9]{20,}"; then
+  echo '{"decision": "deny", "reason": "Potential secret detected in content"}' >&2
+  exit 2
+fi
+
+exit 0
+```
+
+## Testing Advanced Hooks
+
+### Unit Testing Hook Scripts
+
+```bash
+# test-hook.sh
+#!/bin/bash
+
+# Test 1: Approve safe command
+result=$(echo '{"tool_input": {"command": "ls"}}' | bash validate-bash.sh)
+if [ $? -eq 0 ]; then
+  echo "✓ Test 1 passed"
+else
+  echo "✗ Test 1 failed"
+fi
+
+# Test 2: Block dangerous command
+result=$(echo '{"tool_input": {"command": "rm -rf /"}}' | bash validate-bash.sh)
+if [ $? -eq 2 ]; then
+  echo "✓ Test 2 passed"
+else
+  echo "✗ Test 2 failed"
+fi
+```
+
+### Integration Testing
+
+Create test scenarios that exercise the full hook workflow:
+
+```bash
+# integration-test.sh
+#!/bin/bash
+
+# Set up test environment
+export CLAUDE_PROJECT_DIR="/tmp/test-project"
+export CLAUDE_PLUGIN_ROOT="$(pwd)"
+mkdir -p "$CLAUDE_PROJECT_DIR"
+
+# Test SessionStart hook
+echo '{}' | bash hooks/session-start.sh
+if [ -f "/tmp/session-initialized" ]; then
+  echo "✓ SessionStart hook works"
+else
+  echo "✗ SessionStart hook failed"
+fi
+
+# Clean up
+rm -rf "$CLAUDE_PROJECT_DIR"
+```
+
+## Best Practices for Advanced Hooks
+
+1. **Keep hooks independent**: Don't rely on execution order
+2. **Use timeouts**: Set appropriate limits for each hook type
+3. **Handle errors gracefully**: Provide clear error messages
+4. **Document complexity**: Explain advanced patterns in README
+5. **Test thoroughly**: Cover edge cases and failure modes
+6. **Monitor performance**: Track hook execution time
+7. **Version configuration**: Use version control for hook configs
+8. **Provide escape hatches**: Allow users to bypass hooks when needed
+
+## Common Pitfalls
+
+### ❌ Assuming Hook Order
+
+```bash
+# BAD: Assumes hooks run in specific order
+# Hook 1 saves state, Hook 2 reads it
+# This can fail because hooks run in parallel!
+```
+
+### ❌ Long-Running Hooks
+
+```bash
+# BAD: Hook takes 2 minutes to run
+sleep 120
+# This will timeout and block the workflow
+```
+
+### ❌ Uncaught Exceptions
+
+```bash
+# BAD: Script crashes on unexpected input
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+cat "$file_path"  # Fails if file doesn't exist
+```
+
+### ✅ Proper Error Handling
+
+```bash
+# GOOD: Handles errors gracefully
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+if [ ! -f "$file_path" ]; then
+  echo '{"continue": true, "systemMessage": "File not found, skipping check"}' >&2
+  exit 0
+fi
+```
+
+## Conclusion
+
+Advanced hook patterns enable sophisticated automation while maintaining reliability and performance. Use these techniques when basic hooks are insufficient, but always prioritize simplicity and maintainability.

### .bkit/core/engine/commands/workflow/run-facts.test.ts
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 92c8658dc..208e3cabe 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -17,7 +17,7 @@ import {
   buildBlock,
   chatFingerprint,
   ciEntry,
-  claudeChatTimestamps,
+  chatTimestamps,
   claudeTranscripts,
   ciList,
   contextSource,
@@ -3107,6 +3107,7 @@ describe("contextSource", () => {
     expect(cursor).toEqual({
       sessionId: undefined,
       conversationId: undefined,
+      cursorChat: true,
       appDataDir: "/a",
     });
     expect(Object.values(cursor)).not.toContain("cu");
@@ -4636,7 +4637,7 @@ describe("five-way time split helpers in run-facts", () => {
       [msg(5, "user"), msg(9, "assistant")].join("\n") + "\n",
     );
 
-    const stamps = claudeChatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
+    const stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
     expect(stamps).not.toBeNull();
     expect(stamps).toEqual(
       expect.arrayContaining([T0, T0 + 3 * MIN, T0 + 5 * MIN, T0 + 9 * MIN, T0 + 18 * MIN]),
@@ -4645,30 +4646,415 @@ describe("five-way time split helpers in run-facts", () => {
     expect(stamps).not.toContain(T0 + 25 * MIN);
 
     // Also resolves Claude session via recorded chat fingerprints when sessionId is undefined.
-    const fromChats = claudeChatTimestamps(
-      T0,
-      T0 + 20 * MIN,
-      { sessionId: undefined, claudeDir: dir },
-      [chatFingerprint("claude-code", SID)],
-    );
+    const fromChats = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: undefined, claudeDir: dir }, [
+      chatFingerprint("claude-code", SID),
+    ]);
     expect(fromChats).not.toBeNull();
     expect(fromChats).toEqual(expect.arrayContaining([T0, T0 + 5 * MIN]));
 
     // Non-Claude host (Antigravity) or missing transcripts returns null.
     expect(
-      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      chatTimestamps(T0, T0 + 20 * MIN, {
         conversationId: SID,
         appDataDir: tmp(),
       }),
     ).toBeNull();
     expect(
-      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      chatTimestamps(T0, T0 + 20 * MIN, {
         sessionId: SID,
         claudeDir: path.join(dir, "missing"),
       }),
     ).toBeNull();
   });
 
+  /** One Codex rollout under `<codexHome>/sessions`; every line carries a timestamp. */
+  const writeRollout = (
+    codexHome: string,
+    id: string,
+    startMin: number,
+    eventMins: number[],
+    meta: Record<string, unknown> = {},
+  ) => {
+    const line = (min: number, type: string, payload: unknown) =>
+      JSON.stringify({ timestamp: isoAt(min), type, payload }) + "\n";
+    const body =
+      line(startMin, "session_meta", { id, cwd: "/tmp/repo", cli_version: "0.146.0", ...meta }) +
+      eventMins
+        .map((m) =>
+          line(m, "event_msg", {
+            type: "token_count",
+            info: {
+              total_token_usage: { total_tokens: 100 },
+              last_token_usage: {
+                input_tokens: 10,
+                cached_input_tokens: 0,
+                output_tokens: 5,
+                total_tokens: 15,
+              },
+            },
+          }),
+        )
+        .join("");
+    const file = path.join(
+      codexHome,
+      "sessions",
+      "2026",
+      "12",
+      "01",
+      `rollout-2026-12-01T10-00-00-${id}.jsonl`,
+    );
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, body);
+    return file;
+  };
+  const CXID = (n: number) => `0199a1b2-0000-7000-8000-0000000000b${n}`;
+
+  it("Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator", () => {
+    const codexHome = tmp();
+    // The closing Codex chat: lines before (-2) and after (25) the run are left out.
+    writeRollout(codexHome, CXID(1), -2, [1, 2, 15, 25]);
+    // A subagent chat of the closing chat, with its own times inside the run.
+    writeRollout(codexHome, CXID(2), 4, [5], {
+      parent_thread_id: CXID(1),
+      source: { subagent: { thread_spawn: { parent_thread_id: CXID(1), agent_role: "worker" } } },
+    });
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      const stamps = chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], undefined, [
+        "codex",
+      ]);
+      expect(stamps).not.toBeNull();
+      expect(stamps).toEqual(
+        expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 4 * MIN, T0 + 5 * MIN, T0 + 15 * MIN]),
+      );
+      expect(stamps).not.toContain(T0 - 2 * MIN);
+      expect(stamps).not.toContain(T0 + 25 * MIN);
+      expect([...stamps!].sort((a, b) => a - b)).toEqual(stamps);
+
+      // The same times feed the shared 5-minute calculator: measured idle, never null.
+      const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
+      expect(tb.split?.idle).not.toBeNull();
+      expect(tb.split!.idle!).toBeGreaterThan(0);
+      expect(tb.split!.idle!).toBeLessThan(20);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("ignores unreadable Codex rollouts outside the run window unless the run names them", () => {
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(1), 0, [1, 15]);
+    const other = writeRollout(codexHome, CXID(2), 45, []);
+    const compressed = `${other}.zst`;
+    fs.renameSync(other, compressed);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const stamps = (sessions: string[]) =>
+      chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, sessions, undefined, ["codex"]);
+    try {
+      for (const minute of [45, -1]) {
+        fs.utimesSync(compressed, new Date(T0), new Date(T0 + minute * MIN));
+        expect(stamps([])).toEqual([T0, T0 + MIN, T0 + 15 * MIN]);
+        expect(stamps([chatFingerprint("codex", CXID(2))])).toBeNull();
+      }
+      fs.utimesSync(compressed, new Date(T0), new Date(T0 + 20 * MIN));
+      expect(stamps([])).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("keeps an unreadable archived copy of a known Codex descendant in scope after close", () => {
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(1), 0, [1, 15]);
+    const child = writeRollout(codexHome, CXID(2), 4, [5], { parent_thread_id: CXID(1) });
+    const archive = path.join(codexHome, "archived_sessions");
+    fs.mkdirSync(archive);
+    const copy = path.join(archive, `${path.basename(child)}.zst`);
+    fs.copyFileSync(child, copy);
+    fs.utimesSync(copy, new Date(T0), new Date(T0 + 45 * MIN));
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], undefined, ["codex"]),
+      ).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("A Codex rollout that cannot be read while listing makes the host's idle null", () => {
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(1), -2, [1, 2, 15]);
+    writeRollout(codexHome, CXID(2), 4, [5], {
+      parent_thread_id: CXID(1),
+      source: { subagent: { thread_spawn: { parent_thread_id: CXID(1), agent_role: "worker" } } },
+    });
+    const child = path.join(
+      codexHome,
+      "sessions",
+      "2026",
+      "12",
+      "01",
+      `rollout-2026-12-01T10-00-00-${CXID(2)}.jsonl`,
+    );
+    // Plain JSONL under a compressed rollout name fails decoding even for root.
+    fs.renameSync(child, `${child}.zst`);
+    fs.utimesSync(`${child}.zst`, new Date(T0), new Date(T0 + 5 * MIN));
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const logs: string[] = [];
+    try {
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], (m) => logs.push(m), [
+          "codex",
+        ]),
+      ).toBeNull();
+      expect(logs).toContain("[bkit-telemetry] codex chat not read");
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator", () => {
+    const SID = "33333333-4444-5555-6666-777777777777";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-repo");
+    fs.mkdirSync(proj, { recursive: true });
+    // The one Claude Code chat holds a single timestamp inside the run.
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      JSON.stringify({
+        type: "user",
+        timestamp: isoAt(3),
+        message: { role: "user", content: [{ type: "text", text: "ok" }] },
+      }) + "\n",
+    );
+    // A Cursor chat the run names must add no stamps: Cursor holds only a start and an end time.
+    const cursorFp = chatFingerprint("cursor", "cursor-chat-1");
+    expect(
+      chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { sessionId: SID, claudeDir: dir },
+        [chatFingerprint("claude-code", SID), cursorFp],
+        undefined,
+        ["claude-code", "cursor"],
+      ),
+    ).toBeNull();
+    // A Cursor-only run is unmeasured.
+    expect(chatTimestamps(T0, T0 + 20 * MIN, {}, [cursorFp], undefined, ["cursor"])).toBeNull();
+  });
+
+  it("No records, < 2 timestamps and unreadable chats return null (never 0)", () => {
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+
+    // Codex: a rollout with a single line inside the run window gives one stamp: null.
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(3), -5, [10]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(3) }, [], log, ["codex"]),
+      ).toBeNull();
+      // No records: a Codex chat id that no rollout holds.
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(9) }, [], log, ["codex"]),
+      ).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+
+    // Claude Code: a single timestamp inside the window is not enough to measure a gap.
+    const SID = "44444444-5555-6666-7777-888888888888";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-repo");
+    fs.mkdirSync(proj, { recursive: true });
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      [-3, 7, 30]
+        .map((min) =>
+          JSON.stringify({
+            type: "user",
+            timestamp: isoAt(min),
+            message: { role: "user", content: [{ type: "text", text: "ok" }] },
+          }),
+        )
+        .join("\n") + "\n",
+    );
+    expect(
+      chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir }, [], log),
+    ).toBeNull();
+
+    // OpenCode: a database file that does not exist.
+    expect(
+      chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { opencodeSessionId: "ses_none", opencodeDb: path.join(tmp(), "missing.db") },
+        [],
+        log,
+        ["opencode"],
+      ),
+    ).toBeNull();
+
+    // Downstream: null stays unmeasured, never 0 idle.
+    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: null });
+    expect(tb.split?.idle).toBeNull();
+  });
+
+  it("Antigravity conversation record times feed the idle calculator through AntigravityTranscripts", () => {
+    const CONV = "5a5b5c5d-1111-2222-3333-444455556666";
+    const appDataDir = tmp();
+    const logDir = path.join(appDataDir, "brain", CONV, ".system_generated", "logs");
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(
+      path.join(logDir, "transcript.jsonl"),
+      [-5, 1, 3, 6, 30]
+        .map((min) =>
+          JSON.stringify({
+            type: "PLANNER_RESPONSE",
+            created_at: isoAt(min),
+            input_tokens: 100,
+            cache_read_tokens: 10,
+            output_tokens: 5,
+          }),
+        )
+        .join("\n") + "\n",
+    );
+    const stamps = chatTimestamps(
+      T0,
+      T0 + 20 * MIN,
+      antigravityTranscripts({
+        ANTIGRAVITY_CONVERSATION_ID: CONV,
+        ANTIGRAVITY_APP_DATA_DIR: appDataDir,
+      }),
+      [],
+      undefined,
+      ["antigravity"],
+    );
+    expect(stamps).not.toBeNull();
+    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 3 * MIN, T0 + 6 * MIN]));
+    expect(stamps).not.toContain(T0 - 5 * MIN);
+    expect(stamps).not.toContain(T0 + 30 * MIN);
+    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
+    expect(tb.split?.idle).not.toBeNull();
+  });
+
+  it("chatTimestamps leaves out the times of an unnamed root and sibling worker chats", () => {
+    const dbPath = path.join(tmp(), "opencode.db");
+    const db = new DatabaseSync(dbPath);
+    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+      time_updated integer, data text)`);
+    const insSession = db.prepare(
+      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
+    );
+    const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
+    const sessions: Array<{ id: string; parentId: string | null; mins: number[] }> = [
+      { id: "ses_mgr", parentId: null, mins: [5, 6] },
+      { id: "ses_w1", parentId: "ses_mgr", mins: [1, 3] },
+      { id: "ses_w1_kid", parentId: "ses_w1", mins: [2] },
+      { id: "ses_w2", parentId: "ses_mgr", mins: [8, 9] },
+      { id: "ses_w2_kid", parentId: "ses_w2", mins: [10] },
+    ];
+    let seq = 1;
+    for (const s of sessions) {
+      insSession.run(s.id, s.parentId, T0, T0 + 10_000, T0 + 10_000);
+      for (const m of s.mins) {
+        const time = T0 + m * MIN;
+        insMsg.run(
+          `${s.id}_m${seq}`,
+          s.id,
+          seq,
+          time,
+          time,
+          JSON.stringify({
+            id: `${s.id}_m${seq}`,
+            agent: "build",
+            model: { id: "anthropic/claude-opus-5.5", providerID: "openrouter", variant: "high" },
+            tokens: { input: 10, output: 5, reasoning: 0, cache: { read: 0, write: 0 } },
+            content: [],
+          }),
+        );
+        seq++;
+      }
+    }
+    db.close();
+
+    const stamps = chatTimestamps(
+      T0,
+      T0 + 20 * MIN,
+      { opencodeSessionId: "ses_w1", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_w1")],
+      undefined,
+      ["opencode"],
+    );
+    expect(stamps).not.toBeNull();
+    // The named child chat and its own subagent count.
+    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 3 * MIN]));
+    // The unnamed root and the unnamed sibling (with its subagent) add no stamps.
+    for (const m of [5, 6, 8, 9, 10]) expect(stamps).not.toContain(T0 + m * MIN);
+  });
+
+  it("chatTimestamps returns null for a run that also ran on Cursor", () => {
+    const codexHome = tmp();
+    // A Codex rollout with 3 stamps late in the run window: measurable on its own.
+    writeRollout(codexHome, CXID(4), 12, [14, 16]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const logs: string[] = [];
+    try {
+      const codexOnly = chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { codexThreadId: CXID(4) },
+        [chatFingerprint("codex", CXID(4))],
+        undefined,
+        ["codex"],
+      );
+      expect(codexOnly).not.toBeNull();
+      expect(codexOnly!.length).toBeGreaterThanOrEqual(3);
+
+      // The same run with a Cursor chat is unmeasured: the Cursor stretch would count as idle.
+      expect(
+        chatTimestamps(
+          T0,
+          T0 + 20 * MIN,
+          { codexThreadId: CXID(4) },
+          [chatFingerprint("codex", CXID(4)), chatFingerprint("cursor", "cursor-chat-2")],
+          (m) => logs.push(m),
+          ["codex", "cursor"],
+        ),
+      ).toBeNull();
+      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("chatTimestamps returns null when the closing chat is on Cursor", () => {
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(4), 12, [14, 16]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const logs: string[] = [];
+    try {
+      const src = contextSource({}, { platform: "cursor", id: "cursor-chat-2" });
+      expect(
+        chatTimestamps(
+          T0,
+          T0 + 20 * MIN,
+          { ...src, codexThreadId: CXID(4) },
+          [chatFingerprint("codex", CXID(4))],
+          (m) => logs.push(m),
+          ["codex"],
+        ),
+      ).toBeNull();
+      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
   it("populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied", () => {
     const rows: Row[] = [
       { type: "workflow-started", workflow: "build", at: isoAt(0) },
@@ -4886,7 +5272,38 @@ describe("five-way time split helpers in run-facts", () => {
     expect(validate(outcomeRow)).toEqual({ ok: true });
   });
 
-  it("claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
+  it("chatTimestamps returns null when a subagent chat of a single-host run cannot be read", () => {
+    const SID = "33333333-4444-5555-6666-777777777777";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-sub-unreadable");
+    const sub = path.join(proj, SID, "subagents");
+    fs.mkdirSync(sub, { recursive: true });
+    const msg = (min: number, role: "user" | "assistant") =>
+      JSON.stringify({
+        type: role,
+        timestamp: isoAt(min),
+        message: { role, content: [{ type: "text", text: "ok" }] },
+      });
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      [msg(1, "user"), msg(2, "assistant"), msg(15, "assistant")].join("\n") + "\n",
+    );
+    const subFile = path.join(sub, "agent-1.jsonl");
+    fs.writeFileSync(
+      subFile,
+      [msg(5, "user"), msg(8, "assistant"), msg(11, "assistant")].join("\n") + "\n",
+    );
+    fs.chmodSync(subFile, 0o000);
+    let stamps: number[] | null;
+    try {
+      stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
+    } finally {
+      fs.chmodSync(subFile, 0o644);
+    }
+    expect(stamps).toBeNull();
+  });
+
+  it("chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
     const SID = "22222222-3333-4444-5555-666666666666";
 
     // Case 1: unreadable transcript file (0o000)
@@ -4905,7 +5322,7 @@ describe("five-way time split helpers in run-facts", () => {
     fs.chmodSync(unreadableFile, 0o000);
     let unreadableStamps: number[] | null;
     try {
-      unreadableStamps = claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      unreadableStamps = chatTimestamps(T0, T0 + 20 * MIN, {
# 12 more lines of .bkit/core/engine/commands/workflow/run-facts.test.ts not shown

### .opencode/plugin/bkit-guardrails.js
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 86c76218f..db422f883 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -4,10 +4,12 @@
 // allowlist are refused once, a private-key file every time) and before every terminal
 // command (`shell` in v2, `bash` before v2), and evaluates the
 // tiers through `classifyShell` using the shared quote-aware parser (`shell-lex.js`,
-// `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
+// `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`). Deny-tier and
 // production-tier commands throw every time; a refuse-once command throws on its first call
 // and its identical retry in the same session runs, through the hold-once store
-// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`).
+// (`antigravity-hook.js`) and the private retry log (`guardrails-retry.js`). A shell edit
+// is held once the same way, carrying the shell-edit notice and the per-file authoring
+// checklist (`gateguard-engine.js`), and its identical retry runs.
 //
 // CONTRACT — do not regress:
 //   - REFUSE BY THROWING: the before-execute hook is block-or-allow (return = allow,
@@ -30,6 +32,17 @@ import * as crypto from "node:crypto";
 
 const require = createRequire(import.meta.url);
 
+// The repository this plugin file sits in, when it is installed at `<root>/.opencode/plugin/`;
+// undefined for any other location. A detached OpenCode server's own `process.cwd()` is not
+// the repository, so this is the root when no directory arrives with the call.
+const PLUGIN_PROJECT_ROOT = (() => {
+  const dir =
+    import.meta.dirname ?? path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
+  return path.basename(dir) === "plugin" && path.basename(path.dirname(dir)) === ".opencode"
+    ? path.resolve(dir, "..", "..")
+    : undefined;
+})();
+
 // opencode terminal tool names: `shell` in v2, `bash` before v2.
 const SHELL_TOOLS = new Set(["shell", "bash"]);
 
@@ -87,6 +100,12 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
+      if (v.id === "decisions-apply-owner") {
+        return {
+          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2990,7 +3009,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3258,6 +3277,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3269,14 +3302,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4070,6 +4096,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4082,15 +4352,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4129,12 +4407,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -4205,6 +4507,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5005,20 +5310,20 @@ if (typeof lexShell !== "function") {
 }
 
 /** The refusal text for a `read` of a private-key file (every time) or an env file (once), else null. */
-function guardRead(input, sessionID) {
-  const v = classifyRead(input.filePath);
+function guardRead(input, sessionID, root) {
+  const v = classifyRead(input.path ?? input.filePath ?? input.file_path);
   if (!v) return null;
   const read = readVerdict(v, "opencode", {
-    hookCtx: hookContext({}),
+    hookCtx: hookContext({ cwd: root }),
     session: sessionID,
   });
   return read.allow ? null : read.reason;
 }
 
 /** The refusal text for the first `webfetch` of a host off the network allowlist, else null. */
-function guardFetch(input, sessionID) {
+function guardFetch(input, sessionID, root) {
   const url = String(input.url || "");
-  const ctx = withGuardContext(hookContext({}));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const cmds = [{ program: "curl", words: ["curl", url] }];
   if (curlWgetHostAllowed(cmds, ctx.dirs)) return null;
   const v = {
@@ -5036,12 +5341,12 @@ function guardFetch(input, sessionID) {
   const held = holdOrRetry(
     "guardrails",
     sessionID,
-    JSON.stringify([process.cwd(), command]),
+    JSON.stringify([root, command]),
     advice.text,
     {
       host: "opencode",
       session: sessionID,
-      cwd: process.cwd(),
+      cwd: root,
       fid: ctx.guard.fid,
       rule: v.id,
       command,
@@ -5056,18 +5361,20 @@ function guardFetch(input, sessionID) {
  * for a command `classifyShell` blocks or holds once (a shell edit included), a `read` or
  * `webfetch` it refuses, or null when allowed.
  */
-function bkitGuardrails(toolName, args, sessionID) {
+function bkitGuardrails(toolName, args, sessionID, projectRoot) {
   const input = args && typeof args === "object" ? args : null;
   if (!input) return null;
-  if (toolName === "read") return guardRead(input, sessionID);
-  if (toolName === "webfetch") return guardFetch(input, sessionID);
+  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
+  const given = typeof projectRoot === "string" && projectRoot ? projectRoot : undefined;
+  const root = path.resolve(workdir ?? given ?? PLUGIN_PROJECT_ROOT ?? process.cwd());
+  if (toolName === "read") return guardRead(input, sessionID, root);
+  if (toolName === "webfetch") return guardFetch(input, sessionID, root);
   if (!SHELL_TOOLS.has(toolName)) return null;
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
   const c = cmd.trim();
   if (!c) return null;
-  const workdir = typeof input.workdir === "string" && input.workdir ? input.workdir : undefined;
-  const ctx = withGuardContext(hookContext({ cwd: workdir }));
+  const ctx = withGuardContext(hookContext({ cwd: root }));
   const v = classifyShell(c, "opencode", ctx);
   if (!v) return null;
   const advice = composeAdvice(v, "opencode", ADVICE_BUDGETS.opencode, {
@@ -5077,7 +5384,7 @@ function bkitGuardrails(toolName, args, sessionID) {
     reserve: adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.opencode.unit),
   });
   if (v.tier === "deny") return advice.text;
-  const dir = workdir ? path.resolve(workdir) : process.cwd();
+  const dir = root;
# 55 more lines of .opencode/plugin/bkit-guardrails.js not shown

### .codex/hooks/bkit-guardrails.cjs
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index fc8949649..fb2b38bc4 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -92,6 +92,12 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
+      if (v.id === "decisions-apply-owner") {
+        return {
+          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2995,7 +3001,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3263,6 +3269,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3274,14 +3294,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4075,6 +4088,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4087,15 +4344,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4134,12 +4399,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -4210,6 +4499,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5014,6 +5306,57 @@ function decideShell(cmd, hookCtx, session) {
   return ask(advice.text);
 }
 
+/** Bytes per read, and the most bytes read, when looking for the latest turn of a session log. */
+const SESSION_LOG_CHUNK = 256 * 1024;
+const SESSION_LOG_LIMIT = 64 * 1024 * 1024;
+
+/** The approvals reviewer in one session-log row; undefined when the row is no `turn_context`. */
+function rowReviewer(bytes) {
+  if (!bytes.includes('"turn_context"')) return undefined;
+  const row = JSON.parse(bytes.toString("utf-8"));
+  if (!row || row.type !== "turn_context") return undefined;
+  return (row.payload && row.payload.approvals_reviewer) || null;
+}
+
+/**
+ * Who approves in the current turn, from the session log at `file` (one JSON row per line): the
+ * `approvals_reviewer` of its last `turn_context` row, read backwards from the end of the file.
+ * Null when the log cannot be read, or its last turn cannot be found or parsed.
+ */
+function latestReviewer(file) {
+  if (typeof file !== "string" || file === "") return null;
+  let fd = null;
+  try {
+    fd = fs.openSync(file, "r");
+    let end = fs.fstatSync(fd).size;
+    const floor = Math.max(0, end - SESSION_LOG_LIMIT);
+    // the pieces already read of the row that starts before `end`
+    let rest = [];
+    while (end > floor) {
+      const start = Math.max(floor, end - SESSION_LOG_CHUNK);
+      const chunk = Buffer.alloc(end - start);
+      if (fs.readSync(fd, chunk, 0, chunk.length, start) !== chunk.length) return null;
+      let to = chunk.length;
+      while (to > 0) {
+        const newline = chunk.lastIndexOf(10, to - 1);
+        if (newline < 0) break;
+        const found = rowReviewer(Buffer.concat([chunk.subarray(newline + 1, to), ...rest]));
+        if (found !== undefined) return found;
+        rest = [];
+        to = newline;
+      }
+      rest.unshift(chunk.subarray(0, to));
+      end = start;
+    }
+    return (floor === 0 && rowReviewer(Buffer.concat(rest))) || null;
+  } catch {
+    // an unreadable log names no reviewer
+    return null;
+  } finally {
+    if (fd !== null) fs.closeSync(fd);
+  }
+}
+
 /**
  * Entry point — pure. Takes the parsed hook payload, returns
  * `{ verdict: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
@@ -5032,7 +5375,11 @@ function bkitGuardrails(payload) {
   // Codex passes the command as a string, or as an argv array for some shells.
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
-  const decision = decideShell(cmd, hookContext(payload), payload.session_id);
+  const ctx = {
+    ...hookContext(payload),
+    approvalsReviewer: () => latestReviewer(payload.transcript_path),
+  };
+  const decision = decideShell(cmd, ctx, payload.session_id);
   return decision.verdict === "allow" ? null : decision;
 }
 

### .agents/skills/hook-development/references/migration.md
diff --git a/.agents/skills/hook-development/references/migration.md b/.agents/skills/hook-development/references/migration.md
new file mode 100644
index 000000000..587cae37e
--- /dev/null
+++ b/.agents/skills/hook-development/references/migration.md
@@ -0,0 +1,369 @@
+# Migrating from Basic to Advanced Hooks
+
+This guide shows how to migrate from basic command hooks to advanced prompt-based hooks for better maintainability and flexibility.
+
+## Why Migrate?
+
+Prompt-based hooks offer several advantages:
+
+- **Natural language reasoning**: LLM understands context and intent
+- **Better edge case handling**: Adapts to unexpected scenarios
+- **No bash scripting required**: Simpler to write and maintain
+- **More flexible validation**: Can handle complex logic without coding
+
+## Migration Example: Bash Command Validation
+
+### Before (Basic Command Hook)
+
+**Configuration:**
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash validate-bash.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Script (validate-bash.sh):**
+```bash
+#!/bin/bash
+input=$(cat)
+command=$(echo "$input" | jq -r '.tool_input.command')
+
+# Hard-coded validation logic
+if [[ "$command" == *"rm -rf"* ]]; then
+  echo "Dangerous command detected" >&2
+  exit 2
+fi
+```
+
+**Problems:**
+- Only checks for exact "rm -rf" pattern
+- Doesn't catch variations like `rm -fr` or `rm -r -f`
+- Misses other dangerous commands (`dd`, `mkfs`, etc.)
+- No context awareness
+- Requires bash scripting knowledge
+
+### After (Advanced Prompt Hook)
+
+**Configuration:**
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Command: $TOOL_INPUT.command. Analyze for: 1) Destructive operations (rm -rf, dd, mkfs, etc) 2) Privilege escalation (sudo) 3) Network operations without user consent. Return 'approve' or 'deny' with explanation.",
+          "timeout": 15
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Benefits:**
+- Catches all variations and patterns
+- Understands intent, not just literal strings
+- No script file needed
+- Easy to extend with new criteria
+- Context-aware decisions
+- Natural language explanation in denial
+
+## Migration Example: File Write Validation
+
+### Before (Basic Command Hook)
+
+**Configuration:**
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash validate-write.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Script (validate-write.sh):**
+```bash
+#!/bin/bash
+input=$(cat)
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+
+# Check for path traversal
+if [[ "$file_path" == *".."* ]]; then
+  echo '{"decision": "deny", "reason": "Path traversal detected"}' >&2
+  exit 2
+fi
+
+# Check for system paths
+if [[ "$file_path" == "/etc/"* ]] || [[ "$file_path" == "/sys/"* ]]; then
+  echo '{"decision": "deny", "reason": "System file"}' >&2
+  exit 2
+fi
+```
+
+**Problems:**
+- Hard-coded path patterns
+- Doesn't understand symlinks
+- Missing edge cases (e.g., `/etc` vs `/etc/`)
+- No consideration of file content
+
+### After (Advanced Prompt Hook)
+
+**Configuration:**
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "File path: $TOOL_INPUT.file_path. Content preview: $TOOL_INPUT.content (first 200 chars). Verify: 1) Not system directories (/etc, /sys, /usr) 2) Not credentials (.env, tokens, secrets) 3) No path traversal 4) Content doesn't expose secrets. Return 'approve' or 'deny'."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Benefits:**
+- Context-aware (considers content too)
+- Handles symlinks and edge cases
+- Natural understanding of "system directories"
+- Can detect secrets in content
+- Easy to extend criteria
+
+## When to Keep Command Hooks
+
+Command hooks still have their place:
+
+### 1. Deterministic Performance Checks
+
+```bash
+#!/bin/bash
+# Check file size quickly
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+size=$(stat -f%z "$file_path" 2>/dev/null || stat -c%s "$file_path" 2>/dev/null)
+
+if [ "$size" -gt 10000000 ]; then
+  echo '{"decision": "deny", "reason": "File too large"}' >&2
+  exit 2
+fi
+```
+
+**Use command hooks when:** Validation is purely mathematical or deterministic.
+
+### 2. External Tool Integration
+
+```bash
+#!/bin/bash
+# Run security scanner
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+scan_result=$(security-scanner "$file_path")
+
+if [ "$?" -ne 0 ]; then
+  echo "Security scan failed: $scan_result" >&2
+  exit 2
+fi
+```
+
+**Use command hooks when:** Integrating with external tools that provide yes/no answers.
+
+### 3. Very Fast Checks (< 50ms)
+
+```bash
+#!/bin/bash
+# Quick regex check
+command=$(echo "$input" | jq -r '.tool_input.command')
+
+if [[ "$command" =~ ^(ls|pwd|echo)$ ]]; then
+  exit 0  # Safe commands
+fi
+```
+
+**Use command hooks when:** Performance is critical and logic is simple.
+
+## Hybrid Approach
+
+Combine both for multi-stage validation:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/quick-check.sh",
+          "timeout": 5
+        },
+        {
+          "type": "prompt",
+          "prompt": "Deep analysis of bash command: $TOOL_INPUT",
+          "timeout": 15
+        }
+      ]
+    }
+  ]
+}
+```
+
+The command hook does fast deterministic checks, while the prompt hook handles complex reasoning.
+
+## Migration Checklist
+
+When migrating hooks:
+
+- [ ] Identify the validation logic in the command hook
+- [ ] Convert hard-coded patterns to natural language criteria
+- [ ] Test with edge cases the old hook missed
+- [ ] Verify LLM understands the intent
+- [ ] Set appropriate timeout (usually 15-30s for prompt hooks)
+- [ ] Document the new hook in README
+- [ ] Remove or archive old script files
+
+## Migration Tips
+
+1. **Start with one hook**: Don't migrate everything at once
+2. **Test thoroughly**: Verify prompt hook catches what command hook caught
+3. **Look for improvements**: Use migration as opportunity to enhance validation
+4. **Keep scripts for reference**: Archive old scripts in case you need to reference the logic
+5. **Document reasoning**: Explain why prompt hook is better in README
+
+## Complete Migration Example
+
+### Original Plugin Structure
+
+```
+my-plugin/
+├── .claude-plugin/plugin.json
+├── hooks/hooks.json
+└── scripts/
+    ├── validate-bash.sh
+    ├── validate-write.sh
+    └── check-tests.sh
+```
+
+### After Migration
+
+```
+my-plugin/
+├── .claude-plugin/plugin.json
+├── hooks/hooks.json      # Now uses prompt hooks
+└── scripts/              # Archive or delete
+    └── archive/
+        ├── validate-bash.sh
+        ├── validate-write.sh
+        └── check-tests.sh
+```
+
+### Updated hooks.json
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate bash command safety: destructive ops, privilege escalation, network access"
+        }
+      ]
+    },
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate file write safety: system paths, credentials, path traversal, content secrets"
+        }
+      ]
+    }
+  ],
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Verify tests were run if code was modified"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Result:** Simpler, more maintainable, more powerful.
+
+## Common Migration Patterns
+
+### Pattern: String Contains → Natural Language
+
+**Before:**
+```bash
+if [[ "$command" == *"sudo"* ]]; then
+  echo "Privilege escalation" >&2
+  exit 2
+fi
+```
+
+**After:**
+```
+"Check for privilege escalation (sudo, su, etc)"
+```
+
+### Pattern: Regex → Intent
+
+**Before:**
+```bash
+if [[ "$file" =~ \.(env|secret|key|token)$ ]]; then
+  echo "Credential file" >&2
+  exit 2
+fi
+```
+
+**After:**
+```
+"Verify not writing to credential files (.env, secrets, keys, tokens)"
+```
+
+### Pattern: Multiple Conditions → Criteria List
+
+**Before:**
+```bash
+if [ condition1 ] || [ condition2 ] || [ condition3 ]; then
+  echo "Invalid" >&2
+  exit 2
+fi
+```
+
+**After:**
+```
+"Check: 1) condition1 2) condition2 3) condition3. Deny if any fail."
+```
+
+## Conclusion
+
+Migrating to prompt-based hooks makes plugins more maintainable, flexible, and powerful. Reserve command hooks for deterministic checks and external tool integration.

### .agents/skills/hook-development/references/patterns.md
diff --git a/.agents/skills/hook-development/references/patterns.md b/.agents/skills/hook-development/references/patterns.md
new file mode 100644
index 000000000..447538654
--- /dev/null
+++ b/.agents/skills/hook-development/references/patterns.md
@@ -0,0 +1,346 @@
+# Common Hook Patterns
+
+This reference provides common, proven patterns for implementing Claude Code hooks. Use these patterns as starting points for typical hook use cases.
+
+## Pattern 1: Security Validation
+
+Block dangerous file writes using prompt-based hooks:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "File path: $TOOL_INPUT.file_path. Verify: 1) Not in /etc or system directories 2) Not .env or credentials 3) Path doesn't contain '..' traversal. Return 'approve' or 'deny'."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** Preventing writes to sensitive files or system directories.
+
+## Pattern 2: Test Enforcement
+
+Ensure tests run before stopping:
+
+```json
+{
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Review transcript. If code was modified (Write/Edit tools used), verify tests were executed. If no tests were run, block with reason 'Tests must be run after code changes'."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** Enforcing quality standards and preventing incomplete work.
+
+## Pattern 3: Context Loading
+
+Load project-specific context at session start:
+
+```json
+{
+  "SessionStart": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/load-context.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Example script (load-context.sh):**
+```bash
+#!/bin/bash
+cd "$CLAUDE_PROJECT_DIR" || exit 1
+
+# Detect project type
+if [ -f "package.json" ]; then
+  echo "📦 Node.js project detected"
+  echo "export PROJECT_TYPE=nodejs" >> "$CLAUDE_ENV_FILE"
+elif [ -f "Cargo.toml" ]; then
+  echo "🦀 Rust project detected"
+  echo "export PROJECT_TYPE=rust" >> "$CLAUDE_ENV_FILE"
+fi
+```
+
+**Use for:** Automatically detecting and configuring project-specific settings.
+
+## Pattern 4: Notification Logging
+
+Log all notifications for audit or analysis:
+
+```json
+{
+  "Notification": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/log-notification.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** Tracking user notifications or integration with external logging systems.
+
+## Pattern 5: MCP Tool Monitoring
+
+Monitor and validate MCP tool usage:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "mcp__.*__delete.*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Deletion operation detected. Verify: Is this deletion intentional? Can it be undone? Are there backups? Return 'approve' only if safe."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** Protecting against destructive MCP operations.
+
+## Pattern 6: Build Verification
+
+Ensure project builds after code changes:
+
+```json
+{
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Check if code was modified. If Write/Edit tools were used, verify the project was built (npm run build, cargo build, etc). If not built, block and request build."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** Catching build errors before committing or stopping work.
+
+## Pattern 7: Permission Confirmation
+
+Ask user before dangerous operations:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Command: $TOOL_INPUT.command. If command contains 'rm', 'delete', 'drop', or other destructive operations, return 'ask' to confirm with user. Otherwise 'approve'."
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Use for:** User confirmation on potentially destructive commands.
+
+## Pattern 8: Code Quality Checks
+
+Run linters or formatters on file edits:
+
+```json
+{
+  "PostToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/check-quality.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+**Example script (check-quality.sh):**
+```bash
+#!/bin/bash
+input=$(cat)
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+
+# Run linter if applicable
+if [[ "$file_path" == *.js ]] || [[ "$file_path" == *.ts ]]; then
+  npx eslint "$file_path" 2>&1 || true
+fi
+```
+
+**Use for:** Automatic code quality enforcement.
+
+## Pattern Combinations
+
+Combine multiple patterns for comprehensive protection:
+
+```json
+{
+  "PreToolUse": [
+    {
+      "matcher": "Write|Edit",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate file write safety"
+        }
+      ]
+    },
+    {
+      "matcher": "Bash",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Validate bash command safety"
+        }
+      ]
+    }
+  ],
+  "Stop": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "prompt",
+          "prompt": "Verify tests run and build succeeded"
+        }
+      ]
+    }
+  ],
+  "SessionStart": [
+    {
+      "matcher": "*",
+      "hooks": [
+        {
+          "type": "command",
+          "command": "bash ${CLAUDE_PLUGIN_ROOT}/scripts/load-context.sh"
+        }
+      ]
+    }
+  ]
+}
+```
+
+This provides multi-layered protection and automation.
+
+## Pattern 9: Temporarily Active Hooks
+
+Create hooks that only run when explicitly enabled via flag files:
+
+```bash
+#!/bin/bash
+# Hook only active when flag file exists
+FLAG_FILE="$CLAUDE_PROJECT_DIR/.enable-security-scan"
+
+if [ ! -f "$FLAG_FILE" ]; then
+  # Quick exit when disabled
+  exit 0
+fi
+
+# Flag present, run validation
+input=$(cat)
+file_path=$(echo "$input" | jq -r '.tool_input.file_path')
+
+# Run security scan
+security-scanner "$file_path"
+```
+
+**Activation:**
+```bash
+# Enable the hook
+touch .enable-security-scan
+
+# Disable the hook
+rm .enable-security-scan
+```
+
+**Use for:**
+- Temporary debugging hooks
+- Feature flags for development
+- Project-specific validation that's opt-in
+- Performance-intensive checks only when needed
+
+**Note:** Must restart Claude Code after creating/removing flag files for hooks to recognize changes.
+
+## Pattern 10: Configuration-Driven Hooks
+
+Use JSON configuration to control hook behavior:
+
+```bash
+#!/bin/bash
+CONFIG_FILE="$CLAUDE_PROJECT_DIR/.claude/my-plugin.local.json"
+
+# Read configuration
+if [ -f "$CONFIG_FILE" ]; then
+  strict_mode=$(jq -r '.strictMode // false' "$CONFIG_FILE")
+  max_file_size=$(jq -r '.maxFileSize // 1000000' "$CONFIG_FILE")
+else
+  # Defaults
+  strict_mode=false
+  max_file_size=1000000
+fi
+
+# Skip if not in strict mode
+if [ "$strict_mode" != "true" ]; then
+  exit 0
+fi
+
+# Apply configured limits
+input=$(cat)
+file_size=$(echo "$input" | jq -r '.tool_input.content | length')
+
+if [ "$file_size" -gt "$max_file_size" ]; then
+  echo '{"decision": "deny", "reason": "File exceeds configured size limit"}' >&2
+  exit 2
+fi
+```
+
+**Configuration file (.claude/my-plugin.local.json):**
+```json
+{
+  "strictMode": true,
+  "maxFileSize": 500000,
+  "allowedPaths": ["/tmp", "/home/user/projects"]
+}
+```
+
+**Use for:**
+- User-configurable hook behavior
+- Per-project settings
+- Team-specific rules
+- Dynamic validation criteria

### .bkit/core/engine/audits/workflows/workflow-shape.test.ts
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 6ca4e309c..e72717962 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -34,20 +34,33 @@ it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-dec
     expect(body).not.toMatch(
       /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
     );
-    expect(body).not.toMatch(
+    const routing = body.slice(body.lastIndexOf('"{BKIT}" loops next'));
+    expect(routing).toContain("Route on `LOOP_NEXT`:");
+    expect(routing).not.toMatch(
       /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
     );
+    expect(body).toContain("Code failure: `NEXT_STEP` = `/bkit-debug {FID}`");
   }
+  const verify = stepBody(text, /Step 8 —/);
+  expect(verify).toMatch(/\*\*If\*\* `VERIFY_VERDICT` = PASS → list the plan's groups/);
+  expect(verify).toContain("tests plan-check");
+  expect(verify.indexOf("tests plan-check")).toBeLessThan(verify.indexOf("loops next"));
+  expect(verify).toContain("printed `groups` hold a group numbered above `GROUP`");
   const fixes = stepBody(text, /Step 9 —/);
   expect(fixes).toContain("--step=build-plan-gaps-remediate ");
   expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
   expect(fixes).toContain("--number=9");
   expect(fixes).toContain('--who="{HELPER_WHO}"');
-  expect(fixes).toContain("Code failure: NEXT_STEP");
-  expect(fixes).toContain("APPROVED_SENSITIVE");
+  expect(fixes.match(/steps finish[^\n]*--number=9/g)).toHaveLength(2);
   expect(fixes).toMatch(
     /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
   );
+  const failureFix = stepBody(text, /Step 14 —/);
+  expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
+  expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
+  expect(failureFix).toContain("owner-answered `Fix now` `Sensitive files`");
+  expect(failureFix).toContain("build-decision-{RUN}-*.md");
+  expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
 });
 
 it("Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1", () => {
@@ -778,14 +791,17 @@ describe("resume facts", () => {
 
   it("a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route", () => {
     const pause = section(workflow("build"), /Decision Pause/);
-    const jump = pause.slice(pause.indexOf("Go to Step `ROUTE_NUMBER`"), pause.indexOf("\n7. "));
+    const jump = pause.slice(
+      pause.indexOf("Clear `PAUSE_LOOP` before following the printed route"),
+      pause.indexOf("\n7. "),
+    );
     const lines = jump.split("\n");
     const verify = lines.find((line) => /`rerunFrom` = `verify`/.test(line))!;
     const holistic = lines.find((line) => /`rerunFrom` = `holistic`/.test(line))!;
     expect(verify).toContain("Pending takeovers");
-    expect(verify).toMatch(/`VERIFY_VERDICT` = PASS[^\n]*Step 8 sub-step 7/);
+    expect(verify).toMatch(/`gateRerun` = true[^\n]*Step 8 sub-step 7/);
     expect(holistic).toContain("Pending takeovers");
-    expect(holistic).toMatch(/`HOLISTIC_VERDICT` = PASS[^\n]*Step 10 sub-step 4/);
+    expect(holistic).toMatch(/`gateRerun` = true[^\n]*Step 10 sub-step 4/);
     expect(jump).toMatch(/\*\*Else\*\* → the printed step and sub-step/);
     const resume = bulletBlock(workflow("build"), "Resume");
     expect(resume).toContain("`--rerun` added");
@@ -1364,7 +1380,8 @@ describe("build", () => {
       ["build-close-workflow", "build-create-pr"],
       ["build-group-gate", "build-plan-verify"],
       ["build-group-start", "build-plan-tasks", "build-plan-tests"],
-      ["build-holistic-gate", "build-plan-gaps-remediate-holistic", "build-plan-verify-holistic"],
+      ["build-holistic-gate", "build-plan-verify-holistic"],
+      ["build-plan-gaps-remediate", "build-plan-gaps-remediate-holistic"],
     ]);
     // Each finish line posts the number and title of its own table row.
     expect(commentNumberProblems(build)).toEqual([]);
@@ -1497,20 +1514,18 @@ describe("build", () => {
       ["Step 8", step8],
       ["Step 12", step12],
     ] as const) {
-      expect(text, name).toMatch(/exit 1[^\n]*\*\*Decision Pause\*\*/);
+      expect(text, name).toMatch(/`LOOP_NEXT` = pause → \*\*Decision Pause\*\*/);
       expect(text.lastIndexOf("**Decision Pause**"), name).toBeGreaterThan(
-        text.indexOf("counters route"),
+        text.indexOf("loops next"),
       );
     }
   });
 
   it("a green re-run gate continues without asking", () => {
     const step8 = stepBody(build, /Step 8 — Plan Verify/);
-    expect(step8).toMatch(
-      /`VERIFY_VERDICT` = PASS \*\*and\*\* `GATE_VERDICT` != FAIL → Step 7 without asking/,
-    );
+    expect(step8).toContain("**If** `LOOP_NEXT` = continue → Step 7 without asking.");
     expect(section(build, /Step 12 — Run Tests/)).toContain(
-      "**If** `TEST_VERDICT` = PASS → Step 15.",
+      "**If** `LOOP_NEXT` = continue → Step 15.",
     );
   });
 
@@ -1551,29 +1566,30 @@ describe("build", () => {
 
   it("a red holistic gate routes to the holistic fix round with a Holistic gate Context line", () => {
     const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
-    // Step 11 is reached only with no red holistic gate.
+    // Step 11 is reached only on the engine's `continue`, which a red holistic gate never gets.
     const toStep11 = step10.split("\n").filter((l) => l.includes("→ Step 11"));
     expect(toStep11.length).toBeGreaterThan(0);
-    for (const l of toStep11) expect(l, l).toContain("`GATE_VERDICT` != FAIL");
-    // A red gate goes to the round count, however the verify came out.
-    expect(step10).toMatch(/\*\*If\*\* `GATE_VERDICT` = FAIL[^\n]*→ sub-step \d+/);
-    expect(step10).toContain("**If** `GATE_VERDICT` = FAIL → add `Holistic gate`:");
-    expect(step10.indexOf("add `Holistic gate`")).toBeGreaterThan(
-      step10.indexOf("counters route --name=HOLISTIC_ATTEMPT"),
+    for (const l of toStep11) expect(l, l).toContain("`LOOP_NEXT` = continue");
+    // A red gate goes to the fix round, however the verify came out.
+    expect(step10).toContain("**If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.");
+    const step9 = stepBody(workflow("build"), /Step 9 — Plan Gaps Remediate/);
+    expect(step9).toContain(
+      "With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic.",
     );
+    expect(step9.indexOf("`Holistic gate`")).toBeGreaterThan(step9.indexOf("loops next"));
   });
 
   it("a holistic pause with a red gate asks the loop question and never routes continue", () => {
     const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
-    // A used-up limit pauses with the loop question.
-    expect(step10).toMatch(/\*\*If\*\* exit 1 → `PAUSE_LOOP` = `holistic`/);
-    // A no-progress round after a red gate pauses with the loop question too.
-    const noProgress = step10.slice(step10.lastIndexOf("branches scan-diff"));
-    expect(noProgress).toMatch(/`GATE_VERDICT` = FAIL[^\n]*`PAUSE_LOOP` = `holistic`/);
+    // A used-up limit or a no-progress round pauses with the loop the engine names.
+    expect(step10).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
+    expect(workflow("build")).toContain("`pauseLoop` as `PAUSE_LOOP`");
+    const route = step10.slice(step10.lastIndexOf("loops next"));
+    expect(route).toContain("`LOOP_NEXT` = pause");
     // Step 10 sets no route of its own; the pause's continue route is the engine's.
     expect(step10).not.toContain("`DECISION_ROUTE`");
     const pause = section(build, /Decision Pause/);
-    expect(pause).toMatch(/--base-check="\{OUTBOX\}\/base-check\.json"` \(base check ran\)/);
+    expect(pause).toMatch(/--base-check="\{OUTBOX\}\/base-check\.json"` when the base check ran/);
     expect(pause).toMatch(/decisions route --file=[\s\S]*`DECISION_ROUTE`/);
   });
 
@@ -1604,12 +1620,11 @@ describe("build", () => {
 
   it("a no-progress round after a red gate pauses with the loop question", () => {
     const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
-    const route = step9.slice(step9.indexOf("5. Check that the attempt changed source files"));
-    expect(route).toContain("`GATE_VERDICT` = FAIL");
-    expect(route).toContain("`PAUSE_LOOP` = `verify`");
-    expect(route.indexOf("`PAUSE_LOOP` = `verify`")).toBeLessThan(
-      route.indexOf("**Decision Pause**"),
-    );
+    const route = step9.slice(step9.indexOf("5. Route the completed fix"));
+    expect(route).toContain('loops next --file="{STATUS}" --workflow=build --loop={LOOP}');
+    expect(route).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
+    expect(route.indexOf("per § Loop output")).toBeLessThan(route.indexOf("**Decision Pause**"));
+    expect(workflow("build")).toContain("`pauseLoop` as `PAUSE_LOOP`");
   });
 
   it("a failing gate or suite test is never a pause item", () => {
@@ -1954,6 +1969,16 @@ const repeatRouteSites = (name: string): Array<{ name: string; hold: string; con
 
 describe("status route repeatTests", () => {
   it("status route is used at all four fix-loop repeatTests sites without --require=strategy", () => {
+    const build = workflow("build");
+    expect(
+      commandLines(build, "status route").filter((l) => /--step=build-(plan-gaps|failure)/.test(l)),
+    ).toEqual([]);
+    // Build's three fix-loop sites read the round through `loops next`, with no strategy label.
+    const loopReads = commandLines(build, "loops next").filter((l) =>
+      /--loop=(\{LOOP\}|tests)/.test(l),
+    );
+    expect(loopReads.length).toBeGreaterThanOrEqual(3);
+    for (const l of loopReads) expect(l).not.toContain("--require=strategy");
     const sites = ["build", "debug", "ship"].flatMap((name) =>
       commandLines(workflow(name), "status route")
         .filter((l) =>
@@ -1966,23 +1991,26 @@ describe("status route repeatTests", () => {
           return /--step=([a-z0-9-]+)/.exec(l)?.[1];
         }),
     );
-    expect(sites.sort()).toEqual([
-      "build-failure-diagnose",
-      "build-plan-gaps-remediate",
-      "build-plan-gaps-remediate-holistic",
-      "debug-failure-diagnose",
-    ]);
+    expect(sites.sort()).toEqual(["debug-failure-diagnose"]);
   });
 
   it("every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context", () => {
-    const sites = ["build", "debug"].flatMap(repeatRouteSites);
-    expect(sites).toHaveLength(4);
+    const sites = ["debug"].flatMap(repeatRouteSites);
+    expect(sites).toHaveLength(1);
     for (const { name, hold, context } of sites) {
       expect(hold, name).toContain("Hold `repeatTests` as `REPEAT_TESTS`.");
       expect(context, name).toContain(
         "**If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`.",
       );
     }
+    // Build holds the engine's `repeatLine` (`Repeat tests: a, b`) and passes it on to its agents.
+    const build = workflow("build");
+    expect(build).toContain("`repeatLine` as `REPEAT_LINE`");
+    for (const heading of [/Step 9 — Plan Gaps Remediate/, /Step 13 — Failure Diagnose/]) {
+      expect(stepBody(build, heading), String(heading)).toContain(
+        "Include nonempty `{REPEAT_LINE}`",
+      );
+    }
   });
 
   it("gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests", () => {
@@ -2159,7 +2187,7 @@ describe("ship", () => {
 
 describe("plan caps", () => {
   // A number written next to tasks, tests, test files or TEST FIRST: the caps are
-  // `bkit.workflows.tasks` settings, so prose names the held value instead.
+  // `bkit.workflows.plan.tasks` settings, so prose names the held value instead.
   const LITERAL_CAP =
     /(?<!Step )\b\d+(?:-\d+)?\s+(?:tasks\b|test files\b|tests\b|`TEST FIRST`|\*\*TEST FIRST\*\*)/;
   const PROMPTS = path.join(REPO_ROOT, ".bkit", "core", "prompts");
@@ -3113,12 +3141,13 @@ describe("input files", () => {
 describe("fix loops ask only when the last round made no progress", () => {
   it("build takes a further test round without asking unless the trend is stuck or worse", () => {
     const step12 = section(workflow("build"), /Step 12 — Run Tests/);
-    expect(commandLines(step12, "counters progress").map((l) => l.trim())).toEqual([
-      '"{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate',
+    // The engine reads the trend and pauses a stuck or worse round; Step 12 follows its route.
+    expect(commandLines(step12, "loops next").map((l) => l.trim())).toEqual([
+      '"{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests',
     ]);
-    expect(step12).toContain("**If** `TEST_TREND` = `stuck` **or** `worse` →");
-    expect(step12).toContain("`PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**");
-    expect(step12).toContain("**Else** → Step 13");
+    expect(commandLines(step12, "counters progress")).toEqual([]);
+    expect(step12).toContain("**If** `LOOP_NEXT` = fix → Step 13.");
+    expect(step12).toContain("**If** `LOOP_NEXT` = pause → **Decision Pause**.");
   });
 
   it("debug takes a further fix or soak attempt without asking unless the engine says askNow", () => {
@@ -3363,8 +3392,8 @@ describe("rendered build planned-test lock", () => {
     expect(renders).toHaveLength(4 * 5);
     for (const { label, body } of renders) {
       const reasks = body.split("\n").filter((line) => /\*\*If\*\* exit 11 →/.test(line));
-      // Tests, execution, group remediation and holistic remediation each handle the refusal.
-      expect(reasks, label).toHaveLength(4);
+      // Tests, execution and the shared group and holistic remediation each handle the refusal.
+      expect(reasks, label).toHaveLength(3);
       for (const [index, line] of reasks.entries()) {
         const context = `${label}: exit 11 route ${index + 1}`;
         expect(line, context).toMatch(/invoke/i);
@@ -3507,31 +3536,32 @@ describe("build gaps-fix source checks", () => {
 
   it("bkit-build gaps-fix source checks measure from the previous step, never HEAD~1", () => {
     expect(build).not.toContain("--base=HEAD~1");
-    const calls = commandLines(build, "branches scan-diff").filter((l) =>
-      l.includes("--since-step"),
-    );
-    expect(calls).toHaveLength(4);
+    // The engine's post-fix check measures from the step before the repair.
+    expect(
+      commandLines(build, "branches scan-diff").filter((l) => l.includes("--since-step")),
+    ).toEqual([]);
     const [step9, step10] = [
       stepBody(build, /Step 9 — /),
       stepBody(build, /Step 10 — Plan Verify Holistic/),
     ];
-    const planFlag = '--paths="^docs/plans/{YYYYMM}/{FID}-plan\\.md$"';
-    const in9 = commandLines(step9, "branches scan-diff");
-    const in10 = commandLines(step10, "branches scan-diff");
+    const in9 = commandLines(step9, "loops next");
     expect(in9).toHaveLength(2);
-    expect(in9[0]).toContain("--since-step=build-plan-gaps-remediate ");
-    expect(in9[0]).toContain('--file="{STATUS}"');
-    expect(in9[0]).toContain("--code");
-    expect(in9[1]).toContain("--since-step=build-plan-gaps-remediate ");
-    expect(in9[1]).toContain('--file="{STATUS}"');
-    expect(in9[1]).toContain(planFlag);
-    expect(in10).toHaveLength(2);
-    expect(in10[0]).toContain("--since-step=build-plan-gaps-remediate-holistic ");
-    expect(in10[0]).toContain('--file="{STATUS}"');
-    expect(in10[0]).toContain("--code");
-    expect(in10[1]).toContain("--since-step=build-plan-gaps-remediate-holistic ");
-    expect(in10[1]).toContain('--file="{STATUS}"');
-    expect(in10[1]).toContain(planFlag);
+    for (const line of in9) expect(line).toContain("--loop={LOOP}");
+    expect(step9.indexOf("5. Route the completed fix")).toBeGreaterThan(
+      step9.indexOf("--step=build-plan-gaps-remediate-holistic"),
+    );
+    const in10 = commandLines(step10, "loops next");
+    expect(in10).toHaveLength(1);
+    expect(in10[0]).toContain("--loop=holistic");
+    expect(step10.indexOf("loops next")).toBeGreaterThan(
+      step10.indexOf("--step=build-holistic-gate"),
+    );
+    const router = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", "engine", "commands", "workflow", "loops.ts"),
+      "utf-8",
+    );
+    expect(router).toContain("stepBase({ cwd: root, file, step: loop.fix })");
+    expect(router).not.toContain("HEAD~1");
   });
 
   it("Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff", () => {
@@ -3560,65 +3590,34 @@ describe("build gaps-fix source checks", () => {
   it("build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0", () => {
     const fakeBkit = [
       "fake_bkit() {",
-      '  case " $* " in',
-      '    *" --code "*) printf "%s\\n" "code" >&2; return "$CODE_RC" ;;',
-      '    *" --paths="*) printf "%s\\n" "paths" >&2; return "$PATHS_RC" ;;',
-      '    *) printf "%s\\n" "unexpected:$*" >&2; return 99 ;;',
-      "  esac",
+      '  printf "%s\\n" "$*" >&2',
+      '  return "$LOOPS_RC"',
       "}",
     ].join("\n");
 
     const cases = [
-      {
-        label: "Step 9",
-        body: stepBody(build, /Step 9 — /),
-        sinceStep: "build-plan-gaps-remediate",
-      },
+      { label: "Step 9", body: stepBody(build, /Step 9 — /), loop: "--loop={LOOP}" },
       {
         label: "Step 10",
         body: stepBody(build, /Step 10 — Plan Verify Holistic/),
-        sinceStep: "build-plan-gaps-remediate-holistic",
+        loop: "--loop=holistic",
       },
     ];
 
-    for (const { label, body, sinceStep } of cases) {
-      const fence = [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
+    for (const { label, body, loop } of cases) {
+      const fences = [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
         .map((m) => m[1]!)
-        .find((b) => b.includes(`--since-step=${sinceStep}`));
-      expect(fence, `${label}: missing scan-diff bash fence`).toBeDefined();
+        .filter((b) => ["loops next", loop].every((text) => b.includes(text)));
+      const fence = fences.at(-1);
+      expect(fence, `${label}: missing loops next bash fence`).toBeDefined();
+      expect(fence, `${label}: no exit or cd in the routing block`).not.toMatch(/\bexit\b|\bcd\b/);
       const rendered = fence!
-        .replaceAll("{WORKTREE_PATH}", os.tmpdir())
         .replaceAll("{BKIT}", "fake_bkit")
         .replaceAll("{STATUS}", "status.jsonl")
-        .replaceAll("{YYYYMM}", "202612")
-        .replaceAll("{FID}", "1216");
-
-      const runStrict = (codeRc: number, pathsRc: number) =>
-        spawnSync("sh", ["-ec", `${fakeBkit}\n${rendered}`], {
-          encoding: "utf8",
-          env: { ...process.env, CODE_RC: String(codeRc), PATHS_RC: String(pathsRc) },
-        });
-
-      const planOnly = runStrict(1, 0);
-      expect(planOnly.status, `${label}: sh -e plan-only fallback status`).toBe(0);
-      expect(planOnly.stderr.trim().split("\n"), `${label}: sh -e plan-only calls`).toEqual([
-        "code",
-        "paths",
-      ]);
-
-      const neither = runStrict(1, 1);
-      expect(neither.status, `${label}: sh -e no-change status`).toBe(1);
-      expect(neither.stderr.trim().split("\n"), `${label}: sh -e no-change calls`).toEqual([
-        "code",
-        "paths",
-      ]);
-
-      const diffFailed = runStrict(23, 0);
-      expect(diffFailed.status, `${label}: sh -e EXIT_DIFF_FAILED status`).toBe(23);
-      expect(
-        diffFailed.stderr.trim().split("\n"),
-        `${label}: sh -e EXIT_DIFF_FAILED calls`,
-      ).toEqual(["code"]);
+        .replaceAll("{OUTBOX}", os.tmpdir())
+        .replaceAll("{GROUP_FLAG}", "--group=1")
+        .replaceAll("{LOOP}", "verify")
+        .replaceAll("{GROUP}", "1");
 
       const wrapperScript = [
         fakeBkit,
@@ -3626,28 +3625,25 @@ describe("build gaps-fix source checks", () => {
         "BLOCK_STATUS=$?",
         'printf "AFTER:%s:%s\\n" "$BLOCK_STATUS" "$(pwd)"',
       ].join("\n");
-      const sourceEdit = spawnSync("sh", ["-c", wrapperScript], {
+      const ran = spawnSync("sh", ["-c", wrapperScript], {
         encoding: "utf8",
-        env: { ...process.env, CODE_RC: "0", PATHS_RC: "1" },
+        env: { ...process.env, LOOPS_RC: "0" },
       });
-      expect(sourceEdit.status, `${label}: cwd wrapper source-edit status`).toBe(0);
-      expect(sourceEdit.stdout, `${label}: cwd wrapper must continue after exit 0`).toMatch(
-        /^AFTER:0:.+/m,
-      );
-      expect(
-        sourceEdit.stderr.trim().split("\n"),
-        `${label}: cwd wrapper source-edit calls`,
-      ).toEqual(["code"]);
+      expect(ran.status, `${label}: wrapper status`).toBe(0);
+      expect(ran.stdout, `${label}: wrapper must continue after exit 0`).toMatch(/^AFTER:0:.+/m);
+      expect(ran.stderr, `${label}: one routing call`).toContain("loops next");
+
+      const strict = spawnSync("sh", ["-ec", `${fakeBkit}\n${rendered}`], {
+        encoding: "utf8",
+        env: { ...process.env, LOOPS_RC: "2" },
+      });
+      expect(strict.status, `${label}: sh -e keeps a router failure`).toBe(2);
     }
   });
 
   it("build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0", () => {
     const cases = [
-      {
-        label: "Step 9",
-        body: stepBody(build, /Step 9 — /),
-        fixedVar: "VERIFY_FIXED",
-      },
+      { label: "Step 9", body: stepBody(build, /Step 9 — /), fixedVar: "VERIFY_FIXED" },
       {
         label: "Step 10",
         body: stepBody(build, /Step 10 — Plan Verify Holistic/),
@@ -3656,17 +3652,15 @@ describe("build gaps-fix source checks", () => {
     ];
 
     for (const { label, body, fixedVar } of cases) {
-      const { hasFirstMatch, failureIdx, fixedZeroIdx } = noProgressRouteOrder(body, fixedVar);
-      expect(hasFirstMatch, `${label}: missing first-match route`).toBe(true);
-      expect(
-        failureIdx,
-        `${label}: must route non-0 and non-1 exits to Failure Path with an explicit If condition`,
-      ).toBeGreaterThanOrEqual(0);
-      expect(fixedZeroIdx, `${label}: missing ${fixedVar} = 0 route`).toBeGreaterThanOrEqual(0);
-      expect(
-        failureIdx,
-        `${label}: non-0/non-1 Failure Path route must precede ${fixedVar} = 0`,
-      ).toBeLessThan(fixedZeroIdx);
+      // The engine reads `Fixed` itself, so the prose holds no Fixed route to order against.
+      expect(body, `${label}: Fixed is the engine's`).not.toContain(fixedVar);
+      const route = body.slice(body.lastIndexOf("loops next"));
+      expect(route, `${label}: missing first-match route`).toContain("Route on `LOOP_NEXT`:");
+      const bullets = route.split("\n").filter((l) => /^\s*- \*\*(?:If|Else)\*\*/.test(l));
+      expect(bullets.at(-1), `${label}: last route is Failure Path`).toMatch(
+        /^\s*- \*\*Else\*\* → \*\*Failure Path\*\*\.$/,
+      );
+      expect(bullets.length, `${label}: continue and pause routes precede it`).toBeGreaterThan(2);
     }
   });
 });
@@ -3699,29 +3693,6 @@ function verifyTickCommittedAtBoundary(
   );
 }
 
-function noProgressRouteOrder(
-  body: string,
-  fixedVar: string,
-): { hasFirstMatch: boolean; failureIdx: number; fixedZeroIdx: number } {
-  const scanAt = body.lastIndexOf("branches scan-diff");
-  if (scanAt < 0) return { hasFirstMatch: false, failureIdx: -1, fixedZeroIdx: -1 };
-  const afterScan = body.slice(scanAt);
-  const gateAt = afterScan.indexOf("### 🔒 Gate");
-  const route = gateAt === -1 ? afterScan : afterScan.slice(0, gateAt);
-  const bullets = route.split("\n").filter((l) => /^\s*- \*\*(?:If|Else)\*\*/.test(l));
-  const failureIdx = bullets.findIndex(
-    (l) =>
-      l.includes("**Failure Path**") &&
-      /\*\*If\*\*[^\n]*exit[^\n]*(?:>=?\s*2|not\s+0|!=?\s*0|neither\s+0|other\s+than\s+0)/i.test(l),
-  );
-  const fixedZeroIdx = bullets.findIndex((l) => new RegExp(`\`${fixedVar}\`\\s*=\\s*0`).test(l));
-  return {
-    hasFirstMatch: route.includes("Route — first match wins:"),
-    failureIdx,
-    fixedZeroIdx,
-  };
-}
-
 describe("Owner Answers comment posts", () => {
   const statusFlag = '--file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"';
 
@@ -3890,12 +3861,12 @@ describe("Decision Pause routing and Debug loop questions live in the engine", (
     expect(build).not.toContain("--source-changed");
     // The route the engine prints is held, and the gate re-run jumps keep their PASS holds.
     expect(pause).toMatch(/`DECISION_ROUTE`/);
+    expect(pause).toMatch(/`gateRerun` = true[^\n]*`rerunFrom` = `verify`[^\n]*Step 8 sub-step 7/);
     expect(pause).toMatch(
-      /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 7)|(?:sub-step 7)[^\n]*`VERIFY_VERDICT` = `?PASS/,
-    );
-    expect(pause).toMatch(
-      /`HOLISTIC_VERDICT` = `?PASS`?[^\n]*(?:sub-step 4)|(?:sub-step 4)[^\n]*`HOLISTIC_VERDICT` = `?PASS/,
+      /`gateRerun` = true[^\n]*`rerunFrom` = `holistic`[^\n]*Step 10 sub-step 4/,
     );
+    expect(stepBody(build, /Step 8 — Plan Verify/)).toContain("as `VERIFY_VERDICT`");
+    expect(stepBody(build, /Step 10 — Plan Verify Holistic/)).toContain("as `HOLISTIC_VERDICT`");
     // No prose route table: no line picks a step from the route and `From:`.
     const table = pause
       .split("\n")
@@ -3989,6 +3960,15 @@ describe("Decision Pause routing and Debug loop questions live in the engine", (
     expect(limits).toContain("`bkit decisions route`");
# 56 more lines of .bkit/core/engine/audits/workflows/workflow-shape.test.ts not shown

### .agents/plugins/bkit/hooks/bkit-guardrails.cjs
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 9560712b9..bbb443013 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -93,6 +93,12 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
+      if (v.id === "decisions-apply-owner") {
+        return {
+          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2996,7 +3002,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3264,6 +3270,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3275,14 +3295,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4076,6 +4089,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4088,15 +4345,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4135,12 +4400,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -4211,6 +4500,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5037,8 +5329,9 @@ function decideRead(filePath, p) {
 
 /**
  * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
- * `{ decision: "allow"|"deny", reason? }`, or `null` when bkit has no opinion
- * (the caller decides what a no-opinion result means).
+ * `{ decision: "allow"|"deny"|"force_ask", reason? }`, or `null` when bkit has no opinion
+ * (the caller decides what a no-opinion result means). The ask tier (the owner answer) is
+ * `force_ask` on every call, which Antigravity puts to the person also when it auto-approves.
  */
 function bkitGuardrails(payload) {
   const p = fromAntigravityPayload(payload);
@@ -5055,7 +5348,7 @@ function bkitGuardrails(payload) {
   const ctx = withGuardContext(hookContext(p));
   const tier = classifyShell(cmd, "antigravity", ctx);
   if (!tier) return null;
-  const hold = tier.tier !== "deny";
+  const hold = tier.tier !== "deny" && tier.tier !== "ask";
   const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
     command: cmd,
     ctx,
@@ -5064,7 +5357,7 @@ function bkitGuardrails(payload) {
     // The retry text the hold-once delivery appends counts against the budget.
     reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
   });
-  if (!hold) return { decision: "deny", reason: advice.text };
+  if (!hold) return { decision: tier.tier === "ask" ? "force_ask" : "deny", reason: advice.text };
   const signature = agCallSignature(tool, input);
   if (tier.tier === "refuse-once") {
     const held = holdOrRetry(

### .cursor/hooks/bkit-guardrails.cjs
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index d7fdfedf0..743ac5f7a 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -82,6 +82,12 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
+      if (v.id === "decisions-apply-owner") {
+        return {
+          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2985,7 +2991,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3253,6 +3259,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3264,14 +3284,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4065,6 +4078,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4077,15 +4334,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4124,12 +4389,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -4200,6 +4489,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5053,7 +5345,9 @@ function decideShell(cmd, hookCtx, session) {
       return deny(`Blocked: ${v.what} is denied by bkit Cursor guardrails.`, advice.text);
     case "ask":
       return ask(
-        `bkit Cursor guardrails: confirm this production command (${v.what}).`,
+        v.id === "decisions-apply-owner"
+          ? `bkit Cursor guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it.`
+          : `bkit Cursor guardrails: confirm this production command (${v.what}).`,
         advice.text,
       );
     default:

### .claude/hooks/bkit-guardrails.cjs
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 5e6aa267f..f4e1ff294 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -94,6 +94,12 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
+      if (v.id === "decisions-apply-owner") {
+        return {
+          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
+          selected: [],
+        };
+      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2997,7 +3003,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -3265,6 +3271,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3276,14 +3296,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4077,6 +4090,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4089,15 +4346,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4136,12 +4401,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -4212,6 +4501,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {

### .bkit/core/hooks/guardrails-tiers.js
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index d20b89ec2..3ec86b411 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -205,7 +205,7 @@ const SHELL_TIER_TABLE = [
   },
   {
     id: "decisions-apply-owner",
-    tier: "allow",
+    tier: "ask",
     backstop: false,
     kind: "decisions-owner",
     programs: ["bkit"],
@@ -473,6 +473,20 @@ function flagValueIs(words, flag, value) {
   });
 }
 
+/**
+ * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
+ * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
+ * counts as bkit.
+ */
+function ownerAnswerHead(rule, c) {
+  return c.words.findIndex((w, i) => {
+    const base = programName(w);
+    const head =
+      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
+    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
+  });
+}
+
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -484,14 +498,7 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
     case "decisions-owner":
-      return (
-        flagValueIs(c.words, rule.flag, rule.value) &&
-        c.words.some((w, i) => {
-          const base = programName(w);
-          const head = rule.programs.includes(base) || rule.cliScripts.includes(base);
-          return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-        })
-      );
+      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -1285,6 +1292,250 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
+/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
+const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
+
+/**
+ * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
+ * words joined by `&&`, so any other command may run without a prompt.
+ */
+function codexReadsCommand(text) {
+  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
+  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
+}
+
+/**
+ * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
+ * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
+ * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
+ */
+function ownerAnswerGlobs(rule) {
+  return rule.programs.flatMap((program) => {
+    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
+    return [answer, `cd * && ${answer}`];
+  });
+}
+
+/**
+ * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
+ * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
+ */
+function opencodeOwnerPolicies(rule) {
+  return ownerAnswerGlobs(rule).map((glob) => ({
+    action: "experimental.tool.auto",
+    resource: `shell:${glob}*`,
+    effect: "deny",
+  }));
+}
+
+/** The top folder of the checkout a call runs in. */
+function callCheckout(ctx) {
+  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
+}
+
+/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
+function hostConfigText(file) {
+  if (typeof fs === "undefined") return null;
+  try {
+    return fs.readFileSync(file, "utf8");
+  } catch (err) {
+    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
+  }
+}
+
+/**
+ * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
+ * with no later row of the same action that has another effect: the last matching row wins. A
+ * config that cannot be read or parsed does not.
+ */
+function opencodeConfigAsks(root) {
+  let config;
+  try {
+    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
+  } catch (err) {
+    if (err instanceof SyntaxError) return false;
+    throw err;
+  }
+  if (!config || !Array.isArray(config.policies)) return false;
+  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
+  const { action, effect } = wanted[0];
+  const held = config.policies.filter((p) => p && p.action === action);
+  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
+  return wanted.every((row) => last.some((p) => p.resource === row.resource));
+}
+
+/**
+ * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
+ * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
+ * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
+ * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
+ * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
+ */
+function opencodeOverride(root, cwd) {
+  const env = process.env;
+  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
+  const above = (dir) =>
+    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
+  const files = [
+    ...pair(
+      env.OPENCODE_CONFIG_DIR ||
+        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
+    ),
+    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
+    ...[cwd, ...above(cwd)].flatMap(pair),
+    ...above(root)
+      .filter((dir) => !opencodeConfigAsks(dir))
+      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
+  ];
+  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
+  const found = files.find((file) => mayAllow(hostConfigText(file)));
+  if (found) return found;
+  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
+}
+
+/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
+function codexRulesAsk(root) {
+  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
+  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
+  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
+  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
+  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
+}
+
+/**
+ * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
+ * managed run, as the step that changes it; null when the host is certain to ask. A host is
+ * certain only where a verification run under the managed-run permission settings shows it prompts.
+ */
+function ownerPromptGap(host, command, ctx) {
+  if (host === "claude" || host === "antigravity") return null;
+  if (host === "codex") {
+    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
+    if (!reviewer) {
+      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
+    }
+    if (reviewer !== "user") {
+      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
+    }
+    if (!codexRulesAsk(callCheckout(ctx))) {
+      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
+    }
+    if (codexReadsCommand(command.trim())) return null;
+    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
+  }
+  if (host === "opencode") {
+    const root = callCheckout(ctx);
+    if (!opencodeConfigAsks(root)) {
+      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
+    }
+    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
+      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
+    );
+    if (skip) {
+      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
+    }
+    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
+    if (override) {
+      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
+    }
+    // the rows' globs match the command as written, with one space between words
+    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
+    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
+  }
+  return "No setting of this host lifts this.";
+}
+
+/**
+ * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
+ * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
+ * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
+ * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
+ * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
+ * pinned path.
+ */
+function ownerBkitPath(ctx) {
+  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
+  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
+  const canLook = typeof fs !== "undefined" && typeof require === "function";
+  let common = ctx && ctx.guard && ctx.guard.commonDir;
+  if (!common && canLook) {
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const run = require("node:child_process").spawnSync(
+      "git",
+      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
+      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
+    );
+    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
+  }
+  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
+  const pinned = path.join(main, "node_modules", ".bin", "bkit");
+  if (!canLook || fs.existsSync(pinned)) return pinned;
+  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
+    if (dir === "") continue;
+    const candidate = path.join(dir, "bkit");
+    try {
+      fs.accessSync(candidate, fs.constants.X_OK);
+      return candidate;
+    } catch {
+      // not executable here: try the next PATH folder
+    }
+  }
+  return pinned;
+}
+
+/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
+const OWNER_STANDARD_FORM =
+  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
+
+/**
+ * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
+ * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
+ */
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
+  const answer = cmds[cmds.length - 1];
+  const lead = cmds.slice(0, -1);
+  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
+}
+
+/** A word that holds no shell syntax, so it needs no quotes. */
+const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
+
+/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
+function shellWord(word) {
+  if (SHELL_PLAIN_WORD.test(word)) return word;
+  return "'" + word.split("'").join("'\\''") + "'";
+}
+
+/**
+ * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
+ * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
+ */
+function ownerRetry(rule, cmds, bkit, host) {
+  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
+  const head = c ? ownerAnswerHead(rule, c) : -1;
+  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
+  const flags = rest.filter(
+    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
+  );
+  return [
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    ...flags.map(shellWord),
+  ].join(" ");
+}
+
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -1297,15 +1548,23 @@ function hardVerdict(parts) {
  *                                   retry; `kind` is `secret` (adds `path`) or `fetch` (adds
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
- *                                   prompt (`PROMPTING_HOSTS`); a hard deny everywhere else;
+ *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
+ *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
+ *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
+ *                                   other hosts, whose own rule asks. In a managed run it is a
+ *                                   hard deny where `ownerPromptGap` finds the host may not ask.
+ *                                   An owner answer chained with another guarded command, or in
+ *                                   any other form, is a hard deny whose `fix` names the
+ *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
- * (`hookContext` through `withGuardContext`).
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
+ * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
+ * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -1344,12 +1603,36 @@ function classifyShell(c, host, ctx) {
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
   const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply && guard.mode === "managed") {
-    return hardVerdict({
-      id: ownerApply.id,
-      what: ownerApply.what,
-      fix: "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
-    });
+  if (ownerApply) {
+    const other =
+      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
+      shellSecretRead(cmds) ||
+      st.limit ||
+      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
+    if (other) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} chained with another guarded command`,
+        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
+      });
+    }
+    const bkit = ownerBkitPath(ctx);
+    const text = String(c).trim();
+    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: `${ownerApply.what} not in the standard form`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
+      });
+    }
+    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
+    if (gap !== null) {
+      return hardVerdict({
+        id: ownerApply.id,
+        what: ownerApply.what,
+        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
+      });
+    }
   }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
@@ -1420,6 +1703,9 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
+  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
+    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
+  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {

### tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt
diff --git a/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt b/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt
new file mode 100644
index 000000000..fe6dc0340
--- /dev/null
+++ b/tests/fixtures/opencode-6.3.0/bkit-gateguard.js.txt
@@ -0,0 +1,311 @@
+// bkit-gateguard.js — bkit GateGuard plugin for opencode.
+//
+// Fires on opencode's tool hooks. On the FIRST touch of a given file in a session it
+// delivers an investigation checklist into the model's tool result so the next edit is
+// made with the investigation done. A second class of paths — quality-gate configs —
+// gets a stronger "fix the code, don't weaken the gate" advisory.
+// A write to a not-yet-existing path gets the reuse-over-duplicate checklist (rules.md
+// "Improve over duplicate") instead of the read-this-file checklist.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY BY DEFAULT: appends the checklist to the tool RESULT in the
+//     after-execute hook — never blocks. The before-execute hook is block-or-allow
+//     only (return = allow, throw = block) and has no "inject context without
+//     blocking" primitive, so it is reserved for deny mode; the after hook's result
+//     (`event.result.content` on 2.0, `output.output` on 1.x) is the channel the host
+//     reads back into the model's tool result. stderr is NOT a model channel on 2.0's
+//     detached server.
+//
+//   - FAIL OPEN: top-level try/catch swallows every error except the deny-mode throw.
+//   - SUBAGENTS INCLUDED: a subagent edit is an edit. Dedup is per (session, file)
+//     and a subagent runs in its own session, so it gets its own checklist.
+//   - DEDUP: warns once per (session, file); state lives in OS temp dir keyed by
+//     sessionID and is GC'd after 24h. Never writes into the consumer repo.
+//
+// MODES (BKIT_GATEGUARD env var):
+//   - unset / anything else → advisory  (append context to the tool result, never block)  [DEFAULT]
+//   - "off"                 → disabled  (no-op)
+//   - "deny"                → deny the FIRST touch per file by throwing with the checklist
+//                             as the reason; allow the retry (dedup). Opt-in.
+//
+//   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
+//
+// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
+// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
+// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
+// v2) is NOT guarded.
+//
+// The engine inside the managed block is generated at install from bkit's
+// `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is
+// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
+// engine only — no client calls, no stderr write, no throw — so it composes
+// with your own checks in the exported plugin that follows the managed block,
+// without bkit's block needing to know about them.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
+
+// opencode edit-like tool names, lowercase in opencode's plugin API.
+// The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
+const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
+
+// The plugin process outlives a tool call, so a deny whose state file cannot be written is
+// remembered in process and the retry passes.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART gateguard-engine.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+// Pure: takes the tool name, the already-extracted file path, and the session id
+// (plus an optional new-file override for patch `*** Add File:` targets);
+// returns the advisory to emit or null. Never touches opencode's client, stderr,
+// or the throw path — the driver below owns all three, so it can fold in its own
+// checks without bkit's block needing to change.
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+  if (!EDIT_TOOLS.has(toolName)) return null;
+  // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
+  const isNewFile =
+    isNewOverride ??
+    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
+  return firstTouchAdvice(filePath, sessionId, isNewFile);
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)` (deny) and `ctx.tool.hook("execute.after", …)`
+//     (advisory). The event carries the tool name / arguments / session id as
+//     `event.tool` / `event.input` / `event.sessionID`; the after event also carries a
+//     mutable `event.result` the host reads back into the model's tool result.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
+//     `(input, output)` — tool args on `output.args`, result text on `output.output`.
+//
+// Both call the same bkitGateguard() engine above, so advisory / deny / off behaviour
+// is identical across the two. The file deliberately imports NOTHING from
+// `@opencode/plugin`: the engine needs nothing from it, and that package only exists
+// on 2.0 — importing it would break the module load on 1.x.
+//
+// OpenCode 1.x earlier than 1.18.29 expects a FUNCTION default export; this file ships
+// the object form the 2.0 loader requires. On such a release, delete and reinstall the
+// plugin, or hand-port this driver to the function shape.
+// ---------------------------------------------------------------------------
+
+const PATCH_TOOLS = new Set(["patch", "apply_patch"]);
+
+/** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
+function gateGuardFilePath(input) {
+  return input && typeof input === "object"
+    ? (input.path ?? input.filePath ?? input.file_path)
+    : undefined;
+}
+
+// `patch` takes one `patchText` argument: a multi-file envelope of
+//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
+// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
+function parsePatchTargets(patchText) {
+  if (typeof patchText !== "string") return [];
+  const out = [];
+  for (const line of patchText.split("\n")) {
+    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
+    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
+  }
+  return out;
+}
+
+/** Every file one edit-tool call touches: all patch targets, or the single path. */
+function gateGuardTargets(tool, input) {
+  if (PATCH_TOOLS.has(tool)) {
+    const patchText =
+      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
+    return parsePatchTargets(patchText);
+  }
+  const file = gateGuardFilePath(input);
+  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
+}
+
+/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
+function isDenyThrow(err) {
+  return (
+    err instanceof Error &&
+    (err.bkitEditTier === true ||
+      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
+  );
+}
+
+/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
+function refuseEditTier(targets, sessionID) {
+  for (const { file } of targets) {
+    const gate = editTierGate(file, sessionID, undefined, undefined, "opencode");
+    if (!gate) continue;
+    const refusal = new Error(gate.reason);
+    refusal.bkitEditTier = true;
+    throw refusal;
+  }
+}
+
+// opencode's advisory rides execute.after, by which point a `write` has already created
+// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
+// was new. execute.before snapshots existence per call id; execute.after reads it back.
+// Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
+const NEW_FILE_BY_CALL = new Map();
+
+function snapshotNewFile(callID, tool, filePath) {
+  if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
+  if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+}
+
+function takeNewFile(callID) {
+  const isNew = NEW_FILE_BY_CALL.get(callID);
+  NEW_FILE_BY_CALL.delete(callID);
+  return isNew === true;
+}
+
+/**
+ * DENY MODE (execute.before — the only hook that can block). First touch of a file
+ * per session throws the checklist as the reason; the dedup lets the retry through.
+ * The before hook sees the file before a write creates it, so existence is accurate.
+ * A multi-file patch checks every target (each is marked warned) and throws once with
+ * all their checklists, so the retry is not blocked again file by file.
+ */
+function denyFirstTouch(tool, targets, sessionID) {
+  if (process.env.BKIT_GATEGUARD !== "deny") return;
+  const contexts = [];
+  for (const { file, isNew } of targets) {
+    const result = bkitGateguard(tool, file, sessionID, isNew);
+    if (result && result.mode === "deny") contexts.push(result.context);
+  }
+  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
+}
+
+/**
+ * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
+ * or null when off / deny / already warned / no advice for any target. `isNewFile` is
+ * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
+ * target carries its own new-file flag from its `*** Add File:` header.
+ */
+function advisoryFor(tool, targets, sessionID, isNewFile) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off" || mode === "deny") return null;
+  if (!EDIT_TOOLS.has(tool)) return null;
+  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
+  // budget are shown and acknowledged. Alias spellings of one file share one identity.
+  const blocks = [];
+  const seen = new Set();
+  for (const target of targets) {
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    blocks.push(prepared);
+  }
+  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
+  return delivered ? delivered.context : null;
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGateGuardBeforeV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID } = hookInput ?? {};
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, output?.args);
+    snapshotNewFile(callID, tool, targets[0]?.file);
+    refuseEditTier(targets, sessionID);
+    denyFirstTouch(tool, targets, sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
+async function bkitGateGuardAfterV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID, args } = hookInput ?? {};
+    const isNewFile = takeNewFile(callID);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (!output || typeof output !== "object") return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, args ?? output.args),
+      sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
+async function bkitGateGuardBeforeV2(event) {
+  try {
+    const tool = event?.tool;
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, event?.input);
+    snapshotNewFile(event?.id, tool, targets[0]?.file);
+    refuseEditTier(targets, event?.sessionID);
+    denyFirstTouch(tool, targets, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
+async function bkitGateGuardAfterV2(event) {
+  try {
+    const tool = event?.tool;
+    const isNewFile = takeNewFile(event?.id);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (event?.status !== "completed" || !event.result) return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, event?.input),
+      event?.sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: context }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitGateGuardPlugin = {
+  id: "bkit-gateguard",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+  },
+  async server() {
+    return {
+      "tool.execute.before": bkitGateGuardBeforeV1,
+      "tool.execute.after": bkitGateGuardAfterV1,
+    };
+  },
+};
+
+export default bkitGateGuardPlugin;

### tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt
diff --git a/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt b/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt
new file mode 100644
index 000000000..fe6dc0340
--- /dev/null
+++ b/tests/fixtures/opencode-dev-1288/bkit-gateguard.js.txt
@@ -0,0 +1,311 @@
+// bkit-gateguard.js — bkit GateGuard plugin for opencode.
+//
+// Fires on opencode's tool hooks. On the FIRST touch of a given file in a session it
+// delivers an investigation checklist into the model's tool result so the next edit is
+// made with the investigation done. A second class of paths — quality-gate configs —
+// gets a stronger "fix the code, don't weaken the gate" advisory.
+// A write to a not-yet-existing path gets the reuse-over-duplicate checklist (rules.md
+// "Improve over duplicate") instead of the read-this-file checklist.
+//
+// CONTRACT — do not regress:
+//   - ADVISORY BY DEFAULT: appends the checklist to the tool RESULT in the
+//     after-execute hook — never blocks. The before-execute hook is block-or-allow
+//     only (return = allow, throw = block) and has no "inject context without
+//     blocking" primitive, so it is reserved for deny mode; the after hook's result
+//     (`event.result.content` on 2.0, `output.output` on 1.x) is the channel the host
+//     reads back into the model's tool result. stderr is NOT a model channel on 2.0's
+//     detached server.
+//
+//   - FAIL OPEN: top-level try/catch swallows every error except the deny-mode throw.
+//   - SUBAGENTS INCLUDED: a subagent edit is an edit. Dedup is per (session, file)
+//     and a subagent runs in its own session, so it gets its own checklist.
+//   - DEDUP: warns once per (session, file); state lives in OS temp dir keyed by
+//     sessionID and is GC'd after 24h. Never writes into the consumer repo.
+//
+// MODES (BKIT_GATEGUARD env var):
+//   - unset / anything else → advisory  (append context to the tool result, never block)  [DEFAULT]
+//   - "off"                 → disabled  (no-op)
+//   - "deny"                → deny the FIRST touch per file by throwing with the checklist
+//                             as the reason; allow the retry (dedup). Opt-in.
+//
+//   BKIT_ALLOW_CONFIG_EDIT=1 → suppress the gate-config advisory (sanctioned edit).
+//
+// opencode tool names: the edit surface is `write`, `edit` and `patch` (`apply_patch`
+// on 1.x model-specific tool sets). `patch` carries a multi-file patch in `patchText`,
+// so one call can touch several files. The terminal tool (`shell` in v2, `bash` before
+// v2) is NOT guarded.
+//
+// The engine inside the managed block is generated at install from bkit's
+// `core/hooks/gateguard-engine.js`, the same source as the Claude, Cursor and Codex hooks.
+//
+// OWNERSHIP: everything between the markers below is bkit-managed and is
+// overwritten on every `bkit install` / `bkit upgrade`. It is a pure advisory
+// engine only — no client calls, no stderr write, no throw — so it composes
+// with your own checks in the exported plugin that follows the managed block,
+// without bkit's block needing to know about them.
+
+// bkit:start
+
+// {{BKIT_MANAGED_MARKER}}
+
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import * as crypto from "node:crypto";
+import { createRequire } from "node:module";
+
+const require = createRequire(import.meta.url);
+
+// opencode edit-like tool names, lowercase in opencode's plugin API.
+// The terminal tool (`shell` in v2, `bash` before v2) is NOT in this list.
+const EDIT_TOOLS = new Set(["write", "edit", "patch", "apply_patch"]);
+
+// The plugin process outlives a tool call, so a deny whose state file cannot be written is
+// remembered in process and the retry passes.
+const GATEGUARD_PROCESS_PERSISTS = true;
+
+// {{BKIT_PART guardrails-advice.js}}
+
+// {{BKIT_PART gateguard-engine.js}}
+
+// {{BKIT_PART guardrails-context.js}}
+
+// {{BKIT_PART antigravity-hook.js}}
+
+// {{BKIT_PART guardrails-retry.js}}
+
+// Pure: takes the tool name, the already-extracted file path, and the session id
+// (plus an optional new-file override for patch `*** Add File:` targets);
+// returns the advisory to emit or null. Never touches opencode's client, stderr,
+// or the throw path — the driver below owns all three, so it can fold in its own
+// checks without bkit's block needing to change.
+function bkitGateguard(toolName, filePath, sessionId, isNewOverride) {
+  if (!EDIT_TOOLS.has(toolName)) return null;
+  // A write to a not-yet-existing path is a NEW file and gets the reuse checklist.
+  const isNewFile =
+    isNewOverride ??
+    (toolName === "write" && typeof filePath === "string" && !fs.existsSync(filePath));
+  return firstTouchAdvice(filePath, sessionId, isNewFile);
+}
+
+// bkit:end
+
+// ---------------------------------------------------------------------------
+// Driver — the one export shape OpenCode 1.x and 2.0 both load.
+//
+//   - OpenCode 2.0 reads the default export's `id` and `setup()` and registers
+//     `ctx.tool.hook("execute.before", …)` (deny) and `ctx.tool.hook("execute.after", …)`
+//     (advisory). The event carries the tool name / arguments / session id as
+//     `event.tool` / `event.input` / `event.sessionID`; the after event also carries a
+//     mutable `event.result` the host reads back into the model's tool result.
+//   - OpenCode 1.18.29+ calls the default export's `server()` and uses the returned
+//     `"tool.execute.before"` / `"tool.execute.after"` hooks, whose arguments are
+//     `(input, output)` — tool args on `output.args`, result text on `output.output`.
+//
+// Both call the same bkitGateguard() engine above, so advisory / deny / off behaviour
+// is identical across the two. The file deliberately imports NOTHING from
+// `@opencode/plugin`: the engine needs nothing from it, and that package only exists
+// on 2.0 — importing it would break the module load on 1.x.
+//
+// OpenCode 1.x earlier than 1.18.29 expects a FUNCTION default export; this file ships
+// the object form the 2.0 loader requires. On such a release, delete and reinstall the
+// plugin, or hand-port this driver to the function shape.
+// ---------------------------------------------------------------------------
+
+const PATCH_TOOLS = new Set(["patch", "apply_patch"]);
+
+/** Edit-tool args → the target file path, across 1.x and 2.0 argument keys. */
+function gateGuardFilePath(input) {
+  return input && typeof input === "object"
+    ? (input.path ?? input.filePath ?? input.file_path)
+    : undefined;
+}
+
+// `patch` takes one `patchText` argument: a multi-file envelope of
+//   *** Add File: <path> | *** Update File: <path> (optional *** Move to: <path>) | *** Delete File: <path>
+// Returns [{ file, isNew }] in patch order; [] for a missing, non-string or unparseable patch.
+function parsePatchTargets(patchText) {
+  if (typeof patchText !== "string") return [];
+  const out = [];
+  for (const line of patchText.split("\n")) {
+    const m = /^\*\*\* (Add File|Update File|Delete File|Move to):\s*(.+?)\s*$/.exec(line);
+    if (m) out.push({ file: m[2], isNew: m[1] === "Add File" });
+  }
+  return out;
+}
+
+/** Every file one edit-tool call touches: all patch targets, or the single path. */
+function gateGuardTargets(tool, input) {
+  if (PATCH_TOOLS.has(tool)) {
+    const patchText =
+      input && typeof input === "object" ? (input.patchText ?? input.patch_text) : undefined;
+    return parsePatchTargets(patchText);
+  }
+  const file = gateGuardFilePath(input);
+  return typeof file === "string" ? [{ file, isNew: undefined }] : [];
+}
+
+/** True only for this plugin's deny-mode throw and its edit-tier refusals, so fail-open swallows nothing else. */
+function isDenyThrow(err) {
+  return (
+    err instanceof Error &&
+    (err.bkitEditTier === true ||
+      (process.env.BKIT_GATEGUARD === "deny" && err.message.includes("[bkit GateGuard]")))
+  );
+}
+
+/** Throws the edit-tier refusal for the first target that has one (a live file, a ledger, a workflow file or a path outside the repository). */
+function refuseEditTier(targets, sessionID) {
+  for (const { file } of targets) {
+    const gate = editTierGate(file, sessionID, undefined, undefined, "opencode");
+    if (!gate) continue;
+    const refusal = new Error(gate.reason);
+    refusal.bkitEditTier = true;
+    throw refusal;
+  }
+}
+
+// opencode's advisory rides execute.after, by which point a `write` has already created
+// the file, so `firstTouchAdvice`'s existsSync new-file test can no longer see that it
+// was new. execute.before snapshots existence per call id; execute.after reads it back.
+// Bounded: a call that never reaches after (a deny-mode throw) is dropped on overflow.
+const NEW_FILE_BY_CALL = new Map();
+
+function snapshotNewFile(callID, tool, filePath) {
+  if (callID === undefined || tool !== "write" || typeof filePath !== "string") return;
+  if (NEW_FILE_BY_CALL.size > 256) NEW_FILE_BY_CALL.clear();
+  NEW_FILE_BY_CALL.set(callID, !fs.existsSync(filePath));
+}
+
+function takeNewFile(callID) {
+  const isNew = NEW_FILE_BY_CALL.get(callID);
+  NEW_FILE_BY_CALL.delete(callID);
+  return isNew === true;
+}
+
+/**
+ * DENY MODE (execute.before — the only hook that can block). First touch of a file
+ * per session throws the checklist as the reason; the dedup lets the retry through.
+ * The before hook sees the file before a write creates it, so existence is accurate.
+ * A multi-file patch checks every target (each is marked warned) and throws once with
+ * all their checklists, so the retry is not blocked again file by file.
+ */
+function denyFirstTouch(tool, targets, sessionID) {
+  if (process.env.BKIT_GATEGUARD !== "deny") return;
+  const contexts = [];
+  for (const { file, isNew } of targets) {
+    const result = bkitGateguard(tool, file, sessionID, isNew);
+    if (result && result.mode === "deny") contexts.push(result.context);
+  }
+  if (contexts.length > 0) throw new Error(contexts.join("\n\n"));
+}
+
+/**
+ * ADVISORY MODE (execute.after). Returns the checklist to append to the tool result,
+ * or null when off / deny / already warned / no advice for any target. `isNewFile` is
+ * the pre-write snapshot (see NEW_FILE_BY_CALL), not the post-write filesystem; a patch
+ * target carries its own new-file flag from its `*** Add File:` header.
+ */
+function advisoryFor(tool, targets, sessionID, isNewFile) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off" || mode === "deny") return null;
+  if (!EDIT_TOOLS.has(tool)) return null;
+  // Every target is prepared (nothing recorded); only complete blocks inside the OpenCode
+  // budget are shown and acknowledged. Alias spellings of one file share one identity.
+  const blocks = [];
+  const seen = new Set();
+  for (const target of targets) {
+    const prepared = prepareAdvice(target.file, sessionID, target.isNew ?? isNewFile);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    blocks.push(prepared);
+  }
+  const delivered = deliverAdvice(blocks, ADVICE_BUDGETS.opencode, true);
+  return delivered ? delivered.context : null;
+}
+
+/** OpenCode 1.x before hook: `(input, output)`, tool args on `output.args`. */
+async function bkitGateGuardBeforeV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID } = hookInput ?? {};
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, output?.args);
+    snapshotNewFile(callID, tool, targets[0]?.file);
+    refuseEditTier(targets, sessionID);
+    denyFirstTouch(tool, targets, sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 1.x after hook: append the checklist to `output.output`, the result text. */
+async function bkitGateGuardAfterV1(hookInput, output) {
+  try {
+    const { tool, sessionID, callID, args } = hookInput ?? {};
+    const isNewFile = takeNewFile(callID);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (!output || typeof output !== "object") return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, args ?? output.args),
+      sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const existing = typeof output.output === "string" ? output.output : "";
+    output.output = existing.length > 0 ? `${existing}\n\n${context}` : context;
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+/** OpenCode 2.0 before hook: one event, tool args on `event.input`. Snapshot + deny. */
+async function bkitGateGuardBeforeV2(event) {
+  try {
+    const tool = event?.tool;
+    if (!EDIT_TOOLS.has(tool)) return;
+    const targets = gateGuardTargets(tool, event?.input);
+    snapshotNewFile(event?.id, tool, targets[0]?.file);
+    refuseEditTier(targets, event?.sessionID);
+    denyFirstTouch(tool, targets, event?.sessionID);
+  } catch (err) {
+    if (isDenyThrow(err)) throw err;
+  }
+}
+
+/** OpenCode 2.0 after hook: append the checklist to `event.result.content`. */
+async function bkitGateGuardAfterV2(event) {
+  try {
+    const tool = event?.tool;
+    const isNewFile = takeNewFile(event?.id);
+    if (!EDIT_TOOLS.has(tool)) return;
+    if (event?.status !== "completed" || !event.result) return;
+    const context = advisoryFor(
+      tool,
+      gateGuardTargets(tool, event?.input),
+      event?.sessionID,
+      isNewFile,
+    );
+    if (!context) return;
+    const content = Array.isArray(event.result.content) ? event.result.content : [];
+    event.result.content = [...content, { type: "text", text: context }];
+  } catch {
+    // fail-open: never let an advisory error reach the host
+  }
+}
+
+const bkitGateGuardPlugin = {
+  id: "bkit-gateguard",
+  async setup(ctx) {
+    await ctx.tool.hook("execute.before", bkitGateGuardBeforeV2);
+    await ctx.tool.hook("execute.after", bkitGateGuardAfterV2);
+  },
+  async server() {
+    return {
+      "tool.execute.before": bkitGateGuardBeforeV1,
+      "tool.execute.after": bkitGateGuardAfterV1,
+    };
+  },
+};
+
+export default bkitGateGuardPlugin;

### .bkit/core/engine/install/modules/index.integration.test.ts
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 5db0424b5..14067d992 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -28,7 +28,12 @@ import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-all
 import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import { buildCodexRules } from "../shell-permissions";
+import {
+  buildCodexRules,
+  buildGrokAskRows,
+  evaluateCodexShellVerdict,
+  verifyShellPermissionParity,
+} from "../shell-permissions";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -987,6 +992,201 @@ describe("permissions-parity", () => {
     expect(renderedShellGateMismatches()).toEqual([]);
   });
 
+  /** The Claude hook's decision for one command in a fresh session; silence is allow. */
+  function claudeHookVerdict(cmd: string): Verdict {
+    hostCalls += 1;
+    const res = spawnSync("node", [CLAUDE_GUARDRAILS], {
+      cwd: GENERATED,
+      input: JSON.stringify({
+        hook_event_name: "PreToolUse",
+        tool_name: "Bash",
+        tool_input: { command: cmd },
+        cwd: GENERATED,
+        session_id: `perm-parity-claude-owner-${process.pid}-${hostCalls}`,
+      }),
+      encoding: "utf-8",
+    });
+    const out = res.stdout.trim();
+    const decision = out
+      ? (JSON.parse(out) as { hookSpecificOutput?: { permissionDecision?: string } })
+          .hookSpecificOutput?.permissionDecision
+      : undefined;
+    return decision === "deny" || decision === "ask" ? decision : "allow";
+  }
+
+  // Plain owner-answer forms are refused by the guard and do not match Codex prompt rules.
+  const OWNER_APPLY_FLAG_FIRST = [
+    "bkit decisions apply --by=owner",
+    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+  ];
+  // Nonstandard owner-answer forms are refused by the guard on every host.
+  const OWNER_APPLY_GLOB_ONLY = [
+    "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+    "/repo/node_modules/.bin/bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
+    "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
+  ];
+  const NOT_OWNER_APPLY = [
+    "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
+    "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
+  ];
+
+  /** A real git checkout with a pinned `node_modules/.bin/bkit`: the main checkout the guard resolves. */
+  function ownerAnswerRepo(): { repo: string; bkit: string } {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-perm-owner-")));
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
+    expect(init.status, init.stderr).toBe(0);
+    const bkit = path.join(repo, "node_modules", ".bin", "bkit");
+    fs.mkdirSync(path.dirname(bkit), { recursive: true });
+    fs.writeFileSync(bkit, "#!/bin/sh\nexit 0\n");
+    fs.chmodSync(bkit, 0o755);
+    return { repo, bkit };
+  }
+
+  /** Each host hook's decision for `cmd` run in `repo`, a fresh session per call. */
+  function ownerHookVerdicts(repo: string, cmd: string): Record<string, Verdict> {
+    hostCalls += 1;
+    const session = `perm-parity-owner-${process.pid}-${hostCalls}`;
+    const run = (hook: string, payload: unknown): string =>
+      spawnSync("node", [hook], {
+        cwd: repo,
+        input: JSON.stringify(payload),
+        encoding: "utf-8",
+      }).stdout.trim();
+    const claudeFamily = (out: string): Verdict => {
+      const hso = out
+        ? (JSON.parse(out) as { hookSpecificOutput?: Record<string, string> }).hookSpecificOutput
+        : undefined;
+      const decision = hso?.permissionDecision;
+      if (decision === "deny" && RETRY_LINE.test(hso?.permissionDecisionReason ?? "")) {
+        return "ask";
+      }
+      return decision === "deny" || decision === "ask" ? decision : "allow";
+    };
+    const shell = { tool_name: "Bash", tool_input: { command: cmd }, cwd: repo };
+    const cursorOut = run(GUARDRAILS, {
+      command: cmd,
+      cwd: repo,
+      workspace_roots: [repo],
+      session_id: `${session}-cursor`,
+    });
+    const agOut = run(ANTIGRAVITY_GUARDRAILS, {
+      conversationId: `${session}-ag`,
+      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: repo } },
+      workspacePaths: [repo],
+    });
+    // Antigravity's own name for a prompt is `force_ask`
+    const agDecision = (JSON.parse(agOut) as { decision: Verdict | "force_ask" }).decision;
+    return {
+      claude: claudeFamily(
+        run(CLAUDE_GUARDRAILS, {
+          hook_event_name: "PreToolUse",
+          ...shell,
+          session_id: `${session}-claude`,
+        }),
+      ),
+      codex: claudeFamily(run(CODEX_GUARDRAILS, { ...shell, session_id: `${session}-codex` })),
+      cursor: (JSON.parse(cursorOut) as { permission: Verdict }).permission,
+      antigravity: agDecision === "force_ask" ? "ask" : agDecision,
+    };
+  }
+
+  it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
+    const codexRules = buildCodexRules();
+    const { repo, bkit } = ownerAnswerRepo();
+    try {
+      // The quoted-path standard form asks on every host but Codex, which refuses it because
+      // its standard form is npx bkit.
+      for (const cmd of [
+        `"${bkit}" decisions apply --by=owner`,
+        `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+        `cd "${repo}" && "${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
+      ]) {
+        expect({
+          cmd,
+          claude: claudeShellVerdict(cmd),
+          opencode: opencodeVerdict("bash", cmd),
+        }).toEqual({ cmd, claude: "ask", opencode: "ask" });
+        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
+          cmd,
+          hooks: { claude: "ask", cursor: "ask", codex: "deny", antigravity: "ask" },
+        });
+        // Codex prompt rules name only npx bkit, so the quoted path gets no rule prompt.
+        expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+          cmd,
+          codex: "allow",
+        });
+      }
+      // the bare, `--by owner`, absolute-path and cli.js forms: no Claude or OpenCode row asks,
+      // and every host's guard refuses them
+      for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
+        expect({
+          cmd,
+          claude: claudeShellVerdict(cmd),
+          opencode: opencodeVerdict("bash", cmd),
+        }).toEqual({ cmd, claude: "allow", opencode: "allow" });
+        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
+          cmd,
+          hooks: { claude: "deny", cursor: "deny", codex: "deny", antigravity: "deny" },
+        });
+      }
+    } finally {
+      fs.rmSync(repo, { recursive: true, force: true });
+    }
+    for (const cmd of OWNER_APPLY_FLAG_FIRST) {
+      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        host: "codex",
+        v: "allow",
+      });
+    }
+    for (const cmd of [
+      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+    ]) {
+      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        host: "codex",
+        v: "ask",
+      });
+    }
+    for (const cmd of NOT_OWNER_APPLY) {
+      expect({
+        cmd,
+        claude: claudeShellVerdict(cmd),
+        opencode: opencodeVerdict("bash", cmd),
+      }).toEqual({ cmd, claude: "allow", opencode: "allow" });
+      expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        codex: "allow",
+      });
+      expect({ cmd, hook: claudeHookVerdict(cmd) }).toEqual({ cmd, hook: "allow" });
+    }
+
+    // the ask rows are rendered on Claude, OpenCode and Codex and hook-only on Cursor
+    expect(verifyShellPermissionParity()).toEqual([]);
+    const hookOnlyDropped = verifyShellPermissionParity({
+      dropHookOnly: { cursor: ["decisions-apply-owner"] },
+    });
+    expect(hookOnlyDropped.length).toBeGreaterThan(0);
+    for (const line of hookOnlyDropped) {
+      expect(line).toContain("cursor");
+      expect(line).toContain("decisions-apply-owner");
+    }
+    for (const host of ["claude", "opencode", "codex"] as const) {
+      const findings = verifyShellPermissionParity({
+        dropRendered: { [host]: ["decisions-apply-owner"] },
+      });
+      expect({
+        host,
+        named: findings.some((line) => line.includes("decisions-apply-owner")),
+      }).toEqual({ host, named: true });
+    }
+  });
+
   const RETRY_LINE = /Repeat the same call to proceed/;
   let hostCalls = 0;
   function cursorVerdict(payload: unknown): Verdict {
@@ -1967,6 +2167,72 @@ describe("permissions-parity", () => {
   });
 });
 
+// ---------------------------------------------------------------------------
+// The ask rows Grok Build reads, written with the Cursor module
+// ---------------------------------------------------------------------------
+
+describe("Grok Build ask rows", () => {
+  const GROK = ".grok/config.toml";
+  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
+
+  function runBkit(args: string[]): { out: string; status: number | null } {
+    const res = spawnSync(requireTsx(), [cliPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1" },
+      timeout: 90_000,
+    });
+    return { out: `${res.stdout ?? ""}\n${res.stderr ?? ""}`, status: res.status };
+  }
+
+  it(
+    "bkit check reports a missing Grok owner-answer ask row",
+    () => {
+      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+      const file = path.join(tmpDir, GROK);
+      const mine = '# mine\n[permission]\nask = ["Bash(rm *)"] # keep\n';
+      fs.mkdirSync(path.dirname(file));
+      fs.writeFileSync(file, mine);
+
+      const install = runBkit(["install", "--cursor"]);
+      expect(install.status, `install failed:\n${install.out}`).toBe(0);
+      const rows = buildGrokAskRows().map((row) => `'${row}'`);
+      const removed = String(rows.at(-1));
+      const installed = fs.readFileSync(file, "utf-8");
+      expect(installed).toBe(
+        `# mine\n[permission]\nask = ["Bash(rm *)", ${rows.join(", ")}] # keep\n`,
+      );
+      const clean = runBkit(["check"]);
+      expect(clean.status, `check should be clean:\n${clean.out}`).toBe(0);
+      expect(clean.out).not.toContain(GROK);
+
+      // a removed row is drift, and the finding names that row only
+      fs.writeFileSync(file, installed.replace(`, ${removed}`, ""));
+      const drifted = runBkit(["check"]);
+      expect(drifted.status).toBe(1);
+      expect(drifted.out).toContain(GROK);
+      expect(drifted.out).toContain(removed);
+      for (const row of rows.slice(0, -1)) expect(drifted.out).not.toContain(row);
+      expect(fs.readFileSync(file, "utf-8")).not.toContain(removed);
+
+      // a file bkit cannot merge into stays as it is, and install and check both name the rows
+      const unmergeable = '[[permission]]\nask = ["Bash(rm *)"]\n';
+      fs.writeFileSync(file, unmergeable);
+      for (const verb of [["install", "--cursor"], ["check"]]) {
+        const refused = runBkit(verb);
+        for (const row of rows) expect(refused.out, verb.join(" ")).toContain(row);
+        expect(fs.readFileSync(file, "utf-8")).toBe(unmergeable);
+      }
+
+      fs.writeFileSync(file, installed);
+      const uninstall = runBkit(["uninstall", "--cursor"]);
+      expect(uninstall.status, `uninstall failed:\n${uninstall.out}`).toBe(0);
+      expect(fs.readFileSync(file, "utf-8")).toBe(mine);
+    },
+    localLimit(180_000),
+  );
+});
+
 // ---------------------------------------------------------------------------
 // Codex's own rules file
 // ---------------------------------------------------------------------------

