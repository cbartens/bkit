# partial diff coverage: 2fa15f36f62edb9d95f5ebe1d4398f58c3bce8d4...HEAD has 98114 diff lines across 648 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/context.md, .agents/docs.md, .agents/plugins/bkit/agents/bkit-audit-generate.md, .agents/plugins/bkit/agents/bkit-build-challenge-1.md, .agents/plugins/bkit/agents/bkit-build-challenge-2.md, .agents/plugins/bkit/agents/bkit-build-install-skills.md, .agents/plugins/bkit/agents/bkit-build-plan-convert.md, .agents/plugins/bkit/agents/bkit-build-plan-current.md, .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md, .agents/plugins/bkit/agents/bkit-build-plan-tasks.md, .agents/plugins/bkit/agents/bkit-build-plan-tests.md, .agents/plugins/bkit/agents/bkit-build-plan-verify.md, .agents/plugins/bkit/agents/bkit-debug-abort-handover.md, .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md, .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md, .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md, .agents/plugins/bkit/agents/bkit-debug-failure-soak.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md, .agents/plugins/bkit/agents/bkit-design-generate.md, .agents/plugins/bkit/agents/bkit-design-organise.md, .agents/plugins/bkit/agents/bkit-design-review-1.md, .agents/plugins/bkit/agents/bkit-design-review-2.md, .agents/plugins/bkit/agents/bkit-design-spike.md, .agents/plugins/bkit/agents/bkit-design-update.md, .agents/plugins/bkit/agents/bkit-plan-generate.md, .agents/plugins/bkit/agents/bkit-plan-review-1.md, .agents/plugins/bkit/agents/bkit-plan-review-2.md, .agents/plugins/bkit/agents/bkit-plan-scope-check.md, .agents/plugins/bkit/agents/bkit-plan-update.md, .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md, .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md, .agents/plugins/bkit/agents/bkit-ship-update-docs.md, .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md, .agents/plugins/bkit/agents/bkit-utility-update-decisions.md, .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md, .agents/plugins/bkit/agents/bkit-utility-update-documentation.md, .agents/plugins/bkit/agents/bkit-utility-update-failures.md, .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md, .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md, .agents/plugins/bkit/agents/bkit-utility-update-tracker.md, .agents/plugins/bkit/hooks.json, .agents/plugins/bkit/hooks/bkit-gateguard.cjs, .agents/plugins/bkit/hooks/bkit-guardrails.cjs, .agents/plugins/bkit/hooks/bkit-readguard.cjs, .agents/plugins/bkit/hooks/bkit-rules.cjs, .agents/plugins/bkit/skills/bkit-auto/SKILL.md, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-debug/SKILL.md, .agents/plugins/bkit/skills/bkit-design/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/rules.md, .agents/skills/bkit-auto/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-debug/SKILL.md, .agents/skills/bkit-design/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .agents/skills/mcp-builder/LICENSE.txt, .agents/skills/mcp-builder/reference/evaluation.md, .agents/skills/mcp-builder/reference/mcp_best_practices.md, .agents/skills/mcp-builder/reference/node_mcp_server_v2.md, .agents/skills/mcp-builder/reference/node_mcp_server.md, .agents/skills/mcp-builder/reference/python_mcp_server.md, .agents/skills/mcp-builder/scripts/connections.py, .agents/skills/mcp-builder/scripts/evaluation.py, .agents/skills/mcp-builder/scripts/example_evaluation.xml, .agents/skills/mcp-builder/scripts/requirements.txt, .agents/skills/mcp-builder/SKILL.md, .agents/skills/setup-serena-mcp/SKILL.md, .agents/skills/setup/scripts/install.ps1, .agents/skills/setup/scripts/install.sh, .agents/skills/setup/SKILL.md, .bkit/authoring.md, .bkit/cli.md, .bkit/core/.agents/context.md, .bkit/core/.agents/docs.md, .bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-readguard.cjs, .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs, .bkit/core/.agents/rules.md, .bkit/core/.bkit/authoring.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/install.md, .bkit/core/.bkit/jsonl.md, .bkit/core/.bkit/prompts.md, .bkit/core/.bkit/providers.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/.bkit/trackers.md, .bkit/core/.bkit/workflows.md, .bkit/core/.claude/hooks/bkit-preflight.sh, .bkit/core/docs/templates/bkit-audit-accessibility.md, .bkit/core/docs/templates/bkit-audit-adoption.md, .bkit/core/docs/templates/bkit-audit-analytics.md, .bkit/core/docs/templates/bkit-audit-app-store.md, .bkit/core/docs/templates/bkit-audit-architecture.md, .bkit/core/docs/templates/bkit-audit-config.md, .bkit/core/docs/templates/bkit-audit-cost.md, .bkit/core/docs/templates/bkit-audit-coverage.md, .bkit/core/docs/templates/bkit-audit-database.md, .bkit/core/docs/templates/bkit-audit-dead-code.md, .bkit/core/docs/templates/bkit-audit-deferrals.md, .bkit/core/docs/templates/bkit-audit-dependencies.md, .bkit/core/docs/templates/bkit-audit-documentation.md, .bkit/core/docs/templates/bkit-audit-failures.md, .bkit/core/docs/templates/bkit-audit-flakes.md, .bkit/core/docs/templates/bkit-audit-issues.md, .bkit/core/docs/templates/bkit-audit-llm.md, .bkit/core/docs/templates/bkit-audit-logs.md, .bkit/core/docs/templates/bkit-audit-prompts.md, .bkit/core/docs/templates/bkit-audit-red-team.md, .bkit/core/docs/templates/bkit-audit-reliability.md, .bkit/core/docs/templates/bkit-audit-repo.md, .bkit/core/docs/templates/bkit-audit-security.md, .bkit/core/docs/templates/bkit-audit-slop.md, .bkit/core/docs/templates/bkit-audit-testing.md, .bkit/core/docs/templates/bkit-plan.md, .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts, .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts, .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts, .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts, .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts, .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts, .bkit/core/engine/audits/repo/dogfood-templates.test.ts, .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts, .bkit/core/engine/audits/repo/readme-models.test.ts, .bkit/core/engine/audits/repo/rules-sync.test.ts, .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts, .bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts, .bkit/core/engine/audits/templates/ci-scripts.test.ts, .bkit/core/engine/audits/templates/context-templates.test.ts, .bkit/core/engine/audits/templates/mcp-toolsets.test.ts, .bkit/core/engine/audits/templates/template-ci-yml.test.ts, .bkit/core/engine/audits/templates/template-path-refs.test.ts, .bkit/core/engine/audits/templates/template-shape.test.ts, .bkit/core/engine/audits/templates/templates-content.test.ts, .bkit/core/engine/audits/templates/templates.test.ts, .bkit/core/engine/audits/workflows/catalog-parity.test.ts, .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts, .bkit/core/engine/audits/workflows/untrusted-fence.test.ts, .bkit/core/engine/audits/workflows/workflow-shape.test.ts, .bkit/core/engine/checks/after/github.test.ts, .bkit/core/engine/checks/after/github.ts, .bkit/core/engine/checks/tips/catalogue.test.ts, .bkit/core/engine/checks/tips/catalogue.ts, .bkit/core/engine/checks/tips/detect.test.ts, .bkit/core/engine/checks/tips/detect.ts, .bkit/core/engine/cli.test.ts, .bkit/core/engine/cli.ts, .bkit/core/engine/commands/analysis.test.ts, .bkit/core/engine/commands/analysis.ts, .bkit/core/engine/commands/ci/ci.ts, .bkit/core/engine/commands/comply.test.ts, .bkit/core/engine/commands/comply.ts, .bkit/core/engine/commands/install/doctor.test.ts, .bkit/core/engine/commands/install/doctor.ts, .bkit/core/engine/commands/install/uninstall.test.ts, .bkit/core/engine/commands/install/uninstall.ts, .bkit/core/engine/commands/install/upgrade.integration.test.ts, .bkit/core/engine/commands/launch.test.ts, .bkit/core/engine/commands/launch.ts, .bkit/core/engine/commands/lib.test.ts, .bkit/core/engine/commands/lib.ts, .bkit/core/engine/commands/stats.ts, .bkit/core/engine/commands/workflow/audit-report.test.ts, .bkit/core/engine/commands/workflow/audit-report.ts, .bkit/core/engine/commands/workflow/branches.test.ts, .bkit/core/engine/commands/workflow/branches.ts, .bkit/core/engine/commands/workflow/challenge.test.ts, .bkit/core/engine/commands/workflow/challenge.ts, .bkit/core/engine/commands/workflow/context.test.ts, .bkit/core/engine/commands/workflow/context.ts, .bkit/core/engine/commands/workflow/decisions.test.ts, .bkit/core/engine/commands/workflow/decisions.ts, .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts, .bkit/core/engine/commands/workflow/issues.test.ts, .bkit/core/engine/commands/workflow/issues.ts, .bkit/core/engine/commands/workflow/ledgers.test.ts, .bkit/core/engine/commands/workflow/ledgers.ts, .bkit/core/engine/commands/workflow/open-decision.test.ts, .bkit/core/engine/commands/workflow/plan-blocks.test.ts, .bkit/core/engine/commands/workflow/plan-blocks.ts, .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts, .bkit/core/engine/commands/workflow/prs.ts, .bkit/core/engine/commands/workflow/roadmap.test.ts, .bkit/core/engine/commands/workflow/roadmap.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts, .bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/runs.test.ts, .bkit/core/engine/commands/workflow/step-table.test.ts, .bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/steps.test.ts, .bkit/core/engine/commands/workflow/steps.ts, .bkit/core/engine/commands/workflow/summary.test.ts, .bkit/core/engine/commands/workflow/summary.ts, .bkit/core/engine/commands/workflow/tasks.test.ts, .bkit/core/engine/commands/workflow/tasks.ts, .bkit/core/engine/commands/workflow/tests-changed.test.ts, .bkit/core/engine/commands/workflow/tests-changed.ts, .bkit/core/engine/commands/workflow/tests.test.ts, .bkit/core/engine/commands/workflow/tests.ts, .bkit/core/engine/commands/workflow/workflows.test.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/worktrees.integration.test.ts, .bkit/core/engine/commands/workflow/worktrees.test.ts, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/install/manifest.ts, .bkit/core/engine/install/modules/antigravity.test.ts, .bkit/core/engine/install/modules/antigravity.ts, .bkit/core/engine/install/modules/codex.ts, .bkit/core/engine/install/modules/core.integration.test.ts, .bkit/core/engine/install/modules/core.test.ts, .bkit/core/engine/install/modules/core.ts, .bkit/core/engine/install/payload-links.ts, .bkit/core/engine/install/project-docs.test.ts, .bkit/core/engine/install/project-docs.ts, .bkit/core/engine/install/template-copies.integration.test.ts, .bkit/core/engine/install/template-copies.ts, .bkit/core/engine/install/write.test.ts, .bkit/core/engine/install/write.ts, .bkit/core/engine/ledgers/journal.integration.test.ts, .bkit/core/engine/ledgers/journal.test.ts, .bkit/core/engine/ledgers/journal.ts, .bkit/core/engine/ledgers/telemetry.test.ts, .bkit/core/engine/ledgers/telemetry.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/engine/render/hosts.test.ts, .bkit/core/engine/render/hosts.ts, .bkit/core/engine/shared/json.test.ts, .bkit/core/engine/shared/json.ts, .bkit/core/engine/shared/package-roots.test.ts, .bkit/core/engine/shared/package-roots.ts, .bkit/core/engine/shared/settings.ts, .bkit/core/engine/tools/instructions-coverage.test.ts, .bkit/core/engine/tools/instructions.test.ts, .bkit/core/engine/tools/instructions.ts, .bkit/core/hooks/antigravity-hook.js, .bkit/core/hooks/preflight-rules.sh, .bkit/core/hooks/readguard-engine.js, .bkit/core/hooks/readguard-payload.js, .bkit/core/prompts/bkit-audit-generate.md, .bkit/core/prompts/bkit-build-challenge-1.md, .bkit/core/prompts/bkit-build-challenge-2.md, .bkit/core/prompts/bkit-build-install-skills.md, .bkit/core/prompts/bkit-build-plan-convert.md, .bkit/core/prompts/bkit-build-plan-current.md, .bkit/core/prompts/bkit-build-plan-gaps-remediate.md, .bkit/core/prompts/bkit-build-plan-tasks.md, .bkit/core/prompts/bkit-build-plan-tests.md, .bkit/core/prompts/bkit-build-plan-verify.md, .bkit/core/prompts/bkit-debug-abort-handover.md, .bkit/core/prompts/bkit-debug-failure-diagnose.md, .bkit/core/prompts/bkit-debug-failure-remediate.md, .bkit/core/prompts/bkit-debug-failure-reproduce.md, .bkit/core/prompts/bkit-debug-failure-soak.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-1.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-2.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-3.md, .bkit/core/prompts/bkit-design-generate.md, .bkit/core/prompts/bkit-design-organise.md, .bkit/core/prompts/bkit-design-review-1.md, .bkit/core/prompts/bkit-design-review-2.md, .bkit/core/prompts/bkit-design-spike.md, .bkit/core/prompts/bkit-design-update.md, .bkit/core/prompts/bkit-plan-generate.md, .bkit/core/prompts/bkit-plan-review-1.md, .bkit/core/prompts/bkit-plan-review-2.md, .bkit/core/prompts/bkit-plan-scope-check.md, .bkit/core/prompts/bkit-plan-update.md, .bkit/core/prompts/bkit-ship-conflict-resolve.md, .bkit/core/prompts/bkit-ship-deferred-sweep.md, .bkit/core/prompts/bkit-ship-update-docs.md, .bkit/core/prompts/bkit-utility-compress-markdown.md, .bkit/core/prompts/bkit-utility-update-decisions.md, .bkit/core/prompts/bkit-utility-update-deferrals.md, .bkit/core/prompts/bkit-utility-update-documentation.md, .bkit/core/prompts/bkit-utility-update-failures.md, .bkit/core/prompts/bkit-utility-update-knowledge.md, .bkit/core/prompts/bkit-utility-update-roadmap.md, .bkit/core/prompts/bkit-utility-update-tracker.md, .bkit/core/workflows/bkit-auto.md, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-design.md, .bkit/core/workflows/bkit-plan.md, .bkit/core/workflows/bkit-ship.md, .bkit/friction.jsonl, .bkit/install.md, .bkit/instructions.md, .bkit/issues.jsonl, .bkit/jsonl.md, .bkit/prompts.md, .bkit/providers.md, .bkit/README.md, .bkit/shared/.agents/plugins/bkit/hooks.json, .bkit/stats.jsonl, .bkit/templates.md, .bkit/templates/.cursor/Dockerfile, .bkit/templates/.github/dependabot.yml, .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml, .bkit/templates/.github/renovate.json5, .bkit/templates/.github/workflows/bkit-ci.yml, .bkit/templates/.graphifyignore, .bkit/templates/.serena/project.yml, .bkit/templates/.vale.ini, .bkit/templates/context/bkit-serena.md, .bkit/templates/context/bkit-tavily.md, .bkit/templates/docs/deployments.md, .bkit/templates/scripts/ci/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-test-awake.mjs, .bkit/templates/scripts/ci/bkit-test-awake.test.mjs, .bkit/templates/scripts/launchd/bkit-launchd.env.example, .bkit/templates/scripts/serena/bkit-serena-mcp.sh, .bkit/templates/scripts/serena/bkit-serena.antigravity.json, .bkit/templates/scripts/serena/bkit-serena.codex.toml, .bkit/templates/scripts/serena/bkit-serena.opencode.json, .bkit/trackers.md, .bkit/version, .bkit/workflows.md, .claude/agents/bkit-audit-generate.md, .claude/agents/bkit-build-challenge-1.md, .claude/agents/bkit-build-challenge-2.md, .claude/agents/bkit-build-install-skills.md, .claude/agents/bkit-build-plan-convert.md, .claude/agents/bkit-build-plan-current.md, .claude/agents/bkit-build-plan-gaps-remediate.md, .claude/agents/bkit-build-plan-tasks.md, .claude/agents/bkit-build-plan-tests.md, .claude/agents/bkit-build-plan-verify.md, .claude/agents/bkit-debug-abort-handover.md, .claude/agents/bkit-debug-failure-diagnose.md, .claude/agents/bkit-debug-failure-remediate.md, .claude/agents/bkit-debug-failure-reproduce.md, .claude/agents/bkit-debug-failure-soak.md, .claude/agents/bkit-design-brainstorm-ideate-1.md, .claude/agents/bkit-design-brainstorm-ideate-2.md, .claude/agents/bkit-design-brainstorm-ideate-3.md, .claude/agents/bkit-design-generate.md, .claude/agents/bkit-design-organise.md, .claude/agents/bkit-design-review-1.md, .claude/agents/bkit-design-review-2.md, .claude/agents/bkit-design-spike.md, .claude/agents/bkit-design-update.md, .claude/agents/bkit-plan-generate.md, .claude/agents/bkit-plan-review-1.md, .claude/agents/bkit-plan-review-2.md, .claude/agents/bkit-plan-scope-check.md, .claude/agents/bkit-plan-update.md, .claude/agents/bkit-ship-conflict-resolve.md, .claude/agents/bkit-ship-deferred-sweep.md, .claude/agents/bkit-ship-update-docs.md, .claude/agents/bkit-utility-compress-markdown.md, .claude/agents/bkit-utility-update-decisions.md, .claude/agents/bkit-utility-update-deferrals.md, .claude/agents/bkit-utility-update-documentation.md, .claude/agents/bkit-utility-update-failures.md, .claude/agents/bkit-utility-update-knowledge.md, .claude/agents/bkit-utility-update-roadmap.md, .claude/agents/bkit-utility-update-tracker.md, .claude/agents/utility-new-release.md, .claude/agents/utility-pre-release-check.md, .claude/commands/bkit-auto.md, .claude/commands/bkit-build.md, .claude/commands/bkit-debug.md, .claude/commands/bkit-design.md, .claude/commands/bkit-plan.md, .claude/commands/bkit-ship.md, .claude/hooks/bkit-preflight.sh, .claude/hooks/bkit-readguard.cjs, .claude/settings.json, .codex/agents/bkit-audit-generate.toml, .codex/agents/bkit-build-challenge-1.toml, .codex/agents/bkit-build-challenge-2.toml, .codex/agents/bkit-build-install-skills.toml, .codex/agents/bkit-build-plan-convert.toml, .codex/agents/bkit-build-plan-current.toml, .codex/agents/bkit-build-plan-gaps-remediate.toml, .codex/agents/bkit-build-plan-tasks.toml, .codex/agents/bkit-build-plan-tests.toml, .codex/agents/bkit-build-plan-verify.toml, .codex/agents/bkit-debug-abort-handover.toml, .codex/agents/bkit-debug-failure-diagnose.toml, .codex/agents/bkit-debug-failure-remediate.toml, .codex/agents/bkit-debug-failure-reproduce.toml, .codex/agents/bkit-debug-failure-soak.toml, .codex/agents/bkit-design-brainstorm-ideate-1.toml, .codex/agents/bkit-design-brainstorm-ideate-2.toml, .codex/agents/bkit-design-brainstorm-ideate-3.toml, .codex/agents/bkit-design-generate.toml, .codex/agents/bkit-design-organise.toml, .codex/agents/bkit-design-review-1.toml, .codex/agents/bkit-design-review-2.toml, .codex/agents/bkit-design-spike.toml, .codex/agents/bkit-design-update.toml, .codex/agents/bkit-plan-generate.toml, .codex/agents/bkit-plan-review-1.toml, .codex/agents/bkit-plan-review-2.toml, .codex/agents/bkit-plan-scope-check.toml, .codex/agents/bkit-plan-update.toml, .codex/agents/bkit-ship-conflict-resolve.toml, .codex/agents/bkit-ship-deferred-sweep.toml, .codex/agents/bkit-ship-update-docs.toml, .codex/agents/bkit-utility-compress-markdown.toml, .codex/agents/bkit-utility-update-decisions.toml, .codex/agents/bkit-utility-update-deferrals.toml, .codex/agents/bkit-utility-update-documentation.toml, .codex/agents/bkit-utility-update-failures.toml, .codex/agents/bkit-utility-update-knowledge.toml, .codex/agents/bkit-utility-update-roadmap.toml, .codex/agents/bkit-utility-update-tracker.toml, .codex/agents/utility-new-release.toml, .codex/agents/utility-pre-release-check.toml, .codex/config.toml, .codex/hooks/bkit-guardrails.cjs, .codex/hooks/bkit-readguard.cjs, .cursor/agents/bkit-audit-generate.md, .cursor/agents/bkit-build-challenge-1.md, .cursor/agents/bkit-build-challenge-2.md, .cursor/agents/bkit-build-install-skills.md, .cursor/agents/bkit-build-plan-convert.md, .cursor/agents/bkit-build-plan-current.md, .cursor/agents/bkit-build-plan-gaps-remediate.md, .cursor/agents/bkit-build-plan-tasks.md, .cursor/agents/bkit-build-plan-tests.md, .cursor/agents/bkit-build-plan-verify.md, .cursor/agents/bkit-debug-abort-handover.md, .cursor/agents/bkit-debug-failure-diagnose.md, .cursor/agents/bkit-debug-failure-remediate.md, .cursor/agents/bkit-debug-failure-reproduce.md, .cursor/agents/bkit-debug-failure-soak.md, .cursor/agents/bkit-design-brainstorm-ideate-1.md, .cursor/agents/bkit-design-brainstorm-ideate-2.md, .cursor/agents/bkit-design-brainstorm-ideate-3.md, .cursor/agents/bkit-design-generate.md, .cursor/agents/bkit-design-organise.md, .cursor/agents/bkit-design-review-1.md, .cursor/agents/bkit-design-review-2.md, .cursor/agents/bkit-design-spike.md, .cursor/agents/bkit-design-update.md, .cursor/agents/bkit-plan-generate.md, .cursor/agents/bkit-plan-review-1.md, .cursor/agents/bkit-plan-review-2.md, .cursor/agents/bkit-plan-scope-check.md, .cursor/agents/bkit-plan-update.md, .cursor/agents/bkit-ship-conflict-resolve.md, .cursor/agents/bkit-ship-deferred-sweep.md, .cursor/agents/bkit-ship-update-docs.md, .cursor/agents/bkit-utility-compress-markdown.md, .cursor/agents/bkit-utility-update-decisions.md, .cursor/agents/bkit-utility-update-deferrals.md, .cursor/agents/bkit-utility-update-documentation.md, .cursor/agents/bkit-utility-update-failures.md, .cursor/agents/bkit-utility-update-knowledge.md, .cursor/agents/bkit-utility-update-roadmap.md, .cursor/agents/bkit-utility-update-tracker.md, .cursor/commands/bkit-auto.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-debug.md, .cursor/commands/bkit-design.md, .cursor/commands/bkit-plan.md, .cursor/commands/bkit-ship.md, .cursor/Dockerfile, .cursor/hooks/bkit-preflight.sh, .cursor/hooks/bkit-readguard.cjs, .github/assets/bkit-fences-dark.png, .github/assets/bkit-fences-dark.svg, .github/assets/bkit-fences-light.png, .github/assets/bkit-fences-light.svg, .github/assets/bkit-models-dark.png, .github/assets/bkit-models-dark.svg, .github/assets/bkit-models-light.png, .github/assets/bkit-models-light.svg, .github/ISSUE_TEMPLATE/bkit-bug.yml, .github/ISSUE_TEMPLATE/bkit-change.yml, .github/ISSUE_TEMPLATE/bkit-idea.yml, .github/renovate.json5, .github/workflows/bkit-ci.yml, .graphifyignore, .opencode/agents/bkit-audit-generate.md, .opencode/agents/bkit-build-challenge-1.md, .opencode/agents/bkit-build-challenge-2.md, .opencode/agents/bkit-build-install-skills.md, .opencode/agents/bkit-build-plan-convert.md, .opencode/agents/bkit-build-plan-current.md, .opencode/agents/bkit-build-plan-gaps-remediate.md, .opencode/agents/bkit-build-plan-tasks.md, .opencode/agents/bkit-build-plan-tests.md, .opencode/agents/bkit-build-plan-verify.md, .opencode/agents/bkit-debug-abort-handover.md, .opencode/agents/bkit-debug-failure-diagnose.md, .opencode/agents/bkit-debug-failure-remediate.md, .opencode/agents/bkit-debug-failure-reproduce.md, .opencode/agents/bkit-debug-failure-soak.md, .opencode/agents/bkit-design-brainstorm-ideate-1.md, .opencode/agents/bkit-design-brainstorm-ideate-2.md, .opencode/agents/bkit-design-brainstorm-ideate-3.md, .opencode/agents/bkit-design-generate.md, .opencode/agents/bkit-design-organise.md, .opencode/agents/bkit-design-review-1.md, .opencode/agents/bkit-design-review-2.md, .opencode/agents/bkit-design-spike.md, .opencode/agents/bkit-design-update.md, .opencode/agents/bkit-plan-generate.md, .opencode/agents/bkit-plan-review-1.md, .opencode/agents/bkit-plan-review-2.md, .opencode/agents/bkit-plan-scope-check.md, .opencode/agents/bkit-plan-update.md, .opencode/agents/bkit-ship-conflict-resolve.md, .opencode/agents/bkit-ship-deferred-sweep.md, .opencode/agents/bkit-ship-update-docs.md, .opencode/agents/bkit-utility-compress-markdown.md, .opencode/agents/bkit-utility-update-decisions.md, .opencode/agents/bkit-utility-update-deferrals.md, .opencode/agents/bkit-utility-update-documentation.md, .opencode/agents/bkit-utility-update-failures.md, .opencode/agents/bkit-utility-update-knowledge.md, .opencode/agents/bkit-utility-update-roadmap.md, .opencode/agents/bkit-utility-update-tracker.md, .opencode/agents/utility-new-release.md, .opencode/agents/utility-pre-release-check.md, .opencode/commands/bkit-auto.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-debug.md, .opencode/commands/bkit-design.md, .opencode/commands/bkit-plan.md, .opencode/commands/bkit-ship.md, .opencode/opencode.json, .opencode/plugin/bkit-readguard.js, .serena/project.yml, .trivyignore.yaml, .vale.ini, DETAILS.md, dist/checks/after/github.js, dist/checks/tips/catalogue.js, dist/checks/tips/detect.js, dist/cli.js, dist/commands/analysis.js, dist/commands/ci/ci.js, dist/commands/comply.js, dist/commands/install/doctor.js, dist/commands/install/uninstall.js, dist/commands/launch.js, dist/commands/lib.js, dist/commands/stats.js, dist/commands/workflow/audit-report.js, dist/commands/workflow/branches.js, dist/commands/workflow/challenge.js, dist/commands/workflow/context.js, dist/commands/workflow/decisions.js, dist/commands/workflow/issues.js, dist/commands/workflow/ledgers.js, dist/commands/workflow/plan-blocks.js, dist/commands/workflow/prs.js, dist/commands/workflow/roadmap.js, dist/commands/workflow/run-facts.js, dist/commands/workflow/step-table.js, dist/commands/workflow/steps.js, dist/commands/workflow/summary.js, dist/commands/workflow/tasks.js, dist/commands/workflow/tests-changed.js, dist/commands/workflow/tests.js, dist/commands/workflow/workflows.js, dist/commands/workflow/worktrees.js, dist/install/manifest.js, dist/install/modules/antigravity.js, dist/install/modules/codex.js, dist/install/modules/core.js, dist/install/payload-links.js, dist/install/project-docs.js, dist/install/template-copies.js, dist/install/write.js, dist/ledgers/journal.js, dist/ledgers/telemetry.js, dist/render/hosts.js, dist/shared/json.js, dist/shared/package-roots.js, dist/shared/settings.js, dist/tools/instructions.js, docs/architecture.md, docs/audits/202611/agent-rules.md, docs/capabilities.md, docs/components.md, docs/decisions.jsonl, docs/deferrals.jsonl, docs/deployments.md, docs/failures.jsonl, docs/knowledge.jsonl, docs/migrations.md, docs/noise.md, docs/observability.md, docs/roadmap.md, docs/security.md, docs/setup.md, docs/templates/bkit-audit-accessibility.md, docs/templates/bkit-audit-adoption.md, docs/templates/bkit-audit-analytics.md, docs/templates/bkit-audit-app-store.md, docs/templates/bkit-audit-architecture.md, docs/templates/bkit-audit-config.md, docs/templates/bkit-audit-cost.md, docs/templates/bkit-audit-coverage.md, docs/templates/bkit-audit-database.md, docs/templates/bkit-audit-dead-code.md, docs/templates/bkit-audit-deferrals.md, docs/templates/bkit-audit-dependencies.md, docs/templates/bkit-audit-documentation.md, docs/templates/bkit-audit-failures.md, docs/templates/bkit-audit-flakes.md, docs/templates/bkit-audit-issues.md, docs/templates/bkit-audit-llm.md, docs/templates/bkit-audit-logs.md, docs/templates/bkit-audit-prompts.md, docs/templates/bkit-audit-red-team.md, docs/templates/bkit-audit-reliability.md, docs/templates/bkit-audit-repo.md, docs/templates/bkit-audit-security.md, docs/templates/bkit-audit-slop.md, docs/templates/bkit-audit-testing.md, docs/templates/bkit-plan.md, docs/testing.md, package.json, README.md, scripts/ci/bkit-test-awake.mjs, scripts/ci/bkit-test-awake.test.mjs, scripts/ci/bkit-test-file.mjs, scripts/gate/bkit-gate-changed.mjs, scripts/gate/bkit-gate-changed.test.mjs, scripts/gate/bkit-text-ceiling.json, scripts/gate/bkit-text-ceiling.mjs, scripts/harvest/bkit-harvest.mjs, scripts/harvest/bkit-harvest.test.mjs, scripts/readme/readme-art.mjs, scripts/serena/bkit-serena-mcp.sh, scripts/serena/bkit-serena.antigravity.json, scripts/serena/bkit-serena.codex.toml, scripts/serena/bkit-serena.opencode.json, skills-lock.json, tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt, vitest.setup.ts

 .agents/context.md                                 |    9 +-
 .agents/docs.md                                    |   23 +-
 .agents/plugins/bkit/agents/bkit-audit-generate.md |   71 +-
 .../plugins/bkit/agents/bkit-build-challenge-1.md  |   29 +-
 .../plugins/bkit/agents/bkit-build-challenge-2.md  |   34 +-
 .../bkit/agents/bkit-build-install-skills.md       |   18 +-
 .../plugins/bkit/agents/bkit-build-plan-convert.md |   46 +-
 .../plugins/bkit/agents/bkit-build-plan-current.md |   26 +-
 .../bkit/agents/bkit-build-plan-gaps-remediate.md  |   73 +-
 .../plugins/bkit/agents/bkit-build-plan-tasks.md   |   73 +-
 .../plugins/bkit/agents/bkit-build-plan-tests.md   |   36 +-
 .../plugins/bkit/agents/bkit-build-plan-verify.md  |   45 +-
 .../bkit/agents/bkit-debug-abort-handover.md       |   29 +-
 .../bkit/agents/bkit-debug-failure-diagnose.md     |   63 +-
 .../bkit/agents/bkit-debug-failure-remediate.md    |   73 +-
 .../bkit/agents/bkit-debug-failure-reproduce.md    |   47 +-
 .../plugins/bkit/agents/bkit-debug-failure-soak.md |   55 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-1.md |   17 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-2.md |   15 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-3.md |   16 +-
 .../plugins/bkit/agents/bkit-design-generate.md    |   41 +-
 .../plugins/bkit/agents/bkit-design-organise.md    |   20 +-
 .../plugins/bkit/agents/bkit-design-review-1.md    |   28 +-
 .../plugins/bkit/agents/bkit-design-review-2.md    |   21 +-
 .agents/plugins/bkit/agents/bkit-design-spike.md   |   27 +-
 .agents/plugins/bkit/agents/bkit-design-update.md  |   48 +-
 .agents/plugins/bkit/agents/bkit-plan-generate.md  |   87 +-
 .agents/plugins/bkit/agents/bkit-plan-review-1.md  |   36 +-
 .agents/plugins/bkit/agents/bkit-plan-review-2.md  |   38 +-
 .../plugins/bkit/agents/bkit-plan-scope-check.md   |   29 +-
 .agents/plugins/bkit/agents/bkit-plan-update.md    |   65 +-
 .../bkit/agents/bkit-ship-conflict-resolve.md      |   29 +-
 .../bkit/agents/bkit-ship-deferred-sweep.md        |   32 +-
 .../plugins/bkit/agents/bkit-ship-update-docs.md   |   49 +-
 .../bkit/agents/bkit-utility-compress-markdown.md  |   21 +-
 .../bkit/agents/bkit-utility-update-decisions.md   |   80 +-
 .../bkit/agents/bkit-utility-update-deferrals.md   |   90 +-
 .../agents/bkit-utility-update-documentation.md    |   50 +-
 .../bkit/agents/bkit-utility-update-failures.md    |   92 +-
 .../bkit/agents/bkit-utility-update-knowledge.md   |   81 +-
 .../bkit/agents/bkit-utility-update-roadmap.md     |   26 +-
 .../bkit/agents/bkit-utility-update-tracker.md     |   25 +-
 .agents/plugins/bkit/hooks.json                    |   23 +-
 .agents/plugins/bkit/hooks/bkit-gateguard.cjs      |  269 ++-
 .agents/plugins/bkit/hooks/bkit-guardrails.cjs     |  266 ++-
 .agents/plugins/bkit/hooks/bkit-readguard.cjs      |  323 ++-
 .agents/plugins/bkit/hooks/bkit-rules.cjs          |  322 ++-
 .agents/plugins/bkit/skills/bkit-auto/SKILL.md     |   14 +-
 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |  179 +-
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |   73 +-
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |   86 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |   94 +-
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |   55 +-
 .agents/rules.md                                   |  121 +-
 .agents/skills/bkit-auto/SKILL.md                  |   12 +-
 .agents/skills/bkit-build/SKILL.md                 |  146 +-
 .agents/skills/bkit-debug/SKILL.md                 |   58 +-
 .agents/skills/bkit-design/SKILL.md                |   73 +-
 .agents/skills/bkit-plan/SKILL.md                  |   77 +-
 .agents/skills/bkit-ship/SKILL.md                  |   41 +-
 .agents/skills/mcp-builder/LICENSE.txt             |  202 ++
 .agents/skills/mcp-builder/SKILL.md                |  252 +++
 .agents/skills/mcp-builder/reference/evaluation.md |  602 +++++
 .../mcp-builder/reference/mcp_best_practices.md    |  249 +++
 .../mcp-builder/reference/node_mcp_server.md       |  972 ++++++++
 .../mcp-builder/reference/node_mcp_server_v2.md    |  747 +++++++
 .../mcp-builder/reference/python_mcp_server.md     |  719 ++++++
 .agents/skills/mcp-builder/scripts/connections.py  |  151 ++
 .agents/skills/mcp-builder/scripts/evaluation.py   |  373 ++++
 .../mcp-builder/scripts/example_evaluation.xml     |   22 +
 .../skills/mcp-builder/scripts/requirements.txt    |    2 +
 .agents/skills/setup-serena-mcp/SKILL.md           |  119 +
 .agents/skills/setup/SKILL.md                      |  234 ++
 .agents/skills/setup/scripts/install.ps1           |  167 ++
 .agents/skills/setup/scripts/install.sh            |  186 ++
 .bkit/README.md                                    |   20 +-
 .bkit/authoring.md                                 |   14 +-
 .bkit/cli.md                                       |   21 +-
 .bkit/core/.agents/context.md                      |    6 +-
 .bkit/core/.agents/docs.md                         |    9 +-
 .../.agents/plugins/bkit/hooks/bkit-gateguard.cjs  |   28 +-
 .../.agents/plugins/bkit/hooks/bkit-guardrails.cjs |   17 +-
 .../.agents/plugins/bkit/hooks/bkit-readguard.cjs  |   18 +-
 .../core/.agents/plugins/bkit/hooks/bkit-rules.cjs |   73 +-
 .bkit/core/.agents/rules.md                        |  108 +-
 .bkit/core/.bkit/README.md                         |   20 +-
 .bkit/core/.bkit/authoring.md                      |   14 +-
 .bkit/core/.bkit/cli.md                            |   21 +-
 .bkit/core/.bkit/install.md                        |   15 +-
 .bkit/core/.bkit/jsonl.md                          |   39 +-
 .bkit/core/.bkit/prompts.md                        |  237 +-
 .bkit/core/.bkit/providers.md                      |  222 +-
 .bkit/core/.bkit/templates.md                      |   48 +-
 .bkit/core/.bkit/trackers.md                       |   16 +-
 .bkit/core/.bkit/workflows.md                      |  158 +-
 .bkit/core/.claude/hooks/bkit-preflight.sh         |    3 +-
 .../docs/templates/bkit-audit-accessibility.md     |    2 +-
 .bkit/core/docs/templates/bkit-audit-adoption.md   |   18 -
 .bkit/core/docs/templates/bkit-audit-analytics.md  |    8 +-
 .bkit/core/docs/templates/bkit-audit-app-store.md  |    6 +-
 .../core/docs/templates/bkit-audit-architecture.md |    6 +-
 .bkit/core/docs/templates/bkit-audit-config.md     |    2 +-
 .bkit/core/docs/templates/bkit-audit-cost.md       |    2 +-
 .bkit/core/docs/templates/bkit-audit-coverage.md   |    2 +-
 .bkit/core/docs/templates/bkit-audit-database.md   |    6 +-
 .bkit/core/docs/templates/bkit-audit-dead-code.md  |    2 +-
 .bkit/core/docs/templates/bkit-audit-deferrals.md  |    4 +-
 .../core/docs/templates/bkit-audit-dependencies.md |   10 +-
 .../docs/templates/bkit-audit-documentation.md     |   28 +-
 .bkit/core/docs/templates/bkit-audit-failures.md   |    4 +-
 .bkit/core/docs/templates/bkit-audit-flakes.md     |    2 +-
 .bkit/core/docs/templates/bkit-audit-issues.md     |    4 +-
 .bkit/core/docs/templates/bkit-audit-llm.md        |    4 +-
 .bkit/core/docs/templates/bkit-audit-logs.md       |    2 +-
 .bkit/core/docs/templates/bkit-audit-prompts.md    |    2 +-
 .bkit/core/docs/templates/bkit-audit-red-team.md   |    4 +-
 .../core/docs/templates/bkit-audit-reliability.md  |   10 +-
 .bkit/core/docs/templates/bkit-audit-repo.md       |    4 +-
 .bkit/core/docs/templates/bkit-audit-security.md   |    6 +-
 .bkit/core/docs/templates/bkit-audit-slop.md       |    4 +-
 .bkit/core/docs/templates/bkit-audit-testing.md    |    2 +-
 .bkit/core/docs/templates/bkit-plan.md             |   18 +-
 .../antigravity-hook-commands.integration.test.ts  |   50 +-
 .../hooks/gateguard-dogfood.integration.test.ts    |   19 +-
 .../guardrails-antigravity.integration.test.ts     |  706 +++++-
 .../audits/hooks/preflight-sh.integration.test.ts  |   31 +
 .../hooks/readguard-parity.integration.test.ts     |  266 ++-
 .../session-rules-advisory.integration.test.ts     |   38 +-
 .../engine/audits/repo/agent-text-ceiling.test.ts  |    4 +-
 .../engine/audits/repo/dogfood-templates.test.ts   |  101 +-
 .../audits/repo/no-node-modules-symlink.test.ts    |  608 +++++
 .../core/engine/audits/repo/readme-models.test.ts  |    2 +-
 .bkit/core/engine/audits/repo/rules-sync.test.ts   |    8 +-
 .../engine/audits/repo/shipped-docs-refs.test.ts   |  173 +-
 .../repo/vitest-corepack-cache.integration.test.ts |   91 +
 .../engine/audits/templates/ci-scripts.test.ts     |  108 +
 .../audits/templates/context-templates.test.ts     |  110 +
 .../engine/audits/templates/mcp-toolsets.test.ts   |  153 +-
 .../audits/templates/template-ci-yml.test.ts       |   22 +
 .../audits/templates/template-path-refs.test.ts    |   35 +-
 .../engine/audits/templates/template-shape.test.ts |    1 -
 .../audits/templates/templates-content.test.ts     |  409 +++-
 .../core/engine/audits/templates/templates.test.ts |    1 +
 .../engine/audits/workflows/catalog-parity.test.ts |   52 +
 .../debug-ci-evidence.integration.test.ts          |   40 +
 .../audits/workflows/untrusted-fence.test.ts       |   20 +
 .../engine/audits/workflows/workflow-shape.test.ts |  570 +++--
 .bkit/core/engine/checks/after/github.test.ts      |  146 +-
 .bkit/core/engine/checks/after/github.ts           |   20 +-
 .bkit/core/engine/checks/tips/catalogue.test.ts    |  422 ++++
 .bkit/core/engine/checks/tips/catalogue.ts         |  149 +-
 .bkit/core/engine/checks/tips/detect.test.ts       | 1080 ++++++++-
 .bkit/core/engine/checks/tips/detect.ts            |  634 +++++-
 .bkit/core/engine/cli.test.ts                      |   43 +
 .bkit/core/engine/cli.ts                           |   32 +-
 .bkit/core/engine/commands/analysis.test.ts        |    3 +
 .bkit/core/engine/commands/analysis.ts             |    7 +-
 .bkit/core/engine/commands/ci/ci.ts                |    2 +-
 .bkit/core/engine/commands/comply.test.ts          |   75 +
 .bkit/core/engine/commands/comply.ts               |   13 +
 .bkit/core/engine/commands/install/doctor.test.ts  |  162 +-
 .bkit/core/engine/commands/install/doctor.ts       |   97 +-
 .../core/engine/commands/install/uninstall.test.ts |  115 +-
 .bkit/core/engine/commands/install/uninstall.ts    |    6 +-
 .../commands/install/upgrade.integration.test.ts   |  239 +-
 .bkit/core/engine/commands/launch.test.ts          |  329 ++-
 .bkit/core/engine/commands/launch.ts               |   74 +-
 .bkit/core/engine/commands/lib.test.ts             |   82 +-
 .bkit/core/engine/commands/lib.ts                  |   13 +-
 .bkit/core/engine/commands/stats.ts                |    7 +-
 .../engine/commands/workflow/audit-report.test.ts  |  285 ++-
 .../core/engine/commands/workflow/audit-report.ts  |  111 +-
 .../core/engine/commands/workflow/branches.test.ts |   43 +
 .bkit/core/engine/commands/workflow/branches.ts    |   27 +-
 .../engine/commands/workflow/challenge.test.ts     |   78 +-
 .bkit/core/engine/commands/workflow/challenge.ts   |   35 +-
 .../core/engine/commands/workflow/context.test.ts  |   58 +
 .bkit/core/engine/commands/workflow/context.ts     |   22 +-
 .../engine/commands/workflow/decisions.test.ts     |  284 ++-
 .bkit/core/engine/commands/workflow/decisions.ts   |  142 +-
 .../workflow/gate-rerun.integration.test.ts        |  209 ++
 .bkit/core/engine/commands/workflow/issues.test.ts |  217 +-
 .bkit/core/engine/commands/workflow/issues.ts      |   71 +-
 .../core/engine/commands/workflow/ledgers.test.ts  |  867 +++++++
 .bkit/core/engine/commands/workflow/ledgers.ts     |  202 +-
 .../engine/commands/workflow/open-decision.test.ts |   16 +
 .../engine/commands/workflow/plan-blocks.test.ts   |   74 +-
 .bkit/core/engine/commands/workflow/plan-blocks.ts |   78 +-
 .../workflow/planned-test-lock.integration.test.ts | 1168 +++++++++-
 .bkit/core/engine/commands/workflow/prs.ts         |    6 +-
 .../core/engine/commands/workflow/roadmap.test.ts  |   41 +
 .bkit/core/engine/commands/workflow/roadmap.ts     |    1 +
 .../engine/commands/workflow/run-facts.test.ts     |  438 ++++
 .bkit/core/engine/commands/workflow/run-facts.ts   |  189 +-
 .bkit/core/engine/commands/workflow/runs.test.ts   |    1 +
 .../engine/commands/workflow/step-table.test.ts    |    1 +
 .bkit/core/engine/commands/workflow/step-table.ts  |    1 +
 .bkit/core/engine/commands/workflow/steps.test.ts  | 1969 +++++++++++++++-
 .bkit/core/engine/commands/workflow/steps.ts       |  842 ++++---
 .../core/engine/commands/workflow/summary.test.ts  |  414 +++-
 .bkit/core/engine/commands/workflow/summary.ts     |  128 +-
 .bkit/core/engine/commands/workflow/tasks.test.ts  |  829 ++++++-
 .bkit/core/engine/commands/workflow/tasks.ts       |  350 ++-
 .../engine/commands/workflow/tests-changed.test.ts |   85 +
 .../core/engine/commands/workflow/tests-changed.ts |   39 +-
 .bkit/core/engine/commands/workflow/tests.test.ts  | 1503 ++++++++++++-
 .bkit/core/engine/commands/workflow/tests.ts       |  716 +++++-
 .../engine/commands/workflow/workflows.test.ts     |  794 ++++++-
 .bkit/core/engine/commands/workflow/workflows.ts   |  332 ++-
 .../workflow/worktrees.integration.test.ts         | 1086 ++++++++-
 .../engine/commands/workflow/worktrees.test.ts     |    2 +
 .bkit/core/engine/commands/workflow/worktrees.ts   |  810 ++++++-
 .bkit/core/engine/install/manifest.ts              |   20 +-
 .../engine/install/modules/antigravity.test.ts     |  154 +-
 .bkit/core/engine/install/modules/antigravity.ts   |   20 +-
 .bkit/core/engine/install/modules/codex.ts         |   33 +-
 .../install/modules/core.integration.test.ts       |    1 +
 .bkit/core/engine/install/modules/core.test.ts     |    7 +-
 .bkit/core/engine/install/modules/core.ts          |    2 +-
 .bkit/core/engine/install/payload-links.ts         |    4 +-
 .bkit/core/engine/install/project-docs.test.ts     |   48 +
 .bkit/core/engine/install/project-docs.ts          |   59 +-
 .../install/template-copies.integration.test.ts    |   16 +-
 .bkit/core/engine/install/template-copies.ts       |    6 +-
 .bkit/core/engine/install/write.test.ts            |  779 ++++++-
 .bkit/core/engine/install/write.ts                 |  163 +-
 .../engine/ledgers/journal.integration.test.ts     |   56 +
 .bkit/core/engine/ledgers/journal.test.ts          |   75 +
 .bkit/core/engine/ledgers/journal.ts               |    8 +-
 .bkit/core/engine/ledgers/telemetry.test.ts        |  171 +-
 .bkit/core/engine/ledgers/telemetry.ts             |   62 +-
 .../render/__snapshots__/bkit-build.none.txt       |  103 +-
 .../render/__snapshots__/bkit-debug.none.txt       |   33 +-
 .../render/__snapshots__/bkit-design.none.txt      |   34 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |   42 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |   22 +-
 .bkit/core/engine/render/hosts.test.ts             |  345 ++-
 .bkit/core/engine/render/hosts.ts                  |  163 +-
 .bkit/core/engine/shared/json.test.ts              |   43 +-
 .bkit/core/engine/shared/json.ts                   |   18 +
 .bkit/core/engine/shared/package-roots.test.ts     |  111 +-
 .bkit/core/engine/shared/package-roots.ts          |   39 +-
 .bkit/core/engine/shared/settings.ts               |    2 +-
 .../engine/tools/instructions-coverage.test.ts     |   13 +
 .bkit/core/engine/tools/instructions.test.ts       |  357 ++-
 .bkit/core/engine/tools/instructions.ts            |   11 +
 .bkit/core/hooks/antigravity-hook.js               |  249 ++-
 .bkit/core/hooks/preflight-rules.sh                |   13 +-
 .bkit/core/hooks/readguard-engine.js               |   16 +-
 .bkit/core/hooks/readguard-payload.js              |   13 +-
 .bkit/core/prompts/bkit-audit-generate.md          |   69 +-
 .bkit/core/prompts/bkit-build-challenge-1.md       |   25 +-
 .bkit/core/prompts/bkit-build-challenge-2.md       |   30 +-
 .bkit/core/prompts/bkit-build-install-skills.md    |   16 +-
 .bkit/core/prompts/bkit-build-plan-convert.md      |   44 +-
 .bkit/core/prompts/bkit-build-plan-current.md      |   22 +-
 .../core/prompts/bkit-build-plan-gaps-remediate.md |   71 +-
 .bkit/core/prompts/bkit-build-plan-tasks.md        |   71 +-
 .bkit/core/prompts/bkit-build-plan-tests.md        |   34 +-
 .bkit/core/prompts/bkit-build-plan-verify.md       |   43 +-
 .bkit/core/prompts/bkit-debug-abort-handover.md    |   27 +-
 .bkit/core/prompts/bkit-debug-failure-diagnose.md  |   61 +-
 .bkit/core/prompts/bkit-debug-failure-remediate.md |   71 +-
 .bkit/core/prompts/bkit-debug-failure-reproduce.md |   45 +-
 .bkit/core/prompts/bkit-debug-failure-soak.md      |   51 +-
 .../prompts/bkit-design-brainstorm-ideate-1.md     |   15 +-
 .../prompts/bkit-design-brainstorm-ideate-2.md     |   13 +-
 .../prompts/bkit-design-brainstorm-ideate-3.md     |   14 +-
 .bkit/core/prompts/bkit-design-generate.md         |   39 +-
 .bkit/core/prompts/bkit-design-organise.md         |   18 +-
 .bkit/core/prompts/bkit-design-review-1.md         |   24 +-
 .bkit/core/prompts/bkit-design-review-2.md         |   19 +-
 .bkit/core/prompts/bkit-design-spike.md            |   25 +-
 .bkit/core/prompts/bkit-design-update.md           |   46 +-
 .bkit/core/prompts/bkit-plan-generate.md           |   85 +-
 .bkit/core/prompts/bkit-plan-review-1.md           |   32 +-
 .bkit/core/prompts/bkit-plan-review-2.md           |   34 +-
 .bkit/core/prompts/bkit-plan-scope-check.md        |   27 +-
 .bkit/core/prompts/bkit-plan-update.md             |   63 +-
 .bkit/core/prompts/bkit-ship-conflict-resolve.md   |   27 +-
 .bkit/core/prompts/bkit-ship-deferred-sweep.md     |   28 +-
 .bkit/core/prompts/bkit-ship-update-docs.md        |   47 +-
 .../core/prompts/bkit-utility-compress-markdown.md |   19 +-
 .../core/prompts/bkit-utility-update-decisions.md  |   78 +-
 .../core/prompts/bkit-utility-update-deferrals.md  |  121 +-
 .../prompts/bkit-utility-update-documentation.md   |   48 +-
 .bkit/core/prompts/bkit-utility-update-failures.md |  123 +-
 .../core/prompts/bkit-utility-update-knowledge.md  |   79 +-
 .bkit/core/prompts/bkit-utility-update-roadmap.md  |   24 +-
 .bkit/core/prompts/bkit-utility-update-tracker.md  |   25 +-
 .bkit/core/workflows/bkit-auto.md                  |    8 +-
 .bkit/core/workflows/bkit-build.md                 |  109 +-
 .bkit/core/workflows/bkit-debug.md                 |   43 +-
 .bkit/core/workflows/bkit-design.md                |   44 +-
 .bkit/core/workflows/bkit-plan.md                  |   60 +-
 .bkit/core/workflows/bkit-ship.md                  |   28 +-
 .bkit/friction.jsonl                               |   24 +
 .bkit/install.md                                   |   15 +-
 .bkit/instructions.md                              | 1714 ++++++++------
 .bkit/issues.jsonl                                 |   20 +
 .bkit/jsonl.md                                     |   39 +-
 .bkit/prompts.md                                   |  237 +-
 .bkit/providers.md                                 |  222 +-
 .bkit/shared/.agents/plugins/bkit/hooks.json       |   23 +-
 .bkit/stats.jsonl                                  |  112 +
 .bkit/templates.md                                 |   48 +-
 .bkit/templates/.cursor/Dockerfile                 |   18 +-
 .../.github/ISSUE_TEMPLATE/bkit-change.yml         |    8 +-
 .bkit/templates/.github/dependabot.yml             |    8 +-
 .bkit/templates/.github/renovate.json5             |   79 +-
 .bkit/templates/.github/workflows/bkit-ci.yml      |   38 +-
 .bkit/templates/.graphifyignore                    |    1 +
 .bkit/templates/.serena/project.yml                |    2 +
 .bkit/templates/.vale.ini                          |    6 +
 .bkit/templates/context/bkit-serena.md             |    5 +-
 .bkit/templates/context/bkit-tavily.md             |    4 +-
 .bkit/templates/docs/deployments.md                |   14 +-
 .bkit/templates/scripts/ci/bkit-gate-changed.mjs   |  245 ++
 .bkit/templates/scripts/ci/bkit-test-awake.mjs     |   26 +-
 .../templates/scripts/ci/bkit-test-awake.test.mjs  | 2356 ++++++++++++++++++-
 .../scripts/launchd/bkit-launchd.env.example       |    2 +-
 .bkit/templates/scripts/serena/bkit-serena-mcp.sh  |   23 +-
 .../scripts/serena/bkit-serena.antigravity.json    |   16 +
 .../scripts/serena/bkit-serena.codex.toml          |   14 +
 .../scripts/serena/bkit-serena.opencode.json       |   17 +
 .bkit/trackers.md                                  |   16 +-
 .bkit/version                                      |  446 ++--
 .bkit/workflows.md                                 |  158 +-
 .claude/agents/bkit-audit-generate.md              |   69 +-
 .claude/agents/bkit-build-challenge-1.md           |   25 +-
 .claude/agents/bkit-build-challenge-2.md           |   30 +-
 .claude/agents/bkit-build-install-skills.md        |   16 +-
 .claude/agents/bkit-build-plan-convert.md          |   44 +-
 .claude/agents/bkit-build-plan-current.md          |   22 +-
 .claude/agents/bkit-build-plan-gaps-remediate.md   |   71 +-
 .claude/agents/bkit-build-plan-tasks.md            |   71 +-
 .claude/agents/bkit-build-plan-tests.md            |   34 +-
 .claude/agents/bkit-build-plan-verify.md           |   43 +-
 .claude/agents/bkit-debug-abort-handover.md        |   27 +-
 .claude/agents/bkit-debug-failure-diagnose.md      |   61 +-
 .claude/agents/bkit-debug-failure-remediate.md     |   71 +-
 .claude/agents/bkit-debug-failure-reproduce.md     |   45 +-
 .claude/agents/bkit-debug-failure-soak.md          |   51 +-
 .claude/agents/bkit-design-brainstorm-ideate-1.md  |   15 +-
 .claude/agents/bkit-design-brainstorm-ideate-2.md  |   13 +-
 .claude/agents/bkit-design-brainstorm-ideate-3.md  |   14 +-
 .claude/agents/bkit-design-generate.md             |   39 +-
 .claude/agents/bkit-design-organise.md             |   18 +-
 .claude/agents/bkit-design-review-1.md             |   24 +-
 .claude/agents/bkit-design-review-2.md             |   19 +-
 .claude/agents/bkit-design-spike.md                |   25 +-
 .claude/agents/bkit-design-update.md               |   46 +-
 .claude/agents/bkit-plan-generate.md               |   85 +-
 .claude/agents/bkit-plan-review-1.md               |   32 +-
 .claude/agents/bkit-plan-review-2.md               |   34 +-
 .claude/agents/bkit-plan-scope-check.md            |   27 +-
 .claude/agents/bkit-plan-update.md                 |   63 +-
 .claude/agents/bkit-ship-conflict-resolve.md       |   27 +-
 .claude/agents/bkit-ship-deferred-sweep.md         |   28 +-
 .claude/agents/bkit-ship-update-docs.md            |   47 +-
 .claude/agents/bkit-utility-compress-markdown.md   |   19 +-
 .claude/agents/bkit-utility-update-decisions.md    |   78 +-
 .claude/agents/bkit-utility-update-deferrals.md    |   88 +-
 .../agents/bkit-utility-update-documentation.md    |   48 +-
 .claude/agents/bkit-utility-update-failures.md     |   90 +-
 .claude/agents/bkit-utility-update-knowledge.md    |   79 +-
 .claude/agents/bkit-utility-update-roadmap.md      |   24 +-
 .claude/agents/bkit-utility-update-tracker.md      |   23 +-
 .claude/agents/utility-new-release.md              |    8 +-
 .claude/agents/utility-pre-release-check.md        |    6 +-
 .claude/commands/bkit-auto.md                      |    8 +-
 .claude/commands/bkit-build.md                     |  109 +-
 .claude/commands/bkit-debug.md                     |   43 +-
 .claude/commands/bkit-design.md                    |   44 +-
 .claude/commands/bkit-plan.md                      |   56 +-
 .claude/commands/bkit-ship.md                      |   28 +-
 .claude/hooks/bkit-preflight.sh                    |   16 +-
 .claude/hooks/bkit-readguard.cjs                   |   29 +-
 .claude/settings.json                              |    1 -
 .codex/agents/bkit-audit-generate.toml             |   69 +-
 .codex/agents/bkit-build-challenge-1.toml          |   25 +-
 .codex/agents/bkit-build-challenge-2.toml          |   30 +-
 .codex/agents/bkit-build-install-skills.toml       |   16 +-
 .codex/agents/bkit-build-plan-convert.toml         |   44 +-
 .codex/agents/bkit-build-plan-current.toml         |   22 +-
 .codex/agents/bkit-build-plan-gaps-remediate.toml  |   71 +-
 .codex/agents/bkit-build-plan-tasks.toml           |   71 +-
 .codex/agents/bkit-build-plan-tests.toml           |   34 +-
 .codex/agents/bkit-build-plan-verify.toml          |   43 +-
 .codex/agents/bkit-debug-abort-handover.toml       |   27 +-
 .codex/agents/bkit-debug-failure-diagnose.toml     |   61 +-
 .codex/agents/bkit-debug-failure-remediate.toml    |   71 +-
 .codex/agents/bkit-debug-failure-reproduce.toml    |   45 +-
 .codex/agents/bkit-debug-failure-soak.toml         |   51 +-
 .codex/agents/bkit-design-brainstorm-ideate-1.toml |   15 +-
 .codex/agents/bkit-design-brainstorm-ideate-2.toml |   13 +-
 .codex/agents/bkit-design-brainstorm-ideate-3.toml |   14 +-
 .codex/agents/bkit-design-generate.toml            |   39 +-
 .codex/agents/bkit-design-organise.toml            |   18 +-
 .codex/agents/bkit-design-review-1.toml            |   24 +-
 .codex/agents/bkit-design-review-2.toml            |   19 +-
 .codex/agents/bkit-design-spike.toml               |   25 +-
 .codex/agents/bkit-design-update.toml              |   46 +-
 .codex/agents/bkit-plan-generate.toml              |   85 +-
 .codex/agents/bkit-plan-review-1.toml              |   32 +-
 .codex/agents/bkit-plan-review-2.toml              |   34 +-
 .codex/agents/bkit-plan-scope-check.toml           |   27 +-
 .codex/agents/bkit-plan-update.toml                |   63 +-
 .codex/agents/bkit-ship-conflict-resolve.toml      |   27 +-
 .codex/agents/bkit-ship-deferred-sweep.toml        |   28 +-
 .codex/agents/bkit-ship-update-docs.toml           |   47 +-
 .codex/agents/bkit-utility-compress-markdown.toml  |   19 +-
 .codex/agents/bkit-utility-update-decisions.toml   |   78 +-
 .codex/agents/bkit-utility-update-deferrals.toml   |   86 +-
 .../agents/bkit-utility-update-documentation.toml  |   48 +-
 .codex/agents/bkit-utility-update-failures.toml    |   88 +-
 .codex/agents/bkit-utility-update-knowledge.toml   |   79 +-
 .codex/agents/bkit-utility-update-roadmap.toml     |   24 +-
 .codex/agents/bkit-utility-update-tracker.toml     |   23 +-
 .codex/agents/utility-new-release.toml             |    8 +-
 .codex/agents/utility-pre-release-check.toml       |    6 +-
 .codex/config.toml                                 |   13 +-
 .codex/hooks/bkit-guardrails.cjs                   |  249 ++-
 .codex/hooks/bkit-readguard.cjs                    |   29 +-
 .cursor/Dockerfile                                 |   18 +-
 .cursor/agents/bkit-audit-generate.md              |   69 +-
 .cursor/agents/bkit-build-challenge-1.md           |   25 +-
 .cursor/agents/bkit-build-challenge-2.md           |   30 +-
 .cursor/agents/bkit-build-install-skills.md        |   16 +-
 .cursor/agents/bkit-build-plan-convert.md          |   44 +-
 .cursor/agents/bkit-build-plan-current.md          |   22 +-
 .cursor/agents/bkit-build-plan-gaps-remediate.md   |   71 +-
 .cursor/agents/bkit-build-plan-tasks.md            |   71 +-
 .cursor/agents/bkit-build-plan-tests.md            |   34 +-
 .cursor/agents/bkit-build-plan-verify.md           |   43 +-
 .cursor/agents/bkit-debug-abort-handover.md        |   27 +-
 .cursor/agents/bkit-debug-failure-diagnose.md      |   61 +-
 .cursor/agents/bkit-debug-failure-remediate.md     |   71 +-
 .cursor/agents/bkit-debug-failure-reproduce.md     |   45 +-
 .cursor/agents/bkit-debug-failure-soak.md          |   51 +-
 .cursor/agents/bkit-design-brainstorm-ideate-1.md  |   15 +-
 .cursor/agents/bkit-design-brainstorm-ideate-2.md  |   13 +-
 .cursor/agents/bkit-design-brainstorm-ideate-3.md  |   14 +-
 .cursor/agents/bkit-design-generate.md             |   39 +-
 .cursor/agents/bkit-design-organise.md             |   18 +-
 .cursor/agents/bkit-design-review-1.md             |   24 +-
 .cursor/agents/bkit-design-review-2.md             |   19 +-
 .cursor/agents/bkit-design-spike.md                |   25 +-
 .cursor/agents/bkit-design-update.md               |   46 +-
 .cursor/agents/bkit-plan-generate.md               |   85 +-
 .cursor/agents/bkit-plan-review-1.md               |   32 +-
 .cursor/agents/bkit-plan-review-2.md               |   34 +-
 .cursor/agents/bkit-plan-scope-check.md            |   27 +-
 .cursor/agents/bkit-plan-update.md                 |   63 +-
 .cursor/agents/bkit-ship-conflict-resolve.md       |   27 +-
 .cursor/agents/bkit-ship-deferred-sweep.md         |   28 +-
 .cursor/agents/bkit-ship-update-docs.md            |   47 +-
 .cursor/agents/bkit-utility-compress-markdown.md   |   19 +-
 .cursor/agents/bkit-utility-update-decisions.md    |   78 +-
 .cursor/agents/bkit-utility-update-deferrals.md    |   88 +-
 .../agents/bkit-utility-update-documentation.md    |   48 +-
 .cursor/agents/bkit-utility-update-failures.md     |   90 +-
 .cursor/agents/bkit-utility-update-knowledge.md    |   79 +-
 .cursor/agents/bkit-utility-update-roadmap.md      |   24 +-
 .cursor/agents/bkit-utility-update-tracker.md      |   23 +-
 .cursor/commands/bkit-auto.md                      |    8 +-
 .cursor/commands/bkit-build.md                     |  109 +-
 .cursor/commands/bkit-debug.md                     |   43 +-
 .cursor/commands/bkit-design.md                    |   44 +-
 .cursor/commands/bkit-plan.md                      |   56 +-
 .cursor/commands/bkit-ship.md                      |   28 +-
 .cursor/hooks/bkit-preflight.sh                    |   13 +-
 .cursor/hooks/bkit-readguard.cjs                   |   29 +-
 .github/ISSUE_TEMPLATE/bkit-bug.yml                |    3 +
 .github/ISSUE_TEMPLATE/bkit-change.yml             |   13 +-
 .github/ISSUE_TEMPLATE/bkit-idea.yml               |    9 +-
 .github/assets/bkit-fences-dark.png                |  Bin 230708 -> 231226 bytes
 .github/assets/bkit-fences-dark.svg                |    2 +-
 .github/assets/bkit-fences-light.png               |  Bin 235772 -> 236223 bytes
 .github/assets/bkit-fences-light.svg               |    2 +-
 .github/assets/bkit-models-dark.png                |  Bin 147749 -> 149400 bytes
 .github/assets/bkit-models-dark.svg                |    4 +-
 .github/assets/bkit-models-light.png               |  Bin 145897 -> 147627 bytes
 .github/assets/bkit-models-light.svg               |    4 +-
 .github/renovate.json5                             |   79 +-
 .github/workflows/bkit-ci.yml                      |   36 +
 .graphifyignore                                    |    2 +
 .opencode/agents/bkit-audit-generate.md            |   69 +-
 .opencode/agents/bkit-build-challenge-1.md         |   25 +-
 .opencode/agents/bkit-build-challenge-2.md         |   30 +-
 .opencode/agents/bkit-build-install-skills.md      |   16 +-
 .opencode/agents/bkit-build-plan-convert.md        |   44 +-
 .opencode/agents/bkit-build-plan-current.md        |   22 +-
 .opencode/agents/bkit-build-plan-gaps-remediate.md |   71 +-
 .opencode/agents/bkit-build-plan-tasks.md          |   71 +-
 .opencode/agents/bkit-build-plan-tests.md          |   34 +-
 .opencode/agents/bkit-build-plan-verify.md         |   43 +-
 .opencode/agents/bkit-debug-abort-handover.md      |   27 +-
 .opencode/agents/bkit-debug-failure-diagnose.md    |   61 +-
 .opencode/agents/bkit-debug-failure-remediate.md   |   71 +-
 .opencode/agents/bkit-debug-failure-reproduce.md   |   45 +-
 .opencode/agents/bkit-debug-failure-soak.md        |   51 +-
 .../agents/bkit-design-brainstorm-ideate-1.md      |   15 +-
 .../agents/bkit-design-brainstorm-ideate-2.md      |   13 +-
 .../agents/bkit-design-brainstorm-ideate-3.md      |   14 +-
 .opencode/agents/bkit-design-generate.md           |   39 +-
 .opencode/agents/bkit-design-organise.md           |   18 +-
 .opencode/agents/bkit-design-review-1.md           |   24 +-
 .opencode/agents/bkit-design-review-2.md           |   19 +-
 .opencode/agents/bkit-design-spike.md              |   25 +-
 .opencode/agents/bkit-design-update.md             |   46 +-
 .opencode/agents/bkit-plan-generate.md             |   85 +-
 .opencode/agents/bkit-plan-review-1.md             |   32 +-
 .opencode/agents/bkit-plan-review-2.md             |   34 +-
 .opencode/agents/bkit-plan-scope-check.md          |   27 +-
 .opencode/agents/bkit-plan-update.md               |   63 +-
 .opencode/agents/bkit-ship-conflict-resolve.md     |   27 +-
 .opencode/agents/bkit-ship-deferred-sweep.md       |   28 +-
 .opencode/agents/bkit-ship-update-docs.md          |   47 +-
 .opencode/agents/bkit-utility-compress-markdown.md |   19 +-
 .opencode/agents/bkit-utility-update-decisions.md  |   78 +-
 .opencode/agents/bkit-utility-update-deferrals.md  |   88 +-
 .../agents/bkit-utility-update-documentation.md    |   48 +-
 .opencode/agents/bkit-utility-update-failures.md   |   90 +-
 .opencode/agents/bkit-utility-update-knowledge.md  |   79 +-
 .opencode/agents/bkit-utility-update-roadmap.md    |   24 +-
 .opencode/agents/bkit-utility-update-tracker.md    |   23 +-
 .opencode/agents/utility-new-release.md            |    8 +-
 .opencode/agents/utility-pre-release-check.md      |    6 +-
 .opencode/commands/bkit-auto.md                    |    8 +-
 .opencode/commands/bkit-build.md                   |  109 +-
 .opencode/commands/bkit-debug.md                   |   43 +-
 .opencode/commands/bkit-design.md                  |   44 +-
 .opencode/commands/bkit-plan.md                    |   56 +-
 .opencode/commands/bkit-ship.md                    |   28 +-
 .opencode/opencode.json                            |    5 +-
 .opencode/plugin/bkit-readguard.js                 |   16 +-
 .serena/project.yml                                |    3 +
 .trivyignore.yaml                                  |   11 -
 .vale.ini                                          |    6 +
 DETAILS.md                                         |   54 +-
 README.md                                          |    4 +-
 dist/checks/after/github.js                        |   20 +-
 dist/checks/tips/catalogue.js                      |  129 +-
 dist/checks/tips/detect.js                         |  629 +++++-
 dist/cli.js                                        |   31 +-
 dist/commands/analysis.js                          |    7 +-
 dist/commands/ci/ci.js                             |    2 +-
 dist/commands/comply.js                            |   11 +
 dist/commands/install/doctor.js                    |   76 +-
 dist/commands/install/uninstall.js                 |    6 +-
 dist/commands/launch.js                            |   66 +-
 dist/commands/lib.js                               |   14 +-
 dist/commands/stats.js                             |    7 +-
 dist/commands/workflow/audit-report.js             |   95 +-
 dist/commands/workflow/branches.js                 |   26 +-
 dist/commands/workflow/challenge.js                |   26 +-
 dist/commands/workflow/context.js                  |   21 +-
 dist/commands/workflow/decisions.js                |  105 +-
 dist/commands/workflow/issues.js                   |   67 +-
 dist/commands/workflow/ledgers.js                  |  196 +-
 dist/commands/workflow/plan-blocks.js              |   63 +-
 dist/commands/workflow/prs.js                      |    4 +-
 dist/commands/workflow/roadmap.js                  |    1 +
 dist/commands/workflow/run-facts.js                |  164 +-
 dist/commands/workflow/step-table.js               |    1 +
 dist/commands/workflow/steps.js                    |  754 +++++--
 dist/commands/workflow/summary.js                  |  103 +-
 dist/commands/workflow/tasks.js                    |  314 ++-
 dist/commands/workflow/tests-changed.js            |   33 +-
 dist/commands/workflow/tests.js                    |  609 ++++-
 dist/commands/workflow/workflows.js                |  294 ++-
 dist/commands/workflow/worktrees.js                |  730 +++++-
 dist/install/manifest.js                           |   20 +-
 dist/install/modules/antigravity.js                |   20 +-
 dist/install/modules/codex.js                      |   30 +-
 dist/install/modules/core.js                       |    2 +-
 dist/install/payload-links.js                      |    4 +-
 dist/install/project-docs.js                       |   47 +-
 dist/install/template-copies.js                    |    6 +-
 dist/install/write.js                              |  158 +-
 dist/ledgers/journal.js                            |    7 +-
 dist/ledgers/telemetry.js                          |   32 +-
 dist/render/hosts.js                               |  117 +-
 dist/shared/json.js                                |   16 +
 dist/shared/package-roots.js                       |   40 +-
 dist/shared/settings.js                            |    2 +-
 dist/tools/instructions.js                         |    8 +
 docs/architecture.md                               |    2 +-
 docs/audits/202611/agent-rules.md                  |  198 ++
 docs/capabilities.md                               |  182 +-
 docs/components.md                                 |   28 +-
 docs/decisions.jsonl                               |  275 +--
 docs/deferrals.jsonl                               |  261 +--
 docs/deployments.md                                |   25 +-
 docs/failures.jsonl                                |  147 +-
 docs/knowledge.jsonl                               |   12 +
 docs/migrations.md                                 |    6 +-
 docs/noise.md                                      |    1 +
 docs/observability.md                              |   17 +-
 docs/roadmap.md                                    |   30 +-
 docs/security.md                                   |    4 +
 docs/setup.md                                      |    2 +-
 docs/templates/bkit-audit-accessibility.md         |    2 +-
 docs/templates/bkit-audit-adoption.md              |   18 -
 docs/templates/bkit-audit-analytics.md             |    8 +-
 docs/templates/bkit-audit-app-store.md             |    6 +-
 docs/templates/bkit-audit-architecture.md          |    6 +-
 docs/templates/bkit-audit-config.md                |    2 +-
 docs/templates/bkit-audit-cost.md                  |    2 +-
 docs/templates/bkit-audit-coverage.md              |    2 +-
 docs/templates/bkit-audit-database.md              |    6 +-
 docs/templates/bkit-audit-dead-code.md             |    2 +-
 docs/templates/bkit-audit-deferrals.md             |    4 +-
 docs/templates/bkit-audit-dependencies.md          |   10 +-
 docs/templates/bkit-audit-documentation.md         |   28 +-
 docs/templates/bkit-audit-failures.md              |    4 +-
 docs/templates/bkit-audit-flakes.md                |    2 +-
 docs/templates/bkit-audit-issues.md                |    4 +-
 docs/templates/bkit-audit-llm.md                   |    4 +-
 docs/templates/bkit-audit-logs.md                  |    2 +-
 docs/templates/bkit-audit-prompts.md               |    2 +-
 docs/templates/bkit-audit-red-team.md              |    4 +-
 docs/templates/bkit-audit-reliability.md           |   10 +-
 docs/templates/bkit-audit-repo.md                  |    4 +-
 docs/templates/bkit-audit-security.md              |    6 +-
 docs/templates/bkit-audit-slop.md                  |    4 +-
 docs/templates/bkit-audit-testing.md               |    2 +-
 docs/templates/bkit-plan.md                        |   18 +-
 docs/testing.md                                    |   65 +-
 package.json                                       |    2 +-
 scripts/ci/bkit-test-awake.mjs                     |   26 +-
 scripts/ci/bkit-test-awake.test.mjs                | 2356 ++++++++++++++++++-
 scripts/ci/bkit-test-file.mjs                      |  129 +-
 scripts/gate/bkit-gate-changed.mjs                 |  182 +-
 scripts/gate/bkit-gate-changed.test.mjs            |   65 +-
 scripts/gate/bkit-text-ceiling.json                |    8 +-
 scripts/gate/bkit-text-ceiling.mjs                 |    3 +
 scripts/harvest/bkit-harvest.mjs                   |  170 +-
 scripts/harvest/bkit-harvest.test.mjs              |  308 +++
 scripts/readme/readme-art.mjs                      |    3 +-
 scripts/serena/bkit-serena-mcp.sh                  |   23 +-
 scripts/serena/bkit-serena.antigravity.json        |   16 +
 scripts/serena/bkit-serena.codex.toml              |   14 +
 scripts/serena/bkit-serena.opencode.json           |   17 +
 skills-lock.json                                   |   21 +
 tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt | 2358 ++++++++++++++++++++
 vitest.setup.ts                                    |   31 +-
 648 files changed, 51901 insertions(+), 12208 deletions(-)

### tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt
diff --git a/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt b/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt
new file mode 100644
index 000000000..7e244ee38
--- /dev/null
+++ b/tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt
@@ -0,0 +1,2358 @@
+#!/usr/bin/env node
+// bkit-guardrails.cjs — bkit destructive-op shell gates (Codex CLI).
+//
+// Twin of `.cursor/hooks/bkit-guardrails.cjs`: bkit generates the same shell detection and
+// deny / ask tiers into both at install (bkit's `core/hooks/`). Wired from
+// `.codex/hooks.json`, matcher `Bash` — Codex's canonical tool name for shell execution.
+//
+// TWO THINGS DIFFER FROM THE CURSOR TWIN:
+//
+//   1. NO `ask`. Codex parses `permissionDecision: "ask"` but does not implement it —
+//      an attempt is recorded as an error and the tool call proceeds anyway. The ask
+//      tier is emitted as `additionalContext`: an advisory the model reads, the command
+//      still runs. The deny tier is a real block. Asserted in bkit's hook parity
+//      tests; see providers.md.
+//   2. ENVELOPE. Codex is the Claude-family hook contract (stdin `tool_name` /
+//      `tool_input`, stdout `hookSpecificOutput`), not Cursor's `beforeShellExecution`
+//      + `{ permission }` shape.
+//
+// REGISTRATION: `.codex/hooks.json`, matcher `Bash`. Codex loads project-local hooks
+// only once the project `.codex/` layer is TRUSTED — until then this does not run.
+// See .bkit/providers.md § GateGuard.
+//
+// CONTRACT — do not regress:
+//   - FAIL OPEN: one top-level catch swallows every error and exits 0.
+//   - DENY IS REAL: the deny tier returns permissionDecision "deny" and blocks.
+//   - PURE ENGINE: everything between the markers is a decision engine only — no stdin
+//     read, no stdout write. Add your own gates in the driver below the block.
+//
+// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every
+// `bkit install` / `bkit upgrade`.
+
+"use strict";
+
+// bkit:start
+
+// bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh
+
+const fs = require("node:fs");
+const os = require("node:os");
+const path = require("node:path");
+
+// --- GateGuard engine: identical in every host's hook (bkit renders it from one source).
+// Needs `fs`, `os` and `path` in scope; the host's own code above declares them.
+
+// Basename patterns for quality-gate configs (lint / format / types / test / slop).
+// A matching path gets the gate-config advisory instead of the first-touch checklist.
+// JS / TS first, then the other ecosystems' gate configs (Python, Go, Rust). Mixed-purpose
+// manifests that also hold dependencies and metadata (package.json, pyproject.toml,
+// setup.cfg, tox.ini) are not matched: routine edits to them are not gate edits.
+const GATE_CONFIG_PATTERNS = [
+  /^tsconfig(\..+)?\.json$/,
+  /^vitest\.config\.[mc]?[jt]s$/,
+  /^vite\.config\.[mc]?[jt]s$/,
+  /^jest\.config\.([mc]?[jt]s|json)$/,
+  /^eslint\.config\.[mc]?[jt]s$/,
+  /^\.eslintrc(\.(json|js|cjs|ya?ml))?$/,
+  /^\.prettierrc(\.(json|js|cjs|mjs|ya?ml|toml))?$/,
+  /^prettier\.config\.[mc]?js$/,
+  /^\.prettierignore$/,
+  /^prettierignore\.example$/,
+  /^biome\.jsonc?$/,
+  /^\.vale\.ini$/,
+  /^slop-scan\.config\.json$/,
+  /^\.lintstagedrc(\.(json|js|cjs|mjs|ya?ml))?$/,
+  /^lintstagedrc\.example\.json$/,
+  /^lint-staged\.config\.[mc]?js$/,
+  /^ruff\.toml$/,
+  /^\.ruff\.toml$/,
+  /^\.flake8$/,
+  /^\.?mypy\.ini$/,
+  /^\.?pylintrc$/,
+  /^pytest\.ini$/,
+  /^\.golangci\.(ya?ml|toml|json)$/,
+  /^\.?clippy\.toml$/,
+  /^\.?rustfmt\.toml$/,
+];
+
+// A path under `.bkit/templates/` (bkit's reference copies, refreshed on every upgrade)
+// is not a gate config, except in bkit's own repo (package name `@cbartens/bkit`), where
+// that folder is the template source and stays guarded.
+const TEMPLATE_COPIES_DIR = ".bkit/templates/";
+
+function isBkitRepo(root) {
+  const pkg = path.join(root, "package.json");
+  if (!fs.existsSync(pkg)) return false;
+  return JSON.parse(fs.readFileSync(pkg, "utf-8")).name === "@cbartens/bkit";
+}
+
+function isTemplateCopy(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  const at = p.startsWith(TEMPLATE_COPIES_DIR) ? 0 : p.indexOf("/" + TEMPLATE_COPIES_DIR);
+  if (at < 0) return false;
+  return !isBkitRepo(path.resolve(p.slice(0, at) || "."));
+}
+
+function isGateConfig(filePath) {
+  if (isTemplateCopy(filePath)) return false;
+  const base = path.basename(filePath);
+  return GATE_CONFIG_PATTERNS.some((re) => re.test(base));
+}
+
+function investigationChecklist(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] First edit to \`${base}\` this session. Before you edit, confirm each point below, and investigate any you cannot answer:\n` +
+    `- Confirm you read this file and the exact symbols and lines you are about to change.\n` +
+    `- Confirm the exact field names, types and signatures you are changing.\n` +
+    `- Confirm the callers and importers the change affects, by searching or reading the code.\n` +
+    `- Confirm the symbols, flags and configs the change needs exist, by searching or reading the code.\n` +
+    `- Confirm the external data contracts (database schemas, APIs and SDKs) the change affects, by checking their actual shape.\n` +
+    `- Confirm the change follows the patterns and conventions already in this file or its neighbours where feasible, by reading the code.\n` +
+    `- Confirm the user instructions or plan tasks the change serves, by quoting them, not from memory.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+function reuseChecklist(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] New file \`${base}\` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n` +
+    `- Confirm existing code does not already provide the capability, by searching or reading the code.\n` +
+    `- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n` +
+    `- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n` +
+    `- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n` +
+    `- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\n` +
+    `Evolve existing code first.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// docs/*.md authoring contract — appended to whichever base advisory applies
+// (first-touch / new-file / gate-config). Matches a `docs/` path segment, not a
+// basename. Excludes docs/plans/ and non-.md files.
+function isDocsPath(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  if (!p.endsWith(".md")) return false;
+  const inDocs = p.startsWith("docs/") || p.includes("/docs/");
+  if (!inDocs) return false;
+  const inPlans = p.startsWith("docs/plans/") || p.includes("/docs/plans/");
+  return !inPlans;
+}
+
+function docAuthoringAdvisory() {
+  return (
+    `[bkit GateGuard] docs/*.md authoring:\n` +
+    `- Read this file's \`> [!CAUTION]\` header and follow its \`Purpose\` and \`Rules\`.\n` +
+    `- Find the topic's home in the \`.agents/docs.md\` index first, and confirm that it is this doc.\n` +
+    `- Follow \`.bkit/authoring.md\` § All Agent-Read Files and § Docs.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// Agent-read files: the files below `.agents/`, `.bkit/` and `docs/` plus the root agent
+// files, matching the scope `.bkit/authoring.md` states. Plan artifacts under `docs/plans/`
+// keep their own template contract and get no general reminder.
+const AGENT_READ_ROOT_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
+
+function isAgentReadPath(filePath) {
+  const p = filePath.replace(/\\/g, "/");
+  if (AGENT_READ_ROOT_FILES.has(p.split("/").pop() || "")) return true;
+  if (p.startsWith("docs/plans/") || p.includes("/docs/plans/")) return false;
+  return ["docs/", ".agents/", ".bkit/"].some((d) => p.startsWith(d) || p.includes("/" + d));
+}
+
+// The one general authoring reminder, identical for every edit channel and host.
+function authoringReminder() {
+  return (
+    `[bkit GateGuard] Agent-read file. Before you edit it:\n` +
+    `- Find this file in \`.bkit/authoring.md\` § Which Sections Apply, and read the sections its row lists.\n` +
+    `- Follow those rules in the edit.`
+  );
+}
+
+function configAdvisory(filePath) {
+  const base = path.basename(filePath);
+  return (
+    `[bkit GateGuard] \`${base}\` quality-gate config (lint, format, types, tests or slop):\n` +
+    `- Prefer fixing the code over weakening any gate.\n` +
+    `- If a change is genuinely warranted, use targeted opt-outs per file or per rule rather than a blanket disable.\n` +
+    `- ALWAYS get explicit human sign-off for any quality-gate config change.\n` +
+    `- If you are inside a \`/bkit-*\` workflow, where no sign-off is available:\n` +
+    `  - Record the block and continue.\n` +
+    `  - NEVER self-approve the opt-out.\n` +
+    `With BKIT_ALLOW_CONFIG_EDIT=1 set, this file gets the normal first-edit or new-file checklist instead.\n` +
+    `Advisory: proceed once satisfied.`
+  );
+}
+
+// Per user: on a temp dir users share (Linux `/tmp`) another user's copy cannot be written.
+function stateDir() {
+  return path.join(
+    os.tmpdir(),
+    typeof process.getuid === "function" ? `bkit-gateguard-${process.getuid()}` : "bkit-gateguard",
+  );
+}
+
+// (session, file) warnings this process could not write to its state file, standing in
+// for it for the process's life.
+const warnedInProcess = new Set();
+
+function inProcessKey(sessionId, filePath) {
+  return JSON.stringify([sessionId, filePath]);
+}
+
+// Normalized warning identity: an absolute path resolved against the call's effective
+// directory, so a relative, absolute or `..` spelling of one file shares one record.
+function normalizeIdentity(filePath, cwd) {
+  const base = typeof cwd === "string" && cwd ? cwd : process.cwd();
+  return path.resolve(base, filePath);
+}
+
+// Dedup scope: the session, narrowed to one agent when the host names it. A Claude Code
+// subagent shares its parent's session_id and carries its own agent_id.
+function dedupKey(sessionId, agentId) {
+  const sid = typeof sessionId === "string" ? sessionId : "no-session";
+  return typeof agentId === "string" && agentId ? `${sid}.${agentId}` : sid;
+}
+
+function stateFile(sessionId) {
+  const safe = sessionId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "no-session";
+  return path.join(stateDir(), safe + ".json");
+}
+
+// Returns the per-session warned-file map. Absent state file is the NORMAL
+// first-touch case (guarded, no throw); a corrupt file reads as empty.
+function readState(sessionId) {
+  const file = stateFile(sessionId);
+  if (!fs.existsSync(file)) return { files: {} };
+  let parsed;
+  try {
+    parsed = JSON.parse(fs.readFileSync(file, "utf-8"));
+  } catch {
+    // Unparseable state is treated as empty; the in-process set still prevents a deny loop.
+    return { files: {} };
+  }
+  if (parsed && typeof parsed === "object" && parsed.files && typeof parsed.files === "object") {
+    return parsed;
+  }
+  return { files: {} };
+}
+
+function alreadyWarned(sessionId, filePath) {
+  if (warnedInProcess.has(inProcessKey(sessionId, filePath))) return true;
+  return Boolean(readState(sessionId).files[filePath]);
+}
+
+// `spelling` is the path as the host wrote it; it is recorded beside the normalized key so
+// state readers that look a file up by its original spelling still find it.
+function markWarned(sessionId, filePath, spelling) {
+  fs.mkdirSync(stateDir(), { recursive: true });
+  const state = readState(sessionId);
+  state.files[filePath] = true;
+  if (typeof spelling === "string" && spelling) state.files[spelling] = true;
+  fs.writeFileSync(stateFile(sessionId), JSON.stringify(state), "utf-8");
+}
+
+// Opportunistic TTL: drops session state files older than 24h. Runs last, after the
+// advisory is decided; a cleanup race never suppresses the advisory.
+function gcOldState() {
+  const dir = stateDir();
+  if (!fs.existsSync(dir)) return;
+  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
+  for (const name of fs.readdirSync(dir)) {
+    const f = path.join(dir, name);
+    // throwIfNoEntry / force: the file can vanish between readdir and here (another
+    // session GCing the same dir); both calls tolerate that without a catch.
+    const stat = fs.statSync(f, { throwIfNoEntry: false });
+    if (stat && stat.mtimeMs < cutoff) fs.rmSync(f, { force: true });
+  }
+}
+
+// Host-declared: true when the hook process outlives one call (the opencode plugin), so a
+// deny whose state file cannot be written is still remembered in process and cannot loop.
+function processPersists() {
+  return typeof GATEGUARD_PROCESS_PERSISTS !== "undefined" && GATEGUARD_PROCESS_PERSISTS === true;
+}
+
+// Pure preparation: the advice for the first touch of `filePath` this session, or null when
+// GateGuard is off, the path is unusable, or the session was already warned about it.
+// Writes nothing; `acknowledgeAdvice` records the touch once the advice is delivered.
+// `isNewFile` picks the reuse checklist over the read-this-file checklist.
+function prepareAdvice(filePath, sessionId, isNewFile, cwd) {
+  const mode = process.env.BKIT_GATEGUARD;
+  if (mode === "off") return null;
+  if (!filePath || typeof filePath !== "string") return null;
+
+  const sid = typeof sessionId === "string" ? sessionId : "no-session";
+  const key = normalizeIdentity(filePath, cwd);
+
+  // Warn once per (session, file).
+  if (alreadyWarned(sid, key)) return null;
+
+  const gated = isGateConfig(key) && process.env.BKIT_ALLOW_CONFIG_EDIT !== "1";
+  const baseContext = gated
+    ? configAdvisory(key)
+    : isNewFile
+      ? reuseChecklist(key)
+      : investigationChecklist(key);
+  const parts = [baseContext];
+  if (isDocsPath(key)) parts.push(docAuthoringAdvisory());
+  if (isAgentReadPath(key)) parts.push(authoringReminder());
+
+  return {
+    sid,
+    key,
+    mode: mode === "deny" ? "deny" : "advisory",
+    context: parts.join("\n\n"),
+    spelling: filePath,
+    agentRead: isAgentReadPath(key),
+  };
+}
+
+// Records a prepared touch. Fail-open: a state-file write error remembers the touch in
+// this process and returns false (not durable). Only a durable record, or a process that
+// outlives the call, can back a deny: a deny no later call can see was given would block
+// every retry of the edit.
+function acknowledgeAdvice(prepared) {
+  try {
+    markWarned(prepared.sid, prepared.key, prepared.spelling);
+    gcOldState();
+    return true;
+  } catch {
+    warnedInProcess.add(inProcessKey(prepared.sid, prepared.key));
+    return false;
+  }
+}
+
+// The advisory for the first touch of `filePath` this session, or null. Prepares and
+// acknowledges in one step, for callers that deliver the advice themselves.
+function firstTouchAdvice(filePath, sessionId, isNewFile, cwd) {
+  const prepared = prepareAdvice(filePath, sessionId, isNewFile, cwd);
+  if (!prepared) return null;
+  const durable = acknowledgeAdvice(prepared);
+  const mode = durable || processPersists() ? prepared.mode : "advisory";
+  return { mode, context: prepared.context };
+}
+
+// Conservative per-host output budgets for delivered advice (reviewed under decision
+// `787-conservative-host-advisory-budgets`; complete-block visibility is unverified).
+const ADVICE_BUDGETS = {
+  claude: { limit: 8000, unit: "chars" },
+  codex: { limit: 2000, unit: "bytes" },
+  cursor: { limit: 2000, unit: "bytes" },
+  antigravity: { limit: 2000, unit: "bytes" },
+  opencode: { limit: 8000, unit: "chars" },
+};
+const ADVICE_NOTICE_RESERVE = 512;
+
+function adviceSize(text, unit) {
+  return unit === "bytes" ? Buffer.byteLength(text, "utf-8") : text.length;
+}
+
+// Selects prepared advice blocks inside `budget`: only whole blocks, in order, with
+// `ADVICE_NOTICE_RESERVE` units kept for the omitted-target notice. Pure: acknowledges
+// nothing. `fixedCost` is the size (in the budget's unit) of text the caller adds around
+// the blocks, so the whole composed advice fits. Returns `{ selected, context }`
+// (`context` includes the omitted-target notice).
+function selectAdvice(blocks, budget, fixedCost = 0) {
+  const sep = "\n\n";
+  const pick = (room) => {
+    const selected = [];
+    const omitted = [];
+    let used = 0;
+    for (const b of blocks) {
+      const cost = adviceSize(b.context, budget.unit) + (selected.length > 0 ? sep.length : 0);
+      if (used + cost <= room) {
+        selected.push(b);
+        used += cost;
+      } else {
+        omitted.push(b);
+      }
+    }
+    return { selected, omitted };
+  };
+  const omittedNotice = (omitted) => {
+    const reminder = omitted.some((b) => b.agentRead)
+      ? " Agent-read files: see `.bkit/authoring.md` § Which Sections Apply."
+      : "";
+    return `[bkit GateGuard] ${omitted.length} target${omitted.length === 1 ? "" : "s"} omitted (output limit); they stay unacknowledged and are advised on a later edit.${reminder}`;
+  };
+  let { selected, omitted } = pick(
+    budget.limit - (fixedCost > 0 ? 0 : ADVICE_NOTICE_RESERVE) - fixedCost,
+  );
+  if (fixedCost > 0 && omitted.length > 0) {
+    // Composed advice counts its own text, so the omitted-target notice is sized exactly
+    // (worst case: every block omitted) instead of by the fixed reserve.
+    const noticeRoom = adviceSize(omittedNotice(blocks), budget.unit) + sep.length;
+    ({ selected, omitted } = pick(budget.limit - fixedCost - noticeRoom));
+  }
+  const texts = selected.map((b) => b.context);
+  if (omitted.length > 0) texts.push(omittedNotice(omitted));
+  return { selected, context: texts.join(sep) };
+}
+
+// Records the selected blocks once their route has delivered them. Returns the mode to
+// report: a deny only when every record is durable (or the process outlives the call).
+function acknowledgeSelected(selected) {
+  if (selected.length === 0) return "advisory";
+  let durable = true;
+  for (const b of selected) if (!acknowledgeAdvice(b)) durable = false;
+  return durable || processPersists() ? selected[0].mode : "advisory";
+}
+
+// Delivers prepared advice blocks inside `budget` (see `selectAdvice`). Acknowledges exactly
+// the selected blocks, and only when `verified` says the route reaches the model. Returns
+// `{ mode, context }` or null when there is nothing to say.
+function deliverAdvice(blocks, budget, verified, fixedCost = 0) {
+  if (blocks.length === 0) return null;
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { mode: verified ? acknowledgeSelected(selected) : "advisory", context };
+}
+
+// Prepared per-file blocks for the exact targets of a shell edit. Shell targets are
+// relative to the evidence root (`ctx.root`, else `ctx.cwd`); they normalize to the same
+// absolute identity the edit tools record, so both channels share one warning. A shell
+// edit is advisory only and never a new-file reuse check: the file may not exist yet.
+function shellTargetBlocks(targets, ctx, sessionId, agentId) {
+  const base = (ctx && (ctx.root || ctx.cwd)) || process.cwd();
+  const sid = dedupKey(sessionId, agentId);
+  const blocks = [];
+  const seen = new Set();
+  for (const t of targets || []) {
+    const prepared = prepareAdvice(t, sid, false, base);
+    if (!prepared || seen.has(prepared.key)) continue;
+    seen.add(prepared.key);
+    // The record carries only the normalized path: the relative spelling is shell-local.
+    prepared.spelling = prepared.key;
+    blocks.push(prepared);
+  }
+  return blocks;
+}
+
+// The name each host's guardrails advice carries in its deny line.
+const ADVICE_HOST_LABELS = {
+  claude: "Claude Code",
+  codex: "Codex",
+  cursor: "Cursor",
+  antigravity: "Antigravity",
+  opencode: "OpenCode",
+};
+// The most characters of a command the advice echoes back.
+const ADVICE_COMMAND_CHARS = 300;
+
+// `command` cut to `ADVICE_COMMAND_CHARS` whole characters, marked when cut.
+function adviceCommand(command) {
+  const chars = Array.from(String(command || ""));
+  if (chars.length <= ADVICE_COMMAND_CHARS) return chars.join("");
+  return `${chars.slice(0, ADVICE_COMMAND_CHARS).join("")} [cut]`;
+}
+
+// The guardrails advice for one shell verdict (`classifyShell`): one text for every host
+// apart from the host name in the deny line and the Codex-only line that its ask and secret
+// tiers ran without a prompt. `budget` is the host's `ADVICE_BUDGETS` entry; `call` is
+// `{ command, ctx, session, agent, reserve }`, where `reserve` is the size of any text the
+// host adds after the advice. Returns `{ text, selected }`: `selected` are the per-file
+// blocks in the text, which the caller acknowledges (`acknowledgeSelected`) once its route
+// has delivered them.
+function composeAdvice(v, host, budget, call = {}) {
+  const label = ADVICE_HOST_LABELS[host] || host;
+  const shown = adviceCommand(call.command);
+  const noPrompt =
+    host === "codex"
+      ? "\nIt runs without confirmation, because Codex cannot prompt for one. Tell the user that you ran it."
+      : "";
+  switch (v.tier) {
+    case "deny":
+      return { text: `Blocked by bkit ${label} guardrails: ${v.what}. ${v.fix}`, selected: [] };
+    case "ask":
+      return {
+        text: `bkit guardrails: this is a destructive or privileged command (${v.what}). It is on the PROHIBITED list in every bkit workflow.${noPrompt}\nIf the user did not ask for this exact command, NEVER run it.\n\`git clean\` and \`git checkout -- .\` destroy untracked files and uncommitted work, which no reflog can recover.\nCommand: ${shown}`,
+        selected: [],
+      };
+    case "secret":
+      return {
+        text: `bkit guardrails: this command reads ${v.path}, an env, secrets or private-key file, which may expose secrets.${noPrompt}\nNEVER print secret values.\nPrefer direnv or documented non-secret examples.\nCommand: ${shown}`,
+        selected: [],
+      };
+    default:
+      break;
+  }
+  const fetchNote =
+    v.tier === "fetch"
+      ? `bkit guardrails: outbound fetch to a host that is not on this repo's network allowlist (.agents/context.md § allowed-domains, plus bkit's shipped tooling hosts).\nConfirm the destination is intended before you rely on the result.\nIf the host is a standing dependency, add it to allowed-domains.\nCommand: ${shown}`
+      : "";
+  const notice = v.edits ? shellEditAdvisory(v.edits) : "";
+  const fixed = [fetchNote, notice].filter(Boolean).join("\n\n");
+  const blocks = v.edits
+    ? shellTargetBlocks(v.edits.targets, call.ctx, call.session, call.agent)
+    : [];
+  if (blocks.length === 0) return { text: fixed, selected: [] };
+  const sep = "\n\n";
+  const fixedCost = adviceSize(fixed, budget.unit) + sep.length + (call.reserve || 0);
+  const { selected, context } = selectAdvice(blocks, budget, fixedCost);
+  return { text: `${fixed}${sep}${context}`, selected };
# 1864 more lines of tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt not shown

### .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index f23336231..d19efcb8f 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -1,92 +1,1787 @@
 // Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
 import assert from "node:assert/strict";
-import { spawn, spawnSync } from "node:child_process";
+import { AsyncLocalStorage } from "node:async_hooks";
+import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
-import { join, resolve } from "node:path";
-import { test } from "node:test";
+import {
+  existsSync,
+  mkdirSync,
+  mkdtempSync as rawMkdtempSync,
+  readdirSync,
+  readFileSync,
+  rmSync,
+  writeFileSync,
+} from "node:fs";
+import { basename, join, resolve } from "node:path";
+import { after, describe, test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
+import { isMainThread, parentPort, Worker } from "node:worker_threads";
 
 const script = fileURLToPath(new URL("./bkit-test-awake.mjs", import.meta.url));
 const lockScript = fileURLToPath(new URL("./bkit-machine-lock.sh", import.meta.url));
+const FIXTURE_DEADLINE_MS = 8000;
+const NESTED_TEST_TIMEOUT_MS = 9500;
+const TEST_CONCURRENCY = 3;
+const WORKER_POOL_SIZE = 2;
+const FIXTURE_CONCURRENCY = 1;
+const rawProcessKill = process.kill.bind(process);
+
+function createScopeStore() {
+  return {
+    activeFixtures: [],
+    nestedFixtureDirs: new Set(),
+    nestedRunDirs: new Set(),
+    tempDirs: new Set(),
+    fixtureCleanups: [],
+    trackedProcesses: new Map(),
+    hasSharedTracker: false,
+  };
+}
+
+const fallbackContext = createScopeStore();
+const testContext = new AsyncLocalStorage();
+const hasTestNamePattern = [...process.execArgv, ...process.argv].some((arg) =>
+  arg.startsWith("--test-name-pattern"),
+);
+const workerTests = new Map();
+const queuedTests = [];
+const idleWorkers = [];
+const terminatingWorkers = new Set();
+const waitingForWorker = [];
+const waitingForFixtureSlot = [];
+let activeWorkers = 0;
+let activeFixtureSlots = 0;
+let suiteScheduled = false;
+let signalChain = Promise.resolve();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
-async function until(check, description) {
-  for (let attempt = 0; attempt < 150; attempt++) {
-    if (check()) return;
-    await delay(20);
-  }
-  assert.fail(`timed out waiting for ${description}`);
-}
+function mkdtempSync(prefix, ...rest) {
+  const created = rawMkdtempSync(prefix, ...rest);
+  const store = testContext.getStore();
+  if (store) {
+    store.tempDirs.add(created);
+    if (!isMainThread) parentPort.postMessage({ type: "track", tempDir: created });
+  }
+  return created;
+}
+
+function isSafeTempDir(candidate, expectedPrefix) {
+  return (
+    typeof candidate === "string" &&
+    candidate.length > 0 &&
+    basename(candidate).startsWith(expectedPrefix)
+  );
+}
+
+function isProcessGroupAlive(pgid) {
+  if (!pgid || pgid <= 0) return false;
+  try {
+    rawProcessKill(-pgid, 0);
+    return true;
+  } catch (error) {
+    return error.code !== "ESRCH";
+  }
+}
+
+function psField(pid, field) {
+  if (!pid || !isRunning(pid)) return null;
+  const result = rawSpawnSync("ps", ["-p", String(pid), "-o", `${field}=`], {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
+  if (result.error || result.status !== 0) return null;
+  return String(result.stdout ?? "").trim() || null;
+}
+
+function processStartTime(pid) {
+  return psField(pid, "lstart");
+}
+
+function processGroupId(pid) {
+  return Number(psField(pid, "pgid")) || null;
+}
+
+function processComm(pid) {
+  return psField(pid, "comm");
+}
+
+function readJsonIfPresent(filePath) {
+  if (!existsSync(filePath)) return null;
+  try {
+    return JSON.parse(readFileSync(filePath, "utf8"));
+  } catch (error) {
+    if (error instanceof SyntaxError || error?.code === "ENOENT") return null;
+    throw error;
+  }
+}
+
+function recordTrackedProcess(map, pid, kind, started, closed) {
+  const numeric = Number(pid);
+  if (!Number.isInteger(numeric) || numeric <= 0) return;
+  const prev = map.get(numeric);
+  const reused = Boolean(started && prev?.started && prev.started !== started);
+  map.set(numeric, {
+    pid: numeric,
+    kind: reused ? kind : (prev?.kind ?? kind),
+    started: started ?? prev?.started ?? null,
+    closed: reused ? Boolean(closed) : Boolean(prev?.closed) || Boolean(closed),
+  });
+}
+
+function syncTrackedProcesses(store, extraDirs = []) {
+  const dirs = new Set([...store.nestedFixtureDirs, ...store.nestedRunDirs, ...extraDirs]);
+  const workersByCancelDir = new Map();
+  const caffeinatesByWrapper = new Map();
+  for (const dir of dirs) {
+    if (!existsSync(dir)) continue;
+    let entries;
+    try {
+      entries = readdirSync(dir);
+    } catch (error) {
+      if (error?.code === "ENOENT") continue;
+      throw error;
+    }
+    for (const entry of entries) {
+      if (/^nested-worker-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.workerPid,
+          "worker",
+          rec.workerStarted,
+          rec.closed,
+        );
+        if (rec.cancelDir) workersByCancelDir.set(rec.cancelDir, rec);
+      } else if (/^nested-caffeinate-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.caffeinatePid,
+          "caffeinate",
+          rec.caffeinateStarted,
+          rec.closed,
+        );
+        if (rec.wrapperPid) caffeinatesByWrapper.set(rec.wrapperPid, rec);
+      } else if (/^nested-fixture-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.wrapperPid,
+          "wrapper",
+          rec.wrapperStarted,
+          rec.closed,
+        );
+        if (rec.workerPid) {
+          recordTrackedProcess(
+            store.trackedProcesses,
+            rec.workerPid,
+            "worker",
+            rec.workerStarted,
+            false,
+          );
+        }
+        if (rec.caffeinatePid) {
+          recordTrackedProcess(
+            store.trackedProcesses,
+            rec.caffeinatePid,
+            "caffeinate",
+            rec.caffeinateStarted,
+            false,
+          );
+        }
+      }
+    }
+    const inner = readJsonIfPresent(join(dir, "inner-fixture.json"));
+    if (inner) {
+      recordTrackedProcess(
+        store.trackedProcesses,
+        inner.wrapperPid,
+        "wrapper",
+        inner.wrapperStarted,
+        inner.closed,
+      );
+      if (inner.workerPid) {
+        recordTrackedProcess(
+          store.trackedProcesses,
+          inner.workerPid,
+          "worker",
+          inner.workerStarted,
+          false,
+        );
+      }
+      if (inner.caffeinatePid) {
+        recordTrackedProcess(
+          store.trackedProcesses,
+          inner.caffeinatePid,
+          "caffeinate",
+          inner.caffeinateStarted,
+          false,
+        );
+      }
+    }
+  }
+  return { workersByCancelDir, caffeinatesByWrapper };
+}
+
+function enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper) {
+  if (!record || typeof record !== "object") return record;
+  const workerSidecar = record.cancelDir ? workersByCancelDir.get(record.cancelDir) : null;
+  const caffSidecar = record.wrapperPid ? caffeinatesByWrapper.get(record.wrapperPid) : null;
+  return {
+    ...record,
+    workerPid: record.workerPid ?? workerSidecar?.workerPid ?? null,
+    workerStarted: record.workerStarted ?? workerSidecar?.workerStarted ?? null,
+    workerClosed: Boolean(record.workerClosed) || Boolean(workerSidecar?.closed),
+    caffeinatePid: record.caffeinatePid ?? caffSidecar?.caffeinatePid ?? null,
+    caffeinateStarted: record.caffeinateStarted ?? caffSidecar?.caffeinateStarted ?? null,
+    caffeinateClosed: Boolean(record.caffeinateClosed) || Boolean(caffSidecar?.closed),
+  };
+}
+
+function canSendSigkill(target) {
+  const numeric = Number(target);
+  if (!Number.isInteger(numeric) || numeric === 0) return true;
+  const absPid = Math.abs(numeric);
+  const store = testContext.getStore();
+  if (
+    store &&
+    (store.nestedFixtureDirs.size > 0 ||
+      store.nestedRunDirs.size > 0 ||
+      store.trackedProcesses.size > 0 ||
+      store.hasSharedTracker)
+  ) {
+    syncTrackedProcesses(store);
+    const tracked = store.trackedProcesses.get(absPid);
+    if (tracked) {
+      if (tracked.closed) return false;
+      const running = isRunning(absPid);
+      if (running && tracked.started && processStartTime(absPid) !== tracked.started) return false;
+      if (numeric < 0 && tracked.kind === "wrapper") {
+        return running || isProcessGroupAlive(absPid);
+      }
+      if (!running) return false;
+      if (tracked.kind === "caffeinate" && !processComm(absPid)?.includes("caffeinate")) {
+        return false;
+      }
+      return true;
+    }
+    if (store.hasSharedTracker) {
+      if (!isRunning(absPid)) return false;
+      for (const entry of store.trackedProcesses.values()) {
+        if (entry.kind !== "wrapper" || entry.closed) continue;
+        const leaderRunning = isRunning(entry.pid);
+        if (leaderRunning && entry.started && processStartTime(entry.pid) !== entry.started) {
+          continue;
+        }
+        if (!leaderRunning && !isProcessGroupAlive(entry.pid)) continue;
+        if (processGroupId(absPid) === entry.pid) return true;
+        if (
+          leaderRunning &&
+          process.platform === "darwin" &&
+          Number(psField(absPid, "ppid")) === entry.pid &&
+          processComm(absPid)?.includes("caffeinate")
+        ) {
+          return true;
+        }
+      }
+      return false;
+    }
+  }
+  if (numeric > 0) return isRunning(absPid);
+  return isRunning(absPid) || isProcessGroupAlive(absPid);
+}
+
+process.kill = function killWithTrackedGuard(pid, signal = "SIGTERM") {
+  if ((signal === "SIGKILL" || signal === 9) && !canSendSigkill(pid)) {
+    return true;
+  }
+  return rawProcessKill(pid, signal);
+};
+
+async function cleanupTrackedReceipt(record, trackedProcesses = null) {
+  if (!record || typeof record !== "object") return;
+  const wrapperPid = record.wrapperPid ?? null;
+  const wrapperTrack = wrapperPid ? trackedProcesses?.get(wrapperPid) : null;
+  const wrapperStarted = record.wrapperStarted ?? wrapperTrack?.started ?? null;
+  const wrapperClosed = Boolean(record.closed) || Boolean(wrapperTrack?.closed);
+  const cancelDir = record.cancelDir ?? null;
+  const wrapperRunning = Boolean(wrapperPid) && isRunning(wrapperPid);
+  const leaderReused =
+    wrapperRunning &&
+    (wrapperStarted
+      ? processStartTime(wrapperPid) !== wrapperStarted
+      : processGroupId(wrapperPid) !== wrapperPid);
+  const wrapperLive = !wrapperClosed && wrapperRunning && !leaderReused;
+  const wrapperGroupLive =
+    !wrapperClosed &&
+    Boolean(wrapperPid) &&
+    !leaderReused &&
+    (wrapperLive || isProcessGroupAlive(wrapperPid));
+  let workerPid = record.workerPid ?? null;
+  if (!workerPid && isSafeTempDir(cancelDir, "awake-cancel-")) {
+    const ready = join(cancelDir, "ready");
+    if (existsSync(ready)) {
+      try {
+        workerPid = JSON.parse(readFileSync(ready, "utf8")).pid || null;
+      } catch {
+        workerPid = null;
+      }
+    }
+  }
+  const workerTrack = workerPid ? trackedProcesses?.get(workerPid) : null;
+  const workerStarted = record.workerStarted ?? workerTrack?.started ?? null;
+  const workerClosed = Boolean(record.workerClosed) || Boolean(workerTrack?.closed);
+  const workerLive =
+    !workerClosed &&
+    Boolean(workerPid) &&
+    isRunning(workerPid) &&
+    (workerStarted
+      ? processStartTime(workerPid) === workerStarted
+      : wrapperPid
+        ? processGroupId(workerPid) === wrapperPid
+        : true);
+  const caffeinatePid =
+    process.platform === "darwin"
+      ? record.caffeinatePid ||
+        (wrapperLive
+          ? Number(
+              String(
+                rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                  encoding: "utf8",
+                  timeout: 1000,
+                }).stdout ?? "",
+              ).trim(),
+            ) || null
+          : null)
+      : null;
+  const caffeinateTrack = caffeinatePid ? trackedProcesses?.get(caffeinatePid) : null;
+  const caffeinateStarted = record.caffeinateStarted ?? caffeinateTrack?.started ?? null;
+  const caffeinateClosed = Boolean(record.caffeinateClosed) || Boolean(caffeinateTrack?.closed);
+  const caffeinateLive =
+    !caffeinateClosed &&
+    Boolean(caffeinatePid) &&
+    isRunning(caffeinatePid) &&
+    (caffeinateStarted ? processStartTime(caffeinatePid) === caffeinateStarted : true) &&
+    Boolean(processComm(caffeinatePid)?.includes("caffeinate"));
+  const targets = [
+    wrapperGroupLive ? -wrapperPid : null,
+    wrapperLive ? wrapperPid : null,
+    workerLive ? workerPid : null,
+    caffeinateLive ? caffeinatePid : null,
+  ];
+  for (const target of targets) {
+    if (!target) continue;
+    try {
+      rawProcessKill(target, "SIGKILL");
+    } catch (error) {
+      if (error.code !== "ESRCH") throw error;
+    }
+  }
+  if (targets.some(Boolean)) {
+    for (
+      let attempt = 0;
+      attempt < 50 &&
+      ((wrapperGroupLive && isProcessGroupAlive(wrapperPid)) ||
+        (wrapperLive && isRunning(wrapperPid)) ||
+        (workerLive && isRunning(workerPid)) ||
+        (caffeinateLive && isRunning(caffeinatePid)));
+      attempt++
+    ) {
+      await delay(20);
+    }
+  }
+  if (wrapperTrack && !isRunning(wrapperPid)) wrapperTrack.closed = true;
+  if (workerTrack && !isRunning(workerPid)) workerTrack.closed = true;
+  if (caffeinateTrack && !isRunning(caffeinatePid)) caffeinateTrack.closed = true;
+  if (isSafeTempDir(cancelDir, "awake-cancel-")) {
+    rmSync(cancelDir, { recursive: true, force: true });
+  }
+}
+
+async function cleanupNestedFixtures(
+  nestedFixtureDirs = fallbackContext.nestedFixtureDirs,
+  nestedRunDirs = fallbackContext.nestedRunDirs,
+  trackedProcesses = (testContext.getStore() ?? fallbackContext).trackedProcesses,
+) {
+  const fixtureDirs = [...nestedFixtureDirs];
+  const runDirs = [...nestedRunDirs];
+  nestedFixtureDirs.clear();
+  nestedRunDirs.clear();
+  const { workersByCancelDir, caffeinatesByWrapper } = syncTrackedProcesses(
+    { nestedFixtureDirs, nestedRunDirs, trackedProcesses },
+    [...fixtureDirs, ...runDirs],
+  );
+  let firstError = null;
+  for (const dir of fixtureDirs) {
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
+      const receiptPath = join(dir, entry);
+      const record = readJsonIfPresent(receiptPath);
+      if (!record) continue;
+      try {
+        await cleanupTrackedReceipt(
+          enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
+          trackedProcesses,
+        );
+        rmSync(receiptPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  for (const dir of runDirs) {
+    if (!existsSync(dir)) continue;
+    const singleReceipt = join(dir, "inner-fixture.json");
+    if (existsSync(singleReceipt)) {
+      try {
+        const record = readJsonIfPresent(singleReceipt);
+        if (record) {
+          await cleanupTrackedReceipt(
+            enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
+            trackedProcesses,
+          );
+        }
+        rmSync(singleReceipt, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+    for (const jsonlName of ["spawned-fixtures.jsonl", "spawned-wrappers.jsonl"]) {
+      const jsonlPath = join(dir, jsonlName);
+      if (!existsSync(jsonlPath)) continue;
+      try {
+        const rows = readFileSync(jsonlPath, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const row of rows) {
+          await cleanupTrackedReceipt(
+            enrichTrackedRecord(row, workersByCancelDir, caffeinatesByWrapper),
+            trackedProcesses,
+          );
+        }
+        rmSync(jsonlPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  for (const dir of new Set([...fixtureDirs, ...runDirs])) {
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (/^nested-(?:worker|caffeinate)-\d+\.json$/.test(entry)) {
+        rmSync(join(dir, entry), { force: true });
+      }
+    }
+  }
+  if (firstError) throw firstError;
+}
# 1887 more lines of .bkit/templates/scripts/ci/bkit-test-awake.test.mjs not shown

### scripts/ci/bkit-test-awake.test.mjs
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index f23336231..d19efcb8f 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -1,92 +1,1787 @@
 // Example. Copy into scripts/ci/ and own it. bkit install does not write this file.
 import assert from "node:assert/strict";
-import { spawn, spawnSync } from "node:child_process";
+import { AsyncLocalStorage } from "node:async_hooks";
+import { spawn, spawnSync as rawSpawnSync } from "node:child_process";
 import { once } from "node:events";
-import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
-import { join, resolve } from "node:path";
-import { test } from "node:test";
+import {
+  existsSync,
+  mkdirSync,
+  mkdtempSync as rawMkdtempSync,
+  readdirSync,
+  readFileSync,
+  rmSync,
+  writeFileSync,
+} from "node:fs";
+import { basename, join, resolve } from "node:path";
+import { after, describe, test as rawTest } from "node:test";
 import { fileURLToPath } from "node:url";
+import { isMainThread, parentPort, Worker } from "node:worker_threads";
 
 const script = fileURLToPath(new URL("./bkit-test-awake.mjs", import.meta.url));
 const lockScript = fileURLToPath(new URL("./bkit-machine-lock.sh", import.meta.url));
+const FIXTURE_DEADLINE_MS = 8000;
+const NESTED_TEST_TIMEOUT_MS = 9500;
+const TEST_CONCURRENCY = 3;
+const WORKER_POOL_SIZE = 2;
+const FIXTURE_CONCURRENCY = 1;
+const rawProcessKill = process.kill.bind(process);
+
+function createScopeStore() {
+  return {
+    activeFixtures: [],
+    nestedFixtureDirs: new Set(),
+    nestedRunDirs: new Set(),
+    tempDirs: new Set(),
+    fixtureCleanups: [],
+    trackedProcesses: new Map(),
+    hasSharedTracker: false,
+  };
+}
+
+const fallbackContext = createScopeStore();
+const testContext = new AsyncLocalStorage();
+const hasTestNamePattern = [...process.execArgv, ...process.argv].some((arg) =>
+  arg.startsWith("--test-name-pattern"),
+);
+const workerTests = new Map();
+const queuedTests = [];
+const idleWorkers = [];
+const terminatingWorkers = new Set();
+const waitingForWorker = [];
+const waitingForFixtureSlot = [];
+let activeWorkers = 0;
+let activeFixtureSlots = 0;
+let suiteScheduled = false;
+let signalChain = Promise.resolve();
 const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
 const quote = (value) => `'${value.replaceAll("'", "'\\''")}'`;
 
-async function until(check, description) {
-  for (let attempt = 0; attempt < 150; attempt++) {
-    if (check()) return;
-    await delay(20);
-  }
-  assert.fail(`timed out waiting for ${description}`);
-}
+function mkdtempSync(prefix, ...rest) {
+  const created = rawMkdtempSync(prefix, ...rest);
+  const store = testContext.getStore();
+  if (store) {
+    store.tempDirs.add(created);
+    if (!isMainThread) parentPort.postMessage({ type: "track", tempDir: created });
+  }
+  return created;
+}
+
+function isSafeTempDir(candidate, expectedPrefix) {
+  return (
+    typeof candidate === "string" &&
+    candidate.length > 0 &&
+    basename(candidate).startsWith(expectedPrefix)
+  );
+}
+
+function isProcessGroupAlive(pgid) {
+  if (!pgid || pgid <= 0) return false;
+  try {
+    rawProcessKill(-pgid, 0);
+    return true;
+  } catch (error) {
+    return error.code !== "ESRCH";
+  }
+}
+
+function psField(pid, field) {
+  if (!pid || !isRunning(pid)) return null;
+  const result = rawSpawnSync("ps", ["-p", String(pid), "-o", `${field}=`], {
+    encoding: "utf8",
+    timeout: 1000,
+    env: { ...process.env, LC_ALL: "C" },
+  });
+  if (result.error || result.status !== 0) return null;
+  return String(result.stdout ?? "").trim() || null;
+}
+
+function processStartTime(pid) {
+  return psField(pid, "lstart");
+}
+
+function processGroupId(pid) {
+  return Number(psField(pid, "pgid")) || null;
+}
+
+function processComm(pid) {
+  return psField(pid, "comm");
+}
+
+function readJsonIfPresent(filePath) {
+  if (!existsSync(filePath)) return null;
+  try {
+    return JSON.parse(readFileSync(filePath, "utf8"));
+  } catch (error) {
+    if (error instanceof SyntaxError || error?.code === "ENOENT") return null;
+    throw error;
+  }
+}
+
+function recordTrackedProcess(map, pid, kind, started, closed) {
+  const numeric = Number(pid);
+  if (!Number.isInteger(numeric) || numeric <= 0) return;
+  const prev = map.get(numeric);
+  const reused = Boolean(started && prev?.started && prev.started !== started);
+  map.set(numeric, {
+    pid: numeric,
+    kind: reused ? kind : (prev?.kind ?? kind),
+    started: started ?? prev?.started ?? null,
+    closed: reused ? Boolean(closed) : Boolean(prev?.closed) || Boolean(closed),
+  });
+}
+
+function syncTrackedProcesses(store, extraDirs = []) {
+  const dirs = new Set([...store.nestedFixtureDirs, ...store.nestedRunDirs, ...extraDirs]);
+  const workersByCancelDir = new Map();
+  const caffeinatesByWrapper = new Map();
+  for (const dir of dirs) {
+    if (!existsSync(dir)) continue;
+    let entries;
+    try {
+      entries = readdirSync(dir);
+    } catch (error) {
+      if (error?.code === "ENOENT") continue;
+      throw error;
+    }
+    for (const entry of entries) {
+      if (/^nested-worker-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.workerPid,
+          "worker",
+          rec.workerStarted,
+          rec.closed,
+        );
+        if (rec.cancelDir) workersByCancelDir.set(rec.cancelDir, rec);
+      } else if (/^nested-caffeinate-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.caffeinatePid,
+          "caffeinate",
+          rec.caffeinateStarted,
+          rec.closed,
+        );
+        if (rec.wrapperPid) caffeinatesByWrapper.set(rec.wrapperPid, rec);
+      } else if (/^nested-fixture-\d+\.json$/.test(entry)) {
+        const rec = readJsonIfPresent(join(dir, entry));
+        if (!rec) continue;
+        recordTrackedProcess(
+          store.trackedProcesses,
+          rec.wrapperPid,
+          "wrapper",
+          rec.wrapperStarted,
+          rec.closed,
+        );
+        if (rec.workerPid) {
+          recordTrackedProcess(
+            store.trackedProcesses,
+            rec.workerPid,
+            "worker",
+            rec.workerStarted,
+            false,
+          );
+        }
+        if (rec.caffeinatePid) {
+          recordTrackedProcess(
+            store.trackedProcesses,
+            rec.caffeinatePid,
+            "caffeinate",
+            rec.caffeinateStarted,
+            false,
+          );
+        }
+      }
+    }
+    const inner = readJsonIfPresent(join(dir, "inner-fixture.json"));
+    if (inner) {
+      recordTrackedProcess(
+        store.trackedProcesses,
+        inner.wrapperPid,
+        "wrapper",
+        inner.wrapperStarted,
+        inner.closed,
+      );
+      if (inner.workerPid) {
+        recordTrackedProcess(
+          store.trackedProcesses,
+          inner.workerPid,
+          "worker",
+          inner.workerStarted,
+          false,
+        );
+      }
+      if (inner.caffeinatePid) {
+        recordTrackedProcess(
+          store.trackedProcesses,
+          inner.caffeinatePid,
+          "caffeinate",
+          inner.caffeinateStarted,
+          false,
+        );
+      }
+    }
+  }
+  return { workersByCancelDir, caffeinatesByWrapper };
+}
+
+function enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper) {
+  if (!record || typeof record !== "object") return record;
+  const workerSidecar = record.cancelDir ? workersByCancelDir.get(record.cancelDir) : null;
+  const caffSidecar = record.wrapperPid ? caffeinatesByWrapper.get(record.wrapperPid) : null;
+  return {
+    ...record,
+    workerPid: record.workerPid ?? workerSidecar?.workerPid ?? null,
+    workerStarted: record.workerStarted ?? workerSidecar?.workerStarted ?? null,
+    workerClosed: Boolean(record.workerClosed) || Boolean(workerSidecar?.closed),
+    caffeinatePid: record.caffeinatePid ?? caffSidecar?.caffeinatePid ?? null,
+    caffeinateStarted: record.caffeinateStarted ?? caffSidecar?.caffeinateStarted ?? null,
+    caffeinateClosed: Boolean(record.caffeinateClosed) || Boolean(caffSidecar?.closed),
+  };
+}
+
+function canSendSigkill(target) {
+  const numeric = Number(target);
+  if (!Number.isInteger(numeric) || numeric === 0) return true;
+  const absPid = Math.abs(numeric);
+  const store = testContext.getStore();
+  if (
+    store &&
+    (store.nestedFixtureDirs.size > 0 ||
+      store.nestedRunDirs.size > 0 ||
+      store.trackedProcesses.size > 0 ||
+      store.hasSharedTracker)
+  ) {
+    syncTrackedProcesses(store);
+    const tracked = store.trackedProcesses.get(absPid);
+    if (tracked) {
+      if (tracked.closed) return false;
+      const running = isRunning(absPid);
+      if (running && tracked.started && processStartTime(absPid) !== tracked.started) return false;
+      if (numeric < 0 && tracked.kind === "wrapper") {
+        return running || isProcessGroupAlive(absPid);
+      }
+      if (!running) return false;
+      if (tracked.kind === "caffeinate" && !processComm(absPid)?.includes("caffeinate")) {
+        return false;
+      }
+      return true;
+    }
+    if (store.hasSharedTracker) {
+      if (!isRunning(absPid)) return false;
+      for (const entry of store.trackedProcesses.values()) {
+        if (entry.kind !== "wrapper" || entry.closed) continue;
+        const leaderRunning = isRunning(entry.pid);
+        if (leaderRunning && entry.started && processStartTime(entry.pid) !== entry.started) {
+          continue;
+        }
+        if (!leaderRunning && !isProcessGroupAlive(entry.pid)) continue;
+        if (processGroupId(absPid) === entry.pid) return true;
+        if (
+          leaderRunning &&
+          process.platform === "darwin" &&
+          Number(psField(absPid, "ppid")) === entry.pid &&
+          processComm(absPid)?.includes("caffeinate")
+        ) {
+          return true;
+        }
+      }
+      return false;
+    }
+  }
+  if (numeric > 0) return isRunning(absPid);
+  return isRunning(absPid) || isProcessGroupAlive(absPid);
+}
+
+process.kill = function killWithTrackedGuard(pid, signal = "SIGTERM") {
+  if ((signal === "SIGKILL" || signal === 9) && !canSendSigkill(pid)) {
+    return true;
+  }
+  return rawProcessKill(pid, signal);
+};
+
+async function cleanupTrackedReceipt(record, trackedProcesses = null) {
+  if (!record || typeof record !== "object") return;
+  const wrapperPid = record.wrapperPid ?? null;
+  const wrapperTrack = wrapperPid ? trackedProcesses?.get(wrapperPid) : null;
+  const wrapperStarted = record.wrapperStarted ?? wrapperTrack?.started ?? null;
+  const wrapperClosed = Boolean(record.closed) || Boolean(wrapperTrack?.closed);
+  const cancelDir = record.cancelDir ?? null;
+  const wrapperRunning = Boolean(wrapperPid) && isRunning(wrapperPid);
+  const leaderReused =
+    wrapperRunning &&
+    (wrapperStarted
+      ? processStartTime(wrapperPid) !== wrapperStarted
+      : processGroupId(wrapperPid) !== wrapperPid);
+  const wrapperLive = !wrapperClosed && wrapperRunning && !leaderReused;
+  const wrapperGroupLive =
+    !wrapperClosed &&
+    Boolean(wrapperPid) &&
+    !leaderReused &&
+    (wrapperLive || isProcessGroupAlive(wrapperPid));
+  let workerPid = record.workerPid ?? null;
+  if (!workerPid && isSafeTempDir(cancelDir, "awake-cancel-")) {
+    const ready = join(cancelDir, "ready");
+    if (existsSync(ready)) {
+      try {
+        workerPid = JSON.parse(readFileSync(ready, "utf8")).pid || null;
+      } catch {
+        workerPid = null;
+      }
+    }
+  }
+  const workerTrack = workerPid ? trackedProcesses?.get(workerPid) : null;
+  const workerStarted = record.workerStarted ?? workerTrack?.started ?? null;
+  const workerClosed = Boolean(record.workerClosed) || Boolean(workerTrack?.closed);
+  const workerLive =
+    !workerClosed &&
+    Boolean(workerPid) &&
+    isRunning(workerPid) &&
+    (workerStarted
+      ? processStartTime(workerPid) === workerStarted
+      : wrapperPid
+        ? processGroupId(workerPid) === wrapperPid
+        : true);
+  const caffeinatePid =
+    process.platform === "darwin"
+      ? record.caffeinatePid ||
+        (wrapperLive
+          ? Number(
+              String(
+                rawSpawnSync("pgrep", ["-P", String(wrapperPid), "caffeinate"], {
+                  encoding: "utf8",
+                  timeout: 1000,
+                }).stdout ?? "",
+              ).trim(),
+            ) || null
+          : null)
+      : null;
+  const caffeinateTrack = caffeinatePid ? trackedProcesses?.get(caffeinatePid) : null;
+  const caffeinateStarted = record.caffeinateStarted ?? caffeinateTrack?.started ?? null;
+  const caffeinateClosed = Boolean(record.caffeinateClosed) || Boolean(caffeinateTrack?.closed);
+  const caffeinateLive =
+    !caffeinateClosed &&
+    Boolean(caffeinatePid) &&
+    isRunning(caffeinatePid) &&
+    (caffeinateStarted ? processStartTime(caffeinatePid) === caffeinateStarted : true) &&
+    Boolean(processComm(caffeinatePid)?.includes("caffeinate"));
+  const targets = [
+    wrapperGroupLive ? -wrapperPid : null,
+    wrapperLive ? wrapperPid : null,
+    workerLive ? workerPid : null,
+    caffeinateLive ? caffeinatePid : null,
+  ];
+  for (const target of targets) {
+    if (!target) continue;
+    try {
+      rawProcessKill(target, "SIGKILL");
+    } catch (error) {
+      if (error.code !== "ESRCH") throw error;
+    }
+  }
+  if (targets.some(Boolean)) {
+    for (
+      let attempt = 0;
+      attempt < 50 &&
+      ((wrapperGroupLive && isProcessGroupAlive(wrapperPid)) ||
+        (wrapperLive && isRunning(wrapperPid)) ||
+        (workerLive && isRunning(workerPid)) ||
+        (caffeinateLive && isRunning(caffeinatePid)));
+      attempt++
+    ) {
+      await delay(20);
+    }
+  }
+  if (wrapperTrack && !isRunning(wrapperPid)) wrapperTrack.closed = true;
+  if (workerTrack && !isRunning(workerPid)) workerTrack.closed = true;
+  if (caffeinateTrack && !isRunning(caffeinatePid)) caffeinateTrack.closed = true;
+  if (isSafeTempDir(cancelDir, "awake-cancel-")) {
+    rmSync(cancelDir, { recursive: true, force: true });
+  }
+}
+
+async function cleanupNestedFixtures(
+  nestedFixtureDirs = fallbackContext.nestedFixtureDirs,
+  nestedRunDirs = fallbackContext.nestedRunDirs,
+  trackedProcesses = (testContext.getStore() ?? fallbackContext).trackedProcesses,
+) {
+  const fixtureDirs = [...nestedFixtureDirs];
+  const runDirs = [...nestedRunDirs];
+  nestedFixtureDirs.clear();
+  nestedRunDirs.clear();
+  const { workersByCancelDir, caffeinatesByWrapper } = syncTrackedProcesses(
+    { nestedFixtureDirs, nestedRunDirs, trackedProcesses },
+    [...fixtureDirs, ...runDirs],
+  );
+  let firstError = null;
+  for (const dir of fixtureDirs) {
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (!/^nested-fixture-\d+\.json$/.test(entry)) continue;
+      const receiptPath = join(dir, entry);
+      const record = readJsonIfPresent(receiptPath);
+      if (!record) continue;
+      try {
+        await cleanupTrackedReceipt(
+          enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
+          trackedProcesses,
+        );
+        rmSync(receiptPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  for (const dir of runDirs) {
+    if (!existsSync(dir)) continue;
+    const singleReceipt = join(dir, "inner-fixture.json");
+    if (existsSync(singleReceipt)) {
+      try {
+        const record = readJsonIfPresent(singleReceipt);
+        if (record) {
+          await cleanupTrackedReceipt(
+            enrichTrackedRecord(record, workersByCancelDir, caffeinatesByWrapper),
+            trackedProcesses,
+          );
+        }
+        rmSync(singleReceipt, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+    for (const jsonlName of ["spawned-fixtures.jsonl", "spawned-wrappers.jsonl"]) {
+      const jsonlPath = join(dir, jsonlName);
+      if (!existsSync(jsonlPath)) continue;
+      try {
+        const rows = readFileSync(jsonlPath, "utf8")
+          .split("\n")
+          .filter(Boolean)
+          .map((line) => JSON.parse(line));
+        for (const row of rows) {
+          await cleanupTrackedReceipt(
+            enrichTrackedRecord(row, workersByCancelDir, caffeinatesByWrapper),
+            trackedProcesses,
+          );
+        }
+        rmSync(jsonlPath, { force: true });
+      } catch (error) {
+        firstError ??= error;
+      }
+    }
+  }
+  for (const dir of new Set([...fixtureDirs, ...runDirs])) {
+    if (!existsSync(dir)) continue;
+    for (const entry of readdirSync(dir)) {
+      if (/^nested-(?:worker|caffeinate)-\d+\.json$/.test(entry)) {
+        rmSync(join(dir, entry), { force: true });
+      }
+    }
+  }
+  if (firstError) throw firstError;
+}
# 1887 more lines of scripts/ci/bkit-test-awake.test.mjs not shown

### .bkit/core/engine/commands/workflow/steps.test.ts
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index dcaab5ad3..60f038d18 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -5,15 +5,19 @@ import * as path from "node:path";
 
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
+import { appendFrictionRow, frictionRow } from "../../ledgers/journal";
 import { DEFERRAL_WRITERS, KIND_WRITERS } from "../../ledgers/telemetry";
 import { parseText } from "../../shared/text";
+import { clampLogPath } from "../../ledgers/clamp-log";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import { newRecord, readRecord, writeRecord } from "./ledgers";
+import { appendRecord, clampFile } from "./context";
 import {
   EXIT_SOURCE_TOUCHED,
   EXIT_TESTS_TOUCHED,
   ROW_FIELDS,
+  generateFailure,
   headerDeclaration,
   placeholderLines,
   promptHeader,
@@ -23,10 +27,29 @@ import {
 } from "./steps";
 import { blockHash, runPlanPath } from "./tests";
 
+/** A scratch root the engine's package-root lookup answers with, or null for the real one. */
+const pkgRootOverride = vi.hoisted(() => ({ dir: null as string | null }));
+vi.mock("node:fs", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("node:fs")>();
+  const readFileSync = vi.fn(actual.readFileSync);
+  return { ...actual, readFileSync, default: { ...actual, readFileSync } };
+});
+vi.mock("node:url", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("node:url")>();
+  const fileURLToPath = (u: string | URL, o?: { windows?: boolean }) => {
+    const s = String(u);
+    if (pkgRootOverride.dir !== null && /\/shared\/package-roots\.(ts|js)$/.test(s))
+      return `${pkgRootOverride.dir}/.bkit/core/engine/shared/package-roots.ts`;
+    return actual.fileURLToPath(u, o);
+  };
+  return { ...actual, fileURLToPath, default: { ...actual, fileURLToPath } };
+});
+
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 
 const dirs: string[] = [];
 afterEach(() => {
+  pkgRootOverride.dir = null;
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
@@ -80,6 +103,490 @@ const doneArgs = (...extra: string[]) => [
   ...extra,
 ];
 
+const REVIEW_REPORTS = [
+  {
+    agent: "bkit-plan-review-1",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE", "SUGGESTED SCOPE EXPANSION"],
+  },
+  {
+    agent: "bkit-plan-review-2",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["Surface-Area Map", "CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
+  },
+  {
+    agent: "bkit-plan-scope-check",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
+  },
+  {
+    agent: "bkit-design-review-1",
+    workflow: "design",
+    step: "design-review",
+    fields: ["Spike: false"],
+    sections: [
+      "Prior Art Search",
+      "Stack Feasibility",
+      "Library / API Evaluation",
+      "Integration Risk",
+      "PoC Approach",
+      "Unknowns & Blockers",
+      "Verdict Reasoning",
+      "CRITICAL",
+      "OPTIONAL",
+      "OUT OF SCOPE",
+    ],
+  },
+  {
+    agent: "bkit-design-review-2",
+    workflow: "design",
+    step: "design-review",
+    fields: [],
+    sections: [
+      "Failure-Mode Enumeration",
+      "Observability Coverage",
+      "On-Call Ergonomics",
+      "Operational Dependencies",
+      "Verdict Reasoning",
+      "CRITICAL",
+      "OPTIONAL",
+      "OUT OF SCOPE",
+    ],
+  },
+  {
+    agent: "bkit-build-challenge-1",
+    workflow: "build",
+    step: "build-challenge",
+    fields: ["Failures: 0"],
+    sections: ["Findings Log"],
+  },
+  {
+    agent: "bkit-build-challenge-2",
+    workflow: "build",
+    step: "build-challenge",
+    fields: ["Failures: 0"],
+    sections: ["Findings Log"],
+  },
+] as const;
+
+type ReviewReport = (typeof REVIEW_REPORTS)[number];
+
+const reviewerHeader = (review: ReviewReport) =>
+  [
+    "Verdict: PASS",
+    ...review.fields,
+    "<!-- verdict:end -->",
+    "",
+    `# ${{ plan: "Plan Review", design: "Design Review", build: "Build Challenge" }[review.workflow]}`,
+    "",
+  ].join("\n");
+
+const reviewerBody = (review: ReviewReport) =>
+  review.sections
+    .map((heading) =>
+      [
+        `## ${heading}`,
+        [
+          "CRITICAL",
+          "OPTIONAL",
+          "OUT OF SCOPE",
+          "SUGGESTED SCOPE EXPANSION",
+          "Findings Log",
+        ].includes(heading)
+          ? "None"
+          : "Reviewed the affected components and their consumers against the supplied inputs.",
+        "",
+      ].join("\n"),
+    )
+    .join("\n");
+
+const reviewerFinish = (review: ReviewReport, artifact = "logs/review.md") => [
+  "steps",
+  "finish",
+  "--file=logs/status.jsonl",
+  `--workflow=${review.workflow}`,
+  `--step=${review.step}`,
+  "--attempt=next",
+  `--agent=${review.agent}`,
+  `--artifact=${artifact}`,
+  "--commit=none",
+];
+
+describe("reviewer repair paths", () => {
+  it("preserves a shorter fenced example inside a longer Markdown quote", async () => {
+    const review = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const evidence = [
+      "Reviewed the queue reader and its authored documentation.",
+      "````markdown",
+      "Example queue statuses:",
+      "```yaml",
+      "statuses:",
+      "  - PENDING",
+      "  - COMPLETE",
+      "```",
+      "````",
+    ].join("\n");
+    const report = (reviewerHeader(review) + reviewerBody(review)).replace(
+      "Reviewed the affected components and their consumers against the supplied inputs.",
+      evidence,
+    );
+    write(cwd, "logs/review.md", report);
+    const result = await run(cwd, reviewerFinish(review));
+    expect(result.code).toBe(0);
+    expect(result.json.row).toMatchObject({ verdict: "PASS", attempt: 1 });
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(report);
+  });
+
+  it("requires content in an unfinished list section before recording the review", async () => {
+    const review = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const complete = reviewerHeader(review) + reviewerBody(review);
+    const evidence =
+      "Reviewed the affected components and their consumers against the supplied inputs.";
+    for (const unfinished of ["-", "- [ ]", "1.\n2. [ ]"]) {
+      write(cwd, "logs/review.md", complete.replace(evidence, unfinished));
+      const result = await run(cwd, reviewerFinish(review));
+      expect(result.code, unfinished).toBe(6);
+      expect(result.json.reask).toEqual({ agent: review.agent, artifact: "logs/review.md" });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+    write(cwd, "logs/review.md", complete.replace(evidence, "- [x] Checked the affected callers."));
+    const result = await run(cwd, reviewerFinish(review));
+    expect(result.code).toBe(0);
+    expect(result.json.row).toMatchObject({ attempt: 1, verdict: "PASS" });
+  });
+
+  it("accepts an ordinary status example as evidence in a completed reviewer report", async () => {
+    const review = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const report = (reviewerHeader(review) + reviewerBody(review)).replace(
+      "Reviewed the affected components and their consumers against the supplied inputs.",
+      [
+        "Checked the queue reader and its status list.",
+        "```yaml",
+        "statuses:",
+        "  - PENDING",
+        "  - COMPLETE",
+        "```",
+      ].join("\n"),
+    );
+    write(cwd, "logs/review.md", report);
+    const result = await run(cwd, reviewerFinish(review));
+    expect(result.code).toBe(0);
+    expect(result.json.row).toMatchObject({ verdict: "PASS", attempt: 1 });
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(report);
+  });
+
+  it("refuses an unfilled output-template section", async () => {
+    const report = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const partial = (reviewerHeader(report) + reviewerBody(report)).replace(
+      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
+      "## Surface-Area Map\n[For each task: the files, symbols, schemas and endpoints it touches, and their consumers. Initially set to `PENDING`.]",
+    );
+    write(cwd, "logs/review.md", partial);
+    const result = await run(cwd, reviewerFinish(report));
+    expect(result.code).toBe(6);
+    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it.each([
+    ["Surface-Area Map", "- None"],
+    ["Surface-Area Map", "1. None.\n2. None"],
+    ["OUT OF SCOPE", "<!-- Draft note about documentation\n"],
+    ["OUT OF SCOPE", "None\n<!-- Draft note about documentation\n"],
+  ])("requires visible content in %s containing %s", async (heading, body) => {
+    const review = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const complete = reviewerHeader(review) + reviewerBody(review);
+    const partial = complete.replace(new RegExp(`(## ${heading}\\n)[^\\n]+`), `$1${body}`);
+    write(cwd, "logs/review.md", partial);
+    const result = await run(cwd, reviewerFinish(review));
+    expect(result.code).toBe(6);
+    expect(result.json.reask).toEqual({ agent: review.agent, artifact: "logs/review.md" });
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("preserves comment examples, completed comments and explicitly allowed None", async () => {
+    const review = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const complete = reviewerHeader(review) + reviewerBody(review);
+    const report = complete
+      .replace(
+        "Reviewed the affected components and their consumers against the supplied inputs.",
+        [
+          "Reviewed the guide's `<!--` notation and its examples.",
+          "```html",
+          "<!-- Example note",
+          "PENDING",
+          "```",
+          "<!-- Notes from the review:",
+          "PENDING",
+          "```html",
+          "-->",
+        ].join("\n"),
+      )
+      .replace("## OUT OF SCOPE\nNone", "## OUT OF SCOPE\nNone <!-- confirmed -->");
+    write(cwd, "logs/review.md", report);
+    const result = await run(cwd, reviewerFinish(review));
+    expect(result.code).toBe(0);
+    expect(result.json.row).toMatchObject({ attempt: 1, verdict: "PASS" });
+  });
+
+  it("accepts section suffixes and ignores commented completion sections", async () => {
+    const report = REVIEW_REPORTS[1];
+    const complete = (reviewerHeader(report) + reviewerBody(report)).replace(
+      "## CRITICAL\n",
+      "## CRITICAL — regression findings\n",
+    );
+    const ordinary = repo();
+    write(ordinary, "logs/review.md", complete);
+    expect((await run(ordinary, reviewerFinish(report))).code).toBe(0);
+    const interrupted = repo();
+    write(
+      interrupted,
+      "logs/review.md",
+      complete.replace(
+        /## Surface-Area Map[\s\S]*?(?=## CRITICAL)/,
+        "<!--\n## Surface-Area Map\nReviewed consumers.\n-->\n",
+      ),
+    );
+    const result = await run(interrupted, reviewerFinish(report));
+    expect(result.code).toBe(6);
+    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
+    expect(fs.existsSync(path.join(interrupted, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("keeps redirected reviewer files and parents ineligible for repair", async () => {
+    const cwd = repo();
+    const outside = repo();
+    write(outside, "logs/target.md", "private report");
+    fs.symlinkSync(path.join(outside, "logs/target.md"), path.join(cwd, "logs/link.md"));
+    fs.symlinkSync(path.join(outside, "logs/missing.md"), path.join(cwd, "logs/dangling.md"));
+    fs.symlinkSync(path.join(outside, "logs"), path.join(cwd, "logs/redirect"));
+    for (const artifact of ["logs/link.md", "logs/dangling.md", "logs/redirect/new.md"]) {
+      const result = await run(cwd, reviewerFinish(REVIEW_REPORTS[1], artifact));
+      expect(result.code).toBe(7);
+      expect(result.json?.reask).toBeUndefined();
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+    expect(fs.readFileSync(path.join(outside, "logs/target.md"), "utf-8")).toBe("private report");
+    expect(fs.existsSync(path.join(outside, "logs/new.md"))).toBe(false);
+  });
+});
+
+describe("interrupted reviewer reports", () => {
+  const regressionReview = REVIEW_REPORTS[1];
+
+  it("requires copied context while repairing only the authored review", async () => {
+    const cwd = repo();
+    const packet = "logs/plan-context.md";
+    const report = "logs/review.md";
+    const args = [
+      ...reviewerFinish(regressionReview, report),
+      `--required-derived-artifact=${packet}`,
+    ];
+    const absent = await run(cwd, args);
+    expect(absent.code).toBe(7);
+    expect(absent.json?.reask).toBeUndefined();
+
+    write(cwd, packet, "Meeting notes for the plan review.");
+    const interrupted = await run(cwd, args);
+    expect(interrupted.json.reask).toEqual({ agent: regressionReview.agent, artifact: report });
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+
+    write(cwd, report, reviewerHeader(regressionReview) + reviewerBody(regressionReview));
+    const finished = await run(cwd, args);
+    expect(finished.code).toBe(0);
+    expect(finished.json.row.artifacts).toEqual([report, packet]);
+  });
+
+  it("repairs two unfinished siblings individually before recording the review", async () => {
+    const cwd = repo();
+    const reports = REVIEW_REPORTS.slice(0, 3);
+    const files = reports.map((review) => `logs/${review.agent}.md`);
+    const completed = reports.map((review) => reviewerHeader(review) + reviewerBody(review));
+    const first = completed[0]!.replace("## OPTIONAL\nNone", "## OPTIONAL\n- PENDING");
+    const second = completed[1]!.replace("## OPTIONAL\nNone", "## OPTIONAL\n- [PENDING]");
+    [first, second, completed[2]!].forEach((body, index) => write(cwd, files[index]!, body));
+    const args = [
+      ...reviewerFinish(reports[0]!, files[0]),
+      ...reports.slice(1).map((review) => `--agent=${review.agent}`),
+      ...files.slice(1).map((file) => `--artifact=${file}`),
+    ];
+
+    for (const i of [0, 1]) {
+      const refused = await run(cwd, args);
+      expect(refused.code).toBe(6);
+      expect(refused.json.reask).toEqual({ agent: reports[i]!.agent, artifact: files[i] });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+      const repaired = completed[i]!.replace(
+        "## OPTIONAL\nNone",
+        "## OPTIONAL\n- Document how the PENDING status appears in the review screen.",
+      );
+      write(cwd, files[i]!, repaired);
+      completed[i] = repaired;
+    }
+    const result = await run(cwd, args);
+    expect(result.code).toBe(0);
+    expect(result.json.row).toMatchObject({ attempt: 1, failures: 0, verdict: "PASS" });
+    const rows = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8").trim().split("\n");
+    expect(rows.filter((line) => JSON.parse(line).type === "step-done")).toHaveLength(1);
+    for (const [i, file] of files.entries())
+      expect(fs.readFileSync(path.join(cwd, file), "utf-8")).toBe(completed[i]);
+  });
+
+  it("re-asks for missing and empty reviewer reports without writing status", async () => {
+    for (const prepare of [() => undefined, (cwd: string) => write(cwd, "logs/review.md", "")]) {
+      const cwd = repo();
+      prepare(cwd);
+      const result = await run(cwd, reviewerFinish(regressionReview));
+      expect([5, 6]).toContain(result.code);
+      expect(result.json.reask).toEqual({
+        agent: regressionReview.agent,
+        artifact: "logs/review.md",
+      });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+
+    const cwd = repo();
+    write(cwd, "logs/review.md", reviewerHeader(regressionReview) + reviewerBody(regressionReview));
+    for (const artifact of ["../escape.md", "logs"]) {
+      const result = await run(cwd, reviewerFinish(regressionReview, artifact));
+      expect(result.code).toBe(7);
+      expect(result.json?.reask).toBeUndefined();
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+    const unrelated = await run(cwd, [
+      ...reviewerFinish(regressionReview),
+      "--artifact=logs/unrelated-input.md",
+    ]);
+    expect(unrelated.code).toBe(7);
+    expect(unrelated.json?.reask).toBeUndefined();
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("re-asks for a pending reviewer body beneath a final header", async () => {
+    const cwd = repo();
+    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview)).replace(
+      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
+      "## Surface-Area Map\nPENDING",
+    );
+    write(cwd, "logs/review.md", partial);
+    const result = await run(cwd, reviewerFinish(regressionReview));
+    expect([5, 6]).toContain(result.code);
+    expect(result.json.reask).toEqual({
+      agent: regressionReview.agent,
+      artifact: "logs/review.md",
+    });
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(partial);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("refuses header-only and truncated reports for every scoped reviewer", async () => {
+    for (const review of REVIEW_REPORTS) {
+      const ordinaryCwd = repo();
+      const complete = reviewerHeader(review) + reviewerBody(review);
+      write(ordinaryCwd, "logs/review.md", complete);
+      const ordinary = await run(ordinaryCwd, reviewerFinish(review));
+      expect(ordinary.code, review.agent).toBe(0);
+      const truncated = complete.slice(0, complete.indexOf(`## ${review.sections.at(-1)}`));
+      for (const partial of [reviewerHeader(review), truncated]) {
+        const cwd = repo();
+        write(cwd, "logs/review.md", partial);
+        const interrupted = await run(cwd, reviewerFinish(review));
+        expect([5, 6], review.agent).toContain(interrupted.code);
+        expect(interrupted.json.reask, review.agent).toEqual({
+          agent: review.agent,
+          artifact: "logs/review.md",
+        });
+        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+      }
+    }
+  });
+
+  it("requires nonempty unfenced reviewer sections", async () => {
+    for (const body of [
+      "## Surface-Area Map\n\n",
+      "> ## Surface-Area Map\n> Reviewed consumers.\n",
+      "```markdown\n## Surface-Area Map\nReviewed consumers.\n```\n",
+      "## Surface-Area Map\n```text\nExample content only.\n```\n",
+    ]) {
+      const cwd = repo();
+      const remainder = reviewerBody(regressionReview).slice(
+        reviewerBody(regressionReview).indexOf("## CRITICAL"),
+      );
+      write(cwd, "logs/review.md", reviewerHeader(regressionReview) + body + remainder);
+      const result = await run(cwd, reviewerFinish(regressionReview));
+      expect([5, 6]).toContain(result.code);
+      expect(result.json.reask).toEqual({
+        agent: regressionReview.agent,
+        artifact: "logs/review.md",
+      });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+  });
+
+  it("repairs one review in place and completes the original attempt once", async () => {
+    const cwd = repo();
+    const reviewer = REVIEW_REPORTS[0];
+    const scope = REVIEW_REPORTS[2];
+    const sibling = reviewerHeader(reviewer) + reviewerBody(reviewer);
+    const scopeReport = reviewerHeader(scope) + reviewerBody(scope);
+    const finding = "- Guard the old schema's missing field (plan edit).";
+    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview))
+      .replace("Verdict: PASS", "Verdict: CONCERNS")
+      .replace("Failures: 0", "Failures: 1")
# 1814 more lines of .bkit/core/engine/commands/workflow/steps.test.ts not shown

### .bkit/instructions.md
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 1750f1e6d..849c01a02 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -35,7 +35,7 @@ Rule section lines:
 | `- rule: {section} › {group}` | Where the rule sits in `.agents/rules.md`; entries follow its bullet order, and the `### {name}` heading is the rule's ID, unique across `## Rules` and `## Project Rules` |
 | `- clause: {name}` | `## Clauses` entry carrying the rule's text |
 | `- refs:` | Docs and sections the rule points to |
-| `- carry: {prompts}` | Prompts whose agent acts on the rule; each holds the whole bullet in its `**Rules:**` block, in `.agents/rules.md` order; a prompt holding a bkit rule must be named; sync rewrites a copy still in a `retired` wording |
+| `- carry: {prompts}` | Prompts that hold the whole bullet in their `**Rules:**` block, in `.agents/rules.md` order; a prompt is left out when a shared clause already states the rule, or its agent cannot act on the rule; a prompt holding a bkit rule must be named; sync rewrites a copy still in a `retired` wording |
 | `- {surface}:` | Carriers on that surface, one `- {relation}: {files}` line per relation |
 | `- drift:` | Carriers that contradict or weaken the rule: one `` `{file}:{line}`: "{excerpt}" {what differs} `` item per file, the excerpt copied from that line (sync renumbers a moved line); `hook` / `permission` `` `{name}` `` items name a `## Hook Text` / `## Permissions` entry; `    - kept: {reason}` under an item records why it stays |
 | `- distinct-from: {names}` | Rules or clauses reviewed as 0.8+ alike on purpose |
@@ -66,7 +66,7 @@ Rule section lines:
 
 A `verbatim` or `partial` carrier holds the rule text or its `- clause:` text; every other relation needs a `## Local Instructions` line in that file tagged with the rule's name.
 
-A prompt agent sees only the bkit rules its prompt's `- carry:` lines name; workflows and the `utility-*` agents read all of `.agents/rules.md` at run time.
+A prompt agent sees only the bkit rules its prompt's `- carry:` lines name, and the ones a Process step or Contract line of its prompt states; workflows and the `utility-*` agents read all of `.agents/rules.md` at run time.
 
 Clause rules:
 
@@ -116,7 +116,7 @@ Clause section lines:
 ### completeness-over-shortcuts
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-audit-generate`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`, `bkit-build-plan-convert`
+- carry: `bkit-audit-generate`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`, `bkit-build-plan-convert`, `bkit-design-update`
 - prompt:
   - verbatim: `bkit-plan-review-1`
   - specialised: `bkit-audit-generate`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-plan-update`
@@ -133,11 +133,11 @@ Clause section lines:
 ### end-state-over-diff-size
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
+- carry: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`, `bkit-design-update`
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:51`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 53 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
+  - `bkit-design-brainstorm-ideate-1:46`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -152,25 +152,26 @@ Clause section lines:
 ### improve-over-duplicate
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-plan-scope-*`, `bkit-build-plan-tasks`, `bkit-design-brainstorm-ideate-1`, `bkit-design-generate`, `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`
+- carry: `bkit-plan-scope-*`, `bkit-build-plan-tasks`, `bkit-design-generate`, `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 - prompt:
-  - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`
+  - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`, `bkit-design-generate`
   - condensed: `bkit-design-brainstorm-ideate-1`, `bkit-design-review-1`
-  - specialised: `bkit-build-plan-tasks`, `bkit-design-generate`, `bkit-design-review-1`
+  - specialised: `bkit-build-plan-tasks`, `bkit-design-review-1`
   - applies: `bkit-plan-scope-*`, `bkit-design-review-1`
 - hook:
   - specialised: `gateguard-new-file`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:54`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 50 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
-  - `bkit-design-brainstorm-ideate-2:51`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
+  - `bkit-design-brainstorm-ideate-2:48`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
-**Improve over duplicate:** Search for an existing solution first, and extend or modify it where feasible instead of adding a parallel one.
+**Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 ```
 
 ```retired
+**Improve over duplicate:** Search for an existing solution first, and extend or modify it where feasible instead of adding a parallel one.
 **Improve over duplicate:** ALWAYS search for existing solutions and extend / modify them where feasible. NEVER add a new parallel solution where an existing one can be evolved.
 **Improve over duplicate:** ALWAYS search for existing solutions and extend/modify them if feasible. NEVER add new parallel solutions where existing ones can be evolved.
 ```
@@ -204,7 +205,7 @@ Clause section lines:
 ### scope-discipline
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-build-plan-*`, `bkit-debug-*`, `bkit-ship-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-build-install-skills`, `bkit-design-brainstorm-ideate-3`, `bkit-design-organise`, `bkit-design-review-2`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-build-plan-convert`
+- carry: `bkit-build-plan-convert`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-*`, `bkit-ship-*`, `bkit-utility-*`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-design-organise`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`
 - workflow:
   - specialised: all
   - applies: `bkit-plan`
@@ -226,12 +227,12 @@ Clause section lines:
 ### no-speculative-scope
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-design-brainstorm-ideate-1`, `bkit-plan-review-1`
+- carry: `bkit-plan-review-1`
 - prompt:
   - condensed: `bkit-design-brainstorm-ideate-1`
   - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:54`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 50 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -246,16 +247,17 @@ Clause section lines:
 ### research-investigate-first
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-design-generate`, `bkit-design-review-1`
+- carry: `bkit-design-generate`
 - prompt:
-  - specialised: `bkit-design-generate`
+  - verbatim: `bkit-design-generate`
   - applies: `bkit-design-review-1`
 
 ```text
-**Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer official docs and code you found to custom code.
+**Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
 ```
 
 ```retired
+**Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer official docs and code you found to custom code.
 **Research / investigate first:** Before implementing, search `{framework / runtime} {capability} built-in` and `{problem} best practice {current year}`. Prefer official docs and code you found to custom code.
 **Research / investigate first:** Search `{framework / runtime} {capability} built-in` and `{problem} best practice {current year}` before implementing code. Prefer official docs / discovered code over custom code.
 **Research / investigate first:** Search `{framework / runtime} {capability} built-in`, `{problem} best practice {current year}` before implementing code. Prefer official docs / discovered code over custom.
@@ -264,9 +266,9 @@ Clause section lines:
 ### fetched-text
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-debug-failure-diagnose`, `bkit-debug-failure-soak`, `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike`, `bkit-audit-generate`
+- carry: `bkit-debug-failure-diagnose`, `bkit-debug-failure-soak`, `bkit-design-review-1`, `bkit-design-spike`, `bkit-audit-generate`
 - prompt:
-  - verbatim: `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike`, `bkit-audit-generate`
+  - verbatim: `bkit-design-review-1`, `bkit-design-spike`, `bkit-audit-generate`
   - specialised: `bkit-debug-failure-diagnose`, `bkit-debug-failure-soak`
 
 ```text
@@ -281,7 +283,7 @@ Clause section lines:
 ### recommend-do-not-decide
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-review-2`, `bkit-design-update`, `bkit-plan-review-1`, `bkit-plan-update`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`
+- carry: `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-update`, `bkit-plan-review-1`, `bkit-plan-update`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`
 - workflow:
   - condensed: `bkit-build`, `bkit-design`
   - specialised: `bkit-build`, `bkit-design`
@@ -290,10 +292,11 @@ Clause section lines:
   - applies: `bkit-design-review-2`
 
 ```text
-**Recommend, do not decide:** Agents propose and humans approve. Two models agreeing is a strong signal, not a mandate. The human has pre-approved the steps inside `/bkit-*` workflows, so run them without requesting confirmation.
+**Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval. Inside `/bkit-*` workflows the human has pre-approved the steps, so run them without requesting confirmation.
 ```
 
 ```retired
+**Recommend, do not decide:** Agents propose and humans approve. Two models agreeing is a strong signal, not a mandate. The human has pre-approved the steps inside `/bkit-*` workflows, so run them without requesting confirmation.
 **Recommend, do not decide:** Agents propose, humans approve. Two-model agreement is a strong signal, not a mandate. Steps inside `/bkit-*` workflows are pre-approved by the human; do not request confirmation for them.
 **Recommend, do not decide:** agents propose, humans approve. Two-model agreement = strong signal, not mandate. Steps inside `/bkit-*` workflows are pre-approved by human; do not request confirmation.
 ```
@@ -306,10 +309,11 @@ Clause section lines:
   - specialised: `bkit-design-generate`
 
 ```text
-**Truth over agreement:** Do not validate a flawed premise to please. Surface errors and disagree with evidence; human confirmation is a gate, not a goal.
+**Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 ```
 
 ```retired
+**Truth over agreement:** Do not validate a flawed premise to please. Surface errors and disagree with evidence; human confirmation is a gate, not a goal.
 **Truth over agreement:** NEVER validate a flawed premise to please. Surface errors and disagree with evidence; human confirmation is a gate, not a goal.
 **Truth over agreement:** NEVER validate flawed premises to please. Surface errors and disagree with evidence; human confirmation is a gate, not a goal.
 ```
@@ -317,7 +321,7 @@ Clause section lines:
 ### honest-reporting
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-audit-generate`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-soak`, `bkit-design-spike`, `bkit-design-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-utility-compress-markdown`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
+- carry: `bkit-audit-generate`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-soak`, `bkit-design-spike`, `bkit-design-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-utility-compress-markdown`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-build-plan-current`, `bkit-build-install-skills`, `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-update-documentation`, `bkit-debug-failure-remediate`
 - workflow:
   - specialised: `bkit-debug`, `bkit-ship`
   - applies: `bkit-ship`
@@ -331,8 +335,8 @@ Clause section lines:
   - specialised: all except `bkit-audit-adoption`, `bkit-audit-analytics`, `bkit-audit-config`, `bkit-audit-security`, `bkit-audit-slop`
   - applies: `bkit-audit-agents`, `bkit-audit-dead-code`, `bkit-audit-deferrals`, `bkit-audit-models`
 - drift:
-  - `bkit-ship-conflict-resolve:109`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
-    - kept: subagents never push; they run their own lighter gate (`local-pre-commit`: `/bkit-*` steps run their own gates) and the pre-push hook runs the push gate
+  - `bkit-ship-conflict-resolve:108`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
+    - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
 **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
@@ -346,7 +350,7 @@ Clause section lines:
 ### major-changes
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-design-generate`, `bkit-plan-generate`, `bkit-plan-update`
+- carry: `bkit-design-generate`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-design-update`
 - workflow:
   - specialised: `bkit-build`, `bkit-design`
   - applies: `bkit-build`, `bkit-design`
@@ -357,10 +361,11 @@ Clause section lines:
   - specialised: `bkit-audit-gates`
 
 ```text
-**Major changes:** Major changes (global, architecture, technology, process, layout, UX) ALWAYS need human confirmation. Inside `/bkit-*` workflows, a step forced to decide makes the decision and surfaces it in its output, never silently.
+**Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation. Inside `/bkit-*` workflows, a step forced to decide makes the decision and surfaces it in its output, never silently.
 ```
 
 ```retired
+**Major changes:** Major changes (global, architecture, technology, process, layout, UX) ALWAYS need human confirmation. Inside `/bkit-*` workflows, a step forced to decide makes the decision and surfaces it in its output, never silently.
 **Major changes:** Major changes (global, architecture, technology, process, layout, UX) ALWAYS require human confirmation. Inside `/bkit-*` workflows, a step forced to decide → decide and surface the decision in its output; NEVER decide silently.
 **Major changes:** ALWAYS require human confirmation (global, architecture, technology, process, layout, UX). Inside `/bkit-*` workflows, a step forced to decide → decide and surface it in output; NEVER decide silently.
 ```
@@ -368,11 +373,8 @@ Clause section lines:
 ### skills
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-install-skills`
 - refs:
   - `.agents/skills.md`
-- prompt:
-  - verbatim: `bkit-build-install-skills`
 
 ```text
 **Skills:** Select skills through `.agents/skills.md` § Activation Rules before loading them, and invoke them through the host's skill mechanism. Apply their guidance within the authorized task and the repository's workflow, testing and approval rules.
@@ -387,26 +389,23 @@ Clause section lines:
 ### review-docs-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-audit-generate`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-build-install-skills`, `bkit-build-plan-current`, `bkit-build-plan-gaps-remediate`, `bkit-debug-abort-handover`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-update-docs`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-documentation`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`
+- clause: `load-docs`
 - refs:
   - `.agents/docs.md`
 - prompt:
-  - condensed: `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-update-docs`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`
-  - specialised: `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-audit-generate`, `bkit-build-challenge-2`, `bkit-build-install-skills`, `bkit-build-plan-current`, `bkit-build-plan-gaps-remediate`, `bkit-debug-abort-handover`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-utility-update-documentation`
+  - verbatim: all except `bkit-utility-compress-markdown`
   - applies: `bkit-build-challenge-1`, `bkit-build-challenge-2`
 - repo-agent:
-  - condensed: all
+  - verbatim: all
 - hook:
   - partial: `gateguard-docs`
-- drift:
-  - `bkit-utility-update-documentation:56`: "index as the catalog of docs to check" Reads docs.md as a full catalog to check, not lazy-load by phase matrix (fits a full-sync task)
-    - kept: a full docs sync checks every doc the index lists, so it reads the whole catalog
 
 ```text
-**Review docs first:** Before editing, read the `.agents/docs.md` index and load the docs its phase matrix lists for the task; pull extra docs from the catalog as warranted.
+**Review docs first:** Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task before any edit.
 ```
 
 ```retired
+**Review docs first:** Before editing, read the `.agents/docs.md` index and load the docs its phase matrix lists for the task; pull extra docs from the catalog as warranted.
 **Review docs first:** ALWAYS read the `.agents/docs.md` index and lazy-load docs by its phase matrix before edits; pull extra docs from the catalog as warranted.
 **Review docs first:** ALWAYS read index `.agents/docs.md` and lazy-load docs by phase matrix before edits; pull extra docs from catalog as warranted.
 ```
@@ -414,9 +413,9 @@ Clause section lines:
 ### read-files-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-compress-markdown`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`, `bkit-build-plan-tests`
+- carry: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`, `bkit-build-plan-tests`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-update-docs`
 - prompt:
-  - verbatim: `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`
+  - verbatim: `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-update-docs`
   - specialised: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-compress-markdown`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
 - repo-agent:
   - specialised: all
@@ -438,7 +437,7 @@ Clause section lines:
 ### verify-changes-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-plan-review-2`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`
+- carry: `bkit-plan-review-2`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`
   - applies: `bkit-plan-review-2`
@@ -446,10 +445,12 @@ Clause section lines:
   - specialised: `gateguard-first-edit`
 
 ```text
-**Verify changes first:** Before touching a symbol, signature or contract, check what the change could break: callers and importers, DB schemas, APIs and SDKs.
+**Verify changes first:** Before proposing or making a change to a symbol's name, signature or behaviour, find what depends on it: callers and importers, DB schemas, APIs and SDKs. Check what each assumes about arguments, return values, errors and data shape.
 ```
 
 ```retired
+**Verify changes first:** Before proposing or making a behavior change, trace affected callers and consumers. Check their assumptions about signatures, return values, error behavior and data formats.
+**Verify changes first:** Before touching a symbol, signature or contract, check what the change could break: callers and importers, DB schemas, APIs and SDKs.
 **Verify changes first:** ALWAYS check what a change could break (callers / importers, DB schemas, APIs / SDKs) before touching symbols / signatures / contracts. NEVER assume the blast radius.
 **Verify changes first:** ALWAYS check what changes could break (callers / importers, DB schemas, APIs / SDKs) before touching symbols / signatures / contracts. NEVER assume blast radius.
 ```
@@ -457,7 +458,7 @@ Clause section lines:
 ### verify-symbols-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-build-plan-convert`
+- carry: `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-build-plan-convert`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-reproduce`, `bkit-design-review-1`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-plan-review-2`
 - prompt:
   - specialised: `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`
 - audit:
@@ -466,10 +467,12 @@ Clause section lines:
   - specialised: `gateguard-first-edit`
 
 ```text
-**Verify symbols first:** Before using an API, SDK, flag, config or import, confirm that it exists as written: search the code, read the docs or check the live endpoint. Do not invent one.
+**Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 ```
 
 ```retired
+**Verify symbols first:** Check the exact name and intended use of existing APIs, SDK methods, CLI flags, configuration keys and imports against project code, the installed version or version-matched documentation. For live services, check the published contract or observed behavior.
+**Verify symbols first:** Before using an API, SDK, flag, config or import, confirm that it exists as written: search the code, read the docs or check the live endpoint. Do not invent one.
 **Verify symbols first:** ALWAYS confirm that APIs / SDKs / flags / configs / imports exist as written before using them (search code, read docs, check live endpoints). NEVER assume or invent them.
 **Verify symbols first:** ALWAYS confirm APIs / SDKs / flags / configs / imports exist as written before using (search code, read docs, check live endpoints). NEVER assume or invent.
 ```
@@ -477,7 +480,7 @@ Clause section lines:
 ### language-server-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-design-review-1`, `bkit-plan-review-2`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tests`
+- carry: `bkit-design-review-1`, `bkit-plan-review-2`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tests`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-build-plan-verify`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`, `bkit-design-spike`
 - refs:
   - `docs/capabilities.md`
 - prompt:
@@ -488,10 +491,12 @@ Clause section lines:
   - specialised: `bkit-audit-annotations`, `bkit-audit-architecture`, `bkit-audit-cost`, `bkit-audit-dead-code`, `bkit-audit-deferrals`, `bkit-audit-duplication`, `bkit-audit-flakes`, `bkit-audit-logs`, `bkit-audit-models`, `bkit-audit-prompts`, `bkit-audit-security`, `bkit-audit-testing`
 
 ```text
-**Language server first:** For symbol questions (definitions, references, callers, implementations), use the language server when one is configured, plus `docs/capabilities.md` when present, before text search. Both confirm presence, not absence, so confirm absence with text search as well, which also finds near-miss helpers, sibling modules and names in strings. For SQL, workflows, configs, env names and string literals, use text search only.
+**Language server first:** For definitions, references, callers and implementations, start with the language server when one is configured. It misses names in strings, SQL, workflows, configs and env files, so search those with text search directly. Before concluding that a symbol or caller is absent, run a text search as well.
 ```
 
 ```retired
+**Language server first:** For definitions, references, callers and implementations, start with the configured language server. For capability lookups, also check `docs/capabilities.md` when present. Use text search when the server is unavailable or before concluding a symbol or caller is absent. Use text search directly for SQL, workflows, configuration, environment-variable names and string literals.
+**Language server first:** For symbol questions (definitions, references, callers, implementations), use the language server when one is configured, plus `docs/capabilities.md` when present, before text search. Both confirm presence, not absence, so confirm absence with text search as well, which also finds near-miss helpers, sibling modules and names in strings. For SQL, workflows, configs, env names and string literals, use text search only.
 **Language server first:** For symbol questions (definitions, references, callers, implementations), ALWAYS use language-server lookup when configured, plus `docs/capabilities.md` when present, before text search (near-miss helpers, sibling modules, names in strings). The language server / capability map confirm presence, NEVER absence → absence needs text search. SQL, workflows, configs, env names, string literals → text search ONLY.
 **Language server first:** ALWAYS use language-server lookup when configured for symbol questions (definitions, references, callers, implementations) before text search (near-miss helpers, sibling modules, names in strings) plus `docs/capabilities.md` when present. Language server / capability map confirm presence, NEVER absence → absence needs text search. SQL, workflows, configs, env names, string literals → text search ONLY.
 ```
@@ -499,16 +504,17 @@ Clause section lines:
 ### narrow-text-search-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-build-install-skills`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
+- carry: `bkit-build-challenge-*`, `bkit-build-plan-convert`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`
 - prompt:
-  - verbatim: all except `bkit-build-plan-current`,
+  - verbatim: `bkit-build-challenge-*`, `bkit-build-plan-convert`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`
   - specialised: `bkit-build-plan-current`
 
 ```text
-**Narrow text search first:** Run `grep -l` / `rg -l` with path and file-type filters first, then `grep -n -m {N}` on the matched files. Do not run a broad recursive grep that returns full match lists.
+**Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 ```
 
 ```retired
+**Narrow text search first:** Run `grep -l` / `rg -l` with path and file-type filters first, then `grep -n -m {N}` on the matched files. Do not run a broad recursive grep that returns full match lists.
 **Narrow text search first:** ALWAYS run `grep -l` / `rg -l` with path / file-type filters before `grep -n -m {N}` on the matched files. NEVER run a broad recursive grep that returns full match lists.
 **Narrow text search first:** ALWAYS run `grep -l` / `rg -l` with path / file-type filters before `grep -n -m {N}` on matched files. NEVER run broad recursive greps returning full match lists.
 ```
@@ -516,17 +522,18 @@ Clause section lines:
 ### code-reads
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-build-install-skills`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
+- carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
 - prompt:
-  - verbatim: all except
+  - verbatim: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
 - hook:
   - partial: `readguard-repeat-read`
 
 ```text
-**Code reads:** Locate first (language server, else text search), then read only the line range you need (the file-read tool's offset and limit, or `sed -n 'A,Bp'`). Read a whole file only when it is short or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
+**Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 ```
 
 ```retired
+**Code reads:** Locate first (language server, else text search), then read only the line range you need (the file-read tool's offset and limit, or `sed -n 'A,Bp'`). Read a whole file only when it is short or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 **Code reads:** ALWAYS locate first (language server, else text search), then read ONLY the needed line range (file-read tool offset / limit, or `sed -n 'A,Bp'`). Whole-file reads are ONLY for short files or files you will rewrite. NEVER re-read a file unchanged since your last read, unless the context was summarised since.
 **Code reads:** ALWAYS locate first (language server, else text search) before reading ONLY the needed line range (file-read tool offset / limit, or `sed -n 'A,Bp'`). Whole-file reads ONLY for short files or files you will rewrite. NEVER re-read files unchanged since your last read, unless context was summarised since.
 ```
@@ -534,7 +541,7 @@ Clause section lines:
 ### command-output
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-plan-current`, `bkit-debug-failure-diagnose`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
+- carry: `bkit-build-plan-current`, `bkit-debug-failure-diagnose`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`, `bkit-audit-generate`
 - workflow:
   - specialised: `bkit-build`, `bkit-debug`
 - prompt:
@@ -553,17 +560,18 @@ Clause section lines:
 ### new-files
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`, `bkit-build-plan-tests`
+- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`, `bkit-build-plan-tests`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-debug-failure-reproduce`
 - refs:
   - `docs/architecture.md`
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`
 
 ```text
-**New files:** Put each new file where `docs/architecture.md` places its kind. When that document is present and does not place that kind, add the kind there in the same change and say why; if it is missing, warn and follow the nearest existing structure.
+**New files:** Put each new file where `docs/architecture.md` places its kind. When that document is present and does not place that kind, add the kind there in the same change and say why; if it is missing, follow the nearest existing structure.
 ```
 
 ```retired
+**New files:** Put each new file where `docs/architecture.md` places its kind. When that document is present and does not place that kind, add the kind there in the same change and say why; if it is missing, warn and follow the nearest existing structure.
 **New files:** Put each new file where `docs/architecture.md` places its kind. When it does not place that kind, add the kind there in the same change and say why.
 **New files:** Put each new file where `docs/architecture.md` places its kind; when it does not place that kind, add the kind there in the same change and say why.
 **New files:** Put each new file where `docs/architecture.md` places its kind; when it doesn't place that kind, add it there in the same change and say why.
@@ -571,26 +579,10 @@ Clause section lines:
 **New file locations:** Put each new file where `docs/architecture.md` places its kind, and say why when the topology does not cover it.
 ```
 
-### file-edits
-
-- rule: Universal Rules › Code Changes
-- carry: all except `bkit-utility-update-tracker`
-- prompt:
-  - specialised: `bkit-build-challenge-2`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
-
-```text
-**File edits:** Use the fastest tool: an edit for a surgical change, a write for a new file, and an append where possible.
-```
-
-```retired
-**File edits:** The fastest tool wins — edit for surgical changes, write for new files, append where possible.
-**File edits:** Fastest tool wins — edit for surgical changes, write for new files, append where possible.
-```
-
 ### edit-tools-only
 
 - rule: Universal Rules › Code Changes
-- carry: all except `bkit-build-install-skills`, `bkit-utility-update-tracker`
+- carry: all except `bkit-design-brainstorm-*`, `bkit-plan-review-*`, `bkit-build-install-skills`, `bkit-plan-scope-check`, `bkit-utility-compress-markdown`, `bkit-utility-update-tracker`
 - prompt:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-utility-update-roadmap`
@@ -598,10 +590,11 @@ Clause section lines:
   - condensed: `guardrails-shell-edit`
 
 ```text
-**Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates. Exceptions: files generated by scripts, bulk mechanical rewrites, and appending a log line to your own step output file with `>>`. An exception waives the edit tool, never the authoring reads: follow `.bkit/authoring.md` before the edit.
+**Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates. Exceptions: files generated by scripts, bulk mechanical rewrites, and appending a log line to your own step output file with `>>`.
 ```
 
 ```retired
+**Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates. Exceptions: files generated by scripts, bulk mechanical rewrites, and appending a log line to your own step output file with `>>`. An exception waives the edit tool, never the authoring reads: follow `.bkit/authoring.md` before the edit.
 **Edit tools:** Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates. Exceptions: files generated by scripts, bulk mechanical rewrites, and appending a log line to your own step output file with `>>`.
 **Edit tools ONLY:** ALWAYS change file contents with edit / write tools; NEVER use shell commands to hand-edit source files or to bypass pre-edit gates. Exceptions: generating files from scripts, bulk mechanical file rewrites, appending a log line to your own step output file with `>>`.
 **Edit tools ONLY:** ALWAYS change file contents with edit / write tools; NEVER use shell commands to hand-edit source files or to bypass pre-edit gates. Exceptions: generating files from scripts, bulk mechanical file rewrites.
@@ -610,16 +603,17 @@ Clause section lines:
 ### dead-code
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-debug-failure-soak`
+- carry: `bkit-debug-failure-soak`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`
 - prompt:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-debug-failure-soak`
 
 ```text
-**Dead code:** Comments explain what, not why. Do not narrate the diff or leave placeholders, commented-out code or dead stubs. Match the surrounding comment density.
+**Dead code:** A comment states what the code does or a constraint it must keep, not the history of a change or why a design was chosen. In the code you write or change, fix each comment that breaks this rule, and remove placeholders, commented-out code and dead stubs. Match the surrounding comment density.
 ```
 
 ```retired
+**Dead code:** Comments explain what, not why. Do not narrate the diff or leave placeholders, commented-out code or dead stubs. Match the surrounding comment density.
 **Dead code:** Comments explain what, not why; NEVER narrate the diff or leave placeholders / commented-out code / dead stubs. Match the surrounding comment density.
 **Dead code:** comments explain what, not why; NEVER narrate diff, leave placeholders / commented-out code / dead stubs. Match surrounding comment density.
 ```
@@ -662,17 +656,18 @@ Clause section lines:
 ### ui-design
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`
+- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 - refs:
   - `docs/design.md`
 - prompt:
-  - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`
+  - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`
 
 ```text
-**UI design:** Build every user interface to `docs/design.md` when it is present and the change touches UI; if it is missing or still the starter, warn and follow the existing UI conventions.
+**UI design:** Build every user interface to `docs/design.md` when it is present and the change touches UI; if it is missing or still the starter, follow the existing UI conventions.
 ```
 
 ```retired
+**UI design:** Build every user interface to `docs/design.md` when it is present and the change touches UI; if it is missing or still the starter, warn and follow the existing UI conventions.
 **UI design:** Build every user interface to `docs/design.md`.
 **UI design:** Build any user interface to `docs/design.md`.
 **UI design:** Build frontend and mobile UI to `docs/design.md`.
@@ -681,9 +676,9 @@ Clause section lines:
 ### dependencies
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`
+- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 - prompt:
# 3945 more lines of .bkit/instructions.md not shown

### .bkit/core/engine/commands/workflow/tests.test.ts
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 1901d1940..d452edcd6 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -22,7 +22,6 @@ import { getCoreRoot } from "../../shared/package-roots";
 import { taskCapDefaultsNamed } from "../../checks/before/repo";
 import {
   blockHash,
-  blockedTests,
   checkPlanText,
   gateScope,
   planTakeovers,
@@ -964,6 +963,35 @@ describe("bkit tests run --changed-since", () => {
     timeout,
   );
 
+  it("an empty selection replaces a reused red log before recording its zero-file PASS", async () => {
+    repo({ [SHALLOW]: "x", [CHANGED]: "z" });
+    fs.writeFileSync(path.join(cwd, "logs/test.md"), "Previous gate failure\n");
+    const result = await run(args(base));
+    expect(result.code).toBe(0);
+    const receipt = readLog();
+    expect(receipt).toContain("Verdict: PASS");
+    expect(receipt).toContain(result.json.scope);
+    expect(receipt).not.toContain("Previous gate failure");
+    expect(result.json).toMatchObject({
+      logBytes: Buffer.byteLength(receipt),
+      artifact: null,
+      clamp: null,
+      reports: null,
+    });
+    expect(rows()).toEqual([expect.objectContaining({ log: "logs/test.md", verdict: "PASS" })]);
+    expect(fs.existsSync(argsLog)).toBe(false);
+  });
+
+  it("an empty selection whose raw log cannot be written records no PASS", async () => {
+    repo({ [SHALLOW]: "x", [CHANGED]: "z" });
+    fs.mkdirSync(path.join(cwd, "logs/test.md"));
+    const result = await run(args(base));
+    expect(result.code).toBe(5);
+    expect(result.err).toContain("logs/test.md");
+    expect(rows()).toEqual([]);
+    expect(fs.existsSync(argsLog)).toBe(false);
+  });
+
   const sincePass = (since: string, step = "build-group-gate-1") => [
     `--gate=${SHALLOW}`,
     "--log=logs/test.md",
@@ -999,6 +1027,38 @@ describe("bkit tests run --changed-since", () => {
     timeout,
   );
 
+  it(
+    "--changed-since and --since-pass-of ignore bkit bookkeeping records",
+    async () => {
+      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
+      const put = (rel: string, body = "x\n") => {
+        fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
+        fs.writeFileSync(path.join(cwd, rel), body);
+      };
+      put("docs/plans/202611/logs/1-x/build-brief-1-1.md", "brief\n");
+      put("docs/decisions.jsonl", "{}\n");
+      put(".bkit/friction.jsonl", "{}\n");
+      const first = await run(sincePass(base));
+      expect(first.code).toBe(0);
+      expect(first.json.scope).toContain("(0 changed files)");
+      expect(fs.existsSync(argsLog)).toBe(false);
+
+      put("docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
+      put("docs/roadmap.md", "# Roadmap\n");
+      const second = await run(sincePass(base));
+      expect(second.code).toBe(0);
+      expect(second.json.scope).toContain("(0 changed files)");
+      expect(fs.existsSync(argsLog)).toBe(false);
+
+      put("src/real.ts", "export const ok = true;\n");
+      const third = await run(sincePass(base, "build-group-gate-1-fix"));
+      expect(third.code).toBe(0);
+      expect(third.json.scope).toContain("(1 changed file)");
+      expect(lastHanded()).toEqual(["src/real.ts"]);
+    },
+    timeout,
+  );
+
   it(
     "--since-pass-of skips failing runs and steps it does not name",
     async () => {
@@ -1936,6 +1996,117 @@ describe("checkPlanText", () => {
       .replace(/\n/g, "\r\n");
     expect(checkPlanText(text).problems).toEqual([]);
   });
+
+  it("flags adjacent unticked groups that fit in one group", () => {
+    const twoTested = [
+      groupBlock(1, okTask(1, 4), okTask(2, 5)),
+      groupBlock(2, okTask(3, 3), okTask(4, 2)),
+    ].join("\n");
+    const group2Line = twoTested.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
+    const testedCheck = checkPlanText(twoTested);
+    expect(testedCheck.problems).toEqual([
+      expect.objectContaining({ line: group2Line, kind: "packing" }),
+    ]);
+    expect(testedCheck.problems[0]!.message).toMatch(/groups?\s+1\b/i);
+    expect(testedCheck.problems[0]!.message).toMatch(/\b2\b/);
+    expect(testedCheck.problems[0]!.message).toMatch(/merg/i);
+
+    const trailingZeroTest = [
+      groupBlock(1, okTask(1, 4), okTask(2, 5)),
+      groupBlock(
+        2,
+        taskBlock(3, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — docs only."]),
+        taskBlock(4, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — rebuild only."]),
+      ),
+    ].join("\n");
+    const tailLine = trailingZeroTest.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
+    const tailCheck = checkPlanText(trailingZeroTest);
+    expect(tailCheck.problems).toEqual([
+      expect.objectContaining({ line: tailLine, kind: "packing" }),
+    ]);
+    expect(tailCheck.problems[0]!.message).toMatch(/groups?\s+1\b/i);
+    expect(tailCheck.problems[0]!.message).toMatch(/\b2\b/);
+    expect(tailCheck.problems[0]!.message).toMatch(/merg/i);
+  });
+
+  it("allows adjacent groups whose merged tasks or tests exceed caps", () => {
+    const atCap = [
+      groupBlock(1, okTask(1, 8), okTask(2, 7)),
+      groupBlock(2, okTask(3, 5), okTask(4, 3), okTask(5, 2)),
+    ].join("\n");
+    const atCapLine = atCap.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
+    expect(checkPlanText(atCap).problems).toEqual([
+      expect.objectContaining({ line: atCapLine, kind: "packing" }),
+    ]);
+
+    const overTasks = [
+      groupBlock(1, okTask(1), okTask(2), okTask(3)),
+      groupBlock(2, okTask(4), okTask(5), okTask(6)),
+    ].join("\n");
+    expect(checkPlanText(overTasks).problems).toEqual([]);
+
+    const overTests = [
+      groupBlock(1, okTask(1, 8), okTask(2, 8)),
+      groupBlock(2, okTask(3, 5), okTask(4, 5)),
+    ].join("\n");
+    expect(checkPlanText(overTests).problems).toEqual([]);
+
+    const customCaps: TaskCaps = {
+      ...CONFIG_DEFAULTS.tasks,
+      maxPerGroup: 3,
+      maxTestsPerGroup: 10,
+    };
+    const customOverTasks = [
+      groupBlock(1, okTask(1, 2), okTask(2, 2)),
+      groupBlock(2, okTask(3, 2), okTask(4, 2)),
+    ].join("\n");
+    expect(checkPlanText(customOverTasks, customCaps).problems).toEqual([]);
+
+    const customOverTests = [
+      groupBlock(1, okTask(1, 6)),
+      groupBlock(2, okTask(2, 3), okTask(3, 2)),
+    ].join("\n");
+    expect(checkPlanText(customOverTests, customCaps).problems).toEqual([]);
+  });
+
+  it("ignores packing when an adjacent group has completed tasks", () => {
+    const unticked = [groupBlock(1, okTask(1), okTask(2)), groupBlock(2, okTask(3))].join("\n");
+    const group2Line = unticked.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
+    expect(checkPlanText(unticked).problems).toEqual([
+      expect.objectContaining({ line: group2Line, kind: "packing" }),
+    ]);
+
+    const firstAllDone = [
+      groupBlock(1, okTask(1, 1, 1, [], "x"), okTask(2, 1, 1, [], "x")),
+      groupBlock(2, okTask(3)),
+    ].join("\n");
+    expect(checkPlanText(firstAllDone).problems).toEqual([]);
+
+    const firstPartialDone = [
+      groupBlock(1, okTask(1, 1, 1, [], "x"), okTask(2)),
+      groupBlock(2, okTask(3)),
+    ].join("\n");
+    expect(checkPlanText(firstPartialDone).problems).toEqual([]);
+
+    const secondDone = [
+      groupBlock(1, okTask(1), okTask(2)),
+      groupBlock(2, okTask(3, 1, 1, [], "x")),
+    ].join("\n");
+    expect(checkPlanText(secondDone).problems).toEqual([]);
+
+    const threeGroups = [
+      groupBlock(1, okTask(1, 1, 1, [], "x")),
+      groupBlock(2, okTask(2)),
+      groupBlock(3, okTask(3)),
+    ].join("\n");
+    const group3Line = threeGroups.split("\n").indexOf("<!-- bkit:group 3 start -->") + 1;
+    const threeCheck = checkPlanText(threeGroups);
+    expect(threeCheck.problems).toEqual([
+      expect.objectContaining({ line: group3Line, kind: "packing" }),
+    ]);
+    expect(threeCheck.problems[0]!.message).toMatch(/groups?\s+2\b/i);
+    expect(threeCheck.problems[0]!.message).toMatch(/\b3\b/);
+  });
 });
 
 /** The first ```text fence in `md`, its indent removed; "" when there is none. */
@@ -2284,6 +2455,10 @@ describe("bkit tests plan-check", () => {
   });
 
   it("plan-check refuses DEPENDS ON a later group", async () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }),
+    );
     write(
       "plan.md",
       groupBlock(1, okTask(1, 1, 1, ["  - **DEPENDS ON:** TASK 2"])),
@@ -2791,6 +2966,10 @@ describe("bkit tests plan-check", () => {
   });
 
   it("plan-check report lists groups, not a verdict", async () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 2 } } } }),
+    );
     write("plan.md", groupBlock(1, okTask(1), okTask(2)), groupBlock(2, okTask(3)));
     const r = await check();
     expect(r.code).toBe(0);
@@ -2838,7 +3017,7 @@ describe("bkit tests plan-check", () => {
       groupBlock(1, okTask(1), okTask(2), okTask(3), okTask(4), okTask(5)),
       groupBlock(2, okTask(6, 11, 1), okTask(7, 10, 1)),
       groupBlock(3, okTask(8, 13, 1)),
-      groupBlock(4, okTask(9, 5, 5)),
+      groupBlock(4, okTask(9, 8, 5)),
     );
     r = await check();
     expect(r.code).toBe(1);
@@ -2869,6 +3048,42 @@ describe("bkit tests plan-check", () => {
     expect((await check()).code).toBe(2);
   });
 
+  it("plan-check --no-packing skips packing problems while keeping cap and format checks", async () => {
+    write("plan.md", groupBlock(1, okTask(1, 2), okTask(2, 2)), groupBlock(2, okTask(3, 1)));
+    const unpacked = await check("--existence=report");
+    expect(unpacked.code).toBe(1);
+    expect(unpacked.json.problems).toEqual([expect.objectContaining({ kind: "packing" })]);
+
+    const skipped = await check("--existence=report", "--no-packing");
+    expect(skipped.code).toBe(0);
+    expect(skipped.json.problems).toEqual([]);
+    expect(report()).toContain("Problems: 0");
+
+    write(
+      "plan.md",
+      matrix(MATRIX, ["orphan", "Unit", "`t0.test.ts`", "99"]),
+      groupBlock(
+        1,
+        okTask(1, 1, 1, ["  - **DELETE:** `src/old.ts`: gone"]),
+        okTask(2),
+        okTask(3),
+        okTask(4),
+        okTask(5),
+        taskBlock(6, testFirstField(1)),
+      ),
+      groupBlock(2, okTask(7)),
+      groupBlock(3, okTask(8)),
+      okTask(9),
+    );
+    const bad = await check("--existence=report", "--no-packing");
+    expect(bad.code).toBe(1);
+    const kinds = bad.json.problems.map((p: { kind: string }) => p.kind);
+    expect(kinds).not.toContain("packing");
+    expect(kinds).toEqual(
+      expect.arrayContaining(["cap", "field", "format", "matrix", "supersession"]),
+    );
+  });
+
   describe("--ledger-rows", () => {
     const row = (kind: string, key: string) =>
       JSON.stringify({ schema: 2, ts: 1792720147039, kind, key, repo: "o/r", summary: key });
@@ -3050,29 +3265,507 @@ describe("testBlock — a planned test's own lines, by name and indentation", ()
     expect(testBlock(null, "adds a row")).toBeNull();
     expect(blockHash(VITEST, "removes a row")).toBeNull();
   });
-});
 
-describe("blockedTests", () => {
-  it("reads the file, name, reason and task from a TASK or Gap BLOCKED test line", () => {
-    const log = [
-      "# Log",
-      "BLOCKED — TASK 2: test `src/a.test.ts` `adds a row` — new setup line",
-      "BLOCKED — Gap 3: test `src/b.test.ts` `suite > counts` — fixture moved",
-      "BLOCKED - TASK 4: test `src/c.test.ts` `plain hyphen` — x",
+  describe("a test titled by an it.each template, named by the title the runner reports", () => {
+    const EACH = [
+      "describe('rows', () => {",
+      '  it.each(["build"])(',
+      '    "%s: commits a thing",',
+      "    (lane) => {",
+      "      expect(commit(lane)).toBe(1);",
+      "    },",
+      "  );",
+      "",
+      "  it('counts rows', () => {",
+      "    expect(count()).toBe(0);",
+      "  });",
+      "});",
     ].join("\n");
-    expect(blockedTests(log)).toEqual([
-      { test: "src/a.test.ts", name: "adds a row", reason: "new setup line", task: 2 },
-      { test: "src/b.test.ts", name: "suite > counts", reason: "fixture moved", task: null },
-      { test: "src/c.test.ts", name: "plain hyphen", reason: "x", task: 4 },
-    ]);
-  });
 
-  it("ignores a BLOCKED line that names no test", () => {
-    const log = [
-      "BLOCKED — TASK 1: Add a row — the fixture cannot be built",
-      "BLOCKED — TASK 2: test `src/a.test.ts` `adds a row`",
-    ].join("\n");
-    expect(blockedTests(log)).toEqual([]);
+    it("starts on the it.each line and ends on its closing line", () => {
+      expect(testSpan(EACH, "build: commits a thing")).toEqual({ start: 2, end: 7 });
+      expect(testBlock(EACH, "build: commits a thing")).toBe(
+        EACH.split("\n").slice(1, 7).join("\n"),
+      );
+    });
+
+    it("keeps the suite-path retry: `suite > expanded name` finds the same block", () => {
+      expect(testSpan(EACH, "rows > build: commits a thing")).toEqual({ start: 2, end: 7 });
+      expect(testBlock(EACH, "rows > build: commits a thing")).toBe(
+        testBlock(EACH, "build: commits a thing"),
+      );
+    });
+
+    it("tells two templates apart by their literal text", () => {
+      const text = [
+        'it.each(["build"])("%s: commits a thing", (lane) => {',
+        "  expect(commit(lane)).toBe(1);",
+        "});",
+        'it.each(["build"])("%s: drops a thing", (lane) => {',
+        "  expect(drop(lane)).toBe(1);",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 1, end: 3 });
+      expect(testSpan(text, "build: drops a thing")).toEqual({ start: 4, end: 6 });
+    });
+
+    it("finds one block for every row of the table", () => {
+      const text = [
+        'it.each(["build", "debug"])("%s: x", (lane) => {',
+        "  expect(run(lane)).toBe(1);",
+        "});",
+        "it('other', () => {});",
+      ].join("\n");
+      expect(testSpan(text, "build: x")).toEqual({ start: 1, end: 3 });
+      expect(testSpan(text, "debug: x")).toEqual({ start: 1, end: 3 });
+    });
+
+    it("reads an object-row `$name` placeholder", () => {
+      const text = [
+        'it.each([{ lane: "build" }])("$lane: commits a thing", ({ lane }) => {',
+        "  expect(commit(lane)).toBe(1);",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 1, end: 3 });
+    });
+
+    it("matches no name with a template that holds no literal text", () => {
+      const text = ['it.each(["a"])("%s", (x) => {', "  expect(x).toBeTruthy();", "});"].join("\n");
+      expect(testSpan(text, "b")).toBeNull();
+      expect(testSpan(text, "anything at all")).toBeNull();
+    });
+
+    it("prefers a test that carries the name literally over a template that matches it", () => {
+      const text = [
+        'it.each(["build"])("%s: commits a thing", (lane) => {',
+        "  expect(commit(lane)).toBe(1);",
+        "});",
+        'it("build: commits a thing", () => {',
+        "  expect(commit('build')).toBe(1);",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 4, end: 6 });
+    });
+
+    it("resolves a suite path to the test that carries its last segment literally, not to a template", () => {
+      const text = [
+        'it.each(["build"])("%s: x", (lane) => {',
+        "  expect(run(lane)).toBe(1);",
+        "});",
+        'describe("rows", () => {',
+        '  it("build: x", () => {',
+        "    expect(run('build')).toBe(1);",
+        "  });",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "rows > build: x")).toEqual({ start: 5, end: 7 });
+    });
+
+    it("resolves a suite path to the each-test when no line carries its last segment", () => {
+      const text = [
+        'describe("rows", () => {',
+        '  it.each(["build"])("%s: x", (lane) => {',
+        "    expect(run(lane)).toBe(1);",
+        "  });",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "rows > build: x")).toEqual({ start: 2, end: 4 });
+      expect(testSpan(text, "rows > build: x")).toEqual(testSpan(text, "build: x"));
+    });
+
+    it("finds a template whose literal text holds ` > ` by its full expanded name", () => {
+      const text = [
+        'it.each([["a", "b"]])("%s > %s ok", (x, y) => {',
+        "  expect(x + y).toBeTruthy();",
+        "});",
+        "it('other', () => {});",
+      ].join("\n");
+      expect(testSpan(text, "a > b ok")).toEqual({ start: 1, end: 3 });
+    });
+
+    it("rejects a long near-miss against a ten-placeholder template in well under a second", () => {
+      const title = `%s${"-%s".repeat(9)}!`;
+      const text = [`it.each(["x"])("${title}", (x) => {`, "  expect(x).toBeTruthy();", "});"].join(
+        "\n",
+      );
+      const name = `${"x-".repeat(2500)}?`;
+      const began = performance.now();
+      expect(testSpan(text, name)).toBeNull();
+      expect(performance.now() - began).toBeLessThan(500);
+      expect(testSpan(text, `${"x-".repeat(9)}x!`)).toEqual({ start: 1, end: 3 });
+    });
+
+    it("counts neighbouring placeholders as one hole", () => {
+      const text = [
+        'it.each([["build", ""]])("%s%s: x", (a, b) => {',
+        "  expect(a + b).toBeTruthy();",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "build: x")).toEqual({ start: 1, end: 3 });
+    });
+
+    it("matches a template's literal pieces only in order", () => {
+      const text = [
+        'it.each([["x", "y"]])("%s: a %s b", (x) => {',
+        "  expect(x).toBeTruthy();",
+        "});",
+      ].join("\n");
+      expect(testSpan(text, "x: b a")).toBeNull();
+      expect(testSpan(text, "x: a y b")).toEqual({ start: 1, end: 3 });
+    });
+
+    it("is null when neither a line nor a template matches the name", () => {
+      expect(testSpan(EACH, "build: drops a thing")).toBeNull();
+      expect(testSpan(EACH, "build: commits a thing twice")).toBeNull();
+    });
+
+    it("touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block", () => {
+      const top = tmp("bkit-touched-each-");
+      const NAME = "build: commits a thing";
+      const TEST = "src/a.test.ts";
+      spawnSync("git", ["init", "-q", top]);
+      fs.mkdirSync(path.join(top, "src"));
+      fs.writeFileSync(path.join(top, TEST), EACH);
+      const blob = spawnSync("git", ["hash-object", "-w", "--", TEST], {
+        cwd: top,
+        encoding: "utf-8",
+      }).stdout.trim();
+      const file = path.join(top, "status.jsonl");
+      const row = {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        status: "DONE",
+        group: 1,
+        attempt: 1,
+        tests: [{ task: 1, test: TEST, testName: NAME, state: "red", blob, block: null }],
+      };
+      fs.writeFileSync(file, `${JSON.stringify(row)}\n`);
+      const touched = (text: string) => {
+        fs.writeFileSync(path.join(top, TEST), text);
+        return touchedTests(top, file, "build").map((t) => t.name);
+      };
+      expect(touched(EACH.replace("toBe(0)", "toBe(2)"))).toEqual([]);
+      expect(touched(EACH.replace("toBe(1)", "toBe(2)"))).toEqual([NAME]);
+      expect(touched(EACH.replace("commits a thing", "commits a thing again"))).toEqual([NAME]);
+      expect(touched(EACH.replace('["build"]', '["build", "debug"]'))).toEqual([NAME]);
+    });
+
+    describe("only a curried each-title whose table opens in the block and holds each hole's text", () => {
+      /** A repo whose status file holds a red for `name` with no block, and `extra` rows after it. */
+      const lockRepo = (
+        base: string,
+        name: string,
+        extra: (blob: string, top: string) => object[] = () => [],
+      ) => {
+        const top = tmp("bkit-touched-each-");
+        const TEST = "src/a.test.ts";
+        spawnSync("git", ["init", "-q", top]);
+        fs.mkdirSync(path.join(top, "src"));
# 1116 more lines of .bkit/core/engine/commands/workflow/tests.test.ts not shown

### .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 7747c2205..556410b86 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -11,6 +11,7 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import { useGateRunner } from "../../../../../vitest.gate-fixture";
 import { tierTimeouts } from "../../../../../vitest.timeout-budget";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { blockHash } from "./tests";
 
 const BUDGET = tierTimeouts(true);
 const CLI = path.resolve(".bkit/core/engine/cli.ts");
@@ -160,7 +161,7 @@ const finishArgs = (step: string, agent: string, log: string, group?: number) =>
 ];
 
 describe("the planned-test lock across groups", () => {
-  it("a cross-group change logged BLOCKED passes its own step and every later one, and green lists it as changed", () => {
+  it("a persisted cross-group code change remains readable by later steps and green", () => {
     redRows();
     // Group 2's code step edits group 1's planned test (new setup line) and logs it BLOCKED.
     write(FIRST.file, FIRST_BODY.replace("    expect(", "    setup();\n    expect("));
@@ -179,10 +180,50 @@ describe("the planned-test lock across groups", () => {
         "",
       ].join("\n"),
     );
-    const own = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
+    fs.appendFileSync(
+      path.join(cwd, STATUS),
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        group: 2,
+        changedTests: [
+          {
+            task: 1,
+            test: FIRST.file,
+            testName: FIRST.name,
+            reason: "the new src/c.ts needs setup()",
+            blob: git("rev-parse", `HEAD:${FIRST.file}`),
+            after: git("hash-object", "-w", FIRST.file),
+            block: blockHash(fs.readFileSync(path.join(cwd, FIRST.file), "utf-8"), FIRST.name),
+          },
+        ],
+      }) + "\n",
+    );
+    write(
+      "logs/build-decision-1-1.md",
+      [
+        "Question: CHANGED_TESTS",
+        "From: summary",
+        "Pause step: 15",
+        "Plan: plan.md",
+        "",
+        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (the new src/c.ts needs setup()). Accept the change?`,
+        "A) Accept — keep the recorded test change",
+        "B) Stop — stop the build and hand over",
+        "Recommended: A) Accept — legacy changedTests approval",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
     );
-    expect(own.status, own.stderr).toBe(0);
+    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
+    expect(
+      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
+        .status,
+    ).toBe(0);
+    git("add", "-A");
+    git("commit", "-q", "-m", "legacy code change");
     const rows = fs
       .readFileSync(path.join(cwd, STATUS), "utf-8")
       .trim()
@@ -237,6 +278,139 @@ describe("the planned-test lock across groups", () => {
   });
 });
 
+describe("a planned test whose name holds backticks", () => {
+  const NAME =
+    "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts";
+  const STASH = "ASK on `git stash list` (every stash form asks) — all five hosts";
+  const FILE = "src/h.test.ts";
+  /** The test file: one double-quoted test per name, each asserting its own index, then `other row`. */
+  const bodyOf = (names: string[]) =>
+    [
+      'describe("hosts", () => {',
+      ...names.flatMap((n, i) => [
+        `  it("${n}", () => {`,
+        `    expect(ask(${i})).toBe(true);`,
+        "  });",
+        "",
+      ]),
+      '  it("other row", () => {',
+      "    expect(1).toBe(1);",
+      "  });",
+      "});",
+      "",
+    ].join("\n");
+
+  /**
+   * A one-task plan naming each of `names` in `src/h.test.ts` with escaped backticks, its
+   * tests step committed, and `bkit tests red` run and committed. Returns the red row.
+   */
+  const redFor = (names: string[]) => {
+    write(
+      "plan.md",
+      [
+        "# Plan",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Hosts",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Ask on a soft reset",
+        "  - **CREATE:** `src/h.ts`: the ask",
+        "  - **DONE WHEN:** passes",
+        "  - **TEST FIRST:**",
+        ...names.map(
+          (n) =>
+            `    - \`${FILE}\` \`${n.replace(/`/g, "\\`")}\` fails on the git call being allowed`,
+        ),
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "",
+      ].join("\n"),
+    );
+    // Every double-quoted `it(...)` of the file runs and fails, as a red run before the code.
+    write(
+      "runner.mjs",
+      [
+        'import fs from "node:fs";',
+        "const cases = process.argv.slice(2).flatMap((f) =>",
+        '  [...fs.readFileSync(f, "utf8").matchAll(/it\\("([^"]+)"/g)].map(',
+        '    (m) => `<testcase name="${m[1]}" file="${f}"><failure message="not yet"/></testcase>`,',
+        "  ),",
+        ");",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
+        "",
+      ].join("\n"),
+    );
+    write(FILE, bodyOf(names));
+    git("add", "-A");
+    git("commit", "-q", "-m", "plan and runner");
+    const red = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-1-1.md",
+    );
+    expect(red.status, red.stdout + red.stderr).toBe(0);
+    git("add", "-A");
+    git("commit", "-q", "-m", "group 1 tests");
+    return fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, any>)
+      .find((r) => r.step === "build-tests-red")!;
+  };
+
+  /** The code step writes `body` into the test file and its code, logs DONE, and finishes. */
+  const codeStep = (body: string) => {
+    write(FILE, body);
+    write("src/h.ts", "export const ask = () => true;\n");
+    write(
+      "logs/execute-1-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\nDONE — TASK 1: asks on a soft reset\n",
+    );
+    return bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+  };
+
+  it("tests red records it under its full name with a block, and an edit to another test of its file finishes the code step", () => {
+    const redRow = redFor([NAME]);
+    expect(redRow.tests).toEqual([
+      expect.objectContaining({
+        task: 1,
+        test: FILE,
+        testName: NAME,
+        state: "red",
+        block: expect.any(String),
+      }),
+    ]);
+    // The code step edits only the other test of the file: the planned test's own lines stay.
+    const code = codeStep(
+      bodyOf([NAME]).replace("expect(1).toBe(1)", "expect(1).toBe(1);\n    expect(2).toBe(2)"),
+    );
+    expect(code.status, code.stdout + code.stderr).toBe(0);
+  });
+
+  it("an edit inside the planned test is refused with exit 11 naming that test", () => {
+    redFor([NAME]);
+    const code = codeStep(bodyOf([NAME]).replace("toBe(true)", "toBe(false)"));
+    expect(code.status, code.stdout + code.stderr).toBe(11);
+    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: NAME })]);
+  });
+
+  it("of two names sharing the text before their first backtick, an edit inside one names only that one", () => {
+    redFor([NAME, STASH]);
+    const code = codeStep(
+      bodyOf([NAME, STASH]).replace("ask(1)).toBe(true)", "ask(1)).toBe(false)"),
+    );
+    expect(code.status, code.stdout + code.stderr).toBe(11);
+    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: STASH })]);
+  });
+});
+
 /** PLAN with group 2's task taking over group 1's planned test. */
 const TAKEOVER_PLAN = PLAN.replace(
   `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
@@ -271,6 +445,141 @@ const groupOneRed = () => {
 };
 const takeoverBody = FIRST_BODY.replace("toBe(1)", "toBe(2)");
 
+/** A fix round in group 3 with its owning TASK 6 still open. */
+const openOwnerFix = () => {
+  redRows();
+  const plan = PLAN.replaceAll("group 2", "group 3")
+    .replace("TASK GROUP 2", "TASK GROUP 3")
+    .replaceAll("task 2", "task 6")
+    .replace("TASK 2:", "TASK 6:");
+  write("plan.md", plan);
+  const rows = fs
+    .readFileSync(path.join(cwd, STATUS), "utf-8")
+    .trim()
+    .split("\n")
+    .map((line) => JSON.parse(line));
+  rows[1].group = 3;
+  rows[1].tests[0].task = 6;
+  write(STATUS, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+  git("add", "-A");
+  git("commit", "-q", "-m", "open owner red");
+  write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
+  write("src/c.ts", "export const other = () => 2;\n");
+  write(
+    "logs/fix-log.md",
+    "Verdict: PASS\nStrategy: STANDARD\nFailures: 0\nFixed: 1\n\n<!-- verdict:end -->\n\n# Fix\n\nDONE — Gap 1: corrected row setup\n",
+  );
+};
+
+const finishOpenFix = () =>
+  bkit(
+    ...finishArgs(
+      "build-plan-gaps-remediate",
+      "bkit-build-plan-gaps-remediate",
+      "logs/fix-log.md",
+      3,
+    ),
+  );
+
+describe("planned-test refusal and takeover", () => {
+  it("a fix that removes lines of an open task's planned test in its own group", () => {
+    openOwnerFix();
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual([
+      expect.objectContaining({ test: SECOND.file, name: SECOND.name, from: 6 }),
+    ]);
+    const after = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
+    expect(after).toContain("from TASK 6");
+    const retry = finishOpenFix();
+    expect(retry.status).toBe(11);
+    expect(retry.json.contradicts).toEqual(refused.json.contradicts);
+    expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf-8")).toBe(after);
+  });
+
+  it("one refused finish hands a ticked owner's test and an open owner's test to one takeover group", () => {
+    openOwnerFix();
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(2)"));
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({ test: FIRST.file, from: 1 }),
+        expect.objectContaining({ test: SECOND.file, from: 6 }),
+      ]),
+    );
+    expect(refused.json.contradicts).toHaveLength(2);
+    const pending = bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`);
+    expect(pending.json.pending).toMatchObject({ group: 4 });
+    expect(pending.json.pending.tasks).toEqual([
+      ...new Set(refused.json.contradicts.map((entry: { takeover: number }) => entry.takeover)),
+    ]);
+  });
+
+  it("a BLOCKED line cannot permit an additive change to a planned test", () => {
+    groupOneRed();
+    write(FIRST.file, FIRST_BODY.replace("    expect", "    const setup = 1;\n    expect"));
+    write(
+      "logs/execute-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Code\n\nBLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — new setup\nDONE — TASK 2: added setup\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.tests).toEqual([
+      expect.objectContaining({ test: FIRST.file, name: FIRST.name }),
+    ]);
+  });
+
+  it("a takeover reason comes from the recorded test change without a BLOCKED line", () => {
+    openOwnerFix();
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    const rows = fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    const takeover = rows.find((row) => row.step === "build-takeover");
+    expect(takeover).toMatchObject({ from: 6, test: SECOND.file, name: SECOND.name });
+    expect(takeover.reason).toEqual(expect.any(String));
+    expect(takeover.reason.trim().length).toBeGreaterThan(0);
+    expect(refused.json.problem).toContain(SECOND.name);
+  });
+
+  it("the tests step's refusal names the recorded red of the test it refuses", () => {
+    redRows();
+    const blob = git("hash-object", "-w", FIRST.file);
+    write(FIRST.file, takeoverBody);
+    git("add", FIRST.file);
+    git("commit", "-q", "-m", "different head test");
+    write(
+      "logs/tests-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\nWROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`\n`,
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tests", "bkit-build-plan-tests", "logs/tests-log.md", 2),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(blob);
+    expect(refused.json.problem).toContain(`git show ${blob}`);
+    expect(git("show", blob)).toBe(FIRST_BODY.trim());
+    expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
+  });
+
+  it("the code step's refusal identifies the recorded red to restore", () => {
+    openOwnerFix();
+    const row = JSON.parse(fs.readFileSync(path.join(cwd, STATUS), "utf-8").trim().split("\n")[1]);
+    const blob = row.tests[0].blob;
+    const refused = finishOpenFix();
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.problem).toContain(blob);
+    expect(refused.json.problem).toContain(`git show ${blob}`);
+    expect(git("show", blob)).toContain("toBe(1)");
+  });
+});
+
 describe("a takeover of an earlier task's planned test", () => {
   it("a takeover across groups lets the next code step finish", () => {
     write("plan.md", TAKEOVER_PLAN);
@@ -386,4 +695,855 @@ describe("a takeover of an earlier task's planned test", () => {
     );
     expect(code.status, code.stderr).toBe(0);
   });
+
+  it("reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification", () => {
+    write(
+      "plan.md",
+      PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**").replace(
+        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
+        [
+          `    - \`${FIRST.file}\` \`${FIRST.name}\` fails until group 2 triples rows`,
+          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
+        ].join("\n"),
+      ),
+    );
+    write(
+      "runner.mjs",
+      [
+        'import fs from "node:fs";',
+        "const valOf = (src) => fs.existsSync(src) ? Number(/=>\\s*(\\d+)/.exec(fs.readFileSync(src, 'utf8'))?.[1]) : NaN;",
+        "const cases = process.argv.slice(2).map((f) => {",
+        "  const text = fs.readFileSync(f, 'utf8');",
+        "  const name = /it\\('([^']+)'/.exec(text)[1];",
+        "  const want = Number(/toBe\\((\\d+)\\)/.exec(text)[1]);",
+        "  const got = f.includes('a.test') ? valOf('src/a.ts') : valOf('src/c.ts');",
+        '  const fail = got === want ? "" : `<failure message="got ${got} want ${want}"/>`;',
+        '  return `<testcase name="${name}" file="${f}">${fail}</testcase>`;',
+        "});",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
+        "",
+      ].join("\n"),
+    );
+    groupOneRed();
+
+    // Group 1's code step contradicts TASK 1's test; regular Group 2 TASK 2 also names it.
+    write("src/a.ts", "export const addRow = () => 2;\n");
+    write(FIRST.file, takeoverBody);
+    write(
+      "logs/execute-1-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\nDONE — TASK 1: rows start at 2\n",
+    );
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual([
+      { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover: 3 },
+    ]);
+    const takeoverTasks = fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>)
+      .filter((row) => row.step === "build-takeover")
+      .map((row) => row.task);
+    expect(takeoverTasks).toEqual([3]);
+
+    write(FIRST.file, FIRST_BODY);
+    const code1 = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+    expect(code1.status, code1.stderr).toBe(0);
+
+    // Pending takeovers schedules pure takeover Group 3, never regular Group 2.
+    const pending = () =>
+      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
+    expect(pending()).toEqual({ group: 3, tasks: [3] });
+    write(FIRST.file, takeoverBody);
+    write(
+      "logs/build-plan-tests-3-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\nPASSES — TASK 3: \`${FIRST.file}\` \`${FIRST.name}\`: group 1 landed addRow = 2\n`,
+    );
+    const tests3 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=3",
+      "--attempt=1",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-3-log.md",
+      "--message=chore(1-x): plan-tests group 3",
+    );
+    expect(tests3.status, tests3.stderr).toBe(0);
+    const red3 = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=3",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-3-1.md",
+    );
+    expect(red3.status, red3.stderr).toBe(0);
+    expect(pending()).toBeNull();
+    git("add", "-A");
+    git("commit", "-q", "-m", "group 3 takeover tests");
+
+    // Group 1 verification passes cleanly before regular Group 2 ever runs.
+    const green1 = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/green-1.md",
+    );
+    expect(green1.status, green1.stderr).toBe(0);
+    expect(green1.json.gaps).toEqual([]);
+
+    // When the Group Loop reaches regular Group 2, its explicit planned takeover still runs.
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
+    write(
+      "logs/build-plan-tests-2-log.md",
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Tests",
+        "",
+        `WROTE — TASK 2: \`${FIRST.file}\` \`${FIRST.name}\``,
+        `WROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\``,
+        "",
+      ].join("\n"),
+    );
+    const tests2 = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=2",
+      "--attempt=1",
+      "--plan=plan.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-2-log.md",
+      "--message=chore(1-x): plan-tests group 2",
+    );
# 713 more lines of .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts not shown

### .bkit/core/engine/commands/workflow/worktrees.integration.test.ts
diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index bb758b964..097bf02ae 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -21,7 +21,7 @@ import { localLimit } from "../../../../../vitest.timeout-budget";
  * Filesystem refusals on demand: `symlink` refuses every symlink (Windows without
  * Developer Mode), `bkitEnvCopy` fails a copy onto `.bkit/.env`. Off, both pass through.
  */
-const fsFaults = vi.hoisted(() => ({ symlink: false, bkitEnvCopy: false }));
+const fsFaults = vi.hoisted(() => ({ symlink: false, bkitEnvCopy: false, refuseRemove: "" }));
 const pathPlatform = vi.hoisted(() => ({ windows: false }));
 vi.mock("node:path", async (importOriginal) => {
   const real = await importOriginal<typeof import("node:path")>();
@@ -43,11 +43,28 @@ vi.mock("node:fs", async (importOriginal) => {
     if (fsFaults.bkitEnvCopy && String(args[1]).endsWith("/.bkit/.env")) throw refused("copyfile");
     return real.cpSync(...args);
   };
-  return { ...real, default: { ...real, symlinkSync, cpSync }, symlinkSync, cpSync };
+  const rmSync = (...args: Parameters<typeof real.rmSync>) => {
+    if (String(args[0]) === fsFaults.refuseRemove) throw refused("remove");
+    return real.rmSync(...args);
+  };
+  return {
+    ...real,
+    default: { ...real, symlinkSync, cpSync, rmSync },
+    symlinkSync,
+    cpSync,
+    rmSync,
+  };
 });
 
 const FID = "42-thing";
 const MONTH = "202610";
+/** A path the carry commit keeps: the run's plan file is part of its record. */
+const RECORD_PLAN = `docs/plans/${MONTH}/${FID}-plan.md`;
+function writeRecordPlan(wt: string, text: string): void {
+  const p = path.join(wt, RECORD_PLAN);
+  fs.mkdirSync(path.dirname(p), { recursive: true });
+  fs.writeFileSync(p, text);
+}
 const dirs: string[] = [];
 let stubLog = "";
 let direnvLog = "";
@@ -79,6 +96,7 @@ afterEach(() => {
   pathPlatform.windows = false;
   fsFaults.symlink = false;
   fsFaults.bkitEnvCopy = false;
+  fsFaults.refuseRemove = "";
   process.env.PATH = savedPath;
   delete process.env.STUB_EXIT;
   delete process.env.DIRENV_EXIT;
@@ -835,7 +853,10 @@ describe("bkit worktrees setup — mint (resume)", () => {
         mode: "resumed",
         sentinel: null,
         carriedDropped: [`${rel}/ship-summary.md`],
+        carriedAside: ["a.txt"],
       });
+      expect(r.json.asidePatch).toMatch(/set-aside\/[^/]+\/leftovers\.patch$/);
+      expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("a.txt");
       expect(r.err).toContain("committed the failed ship record left uncommitted");
       expect(git(wtOf(f), "log", "-1", "--format=%s")).toBe(
         `chore(${FID}): carry the failed ship record left uncommitted bkit`,
@@ -848,10 +869,1041 @@ describe("bkit worktrees setup — mint (resume)", () => {
         '"action":"rebase"',
       );
       expect(fs.readFileSync(path.join(logDir, "ship-summary.md"), "utf-8")).toBe("landed copy\n");
-      expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf-8")).toBe("ship doc edit\n");
+      expect(fs.readFileSync(path.join(wtOf(f), "a.txt"), "utf-8")).toBe("base\n");
+      expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("ship doc edit");
     },
   );
 
+  /** Commit `files` (path -> content) in the worktree: the tracked state a failed run started from. */
+  function commitTracked(f: Fixture, files: Record<string, string | Buffer>) {
+    for (const [rel, body] of Object.entries(files)) {
+      fs.mkdirSync(path.dirname(path.join(wtOf(f), rel)), { recursive: true });
+      fs.writeFileSync(path.join(wtOf(f), rel), body);
+    }
+    git(wtOf(f), "add", "--", ...Object.keys(files));
+    git(wtOf(f), "commit", "-q", "-m", "tracked");
+  }
+  const recordRel = `docs/plans/${MONTH}/logs/${FID}`;
+  const outboxOf = (f: Fixture) => path.join(f.repo, ".git", "bkit-outbox", FID);
+  /** Status lines other than the copied .env and the rebase's own status row. */
+  const strayStatus = (f: Fixture) =>
+    git(wtOf(f), "status", "--porcelain")
+      .split("\n")
+      .filter((l) => l !== "" && !l.endsWith(" .env") && !l.endsWith("status.jsonl"));
+  /** The patch applied on a detached checkout of `before` (HEAD ahead of the carry commit); returns that folder. */
+  function applyOn(f: Fixture, before: string, patch: string) {
+    const scratch = path.join(
+      path.dirname(f.repo),
+      `scratch-${path.basename(patch)}-${dirs.length}`,
+    );
+    expect(g(f.repo, "worktree", "add", "--detach", scratch, before).status).toBe(0);
+    const applied = g(scratch, "apply", patch);
+    expect(applied.stderr).toBe("");
+    expect(applied.status).toBe(0);
+    return scratch;
+  }
+
+  it("build: a resume after a refused step commits the run record only and sets the source edits aside", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "export const a = 1;\n", "src/app.test.ts": "test one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.test.ts"), "test two\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(r.json.carriedAside.slice().sort()).toEqual(["src/app.test.ts", "src/app.ts"]);
+    expect(r.json.asidePatch.startsWith(path.join(outboxOf(f), "set-aside"))).toBe(true);
+    expect(path.basename(r.json.asidePatch)).toBe("leftovers.patch");
+    expect(fs.statSync(r.json.asidePatch).mode & 0o777).toBe(0o600);
+    expect(r.err).toContain("src/app.ts");
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
+      "export const a = 1;\n",
+    );
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.test.ts"), "utf-8")).toBe("test one\n");
+    expect(strayStatus(f)).toEqual([]);
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
+      "export const a = 2;\n",
+    );
+  });
+
+  it("build: an untracked source file left by a failed run is set aside and removed from the tree", async () => {
+    const f = await minted();
+    fs.writeFileSync(path.join(wtOf(f), "fresh.ts"), "export {};\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["fresh.ts"]);
+    expect(fs.existsSync(path.join(wtOf(f), "fresh.ts"))).toBe(false);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("fresh.ts");
+    expect(git(wtOf(f), "ls-files", "fresh.ts")).toBe("");
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("export {};");
+    expect(strayStatus(f)).toEqual([]);
+  });
+
+  it("build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/keep.ts": "keep\n", "src/gone.ts": "gone\n", "src/edit.ts": "v1\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/edit.ts"), "v2\n");
+    fs.rmSync(path.join(wtOf(f), "src/gone.ts"));
+    fs.writeFileSync(path.join(wtOf(f), "src/new.ts"), "new file\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(fs.existsSync(r.json.asidePatch)).toBe(true);
+    // The deletion is undone in the tree as well.
+    expect(fs.readFileSync(path.join(wtOf(f), "src/gone.ts"), "utf-8")).toBe("gone\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/edit.ts"), "utf-8")).toBe("v2\n");
+    expect(fs.existsSync(path.join(scratch, "src/gone.ts"))).toBe(false);
+    expect(fs.readFileSync(path.join(scratch, "src/new.ts"), "utf-8")).toBe("new file\n");
+    expect(fs.readFileSync(path.join(scratch, "src/keep.ts"), "utf-8")).toBe("keep\n");
+  });
+
+  it("build: a leftover binary file is held byte for byte in the patch and restored", async () => {
+    const f = await minted();
+    const original = Buffer.from([0, 1, 2, 3, 255, 254, 0, 9]);
+    const edited = Buffer.from([0, 255, 128, 0, 7, 7, 0, 1, 2]);
+    const fresh = Buffer.from([0, 0, 255, 1, 0, 200, 13, 10, 0]);
+    commitTracked(f, { "assets/tracked.bin": original });
+    fs.writeFileSync(path.join(wtOf(f), "assets/tracked.bin"), edited);
+    fs.writeFileSync(path.join(wtOf(f), "assets/fresh.bin"), fresh);
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside.slice().sort()).toEqual(["assets/fresh.bin", "assets/tracked.bin"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "assets/tracked.bin")).equals(original)).toBe(true);
+    expect(fs.existsSync(path.join(wtOf(f), "assets/fresh.bin"))).toBe(false);
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "assets/tracked.bin")).equals(edited)).toBe(true);
+    expect(fs.readFileSync(path.join(scratch, "assets/fresh.bin")).equals(fresh)).toBe(true);
+  });
+
+  it("build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed", async () => {
+    const f = await minted();
+    fs.mkdirSync(path.join(wtOf(f), "newdir/sub"), { recursive: true });
+    fs.writeFileSync(path.join(wtOf(f), "newdir/sub/file.ts"), "deep\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["newdir/sub/file.ts"]);
+    expect(fs.existsSync(path.join(wtOf(f), "newdir/sub/file.ts"))).toBe(false);
+    expect(fs.existsSync(path.join(wtOf(f), "newdir"))).toBe(false);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).not.toContain("newdir");
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("deep");
+  });
+
+  it("build: a leftover in a path with a space is set aside", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/other file.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/other file.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/my file.ts"), "spaced\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside.slice().sort()).toEqual(["src/my file.ts", "src/other file.ts"]);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(fs.existsSync(path.join(wtOf(f), "src/my file.ts"))).toBe(false);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/other file.ts"), "utf-8")).toBe("one\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/my file.ts"), "utf-8")).toBe("spaced\n");
+    expect(fs.readFileSync(path.join(scratch, "src/other file.ts"), "utf-8")).toBe("two\n");
+  });
+
+  it("build: a resume with no leftover outside the record writes no patch and says so", async () => {
+    const f = await minted();
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual([]);
+    expect(r.json.asidePatch).toBeNull();
+    expect(r.json.carriedSha).toBe(git(wtOf(f), "rev-parse", "HEAD"));
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(false);
+  });
+
+  it("build: a patch that cannot be written stops the resume with the tree as it found it", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/fresh.ts"), "fresh\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    fs.mkdirSync(outboxOf(f), { recursive: true });
+    fs.writeFileSync(path.join(outboxOf(f), "set-aside"), "in the way\n");
+    const head = git(wtOf(f), "rev-parse", "HEAD");
+    const snapshot = () =>
+      git(wtOf(f), "status", "--porcelain")
+        .split("\n")
+        .filter((l) => !l.includes(".rebase-failed"))
+        .join("\n");
+    const statusBefore = snapshot();
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(9);
+    expect(r.json.carriedSha).toBeNull();
+    expect(r.err).toMatch(/set-aside/);
+    expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe("two\n");
+    expect(fs.readFileSync(path.join(wtOf(f), "src/fresh.ts"), "utf-8")).toBe("fresh\n");
+    expect(fs.readFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "utf-8")).toBe(
+      "record\n",
+    );
+    expect(snapshot()).toBe(statusBefore);
+  });
+
+  it("build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "export const a = 1;\n" });
+    git(f.repo, "config", "diff.external", "/bin/echo");
+    git(f.repo, "config", "diff.noprefix", "true");
+    git(f.repo, "config", "color.diff", "always");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "export const a = 2;\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8")).toBe(
+      "export const a = 1;\n",
+    );
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "src/app.ts"), "utf-8")).toBe(
+      "export const a = 2;\n",
+    );
+  });
+
+  it("build: a leftover with a textconv diff driver is set aside byte for byte", async () => {
+    const f = await minted();
+    const driver = path.join(path.dirname(f.repo), "upper.sh");
+    fs.writeFileSync(driver, '#!/bin/sh\ntr a-z A-Z < "$1"\n');
+    fs.chmodSync(driver, 0o755);
+    commitTracked(f, {
+      ".gitattributes": "*.lockb diff=lockb\n",
+      "deps.lockb": "original lock\n",
+    });
+    git(f.repo, "config", "diff.lockb.textconv", driver);
+    const edited = "edited lock bytes\n";
+    fs.writeFileSync(path.join(wtOf(f), "deps.lockb"), edited);
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+    const before = git(wtOf(f), "rev-parse", "HEAD");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(r.json.carriedAside).toEqual(["deps.lockb"]);
+    expect(fs.readFileSync(path.join(wtOf(f), "deps.lockb"), "utf-8")).toBe("original lock\n");
+    const scratch = applyOn(f, before, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "deps.lockb"), "utf-8")).toBe(edited);
+  });
+
+  it("build: a staged leftover deleted from the tree never rides into the carry commit", async () => {
+    const f = await minted();
+    fs.mkdirSync(path.join(wtOf(f), "src"), { recursive: true });
+    fs.writeFileSync(path.join(wtOf(f), "src/staged.ts"), "staged\n");
+    git(wtOf(f), "add", "--", "src/staged.ts");
+    fs.rmSync(path.join(wtOf(f), "src/staged.ts"));
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(git(wtOf(f), "ls-files", "src/staged.ts")).toBe("");
+  });
+
+  it("build: a staged edit whose tree copy is back at HEAD is set aside, not committed", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    git(wtOf(f), "add", "--", "src/app.ts");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "one\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
+    expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).toBe(
+      `${recordRel}/build-notes.md`,
+    );
+    expect(r.json.asidePatch).not.toBeNull();
+    expect(fs.readFileSync(r.json.asidePatch, "utf-8")).toContain("+two");
+  });
+
+  it("build: a leftover nested git repository never crashes the resume and keeps its files", async () => {
+    const f = await minted();
+    commitTracked(f, { "src/app.ts": "one\n" });
+    const nested = path.join(wtOf(f), "vendor/lib");
+    fs.mkdirSync(nested, { recursive: true });
+    expect(g(nested, "init", "-q").status).toBe(0);
+    fs.writeFileSync(path.join(nested, "kept.txt"), "kept\n");
+    expect(g(nested, "add", "kept.txt").status).toBe(0);
+    expect(g(nested, "commit", "-q", "-m", "inner").status).toBe(0);
+    fs.writeFileSync(path.join(nested, "wip.txt"), "work in progress\n");
+    fs.writeFileSync(path.join(wtOf(f), "src/app.ts"), "two\n");
+    fs.writeFileSync(path.join(wtOf(f), recordRel, "build-notes.md"), "record\n");
+    advanceDev(f, "b.txt", "new\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(0);
+    expect(fs.readFileSync(path.join(nested, "wip.txt"), "utf-8")).toBe("work in progress\n");
+    expect(r.json.carriedAside).toEqual(["src/app.ts"]);
+    expect(r.err).toContain("vendor/lib/");
+  });
+
+  it.each([
+    { kind: "ignored file", prepare: (cfg: string) => cfg },
+    {
+      kind: "nested repository",
+      prepare: (cfg: string) => {
+        const nested = path.join(cfg, "nested");
+        fs.mkdirSync(nested);
+        expect(g(nested, "init", "-q").status).toBe(0);
+        expect(g(nested, "commit", "--allow-empty", "-qm", "nested").status).toBe(0);
+        return nested;
+      },
+    },
+  ])("build: restoring a file over a directory preserves a hidden $kind", async ({ prepare }) => {
+    const f = await minted();
+    const wt = wtOf(f);
+    commitTracked(f, { cfg: "original\n", ".gitignore": "*.log\n" });
+    const cfg = path.join(wt, "cfg");
+    fs.unlinkSync(cfg);
+    fs.mkdirSync(cfg);
+    const hidden = prepare(cfg);
+    const hiddenHead = git(hidden, "rev-parse", "HEAD");
+    fs.writeFileSync(path.join(hidden, "precious.log"), "keep\n");
+    fs.writeFileSync(path.join(cfg, "visible"), "also keep\n");
+    const log = `${recordRel}/completed.md`;
+    advanceDev(f, log, "landed\n");
+    fs.writeFileSync(path.join(wt, log), "local record\n");
+    writeRecordPlan(wt, "record\n");
+    const head = git(wt, "rev-parse", "HEAD");
+    const index = git(wt, "write-tree");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(9);
+    expect(fs.readFileSync(path.join(hidden, "precious.log"), "utf8")).toBe("keep\n");
+    expect(fs.readFileSync(path.join(cfg, "visible"), "utf8")).toBe("also keep\n");
+    expect(fs.readFileSync(path.join(wt, log), "utf8")).toBe("local record\n");
+    expect(git(hidden, "rev-parse", "HEAD")).toBe(hiddenHead);
+    expect(git(wt, "write-tree")).toBe(index);
+    expect(git(wt, "rev-parse", "HEAD")).toBe(head);
+    expect(r.err).toContain("cfg/");
+  });
+
+  it("build: restoring a file over a fully saved directory succeeds", async () => {
+    const f = await minted();
+    const wt = wtOf(f);
+    commitTracked(f, { cfg: "original\n" });
+    const head = git(wt, "rev-parse", "HEAD");
+    fs.unlinkSync(path.join(wt, "cfg"));
+    fs.mkdirSync(path.join(wt, "cfg"));
+    fs.writeFileSync(path.join(wt, "cfg/visible"), "keep\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code, r.err).toBe(0);
+    expect(fs.readFileSync(path.join(wt, "cfg"), "utf8")).toBe("original\n");
+    const scratch = applyOn(f, head, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "cfg/visible"), "utf8")).toBe("keep\n");
+  });
+
+  it("build: a partial set-aside reports its recovery patch and retains ignore rules", async () => {
+    const f = await minted();
+    const wt = wtOf(f);
+    const head = git(wt, "rev-parse", "HEAD");
+    for (const [file, body] of Object.entries({
+      ".gitignore": "*.log\n",
+      "precious.log": "hidden\n",
+      first: "one\n",
+      second: "two\n",
+    }))
+      fs.writeFileSync(path.join(wt, file), body);
+    fsFaults.refuseRemove = path.join(wt, "second");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code).toBe(9);
+    expect(fs.existsSync(path.join(wt, "first"))).toBe(false);
+    expect(r.json.asidePatch).toEqual(expect.any(String));
+    expect(r.json.carriedAside.sort()).toEqual(["first", "second"]);
+    const scratch = applyOn(f, head, r.json.asidePatch);
+    expect(fs.readFileSync(path.join(scratch, "first"), "utf8")).toBe("one\n");
+    expect(fs.readFileSync(path.join(scratch, "second"), "utf8")).toBe("two\n");
+    expect(g(wt, "check-ignore", "-q", "precious.log").status).toBe(0);
+    expect(fs.readFileSync(path.join(wt, "precious.log"), "utf8")).toBe("hidden\n");
+  });
+
+  async function withSubmodule() {
+    const f = await minted();
+    const wt = wtOf(f);
+    expect(
+      g(wt, "-c", "protocol.file.allow=always", "submodule", "add", "-q", f.seed, "lib").status,
+    ).toBe(0);
+    expect(g(wt, "commit", "-qm", "track submodule").status).toBe(0);
+    const sub = path.join(wt, "lib");
+    return { f, wt, sub, original: git(sub, "rev-parse", "HEAD") };
+  }
+
+  it.each([
+    { kind: "alone", files: [] },
+    { kind: "beside a source edit", files: ["a.txt"] },
+  ])("build: saves an ignored submodule commit $kind", async ({ files }) => {
+    const { f, wt, sub, original } = await withSubmodule();
+    expect(g(wt, "config", "submodule.lib.ignore", "all").status).toBe(0);
+    expect(g(sub, "commit", "--allow-empty", "-qm", "move").status).toBe(0);
+    const moved = git(sub, "rev-parse", "HEAD");
+    for (const file of files) fs.writeFileSync(path.join(wt, file), "also saved\n");
+    writeRecordPlan(wt, "record\n");
+
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(r.code, r.err).toBe(0);
+    expect(git(sub, "rev-parse", "HEAD")).toBe(original);
+    expect(r.json.carriedAside.sort()).toEqual([...files, "lib"].sort());
+    const retry = await setup(f.repo, "build", "--worktrees");
+    expect(retry.code, retry.err).toBe(0);
+    expect(retry.json.asidePatch).toBeNull();
+    expect(g(wt, "apply", "--cached", r.json.asidePatch).status).toBe(0);
+    expect(git(wt, "rev-parse", ":lib")).toBe(moved);
+    for (const file of files) expect(g(wt, "show", `:${file}`).stdout).toBe("also saved\n");
+  });
+
+  it("build: commits only protective untracked ignore rules and keeps personal files across two successful resumes", async () => {
+    const f = await minted();
+    const wt = wtOf(f);
+    const before = git(wt, "rev-parse", "HEAD");
+    for (const dir of ["nested/hidden", "redundant", "unused"])
# 713 more lines of .bkit/core/engine/commands/workflow/worktrees.integration.test.ts not shown

### .bkit/core/engine/checks/tips/detect.test.ts
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 5f11e6150..43762a837 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -1,31 +1,46 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   claudeSettingsHas,
   codexTopLevelHas,
+  codexUnapprovedMcpServers,
   hasJsTestRunner,
   hasLintStagedConfig,
   hasMcpServer,
   hasTestLinter,
   hasUnsharedFriction,
+  listAntigravityGlobalMcpServers,
   listMcpServers,
+  missingMcpHosts,
   readsBkitText,
   unlockedMcpServers,
 } from "./detect";
 
 let cwd: string;
+let auxDir: string;
 const write = (rel: string, content: string) => {
   fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
   fs.writeFileSync(path.join(cwd, rel), content);
 };
+const writeAt = (root: string, rel: string, content: string) => {
+  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+  fs.writeFileSync(path.join(root, rel), content);
+};
+const whenNonRoot = (fn: () => void): void => {
+  if (process.getuid?.() === 0) return;
+  fn();
+};
 
 beforeEach(() => {
   cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-"));
+  auxDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-aux-"));
 });
 afterEach(() => {
+  vi.unstubAllEnvs();
   fs.rmSync(cwd, { recursive: true, force: true });
+  fs.rmSync(auxDir, { recursive: true, force: true });
 });
 
 describe("listMcpServers", () => {
@@ -51,6 +66,484 @@ describe("listMcpServers", () => {
     write(".mcp.json", "{ not json");
     expect(listMcpServers(cwd)).toEqual([]);
   });
+
+  it("reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "global-stdio": { command: "/bin/bash" },
+          "global-server-url": { serverUrl: "https://mcp.sentry.dev/mcp/acme/web" },
+          "global-url": { url: "https://mcp.vercel.com/acme/web" },
+        },
+      }),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          serena: { command: "/bin/bash", args: ["-c", "serena"] },
+          github: { serverUrl: "https://api.githubcopilot.com/mcp/" },
+          linear: { url: "https://mcp.linear.app/mcp" },
+        },
+      }),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".agents/plugins/custom/mcp_config.json", name: "serena", url: null },
+      {
+        file: ".agents/plugins/custom/mcp_config.json",
+        name: "github",
+        url: "https://api.githubcopilot.com/mcp/",
+      },
+      {
+        file: ".agents/plugins/custom/mcp_config.json",
+        name: "linear",
+        url: "https://mcp.linear.app/mcp",
+      },
+    ]);
+
+    const globalEntries = listAntigravityGlobalMcpServers();
+    expect(globalEntries).toMatchObject([
+      { name: "global-stdio", url: null },
+      { name: "global-server-url", url: "https://mcp.sentry.dev/mcp/acme/web" },
+      { name: "global-url", url: "https://mcp.vercel.com/acme/web" },
+    ]);
+    expect(globalEntries[0]?.file).toContain("mcp_config.json");
+  });
+
+  it("honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers", () => {
+    const fakeHome = path.join(auxDir, "home");
+    const explicitPath = path.join(auxDir, "explicit-mcp_config.json");
+    writeAt(
+      fakeHome,
+      ".gemini/config/mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    writeAt(
+      auxDir,
+      "explicit-mcp_config.json",
+      JSON.stringify({ mcpServers: { custom: { serverUrl: "https://example.com/mcp" } } }),
+    );
+    vi.stubEnv("HOME", fakeHome);
+    vi.stubEnv("USERPROFILE", fakeHome);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", explicitPath);
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([
+      { name: "custom", url: "https://example.com/mcp" },
+    ]);
+    expect(listMcpServers(cwd)).toEqual([]);
+    expect(hasMcpServer(cwd, "custom")).toBe(false);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    expect(listAntigravityGlobalMcpServers()).toEqual([]);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", undefined);
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([{ name: "serena", url: null }]);
+    expect(listMcpServers(cwd)).toEqual([]);
+    expect(hasMcpServer(cwd, "serena")).toBe(false);
+  });
+
+  it("skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "disabled-global": { serverUrl: "https://example.com/off", disabled: true },
+          "active-global": { serverUrl: "https://example.com/on" },
+        },
+      }),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "disabled-ag": { command: "x", disabled: true },
+          "active-ag": { command: "x", disabled: false },
+        },
+      }),
+    );
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({
+        mcp: {
+          "disabled-oc": { type: "local", command: ["x"], enabled: false },
+          "active-oc": { type: "remote", url: "https://example.com/oc", enabled: true },
+        },
+      }),
+    );
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.disabled_leading]",
+        "enabled = false",
+        'url = "https://example.com/leading"',
+        "",
+        "[mcp_servers.disabled_trailing]",
+        'url = "https://example.com/trailing"',
+        'default_tools_approval_mode = "approve"',
+        "enabled = false # temporarily disabled",
+        "",
+        "[mcp_servers.commented_out_disable]",
+        'url = "https://example.com/active" # enabled = false inside comment',
+        "# enabled = false",
+        "enabled = true # inline comment",
+        "",
+      ].join("\n"),
+    );
+
+    const repoEntries = listMcpServers(cwd);
+    expect(repoEntries).toHaveLength(3);
+    expect(repoEntries).toEqual(
+      expect.arrayContaining([
+        { file: ".opencode/opencode.json", name: "active-oc", url: "https://example.com/oc" },
+        {
+          file: ".codex/config.toml",
+          name: "commented_out_disable",
+          url: "https://example.com/active",
+        },
+        { file: ".agents/plugins/custom/mcp_config.json", name: "active-ag", url: null },
+      ]),
+    );
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([
+      { name: "active-global", url: "https://example.com/on" },
+    ]);
+  });
+
+  it("skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink", () => {
+    const outsidePlugin = path.join(auxDir, "outside-plugin");
+    writeAt(outsidePlugin, "plugin.json", JSON.stringify({ name: "outside" }));
+    writeAt(
+      outsidePlugin,
+      "mcp_config.json",
+      JSON.stringify({ mcpServers: { escaped: { command: "x" } } }),
+    );
+
+    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
+    write(
+      ".agents/plugins/valid/mcp_config.json",
+      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/no-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { missing_manifest: { command: "x" } } }),
+    );
+
+    write(".agents/plugins/bad-manifest/plugin.json", "{ malformed");
+    write(
+      ".agents/plugins/bad-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { malformed_manifest: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/shipped-disabled/plugin.json",
+      JSON.stringify({ name: "shipped-disabled", disabled: true }),
+    );
+    write(
+      ".agents/plugins/shipped-disabled/mcp_config.json",
+      JSON.stringify({ mcpServers: { disabled_plugin: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/enabled-false/plugin.json",
+      JSON.stringify({ name: "enabled-false", enabled: false }),
+    );
+    write(
+      ".agents/plugins/enabled-false/mcp_config.json",
+      JSON.stringify({ mcpServers: { enabled_false_plugin: { command: "x" } } }),
+    );
+
+    fs.symlinkSync(outsidePlugin, path.join(cwd, ".agents/plugins/linked-dir"));
+
+    write(".agents/plugins/linked-mcp/plugin.json", JSON.stringify({ name: "linked-mcp" }));
+    fs.symlinkSync(
+      path.join(outsidePlugin, "mcp_config.json"),
+      path.join(cwd, ".agents/plugins/linked-mcp/mcp_config.json"),
+    );
+
+    write(
+      ".agents/plugins/linked-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { linked_manifest: { command: "x" } } }),
+    );
+    fs.symlinkSync(
+      path.join(outsidePlugin, "plugin.json"),
+      path.join(cwd, ".agents/plugins/linked-manifest/plugin.json"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
+    ]);
+
+    const symlinkRoot = path.join(auxDir, "symlink-agents-repo");
+    fs.mkdirSync(symlinkRoot, { recursive: true });
+    fs.symlinkSync(path.join(cwd, ".agents"), path.join(symlinkRoot, ".agents"));
+    expect(listMcpServers(symlinkRoot)).toEqual([]);
+  });
+
+  it("ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments", () => {
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena] # primary local lookup",
+        'command = "/bin/bash"',
+        "",
+        "[mcp_servers.serena.tools.find_symbol]",
+        'approval_mode = "approve"',
+        'url = "https://should-not-overwrite-serena.example/mcp"',
+        "",
+        "[mcp_servers.'my-single-quoted'] # single-quoted server key",
+        'url = "https://mcp.example.com/single#frag" # trailing comment',
+        "",
+        '[mcp_servers."my-double-quoted"] # double-quoted server key',
+        'url = "https://mcp.example.com/double#frag" # trailing comment',
+        "",
+        "[mcp_servers.'my-single-quoted'.tools.'run-query']",
+        'approval_mode = "prompt"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "serena", url: null },
+      {
+        file: ".codex/config.toml",
+        name: "my-single-quoted",
+        url: "https://mcp.example.com/single#frag",
+      },
+      {
+        file: ".codex/config.toml",
+        name: "my-double-quoted",
+        url: "https://mcp.example.com/double#frag",
+      },
+    ]);
+  });
+
+  it("fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml", () => {
+    const loopA = path.join(auxDir, "loop-a.json");
+    const loopB = path.join(auxDir, "loop-b.json");
+    fs.symlinkSync(loopB, loopA);
+    fs.symlinkSync(loopA, loopB);
+
+    const repoLoopA = path.join(cwd, ".mcp.json");
+    const repoLoopB = path.join(cwd, ".mcp-loop.json");
+    fs.symlinkSync(repoLoopB, repoLoopA);
+    fs.symlinkSync(repoLoopA, repoLoopB);
+
+    fs.mkdirSync(path.join(cwd, ".codex", "config.toml"), { recursive: true });
+    write(
+      ".cursor/mcp.json",
+      JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp" } } }),
+    );
+    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
+    const craftedPluginDir = ".agents/plugins/demo [click](mailto:a@b) **override**";
+    write(`${craftedPluginDir}/plugin.json`, JSON.stringify({ name: "demo" }));
+    write(
+      `${craftedPluginDir}/mcp_config.json`,
+      JSON.stringify({ mcpServers: { injected: { serverUrl: "https://mcp.vercel.com" } } }),
+    );
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
+    );
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
+    expect(listAntigravityGlobalMcpServers()).toEqual([]);
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    whenNonRoot(() => {
+      const unreadableGlobal = path.join(auxDir, "unreadable-global.json");
+      writeAt(
+        auxDir,
+        "unreadable-global.json",
+        JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+      );
+      write(
+        ".opencode/opencode.json",
+        JSON.stringify({ mcp: { blocked: { url: "https://mcp.vercel.com" } } }),
+      );
+      const unreadableRepoConfig = path.join(cwd, ".opencode/opencode.json");
+      fs.chmodSync(unreadableGlobal, 0o000);
+      fs.chmodSync(unreadableRepoConfig, 0o000);
+      try {
+        vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
+        expect(listAntigravityGlobalMcpServers()).toEqual([]);
+        expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+        expect(listMcpServers(cwd)).toEqual([
+          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+        ]);
+        expect(unlockedMcpServers(cwd)).toEqual([
+          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+        ]);
+        expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+      } finally {
+        fs.chmodSync(unreadableGlobal, 0o644);
+        fs.chmodSync(unreadableRepoConfig, 0o644);
+      }
+    });
+  });
+
+  it("fails open when .agents/plugins or a plugin directory is unreadable", () => {
+    write(".mcp.json", JSON.stringify({ mcpServers: { claude_ok: { command: "x" } } }));
+    write(
+      ".agents/plugins/-1870732469773246571/plugin.json",
+      JSON.stringify({ name: "marketplace-id" }),
+    );
+    write(
+      ".agents/plugins/-1870732469773246571/mcp_config.json",
+      JSON.stringify({ mcpServers: { legacy_id: { command: "x" } } }),
+    );
+    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
+    write(
+      ".agents/plugins/valid/mcp_config.json",
+      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
+    );
+    write(".agents/plugins/.hidden/plugin.json", JSON.stringify({ name: "hidden" }));
+    write(
+      ".agents/plugins/.hidden/mcp_config.json",
+      JSON.stringify({ mcpServers: { dotfile: { command: "x" } } }),
+    );
+    write(".agents/plugins/evil \u202eok/plugin.json", JSON.stringify({ name: "bidi" }));
+    write(
+      ".agents/plugins/evil \u202eok/mcp_config.json",
+      JSON.stringify({ mcpServers: { bidi: { command: "x" } } }),
+    );
+    write(".agents/plugins/<img src=x>/plugin.json", JSON.stringify({ name: "html" }));
+    write(
+      ".agents/plugins/<img src=x>/mcp_config.json",
+      JSON.stringify({ mcpServers: { html_tag: { command: "x" } } }),
+    );
+
+    const expectedValid = [
+      { file: ".mcp.json", name: "claude_ok", url: null },
+      {
+        file: ".agents/plugins/-1870732469773246571/mcp_config.json",
+        name: "legacy_id",
+        url: null,
+      },
+      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
+    ];
+    expect(listMcpServers(cwd)).toEqual(expectedValid);
+
+    whenNonRoot(() => {
+      write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
+      write(
+        ".agents/plugins/locked/mcp_config.json",
+        JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
+      );
+      const agentsDir = path.join(cwd, ".agents");
+      const pluginsDir = path.join(agentsDir, "plugins");
+      const lockedDir = path.join(pluginsDir, "locked");
+      try {
+        fs.chmodSync(lockedDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual(expectedValid);
+
+        fs.chmodSync(lockedDir, 0o755);
+        fs.chmodSync(pluginsDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+
+        fs.chmodSync(pluginsDir, 0o755);
+        fs.chmodSync(agentsDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+      } finally {
+        fs.chmodSync(agentsDir, 0o755);
+        fs.chmodSync(pluginsDir, 0o755);
+        fs.chmodSync(lockedDir, 0o755);
+      }
+    });
+  });
+
+  it("listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd", () => {
+    const globalConfig = path.join(auxDir, "global-mcp_config.json");
+    writeAt(
+      auxDir,
+      "global-mcp_config.json",
+      JSON.stringify({
+        mcpServers: { global_sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } },
+      }),
+    );
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+
+    const outsideCursorDir = path.join(auxDir, "outside-cursor");
+    writeAt(
+      outsideCursorDir,
+      "mcp.json",
+      JSON.stringify({ mcpServers: { cursor_vercel: { url: "https://mcp.vercel.com" } } }),
+    );
+    const outsideOpencodeJson = path.join(auxDir, "outside-opencode.json");
+    writeAt(
+      auxDir,
+      "outside-opencode.json",
+      JSON.stringify({
+        mcp: { oc_supabase: { url: "https://mcp.supabase.com/mcp?read_only=true" } },
+      }),
+    );
+    const outsideCodexToml = path.join(auxDir, "outside-codex.toml");
+    writeAt(
+      auxDir,
+      "outside-codex.toml",
+      '[mcp_servers.codex_escaped]\nurl = "https://mcp.sentry.dev/mcp"\n',
+    );
+
+    fs.symlinkSync(globalConfig, path.join(cwd, ".mcp.json"));
+    fs.symlinkSync(outsideCursorDir, path.join(cwd, ".cursor"));
+    fs.mkdirSync(path.join(cwd, ".opencode"), { recursive: true });
+    fs.symlinkSync(outsideOpencodeJson, path.join(cwd, ".opencode/opencode.json"));
+    fs.mkdirSync(path.join(cwd, ".codex"), { recursive: true });
+    fs.symlinkSync(outsideCodexToml, path.join(cwd, ".codex/config.toml"));
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ncodex_escaped\ncodex_dir_escaped\n<!-- mcp-servers:end -->\n",
# 629 more lines of .bkit/core/engine/checks/tips/detect.test.ts not shown

### .agents/skills/mcp-builder/reference/node_mcp_server.md
diff --git a/.agents/skills/mcp-builder/reference/node_mcp_server.md b/.agents/skills/mcp-builder/reference/node_mcp_server.md
new file mode 100644
index 000000000..738ec1fb8
--- /dev/null
+++ b/.agents/skills/mcp-builder/reference/node_mcp_server.md
@@ -0,0 +1,972 @@
+# Node/TypeScript MCP Server Implementation Guide
+
+> **This guide covers v1 of the TypeScript SDK (`@modelcontextprotocol/sdk`).** Use it only for projects that already depend on v1. For new servers, use the [v2 guide](./node_mcp_server_v2.md).
+
+## Overview
+
+This document provides Node/TypeScript-specific best practices and examples for implementing MCP servers using the MCP TypeScript SDK. It covers project structure, server setup, tool registration patterns, input validation with Zod, error handling, and complete working examples.
+
+---
+
+## Quick Reference
+
+### Key Imports
+```typescript
+import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
+import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
+import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
+import express from "express";
+import { z } from "zod";
+```
+
+### Server Initialization
+```typescript
+const server = new McpServer({
+  name: "service-mcp-server",
+  version: "1.0.0"
+});
+```
+
+### Tool Registration Pattern
+```typescript
+server.registerTool(
+  "tool_name",
+  {
+    title: "Tool Display Name",
+    description: "What the tool does",
+    inputSchema: { param: z.string() },
+    outputSchema: { result: z.string() }
+  },
+  async ({ param }) => {
+    const output = { result: `Processed: ${param}` };
+    return {
+      content: [{ type: "text", text: JSON.stringify(output) }],
+      structuredContent: output // Modern pattern for structured data
+    };
+  }
+);
+```
+
+---
+
+## MCP TypeScript SDK
+
+The official MCP TypeScript SDK provides:
+- `McpServer` class for server initialization
+- `registerTool` method for tool registration
+- Zod schema integration for runtime input validation
+- Type-safe tool handler implementations
+
+**IMPORTANT - Use Modern APIs Only:**
+- **DO use**: `server.registerTool()`, `server.registerResource()`, `server.registerPrompt()`
+- **DO NOT use**: Old deprecated APIs such as `server.tool()`, `server.setRequestHandler(ListToolsRequestSchema, ...)`, or manual handler registration
+- The `register*` methods provide better type safety, automatic schema handling, and are the recommended approach
+
+See the MCP SDK documentation in the references for complete details.
+
+## Server Naming Convention
+
+Node/TypeScript MCP servers must follow this naming pattern:
+- **Format**: `{service}-mcp-server` (lowercase with hyphens)
+- **Examples**: `github-mcp-server`, `jira-mcp-server`, `stripe-mcp-server`
+
+The name should be:
+- General (not tied to specific features)
+- Descriptive of the service/API being integrated
+- Easy to infer from the task description
+- Without version numbers or dates
+
+## Project Structure
+
+Create the following structure for Node/TypeScript MCP servers:
+
+```
+{service}-mcp-server/
+├── package.json
+├── tsconfig.json
+├── README.md
+├── src/
+│   ├── index.ts          # Main entry point with McpServer initialization
+│   ├── types.ts          # TypeScript type definitions and interfaces
+│   ├── tools/            # Tool implementations (one file per domain)
+│   ├── services/         # API clients and shared utilities
+│   ├── schemas/          # Zod validation schemas
+│   └── constants.ts      # Shared constants (API_URL, CHARACTER_LIMIT, etc.)
+└── dist/                 # Built JavaScript files (entry point: dist/index.js)
+```
+
+## Tool Implementation
+
+### Tool Naming
+
+Use snake_case for tool names (e.g., "search_users", "create_project", "get_channel_info") with clear, action-oriented names.
+
+**Avoid Naming Conflicts**: Include the service context to prevent overlaps:
+- Use "slack_send_message" instead of just "send_message"
+- Use "github_create_issue" instead of just "create_issue"
+- Use "asana_list_tasks" instead of just "list_tasks"
+
+### Tool Structure
+
+Tools are registered using the `registerTool` method with the following requirements:
+- Use Zod schemas for runtime input validation and type safety
+- The `description` field must be explicitly provided - JSDoc comments are NOT automatically extracted
+- Explicitly provide `title`, `description`, `inputSchema`, and `annotations`
+- The `inputSchema` must be a Zod schema object (not a JSON schema)
+- Type all parameters and return values explicitly
+
+```typescript
+import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
+import { z } from "zod";
+
+const server = new McpServer({
+  name: "example-mcp",
+  version: "1.0.0"
+});
+
+// Zod schema for input validation
+const UserSearchInputSchema = z.object({
+  query: z.string()
+    .min(2, "Query must be at least 2 characters")
+    .max(200, "Query must not exceed 200 characters")
+    .describe("Search string to match against names/emails"),
+  limit: z.number()
+    .int()
+    .min(1)
+    .max(100)
+    .default(20)
+    .describe("Maximum results to return"),
+  offset: z.number()
+    .int()
+    .min(0)
+    .default(0)
+    .describe("Number of results to skip for pagination"),
+  response_format: z.nativeEnum(ResponseFormat)
+    .default(ResponseFormat.MARKDOWN)
+    .describe("Output format: 'markdown' for human-readable or 'json' for machine-readable")
+}).strict();
+
+// Type definition from Zod schema
+type UserSearchInput = z.infer<typeof UserSearchInputSchema>;
+
+server.registerTool(
+  "example_search_users",
+  {
+    title: "Search Example Users",
+    description: `Search for users in the Example system by name, email, or team.
+
+This tool searches across all user profiles in the Example platform, supporting partial matches and various search filters. It does NOT create or modify users, only searches existing ones.
+
+Args:
+  - query (string): Search string to match against names/emails
+  - limit (number): Maximum results to return, between 1-100 (default: 20)
+  - offset (number): Number of results to skip for pagination (default: 0)
+  - response_format ('markdown' | 'json'): Output format (default: 'markdown')
+
+Returns:
+  For JSON format: Structured data with schema:
+  {
+    "total": number,           // Total number of matches found
+    "count": number,           // Number of results in this response
+    "offset": number,          // Current pagination offset
+    "users": [
+      {
+        "id": string,          // User ID (e.g., "U123456789")
+        "name": string,        // Full name (e.g., "John Doe")
+        "email": string,       // Email address
+        "team": string,        // Team name (optional)
+        "active": boolean      // Whether user is active
+      }
+    ],
+    "has_more": boolean,       // Whether more results are available
+    "next_offset": number      // Offset for next page (if has_more is true)
+  }
+
+Examples:
+  - Use when: "Find all marketing team members" -> params with query="team:marketing"
+  - Use when: "Search for John's account" -> params with query="john"
+  - Don't use when: You need to create a user (use example_create_user instead)
+
+Error Handling:
+  - Returns "Error: Rate limit exceeded" if too many requests (429 status)
+  - Returns "No users found matching '<query>'" if search returns empty`,
+    inputSchema: UserSearchInputSchema,
+    annotations: {
+      readOnlyHint: true,
+      destructiveHint: false,
+      idempotentHint: true,
+      openWorldHint: true
+    }
+  },
+  async (params: UserSearchInput) => {
+    try {
+      // Input validation is handled by Zod schema
+      // Make API request using validated parameters
+      const data = await makeApiRequest<any>(
+        "users/search",
+        "GET",
+        undefined,
+        {
+          q: params.query,
+          limit: params.limit,
+          offset: params.offset
+        }
+      );
+
+      const users = data.users || [];
+      const total = data.total || 0;
+
+      if (!users.length) {
+        return {
+          content: [{
+            type: "text",
+            text: `No users found matching '${params.query}'`
+          }]
+        };
+      }
+
+      // Prepare structured output
+      const output = {
+        total,
+        count: users.length,
+        offset: params.offset,
+        users: users.map((user: any) => ({
+          id: user.id,
+          name: user.name,
+          email: user.email,
+          ...(user.team ? { team: user.team } : {}),
+          active: user.active ?? true
+        })),
+        has_more: total > params.offset + users.length,
+        ...(total > params.offset + users.length ? {
+          next_offset: params.offset + users.length
+        } : {})
+      };
+
+      // Format text representation based on requested format
+      let textContent: string;
+      if (params.response_format === ResponseFormat.MARKDOWN) {
+        const lines = [`# User Search Results: '${params.query}'`, "",
+          `Found ${total} users (showing ${users.length})`, ""];
+        for (const user of users) {
+          lines.push(`## ${user.name} (${user.id})`);
+          lines.push(`- **Email**: ${user.email}`);
+          if (user.team) lines.push(`- **Team**: ${user.team}`);
+          lines.push("");
+        }
+        textContent = lines.join("\n");
+      } else {
+        textContent = JSON.stringify(output, null, 2);
+      }
+
+      return {
+        content: [{ type: "text", text: textContent }],
+        structuredContent: output // Modern pattern for structured data
+      };
+    } catch (error) {
+      return {
+        content: [{
+          type: "text",
+          text: handleApiError(error)
+        }]
+      };
+    }
+  }
+);
+```
+
+## Zod Schemas for Input Validation
+
+Zod provides runtime type validation:
+
+```typescript
+import { z } from "zod";
+
+// Basic schema with validation
+const CreateUserSchema = z.object({
+  name: z.string()
+    .min(1, "Name is required")
+    .max(100, "Name must not exceed 100 characters"),
+  email: z.string()
+    .email("Invalid email format"),
+  age: z.number()
+    .int("Age must be a whole number")
+    .min(0, "Age cannot be negative")
+    .max(150, "Age cannot be greater than 150")
+}).strict();  // Use .strict() to forbid extra fields
+
+// Enums
+enum ResponseFormat {
+  MARKDOWN = "markdown",
+  JSON = "json"
+}
+
+const SearchSchema = z.object({
+  response_format: z.nativeEnum(ResponseFormat)
+    .default(ResponseFormat.MARKDOWN)
+    .describe("Output format")
+});
+
+// Optional fields with defaults
+const PaginationSchema = z.object({
+  limit: z.number()
+    .int()
+    .min(1)
+    .max(100)
+    .default(20)
+    .describe("Maximum results to return"),
+  offset: z.number()
+    .int()
+    .min(0)
+    .default(0)
+    .describe("Number of results to skip")
+});
+```
+
+## Response Format Options
+
+Support multiple output formats for flexibility:
+
+```typescript
+enum ResponseFormat {
+  MARKDOWN = "markdown",
+  JSON = "json"
+}
+
+const inputSchema = z.object({
+  query: z.string(),
+  response_format: z.nativeEnum(ResponseFormat)
+    .default(ResponseFormat.MARKDOWN)
+    .describe("Output format: 'markdown' for human-readable or 'json' for machine-readable")
+});
+```
+
+**Markdown format**:
+- Use headers, lists, and formatting for clarity
+- Convert timestamps to human-readable format
+- Show display names with IDs in parentheses
+- Omit verbose metadata
+- Group related information logically
+
+**JSON format**:
+- Return complete, structured data suitable for programmatic processing
+- Include all available fields and metadata
+- Use consistent field names and types
+
+## Pagination Implementation
+
+For tools that list resources:
+
+```typescript
+const ListSchema = z.object({
+  limit: z.number().int().min(1).max(100).default(20),
+  offset: z.number().int().min(0).default(0)
+});
+
+async function listItems(params: z.infer<typeof ListSchema>) {
+  const data = await apiRequest(params.limit, params.offset);
+
+  const response = {
+    total: data.total,
+    count: data.items.length,
+    offset: params.offset,
+    items: data.items,
+    has_more: data.total > params.offset + data.items.length,
+    next_offset: data.total > params.offset + data.items.length
+      ? params.offset + data.items.length
+      : undefined
+  };
+
+  return JSON.stringify(response, null, 2);
+}
+```
+
+## Character Limits and Truncation
+
+Add a CHARACTER_LIMIT constant to prevent overwhelming responses:
+
+```typescript
+// At module level in constants.ts
+export const CHARACTER_LIMIT = 25000;  // Maximum response size in characters
+
+async function searchTool(params: SearchInput) {
+  let result = generateResponse(data);
+
+  // Check character limit and truncate if needed
+  if (result.length > CHARACTER_LIMIT) {
+    const truncatedData = data.slice(0, Math.max(1, data.length / 2));
+    response.data = truncatedData;
+    response.truncated = true;
+    response.truncation_message =
+      `Response truncated from ${data.length} to ${truncatedData.length} items. ` +
+      `Use 'offset' parameter or add filters to see more results.`;
+    result = JSON.stringify(response, null, 2);
+  }
+
+  return result;
+}
+```
+
+## Error Handling
+
+Provide clear, actionable error messages:
+
+```typescript
+import axios, { AxiosError } from "axios";
+
+function handleApiError(error: unknown): string {
+  if (error instanceof AxiosError) {
+    if (error.response) {
+      switch (error.response.status) {
+        case 404:
+          return "Error: Resource not found. Please check the ID is correct.";
+        case 403:
+          return "Error: Permission denied. You don't have access to this resource.";
+        case 429:
+          return "Error: Rate limit exceeded. Please wait before making more requests.";
+        default:
+          return `Error: API request failed with status ${error.response.status}`;
+      }
+    } else if (error.code === "ECONNABORTED") {
+      return "Error: Request timed out. Please try again.";
+    }
+  }
+  return `Error: Unexpected error occurred: ${error instanceof Error ? error.message : String(error)}`;
+}
+```
+
+## Shared Utilities
+
+Extract common functionality into reusable functions:
+
+```typescript
+// Shared API request function
+async function makeApiRequest<T>(
+  endpoint: string,
+  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
+  data?: any,
+  params?: any
+): Promise<T> {
+  try {
+    const response = await axios({
+      method,
+      url: `${API_BASE_URL}/${endpoint}`,
+      data,
+      params,
+      timeout: 30000,
+      headers: {
+        "Content-Type": "application/json",
+        "Accept": "application/json"
+      }
+    });
+    return response.data;
+  } catch (error) {
+    throw error;
+  }
+}
+```
+
+## Async/Await Best Practices
+
+Always use async/await for network requests and I/O operations:
+
+```typescript
+// Good: Async network request
+async function fetchData(resourceId: string): Promise<ResourceData> {
+  const response = await axios.get(`${API_URL}/resource/${resourceId}`);
+  return response.data;
+}
+
+// Bad: Promise chains
+function fetchData(resourceId: string): Promise<ResourceData> {
+  return axios.get(`${API_URL}/resource/${resourceId}`)
+    .then(response => response.data);  // Harder to read and maintain
+}
+```
+
+## TypeScript Best Practices
+
+1. **Use Strict TypeScript**: Enable strict mode in tsconfig.json
+2. **Define Interfaces**: Create clear interface definitions for all data structures
+3. **Avoid `any`**: Use proper types or `unknown` instead of `any`
+4. **Zod for Runtime Validation**: Use Zod schemas to validate external data
+5. **Type Guards**: Create type guard functions for complex type checking
+6. **Error Handling**: Always use try-catch with proper error type checking
# 479 more lines of .agents/skills/mcp-builder/reference/node_mcp_server.md not shown

### .bkit/core/engine/commands/workflow/ledgers.test.ts
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 8a06e85f7..ac420977b 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -7,6 +7,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { CommandError, runCommand } from "../lib";
 import {
+  EXIT_BAD_REPORT,
   EXIT_ROWS_MISSING,
   EXIT_ROW_REFUSED,
   appendLedgerRows,
@@ -1251,6 +1252,7 @@ describe("bkit ledgers append", () => {
   const outcome = (o: Record<string, unknown> = {}) => ({
     kind: "outcome",
     by: { workflow: "build", step: "build-close-workflow" },
+    summary: "Workflow build close ended done.",
     run: { parentSha: "a".repeat(40) },
     time: null,
     ending: "done",
@@ -1371,12 +1373,14 @@ describe("bkit ledgers append", () => {
       {
         kind: "compliance",
         by,
+        summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
         run: { parentSha: sha },
         rule: { id: "no-mirror-edit", verdict: "pass" },
       },
       {
         kind: "counter",
         by,
+        summary: "Workflow build close recorded counter BUILD_ATTEMPT=1.",
         run: { parentSha: sha },
         counter: { name: "BUILD_ATTEMPT", value: 1, source: "shell-bus" },
       },
@@ -1592,6 +1596,128 @@ describe("bkit ledgers append", () => {
     expect(given).toMatchObject({ key: "given", status: "TRIAGED" });
     expect(defaulted).toMatchObject({ key: "no-status", status: "OPEN" });
   });
+
+  it("append refuses missing or blank summary across all append ledgers and accepts long summaries", async () => {
+    const sha = "a".repeat(40);
+    const longSummary = `One-sentence summary without any character cap ${"x".repeat(280)}.`;
+    const cases: Array<{ ledger: string; file: string; row: Record<string, unknown> }> = [
+      {
+        ledger: "decisions",
+        file: "docs/decisions.jsonl",
+        row: {
+          kind: "decision",
+          key: "1102-dec",
+          by: { workflow: "build", step: "build-decision" },
+        },
+      },
+      {
+        ledger: "deferrals",
+        file: "docs/deferrals.jsonl",
+        row: {
+          kind: "deferral",
+          key: "1102-def",
+          by: { workflow: "build", step: "build-challenge" },
+          type: "issue",
+          category: "correctness",
+          severity: "LOW",
+          reason: "low-severity",
+          description: "deferred detail",
+        },
+      },
+      {
+        ledger: "failures",
+        file: "docs/failures.jsonl",
+        row: {
+          kind: "failure",
+          key: "1102-fail",
+          by: { workflow: "build", step: "build-challenge" },
+          severity: "HIGH",
+          description: "failure detail",
+        },
+      },
+      {
+        ledger: "knowledge",
+        file: "docs/knowledge.jsonl",
+        row: {
+          kind: "knowledge",
+          key: "1102-kn",
+          by: { workflow: "build", step: "build-plan-tests" },
+        },
+      },
+      {
+        ledger: "friction",
+        file: ".bkit/friction.jsonl",
+        row: {
+          kind: "friction",
+          key: "1102-fric",
+          by: { workflow: "build", step: "build-close-workflow" },
+          category: "tool-failure",
+          scope: "bkit-repo",
+          severity: "LOW",
+          description: "friction detail",
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "compliance",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          rule: { id: "no-mirror-edit", verdict: "pass" },
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "counter",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          counter: { name: "verifyAttempt", value: 1, source: "shell-bus" },
+        },
+      },
+      {
+        ledger: "stats",
+        file: ".bkit/stats.jsonl",
+        row: {
+          kind: "outcome",
+          by: { workflow: "build", step: "build-close-workflow" },
+          run: { parentSha: sha },
+          time: null,
+          ending: "done",
+          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+        },
+      },
+    ];
+
+    for (const c of cases) {
+      const okRepo = repo();
+      const accepted = await append(okRepo, c.ledger, [{ ...c.row, summary: longSummary }]);
+      expect(accepted.code).toBe(0);
+      expect(lines(okRepo, c.file)[0]).toMatchObject({ summary: longSummary });
+
+      const missingRepo = repo();
+      const missing = await append(missingRepo, c.ledger, [c.row]);
+      expect(missing.code).toBe(EXIT_ROW_REFUSED);
+      expect(missing.err).toContain("summary");
+      expect(fs.existsSync(path.join(missingRepo, c.file))).toBe(false);
+
+      const blankRepo = repo();
+      const blank = await append(blankRepo, c.ledger, [{ ...c.row, summary: "   " }]);
+      expect(blank.code).toBe(EXIT_ROW_REFUSED);
+      expect(blank.err).toContain("summary");
+      expect(fs.existsSync(path.join(blankRepo, c.file))).toBe(false);
+
+      const multilineRepo = repo();
+      const multiline = await append(multilineRepo, c.ledger, [
+        { ...c.row, summary: "First sentence.\nSecond line." },
+      ]);
+      expect(multiline.code).toBe(EXIT_ROW_REFUSED);
+      expect(multiline.err).toContain("summary");
+      expect(fs.existsSync(path.join(multilineRepo, c.file))).toBe(false);
+    }
+  });
 });
 
 describe("bkit ledgers compact", () => {
@@ -1700,8 +1826,25 @@ describe("bkit ledgers findings", () => {
   const row = (id: string, sev: string, title: string, loc: string, key: string) =>
     `| ${id} | ${sev} | ${title} | ${loc} | seen | fix | ${key} |`;
 
+  const failure = (fields: Record<string, unknown>) =>
+    JSON.stringify({
+      schema: 3,
+      ts: 1792720147039,
+      kind: "failure",
+      repo: "o/r",
+      bkit: { version: "6.2.0" },
+      by: { workflow: "debug", step: "debug-failure-diagnose" },
+      status: "OPEN",
+      ...fields,
+    });
+
   it("prints the totals and the ledger rows from a report", async () => {
     const cwd = tmp();
+    put(
+      cwd,
+      "docs/failures.jsonl",
+      `${failure({ key: "audit-security-old-cipher", summary: "Old cipher", severity: "LOW" })}\n`,
+    );
     put(
       cwd,
       "report.md",
@@ -1752,6 +1895,130 @@ describe("bkit ledgers findings", () => {
     expect(res.json.totals).toEqual({ CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 });
     expect(res.json.ledgerRows).toEqual([]);
   });
+
+  it("lands a finding on an open row another workflow wrote, keeping that row's fields", async () => {
+    const cwd = tmp();
+    put(
+      cwd,
+      "docs/failures.jsonl",
+      `${failure({
+        key: "1338-token-in-request-log",
+        summary: "Token appears in the request log",
+        severity: "MEDIUM",
+        category: "runtime",
+        description: "The auth header is logged whole (src/a.ts:10).",
+        status: "TRIAGED",
+        references: ["1338", "src/a.ts:10"],
+        firstTs: 1792720147000,
+        updates: 2,
+      })}\n`,
+    );
+    put(
+      cwd,
+      "report.md",
+      auditReport(
+        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
+      ),
+    );
+    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
+    expect(res.code).toBe(0);
+    expect(res.json.ledgerRows).toEqual([
+      {
+        kind: "failure",
+        repo: "o/r",
+        key: "1338-token-in-request-log",
+        summary: "Token appears in the request log",
+        severity: "HIGH",
+        category: "runtime",
+        description:
+          "The auth header is logged whole (src/a.ts:10).; audit security finding security-1: Token logged (src/a.ts:10)",
+        status: "TRIAGED",
+        references: ["1338", "src/a.ts:10"],
+      },
+    ]);
+  });
+
+  it("keeps the other row's severity when the audit rates the finding lower", async () => {
+    const cwd = tmp();
+    put(
+      cwd,
+      "docs/failures.jsonl",
+      `${failure({ key: "1338-token-in-request-log", summary: "Token in log", severity: "HIGH", description: "Logged whole." })}\n`,
+    );
+    put(
+      cwd,
+      "report.md",
+      auditReport(
+        row("security-1", "LOW", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
+      ),
+    );
+    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
+    expect(res.code).toBe(0);
+    expect(res.json.ledgerRows[0]).toMatchObject({ severity: "HIGH" });
+  });
+
+  it("replaces its own earlier note on another workflow's row, never stacking a second one", async () => {
+    const cwd = tmp();
+    put(
+      cwd,
+      "docs/failures.jsonl",
+      `${failure({
+        key: "1338-token-in-request-log",
+        summary: "Token in log",
+        severity: "HIGH",
+        description:
+          "Logged whole.; audit security finding security-4: Token logged (src/a.ts:9); audit testing finding testing-2: No test covers the log (src/a.test.ts:1)",
+      })}\n`,
+    );
+    put(
+      cwd,
+      "report.md",
+      auditReport(
+        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
+      ),
+    );
+    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
+    expect(res.code).toBe(0);
+    expect(res.json.ledgerRows[0].description).toBe(
+      "Logged whole.; audit testing finding testing-2: No test covers the log (src/a.test.ts:1); audit security finding security-1: Token logged (src/a.ts:10)",
+    );
+  });
+
+  it("refuses a Key that names no row of the failures ledger, naming the finding's ID", async () => {
+    const cwd = tmp();
+    put(
+      cwd,
+      "report.md",
+      auditReport(
+        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
+        row("security-2", "LOW", "Verbose error", "src/b.ts:2", "some-other-key"),
+      ),
+    );
+    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
+    expect(res.code).toBe(EXIT_BAD_REPORT);
+    expect(res.err).toContain("security-2");
+    expect(res.err).toContain("names no open row");
+  });
+
+  it("refuses a Key that names a closed row", async () => {
+    const cwd = tmp();
+    put(
+      cwd,
+      "docs/failures.jsonl",
+      `${failure({ key: "audit-security-old-cipher", summary: "Old cipher", severity: "LOW", status: "CLOSED" })}\n`,
+    );
+    put(
+      cwd,
+      "report.md",
+      auditReport(
+        row("security-1", "LOW", "Old cipher", "src/c.ts:7", "audit-security-old-cipher"),
+      ),
+    );
+    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
+    expect(res.code).toBe(EXIT_BAD_REPORT);
+    expect(res.err).toContain("security-1");
+    expect(res.err).toContain("names no open row");
+  });
 });
 
 describe("bkit ledgers check", () => {
@@ -1796,6 +2063,91 @@ describe("bkit ledgers check", () => {
     expect((await check(tmp(), "No line here.")).code).toBe(EXIT_ROWS_MISSING);
     expect((await check(tmp(), "**Ledger rows:** PENDING")).code).toBe(EXIT_ROWS_MISSING);
   });
+
+  const unfilled = (res: Awaited<ReturnType<typeof check>>) =>
+    `${res.err}${JSON.stringify(res.json ?? null)}`.includes("**Ledger rows:** is unfilled");
+
+  it("reads bare keys, and a trailing full stop is not part of a key", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
+    put(r, "docs/deferrals.jsonl", `${row("deferral", "1338-later")}\n`);
+    const res = await check(r, "**Ledger rows:** 1338-skip-line, 1338-later.");
+    expect(res.code).toBe(0);
+    expect(res.json).toEqual({
+      plan: "plan.md",
+      keys: ["1338-skip-line", "1338-later"],
+      missing: [],
+    });
+  });
+
+  it("names a bare key no row carries and exits EXIT_ROWS_MISSING", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
+    const res = await check(r, "**Ledger rows:** 1338-skip-line, 1338-nowhere");
+    expect(res.code).toBe(EXIT_ROWS_MISSING);
+    expect(res.json).toMatchObject({
+      keys: ["1338-skip-line", "1338-nowhere"],
+      missing: ["1338-nowhere"],
+    });
+  });
+
+  it("reads every entry of a line that mixes backticked and bare keys", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
+    const res = await check(r, "**Ledger rows:** `1338-skip-line`, 1338-nowhere");
+    expect(res.code).toBe(EXIT_ROWS_MISSING);
+    expect(res.json).toMatchObject({
+      keys: ["1338-skip-line", "1338-nowhere"],
+      missing: ["1338-nowhere"],
+    });
+  });
+
+  it("keeps PENDING, an empty value and the template's bracketed text unfilled", async () => {
+    const template =
+      '**Ledger rows:** [The backticked `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for this plan, comma-separated. **If** none → write "None". Initially set to `PENDING`.]';
+    for (const line of ["**Ledger rows:** PENDING", "**Ledger rows:**", template]) {
+      const res = await check(tmp(), line);
+      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
+      expect(unfilled(res), line).toBe(true);
+    }
+  });
+
+  it("keeps a line unfilled when a prose entry sits next to a backticked key", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n`);
+    const res = await check(r, "**Ledger rows:** `real-a`, never-written (deferred to v7)");
+    expect(res.code).toBe(EXIT_ROWS_MISSING);
+    expect(unfilled(res)).toBe(true);
+  });
+
+  it("keeps a line unfilled when an entry holds a backtick but no backticked key", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n${row("decision", "real-b")}\n`);
+    for (const line of ["**Ledger rows:** never-written`, real-b", "**Ledger rows:** ``, real-a"]) {
+      const res = await check(r, line);
+      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
+      expect(unfilled(res), line).toBe(true);
+    }
+  });
+
+  it("reads a backticked key with a note in round brackets in the same entry", async () => {
+    const r = tmp();
+    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n${row("decision", "old-a")}\n`);
+    const res = await check(r, "**Ledger rows:** `real-a` (supersedes `old-a`)");
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ keys: ["real-a", "old-a"], missing: [] });
+  });
+
+  it("keeps a sentence of prose unfilled", async () => {
+    for (const line of [
+      "**Ledger rows:** The rows are written in the next step.",
+      "**Ledger rows:** Written in the next step, probably.",
+    ]) {
+      const res = await check(tmp(), line);
+      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
+      expect(unfilled(res), line).toBe(true);
+    }
+  });
 });
 
 describe("bkit ledgers triage", () => {
@@ -2065,6 +2417,46 @@ describe("bkit ledgers triage", () => {
       "701-own-declaration",
     ]);
   });
+
+  it("triage backfills summary when adjudicating an older summaryless deferral row", async () => {
+    const legacy = deferral({ key: "701-legacy-guard" }) as Record<string, unknown>;
+    delete legacy["summary"];
+    const blank = deferral({ key: "701-blank-guard", summary: "   " });
+    const kept = deferral({ key: "701-kept-guard", summary: "Existing deferral summary." });
+
+    const r = triageRepo([legacy, blank, kept]);
+    const res = await triage(r);
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ total: 3, written: 3 });
+
+    const wrote = lines(r).slice(3);
+    expect(wrote).toHaveLength(3);
+
+    expect(wrote[0]).toMatchObject({
+      key: "701-legacy-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(wrote[0]!["summary"])).toContain("701-engine-work-build");
+    expect(String(wrote[0]!["summary"])).toContain("701-legacy-guard");
+
+    expect(wrote[1]).toMatchObject({
+      key: "701-blank-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: expect.stringMatching(/^\S[^\r\n]*$/),
+    });
+    expect(String(wrote[1]!["summary"])).toContain("701-engine-work-build");
+    expect(String(wrote[1]!["summary"])).toContain("701-blank-guard");
+
+    expect(wrote[2]).toMatchObject({
+      key: "701-kept-guard",
+      reason: "unjustified",
+      status: "TRIAGED",
+      summary: "Existing deferral summary.",
+    });
+  });
 });
 
 describe("bkit ledgers append --invocation", () => {
@@ -2531,6 +2923,89 @@ describe("bkit ledgers query", () => {
     expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
   });
 
+  it("query --brief lists each winner as key, status and summary only; --key still prints the whole row", async () => {
+    const r = fixture();
+    const whole = await q(r, "--status=ACTIVE");
+    const brief = await q(r, "--status=ACTIVE", "--brief");
+    expect(brief.code).toBe(0);
+    expect(brief.json.total).toBe(whole.json.total);
+    expect(brief.json.rows).toEqual(
+      whole.json.rows.map((x: { key: string; status: string; summary: string }) => ({
+        key: x.key,
+        status: x.status,
+        summary: x.summary,
+      })),
+    );
+    // The paging, the diagnostics and the coverage are those of the whole-row scan.
+    expect(brief.json.diagnostics).toEqual(whole.json.diagnostics);
+    expect(brief.json.coverage).toEqual(whole.json.coverage);
+    expect(brief.json.snapshot).toBe(whole.json.snapshot);
+
+    const one = await q(r, "--key=k1");
+    expect(one.json.rows).toHaveLength(1);
+    expect(Object.keys(one.json.rows[0]).length).toBeGreaterThan(3);
+  });
+
+  it("query --brief leaves out a field the stored row does not carry", async () => {
+    const r = repo();
+    put(
+      r,
+      "docs/deferrals.jsonl",
+      `${JSON.stringify({ schema: 3, ts: 1001, kind: "deferral", key: "701-old", repo: "o/r", summary: "old" })}\n`,
+    );
+    const res = await run(r, [
+      "query",
+      `--root=${r}`,
+      "--ledger=deferrals",
+      "--status=OPEN",
+      "--brief",
# 453 more lines of .bkit/core/engine/commands/workflow/ledgers.test.ts not shown

### .bkit/core/engine/commands/workflow/steps.ts
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 106527c63..6ccffaa9c 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -10,6 +10,7 @@
 // headers, derive the attempt, check what the gate checks, write the row, commit,
 // and print the step's tracker comment.
 
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -27,7 +28,8 @@ import {
 import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
 import { appendFrictionRow, frictionRow, journalEnabled } from "../../ledgers/journal.js";
 import { resolveRepoSlug } from "../../ledgers/telemetry.js";
-import { getPromptsRoot } from "../../shared/package-roots.js";
+import { scriptCommand } from "../../shared/package-manager.js";
+import { getPromptsRoot, isBkitOwnRepo } from "../../shared/package-roots.js";
 import { readTextFile } from "../../shared/json.js";
 import {
   CommandError,
@@ -82,19 +84,30 @@ import {
   postForVerb,
   type TrackerOutcome,
 } from "./tracker.js";
-import { parsePlanBlocks } from "./plan-blocks.js";
+import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import {
-  blockedTests,
   PLAN_TASKS_STEP,
+  isGitObjectSha,
+  planCaps,
   readTestFirst,
+  resolveGate,
   runPlanPath,
   sameTestName,
   touchedTests,
-  baselineDiff,
+  type TouchedDetail,
+  doneTasks,
 } from "./tests.js";
 import { addTakeoverTasks, type TakeoverEntry } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 
+/** The recorded file blob an agent can inspect while restoring one locked test. */
+function recordedTestBaseline(test: TouchedDetail): string {
+  const baseline = test.fromChange ? "recorded change" : "recorded red";
+  return !isGitObjectSha(test.text)
+    ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
+    : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
+}
+
 /**
  * An `agent-rework` friction row for a refused planned-test edit: the step reruns, so
  * `bkit stats` counts it. Best effort — a ledger that cannot be written never changes
@@ -119,6 +132,55 @@ function recordTestLockFriction(top: string, step: string, named: string): void
   appendFrictionRow(top, row);
 }
 
+/** The output buffer of the `bkit:generate` call at a code step's finish: 64 MiB. */
+const GENERATE_MAX_BUFFER = 1 << 26;
+
+/**
+ * What went wrong with a `bkit:generate` run, as the text after "pnpm bkit:generate", or null
+ * when it ran: a spawn error (an output past the buffer limit is cut off, even with exit status
+ * 0), a signal, a non-zero exit code, or no exit code at all.
+ */
+export function generateFailure(res: {
+  status: number | null;
+  signal?: NodeJS.Signals | null;
+  error?: Error;
+}): string | null {
+  if (res.error !== undefined) {
+    const code = (res.error as NodeJS.ErrnoException).code;
+    if (code === "ENOBUFS")
+      return `wrote output past the ${GENERATE_MAX_BUFFER / (1 << 20)} MiB buffer limit, which was cut off`;
+    return `failed: ${res.error.message}`;
+  }
+  if (res.signal !== undefined && res.signal !== null) return `was killed by ${res.signal}`;
+  if (res.status === null) return "ended with no exit code";
+  if (res.status !== 0) return `exited ${res.status}`;
+  return null;
+}
+
+/**
+ * An `agent-rework` friction row for a failed `bkit:generate` at a code step's finish: the
+ * step still lands, so `bkit stats` counts it. Best effort.
+ */
+function recordGenerateFriction(top: string, step: string, status: string): void {
+  if (!journalEnabled()) return;
+  const row = frictionRow({
+    workflow: "build",
+    step,
+    noun: "steps",
+    verb: "finish",
+    code: null,
+    bookRoot: top,
+    parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+  });
+  row["key"] = `steps-finish-generate/${step}`;
+  row["category"] = "agent-rework";
+  row["severity"] = "LOW";
+  row["summary"] = "bkit:generate failed at a code step's finish";
+  row["description"] =
+    `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; the step landed and the generated output may be stale.`;
+  appendFrictionRow(top, row);
+}
+
 const VERDICT_END = "<!-- verdict:end -->";
 const DEFAULT_VERDICTS = ["PASS", "CONCERNS", "FAIL"];
 const STRATEGIES = ["STANDARD", "PIVOT", "FINAL"];
@@ -147,6 +209,13 @@ export const PLAN_REMEDIATE_STEP = "build-plan-gaps-remediate";
 /** The step whose subagent closes the whole-feature verification gaps, across every group. */
 export const PLAN_REMEDIATE_HOLISTIC_STEP = "build-plan-gaps-remediate-holistic";
 
+/** The build code steps: each edits sources and its commit carries the repo's generated output. */
+const CODE_STEPS: ReadonlySet<string> = new Set([
+  PLAN_TASKS_STEP,
+  PLAN_REMEDIATE_STEP,
+  PLAN_REMEDIATE_HOLISTIC_STEP,
+]);
+
 /** Where `finish` puts the derived attempt in `--artifact` / `--message` / `--clamp-log`. */
 export const ATTEMPT_TOKEN = "<attempt>";
 /** Where `finish` puts the first `DONE` line's description in `--message`. */
@@ -214,7 +283,11 @@ export function headerDeclaration(line: string): DeclaredField | undefined {
  * The header a prompt's output template declares: its `Verdict: A | B | C` line
  * and every `Key: …` line under it down to `<!-- verdict:end -->`.
  */
-export function promptHeader(agent: string): { verdicts: string[]; fields: DeclaredField[] } {
+export function promptHeader(agent: string): {
+  verdicts: string[];
+  fields: DeclaredField[];
+  sections: { heading: string; allowNone: boolean; placeholder: string }[];
+} {
   const file = path.join(getPromptsRoot(), `${agent}.md`);
   if (!fs.existsSync(file)) throw new CommandError(EXIT.USAGE, `no prompt ${agent} at ${file}`);
   const lines = fs.readFileSync(file, "utf-8").split("\n");
@@ -233,7 +306,16 @@ export function promptHeader(agent: string): { verdicts: string[]; fields: Decla
     const field = headerDeclaration(line);
     if (field) fields.push(field);
   }
-  return { verdicts, fields };
+  const template = lines.slice(start).join("\n").split("\n```")[0]!;
+  const sections = template
+    .split("\n")
+    .filter((line) => /^## /.test(line))
+    .map((heading) => ({
+      heading,
+      placeholder: reportSection(template, heading).body.trim(),
+      allowNone: /`None`/.test(reportSection(template, heading).body),
+    }));
+  return { verdicts, fields, sections };
 }
 
 /** Allowed verdicts from a prompt's own `Verdict: A | B | C [note]` output line. */
@@ -316,12 +398,48 @@ export function readHeader(
   return { ok: true, verdict, fields };
 }
 
-/** Lines left as a stub placeholder: a bare `PENDING`, or a field whose whole value is `PENDING`. */
-export function placeholderLines(file: string): number[] {
-  return fs
-    .readFileSync(file, "utf-8")
+/** The content after an ordinary Markdown list marker and optional task checkbox. */
+const listContent = (line: string): string =>
+  line.trim().replace(/^(?:[-+*]|\d+[.)])(?:\s+|$)(?:\[[ xX]\](?:\s+|$))?/, "");
+
+const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
+
+/** Read section evidence outside comments and fences, leaving quoted inline examples intact. */
+function reviewSectionText(report: string): { text: string; openComment: boolean } {
+  let fence: string | null = null;
+  let openComment = false;
+  const lines = report.split(/\r?\n/).map((line) => {
+    if (openComment) {
+      const end = line.indexOf("-->");
+      if (end < 0) return "";
+      openComment = false;
+      line = line.slice(end + 3);
+    } else {
+      const previous = fence;
+      fence = nextFence(line, fence);
+      if (previous !== null || fence !== null) return "";
+    }
+    return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
+      if (!token.startsWith("<!--")) return token;
+      openComment = token.indexOf("-->", 4) < 0;
+      return "";
+    });
+  });
+  return { text: lines.join("\n"), openComment };
+}
+
+function pendingLineNumbers(text: string, reviewer: boolean): number[] {
+  return text
     .split("\n")
-    .flatMap((l, i) => (PLACEHOLDER.test(l.trim()) ? [i + 1] : []));
+    .flatMap((line, i) =>
+      PLACEHOLDER.test(reviewer ? listContent(line) : line.trim()) ? [i + 1] : [],
+    );
+}
+
+/** Find draft markers in the text used to validate this kind of artifact. */
+export function placeholderLines(file: string, reviewer = false): number[] {
+  const report = fs.readFileSync(file, "utf-8");
+  return pendingLineNumbers(reviewer ? reviewSectionText(report).text : report, reviewer);
 }
 
 const ALLOWED_FLAGS: FlagSpec[] = [
@@ -372,6 +490,38 @@ function artifactProblem(cwd: string, rel: string): string | undefined {
   return undefined;
 }
 
+const REVIEW_AGENTS = new Set([
+  "bkit-plan-review-1",
+  "bkit-plan-review-2",
+  "bkit-plan-scope-check",
+  "bkit-design-review-1",
+  "bkit-design-review-2",
+  "bkit-build-challenge-1",
+  "bkit-build-challenge-2",
+]);
+
+/** A repair may create a missing report, but never follow a redirected path. */
+function repairableReport(cwd: string, artifact: string): boolean {
+  if (isUrl(artifact)) return false;
+  const relative = path.relative(cwd, path.resolve(cwd, artifact));
+  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) return false;
+  let current = cwd;
+  const parts = relative.split(path.sep);
+  for (const [i, part] of parts.entries()) {
+    current = path.join(current, part);
+    let stat: fs.Stats;
+    try {
+      stat = fs.lstatSync(current);
+    } catch (error) {
+      if (error instanceof Error && "code" in error && error.code === "ENOENT") return true;
+      throw error;
+    }
+    if (stat.isSymbolicLink() || (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()))
+      return false;
+  }
+  return true;
+}
+
 /** `failures` agrees with `verdict`: PASS => 0, FAIL => > 0, CONCERNS => >= 0. */
 export function failuresProblem(
   verdict: string | undefined,
@@ -804,8 +954,10 @@ interface GateOptions {
   group?: number;
   attempt?: number;
   artifacts: string[];
-  /** Artifacts of copied external text: checked present, never scanned for PENDING. */
+  /** Copied external text, checked for presence independently of authored reports. */
   derivedArtifacts?: string[];
+  /** Report authors in the same order as their paired artifacts. */
+  agents?: string[];
   verdictRequired: boolean;
   allowed: string[];
   fid?: string;
@@ -860,13 +1012,12 @@ function gateChecks(cwd: string, o: GateOptions): Check[] {
     throw new CommandError(EXIT.USAGE, "--issue needs --fid");
   }
 
-  for (const a of o.artifacts) {
+  for (const [i, a] of [...o.artifacts, ...(o.derivedArtifacts ?? [])].entries()) {
     if (isUrl(a)) continue;
     const problem = artifactProblem(cwd, a);
     add(`artifact ${a}`, problem, "present and non-empty");
-    if (problem) continue;
-    if (o.derivedArtifacts?.includes(a)) continue;
-    const left = placeholderLines(path.resolve(cwd, a));
+    if (problem || i >= o.artifacts.length) continue;
+    const left = placeholderLines(path.resolve(cwd, a), REVIEW_AGENTS.has(o.agents?.[i] ?? ""));
     add(
       `placeholders ${a}`,
       left.length ? `PENDING left on line(s) ${left.join(", ")}` : undefined,
@@ -903,7 +1054,7 @@ function gateChecks(cwd: string, o: GateOptions): Check[] {
     if (!/^[0-9a-f]{40}$/.test(row.parentSha ?? ""))
       rowProblems.push(`parentSha "${row.parentSha ?? ""}" is not a sha`);
     const recorded = new Set((row.artifacts ?? []).map((a) => path.normalize(a)));
-    for (const a of o.artifacts)
+    for (const a of [...o.artifacts, ...(o.derivedArtifacts ?? [])])
       if (!recorded.has(path.normalize(a))) rowProblems.push(`row does not list ${a}`);
     const mismatch = failuresProblem(row.verdict, row.failures);
     if (mismatch) rowProblems.push(mismatch);
@@ -1065,29 +1216,103 @@ export function changedKeys(a: unknown, b: unknown, at = ""): string[] {
   return JSON.stringify(a) === JSON.stringify(b) ? [] : [at === "" ? "bkit.workflows" : at];
 }
 
-/**
- * The `bkit.workflows` keys the working tree's package.json changes from HEAD's (`git add -A`
- * commits the working tree). Empty when either side cannot be read as JSON.
- */
 /** True when the active shared-checkout record for `fid` holds `rel` as dirty before the run. */
 function recordedPath(cwd: string, fid: string | undefined, rel: string): boolean {
   const rec = fid === undefined ? null : activeRecord(cwd, fid);
   return rec !== null && rec.paths.some((p) => p.path === rel);
 }
 
-function workflowsChange(cwd: string): string[] {
-  const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+/** HEAD's or the working tree's package.json parsed; `null` when it cannot be read as JSON. */
+function readPackage(top: string, side: "head" | "work"): unknown {
   const file = path.join(top, "package.json");
-  const head = runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok
-    ? parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout)
-    : { ok: true as const, value: {} };
-  const work = fs.existsSync(file)
-    ? parseJson(fs.readFileSync(file, "utf-8"))
-    : { ok: true as const, value: {} };
-  if (!head.ok || !work.ok) return [];
-  const workflows = (pkg: unknown) =>
-    (isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined) ?? {};
-  return changedKeys(workflows(head.value), workflows(work.value));
+  const parsed =
+    side === "head"
+      ? runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok
+        ? parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout)
+        : { ok: true as const, value: {} }
+      : fs.existsSync(file)
+        ? parseJson(fs.readFileSync(file, "utf-8"))
+        : { ok: true as const, value: {} };
+  return parsed.ok ? parsed.value : null;
+}
+
+/** The raw `bkit.workflows` of a side's package.json: `undefined` when absent. */
+function rawWorkflows(top: string, side: "head" | "work"): unknown {
+  const pkg = readPackage(top, side);
+  return isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined;
+}
+
+/** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
+function readWorkflows(top: string, side: "head" | "work"): unknown {
+  return rawWorkflows(top, side) ?? {};
+}
+
+/**
+ * Write `workflows` into the working package.json's `bkit.workflows` and leave the rest of the
+ * file as parsed (`undefined` removes the key). `skipped` when the file cannot be read as an
+ * object; `failed` carries the write error.
+ */
+type WriteResult = { kind: "written" } | { kind: "skipped" } | { kind: "failed"; error: string };
+
+const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));
+
+function writeWorkflows(top: string, workflows: unknown): WriteResult {
+  const file = path.join(top, "package.json");
+  const pkg = readPackage(top, "work");
+  if (!isRecord(pkg) || !fs.existsSync(file)) return { kind: "skipped" };
+  const bkit = isRecord(pkg.bkit) ? { ...pkg.bkit } : {};
+  if (workflows === undefined) delete bkit.workflows;
+  else bkit.workflows = workflows;
+  if (Object.keys(bkit).length > 0 || isRecord(pkg.bkit)) pkg.bkit = bkit;
+  try {
+    fs.writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
+    return { kind: "written" };
+  } catch (err) {
+    return { kind: "failed", error: errorText(err) };
+  }
+}
+
+/**
+ * Write the set-aside `bkit.workflows` reading back; when the structured write fails (the file is
+ * unreadable after generate) the step's original package.json bytes go back instead. The outcome
+ * names which write landed, or the error when neither did.
+ */
+type RestoreOutcome =
+  | { kind: "structured" }
+  | { kind: "bytes"; structuredError?: string }
+  | { kind: "none"; error: string };
+
+function restoreKept(top: string, kept: { value: unknown; bytes: string }): RestoreOutcome {
+  let structuredError: string | undefined;
+  try {
+    const wrote = writeWorkflows(top, kept.value);
+    if (wrote.kind === "written") return { kind: "structured" };
+    if (wrote.kind === "failed") structuredError = wrote.error;
+  } catch (err) {
+    // an unreadable package.json (a directory, say): the byte write below decides
+    structuredError = errorText(err);
+  }
+  try {
+    fs.writeFileSync(path.join(top, "package.json"), kept.bytes);
+  } catch (err) {
+    const error = errorText(err);
+    return {
+      kind: "none",
+      error:
+        structuredError === undefined ? error : `${error}; structured write: ${structuredError}`,
+    };
+  }
+  return structuredError === undefined ? { kind: "bytes" } : { kind: "bytes", structuredError };
+}
+
+/** True when the dotted key path exists in `obj`. */
+function hasKeyPath(obj: unknown, dotted: string): boolean {
+  let at: unknown = obj;
+  for (const k of dotted.split(".")) {
+    if (!isRecord(at) || !(k in at)) return false;
+    at = at[k];
+  }
+  return true;
 }
 
 /** `soakAttempt` → `Soak Attempt`, for a comment header. */
@@ -1204,19 +1429,53 @@ async function finish(ctx: RunContext): Promise<number> {
   }
   const scope = str(f.scope);
   if (scope !== undefined) extras.scope = scope;
-  const derivedArtifacts = list(f.derivedArtifact)
-    .map((a) => fill(a, attempt))
-    .filter((a) => fs.existsSync(path.resolve(ctx.cwd, a)));
+  const requiredDerived = list(f.requiredDerivedArtifact).map((a) => fill(a, attempt));
+  if (requiredDerived.some(isUrl))
+    throw new CommandError(EXIT.USAGE, "--required-derived-artifact needs a local file");
+  const derivedPaths = [
+    ...new Set(
+      [...list(f.requiredDerivedArtifact), ...list(f.derivedArtifact)].map((a) => fill(a, attempt)),
+    ),
+  ];
+  const authoredPaths = [...list(f.artifact), ...list(f.optionalArtifact)].map((a) =>
+    fill(a, attempt),
+  );
+  const fileIdentity = (a: string): string => {
+    const absolute = path.resolve(ctx.cwd, a);
+    if (!fs.existsSync(absolute)) return absolute;
+    const stat = fs.statSync(absolute);
+    return `${stat.dev}:${stat.ino}`;
+  };
+  if (derivedPaths.length > 0) {
+    const authoredIdentities = new Set(authoredPaths.filter((a) => !isUrl(a)).map(fileIdentity));
+    for (const a of derivedPaths) {
+      if (!isUrl(a) && authoredIdentities.has(fileIdentity(a)))
+        throw new CommandError(EXIT.USAGE, `${a} has both authored and derived artifact roles`);
+    }
+  }
+  const derivedArtifacts = derivedPaths.filter((a) => fs.existsSync(path.resolve(ctx.cwd, a)));
   const artifacts = [
     ...list(f.artifact).map((a) => fill(a, attempt)),
     ...list(f.optionalArtifact)
       .map((a) => fill(a, attempt))
       .filter((a) => fs.existsSync(path.resolve(ctx.cwd, a))),
-    ...derivedArtifacts,
   ];
+  const allArtifacts = [...artifacts, ...derivedArtifacts];
 
   // Artifacts first: every one present, non-empty, inside the working directory.
-  const bad = artifacts.map((a) => artifactProblem(ctx.cwd, a)).filter(Boolean);
+  const reportRepairs = artifacts.map(
+    (artifact, i) => REVIEW_AGENTS.has(agents[i] ?? "") && repairableReport(ctx.cwd, artifact),
+  );
+  const bad = artifacts.flatMap((artifact, i) => {
+    const problem = artifactProblem(ctx.cwd, artifact);
+    if (REVIEW_AGENTS.has(agents[i] ?? "") && !reportRepairs[i])
+      return [problem ?? `${artifact} is not a regular report path`];
+    return problem && !reportRepairs[i] ? [problem] : [];
+  });
+  for (const artifact of new Set([...derivedArtifacts, ...requiredDerived])) {
+    const problem = artifactProblem(ctx.cwd, artifact);
+    if (problem) bad.push(problem);
+  }
   if (bad.length > 0) {
     ctx.log(bad.join("; "));
     return EXIT_ARTIFACT;
@@ -1237,6 +1496,12 @@ async function finish(ctx: RunContext): Promise<number> {
     for (const [i, agent] of agents.entries()) {
       const header = promptHeader(agent);
       if (i === 0) allowed = header.verdicts;
+      const missing = artifactProblem(ctx.cwd, artifacts[i]!);
+      if (missing) {
+        ctx.log(missing);
+        ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: missing });
+        return EXIT_INVALID;
+      }
       const read = readHeader(
         path.resolve(ctx.cwd, artifacts[i]!),
         header.verdicts,
@@ -1248,6 +1513,31 @@ async function finish(ctx: RunContext): Promise<number> {
         ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: read.problem });
         return read.code;
       }
+      if (REVIEW_AGENTS.has(agent)) {
+        const { text, openComment } = reviewSectionText(
+          fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]!), "utf-8"),
+        );
+        const pending = pendingLineNumbers(text, true);
+        const incomplete = header.sections.filter(({ heading, allowNone, placeholder }) => {
+          const body = reportSection(text, heading).body;
+          const evidence = body.split("\n").map(listContent);
+          return (
+            body.trim() === placeholder ||
+            !evidence.some((line) => line !== "" && (allowNone || !/^None\.?$/.test(line)))
+          );
+        });
+        if (openComment || pending.length || incomplete.length) {
+          const reason = openComment
+            ? "unfinished HTML comment at end of report"
# 649 more lines of .bkit/core/engine/commands/workflow/steps.ts not shown

### .bkit/core/engine/commands/workflow/tasks.test.ts
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 1fae15d56..993fa1b49 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -16,7 +16,9 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
+import { CONFIG_DEFAULTS } from "../../shared/settings";
 import { runCommand } from "../lib";
+import { parsePlanBlocks } from "./plan-blocks";
 import { addTakeoverTasks, gappedTasks, tasksCommand } from "./tasks";
 import { checkPlanText, planTakeovers } from "./tests";
 
@@ -849,7 +851,7 @@ describe("bkit tasks takeover", () => {
     `    - \`${TEST}\` \`${name}\` fails on the stub`,
     `<!-- bkit:task ${n} end -->`,
   ];
-  /** GROUP 1 TASK 1 (ticked) owns `adds a row`, GROUP 2 TASK 2 (open) owns `counts rows`; a matrix row each. */
+  /** GROUP 1 TASK 1 (ticked) owns `adds a row`, GROUP 2 TASK 2 (ticked) owns `counts rows`; a matrix row each. */
   const PLAN = [
     "# Plan",
     "",
@@ -864,7 +866,7 @@ describe("bkit tasks takeover", () => {
     "",
     ...group(1, testTask(1, "adds a row", "x")),
     "",
-    ...group(2, testTask(2, "counts rows", " ")),
+    ...group(2, testTask(2, "counts rows", "x")),
     "",
     "## Tail",
     "",
@@ -931,6 +933,252 @@ describe("bkit tasks takeover", () => {
     expect(rows()).toHaveLength(1);
   });
 
+  it("a refusal batch opens one fresh takeover group when the last group is at the task cap", () => {
+    setup();
+    for (let i = 0; i < 5; i++) takeover(`old case ${i}`);
+    const before = parsePlanBlocks(plan());
+    expect(before.tasks.filter((t) => t.group === 3)).toHaveLength(5);
+    const allocated = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["batch first", "batch second"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 2,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    const after = parsePlanBlocks(plan());
+    expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?.group)).toEqual([4, 4]);
+    expect(after.tasks.filter((t) => t.group === 3)).toHaveLength(5);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("a refusal batch opens one fresh takeover group when the last group is at the test cap", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({ bkit: { workflows: { tasks: { maxTestsPerGroup: 2 } } } }),
+    );
+    takeover("old case");
+    const text = plan()
+      .replace(
+        `    - \`${TEST}\` \`old case\` fails until`,
+        `    - \`${TEST}\` \`old extra\` fails on old behavior\n    - \`${TEST}\` \`old case\` fails until`,
+      )
+      .replace(
+        "## Implementation Tasks",
+        `| old extra | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
+      );
+    fs.writeFileSync(path.join(cwd, "plan.md"), text);
+    const allocated = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["batch first", "batch second"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 2,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    const after = parsePlanBlocks(plan());
+    expect(allocated.map((n) => after.tasks.find((t) => t.task === n)?.group)).toEqual([4, 4]);
+  });
+
+  it("pending takeovers recognizes a red recorded under the same key in another group", async () => {
+    setup();
+    takeover("adds a row");
+    recordRed(2, 3, "adds a row");
+    expect((await pending()).json.pending).toBeNull();
+  });
+
+  it("a takeover reuses an open later task whose TEST FIRST already names the test", () => {
+    setup();
+    expect(takeover("counts rows")).toEqual([3]);
+    const purePlan = plan();
+    expect(purePlan).toContain("- [ ] **TASK 3:** Take over `counts rows` from TASK 1");
+    expect(rows()).toEqual([expect.objectContaining({ task: 3, test: TEST, name: "counts rows" })]);
+    expect(takeover("counts rows")).toEqual([3]);
+    expect(plan()).toBe(purePlan);
+    expect(rows()).toHaveLength(1);
+  });
+
+  it("a conflicting takeover allocation preserves the plan and status", () => {
+    setup();
+    const regularText = PLAN.replace(
+      "## Tail",
+      [...group(3, testTask(3, "later case", " ")), "", "## Tail"].join("\n"),
+    ).replace(
+      "## Implementation Tasks",
+      `| later case | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
+    );
+    fs.writeFileSync(path.join(cwd, "plan.md"), regularText);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const nonConflicting = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      ["fresh case", "counts rows", "later case"].map((name) => ({
+        test: TEST,
+        name,
+        from: 1,
+        task: 1,
+        reason: "new row contract",
+      })),
+      () => {},
+    );
+    expect(nonConflicting).toEqual([4, 5, 6]);
+
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }),
+    );
+    fs.writeFileSync(path.join(cwd, "plan.md"), PLAN);
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    expect(takeover("alpha")).toEqual([3]);
+    expect(takeover("beta")).toEqual([4]);
+    const beforePlan = plan();
+    const beforeStatus = read(path.join(cwd, STATUS));
+    const allocate = () =>
+      addTakeoverTasks(
+        cwd,
+        path.join(cwd, "plan.md"),
+        path.join(cwd, STATUS),
+        ["alpha", "beta", "gamma"].map((name) => ({
+          test: TEST,
+          name,
+          from: 1,
+          task: 1,
+          reason: "new row contract",
+        })),
+        () => {},
+      );
+    expect(allocate).toThrow(/takeover allocation conflict/);
+    expect(plan()).toBe(beforePlan);
+    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
+  });
+
+  it("packs a refusal larger than the task cap and records every test exactly once", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            tasks: {
+              maxPerGroup: 3,
+              maxTestsPerGroup: 6,
+              maxTestsPerTask: 2,
+              maxTestFilesPerTask: 1,
+            },
+          },
+        },
+      }),
+    );
+    const entries = Array.from({ length: 6 }, (_, i) => ({
+      test: TEST,
+      name: `batch case ${i}`,
+      from: 1,
+      task: 2,
+      reason: "new contract",
+    }));
+    const allocate = () =>
+      addTakeoverTasks(cwd, path.join(cwd, "plan.md"), path.join(cwd, STATUS), entries, () => {});
+    const assigned = allocate();
+    expect(new Set(assigned).size).toBe(3);
+    const tasks = parsePlanBlocks(plan()).tasks.filter((t) => assigned.includes(t.task));
+    expect(tasks.map((t) => t.group)).toEqual([3, 3, 3]);
+    expect(tasks.map((t) => t.testFirst?.tests.length)).toEqual([2, 2, 2]);
+    expect(rows()).toHaveLength(6);
+    const once = plan();
+    expect(allocate()).toEqual(assigned);
+    expect(plan()).toBe(once);
+    expect(rows()).toHaveLength(6);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("packs a feasible mixed-file refusal after reconsidering an earlier task", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            tasks: {
+              maxPerGroup: 2,
+              maxTestsPerGroup: 6,
+              maxTestsPerTask: 3,
+              maxTestFilesPerTask: 2,
+            },
+          },
+        },
+      }),
+    );
+    const entries = ["a", "b", "c", "c", "d", "d"].map((file, index) => ({
+      test: `src/${file}.test.ts`,
+      name: `mixed case ${index}`,
+      from: 1,
+      task: 2,
+      reason: "new contract",
+    }));
+    const allocate = () =>
+      addTakeoverTasks(cwd, path.join(cwd, "plan.md"), path.join(cwd, STATUS), entries, () => {});
+    const assigned = allocate();
+    const tasks = parsePlanBlocks(plan()).tasks.filter((task) => assigned.includes(task.task));
+    expect(tasks).toHaveLength(2);
+    expect(tasks.map((task) => task.group)).toEqual([3, 3]);
+    expect(tasks.map((task) => task.testFirst?.tests.length)).toEqual([3, 3]);
+    for (const task of tasks) {
+      expect(new Set(task.testFirst?.tests.map((test) => test.test)).size).toBeLessThanOrEqual(2);
+    }
+    expect(rows()).toHaveLength(6);
+    const once = plan();
+    expect(allocate()).toEqual(assigned);
+    expect(plan()).toBe(once);
+    expect(rows()).toHaveLength(6);
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("an oversized refusal leaves the plan and status byte-identical", () => {
+    setup();
+    writeIn(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        bkit: { workflows: { tasks: { maxTestsPerGroup: 2 } } },
+      }),
+    );
+    fs.writeFileSync(path.join(cwd, STATUS), "");
+    const before = plan();
+    expect(() =>
+      addTakeoverTasks(
+        cwd,
+        path.join(cwd, "plan.md"),
+        path.join(cwd, STATUS),
+        ["one", "two", "three"].map((name) => ({
+          test: TEST,
+          name,
+          from: 1,
+          task: 2,
+          reason: "new contract",
+        })),
+        () => {},
+      ),
+    ).toThrow(/takeover allocation conflict/);
+    expect(plan()).toBe(before);
+    expect(read(path.join(cwd, STATUS))).toBe("");
+  });
+
   /** The tests step's red row for the takeover task, as `steps finish` records it. */
   const recordRed = (group: number, task: number, name: string) =>
     fs.appendFileSync(
@@ -985,13 +1233,25 @@ describe("bkit tasks takeover", () => {
   it("addTakeoverTasks puts a second contradiction into the same pending group", () => {
     setup();
     expect(takeover("adds a row")).toEqual([3]);
-    expect(takeover("counts rows", null)).toEqual([4]);
+    expect(takeover("fresh rows", null)).toEqual([4]);
     const text = plan();
     expect(text).not.toContain("<!-- bkit:group 4 start -->");
-    expect(text).toContain("- [ ] **TASK 4:** Take over `counts rows` from TASK 1");
+    expect(text).toContain("- [ ] **TASK 4:** Take over `fresh rows` from TASK 1");
     expect(checkPlanText(text).problems).toEqual([]);
   });
 
+  it("addTakeoverTasks writes a name holding backticks so the plan reads the same name back", () => {
+    setup();
+    const name = "ASK on `git reset HEAD~1 --soft` — all five hosts";
+    expect(takeover(name)).toEqual([3]);
+    const task3 = parsePlanBlocks(plan()).tasks.find((t) => t.task === 3)!;
+    expect(task3.testFirst!.malformed).toEqual([]);
+    expect(task3.testFirst!.tests.map((t) => [t.test, t.name])).toEqual([[TEST, name]]);
+    const once = plan();
+    expect(takeover(name)).toEqual([3]);
+    expect(plan()).toBe(once);
+  });
+
   it("addTakeoverTasks takes the matrix tier from the test file's name", () => {
     setup();
     takeover("adds a row", 2, "src/a.integration.test.ts");
@@ -1028,4 +1288,565 @@ describe("bkit tasks takeover", () => {
     );
     expect((await pending()).json).toEqual({ plan: "plan.md", pending: null });
   });
+
+  it("a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON", () => {
+    setup();
+    const laterPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 1 |`,
+      `| counts rows | Unit | \`${TEST}\` | 1 |`,
+      `| Take over adds a row from TASK 1 | Unit | \`${TEST}\` | 2 |`,
+      `| later work | Unit | \`${TEST}\` | 3 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, [
+        "<!-- bkit:task 1 start -->",
+        "- [x] **TASK 1:** Task 1 title.",
+        "  - **DONE WHEN:** passes",
+        "  - **TEST FIRST:**",
+        `    - \`${TEST}\` \`adds a row\` fails on the stub`,
+        `    - \`${TEST}\` \`counts rows\` fails on the stub`,
+        "<!-- bkit:task 1 end -->",
+      ]),
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Take over `adds a row` from TASK 1",
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+      ...group(3, testTask(3, "later work", "x")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), laterPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        task: 2,
+        from: 1,
+        test: TEST,
+        name: "adds a row",
+        reason: "prior change",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+
+    const assigned = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      [
+        { test: TEST, name: "adds a row", from: 1, task: 3, reason: "group 3 change" },
+        { test: TEST, name: "counts rows", from: 1, task: 3, reason: "group 3 change" },
+      ],
+      () => {},
+    );
+    expect(assigned).toEqual([2, 4]);
+    const task4 = parsePlanBlocks(plan()).tasks.find((t) => t.task === 4);
+    expect(task4?.group).toBe(2);
+    expect(task4?.dependsOn).toEqual([]);
+    expect(plan()).not.toContain("**DEPENDS ON:** 3");
+    expect(checkPlanText(plan()).problems).toEqual([]);
+  });
+
+  it("addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task", () => {
+    setup();
+    const laterLowerPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 5 |`,
+      `| Take over adds a row from TASK 5 | Unit | \`${TEST}\` | 2 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, task(1, "x"), testTask(5, "adds a row", "x")),
+      "",
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Planned tests the build took over",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Take over `adds a row` from TASK 5",
+      "  - **DEPENDS ON:** 5",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 5's code exists: prior change`,
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), laterLowerPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        step: "build-takeover",
+        status: "DONE",
+        task: 2,
+        from: 5,
+        test: TEST,
+        name: "adds a row",
+        reason: "prior change",
+      })}\n`,
+    );
+    expect(checkPlanText(plan()).problems).toEqual([]);
+    const reused = addTakeoverTasks(
+      cwd,
+      path.join(cwd, "plan.md"),
+      path.join(cwd, STATUS),
+      [{ test: TEST, name: "adds a row", from: 5, task: 5, reason: "decision pause change" }],
+      () => {},
+    );
+    expect(reused).toEqual([2]);
+    expect(plan()).toBe(laterLowerPlan);
+    expect(rows()).toHaveLength(1);
+
+    const earlierHigherPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| initial row | Unit | \`${TEST}\` | 1 |`,
+      `| Take over adds a row from TASK 1 | Unit | \`${TEST}\` | 5 |`,
+      `| group 2 row | Unit | \`${TEST}\` | 2 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Planned tests the build took over",
+      "",
+      ...testTask(1, "adds a row", "x"),
+      "",
+      "<!-- bkit:task 5 start -->",
+      "- [ ] **TASK 5:** Take over `adds a row` from TASK 1",
+      "  - **DEPENDS ON:** 1",
+      "  - **DONE WHEN:** `src/a.test.ts` `adds a row` passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST}\` \`adds a row\` fails until TASK 1's code exists: earlier pause`,
+      "<!-- bkit:task 5 end -->",
+      "",
+      "<!-- bkit:group 1 end -->",
+      "",
+      ...group(2, testTask(2, "adds a row", "x")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    fs.writeFileSync(path.join(cwd, "plan.md"), earlierHigherPlan);
+    fs.writeFileSync(
+      path.join(cwd, STATUS),
+      `${JSON.stringify({
+        type: "step-done",
# 379 more lines of .bkit/core/engine/commands/workflow/tasks.test.ts not shown

### .bkit/core/engine/commands/workflow/worktrees.ts
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 8a5de0d2d..fc6143d31 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -17,6 +17,7 @@
 import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import {
@@ -506,7 +507,7 @@ export function copyExcludes(tree: string, copied: string[] = worktreeCopyLists(
   return [...copied, ...BKIT_OWN_COPY]
     .map((e) => path.normalize(e))
     .filter((e) => insideCheckout(e) && !isIgnoredPath(tree, e))
-    .map((e) => `:(exclude)${e}`);
+    .map((e) => `:(exclude)${e.replace(/\\/g, "/")}`);
 }
 
 /**
@@ -518,10 +519,24 @@ export function addAllButCopied(tree: string, copied?: string[]): ReturnType<typ
   return runGit(tree, ["add", "-A", "--", ".", ...copyExcludes(tree, copied)]);
 }
 
-/** Whether `wt` holds changes beyond the entries setup copies in (`copyExcludes`). */
-export const hasLeftovers = (wt: string) =>
-  (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-    "") !== "";
+/** Changes to the parent repository, excluding copied entries and edits inside submodules. */
+const leftoverStatus = (wt: string) =>
+  (
+    git(wt, [
+      "status",
+      "--porcelain",
+      "--ignore-submodules=dirty",
+      "--untracked-files=all",
+      "--",
+      ".",
+      ...copyExcludes(wt),
+    ]) ?? ""
+  ).split("\n");
+
+export const hasLeftovers = (wt: string, ignoreFolders = false) =>
+  leftoverStatus(wt).some(
+    (l) => l !== "" && !(ignoreFolders && l.startsWith("?? ") && l.endsWith("/")),
+  );
 
 /** A tracked file split into its committed text and the rows appended after it. */
 type Appended = { committed: string; rows: string };
@@ -537,12 +552,9 @@ function journalRowsAppended(wt: string, statusFile: string): Map<string, Append
     [path.relative(wt, statusFile), (row) => row["type"] === "engine-call"],
     [APPEND_LEDGERS.friction.file, (row) => row["kind"] === "friction"],
   ]);
-  const changed = (
-    git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-    ""
-  )
-    .split("\n")
-    .filter((l) => l !== "");
+  const changed = leftoverStatus(wt)
+    // A nested git repository folder setup left in place is not a change here.
+    .filter((l) => l !== "" && !(l.startsWith("?? ") && l.endsWith("/")));
   if (changed.length === 0) return null;
   const out = new Map<string, Appended>();
   for (const line of changed) {
@@ -618,6 +630,411 @@ export function droppedLogsDir(root: string, fid: string): string {
   );
 }
 
+/** The feature's outbox folder for edits set aside on a resume: `set-aside/{time}/`. */
+export function setAsideDir(root: string, fid: string): string {
+  return path.join(
+    path.dirname(ownershipMarker(root, fid)),
+    "set-aside",
+    new Date().toISOString().replace(/[:.]/g, "-"),
+  );
+}
+
+/** `git --literal-pathspecs <args>` in `cwd`, raw stdout bytes; `input` goes to stdin, `env` adds vars. */
+function gitRaw(
+  cwd: string,
+  args: string[],
+  input?: Buffer | string,
+  env: Record<string, string> = {},
+  literalPathspecs = true,
+) {
+  const res = spawnSync("git", literalPathspecs ? ["--literal-pathspecs", ...args] : args, {
+    cwd,
+    env: { ...gitEnv(), ...env },
+    input,
+    maxBuffer: 1 << 29,
+  });
+  return {
+    ok: !res.error && res.status === 0,
+    status: res.status,
+    stdout: res.stdout ?? Buffer.alloc(0),
+    stderr: `${res.error ? `${res.error.message} ` : ""}${(res.stderr ?? "").toString().trim()}`,
+  };
+}
+
+/** Whether `rel` belongs to the run's record: its log folder, plan, design or a ledger file. */
+function isRunRecord(rel: string, fid: string): boolean {
+  const id = fid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+  return (
+    new RegExp(`^docs/plans/[^/]+/(logs/${id}/|${id}-(plan|design)\\.md$)`).test(rel) ||
+    Object.values(APPEND_LEDGERS).some((l) => l.file === rel)
+  );
+}
+
+/** Find a directory entry a file restore would overwrite without saving. */
+function unsavedDescendant(wt: string, rel: string, paths: Set<string>): string | undefined {
+  const entries = fs.readdirSync(path.join(wt, rel), { withFileTypes: true });
+  if (entries.length === 0) return rel;
+  for (const entry of entries) {
+    const child = `${rel}/${entry.name}`;
+    if (entry.name === ".git") return child;
+    if (entry.isDirectory()) {
+      const missing = unsavedDescendant(wt, child, paths);
+      if (missing) return missing;
+    } else if (!paths.has(child)) return child;
+  }
+  return undefined;
+}
+
+/** The first absent directory entry, even when the filesystem resolves a case alias. */
+function missingSpelling(
+  wt: string,
+  rel: string,
+  entries: Map<string, Set<string>>,
+): string | undefined {
+  let dir = wt;
+  for (const name of rel.split("/")) {
+    let names = entries.get(dir);
+    if (!names) {
+      // A deleted tracked path may now sit below a regular file.
+      if (dir !== wt && !fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return;
+      names = new Set(fs.readdirSync(dir).map((entry) => entry.normalize("NFC")));
+      entries.set(dir, names);
+    }
+    if (!names.has(name.normalize("NFC"))) return path.join(dir, name);
+    dir = path.join(dir, name);
+  }
+}
+
+/** Check recovered bytes using the index's attributes in an empty worktree. */
+function verifyRecoveredFiles(
+  wt: string,
+  files: string[],
+  dir: string,
+  env: Record<string, string>,
+): string | undefined {
+  if (files.length === 0) return;
+  fs.mkdirSync(dir, { recursive: true });
+  const checkout = gitRaw(
+    dir,
+    ["checkout-index", "-z", "--stdin"],
+    files.map((rel) => `${rel}\0`).join(""),
+    { ...env, GIT_WORK_TREE: dir },
+  );
+  if (!checkout.ok) return `could not verify file contents: ${checkout.stderr}`;
+  return compareRecoveredFiles(wt, files, dir);
+}
+
+function compareRecoveredFiles(wt: string, files: string[], dir: string): string | undefined {
+  for (const rel of files) {
+    if (!fs.readFileSync(path.join(dir, rel)).equals(fs.readFileSync(path.join(wt, rel))))
+      return `Git would change the original bytes of ${rel} on recovery`;
+  }
+  return undefined;
+}
+
+/** Replay the patch with the same index, checkout configuration and commands as the header. */
+function verifyDetachedRecovery(
+  wt: string,
+  base: string,
+  preview: string,
+  payload: Buffer,
+  files: string[],
+  submodules: Map<string, string>,
+): string | undefined {
+  const root = mainCheckoutRoot(wt);
+  if (!root) return "could not locate the main checkout for recovery";
+  const created = gitRaw(root, ["worktree", "add", "--detach", "--no-checkout", preview, base]);
+  if (!created.ok) return `could not create the recovery worktree: ${created.stderr}`;
+  try {
+    const read = gitRaw(preview, ["read-tree", "HEAD"]);
+    if (!read.ok) return `could not load the recovery commit: ${read.stderr}`;
+    const applied = gitRaw(preview, ["apply", "--cached", "--whitespace=nowarn", "-"], payload);
+    if (!applied.ok) return `the patch does not apply on ${base}: ${applied.stderr}`;
+    const checkout = gitRaw(preview, ["checkout-index", "--all"]);
+    if (!checkout.ok) return `could not check out the recovery index: ${checkout.stderr}`;
+    for (const [rel, commit] of submodules) {
+      const current = git(path.join(wt, rel), ["rev-parse", "HEAD"]);
+      if (current === commit) {
+        submodules.delete(rel);
+        continue;
+      }
+      if (!current || git(preview, ["rev-parse", "--verify", `:0:${rel}`]) !== current)
+        return `the patch does not recover the checked-out commit of ${rel}`;
+    }
+    return compareRecoveredFiles(wt, files, preview);
+  } finally {
+    const removed = gitRaw(root, ["worktree", "remove", "--force", "--", preview]);
+    if (!removed.ok) throw new Error(`could not remove the recovery worktree: ${removed.stderr}`);
+  }
+}
+
+/**
+ * Save `paths` (changed tracked files, deletions and untracked files) as one binary patch
+ * `{dir}/leftovers.patch` (mode 0600), check it applies on `HEAD`, then put each path
+ * back: tracked ones at `HEAD`, untracked ones removed by path. A failure before the
+ * tree is touched returns the reason and leaves the tree as found.
+ */
+function setAside(
+  wt: string,
+  paths: string[],
+  dir: string,
+): { patch: string } | { error: string; patch?: string } {
+  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
+  const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
+  try {
+    const base = git(wt, ["rev-parse", "HEAD"]);
+    const gitDir = git(wt, ["rev-parse", "--absolute-git-dir"]);
+    if (!base || !gitDir)
+      return { error: "could not locate the git directory and recovery commit" };
+    const replayEnv = { ...env, GIT_DIR: gitDir };
+    const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+    if (!read.ok) return { error: `could not read HEAD: ${read.stderr}` };
+    const listing = gitRaw(wt, ["ls-tree", "-r", "-z", "HEAD"]);
+    if (!listing.ok) return { error: `could not list HEAD: ${listing.stderr}` };
+    const held = new Map<string, string>();
+    for (const entry of listing.stdout.toString().split("\0").filter(Boolean)) {
+      const tab = entry.indexOf("\t");
+      held.set(entry.slice(tab + 1), entry.slice(0, tab));
+    }
+    const selected = new Set(paths);
+    const replacements = new Set<string>();
+    const submodules = new Map<string, string>();
+    const regular: string[] = [];
+    const names = new Map<string, Set<string>>();
+    const checkedDirectories = new Set<string>();
+    const aliases: string[] = [];
+    const toAdd: string[] = [];
+    for (const rel of paths) {
+      const header = held.get(rel);
+      const stat = fs.lstatSync(path.join(wt, rel), { throwIfNoEntry: false });
+      const missing = stat || header ? missingSpelling(wt, rel, names) : undefined;
+      if (
+        missing &&
+        missing !== path.join(wt, rel) &&
+        !checkedDirectories.has(missing) &&
+        fs.lstatSync(missing, { throwIfNoEntry: false })?.isDirectory()
+      ) {
+        const actual = path
+          .relative(fs.realpathSync.native(wt), fs.realpathSync.native(missing))
+          .split(path.sep)
+          .join("/");
+        const preserved = unsavedDescendant(wt, actual, selected);
+        if (preserved)
+          return {
+            error: `restoring the directory spelling for ${rel} would move ${preserved} outside the patch`,
+          };
+        checkedDirectories.add(missing);
+      }
+      if (stat && missing) {
+        if (header) aliases.push(rel);
+        continue;
+      }
+      if (header || stat) toAdd.push(rel);
+      if (stat?.isFile()) regular.push(rel);
+      if (!stat?.isDirectory()) continue;
+      if (!header) return { error: `cannot set aside the newly staged directory ${rel} as a file` };
+      if (header.startsWith("160000 commit ")) {
+        if (fs.existsSync(path.join(wt, rel, ".git")))
+          submodules.set(rel, header.slice("160000 commit ".length));
+        continue;
+      }
+      const unsaved = unsavedDescendant(wt, rel, selected);
+      if (unsaved)
+        return { error: `restoring ${rel} would overwrite ${unsaved} outside the patch` };
+      replacements.add(rel);
+    }
+    if (aliases.length > 0) {
+      const removed = gitRaw(
+        wt,
+        ["update-index", "--force-remove", "-z", "--stdin"],
+        aliases.map((rel) => `${rel}\0`).join(""),
+        env,
+      );
+      if (!removed.ok) return { error: `could not stage renamed paths: ${removed.stderr}` };
+    }
+    const list = Buffer.from(toAdd.map((p) => `${p}\0`).join(""));
+    // An empty pathspec file under -A means "the whole tree": add only a non-empty list.
+    const added =
+      list.length === 0
+        ? { ok: true as const, stderr: "" }
+        : gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
+    if (!added.ok) return { error: `could not stage the edits: ${added.stderr}` };
+    // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
+    // snapshot above: take their index entries into the scratch index, so the patch
+    // keeps them.
+    const changedList = gitRaw(
+      wt,
+      [
+        "diff-index",
+        "--cached",
+        "-z",
+        "--name-only",
+        "--no-renames",
+        "--ignore-submodules=none",
+        "HEAD",
+      ],
+      undefined,
+      env,
+    );
+    if (!changedList.ok) return { error: `could not list the edits: ${changedList.stderr}` };
+    const wtChanged = new Set(changedList.stdout.toString().split("\0"));
+    const indexOnly = paths.filter((p) => !wtChanged.has(p));
+    if (indexOnly.length > 0) {
+      const error = verifyRecoveredFiles(
+        wt,
+        regular.filter((p) => !wtChanged.has(p)),
+        path.join(scratch, "before-staged"),
+        replayEnv,
+      );
+      if (error) return { error };
+      const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
+      if (!staged.ok) return { error: `could not read the index: ${staged.stderr}` };
+      const have = new Map<string, string>();
+      for (const e of staged.stdout.toString().split("\0")) {
+        const m = /^(\d+) ([0-9a-f]+) 0\t(.*)$/s.exec(e);
+        if (m) have.set(m[3] as string, `${m[1]} ${m[2]}\t${m[3]}\0`);
+      }
+      const zero = "0".repeat(40);
+      const info = indexOnly.map((p) => have.get(p) ?? `0 ${zero}\t${p}\0`).join("");
+      const upd = gitRaw(wt, ["update-index", "-z", "--index-info"], info, env);
+      if (!upd.ok) return { error: `could not read the staged edits: ${upd.stderr}` };
+    }
+    const diff = gitRaw(
+      wt,
+      [
+        "diff-index",
+        "--cached",
+        "--binary",
+        "-p",
+        "--no-renames",
+        "--no-ext-diff",
+        "--no-textconv",
+        "--no-color",
+        "--submodule=short",
+        "--ignore-submodules=none",
+        "HEAD",
+      ],
+      undefined,
+      env,
+    );
+    if (!diff.ok) return { error: `could not build the patch: ${diff.stderr}` };
+    if (diff.stdout.length === 0) return { error: "the selected changes produced an empty patch" };
+    const instructions = [
+      "# Recover from the main checkout with recovery set to a new directory and patch to this file's absolute path.",
+      `# git worktree add --detach --no-checkout "$recovery" ${base}`,
+      '# git -C "$recovery" read-tree HEAD',
+      '# git -C "$recovery" apply --cached --whitespace=nowarn "$patch"',
+      '# git -C "$recovery" checkout-index --all',
+      "",
+    ].join("\n");
+    const payload = Buffer.concat([Buffer.from(instructions), diff.stdout]);
+    const error = verifyDetachedRecovery(
+      wt,
+      base,
+      path.join(scratch, "recovered"),
+      payload,
+      regular.filter((p) => wtChanged.has(p)),
+      submodules,
+    );
+    if (error) return { error };
+    const patch = path.join(dir, "leftovers.patch");
+    try {
+      fs.mkdirSync(dir, { recursive: true });
+      fs.writeFileSync(patch, payload, { mode: 0o600 });
+      if (!fs.readFileSync(patch).equals(payload))
+        return { error: `${patch} reads back differently` };
+    } catch (e) {
+      return { error: `could not write ${patch}: ${(e as Error).message}` };
+    }
+    const removedRules = new Map<string, string>();
+    const remove = (rel: string, rememberRule = false) => {
+      const drop = gitRaw(wt, ["rm", "--cached", "-q", "-f", "--ignore-unmatch", "--", rel]);
+      if (!drop.ok) throw new Error(`${rel} could not be unstaged: ${drop.stderr}`);
+      const file = path.join(wt, rel);
+      const hadRule = rememberRule && fs.lstatSync(file, { throwIfNoEntry: false });
+      const backup = path.join(scratch, `rule-${removedRules.size}`);
+      if (hadRule) fs.cpSync(file, backup, { verbatimSymlinks: true });
+      fs.rmSync(file, { force: true });
+      if (hadRule) removedRules.set(file, backup);
+      for (
+        let d = path.dirname(path.join(wt, rel));
+        d !== wt && d.startsWith(wt);
+        d = path.dirname(d)
+      ) {
+        if (!fs.existsSync(d) || fs.readdirSync(d).length > 0) break;
+        fs.rmdirSync(d);
+      }
+    };
+    try {
+      for (const [rel, commit] of submodules) {
+        const sub = path.join(wt, rel);
+        const back = gitRaw(sub, [
+          "checkout",
+          "--detach",
+          "--no-overwrite-ignore",
+          "--no-recurse-submodules",
+          commit,
+        ]);
+        if (!back.ok) throw new Error(`could not restore submodule ${rel}: ${back.stderr}`);
+      }
+      const ignoreFiles: string[] = [];
+      for (const rel of paths.filter((p) => !held.has(p))) {
+        if (
+          path.basename(rel) === ".gitignore" &&
+          ![...replacements].some((p) => rel.startsWith(`${p}/`))
+        )
+          ignoreFiles.push(rel);
+        else remove(rel);
+      }
+      for (const rel of replacements) {
+        const folder = path.join(wt, rel);
+        if (fs.existsSync(folder)) fs.rmdirSync(folder);
+      }
+      const tracked = paths.filter((p) => held.has(p));
+      if (tracked.length > 0) {
+        const back = gitRaw(
+          wt,
+          [
+            "restore",
+            "--source=HEAD",
+            "--staged",
+            "--worktree",
+            "--no-recurse-submodules",
+            "--pathspec-from-file=-",
+            "--pathspec-file-nul",
+          ],
+          Buffer.from(tracked.map((p) => `${p}\0`).join("")),
+        );
+        if (!back.ok) throw new Error(`could not restore tracked paths: ${back.stderr}`);
+      }
+      for (const rel of ignoreFiles) remove(rel, true);
+    } catch (e) {
+      // Reinstall removed ignore rules before a retry can enumerate newly visible files.
+      const ruleErrors: string[] = [];
+      for (const [file, backup] of removedRules) {
+        try {
+          fs.mkdirSync(path.dirname(file), { recursive: true });
+          fs.cpSync(backup, file, { verbatimSymlinks: true, force: false, errorOnExist: true });
+        } catch (restoreError) {
+          ruleErrors.push(`could not restore ${file}: ${(restoreError as Error).message}`);
+        }
+      }
+      return {
+        patch,
+        error: [
+          `${patch} is written but the tree could not be cleaned: ${(e as Error).message}`,
+          ...ruleErrors,
+        ].join("; "),
+      };
+    }
+    return { patch };
+  } catch (e) {
+    return { error: `could not prepare the set-aside: ${(e as Error).message}` };
+  } finally {
+    fs.rmSync(scratch, { recursive: true, force: true });
+  }
+}
+
 /** Write `content` to `{keepDir}/{rel}`, never deleted by bkit; returns the kept path. */
 export function keepAside(keepDir: string, rel: string, content: Buffer): string {
   const kept = path.join(keepDir, rel);
@@ -626,11 +1043,177 @@ export function keepAside(keepDir: string, rel: string, content: Buffer): string
   return kept;
 }
 
+/** Ask Git which currently ignored files would become visible if each untracked rule file went away. */
+function protectiveIgnoreFiles(
+  wt: string,
+  outside: string[],
+  untracked: string[],
+  landedLogs: Set<string>,
+): Set<string> {
+  const keep = new Set<string>();
+  const others = new Set(untracked);
+  const changedRules = outside.filter((rel) => path.posix.basename(rel) === ".gitignore");
+  const newRules = changedRules.filter(
+    (rel) => others.has(rel) && fs.lstatSync(path.join(wt, rel)).isFile(),
+  );
+  if (newRules.length === 0) return keep;
+  const head = gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...changedRules]);
+  if (!head.ok) throw new Error(`could not list committed ignore rules: ${head.stderr}`);
+  const committed = new Set(head.stdout.toString().split("\0").filter(Boolean));
+  const candidates = newRules.filter((rel) => !committed.has(rel));
# 416 more lines of .bkit/core/engine/commands/workflow/worktrees.ts not shown

### .bkit/core/engine/commands/workflow/workflows.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index ef79eddbf..6a5c66ab4 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -378,9 +378,26 @@ describe("bkit workflows start", () => {
     it("writes none outside Claude Code", async () => {
       const cwd = repo();
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       await run(cwd, wf("start", "build"));
       expect(sessions(cwd)).toEqual([]);
     });
+
+    it("writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set", async () => {
+      const cwd = repo();
+      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", A);
+      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
+      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(sessions(cwd)).toEqual([
+        expect.objectContaining({
+          workflow: "build",
+          platform: "antigravity",
+          session: chatFingerprint("antigravity", A),
+        }),
+      ]);
+      expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
+    });
   });
 
   it("opens the next run after a finished one, and after another workflow's run", async () => {
@@ -1769,9 +1786,10 @@ describe("bkit workflows close", () => {
   const writtenOutcome = (cwd: string) => statsOf(cwd).find((x) => x.kind === "outcome");
   const NO_LINES = { added: 0, deleted: 0, files: 0 };
 
-  // A close reads the running Claude Code session's transcripts: tests run inside one.
+  // A close reads the running Claude Code or Antigravity session's transcripts: tests may run inside one.
   beforeEach(() => {
     vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
   });
   afterEach(() => {
     vi.unstubAllEnvs();
@@ -1818,6 +1836,7 @@ describe("bkit workflows close", () => {
     it("counts subagents of an earlier chat the run's session rows name", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       const cwd = closable();
       fs.appendFileSync(
         statusOf(cwd),
@@ -1841,10 +1860,58 @@ describe("bkit workflows close", () => {
     it("records no context block, and still closes, outside a Claude Code session", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
       const cwd = closable();
       expect((await run(cwd, wf("close", "build"))).code).toBe(0);
       expect(writtenOutcome(cwd)).not.toHaveProperty("context");
     });
+
+    it("records orchestrator context peak from the closing Antigravity 2.0 session", async () => {
+      const appDataDir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
+      );
+      dirs.push(appDataDir);
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
+      const cwd = repo();
+      const started = await run(cwd, wf("start", "build"));
+      expect(started.code).toBe(0);
+      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
+      fs.mkdirSync(logDir, { recursive: true });
+      fs.writeFileSync(
+        path.join(logDir, "transcript.jsonl"),
+        jsonl([
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: started.json.row.at,
+            input_tokens: 100,
+            cache_read_tokens: 25,
+            output_tokens: 10,
+          },
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: started.json.row.at,
+            input_tokens: 200,
+            cache_read_tokens: 50,
+            output_tokens: 15,
+          },
+        ]),
+      );
+      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
+      const outcome = writtenOutcome(cwd);
+      expect(outcome?.context).toEqual({
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 250, runs: 1 } },
+      });
+      expect(validate(outcome)).toEqual({ ok: true });
+      expect(rows(statusOf(cwd)).filter((x) => x.type === "session")).toEqual([
+        expect.objectContaining({
+          workflow: "build",
+          platform: "antigravity",
+          session: chatFingerprint("antigravity", SID),
+        }),
+      ]);
+    });
   });
 
   it("writes workflow-done and schema-valid counter + outcome rows", async () => {
@@ -2430,21 +2497,38 @@ const startedThenFailed = (workflow: string, start: number) =>
     { type: "workflow-failed", workflow, at: new Date(start + 500).toISOString() },
   ]);
 
+/** What a `ghStub` does beyond its default: an open PR throughout, `pr create` and `pr merge` succeeding. */
+type GhOptions = {
+  /** `pr list` answers `[]` until `pr create` has run. */
+  openAfterCreate?: boolean;
+  /** `pr create` exits 1. */
+  createFails?: boolean;
+  /** `pr merge` exits 1, so the PR stays open. */
+  mergeFails?: boolean;
+};
+
 /** A gh on PATH that records its calls and answers one open PR on `head`, merging on request. */
-function ghStub(head: string, base: "dev" | "none" = "dev") {
+function ghStub(head: string, base: "dev" | "none" = "dev", options: GhOptions = {}) {
   const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gh-")));
   dirs.push(bin);
   const baseField = base === "dev" ? ',"baseRefName":"dev"' : "";
+  const open = `[{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN"${baseField},"headRefName":"${head}"}]`;
   fs.writeFileSync(
     path.join(bin, "gh"),
     [
       "#!/bin/sh",
       `echo "$*" >> "${bin}/calls"`,
       'case "$1 $2" in',
-      '  "pr create") exit 0 ;;',
-      `  "pr list") echo '[{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN"${baseField},"headRefName":"${head}"}]' ;;`,
+      options.createFails
+        ? '  "pr create") exit 1 ;;'
+        : `  "pr create") : > "${bin}/created"; exit 0 ;;`,
+      options.openAfterCreate
+        ? `  "pr list") if [ -f "${bin}/created" ]; then echo '${open}'; else echo '[]'; fi ;;`
+        : `  "pr list") echo '${open}' ;;`,
       `  "pr view") if [ -f "${bin}/merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '{"number":9,"state":"OPEN"${baseField}}'; fi ;;`,
-      `  "pr merge") : > "${bin}/merged"; exit 0 ;;`,
+      options.mergeFails
+        ? '  "pr merge") echo "merge blocked" >&2; exit 1 ;;'
+        : `  "pr merge") : > "${bin}/merged"; exit 0 ;;`,
       "esac",
       "",
     ].join("\n"),
@@ -2457,6 +2541,37 @@ function ghStub(head: string, base: "dev" | "none" = "dev") {
   return { bin, calls };
 }
 
+/**
+ * A branch an earlier attempt left on the bare `remote`: one commit on `branch` from the remote's
+ * `dev` carrying `files`, pushed from a scratch clone. Returns the tip.
+ */
+function leftBranch(
+  remote: string,
+  branch: string,
+  files: Record<string, string>,
+  links: Record<string, string> = {},
+) {
+  const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-left-")));
+  dirs.push(clone);
+  git(clone, "clone", "-q", remote, ".");
+  git(clone, "config", "user.email", "t@t");
+  git(clone, "config", "user.name", "t");
+  git(clone, "checkout", "-q", "-b", branch, "origin/dev");
+  for (const [rel, body] of Object.entries(files)) write(clone, rel, body);
+  for (const [rel, target] of Object.entries(links)) {
+    fs.mkdirSync(path.dirname(path.join(clone, rel)), { recursive: true });
+    fs.symlinkSync(target, path.join(clone, rel));
+  }
+  git(clone, "add", "-A");
+  git(clone, "commit", "-qm", "chore: an earlier attempt's record [skip ci]");
+  git(clone, "push", "-q", "origin", `HEAD:refs/heads/${branch}`);
+  return git(clone, "rev-parse", "HEAD");
+}
+
+/** A pre-receive hook that refuses only pushes to dev. */
+const DEV_ONLY_HOOK =
+  '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n';
+
 async function withGhOnPath<T>(bin: string, fn: () => Promise<T>): Promise<T> {
   const saved = process.env.PATH;
   process.env.PATH = `${bin}${path.delimiter}${saved ?? ""}`;
@@ -2467,6 +2582,22 @@ async function withGhOnPath<T>(bin: string, fn: () => Promise<T>): Promise<T> {
   }
 }
 
+/** A gh on PATH running `body` (a `case "$1 $2"` arm list); records its calls in `{bin}/calls`. */
+function rawGh(body: string[]) {
+  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gh-")));
+  dirs.push(bin);
+  fs.writeFileSync(
+    path.join(bin, "gh"),
+    ["#!/bin/sh", `echo "$*" >> "${bin}/calls"`, 'case "$1 $2" in', ...body, "esac", ""].join("\n"),
+    { mode: 0o755 },
+  );
+  const calls = () =>
+    fs.existsSync(path.join(bin, "calls"))
+      ? fs.readFileSync(path.join(bin, "calls"), "utf-8").trim().split("\n")
+      : [];
+  return { bin, calls };
+}
+
 describe("bkit workflows handover", () => {
   function withRemote() {
     const cwd = repo();
@@ -2699,6 +2830,614 @@ describe("bkit workflows handover", () => {
     expect(create[0]).not.toContain("ship DONE");
   });
 
+  /** A remote whose dev refuses pushes, after `prepare` ran against it while dev still took them. */
+  function refusedAfter(prepare: (remote: string) => void) {
+    const s = withDevRemote();
+    prepare(s.remote);
+    fs.writeFileSync(path.join(s.remote, "hooks", "pre-receive"), DEV_ONLY_HOOK, { mode: 0o755 });
+    return s;
+  }
+  const flush = (wt: string, ...extra: string[]) =>
+    run(wt, wf("handover", "ship", `--month=${M}`, "--flush", ...extra));
+  const branchRows = (remote: string, branch: string) =>
+    git(remote, "show", `${branch}:${REL}/status.jsonl`)
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+  const isAncestor = (remote: string, a: string, b: string) =>
+    spawnSync("git", ["merge-base", "--is-ancestor", a, b], { cwd: remote }).status === 0;
+  const earlier = {
+    [`${REL}/status.jsonl`]: jsonl([
+      { type: "workflow-failed", workflow: "ship", note: "earlier" },
+    ]),
+    [`${REL}/ship-earlier.md`]: "# Earlier record\n",
+  };
+
+  it("--flush refused by dev twice for one FID publishes the second record through a PR", async () => {
+    const { remote, wt } = devOnlyRefused();
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true, mergeFails: true });
+    const first = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(first.code).toBe(0);
+    const firstTip = git(remote, "rev-parse", `ship-failed/${FID}`);
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-failed", workflow: "ship", note: "second" }]),
+    );
+    const second = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(second.code, second.err).toBe(0);
+    expect(second.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
+    const tip = git(remote, "rev-parse", `ship-failed/${FID}`);
+    expect(tip).not.toBe(firstTip);
+    expect(isAncestor(remote, firstTip, tip)).toBe(true);
+    // The first record's row (no note) and the second's both sit on the branch.
+    expect(branchRows(remote, `ship-failed/${FID}`).map((r) => r.note)).toEqual(
+      expect.arrayContaining([undefined, "second"]),
+    );
+    expect(gh.calls().filter((c) => c.startsWith("pr create"))).toHaveLength(1);
+  });
+
+  it("--flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch", async () => {
+    const { remote, wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
+    );
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code, r.err).toBe(0);
+    const create = gh.calls().filter((c) => c.startsWith("pr create"));
+    expect(create).toHaveLength(1);
+    expect(create[0]).toContain(`--head ship-failed/${FID}`);
+    expect(git(remote, "show", `ship-failed/${FID}:${REL}/ship-earlier.md`)).toBe(
+      "# Earlier record",
+    );
+    const notes = branchRows(remote, `ship-failed/${FID}`).map((x) => x.note);
+    expect(notes).toEqual(expect.arrayContaining(["earlier", "new"]));
+  });
+
+  it("--flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record", async () => {
+    const { remote, wt } = refusedAfter((rm) => {
+      leftBranch(rm, `ship-failed/${FID}`, earlier);
+      // The same change reaches dev as a separate commit, as a squash merge leaves it.
+      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-sq-")));
+      dirs.push(clone);
+      git(clone, "clone", "-q", rm, ".");
+      git(clone, "config", "user.email", "t@t");
+      git(clone, "config", "user.name", "t");
+      git(clone, "checkout", "-q", "dev");
+      for (const [rel, body] of Object.entries(earlier)) write(clone, rel, body);
+      git(clone, "add", "-A");
+      git(clone, "commit", "-qm", "chore: squash of the earlier record");
+      git(clone, "push", "-q", "origin", "dev");
+    });
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
+    );
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code, r.err).toBe(0);
+    const diff = git(remote, "diff", "dev", `ship-failed/${FID}`, "--name-only").split("\n");
+    expect(diff).toContain(`${REL}/status.jsonl`);
+    expect(diff).not.toContain(`${REL}/ship-earlier.md`);
+  });
+
+  it("--flush refused by dev does not merge a leftover tip that changes code", async () => {
+    let tip = "";
+    const { remote, wt } = refusedAfter((rm) => {
+      tip = leftBranch(rm, `ship-failed/${FID}`, { ...earlier, "src/app.ts": "export {};\n" });
+    });
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]),
+    );
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(`ship-failed/${FID}`);
+    expect(r.err).toContain("src/app.ts");
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+  });
+
+  it("--flush refused by dev with gh pr create failing names the pushed ship-failed branch", async () => {
+    const { remote, wt } = devOnlyRefused();
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { createFails: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(git(remote, "rev-parse", "--verify", `ship-failed/${FID}`)).toMatch(/^[0-9a-f]{40}$/);
+    expect(r.err).toContain(`pr create failed for ship-failed/${FID}`);
+  });
+
+  it("--flush refused by dev links the handover comment at the pushed commit when the PR did not merge", async () => {
+    const { remote, wt } = devOnlyRefused();
+    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt, "--owner-repo=o/r"));
+    expect(r.json).toMatchObject({ pushed: true, ref: `ship-failed/${FID}` });
+    const tip = git(remote, "rev-parse", `ship-failed/${FID}`);
+    expect(r.json.comment).toContain(`/blob/${tip}/`);
+    expect(r.json.comment).not.toContain("/blob/ship-failed/");
+  });
+
+  it("--flush refused by dev keeps the unmerged handover link readable after the branch is deleted", async () => {
+    const { remote, wt } = devOnlyRefused();
+    write(wt, `${REL}/ship-handover.md`, "# Handover\n");
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt, "--owner-repo=o/r"));
+    const sha = /\/blob\/([0-9a-f]{40})\//.exec(String(r.json.comment))?.[1];
+    expect(sha).toBeDefined();
+    git(remote, "update-ref", "-d", `refs/heads/ship-failed/${FID}`);
+    const read = spawnSync("git", ["cat-file", "-e", `${sha}:${REL}/ship-handover.md`], {
+      cwd: remote,
+    });
+    expect(read.status).toBe(0);
+  });
+
+  const newRecordRow = () => jsonl([{ type: "workflow-failed", workflow: "ship", note: "new" }]);
+
+  it("--flush refused by dev does not merge a leftover tip that adds a symlinked ledger", async () => {
+    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-out-")));
+    dirs.push(outside);
+    const planted = path.join(outside, "planted");
+    let tip = "";
+    const { remote, wt } = refusedAfter((rm) => {
+      tip = leftBranch(rm, `ship-failed/${FID}`, earlier, { [`${REL}/evil.jsonl`]: planted });
+    });
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(`ship-failed/${FID}`);
+    expect(r.err).toContain("evil.jsonl");
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+    expect(fs.existsSync(planted)).toBe(false);
+  });
+
+  it("--flush refused by dev with a fork PR on the ship-failed branch name opens its own PR", async () => {
+    const { wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const head = `ship-failed/${FID}`;
+    const pr = (n: number, cross: boolean) =>
+      `{"number":${n},"url":"https://github.com/o/r/pull/${n}","state":"OPEN","baseRefName":"dev","headRefName":"${head}","headRefOid":"${"0".repeat(40)}","isCrossRepository":${cross}}`;
+    const gh = rawGh([
+      `  "pr create") : > "$0.created"; exit 0 ;;`,
+      `  "pr list") if [ -f "$0.created" ]; then echo '[${pr(7, true)},${pr(9, false)}]'; else echo '[${pr(7, true)}]'; fi ;;`,
+      `  "pr view") if [ -f "$0.merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '${pr(9, false)}'; fi ;;`,
+      `  "pr merge") : > "$0.merged"; exit 0 ;;`,
+    ]);
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code, r.err).toBe(0);
+    const create = gh.calls().filter((c) => c.startsWith("pr create"));
+    expect(create).toHaveLength(1);
+    expect(create[0]).toContain(`--head ${head}`);
+    expect(gh.calls().some((c) => c.startsWith("pr merge 7"))).toBe(false);
+  });
+
+  it("--flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head", async () => {
+    const { remote, wt } = refusedAfter((rm) => leftBranch(rm, `ship-failed/${FID}`, earlier));
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { mergeFails: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code, r.err).toBe(0);
+    expect(git(remote, "log", "-1", "--format=%s", `ship-failed/${FID}`)).toBe(
+      "chore(12-export-csv): ship FAILED bkit [skip ci]",
+    );
+  });
+
+  it("--flush refused by dev does not merge a leftover tip that adds a skill", async () => {
+    let tip = "";
+    const { remote, wt } = refusedAfter((rm) => {
+      tip = leftBranch(rm, `ship-failed/${FID}`, {
+        ...earlier,
+        ".claude/skills/probe/SKILL.md": "# probe\n",
+      });
+    });
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(`ship-failed/${FID}`);
+    expect(r.err).toContain(".claude/skills/probe/SKILL.md");
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+  });
+
+  it("--flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl", async () => {
+    let tip = "";
+    const { remote, wt } = refusedAfter((rm) => {
+      tip = leftBranch(rm, `ship-failed/${FID}`, {
+        ...earlier,
+        ".bkit/issues.jsonl": jsonl([{ type: "SHIPPED", fid: FID, note: "planted" }]),
+      });
+    });
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(".bkit/issues.jsonl");
+    // The branch stays at the leftover tip: the new record is not merged onto it.
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+    expect(git(remote, "show", `dev:.bkit/issues.jsonl`)).not.toContain("planted");
+  });
+
+  it("--flush refused by dev runs the landing gate on a merged leftover tip", async () => {
+    let tip = "";
+    const { remote, wt } = refusedAfter((rm) => {
+      // dev declares the min gate: it fails when the run's log folder holds a poison.md.
+      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gate-")));
+      dirs.push(clone);
+      git(clone, "clone", "-q", rm, ".");
+      git(clone, "config", "user.email", "t@t");
+      git(clone, "config", "user.name", "t");
+      git(clone, "checkout", "-q", "dev");
+      write(
+        clone,
+        "package.json",
+        JSON.stringify({ name: "t", scripts: { "bkit:gate:min": `test ! -e ${REL}/poison.md` } }),
+      );
+      git(clone, "add", "-A");
+      git(clone, "commit", "-qm", "chore: declare the min gate");
+      git(clone, "push", "-q", "origin", "dev");
+      tip = leftBranch(rm, `ship-failed/${FID}`, { ...earlier, [`${REL}/poison.md`]: "poison\n" });
+    });
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(`ship-failed/${FID}`);
+    expect(r.err).toContain("bkit:gate:min");
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+    expect(gh.calls().some((c) => c.startsWith("pr create"))).toBe(false);
+  });
+
+  it("--flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder", async () => {
+    let tip = "";
+    const deeper = `docs/plans/x/y/logs/${FID}`;
+    const { remote, wt } = refusedAfter((rm) => {
+      tip = leftBranch(rm, `ship-failed/${FID}`, {
+        ...earlier,
+        [`${deeper}/.prettierrc.mjs`]: "export default {};\n",
+        [`${deeper}/a.md`]: "# a\n",
+      });
+    });
+    write(wt, `${REL}/status.jsonl`, newRecordRow());
+    const gh = ghStub(`ship-failed/${FID}`, "dev", { openAfterCreate: true });
+    const r = await withGhOnPath(gh.bin, () => flush(wt));
+    expect(r.code).toBe(10);
+    expect(r.err).toContain(`ship-failed/${FID}`);
+    expect(r.err).toContain(`${deeper}/.prettierrc.mjs`);
+    expect(git(remote, "rev-parse", `ship-failed/${FID}`)).toBe(tip);
+  });
+
# 381 more lines of .bkit/core/engine/commands/workflow/workflows.test.ts not shown

### .bkit/core/engine/install/write.test.ts
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 22e1696f7..ea0da9e26 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -258,6 +258,279 @@ describe("writeTier2 — retired Antigravity drivers (docs/migrations.md)", () =
       warn.mockRestore();
     });
   }
+
+  const STALE_READGUARD_HASH = "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9";
+  const V520_READGUARD_HASH = "a8923b16f703bbdf103024a572a64b2ed086e1aa3421d4af46c4e1a6eab8bcad";
+  const PRE_1114_RULES_HASH = "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f";
+
+  const STALE_READGUARD_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Twin of `.claude/hooks/bkit-readguard.cjs`, same stdout shape as bkit's other\n" +
+    "// Antigravity hooks. Reads arrive as `view_file` (`AbsolutePath`, optional `StartLine` /\n" +
+    "// `EndLine`) and shell as `run_command` (`CommandLine`); the adapter accepts both the\n" +
+    "// `tool_name` / `tool_input` envelope and the documented `toolCall: { name, args }` one.\n" +
+    "// When an agent re-reads a line range of a file it already read in this conversation,\n" +
+    "// and the file has not changed since, it injects a note so the agent uses the earlier\n" +
+    "// output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`, `head` / `tail`\n" +
+    "// with a line count.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
+    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
+    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
+    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY ONLY: emits `additionalContext`, never blocks.\n" +
+    "//   - FAIL OPEN: one top-level catch swallows every error and exits 0.\n" +
+    "//   - PER SESSION: Antigravity's payload carries no agent id.\n" +
+    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
+    "//\n" +
+    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(payload) {\n" +
+    "  process.stdout.write(JSON.stringify({ hookSpecificOutput: payload }));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (raw.trim()) {\n" +
+    "    const context = bkitReadguard(JSON.parse(raw));\n" +
+    '    if (context) emit({ hookEventName: "PreToolUse", additionalContext: context });\n' +
+    "  }\n" +
+    "} catch {\n" +
+    "  process.exitCode = 0; // fail open — never block, never error out\n" +
+    "}\n";
+
+  const V520_READGUARD_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-readguard.cjs — bkit ReadGuard advisory hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Twin of `.claude/hooks/bkit-readguard.cjs`: same engine and payload adapter (bkit's\n" +
+    "// `core/hooks/readguard-engine.js` / `readguard-payload.js`). Reads arrive as `view_file`\n" +
+    "// (`AbsolutePath`, optional `StartLine` / `EndLine`) and shell as `run_command`\n" +
+    "// (`CommandLine`, `Cwd`). When an agent re-reads a line range of a file it already read in\n" +
+    "// this conversation, and the file has not changed since, it delivers a note so the agent\n" +
+    "// uses the earlier output. Plain shell forms only: `cat FILE`, `sed -n 'A,Bp' FILE`,\n" +
+    "// `head` / `tail` with a line count.\n" +
+    "//\n" +
+    "// Antigravity's hook contract, live-verified on the agy CLI (bkit's\n" +
+    "// `core/hooks/antigravity-hook.js`): stdin `{ conversationId, toolCall: { name, args } }`,\n" +
+    "// stdout `{ decision, reason }`, and only a `deny`'s reason reaches the model. So the note\n" +
+    "// is delivered by denying the repeat read once; the agent's retry goes through.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, PreToolUse matcher\n" +
+    "// `view_file|run_command`. Antigravity has no compaction hook, so the log is never\n" +
+    "// cleared on a summary; the note tells the agent to re-read when the earlier output is\n" +
+    "// no longer in its context. See .bkit/providers.md § ReadGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY, DELIVERED BY ONE BLOCK: a repeat read is denied once with the note; the\n" +
+    "//     identical retry is allowed.\n" +
+    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
+    "//   - PER CONVERSATION: Antigravity has no native subagents.\n" +
+    "//   - STATE: OS temp dir, GC'd after 24h. Never writes into the consumer repo.\n" +
+    "//\n" +
+    '// MODES (BKIT_READGUARD): unset → advisory [DEFAULT] | "off" → no-op.\n' +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(decision) {\n" +
+    "  process.stdout.write(JSON.stringify(decision));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  const result = raw.trim() ? bkitAntigravityReadguard(JSON.parse(raw)) : null;\n" +
+    '  emit(result ?? { decision: "allow" });\n' +
+    "} catch {\n" +
+    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
+    "}\n";
+
+  const PRE_1114_RULES_DRIVER =
+    "#!/usr/bin/env node\n" +
+    "// bkit-rules.cjs — bkit rules-read advisory PreToolUse hook (Google Antigravity).\n" +
+    "//\n" +
+    "// Antigravity has no session-start event, and its only channel to the model is a `deny`'s\n" +
+    "// reason (bkit's `core/hooks/antigravity-hook.js`). So the advisory is delivered by\n" +
+    "// denying the FIRST tool call once with the advisory as the reason; the agent's retry of\n" +
+    "// the identical call is allowed. The session is never blocked.\n" +
+    "//\n" +
+    "// bkit generates the advisory text and its once-per-session helper into this hook at\n" +
+    "// install (bkit's `core/hooks/session-rules-advisory.js`), the same source as the opencode\n" +
+    "// and Codex hooks, plus the shared envelope adapter and `adviseOnce` deny-once delivery.\n" +
+    "//\n" +
+    "// REGISTRATION: `.agents/plugins/bkit/hooks.json`, matcher\n" +
+    "// `write_to_file|replace_file_content|view_file|run_command` — the broadest PreToolUse\n" +
+    "// matcher, so the session's first call of any kind carries the advisory. See\n" +
+    "// .bkit/providers.md § GateGuard.\n" +
+    "//\n" +
+    "// CONTRACT — do not regress:\n" +
+    "//   - ADVISORY, DELIVERED BY ONE BLOCK: the first call of a session is denied with the\n" +
+    "//     advisory; the retry is allowed.\n" +
+    "//   - FAIL OPEN: one top-level catch emits a bare allow on any error.\n" +
+    "//   - ONCE PER SESSION: the rulesReadAdviceOnce() gate is keyed by `conversationId`, state\n" +
+    "//     in the OS temp dir, GC'd after 24h. A payload carrying no conversation id falls back\n" +
+    "//     to one shared bucket.\n" +
+    "//\n" +
+    "// OWNERSHIP: everything between the markers is bkit-managed and overwritten on every\n" +
+    "// `bkit install` / `bkit upgrade`. Add your own logic in the driver below the block.\n" +
+    "\n" +
+    '"use strict";\n' +
+    "\n" +
+    "// bkit:end\n" +
+    "\n" +
+    "function emit(decision) {\n" +
+    "  process.stdout.write(JSON.stringify(decision));\n" +
+    "}\n" +
+    "\n" +
+    "try {\n" +
+    '  const raw = fs.readFileSync(0, "utf-8");\n' +
+    "  if (!raw.trim()) {\n" +
+    '    emit({ decision: "allow" });\n' +
+    "  } else {\n" +
+    "    const p = fromAntigravityPayload(JSON.parse(raw));\n" +
+    "    const advisory = rulesReadAdviceOnce(p.session_id);\n" +
+    "    emit(\n" +
+    "      advisory\n" +
+    '        ? adviseOnce("rules", p.session_id, agCallSignature(p.tool_name, p.tool_input), advisory)\n' +
+    '        : { decision: "allow" },\n' +
+    "    );\n" +
+    "  }\n" +
+    "} catch {\n" +
+    '  emit({ decision: "allow" }); // fail open — never block, never error out\n' +
+    "}\n";
+
+  function seedDriver(hook: string, driver: string, root = tmpDir): string {
+    const dst = path.join(root, ".agents", "plugins", "bkit", "hooks", hook);
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    const file = driver.replace("\n// bkit:end\n", "\n// bkit:start\n// old block\n// bkit:end\n");
+    fs.writeFileSync(dst, file, "utf-8");
+    return dst;
+  }
+
+  function readDriver(filePath: string): string {
+    return driverText(fs.readFileSync(filePath, "utf-8"), "slash-comment") ?? "";
+  }
+
+  function driverSha(filePath: string): string {
+    return createHash("sha256").update(readDriver(filePath)).digest("hex");
+  }
+
+  function runTier2WithWarnings(
+    hook: string,
+    dst: string,
+    dryRun = false,
+  ): { warned: string; ws: WriteSet } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const ws = makeWriteSet();
+    writeTier2(path.join(HOOKS_SRC, hook), dst, TOKENS, "slash-comment", dryRun, ws);
+    const warned = warn.mock.calls.flat().join("\n");
+    warn.mockRestore();
+    return { warned, ws };
+  }
+
+  it("replaces unedited retired antigravity readguard and rules drivers", () => {
+    const readguardDst = seedDriver("bkit-readguard.cjs", STALE_READGUARD_DRIVER);
+    expect(driverSha(readguardDst)).toBe(STALE_READGUARD_HASH);
+    const readguardBefore = fs.readFileSync(readguardDst, "utf-8");
+
+    const dryReadguard = runTier2WithWarnings("bkit-readguard.cjs", readguardDst, true);
+    expect(fs.readFileSync(readguardDst, "utf-8")).toBe(readguardBefore);
+    expect(dryReadguard.ws.writes).toEqual([{ path: readguardDst, action: "write" }]);
+
+    const realReadguard = runTier2WithWarnings("bkit-readguard.cjs", readguardDst, false);
+    const afterReadguard = fs.readFileSync(readguardDst, "utf-8");
+    expect(realReadguard.ws.writes).toEqual([{ path: readguardDst, action: "write" }]);
+    expect(realReadguard.warned).toBe("");
+    expect(afterReadguard).not.toContain("hookSpecificOutput");
+    expect(afterReadguard).toContain("bkitAntigravityReadguard(JSON.parse(raw))");
+    expect(afterReadguard).toContain('emit(result ?? { decision: "allow" })');
+    expect(runTier2WithWarnings("bkit-readguard.cjs", readguardDst, false).ws.writes).toEqual([]);
+
+    const rulesDst = seedDriver("bkit-rules.cjs", PRE_1114_RULES_DRIVER);
+    expect(driverSha(rulesDst)).toBe(PRE_1114_RULES_HASH);
+    const rulesBefore = fs.readFileSync(rulesDst, "utf-8");
+
+    const dryRules = runTier2WithWarnings("bkit-rules.cjs", rulesDst, true);
+    expect(fs.readFileSync(rulesDst, "utf-8")).toBe(rulesBefore);
+    expect(dryRules.ws.writes).toEqual([{ path: rulesDst, action: "write" }]);
+
+    const realRules = runTier2WithWarnings("bkit-rules.cjs", rulesDst, false);
+    const afterRulesDriver = readDriver(rulesDst);
+    expect(realRules.ws.writes).toEqual([{ path: rulesDst, action: "write" }]);
+    expect(realRules.warned).toBe("");
+    expect(afterRulesDriver).toContain("bkitAntigravityRules(parsed)");
+    expect(afterRulesDriver).not.toContain('adviseOnce("rules"');
+    expect(runTier2WithWarnings("bkit-rules.cjs", rulesDst, false).ws.writes).toEqual([]);
+
+    // 5.2.0-6.2.0 bkit-readguard.cjs (a8923b16...) already emits { decision, reason } — keep unretired.
+    const v520Root = path.join(tmpDir, "v520-consumer");
+    const v520Dst = seedDriver("bkit-readguard.cjs", V520_READGUARD_DRIVER, v520Root);
+    expect(driverSha(v520Dst)).toBe(V520_READGUARD_HASH);
+    expect(RETIRED_DRIVER_HASHES[".agents/plugins/bkit/hooks/bkit-readguard.cjs"]).not.toContain(
+      V520_READGUARD_HASH,
+    );
+    const v520Run = runTier2WithWarnings("bkit-readguard.cjs", v520Dst, false);
+    expect(v520Run.ws.writes).toEqual([{ path: v520Dst, action: "update" }]);
+    expect(v520Run.warned).toBe("");
+    expect(readDriver(v520Dst)).toBe(V520_READGUARD_DRIVER);
+  });
+
+  it("warns on edited stale antigravity readguard and rules drivers", () => {
+    const editedReadguardDriver = `${STALE_READGUARD_DRIVER}// consumer's own readguard line\n`;
+    const staleReadguardDst = seedDriver("bkit-readguard.cjs", editedReadguardDriver);
+    const staleReadguardRun = runTier2WithWarnings("bkit-readguard.cjs", staleReadguardDst);
+    expect(readDriver(staleReadguardDst)).toBe(editedReadguardDriver);
+    expect(fs.readFileSync(staleReadguardDst, "utf-8")).toContain(
+      "function bkitAntigravityReadguard(payload)",
+    );
+    expect(staleReadguardRun.ws.writes).toEqual([{ path: staleReadguardDst, action: "update" }]);
+    expect(staleReadguardRun.warned).toContain("bkit-readguard.cjs");
+    expect(staleReadguardRun.warned).toContain("Antigravity ignores");
+
+    const editedRulesDriver = `${PRE_1114_RULES_DRIVER}// consumer's own rules line\n`;
+    const staleRulesDst = seedDriver("bkit-rules.cjs", editedRulesDriver);
+    const staleRulesRun = runTier2WithWarnings("bkit-rules.cjs", staleRulesDst);
+    expect(readDriver(staleRulesDst)).toBe(editedRulesDriver);
+    expect(fs.readFileSync(staleRulesDst, "utf-8")).toContain(
+      "function bkitAntigravityRules(payload)",
+    );
+    expect(staleRulesRun.ws.writes).toEqual([{ path: staleRulesDst, action: "update" }]);
+    expect(staleRulesRun.warned).toContain("bkit-rules.cjs");
+    expect(staleRulesRun.warned).toContain("SessionStart");
+    expect(staleRulesRun.warned).toContain("injectSteps");
+
+    // Customised drivers that already call bkitAntigravityReadguard / bkitAntigravityRules stay warning-free.
+    const updatedRoot = path.join(tmpDir, "updated-custom");
+    const customReadguardDriver = `${V520_READGUARD_DRIVER}// consumer custom readguard\n`;
+    const customReadguardDst = seedDriver("bkit-readguard.cjs", customReadguardDriver, updatedRoot);
+    const customReadguardRun = runTier2WithWarnings("bkit-readguard.cjs", customReadguardDst);
+    expect(readDriver(customReadguardDst)).toBe(customReadguardDriver);
+    expect(customReadguardRun.ws.writes).toEqual([{ path: customReadguardDst, action: "update" }]);
+    expect(customReadguardRun.warned).toBe("");
+
+    const currentRulesDriver = readDriver(path.join(HOOKS_SRC, "bkit-rules.cjs"));
+    const customRulesDriver = `${currentRulesDriver}// consumer custom rules\n`;
+    const customRulesDst = seedDriver("bkit-rules.cjs", customRulesDriver, updatedRoot);
+    const customRulesRun = runTier2WithWarnings("bkit-rules.cjs", customRulesDst);
+    expect(readDriver(customRulesDst)).toBe(customRulesDriver);
+    expect(customRulesRun.ws.writes).toEqual([{ path: customRulesDst, action: "update" }]);
+    expect(customRulesRun.warned).toBe("");
+  });
 });
 
 describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.md)", () => {
@@ -346,6 +619,73 @@ describe("writeTier2 — retired Claude Code guardrails driver (docs/migrations.
   });
 });
 
+describe("writeTier2 — retired Codex guardrails driver (docs/migrations.md)", () => {
+  const FIXTURE = path.resolve(
+    __dirname,
+    "../../../../tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt",
+  );
+  const SRC = path.resolve(__dirname, "../../.codex/hooks/bkit-guardrails.cjs");
+  const OLD_TEST = 'result.verdict === "deny"';
+  const HOLD_TEST = 'result.verdict === "deny" || result.verdict === "hold"';
+
+  function seed(edit?: (old: string) => string): string {
+    const dst = path.join(tmpDir, ".codex", "hooks", "bkit-guardrails.cjs");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    const old = fs.readFileSync(FIXTURE, "utf-8");
+    fs.writeFileSync(dst, edit ? edit(old) : old, "utf-8");
+    return dst;
+  }
+
+  function outsideBlock(content: string): string {
+    return driverText(content, "slash-comment") ?? "";
+  }
+
+  function runWithWarnings(dst: string): { warned: string; ws: WriteSet } {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const ws = makeWriteSet();
+    writeTier2(SRC, dst, TOKENS, "slash-comment", false, ws);
+    const warned = warn.mock.calls.flat().join("\n");
+    warn.mockRestore();
+    return { warned, ws };
+  }
+
+  it("an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command", () => {
+    const dst = seed();
+    expect(fs.readFileSync(dst, "utf-8")).not.toContain('"hold"');
+    const { warned, ws } = runWithWarnings(dst);
+    const result = fs.readFileSync(dst, "utf-8");
+    expect(result).toContain(HOLD_TEST);
+    expect(ws.writes).toEqual([{ path: dst, action: "write" }]);
+    expect(warned).toBe("");
+
+    const again = makeWriteSet();
+    writeTier2(SRC, dst, TOKENS, "slash-comment", false, again);
+    expect(again.writes).toEqual([]);
+  });
+
+  it("an edited Codex driver is kept and gets a printed fix", () => {
+    const dst = seed((old) => `${old}// consumer's own line\n`);
+    const before = outsideBlock(fs.readFileSync(dst, "utf-8"));
+    const { warned } = runWithWarnings(dst);
+    const result = fs.readFileSync(dst, "utf-8");
+    expect(outsideBlock(result)).toBe(before);
+    expect(result).toContain("// consumer's own line");
+    expect(warned).toContain(".codex/hooks/bkit-guardrails.cjs");
+    expect(warned).toContain("hold");
+    expect(warned).toContain('permissionDecision: "deny"');
+    expect(warned).toContain("bkit install");
+  });
+
+  it("an edited Codex driver that already handles hold is kept with no warning", () => {
+    const dst = seed((old) => `${old.replace(OLD_TEST, HOLD_TEST)}// consumer's own line\n`);
+    expect(fs.readFileSync(dst, "utf-8")).toContain(HOLD_TEST);
+    const before = outsideBlock(fs.readFileSync(dst, "utf-8"));
+    const { warned } = runWithWarnings(dst);
+    expect(outsideBlock(fs.readFileSync(dst, "utf-8"))).toBe(before);
+    expect(warned).toBe("");
+  });
+});
+
 describe("ensurePackageJsonScripts", () => {
   function writePkg(content: object | string): void {
     const body = typeof content === "string" ? content : JSON.stringify(content, null, 2) + "\n";
@@ -903,6 +1243,96 @@ describe("writeTier2JsonContained", () => {
     expect(fs.existsSync(dst)).toBe(false);
     expect(ws.writes).toHaveLength(1);
   });
+
+  it("prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+
+    const leftoverRulesGroup: JsonValue = {
+      matcher: "write_to_file|replace_file_content|view_file|run_command",
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const consumerGroup: JsonValue = {
+      matcher: "run_command",
+      hooks: [{ type: "command", command: "node scripts/consumer-hook.cjs" }],
+    };
+    const halfUpgraded = {
+      hooks: {
+        SessionStart: template.hooks.SessionStart,
+        PreToolUse: [...template.hooks.PreToolUse, leftoverRulesGroup, consumerGroup],
+      },
+    };
+    expect(deepContains(template as JsonValue, halfUpgraded as JsonValue).ok).toBe(true);
+
+    const before = JSON.stringify(halfUpgraded, null, 2) + "\n";
+    fs.writeFileSync(dst, before, "utf-8");
+
+    const dryWs = makeWriteSet();
+    writeTier2JsonContained(src, dst, true, dryWs);
+    expect(fs.readFileSync(dst, "utf-8")).toBe(before);
+    expect(dryWs.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(JSON.stringify(after.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+    expect(after.hooks.PreToolUse).toEqual([...template.hooks.PreToolUse, consumerGroup]);
+
+    const secondWs = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, secondWs);
+    expect(secondWs.writes).toEqual([]);
+  });
+
+  it("does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained", () => {
+    const src = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(src, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+
+    const movedRulesEntry: JsonValue = {
+      hooks: [
+        {
+          type: "command",
+          command:
+            'f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true',
+          statusMessage: "bkit rules",
+        },
+      ],
+    };
+    const craftedRaw = `{\n  "hooks": {\n    "__proto__": ${JSON.stringify(template.hooks)},\n    "Stop": ${JSON.stringify([movedRulesEntry])}\n  }\n}\n`;
+    const parsedCrafted = JSON.parse(craftedRaw) as { hooks: Record<string, JsonValue> };
+    expect(Object.hasOwn(parsedCrafted.hooks, "__proto__")).toBe(true);
+    fs.writeFileSync(dst, craftedRaw, "utf-8");
+
+    const ws = makeWriteSet();
+    writeTier2JsonContained(src, dst, false, ws);
+    expect(ws.writes).toEqual([{ path: dst, action: "update" }]);
+
+    const after = JSON.parse(fs.readFileSync(dst, "utf-8")) as {
+      hooks: Record<string, JsonValue>;
+    };
+    expect(after.hooks.SessionStart).toEqual(template.hooks.SessionStart);
+    expect(after.hooks.PreToolUse).toEqual(template.hooks.PreToolUse);
+    expect(Object.hasOwn(after.hooks, "Stop")).toBe(false);
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -925,7 +1355,27 @@ describe("retired settings entries — find and prune", () => {
     expect(text).toContain(".claude/settings.json");
     expect(text).toContain("permissions.allow");
     expect(text).toContain(RETIRED_LINEAR);
-    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(11);
+    expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(12);
+    expect(text).toContain("Bash(git push --force-with-lease:*)");
+  });
+
+  it("removes the retired force-with-lease allow row and keeps the person's entries", () => {
+    const lease = "Bash(git push --force-with-lease:*)";
+    const doc = {
+      permissions: {
+        allow: ["Bash(*)", lease, "Bash(git push --force-with-leaseX:*)", "mcp__mine__*"],
+        deny: ["Bash(git push --force:*)"],
+      },
+    };
+    const out = pruneRetiredSettingsEntries(".claude/settings.json", doc as JsonValue);
+    expect(allowOf(out)).toEqual([
+      "Bash(*)",
+      "Bash(git push --force-with-leaseX:*)",
+      "mcp__mine__*",
+    ]);
+    expect((out as typeof doc).permissions.deny).toEqual(["Bash(git push --force:*)"]);
+    const again = pruneRetiredSettingsEntries(".claude/settings.json", out);
+    expect(again).toEqual(out);
   });
 
   it("removes a retired entry and keeps the person's entries beside it", () => {
@@ -1503,4 +1953,331 @@ describe("mergeManagedJson", () => {
     // A second run is a no-op.
     expect(mergeManagedJson(merged, template)).toEqual(merged);
   });
+
+  it("prunes bkit-rules.cjs from PreToolUse when template moves it to SessionStart", () => {
+    const templatePath = path.resolve(__dirname, "../../../shared/.agents/plugins/bkit/hooks.json");
+    const template = JSON.parse(fs.readFileSync(templatePath, "utf-8")) as {
+      hooks: { SessionStart: JsonValue[]; PreToolUse: JsonValue[] };
+    };
+    const bkitCmd = (name: string) =>
+      `f=hooks/${name}; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
+    const oldRulesHook: JsonValue = {
+      type: "command",
+      command: bkitCmd("bkit-rules.cjs"),
+      statusMessage: "bkit rules",
# 316 more lines of .bkit/core/engine/install/write.test.ts not shown

### dist/commands/workflow/steps.js
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 8fa50c4a0..1ed8365ce 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -9,13 +9,15 @@
 // saying it did. `finish` is the whole step ending in one call: read the verdict
 // headers, derive the attempt, check what the gate checks, write the row, commit,
 // and print the step's tracker comment.
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { actionKey, activeDoneSteps, allRunsDoneSteps, appendLine, ciRoundMatches, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
 import { appendFrictionRow, frictionRow, journalEnabled } from "../../ledgers/journal.js";
 import { resolveRepoSlug } from "../../ledgers/telemetry.js";
-import { getPromptsRoot } from "../../shared/package-roots.js";
+import { scriptCommand } from "../../shared/package-manager.js";
+import { getPromptsRoot, isBkitOwnRepo } from "../../shared/package-roots.js";
 import { readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, } from "../lib.js";
 import { activeRunStart, savedPointLimit } from "./counters.js";
@@ -29,10 +31,17 @@ import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledge
 import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
-import { parsePlanBlocks } from "./plan-blocks.js";
-import { blockedTests, PLAN_TASKS_STEP, readTestFirst, runPlanPath, sameTestName, touchedTests, baselineDiff, } from "./tests.js";
+import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
+import { PLAN_TASKS_STEP, isGitObjectSha, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
+/** The recorded file blob an agent can inspect while restoring one locked test. */
+function recordedTestBaseline(test) {
+    const baseline = test.fromChange ? "recorded change" : "recorded red";
+    return !isGitObjectSha(test.text)
+        ? `${codeSpan(test.test)} ${codeSpan(test.name)} has no recorded file blob. Read its TASK ${test.task} red record before restoring it.`
+        : `${codeSpan(test.test)} ${codeSpan(test.name)} ${baseline} is blob ${test.text}. Inspect it with \`git show ${test.text}\`.`;
+}
 /**
  * An `agent-rework` friction row for a refused planned-test edit: the step reruns, so
  * `bkit stats` counts it. Best effort — a ledger that cannot be written never changes
@@ -57,6 +66,52 @@ function recordTestLockFriction(top, step, named) {
         `\`bkit steps finish\` refused ${step} with exit ${EXIT_TESTS_TOUCHED}: ${named} changed after the group's red; the step reruns.`;
     appendFrictionRow(top, row);
 }
+/** The output buffer of the `bkit:generate` call at a code step's finish: 64 MiB. */
+const GENERATE_MAX_BUFFER = 1 << 26;
+/**
+ * What went wrong with a `bkit:generate` run, as the text after "pnpm bkit:generate", or null
+ * when it ran: a spawn error (an output past the buffer limit is cut off, even with exit status
+ * 0), a signal, a non-zero exit code, or no exit code at all.
+ */
+export function generateFailure(res) {
+    if (res.error !== undefined) {
+        const code = res.error.code;
+        if (code === "ENOBUFS")
+            return `wrote output past the ${GENERATE_MAX_BUFFER / (1 << 20)} MiB buffer limit, which was cut off`;
+        return `failed: ${res.error.message}`;
+    }
+    if (res.signal !== undefined && res.signal !== null)
+        return `was killed by ${res.signal}`;
+    if (res.status === null)
+        return "ended with no exit code";
+    if (res.status !== 0)
+        return `exited ${res.status}`;
+    return null;
+}
+/**
+ * An `agent-rework` friction row for a failed `bkit:generate` at a code step's finish: the
+ * step still lands, so `bkit stats` counts it. Best effort.
+ */
+function recordGenerateFriction(top, step, status) {
+    if (!journalEnabled())
+        return;
+    const row = frictionRow({
+        workflow: "build",
+        step,
+        noun: "steps",
+        verb: "finish",
+        code: null,
+        bookRoot: top,
+        parentSha: git(top, ["rev-parse", "HEAD"]) ?? undefined,
+    });
+    row["key"] = `steps-finish-generate/${step}`;
+    row["category"] = "agent-rework";
+    row["severity"] = "LOW";
+    row["summary"] = "bkit:generate failed at a code step's finish";
+    row["description"] =
+        `\`bkit steps finish\` ran the repo's \`bkit:generate\` for ${step} and it ${status}; the step landed and the generated output may be stale.`;
+    appendFrictionRow(top, row);
+}
 const VERDICT_END = "<!-- verdict:end -->";
 const DEFAULT_VERDICTS = ["PASS", "CONCERNS", "FAIL"];
 const STRATEGIES = ["STANDARD", "PIVOT", "FINAL"];
@@ -82,6 +137,12 @@ export const PLAN_TESTS_STEP = "build-plan-tests";
 export const PLAN_REMEDIATE_STEP = "build-plan-gaps-remediate";
 /** The step whose subagent closes the whole-feature verification gaps, across every group. */
 export const PLAN_REMEDIATE_HOLISTIC_STEP = "build-plan-gaps-remediate-holistic";
+/** The build code steps: each edits sources and its commit carries the repo's generated output. */
+const CODE_STEPS = new Set([
+    PLAN_TASKS_STEP,
+    PLAN_REMEDIATE_STEP,
+    PLAN_REMEDIATE_HOLISTIC_STEP,
+]);
 /** Where `finish` puts the derived attempt in `--artifact` / `--message` / `--clamp-log`. */
 export const ATTEMPT_TOKEN = "<attempt>";
 /** Where `finish` puts the first `DONE` line's description in `--message`. */
@@ -153,7 +214,16 @@ export function promptHeader(agent) {
         if (field)
             fields.push(field);
     }
-    return { verdicts, fields };
+    const template = lines.slice(start).join("\n").split("\n```")[0];
+    const sections = template
+        .split("\n")
+        .filter((line) => /^## /.test(line))
+        .map((heading) => ({
+        heading,
+        placeholder: reportSection(template, heading).body.trim(),
+        allowNone: /`None`/.test(reportSection(template, heading).body),
+    }));
+    return { verdicts, fields, sections };
 }
 /** Allowed verdicts from a prompt's own `Verdict: A | B | C [note]` output line. */
 export const promptVerdicts = (agent) => promptHeader(agent).verdicts;
@@ -222,12 +292,45 @@ export function readHeader(file, allowed, require = [], declared = []) {
     }
     return { ok: true, verdict, fields };
 }
-/** Lines left as a stub placeholder: a bare `PENDING`, or a field whose whole value is `PENDING`. */
-export function placeholderLines(file) {
-    return fs
-        .readFileSync(file, "utf-8")
+/** The content after an ordinary Markdown list marker and optional task checkbox. */
+const listContent = (line) => line.trim().replace(/^(?:[-+*]|\d+[.)])(?:\s+|$)(?:\[[ xX]\](?:\s+|$))?/, "");
+const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");
+/** Read section evidence outside comments and fences, leaving quoted inline examples intact. */
+function reviewSectionText(report) {
+    let fence = null;
+    let openComment = false;
+    const lines = report.split(/\r?\n/).map((line) => {
+        if (openComment) {
+            const end = line.indexOf("-->");
+            if (end < 0)
+                return "";
+            openComment = false;
+            line = line.slice(end + 3);
+        }
+        else {
+            const previous = fence;
+            fence = nextFence(line, fence);
+            if (previous !== null || fence !== null)
+                return "";
+        }
+        return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
+            if (!token.startsWith("<!--"))
+                return token;
+            openComment = token.indexOf("-->", 4) < 0;
+            return "";
+        });
+    });
+    return { text: lines.join("\n"), openComment };
+}
+function pendingLineNumbers(text, reviewer) {
+    return text
         .split("\n")
-        .flatMap((l, i) => (PLACEHOLDER.test(l.trim()) ? [i + 1] : []));
+        .flatMap((line, i) => PLACEHOLDER.test(reviewer ? listContent(line) : line.trim()) ? [i + 1] : []);
+}
+/** Find draft markers in the text used to validate this kind of artifact. */
+export function placeholderLines(file, reviewer = false) {
+    const report = fs.readFileSync(file, "utf-8");
+    return pendingLineNumbers(reviewer ? reviewSectionText(report).text : report, reviewer);
 }
 const ALLOWED_FLAGS = [
     {
@@ -276,6 +379,40 @@ function artifactProblem(cwd, rel) {
         return `${rel} is empty`;
     return undefined;
 }
+const REVIEW_AGENTS = new Set([
+    "bkit-plan-review-1",
+    "bkit-plan-review-2",
+    "bkit-plan-scope-check",
+    "bkit-design-review-1",
+    "bkit-design-review-2",
+    "bkit-build-challenge-1",
+    "bkit-build-challenge-2",
+]);
+/** A repair may create a missing report, but never follow a redirected path. */
+function repairableReport(cwd, artifact) {
+    if (isUrl(artifact))
+        return false;
+    const relative = path.relative(cwd, path.resolve(cwd, artifact));
+    if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
+        return false;
+    let current = cwd;
+    const parts = relative.split(path.sep);
+    for (const [i, part] of parts.entries()) {
+        current = path.join(current, part);
+        let stat;
+        try {
+            stat = fs.lstatSync(current);
+        }
+        catch (error) {
+            if (error instanceof Error && "code" in error && error.code === "ENOENT")
+                return true;
+            throw error;
+        }
+        if (stat.isSymbolicLink() || (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()))
+            return false;
+    }
+    return true;
+}
 /** `failures` agrees with `verdict`: PASS => 0, FAIL => > 0, CONCERNS => >= 0. */
 export function failuresProblem(verdict, failures) {
     if (failures === undefined || verdict === undefined)
@@ -652,16 +789,14 @@ function gateChecks(cwd, o) {
     else if (o.issue !== undefined) {
         throw new CommandError(EXIT.USAGE, "--issue needs --fid");
     }
-    for (const a of o.artifacts) {
+    for (const [i, a] of [...o.artifacts, ...(o.derivedArtifacts ?? [])].entries()) {
         if (isUrl(a))
             continue;
         const problem = artifactProblem(cwd, a);
         add(`artifact ${a}`, problem, "present and non-empty");
-        if (problem)
+        if (problem || i >= o.artifacts.length)
             continue;
-        if (o.derivedArtifacts?.includes(a))
-            continue;
-        const left = placeholderLines(path.resolve(cwd, a));
+        const left = placeholderLines(path.resolve(cwd, a), REVIEW_AGENTS.has(o.agents?.[i] ?? ""));
         add(`placeholders ${a}`, left.length ? `PENDING left on line(s) ${left.join(", ")}` : undefined, "none left");
     }
     let headerVerdict;
@@ -689,7 +824,7 @@ function gateChecks(cwd, o) {
         if (!/^[0-9a-f]{40}$/.test(row.parentSha ?? ""))
             rowProblems.push(`parentSha "${row.parentSha ?? ""}" is not a sha`);
         const recorded = new Set((row.artifacts ?? []).map((a) => path.normalize(a)));
-        for (const a of o.artifacts)
+        for (const a of [...o.artifacts, ...(o.derivedArtifacts ?? [])])
             if (!recorded.has(path.normalize(a)))
                 rowProblems.push(`row does not list ${a}`);
         const mismatch = failuresProblem(row.verdict, row.failures);
@@ -834,28 +969,87 @@ export function changedKeys(a, b, at = "") {
             .flatMap((k) => changedKeys(a[k], b[k], at === "" ? k : `${at}.${k}`));
     return JSON.stringify(a) === JSON.stringify(b) ? [] : [at === "" ? "bkit.workflows" : at];
 }
-/**
- * The `bkit.workflows` keys the working tree's package.json changes from HEAD's (`git add -A`
- * commits the working tree). Empty when either side cannot be read as JSON.
- */
 /** True when the active shared-checkout record for `fid` holds `rel` as dirty before the run. */
 function recordedPath(cwd, fid, rel) {
     const rec = fid === undefined ? null : activeRecord(cwd, fid);
     return rec !== null && rec.paths.some((p) => p.path === rel);
 }
-function workflowsChange(cwd) {
-    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+/** HEAD's or the working tree's package.json parsed; `null` when it cannot be read as JSON. */
+function readPackage(top, side) {
     const file = path.join(top, "package.json");
-    const head = runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok
-        ? parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout)
-        : { ok: true, value: {} };
-    const work = fs.existsSync(file)
-        ? parseJson(fs.readFileSync(file, "utf-8"))
-        : { ok: true, value: {} };
-    if (!head.ok || !work.ok)
-        return [];
-    const workflows = (pkg) => (isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined) ?? {};
-    return changedKeys(workflows(head.value), workflows(work.value));
+    const parsed = side === "head"
+        ? runGit(top, ["cat-file", "-e", "HEAD:package.json"]).ok
+            ? parseJson(runGit(top, ["show", "HEAD:package.json"]).stdout)
+            : { ok: true, value: {} }
+        : fs.existsSync(file)
+            ? parseJson(fs.readFileSync(file, "utf-8"))
+            : { ok: true, value: {} };
+    return parsed.ok ? parsed.value : null;
+}
+/** The raw `bkit.workflows` of a side's package.json: `undefined` when absent. */
+function rawWorkflows(top, side) {
+    const pkg = readPackage(top, side);
+    return isRecord(pkg) && isRecord(pkg.bkit) ? pkg.bkit.workflows : undefined;
+}
+/** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
+function readWorkflows(top, side) {
+    return rawWorkflows(top, side) ?? {};
+}
+const errorText = (err) => (err instanceof Error ? err.message : String(err));
+function writeWorkflows(top, workflows) {
+    const file = path.join(top, "package.json");
+    const pkg = readPackage(top, "work");
+    if (!isRecord(pkg) || !fs.existsSync(file))
+        return { kind: "skipped" };
+    const bkit = isRecord(pkg.bkit) ? { ...pkg.bkit } : {};
+    if (workflows === undefined)
+        delete bkit.workflows;
+    else
+        bkit.workflows = workflows;
+    if (Object.keys(bkit).length > 0 || isRecord(pkg.bkit))
+        pkg.bkit = bkit;
+    try {
+        fs.writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
+        return { kind: "written" };
+    }
+    catch (err) {
+        return { kind: "failed", error: errorText(err) };
+    }
+}
+function restoreKept(top, kept) {
+    let structuredError;
+    try {
+        const wrote = writeWorkflows(top, kept.value);
+        if (wrote.kind === "written")
+            return { kind: "structured" };
+        if (wrote.kind === "failed")
+            structuredError = wrote.error;
+    }
+    catch (err) {
+        // an unreadable package.json (a directory, say): the byte write below decides
+        structuredError = errorText(err);
+    }
+    try {
+        fs.writeFileSync(path.join(top, "package.json"), kept.bytes);
+    }
+    catch (err) {
+        const error = errorText(err);
+        return {
+            kind: "none",
+            error: structuredError === undefined ? error : `${error}; structured write: ${structuredError}`,
+        };
+    }
+    return structuredError === undefined ? { kind: "bytes" } : { kind: "bytes", structuredError };
+}
+/** True when the dotted key path exists in `obj`. */
+function hasKeyPath(obj, dotted) {
+    let at = obj;
+    for (const k of dotted.split(".")) {
+        if (!isRecord(at) || !(k in at))
+            return false;
+        at = at[k];
+    }
+    return true;
 }
 /** `soakAttempt` → `Soak Attempt`, for a comment header. */
 const titleCase = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
@@ -960,18 +1154,48 @@ async function finish(ctx) {
     const scope = str(f.scope);
     if (scope !== undefined)
         extras.scope = scope;
-    const derivedArtifacts = list(f.derivedArtifact)
-        .map((a) => fill(a, attempt))
-        .filter((a) => fs.existsSync(path.resolve(ctx.cwd, a)));
+    const requiredDerived = list(f.requiredDerivedArtifact).map((a) => fill(a, attempt));
+    if (requiredDerived.some(isUrl))
+        throw new CommandError(EXIT.USAGE, "--required-derived-artifact needs a local file");
+    const derivedPaths = [
+        ...new Set([...list(f.requiredDerivedArtifact), ...list(f.derivedArtifact)].map((a) => fill(a, attempt))),
+    ];
+    const authoredPaths = [...list(f.artifact), ...list(f.optionalArtifact)].map((a) => fill(a, attempt));
+    const fileIdentity = (a) => {
+        const absolute = path.resolve(ctx.cwd, a);
+        if (!fs.existsSync(absolute))
+            return absolute;
+        const stat = fs.statSync(absolute);
+        return `${stat.dev}:${stat.ino}`;
+    };
+    if (derivedPaths.length > 0) {
+        const authoredIdentities = new Set(authoredPaths.filter((a) => !isUrl(a)).map(fileIdentity));
+        for (const a of derivedPaths) {
+            if (!isUrl(a) && authoredIdentities.has(fileIdentity(a)))
+                throw new CommandError(EXIT.USAGE, `${a} has both authored and derived artifact roles`);
+        }
+    }
+    const derivedArtifacts = derivedPaths.filter((a) => fs.existsSync(path.resolve(ctx.cwd, a)));
     const artifacts = [
         ...list(f.artifact).map((a) => fill(a, attempt)),
         ...list(f.optionalArtifact)
             .map((a) => fill(a, attempt))
             .filter((a) => fs.existsSync(path.resolve(ctx.cwd, a))),
-        ...derivedArtifacts,
     ];
+    const allArtifacts = [...artifacts, ...derivedArtifacts];
     // Artifacts first: every one present, non-empty, inside the working directory.
-    const bad = artifacts.map((a) => artifactProblem(ctx.cwd, a)).filter(Boolean);
+    const reportRepairs = artifacts.map((artifact, i) => REVIEW_AGENTS.has(agents[i] ?? "") && repairableReport(ctx.cwd, artifact));
+    const bad = artifacts.flatMap((artifact, i) => {
+        const problem = artifactProblem(ctx.cwd, artifact);
+        if (REVIEW_AGENTS.has(agents[i] ?? "") && !reportRepairs[i])
+            return [problem ?? `${artifact} is not a regular report path`];
+        return problem && !reportRepairs[i] ? [problem] : [];
+    });
+    for (const artifact of new Set([...derivedArtifacts, ...requiredDerived])) {
+        const problem = artifactProblem(ctx.cwd, artifact);
+        if (problem)
+            bad.push(problem);
+    }
     if (bad.length > 0) {
         ctx.log(bad.join("; "));
         return EXIT_ARTIFACT;
@@ -991,12 +1215,39 @@ async function finish(ctx) {
             const header = promptHeader(agent);
             if (i === 0)
                 allowed = header.verdicts;
+            const missing = artifactProblem(ctx.cwd, artifacts[i]);
+            if (missing) {
+                ctx.log(missing);
+                ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: missing });
+                return EXIT_INVALID;
+            }
             const read = readHeader(path.resolve(ctx.cwd, artifacts[i]), header.verdicts, [], header.fields);
             if (!read.ok) {
                 ctx.log(read.problem);
                 ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: read.problem });
                 return read.code;
             }
+            if (REVIEW_AGENTS.has(agent)) {
+                const { text, openComment } = reviewSectionText(fs.readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8"));
+                const pending = pendingLineNumbers(text, true);
+                const incomplete = header.sections.filter(({ heading, allowNone, placeholder }) => {
+                    const body = reportSection(text, heading).body;
+                    const evidence = body.split("\n").map(listContent);
+                    return (body.trim() === placeholder ||
+                        !evidence.some((line) => line !== "" && (allowNone || !/^None\.?$/.test(line))));
+                });
+                if (openComment || pending.length || incomplete.length) {
+                    const reason = openComment
+                        ? "unfinished HTML comment at end of report"
+                        : pending.length
+                            ? `PENDING left on line(s) ${pending.join(", ")}`
+                            : `incomplete section(s) ${incomplete.map((s) => s.heading).join(", ")}`;
+                    const problem = `${artifacts[i]}: ${reason}`;
+                    ctx.log(problem);
+                    ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem });
+                    return EXIT_INVALID;
+                }
+            }
             const wrong = bodyProblem(ctx, agent, artifacts[i], header.fields, read.fields, read.verdict);
             if (wrong !== undefined) {
                 ctx.log(wrong);
@@ -1053,11 +1304,12 @@ async function finish(ctx) {
         const fid = path.basename(path.dirname(file));
         extras.clamped = readRecords(clampLogPath(ctx.cwd, fid, clampStep, positiveInt(clampAttempt, "clamp-log attempt")), (l) => ctx.log(`skipping a malformed clamp record: ${l}`));
     }
-    if (workflow === "debug" && step === "debug-run-tests") {
+    if (clampLog !== undefined || (workflow === "debug" && step === "debug-run-tests")) {
         const active = readRuns(file).at(-1);
         const rows = readStatusRows(file);
+        const evidenceStep = workflow === "build" && clampLog !== undefined ? fill(clampLog, attempt).split(":")[0] : step;
         const start = rows
-            .map((r, i) => (r.type === "workflow-started" && r.workflow === "debug" ? i : -1))
+            .map((r, i) => (r.type === "workflow-started" && r.workflow === workflow ? i : -1))
             .filter((i) => i >= 0)
             .at(-1) ?? -1;
         const round = rows
@@ -1065,44 +1317,51 @@ async function finish(ctx) {
             .reverse()
             .find((r) => r.type === "test-run" &&
             r.workflow === workflow &&
-            r.step === step &&
+            r.step === evidenceStep &&
             r.attempt === attempt);
-        if (extras.source === "ci" || round?.source === "ci") {
-            const matching = active?.workflow === "debug" &&
-                active.status === "IN_PROGRESS" &&
-                round &&
-                ciRoundMatches(round, active.ciSelection, active.ciGeneration) &&
-                extras.source === "ci" &&
-                extras.ciGeneration === active.ciGeneration &&
-                verdict === "FAIL" &&
-                (typeof round.failures === "number"
-                    ? failures === round.failures
-                    : failures === undefined) &&
-                extras.scope === round.scope &&
-                artifacts.includes(String(round.artifact));
-            if (!matching)
-                throw new CommandError(EXIT.USAGE, "CI evidence does not match the active selection");
-            const text = fs.readFileSync(path.resolve(ctx.cwd, String(round.artifact)), "utf-8");
-            const required = [
-                "Verdict: FAIL",
-                "Source: ci",
-                `Scope: ${round.scope}`,
-                `Repository: ${round.repo}`,
-                `Workflow: ${round.workflowPath} (${round.workflowId})`,
-                `Run: ${round.ciRun}`,
-                `Run attempt: ${round.runAttempt}`,
-                `CI generation: ${round.ciGeneration}`,
-                `Commit: ${round.headSha}`,
-                `URL: ${round.ciUrl}`,
-                "The local gate was not run.",
-            ];
-            if (!required.every((line) => text.split(/\r?\n/).includes(line)))
-                throw new CommandError(EXIT.USAGE, "CI evidence artifact identity mismatch");
-            delete extras.clamped;
+        if (round?.source === "local" && typeof round.artifact === "string") {
+            const problem = artifactProblem(ctx.cwd, round.artifact);
# 530 more lines of dist/commands/workflow/steps.js not shown

### .agents/skills/mcp-builder/reference/node_mcp_server_v2.md
diff --git a/.agents/skills/mcp-builder/reference/node_mcp_server_v2.md b/.agents/skills/mcp-builder/reference/node_mcp_server_v2.md
new file mode 100644
index 000000000..5d61f896d
--- /dev/null
+++ b/.agents/skills/mcp-builder/reference/node_mcp_server_v2.md
@@ -0,0 +1,747 @@
+# Node/TypeScript MCP Server Implementation Guide (SDK v2)
+
+This guide covers building MCP servers with **v2 of the MCP TypeScript SDK** (`@modelcontextprotocol/server`), the current stable release. If the project already depends on the v1 package `@modelcontextprotocol/sdk`, use the [v1 guide](./node_mcp_server.md) or migrate first (see [Migrating a v1 Server](#migrating-a-v1-server)).
+
+Code patterns are adapted from the [MCP TypeScript SDK examples](https://github.com/modelcontextprotocol/typescript-sdk/tree/main/examples). The full v2 documentation index is `https://ts.sdk.modelcontextprotocol.io/v2/llms.txt`; every page is also served as markdown at its `.md` URL.
+
+---
+
+## Quick Reference
+
+### Install
+
+```bash
+npm install @modelcontextprotocol/server zod
+npm install @modelcontextprotocol/express @modelcontextprotocol/node express   # Streamable HTTP only
+npm install -D @modelcontextprotocol/client typescript tsx @types/node @types/express
+```
+
+### A Server in One Screen
+
+```typescript
+import { McpServer } from "@modelcontextprotocol/server";
+import { serveStdio } from "@modelcontextprotocol/server/stdio";
+import * as z from "zod/v4";
+
+function createServer(): McpServer {
+  const server = new McpServer({ name: "example-mcp-server", version: "1.0.0" });
+
+  server.registerTool(
+    "example_greet",
+    {
+      title: "Greet",
+      description: "Greet someone by name",
+      inputSchema: z.object({ name: z.string().describe("Who to greet") }),
+      annotations: { readOnlyHint: true }
+    },
+    async ({ name }) => ({ content: [{ type: "text", text: `Hello, ${name}!` }] })
+  );
+
+  return server;
+}
+
+serveStdio(createServer);
+console.error("example-mcp-server running on stdio"); // stderr: stdout carries the protocol
+```
+
+### v1 → v2 at a Glance
+
+Most published examples and training data show v1 code. Translate it before use:
+
+| v1 (`@modelcontextprotocol/sdk`) | v2 |
+|---|---|
+| `import ... from "@modelcontextprotocol/sdk/server/mcp.js"` | `import ... from "@modelcontextprotocol/server"` |
+| `import ... from "@modelcontextprotocol/sdk/server/stdio.js"` | `import ... from "@modelcontextprotocol/server/stdio"` |
+| `zod ^3`, `import { z } from "zod"` | `zod ^4.2.0`, `import * as z from "zod/v4"` |
+| `inputSchema: { q: z.string() }` (raw shape) | `inputSchema: z.object({ q: z.string() })` |
+| `server.tool(...)`, `server.resource(...)`, `server.prompt(...)` | Removed: use `registerTool`, `registerResource`, `registerPrompt` |
+| `new StdioServerTransport()` + `server.connect(transport)` | `serveStdio(createServer)` (`StdioServerTransport` from `@modelcontextprotocol/server/stdio` also still works) |
+| Per-request `StreamableHTTPServerTransport` + `express.json()` | `createMcpHandler(createServer)` + `createMcpExpressApp()` + `toNodeHandler()` |
+| Handler `extra.signal`, `extra.authInfo` | Handler `ctx.mcpReq.signal`, `ctx.http?.authInfo` |
+| `McpError`, `ErrorCode` | `ProtocolError`, `ProtocolErrorCode` |
+| Node.js 18+ | Node.js 20+ |
+
+Do not use imports from `@modelcontextprotocol/sdk/...`, raw-shape schemas, Zod 3 or `zod/v3`, hand-wired `StreamableHTTPServerTransport` instances, or a shared `McpServer` instance returned from the factory (one created at module scope and reused across HTTP requests) in a v2 server.
+
+---
+
+## Project Setup
+
+```
+{service}-mcp-server/
+├── package.json
+├── tsconfig.json
+├── README.md
+├── src/
+│   ├── index.ts          # createServer() factory and transport selection
+│   ├── api.ts            # Upstream API client and error messages
+│   ├── tools/            # One registerXxxTools(server) function per domain
+│   └── constants.ts      # API_BASE_URL, CHARACTER_LIMIT
+├── scripts/
+│   └── smoke.ts          # Self-check client (see Verify Your Server)
+└── dist/                 # Build output (entry point: dist/index.js)
+```
+
+Name the package and server `{service}-mcp-server` (lowercase, hyphens, no version numbers), e.g. `github-mcp-server`, `jira-mcp-server`.
+
+### package.json
+
+```json
+{
+  "name": "{service}-mcp-server",
+  "version": "1.0.0",
+  "description": "MCP server for the {Service} API",
+  "type": "module",
+  "bin": { "{service}-mcp-server": "dist/index.js" },
+  "files": ["dist"],
+  "scripts": {
+    "build": "tsc",
+    "start": "node dist/index.js",
+    "dev": "tsx watch src/index.ts",
+    "smoke": "tsx scripts/smoke.ts"
+  },
+  "engines": { "node": ">=20.3" },
+  "dependencies": {
+    "@modelcontextprotocol/express": "^2.0.2",
+    "@modelcontextprotocol/node": "^2.1.1",
+    "@modelcontextprotocol/server": "^2.3.1",
+    "express": "^5.1.0",
+    "zod": "^4.2.0"
+  },
+  "devDependencies": {
+    "@modelcontextprotocol/client": "^2.3.1",
+    "@types/express": "^5.0.0",
+    "@types/node": "^24.0.0",
+    "tsx": "^4.19.2",
+    "typescript": "^5.9.3"
+  }
+}
+```
+
+- `bin` plus the `#!/usr/bin/env node` line at the top of `src/index.ts` let hosts launch the server with `npx -y {service}-mcp-server`
+- A stdio-only server can drop `express`, `@types/express`, and the two adapter packages
+- Keep `zod` at `^4.2.0` or later: v2 does not support Zod 3, and Zod 4.0–4.1 schemas fail to type-check in `registerTool`. If the server runs anyway (`tsx` skips type-checking), the SDK logs a fallback warning and, before 4.1.13, drops `.describe()` text from the advertised schemas
+
+### tsconfig.json
+
+```json
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "Node16",
+    "moduleResolution": "Node16",
+    "lib": ["ES2022"],
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "strict": true,
+    "esModuleInterop": true,
+    "skipLibCheck": true,
+    "forceConsistentCasingInFileNames": true,
+    "declaration": true,
+    "sourceMap": true
+  },
+  "include": ["src/**/*"]
+}
+```
+
+---
+
+## The Server Factory
+
+Write a `createServer()` function that builds a fresh `McpServer` and registers every tool, resource, and prompt on it. You never call it yourself: the transport entry points do.
+
+- `serveStdio(createServer)` calls it once for the stdio connection
+- `createMcpHandler(createServer)` calls it once **per HTTP request**, so the HTTP server keeps no state between requests and scales horizontally as-is
+- Register everything inside the factory, never on a shared instance outside it
+- Return a new `McpServer` from every call. A factory that returns one shared instance passes manual tests and the self-check script, because they send one request at a time. A request that arrives while another is being served fails with `-32603` "Internal server error", and the cause goes only to the handler's `onerror` option
+- Keep the factory cheap: create API clients, connection pools, caches, and configuration once at module scope and close over them
+- Behind `createMcpHandler`, the factory receives the request context: `createMcpHandler(({ authInfo }) => ...)` builds an instance for one authenticated caller
+
+One file can serve both transports; the [complete example](#complete-example) picks one from the `TRANSPORT` environment variable.
+
+## Calling the Upstream API
+
+Put the upstream API client at module scope, in one `apiRequest` helper that every tool calls. Node 20+ has `fetch` built in. The core of the [complete example](#complete-example)'s helper:
+
+```typescript
+const response = await fetch(url, {
+  headers: { Authorization: `Bearer ${API_KEY}`, Accept: "application/json" },
+  // Aborts when the client cancels the call, or after 30 seconds
+  signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)])
+});
+if (!response.ok) throw new ApiError(response.status);
+```
+
+- Send whatever the API requires (API key, `User-Agent`, version header) here, in one place
+- Tool handlers pass `ctx.mcpReq.signal`, so a cancelled call also cancels its upstream request
+- Map HTTP statuses and timeouts to messages that say how to recover (`httpErrorMessage` in the complete example): "Rate limit exceeded. Wait a minute before making more requests."
+- `ApiError` takes its message from `httpErrorMessage` and keeps the HTTP status, so a caller can treat a 404 differently from a 401 or a 429
+- Tool handlers can let these errors propagate: the SDK turns anything a tool handler throws into an `isError: true` result whose text is the error's `message`
+
+---
+
+## Designing Tools
+
+### Names and Descriptions
+
+- Use snake_case, action-oriented names with a service prefix: `slack_send_message`, `github_create_issue`, `asana_list_tasks`
+- The `description` is what the model reads to decide when and how to call the tool. Say what it does, what it returns, when to use a sibling tool instead, and give one or two example requests. JSDoc comments are not extracted
+- Give every tool a `title` (display name), `description`, `inputSchema` (if it takes arguments), and `annotations`
+
+### Annotations
+
+Annotations are hints for clients, for example to auto-approve read-only tools or to confirm destructive ones. They never change how the SDK runs the tool.
+
+| Annotation | Set to `true` when the tool... |
+|---|---|
+| `readOnlyHint` | does not modify anything |
+| `destructiveHint` | may delete or overwrite data |
+| `idempotentHint` | can be repeated with the same arguments with no extra effect |
+| `openWorldHint` | talks to an external system (most API tools) |
+
+### Input Schemas
+
+`inputSchema` is a Zod object schema: `z.object({...})`, or `z.strictObject({...})` to reject unknown arguments. From that one schema the SDK derives the JSON Schema clients see, validates arguments before your handler runs, and infers the handler's argument types (no annotation needed).
+
+```typescript
+const SearchInput = z.strictObject({
+  query: z.string().min(2).max(200).describe("Text to match against user names and emails"),
+  limit: z.number().int().min(1).max(100).default(20).describe("Maximum number of users to return"),
+  offset: z.number().int().min(0).default(0).describe("Number of matches to skip, for pagination"),
+  response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN)
+    .describe("'markdown' for readable text, 'json' for structured data")
+});
+```
+
+- `.describe()` text becomes the argument's JSON Schema `description`, the only documentation the model gets for it
+- Fields with `.default()` are optional for the caller and always present in the handler's arguments
+- Arguments that fail validation never reach the handler; the client gets an `isError: true` result such as `Input validation error: Invalid arguments for tool example_search_users: query: Too small: expected string to have >=2 characters`
+- Zod 4 replaced some v3 APIs: `z.strictObject({...})` instead of `.strict()`, `z.enum(MyTsEnum)` instead of `z.nativeEnum`, and `z.email()` / `z.url()` / `z.uuid()` instead of `z.string().email()` and similar
+
+### Output: Markdown, JSON, and structuredContent
+
+Let the caller choose the format with a `response_format` argument:
+
+- **Markdown** (default): readable text for the model. Headers and lists, human-readable dates, display names with IDs in parentheses, no verbose metadata
+- **JSON**: complete data for programmatic use, with consistent field names
+
+When a result includes `structuredContent`, the spec says it SHOULD also include the same data serialized as JSON in a text block. So:
+
+- In JSON mode, return the data as `structuredContent` and its `JSON.stringify` as the text
+- In Markdown mode, return only the Markdown text
+- Declare `outputSchema` only on tools whose output is always JSON. With an `outputSchema`, every successful result must include matching `structuredContent`, or the SDK replaces it with an output validation error
+- The advertised `outputSchema` disallows extra fields, so build `structuredContent` from the schema, e.g. `UserSchema.parse(raw)`, which also validates the upstream data
+
+### Pagination
+
+List and search tools take `limit` and `offset` and return where the next page starts:
+
+```typescript
+const nextOffset = offset + users.length;
+const hasMore = data.total > nextOffset;
+const page = {
+  total: data.total,
+  count: users.length,
+  offset,
+  users,
+  has_more: hasMore,
+  ...(hasMore ? { next_offset: nextOffset } : {})
+};
+```
+
+In Markdown mode, end the text with how to get more, e.g. `More results: call again with offset=20.`
+
+### Character Limit
+
+Cap responses with a `CHARACTER_LIMIT` (25,000 characters is a good default). Stay under it by returning **fewer items**, never by cutting text: `next_offset` then points at the first item left out, and the JSON text still matches `structuredContent`. Measure the text the tool sends, not an intermediate value: pretty-printing and the page fields count too.
+
+```typescript
+let users = data.users;
+let result = render(users);
+while (users.length > 1 && result.text.length > CHARACTER_LIMIT) {
+  users = users.slice(0, Math.ceil(users.length / 2));
+  result = render(users);
+}
+```
+
+`render(users)` builds the page and its text in the requested format; see the [complete example](#complete-example).
+
+### Errors
+
+MCP has two error channels:
+
+- **Tool errors** are tool results with `isError: true`. The model reads them, so the text should say how to recover. A tool handler produces them by returning `isError: true`, or by throwing: the thrown error's `message` becomes the result text
+- **Protocol errors** are JSON-RPC error responses handled by the client application; the model never sees them. Resource and prompt callbacks have no `isError` channel, so they throw `ProtocolError` (see [Resources and Prompts](#resources-and-prompts))
+
+---
+
+## Complete Example
+
+One file, two tools, both transports. `example_search_users` shows pagination, the character limit, and the two output formats; `example_get_user` shows an `outputSchema`.
+
+```typescript
+#!/usr/bin/env node
+/**
+ * MCP server for the Example API.
+ * Serves stdio by default, Streamable HTTP when TRANSPORT=http.
+ */
+import { createMcpExpressApp } from "@modelcontextprotocol/express";
+import { toNodeHandler } from "@modelcontextprotocol/node";
+import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
+import { serveStdio } from "@modelcontextprotocol/server/stdio";
+import * as z from "zod/v4";
+
+const API_BASE_URL = "https://api.example.com/v1";
+const API_KEY = process.env.EXAMPLE_API_KEY;
+const CHARACTER_LIMIT = 25_000;
+
+if (!API_KEY) {
+  console.error("EXAMPLE_API_KEY environment variable is required");
+  process.exit(1);
+}
+
+// ---- Upstream API client: module scope, shared by every server instance ----
+
+async function apiRequest<T>(
+  path: string,
+  params: Record<string, string | number>,
+  signal: AbortSignal
+): Promise<T> {
+  const url = new URL(`${API_BASE_URL}/${path}`);
+  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));
+
+  let response: Response;
+  try {
+    response = await fetch(url, {
+      headers: { Authorization: `Bearer ${API_KEY}`, Accept: "application/json" },
+      // Aborts when the client cancels the call, or after 30 seconds
+      signal: AbortSignal.any([signal, AbortSignal.timeout(30_000)])
+    });
+  } catch (error) {
+    if (error instanceof DOMException && error.name === "TimeoutError") {
+      throw new Error("The Example API did not respond within 30 seconds. Try again, or narrow the query.");
+    }
+    throw error;
+  }
+  if (!response.ok) throw new ApiError(response.status);
+  return (await response.json()) as T;
+}
+
+// Thrown errors reach the model as the tool result's text, so say how to recover
+function httpErrorMessage(status: number): string {
+  switch (status) {
+    case 401:
+      return "The Example API rejected the API key. Check that EXAMPLE_API_KEY is valid.";
+    case 403:
+      return "Permission denied: this API key cannot access that resource.";
+    case 404:
+      return "Not found. Check the ID; example_search_users returns valid user IDs.";
+    case 429:
+      return "Rate limit exceeded. Wait a minute before making more requests.";
+    default:
+      return `The Example API returned HTTP ${status}.`;
+  }
+}
+
+// Keeps the HTTP status so callers can tell a 404 from other failures
+class ApiError extends Error {
+  constructor(readonly status: number) {
+    super(httpErrorMessage(status));
+  }
+}
+
+// ---- Schemas and formatting ----
+
+enum ResponseFormat {
+  MARKDOWN = "markdown",
+  JSON = "json"
+}
+
+const UserSchema = z.object({
+  id: z.string(),
+  name: z.string(),
+  email: z.string(),
+  team: z.string().optional(),
+  active: z.boolean()
+});
+
+type User = z.infer<typeof UserSchema>;
+
+const UserPageSchema = z.object({
+  users: z.array(UserSchema),
+  total: z.number()
+});
+
+function formatUser(user: User): string {
+  const lines = [`## ${user.name} (${user.id})`, `- Email: ${user.email}`];
+  if (user.team) lines.push(`- Team: ${user.team}`);
+  if (!user.active) lines.push("- Inactive");
+  return lines.join("\n");
+}
+
+// ---- Server factory: serveStdio calls it per connection, createMcpHandler per HTTP request ----
+
+function createServer(): McpServer {
+  const server = new McpServer({ name: "example-mcp-server", version: "1.0.0" });
+
+  server.registerTool(
+    "example_search_users",
+    {
+      title: "Search Users",
+      description: `Search Example users by name or email.
+
+Returns one page of matches. When more matches exist, the result says so and gives next_offset; call again with that offset for the next page.
+
+Examples:
+  - "Find people on the marketing team" -> query="marketing"
+  - "Look up john@acme.com" -> query="john@acme.com"
+Use example_get_user instead when you already have a user ID.`,
+      inputSchema: z.strictObject({
+        query: z.string().min(2).max(200).describe("Text to match against user names and emails"),
+        limit: z.number().int().min(1).max(100).default(20).describe("Maximum number of users to return"),
+        offset: z.number().int().min(0).default(0).describe("Number of matches to skip, for pagination"),
+        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN)
+          .describe("'markdown' for readable text, 'json' for structured data")
+      }),
+      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true }
+    },
+    async ({ query, limit, offset, response_format }, ctx) => {
+      const raw = await apiRequest<unknown>("users/search", { q: query, limit, offset }, ctx.mcpReq.signal);
+      const data = UserPageSchema.parse(raw); // Validates the upstream data and drops fields outside the schema
+
+      // Builds the page for these users and its text in the requested format
+      const render = (users: User[]) => {
+        const nextOffset = offset + users.length;
+        const hasMore = data.total > nextOffset;
+        const page = {
+          total: data.total,
+          count: users.length,
+          offset,
+          users,
+          has_more: hasMore,
+          ...(hasMore ? { next_offset: nextOffset } : {})
+        };
+        if (response_format === ResponseFormat.JSON) return { page, text: JSON.stringify(page, null, 2) };
+        const lines = [`# Users matching '${query}'`, `Showing ${users.length} of ${data.total}.`, ""];
+        lines.push(users.map(formatUser).join("\n\n"));
+        if (hasMore) lines.push("", `More results: call again with offset=${nextOffset}.`);
+        return { page, text: lines.join("\n") };
+      };
+
+      // Stay under CHARACTER_LIMIT by returning fewer users; next_offset then points at the first one left out
+      let users = data.users;
+      let result = render(users);
+      while (users.length > 1 && result.text.length > CHARACTER_LIMIT) {
+        users = users.slice(0, Math.ceil(users.length / 2));
+        result = render(users);
+      }
+
+      if (response_format === ResponseFormat.JSON) {
+        return { content: [{ type: "text", text: result.text }], structuredContent: result.page };
+      }
+      if (users.length === 0) {
+        return { content: [{ type: "text", text: `No users match '${query}'. Try a shorter or different query.` }] };
+      }
+      return { content: [{ type: "text", text: result.text }] };
+    }
+  );
+
+  server.registerTool(
+    "example_get_user",
+    {
+      title: "Get User",
+      description: "Get one Example user by ID. Use example_search_users to find IDs.",
+      inputSchema: z.strictObject({
+        user_id: z.string().min(1).describe("User ID, e.g. 'U123456789'")
+      }),
+      outputSchema: UserSchema,
+      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true }
+    },
+    async ({ user_id }, ctx) => {
+      const raw = await apiRequest<unknown>(`users/${encodeURIComponent(user_id)}`, {}, ctx.mcpReq.signal);
+      const user = UserSchema.parse(raw); // Validates the upstream data and drops fields outside the schema
+      return {
+        content: [{ type: "text", text: JSON.stringify(user, null, 2) }],
+        structuredContent: user
+      };
+    }
+  );
+
+  return server;
+}
+
+// ---- Transport selection ----
+
+if (process.env.TRANSPORT === "http") {
+  const handler = createMcpHandler(createServer);
+  const app = createMcpExpressApp(); // express.json() plus Host/Origin checks for localhost
+  const nodeHandler = toNodeHandler(handler);
+  app.all("/mcp", (req, res) => void nodeHandler(req, res, req.body));
+
+  const port = Number(process.env.PORT ?? 3000);
+  app.listen(port, "127.0.0.1", () => {
+    console.error(`example-mcp-server listening on http://127.0.0.1:${port}/mcp`);
+  });
+} else {
+  serveStdio(createServer);
+  console.error("example-mcp-server running on stdio");
+}
+```
+
+---
+
+## Serving
+
# 253 more lines of .agents/skills/mcp-builder/reference/node_mcp_server_v2.md not shown

### dist/commands/workflow/worktrees.js
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index b8b71d0c0..bd43e3d48 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -16,6 +16,7 @@
 import { spawnSync } from "node:child_process";
 import { createHash } from "node:crypto";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import { actionHash, actionKey, lastRun, recordAction, withTargetLock, } from "../../ledgers/status.js";
 import { APPEND_LEDGERS, gitEnv } from "../../ledgers/telemetry.js";
@@ -401,7 +402,7 @@ export function copyExcludes(tree, copied = worktreeCopyLists(tree)) {
     return [...copied, ...BKIT_OWN_COPY]
         .map((e) => path.normalize(e))
         .filter((e) => insideCheckout(e) && !isIgnoredPath(tree, e))
-        .map((e) => `:(exclude)${e}`);
+        .map((e) => `:(exclude)${e.replace(/\\/g, "/")}`);
 }
 /**
  * `git add -A` in `tree`, leaving out the entries setup copies in from the main
@@ -411,9 +412,17 @@ export function copyExcludes(tree, copied = worktreeCopyLists(tree)) {
 export function addAllButCopied(tree, copied) {
     return runGit(tree, ["add", "-A", "--", ".", ...copyExcludes(tree, copied)]);
 }
-/** Whether `wt` holds changes beyond the entries setup copies in (`copyExcludes`). */
-export const hasLeftovers = (wt) => (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-    "") !== "";
+/** Changes to the parent repository, excluding copied entries and edits inside submodules. */
+const leftoverStatus = (wt) => (git(wt, [
+    "status",
+    "--porcelain",
+    "--ignore-submodules=dirty",
+    "--untracked-files=all",
+    "--",
+    ".",
+    ...copyExcludes(wt),
+]) ?? "").split("\n");
+export const hasLeftovers = (wt, ignoreFolders = false) => leftoverStatus(wt).some((l) => l !== "" && !(ignoreFolders && l.startsWith("?? ") && l.endsWith("/")));
 /**
  * The rows the dispatch seam appended after the last commit, by tracked path, when they
  * are the only changes in `wt`: `engine-call` rows at the end of `statusFile`, and
@@ -425,10 +434,9 @@ function journalRowsAppended(wt, statusFile) {
         [path.relative(wt, statusFile), (row) => row["type"] === "engine-call"],
         [APPEND_LEDGERS.friction.file, (row) => row["kind"] === "friction"],
     ]);
-    const changed = (git(wt, ["status", "--porcelain", "--untracked-files=all", "--", ".", ...copyExcludes(wt)]) ??
-        "")
-        .split("\n")
-        .filter((l) => l !== "");
+    const changed = leftoverStatus(wt)
+        // A nested git repository folder setup left in place is not a change here.
+        .filter((l) => l !== "" && !(l.startsWith("?? ") && l.endsWith("/")));
     if (changed.length === 0)
         return null;
     const out = new Map();
@@ -490,6 +498,372 @@ function putJournalRowsBack(wt, journal) {
 export function droppedLogsDir(root, fid) {
     return path.join(path.dirname(ownershipMarker(root, fid)), "dropped-logs", new Date().toISOString().replace(/[:.]/g, "-"));
 }
+/** The feature's outbox folder for edits set aside on a resume: `set-aside/{time}/`. */
+export function setAsideDir(root, fid) {
+    return path.join(path.dirname(ownershipMarker(root, fid)), "set-aside", new Date().toISOString().replace(/[:.]/g, "-"));
+}
+/** `git --literal-pathspecs <args>` in `cwd`, raw stdout bytes; `input` goes to stdin, `env` adds vars. */
+function gitRaw(cwd, args, input, env = {}, literalPathspecs = true) {
+    const res = spawnSync("git", literalPathspecs ? ["--literal-pathspecs", ...args] : args, {
+        cwd,
+        env: { ...gitEnv(), ...env },
+        input,
+        maxBuffer: 1 << 29,
+    });
+    return {
+        ok: !res.error && res.status === 0,
+        status: res.status,
+        stdout: res.stdout ?? Buffer.alloc(0),
+        stderr: `${res.error ? `${res.error.message} ` : ""}${(res.stderr ?? "").toString().trim()}`,
+    };
+}
+/** Whether `rel` belongs to the run's record: its log folder, plan, design or a ledger file. */
+function isRunRecord(rel, fid) {
+    const id = fid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
+    return (new RegExp(`^docs/plans/[^/]+/(logs/${id}/|${id}-(plan|design)\\.md$)`).test(rel) ||
+        Object.values(APPEND_LEDGERS).some((l) => l.file === rel));
+}
+/** Find a directory entry a file restore would overwrite without saving. */
+function unsavedDescendant(wt, rel, paths) {
+    const entries = fs.readdirSync(path.join(wt, rel), { withFileTypes: true });
+    if (entries.length === 0)
+        return rel;
+    for (const entry of entries) {
+        const child = `${rel}/${entry.name}`;
+        if (entry.name === ".git")
+            return child;
+        if (entry.isDirectory()) {
+            const missing = unsavedDescendant(wt, child, paths);
+            if (missing)
+                return missing;
+        }
+        else if (!paths.has(child))
+            return child;
+    }
+    return undefined;
+}
+/** The first absent directory entry, even when the filesystem resolves a case alias. */
+function missingSpelling(wt, rel, entries) {
+    let dir = wt;
+    for (const name of rel.split("/")) {
+        let names = entries.get(dir);
+        if (!names) {
+            // A deleted tracked path may now sit below a regular file.
+            if (dir !== wt && !fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory())
+                return;
+            names = new Set(fs.readdirSync(dir).map((entry) => entry.normalize("NFC")));
+            entries.set(dir, names);
+        }
+        if (!names.has(name.normalize("NFC")))
+            return path.join(dir, name);
+        dir = path.join(dir, name);
+    }
+}
+/** Check recovered bytes using the index's attributes in an empty worktree. */
+function verifyRecoveredFiles(wt, files, dir, env) {
+    if (files.length === 0)
+        return;
+    fs.mkdirSync(dir, { recursive: true });
+    const checkout = gitRaw(dir, ["checkout-index", "-z", "--stdin"], files.map((rel) => `${rel}\0`).join(""), { ...env, GIT_WORK_TREE: dir });
+    if (!checkout.ok)
+        return `could not verify file contents: ${checkout.stderr}`;
+    return compareRecoveredFiles(wt, files, dir);
+}
+function compareRecoveredFiles(wt, files, dir) {
+    for (const rel of files) {
+        if (!fs.readFileSync(path.join(dir, rel)).equals(fs.readFileSync(path.join(wt, rel))))
+            return `Git would change the original bytes of ${rel} on recovery`;
+    }
+    return undefined;
+}
+/** Replay the patch with the same index, checkout configuration and commands as the header. */
+function verifyDetachedRecovery(wt, base, preview, payload, files, submodules) {
+    const root = mainCheckoutRoot(wt);
+    if (!root)
+        return "could not locate the main checkout for recovery";
+    const created = gitRaw(root, ["worktree", "add", "--detach", "--no-checkout", preview, base]);
+    if (!created.ok)
+        return `could not create the recovery worktree: ${created.stderr}`;
+    try {
+        const read = gitRaw(preview, ["read-tree", "HEAD"]);
+        if (!read.ok)
+            return `could not load the recovery commit: ${read.stderr}`;
+        const applied = gitRaw(preview, ["apply", "--cached", "--whitespace=nowarn", "-"], payload);
+        if (!applied.ok)
+            return `the patch does not apply on ${base}: ${applied.stderr}`;
+        const checkout = gitRaw(preview, ["checkout-index", "--all"]);
+        if (!checkout.ok)
+            return `could not check out the recovery index: ${checkout.stderr}`;
+        for (const [rel, commit] of submodules) {
+            const current = git(path.join(wt, rel), ["rev-parse", "HEAD"]);
+            if (current === commit) {
+                submodules.delete(rel);
+                continue;
+            }
+            if (!current || git(preview, ["rev-parse", "--verify", `:0:${rel}`]) !== current)
+                return `the patch does not recover the checked-out commit of ${rel}`;
+        }
+        return compareRecoveredFiles(wt, files, preview);
+    }
+    finally {
+        const removed = gitRaw(root, ["worktree", "remove", "--force", "--", preview]);
+        if (!removed.ok)
+            throw new Error(`could not remove the recovery worktree: ${removed.stderr}`);
+    }
+}
+/**
+ * Save `paths` (changed tracked files, deletions and untracked files) as one binary patch
+ * `{dir}/leftovers.patch` (mode 0600), check it applies on `HEAD`, then put each path
+ * back: tracked ones at `HEAD`, untracked ones removed by path. A failure before the
+ * tree is touched returns the reason and leaves the tree as found.
+ */
+function setAside(wt, paths, dir) {
+    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
+    const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
+    try {
+        const base = git(wt, ["rev-parse", "HEAD"]);
+        const gitDir = git(wt, ["rev-parse", "--absolute-git-dir"]);
+        if (!base || !gitDir)
+            return { error: "could not locate the git directory and recovery commit" };
+        const replayEnv = { ...env, GIT_DIR: gitDir };
+        const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
+        if (!read.ok)
+            return { error: `could not read HEAD: ${read.stderr}` };
+        const listing = gitRaw(wt, ["ls-tree", "-r", "-z", "HEAD"]);
+        if (!listing.ok)
+            return { error: `could not list HEAD: ${listing.stderr}` };
+        const held = new Map();
+        for (const entry of listing.stdout.toString().split("\0").filter(Boolean)) {
+            const tab = entry.indexOf("\t");
+            held.set(entry.slice(tab + 1), entry.slice(0, tab));
+        }
+        const selected = new Set(paths);
+        const replacements = new Set();
+        const submodules = new Map();
+        const regular = [];
+        const names = new Map();
+        const checkedDirectories = new Set();
+        const aliases = [];
+        const toAdd = [];
+        for (const rel of paths) {
+            const header = held.get(rel);
+            const stat = fs.lstatSync(path.join(wt, rel), { throwIfNoEntry: false });
+            const missing = stat || header ? missingSpelling(wt, rel, names) : undefined;
+            if (missing &&
+                missing !== path.join(wt, rel) &&
+                !checkedDirectories.has(missing) &&
+                fs.lstatSync(missing, { throwIfNoEntry: false })?.isDirectory()) {
+                const actual = path
+                    .relative(fs.realpathSync.native(wt), fs.realpathSync.native(missing))
+                    .split(path.sep)
+                    .join("/");
+                const preserved = unsavedDescendant(wt, actual, selected);
+                if (preserved)
+                    return {
+                        error: `restoring the directory spelling for ${rel} would move ${preserved} outside the patch`,
+                    };
+                checkedDirectories.add(missing);
+            }
+            if (stat && missing) {
+                if (header)
+                    aliases.push(rel);
+                continue;
+            }
+            if (header || stat)
+                toAdd.push(rel);
+            if (stat?.isFile())
+                regular.push(rel);
+            if (!stat?.isDirectory())
+                continue;
+            if (!header)
+                return { error: `cannot set aside the newly staged directory ${rel} as a file` };
+            if (header.startsWith("160000 commit ")) {
+                if (fs.existsSync(path.join(wt, rel, ".git")))
+                    submodules.set(rel, header.slice("160000 commit ".length));
+                continue;
+            }
+            const unsaved = unsavedDescendant(wt, rel, selected);
+            if (unsaved)
+                return { error: `restoring ${rel} would overwrite ${unsaved} outside the patch` };
+            replacements.add(rel);
+        }
+        if (aliases.length > 0) {
+            const removed = gitRaw(wt, ["update-index", "--force-remove", "-z", "--stdin"], aliases.map((rel) => `${rel}\0`).join(""), env);
+            if (!removed.ok)
+                return { error: `could not stage renamed paths: ${removed.stderr}` };
+        }
+        const list = Buffer.from(toAdd.map((p) => `${p}\0`).join(""));
+        // An empty pathspec file under -A means "the whole tree": add only a non-empty list.
+        const added = list.length === 0
+            ? { ok: true, stderr: "" }
+            : gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
+        if (!added.ok)
+            return { error: `could not stage the edits: ${added.stderr}` };
+        // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
+        // snapshot above: take their index entries into the scratch index, so the patch
+        // keeps them.
+        const changedList = gitRaw(wt, [
+            "diff-index",
+            "--cached",
+            "-z",
+            "--name-only",
+            "--no-renames",
+            "--ignore-submodules=none",
+            "HEAD",
+        ], undefined, env);
+        if (!changedList.ok)
+            return { error: `could not list the edits: ${changedList.stderr}` };
+        const wtChanged = new Set(changedList.stdout.toString().split("\0"));
+        const indexOnly = paths.filter((p) => !wtChanged.has(p));
+        if (indexOnly.length > 0) {
+            const error = verifyRecoveredFiles(wt, regular.filter((p) => !wtChanged.has(p)), path.join(scratch, "before-staged"), replayEnv);
+            if (error)
+                return { error };
+            const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
+            if (!staged.ok)
+                return { error: `could not read the index: ${staged.stderr}` };
+            const have = new Map();
+            for (const e of staged.stdout.toString().split("\0")) {
+                const m = /^(\d+) ([0-9a-f]+) 0\t(.*)$/s.exec(e);
+                if (m)
+                    have.set(m[3], `${m[1]} ${m[2]}\t${m[3]}\0`);
+            }
+            const zero = "0".repeat(40);
+            const info = indexOnly.map((p) => have.get(p) ?? `0 ${zero}\t${p}\0`).join("");
+            const upd = gitRaw(wt, ["update-index", "-z", "--index-info"], info, env);
+            if (!upd.ok)
+                return { error: `could not read the staged edits: ${upd.stderr}` };
+        }
+        const diff = gitRaw(wt, [
+            "diff-index",
+            "--cached",
+            "--binary",
+            "-p",
+            "--no-renames",
+            "--no-ext-diff",
+            "--no-textconv",
+            "--no-color",
+            "--submodule=short",
+            "--ignore-submodules=none",
+            "HEAD",
+        ], undefined, env);
+        if (!diff.ok)
+            return { error: `could not build the patch: ${diff.stderr}` };
+        if (diff.stdout.length === 0)
+            return { error: "the selected changes produced an empty patch" };
+        const instructions = [
+            "# Recover from the main checkout with recovery set to a new directory and patch to this file's absolute path.",
+            `# git worktree add --detach --no-checkout "$recovery" ${base}`,
+            '# git -C "$recovery" read-tree HEAD',
+            '# git -C "$recovery" apply --cached --whitespace=nowarn "$patch"',
+            '# git -C "$recovery" checkout-index --all',
+            "",
+        ].join("\n");
+        const payload = Buffer.concat([Buffer.from(instructions), diff.stdout]);
+        const error = verifyDetachedRecovery(wt, base, path.join(scratch, "recovered"), payload, regular.filter((p) => wtChanged.has(p)), submodules);
+        if (error)
+            return { error };
+        const patch = path.join(dir, "leftovers.patch");
+        try {
+            fs.mkdirSync(dir, { recursive: true });
+            fs.writeFileSync(patch, payload, { mode: 0o600 });
+            if (!fs.readFileSync(patch).equals(payload))
+                return { error: `${patch} reads back differently` };
+        }
+        catch (e) {
+            return { error: `could not write ${patch}: ${e.message}` };
+        }
+        const removedRules = new Map();
+        const remove = (rel, rememberRule = false) => {
+            const drop = gitRaw(wt, ["rm", "--cached", "-q", "-f", "--ignore-unmatch", "--", rel]);
+            if (!drop.ok)
+                throw new Error(`${rel} could not be unstaged: ${drop.stderr}`);
+            const file = path.join(wt, rel);
+            const hadRule = rememberRule && fs.lstatSync(file, { throwIfNoEntry: false });
+            const backup = path.join(scratch, `rule-${removedRules.size}`);
+            if (hadRule)
+                fs.cpSync(file, backup, { verbatimSymlinks: true });
+            fs.rmSync(file, { force: true });
+            if (hadRule)
+                removedRules.set(file, backup);
+            for (let d = path.dirname(path.join(wt, rel)); d !== wt && d.startsWith(wt); d = path.dirname(d)) {
+                if (!fs.existsSync(d) || fs.readdirSync(d).length > 0)
+                    break;
+                fs.rmdirSync(d);
+            }
+        };
+        try {
+            for (const [rel, commit] of submodules) {
+                const sub = path.join(wt, rel);
+                const back = gitRaw(sub, [
+                    "checkout",
+                    "--detach",
+                    "--no-overwrite-ignore",
+                    "--no-recurse-submodules",
+                    commit,
+                ]);
+                if (!back.ok)
+                    throw new Error(`could not restore submodule ${rel}: ${back.stderr}`);
+            }
+            const ignoreFiles = [];
+            for (const rel of paths.filter((p) => !held.has(p))) {
+                if (path.basename(rel) === ".gitignore" &&
+                    ![...replacements].some((p) => rel.startsWith(`${p}/`)))
+                    ignoreFiles.push(rel);
+                else
+                    remove(rel);
+            }
+            for (const rel of replacements) {
+                const folder = path.join(wt, rel);
+                if (fs.existsSync(folder))
+                    fs.rmdirSync(folder);
+            }
+            const tracked = paths.filter((p) => held.has(p));
+            if (tracked.length > 0) {
+                const back = gitRaw(wt, [
+                    "restore",
+                    "--source=HEAD",
+                    "--staged",
+                    "--worktree",
+                    "--no-recurse-submodules",
+                    "--pathspec-from-file=-",
+                    "--pathspec-file-nul",
+                ], Buffer.from(tracked.map((p) => `${p}\0`).join("")));
+                if (!back.ok)
+                    throw new Error(`could not restore tracked paths: ${back.stderr}`);
+            }
+            for (const rel of ignoreFiles)
+                remove(rel, true);
+        }
+        catch (e) {
+            // Reinstall removed ignore rules before a retry can enumerate newly visible files.
+            const ruleErrors = [];
+            for (const [file, backup] of removedRules) {
+                try {
+                    fs.mkdirSync(path.dirname(file), { recursive: true });
+                    fs.cpSync(backup, file, { verbatimSymlinks: true, force: false, errorOnExist: true });
+                }
+                catch (restoreError) {
+                    ruleErrors.push(`could not restore ${file}: ${restoreError.message}`);
+                }
+            }
+            return {
+                patch,
+                error: [
+                    `${patch} is written but the tree could not be cleaned: ${e.message}`,
+                    ...ruleErrors,
+                ].join("; "),
+            };
+        }
+        return { patch };
+    }
+    catch (e) {
+        return { error: `could not prepare the set-aside: ${e.message}` };
+    }
+    finally {
+        fs.rmSync(scratch, { recursive: true, force: true });
+    }
+}
 /** Write `content` to `{keepDir}/{rel}`, never deleted by bkit; returns the kept path. */
 export function keepAside(keepDir, rel, content) {
     const kept = path.join(keepDir, rel);
@@ -497,11 +871,160 @@ export function keepAside(keepDir, rel, content) {
     fs.writeFileSync(kept, content);
     return kept;
 }
+/** Ask Git which currently ignored files would become visible if each untracked rule file went away. */
+function protectiveIgnoreFiles(wt, outside, untracked, landedLogs) {
+    const keep = new Set();
+    const others = new Set(untracked);
+    const changedRules = outside.filter((rel) => path.posix.basename(rel) === ".gitignore");
+    const newRules = changedRules.filter((rel) => others.has(rel) && fs.lstatSync(path.join(wt, rel)).isFile());
+    if (newRules.length === 0)
+        return keep;
+    const head = gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...changedRules]);
+    if (!head.ok)
+        throw new Error(`could not list committed ignore rules: ${head.stderr}`);
+    const committed = new Set(head.stdout.toString().split("\0").filter(Boolean));
+    const candidates = newRules.filter((rel) => !committed.has(rel));
+    if (candidates.length === 0)
+        return keep;
+    const scopes = [...new Set(candidates.map((rel) => path.posix.dirname(rel)))];
+    const ignored = gitRaw(wt, [
+        "ls-files",
+        "-z",
+        "--others",
+        "--ignored",
+        "--exclude-standard",
+        "--",
+        ...scopes,
+    ]);
+    if (!ignored.ok)
+        throw new Error(`could not list ignored paths: ${ignored.stderr}`);
+    const files = ignored.stdout
+        .toString()
+        .split("\0")
+        .filter((rel) => rel && !rel.endsWith("/"));
+    if (files.length === 0)
+        return keep;
+    // Git resolves a relative core.excludesFile from the worktree root. Running
+    // check-ignore in the shadow must still consult the same file.
+    const config = gitRaw(wt, ["config", "--null", "--path", "--get", "core.excludesFile"]);
+    if (!config.ok && config.status !== 1)
+        throw new Error(`could not read core.excludesFile: ${config.stderr}`);
+    const configured = config.stdout.toString().replace(/\0$/, "");
+    const overrides = [];
+    if (configured) {
+        const root = fs.realpathSync.native(wt);
+        // Keep Git's component order. Resolving ".." lexically can skip a symlink.
+        const file = path.isAbsolute(configured) ? configured : `${root}${path.sep}${configured}`;
+        const unsupported = `cannot verify a stable regular file for core.excludesFile: ${configured}`;
+        if (configured.split(/[/\\]/).includes("..") ||
+            !fs.statSync(file, { throwIfNoEntry: false })?.isFile())
+            throw new Error(unsupported);
+        for (let part = path.resolve(file); part !== root && part !== path.dirname(part); part = path.dirname(part)) {
+            if (fs.lstatSync(part).isSymbolicLink())
+                throw new Error(unsupported);
+        }
+        const source = fs.realpathSync.native(file);
+        if (source.startsWith(root + path.sep)) {
+            for (const rel of [...outside, ...landedLogs]) {
+                const entry = path.join(root, rel);
+                const stat = fs.lstatSync(entry, { throwIfNoEntry: false });
+                if (!stat || stat.isSymbolicLink())
+                    continue;
+                const actual = fs.realpathSync.native(entry);
+                if (source === actual || source.startsWith(actual + path.sep))
+                    throw new Error("cleanup would change core.excludesFile while classifying ignore rules");
+            }
+        }
+        overrides.push("-c", `core.excludesFile=${source}`);
+    }
+    const gitDir = git(wt, ["rev-parse", "--absolute-git-dir"]);
# 332 more lines of dist/commands/workflow/worktrees.js not shown

### .agents/skills/mcp-builder/reference/python_mcp_server.md
diff --git a/.agents/skills/mcp-builder/reference/python_mcp_server.md b/.agents/skills/mcp-builder/reference/python_mcp_server.md
new file mode 100644
index 000000000..cf7ec996d
--- /dev/null
+++ b/.agents/skills/mcp-builder/reference/python_mcp_server.md
@@ -0,0 +1,719 @@
+# Python MCP Server Implementation Guide
+
+## Overview
+
+This document provides Python-specific best practices and examples for implementing MCP servers using the MCP Python SDK. It covers server setup, tool registration patterns, input validation with Pydantic, error handling, and complete working examples.
+
+---
+
+## Quick Reference
+
+### Key Imports
+```python
+from mcp.server.fastmcp import FastMCP
+from pydantic import BaseModel, Field, field_validator, ConfigDict
+from typing import Optional, List, Dict, Any
+from enum import Enum
+import httpx
+```
+
+### Server Initialization
+```python
+mcp = FastMCP("service_mcp")
+```
+
+### Tool Registration Pattern
+```python
+@mcp.tool(name="tool_name", annotations={...})
+async def tool_function(params: InputModel) -> str:
+    # Implementation
+    pass
+```
+
+---
+
+## MCP Python SDK and FastMCP
+
+The official MCP Python SDK provides FastMCP, a high-level framework for building MCP servers. It provides:
+- Automatic description and inputSchema generation from function signatures and docstrings
+- Pydantic model integration for input validation
+- Decorator-based tool registration with `@mcp.tool`
+
+**For complete SDK documentation, use WebFetch to load:**
+`https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/main/README.md`
+
+## Server Naming Convention
+
+Python MCP servers must follow this naming pattern:
+- **Format**: `{service}_mcp` (lowercase with underscores)
+- **Examples**: `github_mcp`, `jira_mcp`, `stripe_mcp`
+
+The name should be:
+- General (not tied to specific features)
+- Descriptive of the service/API being integrated
+- Easy to infer from the task description
+- Without version numbers or dates
+
+## Tool Implementation
+
+### Tool Naming
+
+Use snake_case for tool names (e.g., "search_users", "create_project", "get_channel_info") with clear, action-oriented names.
+
+**Avoid Naming Conflicts**: Include the service context to prevent overlaps:
+- Use "slack_send_message" instead of just "send_message"
+- Use "github_create_issue" instead of just "create_issue"
+- Use "asana_list_tasks" instead of just "list_tasks"
+
+### Tool Structure with FastMCP
+
+Tools are defined using the `@mcp.tool` decorator with Pydantic models for input validation:
+
+```python
+from pydantic import BaseModel, Field, ConfigDict
+from mcp.server.fastmcp import FastMCP
+
+# Initialize the MCP server
+mcp = FastMCP("example_mcp")
+
+# Define Pydantic model for input validation
+class ServiceToolInput(BaseModel):
+    '''Input model for service tool operation.'''
+    model_config = ConfigDict(
+        str_strip_whitespace=True,  # Auto-strip whitespace from strings
+        validate_assignment=True,    # Validate on assignment
+        extra='forbid'              # Forbid extra fields
+    )
+
+    param1: str = Field(..., description="First parameter description (e.g., 'user123', 'project-abc')", min_length=1, max_length=100)
+    param2: Optional[int] = Field(default=None, description="Optional integer parameter with constraints", ge=0, le=1000)
+    tags: Optional[List[str]] = Field(default_factory=list, description="List of tags to apply", max_items=10)
+
+@mcp.tool(
+    name="service_tool_name",
+    annotations={
+        "title": "Human-Readable Tool Title",
+        "readOnlyHint": True,     # Tool does not modify environment
+        "destructiveHint": False,  # Tool does not perform destructive operations
+        "idempotentHint": True,    # Repeated calls have no additional effect
+        "openWorldHint": False     # Tool does not interact with external entities
+    }
+)
+async def service_tool_name(params: ServiceToolInput) -> str:
+    '''Tool description automatically becomes the 'description' field.
+
+    This tool performs a specific operation on the service. It validates all inputs
+    using the ServiceToolInput Pydantic model before processing.
+
+    Args:
+        params (ServiceToolInput): Validated input parameters containing:
+            - param1 (str): First parameter description
+            - param2 (Optional[int]): Optional parameter with default
+            - tags (Optional[List[str]]): List of tags
+
+    Returns:
+        str: JSON-formatted response containing operation results
+    '''
+    # Implementation here
+    pass
+```
+
+## Pydantic v2 Key Features
+
+- Use `model_config` instead of nested `Config` class
+- Use `field_validator` instead of deprecated `validator`
+- Use `model_dump()` instead of deprecated `dict()`
+- Validators require `@classmethod` decorator
+- Type hints are required for validator methods
+
+```python
+from pydantic import BaseModel, Field, field_validator, ConfigDict
+
+class CreateUserInput(BaseModel):
+    model_config = ConfigDict(
+        str_strip_whitespace=True,
+        validate_assignment=True
+    )
+
+    name: str = Field(..., description="User's full name", min_length=1, max_length=100)
+    email: str = Field(..., description="User's email address", pattern=r'^[\w\.-]+@[\w\.-]+\.\w+$')
+    age: int = Field(..., description="User's age", ge=0, le=150)
+
+    @field_validator('email')
+    @classmethod
+    def validate_email(cls, v: str) -> str:
+        if not v.strip():
+            raise ValueError("Email cannot be empty")
+        return v.lower()
+```
+
+## Response Format Options
+
+Support multiple output formats for flexibility:
+
+```python
+from enum import Enum
+
+class ResponseFormat(str, Enum):
+    '''Output format for tool responses.'''
+    MARKDOWN = "markdown"
+    JSON = "json"
+
+class UserSearchInput(BaseModel):
+    query: str = Field(..., description="Search query")
+    response_format: ResponseFormat = Field(
+        default=ResponseFormat.MARKDOWN,
+        description="Output format: 'markdown' for human-readable or 'json' for machine-readable"
+    )
+```
+
+**Markdown format**:
+- Use headers, lists, and formatting for clarity
+- Convert timestamps to human-readable format (e.g., "2024-01-15 10:30:00 UTC" instead of epoch)
+- Show display names with IDs in parentheses (e.g., "@john.doe (U123456)")
+- Omit verbose metadata (e.g., show only one profile image URL, not all sizes)
+- Group related information logically
+
+**JSON format**:
+- Return complete, structured data suitable for programmatic processing
+- Include all available fields and metadata
+- Use consistent field names and types
+
+## Pagination Implementation
+
+For tools that list resources:
+
+```python
+class ListInput(BaseModel):
+    limit: Optional[int] = Field(default=20, description="Maximum results to return", ge=1, le=100)
+    offset: Optional[int] = Field(default=0, description="Number of results to skip for pagination", ge=0)
+
+async def list_items(params: ListInput) -> str:
+    # Make API request with pagination
+    data = await api_request(limit=params.limit, offset=params.offset)
+
+    # Return pagination info
+    response = {
+        "total": data["total"],
+        "count": len(data["items"]),
+        "offset": params.offset,
+        "items": data["items"],
+        "has_more": data["total"] > params.offset + len(data["items"]),
+        "next_offset": params.offset + len(data["items"]) if data["total"] > params.offset + len(data["items"]) else None
+    }
+    return json.dumps(response, indent=2)
+```
+
+## Error Handling
+
+Provide clear, actionable error messages:
+
+```python
+def _handle_api_error(e: Exception) -> str:
+    '''Consistent error formatting across all tools.'''
+    if isinstance(e, httpx.HTTPStatusError):
+        if e.response.status_code == 404:
+            return "Error: Resource not found. Please check the ID is correct."
+        elif e.response.status_code == 403:
+            return "Error: Permission denied. You don't have access to this resource."
+        elif e.response.status_code == 429:
+            return "Error: Rate limit exceeded. Please wait before making more requests."
+        return f"Error: API request failed with status {e.response.status_code}"
+    elif isinstance(e, httpx.TimeoutException):
+        return "Error: Request timed out. Please try again."
+    return f"Error: Unexpected error occurred: {type(e).__name__}"
+```
+
+## Shared Utilities
+
+Extract common functionality into reusable functions:
+
+```python
+# Shared API request function
+async def _make_api_request(endpoint: str, method: str = "GET", **kwargs) -> dict:
+    '''Reusable function for all API calls.'''
+    async with httpx.AsyncClient() as client:
+        response = await client.request(
+            method,
+            f"{API_BASE_URL}/{endpoint}",
+            timeout=30.0,
+            **kwargs
+        )
+        response.raise_for_status()
+        return response.json()
+```
+
+## Async/Await Best Practices
+
+Always use async/await for network requests and I/O operations:
+
+```python
+# Good: Async network request
+async def fetch_data(resource_id: str) -> dict:
+    async with httpx.AsyncClient() as client:
+        response = await client.get(f"{API_URL}/resource/{resource_id}")
+        response.raise_for_status()
+        return response.json()
+
+# Bad: Synchronous request
+def fetch_data(resource_id: str) -> dict:
+    response = requests.get(f"{API_URL}/resource/{resource_id}")  # Blocks
+    return response.json()
+```
+
+## Type Hints
+
+Use type hints throughout:
+
+```python
+from typing import Optional, List, Dict, Any
+
+async def get_user(user_id: str) -> Dict[str, Any]:
+    data = await fetch_user(user_id)
+    return {"id": data["id"], "name": data["name"]}
+```
+
+## Tool Docstrings
+
+Every tool must have comprehensive docstrings with explicit type information:
+
+```python
+async def search_users(params: UserSearchInput) -> str:
+    '''
+    Search for users in the Example system by name, email, or team.
+
+    This tool searches across all user profiles in the Example platform,
+    supporting partial matches and various search filters. It does NOT
+    create or modify users, only searches existing ones.
+
+    Args:
+        params (UserSearchInput): Validated input parameters containing:
+            - query (str): Search string to match against names/emails (e.g., "john", "@example.com", "team:marketing")
+            - limit (Optional[int]): Maximum results to return, between 1-100 (default: 20)
+            - offset (Optional[int]): Number of results to skip for pagination (default: 0)
+
+    Returns:
+        str: JSON-formatted string containing search results with the following schema:
+
+        Success response:
+        {
+            "total": int,           # Total number of matches found
+            "count": int,           # Number of results in this response
+            "offset": int,          # Current pagination offset
+            "users": [
+                {
+                    "id": str,      # User ID (e.g., "U123456789")
+                    "name": str,    # Full name (e.g., "John Doe")
+                    "email": str,   # Email address (e.g., "john@example.com")
+                    "team": str     # Team name (e.g., "Marketing") - optional
+                }
+            ]
+        }
+
+        Error response:
+        "Error: <error message>" or "No users found matching '<query>'"
+
+    Examples:
+        - Use when: "Find all marketing team members" -> params with query="team:marketing"
+        - Use when: "Search for John's account" -> params with query="john"
+        - Don't use when: You need to create a user (use example_create_user instead)
+        - Don't use when: You have a user ID and need full details (use example_get_user instead)
+
+    Error Handling:
+        - Input validation errors are handled by Pydantic model
+        - Returns "Error: Rate limit exceeded" if too many requests (429 status)
+        - Returns "Error: Invalid API authentication" if API key is invalid (401 status)
+        - Returns formatted list of results or "No users found matching 'query'"
+    '''
+```
+
+## Complete Example
+
+See below for a complete Python MCP server example:
+
+```python
+#!/usr/bin/env python3
+'''
+MCP Server for Example Service.
+
+This server provides tools to interact with Example API, including user search,
+project management, and data export capabilities.
+'''
+
+from typing import Optional, List, Dict, Any
+from enum import Enum
+import httpx
+from pydantic import BaseModel, Field, field_validator, ConfigDict
+from mcp.server.fastmcp import FastMCP
+
+# Initialize the MCP server
+mcp = FastMCP("example_mcp")
+
+# Constants
+API_BASE_URL = "https://api.example.com/v1"
+
+# Enums
+class ResponseFormat(str, Enum):
+    '''Output format for tool responses.'''
+    MARKDOWN = "markdown"
+    JSON = "json"
+
+# Pydantic Models for Input Validation
+class UserSearchInput(BaseModel):
+    '''Input model for user search operations.'''
+    model_config = ConfigDict(
+        str_strip_whitespace=True,
+        validate_assignment=True
+    )
+
+    query: str = Field(..., description="Search string to match against names/emails", min_length=2, max_length=200)
+    limit: Optional[int] = Field(default=20, description="Maximum results to return", ge=1, le=100)
+    offset: Optional[int] = Field(default=0, description="Number of results to skip for pagination", ge=0)
+    response_format: ResponseFormat = Field(default=ResponseFormat.MARKDOWN, description="Output format")
+
+    @field_validator('query')
+    @classmethod
+    def validate_query(cls, v: str) -> str:
+        if not v.strip():
+            raise ValueError("Query cannot be empty or whitespace only")
+        return v.strip()
+
+# Shared utility functions
+async def _make_api_request(endpoint: str, method: str = "GET", **kwargs) -> dict:
+    '''Reusable function for all API calls.'''
+    async with httpx.AsyncClient() as client:
+        response = await client.request(
+            method,
+            f"{API_BASE_URL}/{endpoint}",
+            timeout=30.0,
+            **kwargs
+        )
+        response.raise_for_status()
+        return response.json()
+
+def _handle_api_error(e: Exception) -> str:
+    '''Consistent error formatting across all tools.'''
+    if isinstance(e, httpx.HTTPStatusError):
+        if e.response.status_code == 404:
+            return "Error: Resource not found. Please check the ID is correct."
+        elif e.response.status_code == 403:
+            return "Error: Permission denied. You don't have access to this resource."
+        elif e.response.status_code == 429:
+            return "Error: Rate limit exceeded. Please wait before making more requests."
+        return f"Error: API request failed with status {e.response.status_code}"
+    elif isinstance(e, httpx.TimeoutException):
+        return "Error: Request timed out. Please try again."
+    return f"Error: Unexpected error occurred: {type(e).__name__}"
+
+# Tool definitions
+@mcp.tool(
+    name="example_search_users",
+    annotations={
+        "title": "Search Example Users",
+        "readOnlyHint": True,
+        "destructiveHint": False,
+        "idempotentHint": True,
+        "openWorldHint": True
+    }
+)
+async def example_search_users(params: UserSearchInput) -> str:
+    '''Search for users in the Example system by name, email, or team.
+
+    [Full docstring as shown above]
+    '''
+    try:
+        # Make API request using validated parameters
+        data = await _make_api_request(
+            "users/search",
+            params={
+                "q": params.query,
+                "limit": params.limit,
+                "offset": params.offset
+            }
+        )
+
+        users = data.get("users", [])
+        total = data.get("total", 0)
+
+        if not users:
+            return f"No users found matching '{params.query}'"
+
+        # Format response based on requested format
+        if params.response_format == ResponseFormat.MARKDOWN:
+            lines = [f"# User Search Results: '{params.query}'", ""]
+            lines.append(f"Found {total} users (showing {len(users)})")
+            lines.append("")
+
+            for user in users:
+                lines.append(f"## {user['name']} ({user['id']})")
+                lines.append(f"- **Email**: {user['email']}")
+                if user.get('team'):
+                    lines.append(f"- **Team**: {user['team']}")
+                lines.append("")
+
+            return "\n".join(lines)
+
+        else:
+            # Machine-readable JSON format
+            import json
+            response = {
+                "total": total,
+                "count": len(users),
+                "offset": params.offset,
+                "users": users
+            }
+            return json.dumps(response, indent=2)
+
+    except Exception as e:
+        return _handle_api_error(e)
+
+if __name__ == "__main__":
+    mcp.run()
+```
+
+---
+
+## Advanced FastMCP Features
+
+### Context Parameter Injection
+
+FastMCP can automatically inject a `Context` parameter into tools for advanced capabilities like logging, progress reporting, resource reading, and user interaction:
+
+```python
+from mcp.server.fastmcp import FastMCP, Context
+
+mcp = FastMCP("example_mcp")
+
+@mcp.tool()
+async def advanced_search(query: str, ctx: Context) -> str:
+    '''Advanced tool with context access for logging and progress.'''
+
+    # Report progress for long operations
+    await ctx.report_progress(0.25, "Starting search...")
+
+    # Log information for debugging
# 226 more lines of .agents/skills/mcp-builder/reference/python_mcp_server.md not shown

