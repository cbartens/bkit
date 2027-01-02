# partial diff coverage: 07017a71233660506d7ac1cd7d1eee996f969cbb...HEAD has 213147 diff lines across 919 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/context.md, .agents/docs.md, .agents/plugins/bkit/agents/bkit-audit-generate.md, .agents/plugins/bkit/agents/bkit-build-challenge-1.md, .agents/plugins/bkit/agents/bkit-build-challenge-2.md, .agents/plugins/bkit/agents/bkit-build-install-skills.md, .agents/plugins/bkit/agents/bkit-build-plan-convert.md, .agents/plugins/bkit/agents/bkit-build-plan-current.md, .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md, .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md, .agents/plugins/bkit/agents/bkit-build-plan-tasks.md, .agents/plugins/bkit/agents/bkit-build-plan-tests.md, .agents/plugins/bkit/agents/bkit-build-plan-verify.md, .agents/plugins/bkit/agents/bkit-build-test-proof.md, .agents/plugins/bkit/agents/bkit-debug-abort-handover.md, .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md, .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md, .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md, .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md, .agents/plugins/bkit/agents/bkit-debug-failure-soak.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md, .agents/plugins/bkit/agents/bkit-design-generate.md, .agents/plugins/bkit/agents/bkit-design-organise.md, .agents/plugins/bkit/agents/bkit-design-review-1.md, .agents/plugins/bkit/agents/bkit-design-review-2.md, .agents/plugins/bkit/agents/bkit-design-spike.md, .agents/plugins/bkit/agents/bkit-design-update.md, .agents/plugins/bkit/agents/bkit-plan-generate.md, .agents/plugins/bkit/agents/bkit-plan-review-1.md, .agents/plugins/bkit/agents/bkit-plan-review-2.md, .agents/plugins/bkit/agents/bkit-plan-scope-check.md, .agents/plugins/bkit/agents/bkit-plan-update.md, .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md, .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md, .agents/plugins/bkit/agents/bkit-ship-update-docs.md, .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md, .agents/plugins/bkit/agents/bkit-utility-update-decisions.md, .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md, .agents/plugins/bkit/agents/bkit-utility-update-documentation.md, .agents/plugins/bkit/agents/bkit-utility-update-failures.md, .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md, .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md, .agents/plugins/bkit/agents/bkit-utility-update-tracker.md, .agents/plugins/bkit/hooks/bkit-gateguard.cjs, .agents/plugins/bkit/hooks/bkit-guardrails.cjs, .agents/plugins/bkit/hooks/bkit-readguard.cjs, .agents/plugins/bkit/hooks/bkit-rules.cjs, .agents/plugins/bkit/skills/bkit-auto/SKILL.md, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-debug/SKILL.md, .agents/plugins/bkit/skills/bkit-design/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/plugins/bkit/skills/manage/SKILL.md, .agents/rules.md, .agents/skills.md, .agents/skills/bkit-auto/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-debug/SKILL.md, .agents/skills/bkit-design/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .agents/skills/hook-development/examples/load-context.sh, .agents/skills/hook-development/examples/validate-bash.sh, .agents/skills/hook-development/examples/validate-write.sh, .agents/skills/hook-development/references/advanced.md, .agents/skills/hook-development/references/migration.md, .agents/skills/hook-development/references/patterns.md, .agents/skills/hook-development/scripts/hook-linter.sh, .agents/skills/hook-development/scripts/README.md, .agents/skills/hook-development/scripts/test-hook.sh, .agents/skills/hook-development/scripts/validate-hook-schema.sh, .agents/skills/hook-development/SKILL.md, .agents/skills/manage/SKILL.md, .agents/skills/modern-javascript-patterns/references/advanced-patterns.md, .agents/skills/modern-javascript-patterns/references/details.md, .agents/skills/modern-javascript-patterns/SKILL.md, .agents/skills/setup-serena-mcp/SKILL.md, .bkit/.env.example, .bkit/allowlist.json, .bkit/authoring.md, .bkit/cli.md, .bkit/cloud.md, .bkit/comparison.md, .bkit/core/.agents/context.md, .bkit/core/.agents/docs.md, .bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs, .bkit/core/.agents/rules.md, .bkit/core/.bkit/authoring.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/cloud.md, .bkit/core/.bkit/comparison.md, .bkit/core/.bkit/install.md, .bkit/core/.bkit/jsonl.md, .bkit/core/.bkit/pipeline.md, .bkit/core/.bkit/prompts.md, .bkit/core/.bkit/providers.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/.bkit/trackers.md, .bkit/core/.bkit/workflows.md, .bkit/core/.codex/hooks/bkit-gateguard.cjs, .bkit/core/.codex/hooks/bkit-guardrails.cjs, .bkit/core/.codex/hooks/bkit-readguard.cjs, .bkit/core/.cursor/hooks/bkit-guardrails.cjs, .bkit/core/.cursor/hooks/bkit-preflight.sh, .bkit/core/.cursor/hooks/bkit-readguard.cjs, .bkit/core/docs/templates/bkit-audit-issues.md, .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts, .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts, .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts, .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts, .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts, .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts, .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts, .bkit/core/engine/audits/repo/agent-wording.test.ts, .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts, .bkit/core/engine/audits/repo/dogfood-templates.test.ts, .bkit/core/engine/audits/repo/lint-staged.integration.test.ts, .bkit/core/engine/audits/repo/local-dev-reachability.test.ts, .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts, .bkit/core/engine/audits/repo/package-json.test.ts, .bkit/core/engine/audits/repo/rules-sync.test.ts, .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts, .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts, .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts, .bkit/core/engine/audits/templates/ci-scripts.test.ts, .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts, .bkit/core/engine/audits/templates/context-templates.test.ts, .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts, .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts, .bkit/core/engine/audits/templates/machine-lock.integration.test.ts, .bkit/core/engine/audits/templates/mcp-toolsets.test.ts, .bkit/core/engine/audits/templates/settings-ask-rules.test.ts, .bkit/core/engine/audits/templates/templates-content.test.ts, .bkit/core/engine/audits/templates/templates.test.ts, .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts, .bkit/core/engine/audits/workflows/ask-point-authority.test.ts, .bkit/core/engine/audits/workflows/catalog-parity.test.ts, .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts, .bkit/core/engine/audits/workflows/close-squash.integration.test.ts, .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts, .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts, .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts, .bkit/core/engine/audits/workflows/language-server-switch.test.ts, .bkit/core/engine/audits/workflows/local-gate-audit.test.ts, .bkit/core/engine/audits/workflows/models-table-parity.test.ts, .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts, .bkit/core/engine/audits/workflows/question-option-format.test.ts, .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts, .bkit/core/engine/audits/workflows/sensitive-files.test.ts, .bkit/core/engine/audits/workflows/ship-invariants.test.ts, .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts, .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts, .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts, .bkit/core/engine/audits/workflows/untrusted-fence.test.ts, .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts, .bkit/core/engine/audits/workflows/workflow-shape.test.ts, .bkit/core/engine/checks/after/auth.test.ts, .bkit/core/engine/checks/after/auth.ts, .bkit/core/engine/checks/after/github.test.ts, .bkit/core/engine/checks/after/github.ts, .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts, .bkit/core/engine/checks/after/host-permissions.test.ts, .bkit/core/engine/checks/after/host-permissions.ts, .bkit/core/engine/checks/after/index.ts, .bkit/core/engine/checks/after/managed.ts, .bkit/core/engine/checks/after/tools.ts, .bkit/core/engine/checks/before/context-fetch.test.ts, .bkit/core/engine/checks/before/context-fetch.ts, .bkit/core/engine/checks/before/env.ts, .bkit/core/engine/checks/before/files.integration.test.ts, .bkit/core/engine/checks/before/files.test.ts, .bkit/core/engine/checks/before/files.ts, .bkit/core/engine/checks/before/index.test.ts, .bkit/core/engine/checks/before/index.ts, .bkit/core/engine/checks/before/repo.ts, .bkit/core/engine/checks/status-holes.test.ts, .bkit/core/engine/checks/status-holes.ts, .bkit/core/engine/checks/tips/catalogue.test.ts, .bkit/core/engine/checks/tips/catalogue.ts, .bkit/core/engine/checks/tips/detect.test.ts, .bkit/core/engine/checks/tips/detect.ts, .bkit/core/engine/checks/tips/index.test.ts, .bkit/core/engine/cli.test.ts, .bkit/core/engine/cli.ts, .bkit/core/engine/commands/analysis.test.ts, .bkit/core/engine/commands/analysis.ts, .bkit/core/engine/commands/ci/ci.ts, .bkit/core/engine/commands/ci/push-gate.test.ts, .bkit/core/engine/commands/ci/push-gate.ts, .bkit/core/engine/commands/comply.integration.test.ts, .bkit/core/engine/commands/comply.ts, .bkit/core/engine/commands/conventions.test.ts, .bkit/core/engine/commands/install/check.integration.test.ts, .bkit/core/engine/commands/install/doctor.integration.test.ts, .bkit/core/engine/commands/install/doctor.test.ts, .bkit/core/engine/commands/install/doctor.ts, .bkit/core/engine/commands/install/install.ts, .bkit/core/engine/commands/install/uninstall.integration.test.ts, .bkit/core/engine/commands/install/uninstall.test.ts, .bkit/core/engine/commands/install/uninstall.ts, .bkit/core/engine/commands/install/upgrade.integration.test.ts, .bkit/core/engine/commands/install/upgrade.ts, .bkit/core/engine/commands/launch.integration.test.ts, .bkit/core/engine/commands/launch.test.ts, .bkit/core/engine/commands/launch.ts, .bkit/core/engine/commands/lib.test.ts, .bkit/core/engine/commands/lib.ts, .bkit/core/engine/commands/registry.ts, .bkit/core/engine/commands/stats.test.ts, .bkit/core/engine/commands/stats.ts, .bkit/core/engine/commands/workflow/branches-sync.test.ts, .bkit/core/engine/commands/workflow/branches.test.ts, .bkit/core/engine/commands/workflow/branches.ts, .bkit/core/engine/commands/workflow/challenge.test.ts, .bkit/core/engine/commands/workflow/challenge.ts, .bkit/core/engine/commands/workflow/completeness.test.ts, .bkit/core/engine/commands/workflow/context.test.ts, .bkit/core/engine/commands/workflow/context.ts, .bkit/core/engine/commands/workflow/counters.test.ts, .bkit/core/engine/commands/workflow/counters.ts, .bkit/core/engine/commands/workflow/decisions.test.ts, .bkit/core/engine/commands/workflow/decisions.ts, .bkit/core/engine/commands/workflow/fids.ts, .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts, .bkit/core/engine/commands/workflow/guard.integration.test.ts, .bkit/core/engine/commands/workflow/issues.test.ts, .bkit/core/engine/commands/workflow/issues.ts, .bkit/core/engine/commands/workflow/junit.test.ts, .bkit/core/engine/commands/workflow/junit.ts, .bkit/core/engine/commands/workflow/ledgers.test.ts, .bkit/core/engine/commands/workflow/ledgers.ts, .bkit/core/engine/commands/workflow/local-dev.test.ts, .bkit/core/engine/commands/workflow/local-dev.ts, .bkit/core/engine/commands/workflow/locks.test.ts, .bkit/core/engine/commands/workflow/loop-defs.test.ts, .bkit/core/engine/commands/workflow/loop-defs.ts, .bkit/core/engine/commands/workflow/loops.test.ts, .bkit/core/engine/commands/workflow/loops.ts, .bkit/core/engine/commands/workflow/open-decision.test.ts, .bkit/core/engine/commands/workflow/open-decision.ts, .bkit/core/engine/commands/workflow/plan-blocks.test.ts, .bkit/core/engine/commands/workflow/plan-blocks.ts, .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts, .bkit/core/engine/commands/workflow/plans.integration.test.ts, .bkit/core/engine/commands/workflow/plans.test.ts, .bkit/core/engine/commands/workflow/plans.ts, .bkit/core/engine/commands/workflow/progress.integration.test.ts, .bkit/core/engine/commands/workflow/prs.test.ts, .bkit/core/engine/commands/workflow/prs.ts, .bkit/core/engine/commands/workflow/repo.test.ts, .bkit/core/engine/commands/workflow/repo.ts, .bkit/core/engine/commands/workflow/review-findings.ts, .bkit/core/engine/commands/workflow/review.integration.test.ts, .bkit/core/engine/commands/workflow/review.ts, .bkit/core/engine/commands/workflow/roadmap.test.ts, .bkit/core/engine/commands/workflow/roadmap.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts, .bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/runs.test.ts, .bkit/core/engine/commands/workflow/runs.ts, .bkit/core/engine/commands/workflow/runtime.test.ts, .bkit/core/engine/commands/workflow/runtime.ts, .bkit/core/engine/commands/workflow/scrub-secrets.ts, .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts, .bkit/core/engine/commands/workflow/skills.test.ts, .bkit/core/engine/commands/workflow/skills.ts, .bkit/core/engine/commands/workflow/status.test.ts, .bkit/core/engine/commands/workflow/status.ts, .bkit/core/engine/commands/workflow/step-table.test.ts, .bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/steps.test.ts, .bkit/core/engine/commands/workflow/steps.ts, .bkit/core/engine/commands/workflow/summary.test.ts, .bkit/core/engine/commands/workflow/summary.ts, .bkit/core/engine/commands/workflow/tasks.test.ts, .bkit/core/engine/commands/workflow/tasks.ts, .bkit/core/engine/commands/workflow/test-identity.test.ts, .bkit/core/engine/commands/workflow/test-identity.ts, .bkit/core/engine/commands/workflow/test-proof.integration.test.ts, .bkit/core/engine/commands/workflow/test-proof.test.ts, .bkit/core/engine/commands/workflow/test-proof.ts, .bkit/core/engine/commands/workflow/tests-base.integration.test.ts, .bkit/core/engine/commands/workflow/tests-base.test.ts, .bkit/core/engine/commands/workflow/tests-base.ts, .bkit/core/engine/commands/workflow/tests-changed.ts, .bkit/core/engine/commands/workflow/tests.test.ts, .bkit/core/engine/commands/workflow/tests.ts, .bkit/core/engine/commands/workflow/time-split.test.ts, .bkit/core/engine/commands/workflow/time-split.ts, .bkit/core/engine/commands/workflow/tracker.integration.test.ts, .bkit/core/engine/commands/workflow/tracker.ts, .bkit/core/engine/commands/workflow/workflows-close.test.ts, .bkit/core/engine/commands/workflow/workflows.integration.test.ts, .bkit/core/engine/commands/workflow/workflows.test.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/worktrees.integration.test.ts, .bkit/core/engine/commands/workflow/worktrees.test.ts, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/install/cloud-env.integration.test.ts, .bkit/core/engine/install/cloud-env.test.ts, .bkit/core/engine/install/cloud-env.ts, .bkit/core/engine/install/codex-config.test.ts, .bkit/core/engine/install/codex-config.ts, .bkit/core/engine/install/hosts.ts, .bkit/core/engine/install/manifest.ts, .bkit/core/engine/install/modules/antigravity.test.ts, .bkit/core/engine/install/modules/antigravity.ts, .bkit/core/engine/install/modules/claude.test.ts, .bkit/core/engine/install/modules/claude.ts, .bkit/core/engine/install/modules/cloud.integration.test.ts, .bkit/core/engine/install/modules/cloud.ts, .bkit/core/engine/install/modules/codex.ts, .bkit/core/engine/install/modules/core.integration.test.ts, .bkit/core/engine/install/modules/core.ts, .bkit/core/engine/install/modules/cursor.ts, .bkit/core/engine/install/modules/index.integration.test.ts, .bkit/core/engine/install/modules/index.ts, .bkit/core/engine/install/modules/opencode.integration.test.ts, .bkit/core/engine/install/modules/opencode.ts, .bkit/core/engine/install/network-allowlist.test.ts, .bkit/core/engine/install/network-allowlist.ts, .bkit/core/engine/install/shell-permissions.test.ts, .bkit/core/engine/install/shell-permissions.ts, .bkit/core/engine/install/version-file.test.ts, .bkit/core/engine/install/version-file.ts, .bkit/core/engine/install/write.integration.test.ts, .bkit/core/engine/install/write.test.ts, .bkit/core/engine/install/write.ts, .bkit/core/engine/ledgers/journal.integration.test.ts, .bkit/core/engine/ledgers/journal.test.ts, .bkit/core/engine/ledgers/journal.ts, .bkit/core/engine/ledgers/migrate.test.ts, .bkit/core/engine/ledgers/migrate.ts, .bkit/core/engine/ledgers/status.test.ts, .bkit/core/engine/ledgers/status.ts, .bkit/core/engine/ledgers/telemetry.test.ts, .bkit/core/engine/ledgers/telemetry.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/engine/render/hosts.test.ts, .bkit/core/engine/render/hosts.ts, .bkit/core/engine/render/models.test.ts, .bkit/core/engine/render/models.ts, .bkit/core/engine/shared/decision-order.test.ts, .bkit/core/engine/shared/decision-order.ts, .bkit/core/engine/shared/egress.ts, .bkit/core/engine/shared/package-roots.test.ts, .bkit/core/engine/shared/package-roots.ts, .bkit/core/engine/shared/settings.test.ts, .bkit/core/engine/shared/settings.ts, .bkit/core/engine/shared/timeouts.ts, .bkit/core/engine/tools/instructions.test.ts, .bkit/core/hooks/gateguard-edit-payload.js, .bkit/core/hooks/gateguard-engine.js, .bkit/core/hooks/guardrails-deny.js, .bkit/core/hooks/guardrails-read.js, .bkit/core/hooks/guardrails-shell.js, .bkit/core/hooks/guardrails-tiers.js, .bkit/core/hooks/readguard-engine.js, .bkit/core/hooks/shell-lex.js, .bkit/core/prompts/bkit-audit-generate.md, .bkit/core/prompts/bkit-build-challenge-1.md, .bkit/core/prompts/bkit-build-challenge-2.md, .bkit/core/prompts/bkit-build-install-skills.md, .bkit/core/prompts/bkit-build-plan-convert.md, .bkit/core/prompts/bkit-build-plan-current.md, .bkit/core/prompts/bkit-build-plan-gaps-remediate.md, .bkit/core/prompts/bkit-build-plan-tasks.md, .bkit/core/prompts/bkit-build-plan-tests.md, .bkit/core/prompts/bkit-build-plan-verify.md, .bkit/core/prompts/bkit-build-test-proof.md, .bkit/core/prompts/bkit-debug-abort-handover.md, .bkit/core/prompts/bkit-debug-failure-diagnose.md, .bkit/core/prompts/bkit-debug-failure-remediate.md, .bkit/core/prompts/bkit-debug-failure-reproduce.md, .bkit/core/prompts/bkit-debug-failure-soak.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-1.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-2.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-3.md, .bkit/core/prompts/bkit-design-generate.md, .bkit/core/prompts/bkit-design-organise.md, .bkit/core/prompts/bkit-design-review-1.md, .bkit/core/prompts/bkit-design-review-2.md, .bkit/core/prompts/bkit-design-spike.md, .bkit/core/prompts/bkit-design-update.md, .bkit/core/prompts/bkit-plan-generate.md, .bkit/core/prompts/bkit-plan-review-1.md, .bkit/core/prompts/bkit-plan-review-2.md, .bkit/core/prompts/bkit-plan-scope-check.md, .bkit/core/prompts/bkit-plan-update.md, .bkit/core/prompts/bkit-ship-conflict-resolve.md, .bkit/core/prompts/bkit-ship-deferred-sweep.md, .bkit/core/prompts/bkit-ship-update-docs.md, .bkit/core/prompts/bkit-utility-compress-markdown.md, .bkit/core/prompts/bkit-utility-update-decisions.md, .bkit/core/prompts/bkit-utility-update-deferrals.md, .bkit/core/prompts/bkit-utility-update-documentation.md, .bkit/core/prompts/bkit-utility-update-failures.md, .bkit/core/prompts/bkit-utility-update-knowledge.md, .bkit/core/prompts/bkit-utility-update-roadmap.md, .bkit/core/prompts/bkit-utility-update-tracker.md, .bkit/core/workflows/bkit-auto.md, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-design.md, .bkit/core/workflows/bkit-plan.md, .bkit/core/workflows/bkit-ship.md, .bkit/friction.jsonl, .bkit/install.md, .bkit/instructions.md, .bkit/issues.jsonl, .bkit/jsonl.md, .bkit/LICENSE.md, .bkit/pipeline.md, .bkit/prompts.md, .bkit/providers.md, .bkit/README.md, .bkit/router.md, .bkit/shared/.agents/plugins/bkit/bkit-cloud.md, .bkit/shared/.bkit/.env.example, .bkit/shared/.claude/bkit-cloud.md, .bkit/shared/.codex/bkit-cloud.md, .bkit/shared/.cursor/bkit-cloud.md, .bkit/shared/.cursor/hooks.json, .bkit/shared/gitignore, .bkit/stats.jsonl, .bkit/stats.md, .bkit/templates.md, .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh, .bkit/templates/.cursor/Dockerfile, .bkit/templates/.cursor/environment.json, .bkit/templates/.github/workflows/bkit-cloud.yml, .bkit/templates/.husky/pre-push, .bkit/templates/.serena/project.yml, .bkit/templates/.vale.ini, .bkit/templates/context/bkit-graphify.md, .bkit/templates/context/bkit-serena.md, .bkit/templates/docs/testing.md, .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs, .bkit/templates/scripts/ci/bkit-check-capstone.mjs, .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs, .bkit/templates/scripts/ci/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-machine-lock.sh, .bkit/templates/scripts/ci/bkit-test-awake.mjs, .bkit/templates/scripts/ci/bkit-test-awake.test.mjs, .bkit/templates/scripts/ci/bkit-unit-budget.mjs, .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs, .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs, .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs, .bkit/templates/scripts/graphify/bkit-graphify.sh, .bkit/templates/scripts/serena/bkit-serena-mcp.sh, .bkit/templates/scripts/serena/bkit-serena.codex.toml, .bkit/templates/scripts/serena/bkit-serena.context.yml, .bkit/templates/scripts/serena/bkit-serena.locked.context.yml, .bkit/templates/scripts/serena/bkit-serena.mcp.json, .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs, .bkit/templates/slop-scan.config.json, .bkit/templates/tracker/bkit-tracker-guide.md, .bkit/trackers.md, .bkit/version, .bkit/workflows.md, .claude/agents/bkit-audit-generate.md, .claude/agents/bkit-build-challenge-1.md, .claude/agents/bkit-build-challenge-2.md, .claude/agents/bkit-build-install-skills.md, .claude/agents/bkit-build-plan-convert.md, .claude/agents/bkit-build-plan-current.md, .claude/agents/bkit-build-plan-gaps-remediate-raised.md, .claude/agents/bkit-build-plan-gaps-remediate.md, .claude/agents/bkit-build-plan-tasks.md, .claude/agents/bkit-build-plan-tests.md, .claude/agents/bkit-build-plan-verify.md, .claude/agents/bkit-build-test-proof.md, .claude/agents/bkit-debug-abort-handover.md, .claude/agents/bkit-debug-failure-diagnose-raised.md, .claude/agents/bkit-debug-failure-diagnose.md, .claude/agents/bkit-debug-failure-remediate.md, .claude/agents/bkit-debug-failure-reproduce.md, .claude/agents/bkit-debug-failure-soak.md, .claude/agents/bkit-design-brainstorm-ideate-1.md, .claude/agents/bkit-design-brainstorm-ideate-2.md, .claude/agents/bkit-design-brainstorm-ideate-3.md, .claude/agents/bkit-design-generate.md, .claude/agents/bkit-design-organise.md, .claude/agents/bkit-design-review-1.md, .claude/agents/bkit-design-review-2.md, .claude/agents/bkit-design-spike.md, .claude/agents/bkit-design-update.md, .claude/agents/bkit-plan-generate.md, .claude/agents/bkit-plan-review-1.md, .claude/agents/bkit-plan-review-2.md, .claude/agents/bkit-plan-scope-check.md, .claude/agents/bkit-plan-update.md, .claude/agents/bkit-ship-conflict-resolve.md, .claude/agents/bkit-ship-deferred-sweep.md, .claude/agents/bkit-ship-update-docs.md, .claude/agents/bkit-utility-compress-markdown.md, .claude/agents/bkit-utility-update-decisions.md, .claude/agents/bkit-utility-update-deferrals.md, .claude/agents/bkit-utility-update-documentation.md, .claude/agents/bkit-utility-update-failures.md, .claude/agents/bkit-utility-update-knowledge.md, .claude/agents/bkit-utility-update-roadmap.md, .claude/agents/bkit-utility-update-tracker.md, .claude/agents/utility-new-release.md, .claude/agents/utility-pre-release-check.md, .claude/commands/bkit-auto.md, .claude/commands/bkit-build.md, .claude/commands/bkit-debug.md, .claude/commands/bkit-design.md, .claude/commands/bkit-plan.md, .claude/commands/bkit-ship.md, .claude/commands/manage.md, .claude/hooks/bkit-cloud-bootstrap.sh, .claude/hooks/bkit-gateguard.cjs, .claude/hooks/bkit-guardrails.cjs, .claude/hooks/bkit-preflight.sh, .claude/hooks/bkit-readguard.cjs, .claude/settings.json, .claude/skills/hook-development, .claude/skills/node, .codex/agents/bkit-audit-generate.toml, .codex/agents/bkit-build-challenge-1.toml, .codex/agents/bkit-build-challenge-2.toml, .codex/agents/bkit-build-install-skills.toml, .codex/agents/bkit-build-plan-convert.toml, .codex/agents/bkit-build-plan-current.toml, .codex/agents/bkit-build-plan-gaps-remediate-raised.toml, .codex/agents/bkit-build-plan-gaps-remediate.toml, .codex/agents/bkit-build-plan-tasks.toml, .codex/agents/bkit-build-plan-tests.toml, .codex/agents/bkit-build-plan-verify.toml, .codex/agents/bkit-build-test-proof.toml, .codex/agents/bkit-debug-abort-handover.toml, .codex/agents/bkit-debug-failure-diagnose-raised.toml, .codex/agents/bkit-debug-failure-diagnose.toml, .codex/agents/bkit-debug-failure-remediate.toml, .codex/agents/bkit-debug-failure-reproduce.toml, .codex/agents/bkit-debug-failure-soak.toml, .codex/agents/bkit-design-brainstorm-ideate-1.toml, .codex/agents/bkit-design-brainstorm-ideate-2.toml, .codex/agents/bkit-design-brainstorm-ideate-3.toml, .codex/agents/bkit-design-generate.toml, .codex/agents/bkit-design-organise.toml, .codex/agents/bkit-design-review-1.toml, .codex/agents/bkit-design-review-2.toml, .codex/agents/bkit-design-spike.toml, .codex/agents/bkit-design-update.toml, .codex/agents/bkit-plan-generate.toml, .codex/agents/bkit-plan-review-1.toml, .codex/agents/bkit-plan-review-2.toml, .codex/agents/bkit-plan-scope-check.toml, .codex/agents/bkit-plan-update.toml, .codex/agents/bkit-ship-conflict-resolve.toml, .codex/agents/bkit-ship-deferred-sweep.toml, .codex/agents/bkit-ship-update-docs.toml, .codex/agents/bkit-utility-compress-markdown.toml, .codex/agents/bkit-utility-update-decisions.toml, .codex/agents/bkit-utility-update-deferrals.toml, .codex/agents/bkit-utility-update-documentation.toml, .codex/agents/bkit-utility-update-failures.toml, .codex/agents/bkit-utility-update-knowledge.toml, .codex/agents/bkit-utility-update-roadmap.toml, .codex/agents/bkit-utility-update-tracker.toml, .codex/agents/utility-new-release.toml, .codex/agents/utility-pre-release-check.toml, .codex/config.toml, .codex/hooks/bkit-gateguard.cjs, .codex/hooks/bkit-guardrails.cjs, .codex/hooks/bkit-readguard.cjs, .codex/hooks/bkit-rules.cjs, .codex/rules/bkit.rules, .cursor/agents/bkit-audit-generate.md, .cursor/agents/bkit-build-challenge-1.md, .cursor/agents/bkit-build-challenge-2.md, .cursor/agents/bkit-build-install-skills.md, .cursor/agents/bkit-build-plan-convert.md, .cursor/agents/bkit-build-plan-current.md, .cursor/agents/bkit-build-plan-gaps-remediate-raised.md, .cursor/agents/bkit-build-plan-gaps-remediate.md, .cursor/agents/bkit-build-plan-tasks.md, .cursor/agents/bkit-build-plan-tests.md, .cursor/agents/bkit-build-plan-verify.md, .cursor/agents/bkit-build-test-proof.md, .cursor/agents/bkit-debug-abort-handover.md, .cursor/agents/bkit-debug-failure-diagnose-raised.md, .cursor/agents/bkit-debug-failure-diagnose.md, .cursor/agents/bkit-debug-failure-remediate.md, .cursor/agents/bkit-debug-failure-reproduce.md, .cursor/agents/bkit-debug-failure-soak.md, .cursor/agents/bkit-design-brainstorm-ideate-1.md, .cursor/agents/bkit-design-brainstorm-ideate-2.md, .cursor/agents/bkit-design-brainstorm-ideate-3.md, .cursor/agents/bkit-design-generate.md, .cursor/agents/bkit-design-organise.md, .cursor/agents/bkit-design-review-1.md, .cursor/agents/bkit-design-review-2.md, .cursor/agents/bkit-design-spike.md, .cursor/agents/bkit-design-update.md, .cursor/agents/bkit-plan-generate.md, .cursor/agents/bkit-plan-review-1.md, .cursor/agents/bkit-plan-review-2.md, .cursor/agents/bkit-plan-scope-check.md, .cursor/agents/bkit-plan-update.md, .cursor/agents/bkit-ship-conflict-resolve.md, .cursor/agents/bkit-ship-deferred-sweep.md, .cursor/agents/bkit-ship-update-docs.md, .cursor/agents/bkit-utility-compress-markdown.md, .cursor/agents/bkit-utility-update-decisions.md, .cursor/agents/bkit-utility-update-deferrals.md, .cursor/agents/bkit-utility-update-documentation.md, .cursor/agents/bkit-utility-update-failures.md, .cursor/agents/bkit-utility-update-knowledge.md, .cursor/agents/bkit-utility-update-roadmap.md, .cursor/agents/bkit-utility-update-tracker.md, .cursor/cli.json, .cursor/commands/bkit-auto.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-debug.md, .cursor/commands/bkit-design.md, .cursor/commands/bkit-plan.md, .cursor/commands/bkit-ship.md, .cursor/commands/manage.md, .cursor/Dockerfile, .cursor/environment.json, .cursor/hooks.json, .cursor/hooks/bkit-gateguard.cjs, .cursor/hooks/bkit-guardrails.cjs, .cursor/hooks/bkit-preflight.sh, .cursor/hooks/bkit-readguard.cjs, .cursor/rules/bkit-rules.mdc, .gitattributes, .github/assets/bkit-how-ai-llms-produce-answers.pdf, .github/assets/bkit-how-ai-llms-produce-answers.pptx, .github/assets/bkit-models-dark.png, .github/assets/bkit-models-dark.svg, .github/assets/bkit-models-light.png, .github/assets/bkit-models-light.svg, .github/assets/bkit-pipeline-dark.png, .github/assets/bkit-pipeline-dark.svg, .github/assets/bkit-pipeline-light.png, .github/assets/bkit-pipeline-light.svg, .github/workflows/bkit-cloud.yml, .gitignore, .husky/pre-push, .lintstagedrc.json, .mcp.json, .nvmrc, .opencode/agents/bkit-audit-generate.md, .opencode/agents/bkit-build-challenge-1.md, .opencode/agents/bkit-build-challenge-2.md, .opencode/agents/bkit-build-install-skills.md, .opencode/agents/bkit-build-plan-convert.md, .opencode/agents/bkit-build-plan-current.md, .opencode/agents/bkit-build-plan-gaps-remediate-raised.md, .opencode/agents/bkit-build-plan-gaps-remediate.md, .opencode/agents/bkit-build-plan-tasks.md, .opencode/agents/bkit-build-plan-tests.md, .opencode/agents/bkit-build-plan-verify.md, .opencode/agents/bkit-build-test-proof.md, .opencode/agents/bkit-debug-abort-handover.md, .opencode/agents/bkit-debug-failure-diagnose-raised.md, .opencode/agents/bkit-debug-failure-diagnose.md, .opencode/agents/bkit-debug-failure-remediate.md, .opencode/agents/bkit-debug-failure-reproduce.md, .opencode/agents/bkit-debug-failure-soak.md, .opencode/agents/bkit-design-brainstorm-ideate-1.md, .opencode/agents/bkit-design-brainstorm-ideate-2.md, .opencode/agents/bkit-design-brainstorm-ideate-3.md, .opencode/agents/bkit-design-generate.md, .opencode/agents/bkit-design-organise.md, .opencode/agents/bkit-design-review-1.md, .opencode/agents/bkit-design-review-2.md, .opencode/agents/bkit-design-spike.md, .opencode/agents/bkit-design-update.md, .opencode/agents/bkit-plan-generate.md, .opencode/agents/bkit-plan-review-1.md, .opencode/agents/bkit-plan-review-2.md, .opencode/agents/bkit-plan-scope-check.md, .opencode/agents/bkit-plan-update.md, .opencode/agents/bkit-ship-conflict-resolve.md, .opencode/agents/bkit-ship-deferred-sweep.md, .opencode/agents/bkit-ship-update-docs.md, .opencode/agents/bkit-utility-compress-markdown.md, .opencode/agents/bkit-utility-update-decisions.md, .opencode/agents/bkit-utility-update-deferrals.md, .opencode/agents/bkit-utility-update-documentation.md, .opencode/agents/bkit-utility-update-failures.md, .opencode/agents/bkit-utility-update-knowledge.md, .opencode/agents/bkit-utility-update-roadmap.md, .opencode/agents/bkit-utility-update-tracker.md, .opencode/agents/utility-new-release.md, .opencode/agents/utility-pre-release-check.md, .opencode/commands/bkit-auto.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-debug.md, .opencode/commands/bkit-design.md, .opencode/commands/bkit-plan.md, .opencode/commands/bkit-ship.md, .opencode/commands/manage.md, .opencode/opencode.json, .opencode/plugin/bkit-gateguard.js, .opencode/plugin/bkit-guardrails.js, .opencode/plugin/bkit-readguard.js, .opencode/plugin/bkit-rules.js, .serena/project.yml, .vale.ini, AGENTS.md, CHANGELOG.md, CLAUDE.md, CONTRIBUTING.md, DETAILS.md, dist/checks/after/auth.js, dist/checks/after/github.js, dist/checks/after/host-permissions.js, dist/checks/after/index.js, dist/checks/after/managed.js, dist/checks/after/tools.js, dist/checks/before/context-fetch.js, dist/checks/before/env.js, dist/checks/before/files.js, dist/checks/before/index.js, dist/checks/before/repo.js, dist/checks/status-holes.js, dist/checks/tips/catalogue.js, dist/checks/tips/detect.js, dist/cli.js, dist/commands/analysis.js, dist/commands/ci/ci.js, dist/commands/ci/push-gate.js, dist/commands/comply.js, dist/commands/install/doctor.js, dist/commands/install/install.js, dist/commands/install/uninstall.js, dist/commands/install/upgrade.js, dist/commands/launch.js, dist/commands/lib.js, dist/commands/registry.js, dist/commands/stats.js, dist/commands/workflow/branches.js, dist/commands/workflow/challenge.js, dist/commands/workflow/context.js, dist/commands/workflow/counters.js, dist/commands/workflow/decisions.js, dist/commands/workflow/fids.js, dist/commands/workflow/issues.js, dist/commands/workflow/junit.js, dist/commands/workflow/ledgers.js, dist/commands/workflow/local-dev.js, dist/commands/workflow/loop-defs.js, dist/commands/workflow/loops.js, dist/commands/workflow/open-decision.js, dist/commands/workflow/plan-blocks.js, dist/commands/workflow/plans.js, dist/commands/workflow/prs.js, dist/commands/workflow/repo.js, dist/commands/workflow/review-findings.js, dist/commands/workflow/review.js, dist/commands/workflow/roadmap.js, dist/commands/workflow/run-facts.js, dist/commands/workflow/runs.js, dist/commands/workflow/runtime.js, dist/commands/workflow/scrub-secrets.js, dist/commands/workflow/skills.js, dist/commands/workflow/status.js, dist/commands/workflow/step-table.js, dist/commands/workflow/steps.js, dist/commands/workflow/summary.js, dist/commands/workflow/tasks.js, dist/commands/workflow/test-identity.js, dist/commands/workflow/test-proof.js, dist/commands/workflow/tests-base.js, dist/commands/workflow/tests-changed.js, dist/commands/workflow/tests.js, dist/commands/workflow/time-split.js, dist/commands/workflow/tracker.js, dist/commands/workflow/workflows.js, dist/commands/workflow/worktrees.js, dist/install/cloud-env.js, dist/install/codex-config.js, dist/install/hosts.js, dist/install/manifest.js, dist/install/modules/antigravity.js, dist/install/modules/claude.js, dist/install/modules/cloud.js, dist/install/modules/codex.js, dist/install/modules/core.js, dist/install/modules/cursor.js, dist/install/modules/index.js, dist/install/modules/opencode.js, dist/install/network-allowlist.js, dist/install/shell-permissions.js, dist/install/version-file.js, dist/install/write.js, dist/ledgers/journal.js, dist/ledgers/migrate.js, dist/ledgers/status.js, dist/ledgers/telemetry.js, dist/render/hosts.js, dist/render/models.js, dist/shared/decision-order.js, dist/shared/egress.js, dist/shared/package-roots.js, dist/shared/settings.js, dist/shared/timeouts.js, docs/architecture.md, docs/areas.md, docs/audits/202612/friction.md, docs/audits/202612/harvest.md, docs/capabilities.md, docs/data-schema.md, docs/decisions.jsonl, docs/deferrals.jsonl, docs/deployments.md, docs/failures.jsonl, docs/knowledge.jsonl, docs/migrations.md, docs/observability.md, docs/roadmap.md, docs/security.md, docs/setup.md, docs/technology.md, docs/templates/bkit-audit-accessibility.md, docs/templates/bkit-audit-adoption.md, docs/templates/bkit-audit-agents.md, docs/templates/bkit-audit-aio-seo.md, docs/templates/bkit-audit-analytics.md, docs/templates/bkit-audit-annotations.md, docs/templates/bkit-audit-app-performance.md, docs/templates/bkit-audit-app-store.md, docs/templates/bkit-audit-architecture.md, docs/templates/bkit-audit-ci-performance.md, docs/templates/bkit-audit-config.md, docs/templates/bkit-audit-cost.md, docs/templates/bkit-audit-coverage.md, docs/templates/bkit-audit-database.md, docs/templates/bkit-audit-dead-code.md, docs/templates/bkit-audit-deferrals.md, docs/templates/bkit-audit-dependencies.md, docs/templates/bkit-audit-documentation.md, docs/templates/bkit-audit-duplication.md, docs/templates/bkit-audit-failures.md, docs/templates/bkit-audit-flakes.md, docs/templates/bkit-audit-gates.md, docs/templates/bkit-audit-issues.md, docs/templates/bkit-audit-llm.md, docs/templates/bkit-audit-logs.md, docs/templates/bkit-audit-models.md, docs/templates/bkit-audit-privacy.md, docs/templates/bkit-audit-prompts.md, docs/templates/bkit-audit-red-team.md, docs/templates/bkit-audit-reliability.md, docs/templates/bkit-audit-repo.md, docs/templates/bkit-audit-security.md, docs/templates/bkit-audit-slop.md, docs/templates/bkit-audit-testing.md, docs/templates/bkit-audit-usability.md, docs/templates/bkit-plan.md, docs/testing.md, GEMINI.md, package.json, pnpm-lock.yaml, pnpm-workspace.yaml, README.md, scripts/ci/bkit-check-capstone.mjs, scripts/ci/bkit-check-dependency-audit.mjs, scripts/ci/bkit-machine-lock.sh, scripts/ci/bkit-test-awake.mjs, scripts/ci/bkit-test-awake.test.mjs, scripts/ci/bkit-test-file.mjs, scripts/ci/bkit-test-powers.mjs, scripts/ci/bkit-test-powers.test.mjs, scripts/ci/lanes/bkit-resolve-push-base.mjs, scripts/cleanup/bkit-disk-prune.mjs, scripts/cleanup/bkit-tmp-prune.mjs, scripts/gate/bkit-check-staged.mjs, scripts/gate/bkit-gate-changed.mjs, scripts/gate/bkit-gate-changed.test.mjs, scripts/gate/bkit-text-ceiling.json, scripts/gate/bkit-text-ceiling.mjs, scripts/graphify/bkit-graphify.sh, scripts/harvest/bkit-harvest.mjs, scripts/harvest/bkit-harvest.test.mjs, scripts/harvest/fixtures/five-hosts-stats.md, scripts/readme/readme-art.mjs, scripts/serena/bkit-serena-mcp.sh, scripts/serena/bkit-serena.codex.toml, scripts/serena/bkit-serena.context.yml, scripts/serena/bkit-serena.locked.context.yml, scripts/serena/bkit-serena.mcp.json, scripts/slop/bkit-slop-type-suppression.mjs, skills-lock.json, slop-scan.config.json, tests/experiments/hooks/bkit-hook-probe.md, tests/experiments/tracker/bkit-tracker-contract.ts, tests/fixtures/guard-tiers/hard.json, tests/fixtures/loop-router.ts, tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt, tests/manual/machine-lock-race.manual.ts, tests/manual/progress-line-phone-width.manual.md, tests/manual/vitest.config.ts, tests/shell/bkit-cloud-bootstrap-preflight.bats, tests/shell/bkit-graphify-refresh.bats, tests/shell/setup_suite.bash, vitest.branches-fixture.ts, vitest.config.ts, vitest.setup.ts, vitest.workflows-fixture.ts

 .agents/context.md                                 |    48 +-
 .agents/docs.md                                    |    20 +-
 .agents/plugins/bkit/agents/bkit-audit-generate.md |     6 +-
 .../plugins/bkit/agents/bkit-build-challenge-1.md  |     8 +-
 .../plugins/bkit/agents/bkit-build-challenge-2.md  |    10 +-
 .../bkit/agents/bkit-build-install-skills.md       |    42 +-
 .../plugins/bkit/agents/bkit-build-plan-convert.md |     9 +-
 .../plugins/bkit/agents/bkit-build-plan-current.md |     6 +-
 .../bkit-build-plan-gaps-remediate-raised.md       |   152 +
 .../bkit/agents/bkit-build-plan-gaps-remediate.md  |    27 +-
 .../plugins/bkit/agents/bkit-build-plan-tasks.md   |    33 +-
 .../plugins/bkit/agents/bkit-build-plan-tests.md   |    26 +-
 .../plugins/bkit/agents/bkit-build-plan-verify.md  |    20 +-
 .../plugins/bkit/agents/bkit-build-test-proof.md   |    86 +
 .../bkit/agents/bkit-debug-abort-handover.md       |     2 +-
 .../agents/bkit-debug-failure-diagnose-raised.md   |   206 +
 .../bkit/agents/bkit-debug-failure-diagnose.md     |    39 +-
 .../bkit/agents/bkit-debug-failure-remediate.md    |    14 +-
 .../bkit/agents/bkit-debug-failure-reproduce.md    |     6 +-
 .../plugins/bkit/agents/bkit-debug-failure-soak.md |    12 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-1.md |     4 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-2.md |     4 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-3.md |     4 +-
 .../plugins/bkit/agents/bkit-design-generate.md    |     8 +-
 .../plugins/bkit/agents/bkit-design-organise.md    |     2 +-
 .../plugins/bkit/agents/bkit-design-review-1.md    |     6 +-
 .../plugins/bkit/agents/bkit-design-review-2.md    |     2 +-
 .agents/plugins/bkit/agents/bkit-design-spike.md   |     2 +-
 .agents/plugins/bkit/agents/bkit-design-update.md  |     8 +-
 .agents/plugins/bkit/agents/bkit-plan-generate.md  |    12 +-
 .agents/plugins/bkit/agents/bkit-plan-review-1.md  |    10 +-
 .agents/plugins/bkit/agents/bkit-plan-review-2.md  |     5 +-
 .../plugins/bkit/agents/bkit-plan-scope-check.md   |     2 +-
 .agents/plugins/bkit/agents/bkit-plan-update.md    |    10 +-
 .../bkit/agents/bkit-ship-conflict-resolve.md      |     2 +-
 .../bkit/agents/bkit-ship-deferred-sweep.md        |     2 +-
 .../plugins/bkit/agents/bkit-ship-update-docs.md   |     2 +-
 .../bkit/agents/bkit-utility-compress-markdown.md  |     2 +-
 .../bkit/agents/bkit-utility-update-decisions.md   |     4 +-
 .../bkit/agents/bkit-utility-update-deferrals.md   |     4 +-
 .../agents/bkit-utility-update-documentation.md    |     2 +-
 .../bkit/agents/bkit-utility-update-failures.md    |     4 +-
 .../bkit/agents/bkit-utility-update-knowledge.md   |     4 +-
 .../bkit/agents/bkit-utility-update-roadmap.md     |     6 +-
 .../bkit/agents/bkit-utility-update-tracker.md     |    23 +-
 .agents/plugins/bkit/hooks/bkit-gateguard.cjs      |    79 +-
 .agents/plugins/bkit/hooks/bkit-guardrails.cjs     |   455 +-
 .agents/plugins/bkit/hooks/bkit-readguard.cjs      |   188 +-
 .agents/plugins/bkit/hooks/bkit-rules.cjs          |     2 +-
 .agents/plugins/bkit/skills/bkit-auto/SKILL.md     |    12 +-
 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |   520 +-
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |   142 +-
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |    91 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |   101 +-
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |   283 +-
 .agents/plugins/bkit/skills/manage/SKILL.md        |   706 ++
 .agents/rules.md                                   |    63 +-
 .agents/skills.md                                  |     7 +-
 .agents/skills/bkit-auto/SKILL.md                  |    12 +-
 .agents/skills/bkit-build/SKILL.md                 |   516 +-
 .agents/skills/bkit-debug/SKILL.md                 |   138 +-
 .agents/skills/bkit-design/SKILL.md                |    87 +-
 .agents/skills/bkit-plan/SKILL.md                  |    97 +-
 .agents/skills/bkit-ship/SKILL.md                  |   279 +-
 .agents/skills/hook-development/SKILL.md           |   712 ++
 .../hook-development/examples/load-context.sh      |    55 +
 .../hook-development/examples/validate-bash.sh     |    43 +
 .../hook-development/examples/validate-write.sh    |    38 +
 .../skills/hook-development/references/advanced.md |   479 +
 .../hook-development/references/migration.md       |   369 +
 .../skills/hook-development/references/patterns.md |   346 +
 .agents/skills/hook-development/scripts/README.md  |   164 +
 .../skills/hook-development/scripts/hook-linter.sh |   153 +
 .../skills/hook-development/scripts/test-hook.sh   |   252 +
 .../scripts/validate-hook-schema.sh                |   159 +
 .agents/skills/manage/SKILL.md                     |   710 ++
 .agents/skills/modern-javascript-patterns/SKILL.md |    43 -
 .../references/advanced-patterns.md                |   487 -
 .../references/details.md                          |   457 -
 .agents/skills/setup-serena-mcp/SKILL.md           |     2 +
 .bkit/.env.example                                 |    15 +-
 .bkit/LICENSE.md                                   |     2 +-
 .bkit/README.md                                    |    14 +-
 .bkit/allowlist.json                               |     6 +-
 .bkit/authoring.md                                 |    35 +-
 .bkit/cli.md                                       |    60 +-
 .bkit/cloud.md                                     |   373 +-
 .bkit/comparison.md                                |     8 +-
 .bkit/core/.agents/context.md                      |    11 +-
 .bkit/core/.agents/docs.md                         |     2 +-
 .../.agents/plugins/bkit/hooks/bkit-gateguard.cjs  |     2 +-
 .bkit/core/.agents/rules.md                        |    44 +-
 .bkit/core/.bkit/README.md                         |    12 +-
 .bkit/core/.bkit/authoring.md                      |    31 +-
 .bkit/core/.bkit/cli.md                            |    58 +-
 .bkit/core/.bkit/cloud.md                          |   371 +-
 .bkit/core/.bkit/comparison.md                     |     6 +-
 .bkit/core/.bkit/install.md                        |    37 +-
 .bkit/core/.bkit/jsonl.md                          |    47 +-
 .bkit/core/.bkit/pipeline.md                       |    25 +-
 .bkit/core/.bkit/prompts.md                        |   292 +-
 .bkit/core/.bkit/providers.md                      |   270 +-
 .bkit/core/.bkit/templates.md                      |   105 +-
 .bkit/core/.bkit/trackers.md                       |     8 +-
 .bkit/core/.bkit/workflows.md                      |   561 +-
 .bkit/core/.codex/hooks/bkit-gateguard.cjs         |     8 +-
 .bkit/core/.codex/hooks/bkit-guardrails.cjs        |     8 +-
 .bkit/core/.codex/hooks/bkit-readguard.cjs         |     5 +-
 .bkit/core/.cursor/hooks/bkit-guardrails.cjs       |     4 +-
 .bkit/core/.cursor/hooks/bkit-preflight.sh         |    22 -
 .bkit/core/.cursor/hooks/bkit-readguard.cjs        |     7 +-
 .bkit/core/docs/templates/bkit-audit-issues.md     |     2 +-
 .../hooks/codex-hook-commands.integration.test.ts  |    92 +
 .../hooks/gateguard-claude.integration.test.ts     |    79 +
 .../hooks/gateguard-parity.integration.test.ts     |   337 +
 .../guardrails-antigravity.integration.test.ts     |    91 +
 .../hooks/guardrails-cursor.integration.test.ts    |    58 +
 .../hooks/guardrails-parity.integration.test.ts    |   227 +-
 .../hooks/guardrails-tiers.integration.test.ts     |    33 +-
 .../engine/audits/hooks/guardrails-tiers.test.ts   |   477 +-
 .../audits/hooks/preflight-sh.integration.test.ts  |   132 +-
 .../hooks/readguard-parity.integration.test.ts     |   167 +-
 .../engine/audits/repo/agent-text-ceiling.test.ts  |   418 +-
 .../core/engine/audits/repo/agent-wording.test.ts  |    75 +-
 .../repo/bats-setup-suite.integration.test.ts      |    21 +-
 .../engine/audits/repo/dogfood-templates.test.ts   |    45 +-
 .../audits/repo/lint-staged.integration.test.ts    |   420 +
 .../audits/repo/local-dev-reachability.test.ts     |   303 +
 .../audits/repo/no-node-modules-symlink.test.ts    |    12 +-
 .bkit/core/engine/audits/repo/package-json.test.ts |   131 +-
 .bkit/core/engine/audits/repo/rules-sync.test.ts   |    15 +
 .../repo/vitest-child-deadline.integration.test.ts |    19 +-
 ...est-temp-folder-git-ceiling.integration.test.ts |    91 +
 .../audits/repo/vitest-timeout-budget.test.ts      |    36 +-
 .../engine/audits/templates/ci-scripts.test.ts     |   230 +
 .../templates/cloud-ctx-step.integration.test.ts   |   864 +-
 .../audits/templates/context-templates.test.ts     |    78 +
 .../disk-prune-worktrees.integration.test.ts       |     9 +-
 .../templates/husky-pre-push.integration.test.ts   |    23 +-
 .../templates/machine-lock.integration.test.ts     |   205 +-
 .../engine/audits/templates/mcp-toolsets.test.ts   |    74 +
 .../audits/templates/settings-ask-rules.test.ts    |     2 +
 .../audits/templates/templates-content.test.ts     |   442 +-
 .../core/engine/audits/templates/templates.test.ts |     5 +
 .../workflow-templates.integration.test.ts         |   204 +-
 .../audits/workflows/ask-point-authority.test.ts   |   648 +-
 .../engine/audits/workflows/catalog-parity.test.ts |    21 +
 .../workflows/ci-dispatch-gate-alignment.test.ts   |    54 +-
 .../workflows/close-squash.integration.test.ts     |   421 +-
 .../audits/workflows/comply-gate-wiring.test.ts    |     2 +-
 .../audits/workflows/counter-prose-audit.test.ts   |   102 +-
 .../debug-ci-evidence.integration.test.ts          |    23 +-
 .../workflows/language-server-switch.test.ts       |   121 +
 .../audits/workflows/local-gate-audit.test.ts      |   351 +-
 .../audits/workflows/models-table-parity.test.ts   |    56 +-
 .../audits/workflows/owner-wait-rows.test.ts       |   147 +-
 .../workflows/question-option-format.test.ts       |    93 +-
 .../audits/workflows/runtime-prose-audit.test.ts   |    22 +
 .../audits/workflows/sensitive-files.test.ts       |   465 +-
 .../audits/workflows/ship-invariants.test.ts       |   287 +-
 .../workflows/ship-verdict.integration.test.ts     |   312 +-
 .../audits/workflows/skip-ci-subject-audit.test.ts |    11 +-
 .../workflows/telemetry-workflow-writers.test.ts   |     2 +-
 .../audits/workflows/untrusted-fence.test.ts       |    16 +
 .../audits/workflows/workflow-fence-syntax.test.ts |    17 +-
 .../engine/audits/workflows/workflow-shape.test.ts |  1395 ++-
 .bkit/core/engine/checks/after/auth.test.ts        |    38 +-
 .bkit/core/engine/checks/after/auth.ts             |    23 +-
 .bkit/core/engine/checks/after/github.test.ts      |    31 +
 .bkit/core/engine/checks/after/github.ts           |     2 +-
 .../checks/after/host-permissions.jsonc.test.ts    |    20 +
 .../engine/checks/after/host-permissions.test.ts   |   564 +-
 .bkit/core/engine/checks/after/host-permissions.ts |   182 +-
 .bkit/core/engine/checks/after/index.ts            |     2 +-
 .bkit/core/engine/checks/after/managed.ts          |     4 +-
 .bkit/core/engine/checks/after/tools.ts            |     4 +-
 .../engine/checks/before/context-fetch.test.ts     |    64 +
 .bkit/core/engine/checks/before/context-fetch.ts   |    38 +
 .bkit/core/engine/checks/before/env.ts             |     2 +-
 .../engine/checks/before/files.integration.test.ts |    35 +-
 .bkit/core/engine/checks/before/files.test.ts      |    40 -
 .bkit/core/engine/checks/before/files.ts           |    62 +-
 .bkit/core/engine/checks/before/index.test.ts      |   111 +
 .bkit/core/engine/checks/before/index.ts           |    35 +-
 .bkit/core/engine/checks/before/repo.ts            |    29 +-
 .bkit/core/engine/checks/status-holes.test.ts      |   513 +-
 .bkit/core/engine/checks/status-holes.ts           |   289 +-
 .bkit/core/engine/checks/tips/catalogue.test.ts    |   109 +-
 .bkit/core/engine/checks/tips/catalogue.ts         |    47 +-
 .bkit/core/engine/checks/tips/detect.test.ts       |    39 +-
 .bkit/core/engine/checks/tips/detect.ts            |    58 +-
 .bkit/core/engine/checks/tips/index.test.ts        |     2 +-
 .bkit/core/engine/cli.test.ts                      |     8 +-
 .bkit/core/engine/cli.ts                           |    12 +-
 .bkit/core/engine/commands/analysis.test.ts        |   111 +-
 .bkit/core/engine/commands/analysis.ts             |    70 +
 .bkit/core/engine/commands/ci/ci.ts                |     4 +-
 .bkit/core/engine/commands/ci/push-gate.test.ts    |    59 +
 .bkit/core/engine/commands/ci/push-gate.ts         |    29 +-
 .../engine/commands/comply.integration.test.ts     |    24 +
 .bkit/core/engine/commands/comply.ts               |     8 +-
 .bkit/core/engine/commands/conventions.test.ts     |    22 +-
 .../commands/install/check.integration.test.ts     |    26 +-
 .../commands/install/doctor.integration.test.ts    |    23 -
 .bkit/core/engine/commands/install/doctor.test.ts  |    55 +-
 .bkit/core/engine/commands/install/doctor.ts       |    41 +-
 .bkit/core/engine/commands/install/install.ts      |   107 +-
 .../commands/install/uninstall.integration.test.ts |    59 +
 .../core/engine/commands/install/uninstall.test.ts |   163 +-
 .bkit/core/engine/commands/install/uninstall.ts    |   132 +-
 .../commands/install/upgrade.integration.test.ts   |   345 +-
 .bkit/core/engine/commands/install/upgrade.ts      |   172 +-
 .../engine/commands/launch.integration.test.ts     |  1540 +++
 .bkit/core/engine/commands/launch.test.ts          |    49 +-
 .bkit/core/engine/commands/launch.ts               |   308 +-
 .bkit/core/engine/commands/lib.test.ts             |   366 +-
 .bkit/core/engine/commands/lib.ts                  |   208 +-
 .bkit/core/engine/commands/registry.ts             |     2 +
 .bkit/core/engine/commands/stats.test.ts           |    46 +-
 .bkit/core/engine/commands/stats.ts                |    45 +
 .../engine/commands/workflow/branches-sync.test.ts |  2350 ++++
 .../core/engine/commands/workflow/branches.test.ts |  2592 +----
 .bkit/core/engine/commands/workflow/branches.ts    |   323 +-
 .../engine/commands/workflow/challenge.test.ts     |    38 +-
 .bkit/core/engine/commands/workflow/challenge.ts   |    16 +
 .../engine/commands/workflow/completeness.test.ts  |    96 +
 .../core/engine/commands/workflow/context.test.ts  |   906 +-
 .bkit/core/engine/commands/workflow/context.ts     |  1960 +++-
 .../core/engine/commands/workflow/counters.test.ts |  1361 ++-
 .bkit/core/engine/commands/workflow/counters.ts    |   457 +-
 .../engine/commands/workflow/decisions.test.ts     |  7715 ++++++++++++-
 .bkit/core/engine/commands/workflow/decisions.ts   |  1473 ++-
 .bkit/core/engine/commands/workflow/fids.ts        |     2 +-
 .../workflow/gate-rerun.integration.test.ts        |   359 +
 .../commands/workflow/guard.integration.test.ts    |     3 +-
 .bkit/core/engine/commands/workflow/issues.test.ts |   196 +
 .bkit/core/engine/commands/workflow/issues.ts      |    31 +-
 .bkit/core/engine/commands/workflow/junit.test.ts  |   107 +
 .bkit/core/engine/commands/workflow/junit.ts       |   123 +-
 .../core/engine/commands/workflow/ledgers.test.ts  |   631 +-
 .bkit/core/engine/commands/workflow/ledgers.ts     |   391 +-
 .../engine/commands/workflow/local-dev.test.ts     |   809 ++
 .bkit/core/engine/commands/workflow/local-dev.ts   |   367 +
 .bkit/core/engine/commands/workflow/locks.test.ts  |     3 +-
 .../engine/commands/workflow/loop-defs.test.ts     |    27 +
 .bkit/core/engine/commands/workflow/loop-defs.ts   |   140 +
 .bkit/core/engine/commands/workflow/loops.test.ts  |   850 +-
 .bkit/core/engine/commands/workflow/loops.ts       |   446 +-
 .../engine/commands/workflow/open-decision.test.ts |  3008 ++++-
 .../core/engine/commands/workflow/open-decision.ts |  1156 +-
 .../engine/commands/workflow/plan-blocks.test.ts   |   280 +
 .bkit/core/engine/commands/workflow/plan-blocks.ts |   261 +-
 .../workflow/planned-test-lock.integration.test.ts |     1 +
 .../commands/workflow/plans.integration.test.ts    |  1281 +++
 .bkit/core/engine/commands/workflow/plans.test.ts  |  1907 +++-
 .bkit/core/engine/commands/workflow/plans.ts       |   741 +-
 .../commands/workflow/progress.integration.test.ts |    60 +-
 .bkit/core/engine/commands/workflow/prs.test.ts    |   163 +-
 .bkit/core/engine/commands/workflow/prs.ts         |    58 +-
 .bkit/core/engine/commands/workflow/repo.test.ts   |    53 +-
 .bkit/core/engine/commands/workflow/repo.ts        |     7 +-
 .../engine/commands/workflow/review-findings.ts    |     2 +
 .../commands/workflow/review.integration.test.ts   |  3938 +++++++
 .bkit/core/engine/commands/workflow/review.ts      |     4 +
 .../core/engine/commands/workflow/roadmap.test.ts  |    10 +
 .bkit/core/engine/commands/workflow/roadmap.ts     |    19 +-
 .../engine/commands/workflow/run-facts.test.ts     |   840 +-
 .bkit/core/engine/commands/workflow/run-facts.ts   |   144 +-
 .bkit/core/engine/commands/workflow/runs.test.ts   |   343 +
 .bkit/core/engine/commands/workflow/runs.ts        |   140 +-
 .../core/engine/commands/workflow/runtime.test.ts  |    17 +
 .bkit/core/engine/commands/workflow/runtime.ts     |     4 +-
 .../core/engine/commands/workflow/scrub-secrets.ts |    24 +
 .../workflow/shared-checkout.integration.test.ts   |     3 +-
 .bkit/core/engine/commands/workflow/skills.test.ts |   466 +-
 .bkit/core/engine/commands/workflow/skills.ts      |   234 +-
 .bkit/core/engine/commands/workflow/status.test.ts |   578 +-
 .bkit/core/engine/commands/workflow/status.ts      |   157 +-
 .../engine/commands/workflow/step-table.test.ts    |   147 +-
 .bkit/core/engine/commands/workflow/step-table.ts  |    36 +-
 .bkit/core/engine/commands/workflow/steps.test.ts  |  1789 ++-
 .bkit/core/engine/commands/workflow/steps.ts       |   717 +-
 .../core/engine/commands/workflow/summary.test.ts  |  2173 +++-
 .bkit/core/engine/commands/workflow/summary.ts     |   309 +-
 .bkit/core/engine/commands/workflow/tasks.test.ts  |   250 +-
 .bkit/core/engine/commands/workflow/tasks.ts       |    81 +-
 .../engine/commands/workflow/test-identity.test.ts |   267 +
 .../core/engine/commands/workflow/test-identity.ts |   547 +
 .../workflow/test-proof.integration.test.ts        |   356 +
 .../engine/commands/workflow/test-proof.test.ts    |  3749 ++++++
 .bkit/core/engine/commands/workflow/test-proof.ts  |  2159 ++++
 .../workflow/tests-base.integration.test.ts        |     3 +-
 .../engine/commands/workflow/tests-base.test.ts    |   398 +-
 .bkit/core/engine/commands/workflow/tests-base.ts  |   376 +-
 .../core/engine/commands/workflow/tests-changed.ts |     4 +-
 .bkit/core/engine/commands/workflow/tests.test.ts  |  1547 ++-
 .bkit/core/engine/commands/workflow/tests.ts       |  1073 +-
 .../engine/commands/workflow/time-split.test.ts    |   107 +
 .bkit/core/engine/commands/workflow/time-split.ts  |    19 +-
 .../commands/workflow/tracker.integration.test.ts  |     4 +-
 .bkit/core/engine/commands/workflow/tracker.ts     |    31 +
 .../commands/workflow/workflows-close.test.ts      |  4054 +++++++
 .../workflow/workflows.integration.test.ts         |   497 +-
 .../engine/commands/workflow/workflows.test.ts     | 11362 ++++++++++---------
 .bkit/core/engine/commands/workflow/workflows.ts   |  1320 ++-
 .../workflow/worktrees.integration.test.ts         |   138 +-
 .../engine/commands/workflow/worktrees.test.ts     |   220 +
 .bkit/core/engine/commands/workflow/worktrees.ts   |   323 +-
 .../engine/install/cloud-env.integration.test.ts   |   189 +-
 .bkit/core/engine/install/cloud-env.test.ts        |  1384 ++-
 .bkit/core/engine/install/cloud-env.ts             |   938 +-
 .bkit/core/engine/install/codex-config.test.ts     |   984 ++
 .bkit/core/engine/install/codex-config.ts          |   408 +
 .bkit/core/engine/install/hosts.ts                 |     8 +-
 .bkit/core/engine/install/manifest.ts              |    37 +-
 .../engine/install/modules/antigravity.test.ts     |    40 +
 .bkit/core/engine/install/modules/antigravity.ts   |    42 +
 .bkit/core/engine/install/modules/claude.test.ts   |    26 +-
 .bkit/core/engine/install/modules/claude.ts        |    63 +-
 .../install/modules/cloud.integration.test.ts      |    16 +-
 .bkit/core/engine/install/modules/cloud.ts         |     4 +-
 .bkit/core/engine/install/modules/codex.ts         |    60 +-
 .../install/modules/core.integration.test.ts       |   267 +-
 .bkit/core/engine/install/modules/core.ts          |    53 +-
 .bkit/core/engine/install/modules/cursor.ts        |    44 +-
 .../install/modules/index.integration.test.ts      |   874 +-
 .bkit/core/engine/install/modules/index.ts         |    22 +-
 .../install/modules/opencode.integration.test.ts   |   101 +-
 .bkit/core/engine/install/modules/opencode.ts      |    57 +-
 .../core/engine/install/network-allowlist.test.ts  |    62 +-
 .bkit/core/engine/install/network-allowlist.ts     |    27 +-
 .../core/engine/install/shell-permissions.test.ts  |   127 +-
 .bkit/core/engine/install/shell-permissions.ts     |   214 +-
 .bkit/core/engine/install/version-file.test.ts     |    15 +
 .bkit/core/engine/install/version-file.ts          |     9 +-
 .../core/engine/install/write.integration.test.ts  |    16 +-
 .bkit/core/engine/install/write.test.ts            |   121 +-
 .bkit/core/engine/install/write.ts                 |    30 +-
 .../engine/ledgers/journal.integration.test.ts     |     4 +-
 .bkit/core/engine/ledgers/journal.test.ts          |    45 -
 .bkit/core/engine/ledgers/journal.ts               |    41 +-
 .bkit/core/engine/ledgers/migrate.test.ts          |    92 +-
 .bkit/core/engine/ledgers/migrate.ts               |   103 +
 .bkit/core/engine/ledgers/status.test.ts           |    71 +-
 .bkit/core/engine/ledgers/status.ts                |    59 +-
 .bkit/core/engine/ledgers/telemetry.test.ts        |   116 +-
 .bkit/core/engine/ledgers/telemetry.ts             |   183 +-
 .../render/__snapshots__/bkit-build.none.txt       |   512 +-
 .../render/__snapshots__/bkit-debug.none.txt       |   134 +-
 .../render/__snapshots__/bkit-design.none.txt      |    83 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |    93 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |   274 +-
 .bkit/core/engine/render/hosts.test.ts             |   506 +-
 .bkit/core/engine/render/hosts.ts                  |   207 +-
 .bkit/core/engine/render/models.test.ts            |   538 +-
 .bkit/core/engine/render/models.ts                 |   384 +-
 .bkit/core/engine/shared/decision-order.test.ts    |    30 +
 .bkit/core/engine/shared/decision-order.ts         |    18 +
 .bkit/core/engine/shared/egress.ts                 |    70 +-
 .bkit/core/engine/shared/package-roots.test.ts     |    20 +-
 .bkit/core/engine/shared/package-roots.ts          |     5 +-
 .bkit/core/engine/shared/settings.test.ts          |    80 +-
 .bkit/core/engine/shared/settings.ts               |    96 +-
 .bkit/core/engine/shared/timeouts.ts               |     6 +
 .bkit/core/engine/tools/instructions.test.ts       |   162 +-
 .bkit/core/hooks/gateguard-edit-payload.js         |     8 +-
 .bkit/core/hooks/gateguard-engine.js               |    75 +-
 .bkit/core/hooks/guardrails-deny.js                |    57 +-
 .bkit/core/hooks/guardrails-read.js                |     2 +-
 .bkit/core/hooks/guardrails-shell.js               |     4 +-
 .bkit/core/hooks/guardrails-tiers.js               |   144 +-
 .bkit/core/hooks/readguard-engine.js               |    15 +-
 .bkit/core/hooks/shell-lex.js                      |   171 +-
 .bkit/core/prompts/bkit-audit-generate.md          |     6 +-
 .bkit/core/prompts/bkit-build-challenge-1.md       |     8 +-
 .bkit/core/prompts/bkit-build-challenge-2.md       |    10 +-
 .bkit/core/prompts/bkit-build-install-skills.md    |    42 +-
 .bkit/core/prompts/bkit-build-plan-convert.md      |     9 +-
 .bkit/core/prompts/bkit-build-plan-current.md      |     6 +-
 .../core/prompts/bkit-build-plan-gaps-remediate.md |    27 +-
 .bkit/core/prompts/bkit-build-plan-tasks.md        |    33 +-
 .bkit/core/prompts/bkit-build-plan-tests.md        |    26 +-
 .bkit/core/prompts/bkit-build-plan-verify.md       |    20 +-
 .bkit/core/prompts/bkit-build-test-proof.md        |    87 +
 .bkit/core/prompts/bkit-debug-abort-handover.md    |     2 +-
 .bkit/core/prompts/bkit-debug-failure-diagnose.md  |    39 +-
 .bkit/core/prompts/bkit-debug-failure-remediate.md |    14 +-
 .bkit/core/prompts/bkit-debug-failure-reproduce.md |     6 +-
 .bkit/core/prompts/bkit-debug-failure-soak.md      |    12 +-
 .../prompts/bkit-design-brainstorm-ideate-1.md     |     4 +-
 .../prompts/bkit-design-brainstorm-ideate-2.md     |     4 +-
 .../prompts/bkit-design-brainstorm-ideate-3.md     |     4 +-
 .bkit/core/prompts/bkit-design-generate.md         |     8 +-
 .bkit/core/prompts/bkit-design-organise.md         |     2 +-
 .bkit/core/prompts/bkit-design-review-1.md         |     6 +-
 .bkit/core/prompts/bkit-design-review-2.md         |     2 +-
 .bkit/core/prompts/bkit-design-spike.md            |     2 +-
 .bkit/core/prompts/bkit-design-update.md           |     8 +-
 .bkit/core/prompts/bkit-plan-generate.md           |    12 +-
 .bkit/core/prompts/bkit-plan-review-1.md           |    10 +-
 .bkit/core/prompts/bkit-plan-review-2.md           |     7 +-
 .bkit/core/prompts/bkit-plan-scope-check.md        |     2 +-
 .bkit/core/prompts/bkit-plan-update.md             |    10 +-
 .bkit/core/prompts/bkit-ship-conflict-resolve.md   |     2 +-
 .bkit/core/prompts/bkit-ship-deferred-sweep.md     |     2 +-
 .bkit/core/prompts/bkit-ship-update-docs.md        |     2 +-
 .../core/prompts/bkit-utility-compress-markdown.md |     2 +-
 .../core/prompts/bkit-utility-update-decisions.md  |     4 +-
 .../core/prompts/bkit-utility-update-deferrals.md  |     4 +-
 .../prompts/bkit-utility-update-documentation.md   |     2 +-
 .bkit/core/prompts/bkit-utility-update-failures.md |     4 +-
 .../core/prompts/bkit-utility-update-knowledge.md  |     4 +-
 .bkit/core/prompts/bkit-utility-update-roadmap.md  |     6 +-
 .bkit/core/prompts/bkit-utility-update-tracker.md  |    23 +-
 .bkit/core/workflows/bkit-auto.md                  |    14 +-
 .bkit/core/workflows/bkit-build.md                 |   518 +-
 .bkit/core/workflows/bkit-debug.md                 |   140 +-
 .bkit/core/workflows/bkit-design.md                |    89 +-
 .bkit/core/workflows/bkit-plan.md                  |    99 +-
 .bkit/core/workflows/bkit-ship.md                  |   281 +-
 .bkit/friction.jsonl                               |   421 +-
 .bkit/install.md                                   |    39 +-
 .bkit/instructions.md                              |  1069 +-
 .bkit/issues.jsonl                                 |    36 +
 .bkit/jsonl.md                                     |    49 +-
 .bkit/pipeline.md                                  |    27 +-
 .bkit/prompts.md                                   |   340 +-
 .bkit/providers.md                                 |   272 +-
 .bkit/router.md                                    |     2 +-
 .bkit/shared/.agents/plugins/bkit/bkit-cloud.md    |   191 +
 .bkit/shared/.bkit/.env.example                    |    13 +-
 .bkit/shared/.claude/bkit-cloud.md                 |   156 +-
 .bkit/shared/.codex/bkit-cloud.md                  |   180 +-
 .bkit/shared/.cursor/bkit-cloud.md                 |   151 +-
 .bkit/shared/.cursor/hooks.json                    |     2 +-
 .bkit/shared/gitignore                             |    10 +-
 .bkit/stats.jsonl                                  |   195 +
 .bkit/stats.md                                     |   315 +-
 .bkit/templates.md                                 |   107 +-
 .../.claude/hooks/bkit-cloud-bootstrap.sh          |    33 +-
 .bkit/templates/.cursor/Dockerfile                 |     7 +-
 .bkit/templates/.cursor/environment.json           |     2 +-
 .bkit/templates/.github/workflows/bkit-cloud.yml   |   153 +-
 .bkit/templates/.husky/pre-push                    |     4 +-
 .bkit/templates/.serena/project.yml                |    11 +-
 .bkit/templates/.vale.ini                          |     2 +-
 .bkit/templates/context/bkit-graphify.md           |    36 +
 .bkit/templates/context/bkit-serena.md             |    17 +-
 .bkit/templates/docs/testing.md                    |     1 +
 .../scripts/ci/bkit-check-accepted-divergences.mjs |     5 +-
 .bkit/templates/scripts/ci/bkit-check-capstone.mjs |     7 +-
 .../scripts/ci/bkit-check-dependency-audit.mjs     |     5 +-
 .bkit/templates/scripts/ci/bkit-gate-changed.mjs   |   155 +-
 .bkit/templates/scripts/ci/bkit-machine-lock.sh    |   102 +-
 .bkit/templates/scripts/ci/bkit-test-awake.mjs     |     9 +-
 .../templates/scripts/ci/bkit-test-awake.test.mjs  |   142 +-
 .bkit/templates/scripts/ci/bkit-unit-budget.mjs    |     8 +-
 .../scripts/ci/lanes/bkit-resolve-push-base.mjs    |     4 +-
 .../templates/scripts/cleanup/bkit-disk-prune.mjs  |     8 +-
 .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs |     5 +-
 .bkit/templates/scripts/graphify/bkit-graphify.sh  |    35 +-
 .bkit/templates/scripts/serena/bkit-serena-mcp.sh  |   232 +-
 .../scripts/serena/bkit-serena.codex.toml          |     2 +-
 .../scripts/serena/bkit-serena.context.yml         |    39 +-
 .../scripts/serena/bkit-serena.locked.context.yml  |    50 +
 .../templates/scripts/serena/bkit-serena.mcp.json  |     2 +-
 .../scripts/slop/bkit-slop-type-suppression.mjs    |     2 +-
 .bkit/templates/slop-scan.config.json              |     2 +
 .bkit/templates/tracker/bkit-tracker-guide.md      |    43 +-
 .bkit/trackers.md                                  |    10 +-
 .bkit/version                                      |   532 +-
 .bkit/workflows.md                                 |   563 +-
 .claude/agents/bkit-audit-generate.md              |     8 +-
 .claude/agents/bkit-build-challenge-1.md           |    10 +-
 .claude/agents/bkit-build-challenge-2.md           |    12 +-
 .claude/agents/bkit-build-install-skills.md        |    44 +-
 .claude/agents/bkit-build-plan-convert.md          |    11 +-
 .claude/agents/bkit-build-plan-current.md          |     8 +-
 .../bkit-build-plan-gaps-remediate-raised.md       |   155 +
 .claude/agents/bkit-build-plan-gaps-remediate.md   |    29 +-
 .claude/agents/bkit-build-plan-tasks.md            |    35 +-
 .claude/agents/bkit-build-plan-tests.md            |    28 +-
 .claude/agents/bkit-build-plan-verify.md           |    22 +-
 .claude/agents/bkit-build-test-proof.md            |    89 +
 .claude/agents/bkit-debug-abort-handover.md        |     4 +-
 .../agents/bkit-debug-failure-diagnose-raised.md   |   209 +
 .claude/agents/bkit-debug-failure-diagnose.md      |    41 +-
 .claude/agents/bkit-debug-failure-remediate.md     |    16 +-
 .claude/agents/bkit-debug-failure-reproduce.md     |     8 +-
 .claude/agents/bkit-debug-failure-soak.md          |    14 +-
 .claude/agents/bkit-design-brainstorm-ideate-1.md  |     6 +-
 .claude/agents/bkit-design-brainstorm-ideate-2.md  |     6 +-
 .claude/agents/bkit-design-brainstorm-ideate-3.md  |     6 +-
 .claude/agents/bkit-design-generate.md             |    10 +-
 .claude/agents/bkit-design-organise.md             |     4 +-
 .claude/agents/bkit-design-review-1.md             |     8 +-
 .claude/agents/bkit-design-review-2.md             |     4 +-
 .claude/agents/bkit-design-spike.md                |     4 +-
 .claude/agents/bkit-design-update.md               |    10 +-
 .claude/agents/bkit-plan-generate.md               |    14 +-
 .claude/agents/bkit-plan-review-1.md               |    12 +-
 .claude/agents/bkit-plan-review-2.md               |     9 +-
 .claude/agents/bkit-plan-scope-check.md            |     4 +-
 .claude/agents/bkit-plan-update.md                 |    12 +-
 .claude/agents/bkit-ship-conflict-resolve.md       |     4 +-
 .claude/agents/bkit-ship-deferred-sweep.md         |     4 +-
 .claude/agents/bkit-ship-update-docs.md            |     4 +-
 .claude/agents/bkit-utility-compress-markdown.md   |     4 +-
 .claude/agents/bkit-utility-update-decisions.md    |     6 +-
 .claude/agents/bkit-utility-update-deferrals.md    |     6 +-
 .../agents/bkit-utility-update-documentation.md    |     4 +-
 .claude/agents/bkit-utility-update-failures.md     |     6 +-
 .claude/agents/bkit-utility-update-knowledge.md    |     6 +-
 .claude/agents/bkit-utility-update-roadmap.md      |     8 +-
 .claude/agents/bkit-utility-update-tracker.md      |    25 +-
 .claude/agents/utility-new-release.md              |     2 +-
 .claude/agents/utility-pre-release-check.md        |     2 +-
 .claude/commands/bkit-auto.md                      |    12 +-
 .claude/commands/bkit-build.md                     |   516 +-
 .claude/commands/bkit-debug.md                     |   138 +-
 .claude/commands/bkit-design.md                    |    87 +-
 .claude/commands/bkit-plan.md                      |    97 +-
 .claude/commands/bkit-ship.md                      |   279 +-
 .claude/commands/manage.md                         |   722 ++
 .claude/hooks/bkit-cloud-bootstrap.sh              |    33 +-
 .claude/hooks/bkit-gateguard.cjs                   |    85 +-
 .claude/hooks/bkit-guardrails.cjs                  |   455 +-
 .claude/hooks/bkit-preflight.sh                    |     2 +-
 .claude/hooks/bkit-readguard.cjs                   |   188 +-
 .claude/settings.json                              |     8 +-
 .claude/skills/hook-development                    |     1 +
 .claude/skills/node                                |     1 +
 .codex/agents/bkit-audit-generate.toml             |     8 +-
 .codex/agents/bkit-build-challenge-1.toml          |    10 +-
 .codex/agents/bkit-build-challenge-2.toml          |    12 +-
 .codex/agents/bkit-build-install-skills.toml       |    44 +-
 .codex/agents/bkit-build-plan-convert.toml         |    11 +-
 .codex/agents/bkit-build-plan-current.toml         |     8 +-
 .../bkit-build-plan-gaps-remediate-raised.toml     |   143 +
 .codex/agents/bkit-build-plan-gaps-remediate.toml  |    29 +-
 .codex/agents/bkit-build-plan-tasks.toml           |    35 +-
 .codex/agents/bkit-build-plan-tests.toml           |    28 +-
 .codex/agents/bkit-build-plan-verify.toml          |    22 +-
 .codex/agents/bkit-build-test-proof.toml           |    78 +
 .codex/agents/bkit-debug-abort-handover.toml       |     4 +-
 .../agents/bkit-debug-failure-diagnose-raised.toml |   195 +
 .codex/agents/bkit-debug-failure-diagnose.toml     |    41 +-
 .codex/agents/bkit-debug-failure-remediate.toml    |    16 +-
 .codex/agents/bkit-debug-failure-reproduce.toml    |     8 +-
 .codex/agents/bkit-debug-failure-soak.toml         |    14 +-
 .codex/agents/bkit-design-brainstorm-ideate-1.toml |     6 +-
 .codex/agents/bkit-design-brainstorm-ideate-2.toml |     6 +-
 .codex/agents/bkit-design-brainstorm-ideate-3.toml |     6 +-
 .codex/agents/bkit-design-generate.toml            |    10 +-
 .codex/agents/bkit-design-organise.toml            |     4 +-
 .codex/agents/bkit-design-review-1.toml            |     8 +-
 .codex/agents/bkit-design-review-2.toml            |     4 +-
 .codex/agents/bkit-design-spike.toml               |     4 +-
 .codex/agents/bkit-design-update.toml              |    10 +-
 .codex/agents/bkit-plan-generate.toml              |    14 +-
 .codex/agents/bkit-plan-review-1.toml              |    12 +-
 .codex/agents/bkit-plan-review-2.toml              |     7 +-
 .codex/agents/bkit-plan-scope-check.toml           |     4 +-
 .codex/agents/bkit-plan-update.toml                |    12 +-
 .codex/agents/bkit-ship-conflict-resolve.toml      |     4 +-
 .codex/agents/bkit-ship-deferred-sweep.toml        |     4 +-
 .codex/agents/bkit-ship-update-docs.toml           |     4 +-
 .codex/agents/bkit-utility-compress-markdown.toml  |     4 +-
 .codex/agents/bkit-utility-update-decisions.toml   |     6 +-
 .codex/agents/bkit-utility-update-deferrals.toml   |     6 +-
 .../agents/bkit-utility-update-documentation.toml  |     4 +-
 .codex/agents/bkit-utility-update-failures.toml    |     6 +-
 .codex/agents/bkit-utility-update-knowledge.toml   |     6 +-
 .codex/agents/bkit-utility-update-roadmap.toml     |     8 +-
 .codex/agents/bkit-utility-update-tracker.toml     |    25 +-
 .codex/agents/utility-new-release.toml             |     2 +-
 .codex/agents/utility-pre-release-check.toml       |     2 +-
 .codex/config.toml                                 |    15 +-
 .codex/hooks/bkit-gateguard.cjs                    |    81 +-
 .codex/hooks/bkit-guardrails.cjs                   |   461 +-
 .codex/hooks/bkit-readguard.cjs                    |   188 +-
 .codex/hooks/bkit-rules.cjs                        |     2 +-
 .codex/rules/bkit.rules                            |    14 +-
 .cursor/Dockerfile                                 |     7 +-
 .cursor/agents/bkit-audit-generate.md              |     6 +-
 .cursor/agents/bkit-build-challenge-1.md           |     8 +-
 .cursor/agents/bkit-build-challenge-2.md           |    10 +-
 .cursor/agents/bkit-build-install-skills.md        |    42 +-
 .cursor/agents/bkit-build-plan-convert.md          |     9 +-
 .cursor/agents/bkit-build-plan-current.md          |     6 +-
 .../bkit-build-plan-gaps-remediate-raised.md       |   152 +
 .cursor/agents/bkit-build-plan-gaps-remediate.md   |    27 +-
 .cursor/agents/bkit-build-plan-tasks.md            |    33 +-
 .cursor/agents/bkit-build-plan-tests.md            |    26 +-
 .cursor/agents/bkit-build-plan-verify.md           |    20 +-
 .cursor/agents/bkit-build-test-proof.md            |    86 +
 .cursor/agents/bkit-debug-abort-handover.md        |     2 +-
 .../agents/bkit-debug-failure-diagnose-raised.md   |   206 +
 .cursor/agents/bkit-debug-failure-diagnose.md      |    39 +-
 .cursor/agents/bkit-debug-failure-remediate.md     |    14 +-
 .cursor/agents/bkit-debug-failure-reproduce.md     |     6 +-
 .cursor/agents/bkit-debug-failure-soak.md          |    12 +-
 .cursor/agents/bkit-design-brainstorm-ideate-1.md  |     4 +-
 .cursor/agents/bkit-design-brainstorm-ideate-2.md  |     4 +-
 .cursor/agents/bkit-design-brainstorm-ideate-3.md  |     4 +-
 .cursor/agents/bkit-design-generate.md             |     8 +-
 .cursor/agents/bkit-design-organise.md             |     2 +-
 .cursor/agents/bkit-design-review-1.md             |     6 +-
 .cursor/agents/bkit-design-review-2.md             |     2 +-
 .cursor/agents/bkit-design-spike.md                |     2 +-
 .cursor/agents/bkit-design-update.md               |     8 +-
 .cursor/agents/bkit-plan-generate.md               |    12 +-
 .cursor/agents/bkit-plan-review-1.md               |    10 +-
 .cursor/agents/bkit-plan-review-2.md               |     5 +-
 .cursor/agents/bkit-plan-scope-check.md            |     2 +-
 .cursor/agents/bkit-plan-update.md                 |    10 +-
 .cursor/agents/bkit-ship-conflict-resolve.md       |     2 +-
 .cursor/agents/bkit-ship-deferred-sweep.md         |     2 +-
 .cursor/agents/bkit-ship-update-docs.md            |     2 +-
 .cursor/agents/bkit-utility-compress-markdown.md   |     2 +-
 .cursor/agents/bkit-utility-update-decisions.md    |     4 +-
 .cursor/agents/bkit-utility-update-deferrals.md    |     4 +-
 .../agents/bkit-utility-update-documentation.md    |     2 +-
 .cursor/agents/bkit-utility-update-failures.md     |     4 +-
 .cursor/agents/bkit-utility-update-knowledge.md    |     4 +-
 .cursor/agents/bkit-utility-update-roadmap.md      |     6 +-
 .cursor/agents/bkit-utility-update-tracker.md      |    23 +-
 .cursor/cli.json                                   |     1 -
 .cursor/commands/bkit-auto.md                      |    12 +-
 .cursor/commands/bkit-build.md                     |   522 +-
 .cursor/commands/bkit-debug.md                     |   138 +-
 .cursor/commands/bkit-design.md                    |    87 +-
 .cursor/commands/bkit-plan.md                      |   107 +-
 .cursor/commands/bkit-ship.md                      |   279 +-
 .cursor/commands/manage.md                         |   698 ++
 .cursor/environment.json                           |     2 +-
 .cursor/hooks.json                                 |     2 +-
 .cursor/hooks/bkit-gateguard.cjs                   |    85 +-
 .cursor/hooks/bkit-guardrails.cjs                  |   459 +-
 .cursor/hooks/bkit-preflight.sh                    |    24 +-
 .cursor/hooks/bkit-readguard.cjs                   |   195 +-
 .cursor/rules/bkit-rules.mdc                       |     2 +-
 .gitattributes                                     |     2 +-
 .../assets/bkit-how-ai-llms-produce-answers.pdf    |   Bin 4549500 -> 7210917 bytes
 .../assets/bkit-how-ai-llms-produce-answers.pptx   |   Bin 499337 -> 506600 bytes
 .github/assets/bkit-models-dark.png                |   Bin 145298 -> 146671 bytes
 .github/assets/bkit-models-dark.svg                |     4 +-
 .github/assets/bkit-models-light.png               |   Bin 143952 -> 145244 bytes
 .github/assets/bkit-models-light.svg               |     4 +-
 .github/assets/bkit-pipeline-dark.png              |   Bin 122102 -> 122330 bytes
 .github/assets/bkit-pipeline-dark.svg              |     4 +-
 .github/assets/bkit-pipeline-light.png             |   Bin 122812 -> 123036 bytes
 .github/assets/bkit-pipeline-light.svg             |     4 +-
 .github/workflows/bkit-cloud.yml                   |   153 +-
 .gitignore                                         |    13 +-
 .husky/pre-push                                    |     8 +-
 .lintstagedrc.json                                 |     2 +-
 .mcp.json                                          |     4 +-
 .nvmrc                                             |     2 +-
 .opencode/agents/bkit-audit-generate.md            |    22 +-
 .opencode/agents/bkit-build-challenge-1.md         |    21 +-
 .opencode/agents/bkit-build-challenge-2.md         |    21 +-
 .opencode/agents/bkit-build-install-skills.md      |    53 +-
 .opencode/agents/bkit-build-plan-convert.md        |    22 +-
 .opencode/agents/bkit-build-plan-current.md        |    17 +-
 .../bkit-build-plan-gaps-remediate-raised.md       |   148 +
 .opencode/agents/bkit-build-plan-gaps-remediate.md |    40 +-
 .opencode/agents/bkit-build-plan-tasks.md          |    46 +-
 .opencode/agents/bkit-build-plan-tests.md          |    39 +-
 .opencode/agents/bkit-build-plan-verify.md         |    31 +-
 .opencode/agents/bkit-build-test-proof.md          |    84 +
 .opencode/agents/bkit-debug-abort-handover.md      |    14 +-
 .../agents/bkit-debug-failure-diagnose-raised.md   |   197 +
 .opencode/agents/bkit-debug-failure-diagnose.md    |    51 +-
 .opencode/agents/bkit-debug-failure-remediate.md   |    27 +-
 .opencode/agents/bkit-debug-failure-reproduce.md   |    19 +-
 .opencode/agents/bkit-debug-failure-soak.md        |    24 +-
 .../agents/bkit-design-brainstorm-ideate-1.md      |    16 +-
 .../agents/bkit-design-brainstorm-ideate-2.md      |    16 +-
 .../agents/bkit-design-brainstorm-ideate-3.md      |    14 +-
 .opencode/agents/bkit-design-generate.md           |    21 +-
 .opencode/agents/bkit-design-organise.md           |    15 +-
 .opencode/agents/bkit-design-review-1.md           |    20 +-
 .opencode/agents/bkit-design-review-2.md           |    16 +-
 .opencode/agents/bkit-design-spike.md              |    16 +-
 .opencode/agents/bkit-design-update.md             |    20 +-
 .opencode/agents/bkit-plan-generate.md             |    25 +-
 .opencode/agents/bkit-plan-review-1.md             |    23 +-
 .opencode/agents/bkit-plan-review-2.md             |    16 +-
 .opencode/agents/bkit-plan-scope-check.md          |    13 +-
 .opencode/agents/bkit-plan-update.md               |    22 +-
 .opencode/agents/bkit-ship-conflict-resolve.md     |    15 +-
 .opencode/agents/bkit-ship-deferred-sweep.md       |    13 +-
 .opencode/agents/bkit-ship-update-docs.md          |    15 +-
 .opencode/agents/bkit-utility-compress-markdown.md |    14 +-
 .opencode/agents/bkit-utility-update-decisions.md  |    17 +-
 .opencode/agents/bkit-utility-update-deferrals.md  |    19 +-
 .../agents/bkit-utility-update-documentation.md    |    15 +-
 .opencode/agents/bkit-utility-update-failures.md   |    19 +-
 .opencode/agents/bkit-utility-update-knowledge.md  |    17 +-
 .opencode/agents/bkit-utility-update-roadmap.md    |    21 +-
 .opencode/agents/bkit-utility-update-tracker.md    |    43 +-
 .opencode/agents/utility-new-release.md            |     9 +-
 .opencode/agents/utility-pre-release-check.md      |     9 +-
 .opencode/commands/bkit-auto.md                    |    12 +-
 .opencode/commands/bkit-build.md                   |   522 +-
 .opencode/commands/bkit-debug.md                   |   138 +-
 .opencode/commands/bkit-design.md                  |    87 +-
 .opencode/commands/bkit-plan.md                    |   107 +-
 .opencode/commands/bkit-ship.md                    |   279 +-
 .opencode/commands/manage.md                       |   694 ++
 .opencode/opencode.json                            |    32 +-
 .opencode/plugin/bkit-gateguard.js                 |    77 +-
 .opencode/plugin/bkit-guardrails.js                |   455 +-
 .opencode/plugin/bkit-readguard.js                 |   188 +-
 .opencode/plugin/bkit-rules.js                     |     2 +-
 .serena/project.yml                                |    11 +-
 .vale.ini                                          |     2 +-
 AGENTS.md                                          |     2 +-
 CHANGELOG.md                                       |    78 +
 CLAUDE.md                                          |     2 +-
 CONTRIBUTING.md                                    |     2 +-
 DETAILS.md                                         |   119 +-
 GEMINI.md                                          |     2 +-
 README.md                                          |     6 +-
 dist/checks/after/auth.js                          |    25 +-
 dist/checks/after/github.js                        |     2 +-
 dist/checks/after/host-permissions.js              |   140 +-
 dist/checks/after/index.js                         |     2 +-
 dist/checks/after/managed.js                       |     4 +-
 dist/checks/after/tools.js                         |     4 +-
 dist/checks/before/context-fetch.js                |    39 +
 dist/checks/before/env.js                          |     2 +-
 dist/checks/before/files.js                        |    59 +-
 dist/checks/before/index.js                        |    35 +-
 dist/checks/before/repo.js                         |    29 +-
 dist/checks/status-holes.js                        |   261 +-
 dist/checks/tips/catalogue.js                      |    42 +-
 dist/checks/tips/detect.js                         |    46 +-
 dist/cli.js                                        |     9 +-
 dist/commands/analysis.js                          |    50 +
 dist/commands/ci/ci.js                             |     4 +-
 dist/commands/ci/push-gate.js                      |    26 +-
 dist/commands/comply.js                            |     8 +-
 dist/commands/install/doctor.js                    |    32 +-
 dist/commands/install/install.js                   |    96 +-
 dist/commands/install/uninstall.js                 |   119 +-
 dist/commands/install/upgrade.js                   |   148 +-
 dist/commands/launch.js                            |   295 +-
 dist/commands/lib.js                               |   206 +-
 dist/commands/registry.js                          |     2 +
 dist/commands/stats.js                             |    39 +
 dist/commands/workflow/branches.js                 |   272 +-
 dist/commands/workflow/challenge.js                |    14 +
 dist/commands/workflow/context.js                  |  1657 ++-
 dist/commands/workflow/counters.js                 |   354 +-
 dist/commands/workflow/decisions.js                |  1255 +-
 dist/commands/workflow/fids.js                     |     2 +-
 dist/commands/workflow/issues.js                   |    29 +-
 dist/commands/workflow/junit.js                    |   121 +-
 dist/commands/workflow/ledgers.js                  |   336 +-
 dist/commands/workflow/local-dev.js                |   294 +
 dist/commands/workflow/loop-defs.js                |   105 +
 dist/commands/workflow/loops.js                    |   374 +-
 dist/commands/workflow/open-decision.js            |   991 +-
 dist/commands/workflow/plan-blocks.js              |   233 +-
 dist/commands/workflow/plans.js                    |   630 +-
 dist/commands/workflow/prs.js                      |    55 +-
 dist/commands/workflow/repo.js                     |     6 +-
 dist/commands/workflow/review-findings.js          |     2 +
 dist/commands/workflow/review.js                   |     4 +
 dist/commands/workflow/roadmap.js                  |    10 +-
 dist/commands/workflow/run-facts.js                |   145 +-
 dist/commands/workflow/runs.js                     |   121 +-
 dist/commands/workflow/runtime.js                  |     4 +-
 dist/commands/workflow/scrub-secrets.js            |    21 +
 dist/commands/workflow/skills.js                   |   194 +-
 dist/commands/workflow/status.js                   |   116 +-
 dist/commands/workflow/step-table.js               |    32 +-
 dist/commands/workflow/steps.js                    |   618 +-
 dist/commands/workflow/summary.js                  |   284 +-
 dist/commands/workflow/tasks.js                    |    82 +-
 dist/commands/workflow/test-identity.js            |   466 +
 dist/commands/workflow/test-proof.js               |  1621 +++
 dist/commands/workflow/tests-base.js               |   303 +-
 dist/commands/workflow/tests-changed.js            |     4 +-
 dist/commands/workflow/tests.js                    |   916 +-
 dist/commands/workflow/time-split.js               |    17 +-
 dist/commands/workflow/tracker.js                  |    33 +
 dist/commands/workflow/workflows.js                |  1162 +-
 dist/commands/workflow/worktrees.js                |   312 +-
 dist/install/cloud-env.js                          |   831 +-
 dist/install/codex-config.js                       |   311 +
 dist/install/hosts.js                              |     6 +-
 dist/install/manifest.js                           |    36 +-
 dist/install/modules/antigravity.js                |    32 +-
 dist/install/modules/claude.js                     |    52 +-
 dist/install/modules/cloud.js                      |     4 +-
 dist/install/modules/codex.js                      |    51 +-
 dist/install/modules/core.js                       |    48 +-
 dist/install/modules/cursor.js                     |    38 +-
 dist/install/modules/index.js                      |     7 +-
 dist/install/modules/opencode.js                   |    50 +-
 dist/install/network-allowlist.js                  |    17 +-
 dist/install/shell-permissions.js                  |   163 +-
 dist/install/version-file.js                       |     7 +-
 dist/install/write.js                              |    26 +-
 dist/ledgers/journal.js                            |    34 +-
 dist/ledgers/migrate.js                            |    98 +
 dist/ledgers/status.js                             |     5 +-
 dist/ledgers/telemetry.js                          |   144 +-
 dist/render/hosts.js                               |   180 +-
 dist/render/models.js                              |   312 +-
 dist/shared/decision-order.js                      |    13 +
 dist/shared/egress.js                              |    65 +-
 dist/shared/package-roots.js                       |     5 +-
 dist/shared/settings.js                            |    69 +-
 dist/shared/timeouts.js                            |     6 +
 docs/architecture.md                               |     2 +-
 docs/areas.md                                      |     2 +-
 docs/audits/202612/friction.md                     |   476 +
 docs/audits/202612/harvest.md                      |   284 +
 docs/capabilities.md                               |   519 +-
 docs/data-schema.md                                |    22 +-
 docs/decisions.jsonl                               |   482 +-
 docs/deferrals.jsonl                               |   603 +-
 docs/deployments.md                                |    27 +-
 docs/failures.jsonl                                |   336 +
 docs/knowledge.jsonl                               |    63 +
 docs/migrations.md                                 |    11 +-
 docs/observability.md                              |    53 +-
 docs/roadmap.md                                    |    41 +-
 docs/security.md                                   |    45 +-
 docs/setup.md                                      |     7 +-
 docs/technology.md                                 |     1 +
 docs/templates/bkit-audit-accessibility.md         |     2 +-
 docs/templates/bkit-audit-adoption.md              |     2 +-
 docs/templates/bkit-audit-agents.md                |     2 +-
 docs/templates/bkit-audit-aio-seo.md               |     2 +-
 docs/templates/bkit-audit-analytics.md             |     2 +-
 docs/templates/bkit-audit-annotations.md           |     2 +-
 docs/templates/bkit-audit-app-performance.md       |     2 +-
 docs/templates/bkit-audit-app-store.md             |     2 +-
 docs/templates/bkit-audit-architecture.md          |     2 +-
 docs/templates/bkit-audit-ci-performance.md        |     2 +-
 docs/templates/bkit-audit-config.md                |     2 +-
 docs/templates/bkit-audit-cost.md                  |     2 +-
 docs/templates/bkit-audit-coverage.md              |     2 +-
 docs/templates/bkit-audit-database.md              |     2 +-
 docs/templates/bkit-audit-dead-code.md             |     2 +-
 docs/templates/bkit-audit-deferrals.md             |     2 +-
 docs/templates/bkit-audit-dependencies.md          |     4 +-
 docs/templates/bkit-audit-documentation.md         |     2 +-
 docs/templates/bkit-audit-duplication.md           |     2 +-
 docs/templates/bkit-audit-failures.md              |     2 +-
 docs/templates/bkit-audit-flakes.md                |     2 +-
 docs/templates/bkit-audit-gates.md                 |     2 +-
 docs/templates/bkit-audit-issues.md                |     4 +-
 docs/templates/bkit-audit-llm.md                   |     2 +-
 docs/templates/bkit-audit-logs.md                  |     2 +-
 docs/templates/bkit-audit-models.md                |     2 +-
 docs/templates/bkit-audit-privacy.md               |     2 +-
 docs/templates/bkit-audit-prompts.md               |     2 +-
 docs/templates/bkit-audit-red-team.md              |     2 +-
 docs/templates/bkit-audit-reliability.md           |     2 +-
 docs/templates/bkit-audit-repo.md                  |     2 +-
 docs/templates/bkit-audit-security.md              |     2 +-
 docs/templates/bkit-audit-slop.md                  |     2 +-
 docs/templates/bkit-audit-testing.md               |     2 +-
 docs/templates/bkit-audit-usability.md             |     2 +-
 docs/templates/bkit-plan.md                        |     2 +-
 docs/testing.md                                    |   171 +-
 package.json                                       |    86 +-
 pnpm-lock.yaml                                     |   594 +-
 pnpm-workspace.yaml                                |     1 +
 scripts/ci/bkit-check-capstone.mjs                 |     7 +-
 scripts/ci/bkit-check-dependency-audit.mjs         |     5 +-
 scripts/ci/bkit-machine-lock.sh                    |   102 +-
 scripts/ci/bkit-test-awake.mjs                     |     9 +-
 scripts/ci/bkit-test-awake.test.mjs                |   142 +-
 scripts/ci/bkit-test-file.mjs                      |    11 +-
 scripts/ci/bkit-test-powers.mjs                    |    61 +
 scripts/ci/bkit-test-powers.test.mjs               |    71 +
 scripts/ci/lanes/bkit-resolve-push-base.mjs        |     4 +-
 scripts/cleanup/bkit-disk-prune.mjs                |     8 +-
 scripts/cleanup/bkit-tmp-prune.mjs                 |     5 +-
 scripts/gate/bkit-check-staged.mjs                 |    81 +
 scripts/gate/bkit-gate-changed.mjs                 |   376 +-
 scripts/gate/bkit-gate-changed.test.mjs            |   957 +-
 scripts/gate/bkit-text-ceiling.json                |    15 +-
 scripts/gate/bkit-text-ceiling.mjs                 |   175 +-
 scripts/graphify/bkit-graphify.sh                  |    35 +-
 scripts/harvest/bkit-harvest.mjs                   |   170 +-
 scripts/harvest/bkit-harvest.test.mjs              |   297 +
 scripts/harvest/fixtures/five-hosts-stats.md       |    10 +-
 scripts/readme/readme-art.mjs                      |    11 +-
 scripts/serena/bkit-serena-mcp.sh                  |   232 +-
 scripts/serena/bkit-serena.codex.toml              |     2 +-
 scripts/serena/bkit-serena.context.yml             |    39 +-
 scripts/serena/bkit-serena.locked.context.yml      |    50 +
 scripts/serena/bkit-serena.mcp.json                |     2 +-
 scripts/slop/bkit-slop-type-suppression.mjs        |     2 +-
 skills-lock.json                                   |    16 +-
 slop-scan.config.json                              |     4 +-
 tests/experiments/hooks/bkit-hook-probe.md         |     2 +-
 tests/experiments/tracker/bkit-tracker-contract.ts |   684 ++
 tests/fixtures/guard-tiers/hard.json               |     1 -
 tests/fixtures/loop-router.ts                      |   124 +
 .../machine-lock/bkit-test-awake-6.4.0.mjs.txt     |   379 +
 tests/manual/machine-lock-race.manual.ts           |    66 +
 tests/manual/progress-line-phone-width.manual.md   |    41 +
 tests/manual/vitest.config.ts                      |    15 +
 tests/shell/bkit-cloud-bootstrap-preflight.bats    |   119 +-
 tests/shell/bkit-graphify-refresh.bats             |   107 +-
 tests/shell/setup_suite.bash                       |     4 +
 vitest.branches-fixture.ts                         |   281 +
 vitest.config.ts                                   |    11 +-
 vitest.setup.ts                                    |    39 +-
 vitest.workflows-fixture.ts                        |   275 +
 919 files changed, 132001 insertions(+), 27281 deletions(-)

### .bkit/core/engine/commands/workflow/workflows.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 0577b0dbf..8629c9871 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2,41 +2,51 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { DatabaseSync } from "node:sqlite";
 
-import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
+import { localLimit } from "../../../../../vitest.timeout-budget";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 
-import { contractUnits, deriveContract } from "../../checks/status-holes";
-import { foldFrom, validate } from "../../ledgers/telemetry";
-import { substituteWorkflow } from "../../render/trackers";
 import { isManagedRun, runCommand } from "../lib";
 import { countersCommand } from "./counters";
 import { tipsText } from "../tips";
-import { newRecord, writeRecord } from "./ledgers";
-import { branchesCommand } from "./branches";
-import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
-import { chatFingerprint, restateOutcome } from "./run-facts";
+import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
+import { EXIT_LOCK_BUSY } from "./locks";
+import { chatFingerprint } from "./run-facts";
+import { stepsCommand } from "./steps";
+import { testsCommand } from "./tests";
 import { sessionPublication } from "./tracker";
-import { artifactLinks, workflowsCommand } from "./workflows";
+import { artifactLinks } from "./workflows";
+import {
+  dirs,
+  FID,
+  M,
+  REL,
+  git,
+  repo,
+  write,
+  jsonl,
+  rows,
+  statusOf,
+  restoreEnvironment,
+  outsideCopy,
+  run,
+  wf,
+  launchedBy,
+  linearCommentServer,
+  startedThenFailed,
+  ghStub,
+  leftBranch,
+  DEV_ONLY_HOOK,
+  withGhOnPath,
+  ghScript,
+} from "../../../../../vitest.workflows-fixture";
 
 useGateRunner();
 
 // Real git repos and worktrees per test; a busy machine needs more than the default 5s.
-vi.setConfig({ testTimeout: 30_000 });
+vi.setConfig({ testTimeout: localLimit(30_000) });
 
-/** A hook run as `removeWorktree` is entered, before it removes anything. */
-const removing = vi.hoisted(() => ({ onEnter: null as null | (() => void) }));
-vi.mock("./worktrees", async (importOriginal) => {
-  const actual = await importOriginal<typeof import("./worktrees")>();
-  return {
-    ...actual,
-    removeWorktree: (...args: Parameters<typeof actual.removeWorktree>) => {
-      removing.onEnter?.();
-      return actual.removeWorktree(...args);
-    },
-  };
-});
 /** Makes the completeness checker throw when a test sets a flag; otherwise the real one. */
 const holes = vi.hoisted(() => ({ throwCheck: false, throwRead: false, unserialisable: false }));
 vi.mock("../../checks/status-holes", async (importOriginal) => {
@@ -56,179 +66,11 @@ vi.mock("../../checks/status-holes", async (importOriginal) => {
   };
 });
 afterEach(() => {
-  removing.onEnter = null;
   holes.throwCheck = false;
   holes.throwRead = false;
   holes.unserialisable = false;
 });
 
-const WORKFLOWS_DIR = path.resolve(__dirname, "../../../workflows");
-
-const dirs: string[] = [];
-// The close reads every host's chats under HOME to fill `outcome.models`: each test gets an
-// empty HOME, so no test reads (or matches its run to) the developer's real chats.
-beforeEach(() => {
-  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
-  dirs.push(home);
-  vi.stubEnv("HOME", home);
-});
-afterEach(() => {
-  vi.unstubAllEnvs();
-  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
-});
-
-const FID = "12-export-csv";
-const M = "202607";
-const REL = `docs/plans/${M}/logs/${FID}`;
-
-const git = (cwd: string, ...args: string[]) =>
-  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
-    cwd,
-    encoding: "utf-8",
-  }).stdout.trim();
-
-function repo() {
-  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-")));
-  dirs.push(cwd);
-  git(cwd, "init", "-q", "-b", "dev");
-  // The commands commit too, without the `-c` identity the helper passes.
-  git(cwd, "config", "user.email", "t@t");
-  git(cwd, "config", "user.name", "t");
-  git(cwd, "remote", "add", "origin", "https://github.com/cbartens/bkit.git");
-  fs.mkdirSync(path.join(cwd, REL), { recursive: true });
-  fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
-  fs.writeFileSync(path.join(cwd, ".bkit/version"), JSON.stringify({ pinnedVersion: "4.6.3" }));
-  fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
-  fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(gatePackage));
-  git(cwd, "add", "-A");
-  git(cwd, "commit", "-qm", "base");
-  return cwd;
-}
-
-const write = (cwd: string, rel: string, body: string) => {
-  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
-  fs.writeFileSync(path.join(cwd, rel), body);
-};
-const jsonl = (rows: object[]) => rows.map((r) => `${JSON.stringify(r)}\n`).join("");
-const rows = (file: string) =>
-  fs
-    .readFileSync(file, "utf-8")
-    .split("\n")
-    .filter(Boolean)
-    .map((l) => JSON.parse(l) as Record<string, unknown>);
-/** True while git holds a rebase open (merge-backend or apply-backend state dir). */
-const rebaseInProgress = (gitDir: string) =>
-  fs.existsSync(path.join(gitDir, "rebase-merge")) ||
-  fs.existsSync(path.join(gitDir, "rebase-apply"));
-const statusOf = (cwd: string) => path.join(cwd, REL, "status.jsonl");
-const restoreEnvironment = (name: string, value: string | undefined) => {
-  if (value === undefined) delete process.env[name];
-  else process.env[name] = value;
-};
-/** A `package.json` whose worktree copy list also names a file outside the checkout. */
-const outsideCopy = {
-  ...gatePackage,
-  bkit: { workflows: { worktrees: { copy: [".env", "../shared/.env"] } } },
-};
-
-async function run(cwd: string, argv: string[]) {
-  const out: string[] = [];
-  const err: string[] = [];
-  const code = await runCommand(
-    [...argv, "--json"],
-    [workflowsCommand, locksCommand, branchesCommand],
-    {
-      classicVerbs: new Set(),
-      cwd,
-      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
-    },
-  );
-  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
-}
-
-const wf = (verb: string, workflow: string, ...extra: string[]) => [
-  "workflows",
-  verb,
-  `--workflow=${workflow}`,
-  `--fid=${FID}`,
-  ...extra,
-];
-
-/** Every host's chat-id variable; a test sets the ones its host would. */
-const HOST_ID_VARS = [
-  "CLAUDE_CODE_SESSION_ID",
-  "CODEX_THREAD_ID",
-  "OPENCODE_SESSION_ID",
-  "CURSOR_CONVERSATION_ID",
-  "ANTIGRAVITY_CONVERSATION_ID",
-];
-
-/**
- * Make this process look launched by `ancestry` (names, nearest first): a `ps` first on PATH
- * prints that parent chain from `process.ppid`, and TMPDIR points at an empty folder, so no
- * session-start hook record is found. Every host chat-id variable is cleared; set the ones
- * the host under test would set after calling this. Undone by `vi.unstubAllEnvs()`. The `ps`
- * runs once first, untimed: macOS can take over 250 ms to start a program it has not run
- * before, which would hit `readAncestry`'s limit.
- */
-function launchedBy(ancestry: string[]): void {
-  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ps-")));
-  const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-")));
-  dirs.push(bin, tmpRoot);
-  const start = "Sat Dec 12 10:00:00 2026";
-  const pids = [process.ppid, ...ancestry.slice(1).map((_, i) => 700_001 + i)];
-  const lines = ancestry.map((name, i) => `${pids[i]} ${pids[i + 1] ?? 1} ${start} ${name}`);
-  fs.writeFileSync(path.join(bin, "ps"), `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`, {
-    mode: 0o755,
-  });
-  spawnSync(path.join(bin, "ps"), { encoding: "utf-8" });
-  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
-  vi.stubEnv("TMPDIR", tmpRoot);
-  for (const name of HOST_ID_VARS) vi.stubEnv(name, "");
-}
-
-/**
- * A Linear GraphQL stub: `commentCreate` appends to the issue's comments and to the
- * returned `sent`; any other query answers the issue with those comments.
- */
-function linearCommentServer(): string[] {
-  const sent: string[] = [];
-  const comments: Array<{ body: string; createdAt: string }> = [];
-  const create = (body: string) => {
-    sent.push(body);
-    comments.push({ body, createdAt: "2026-10-24T00:00:00Z" });
-    return { data: { commentCreate: { success: true, comment: { url: "https://l/c" } } } };
-  };
-  const read = () => ({
-    data: {
-      issue: {
-        identifier: "ENG-4",
-        title: "t",
-        url: "u",
-        description: "",
-        state: { name: "Todo" },
-        labels: { nodes: [] },
-        comments: { nodes: comments },
-      },
-    },
-  });
-  const answers: Record<string, (q: { variables: any }) => object> = {
-    create: (q) => create(q.variables.input.body),
-    read,
-  };
-  vi.stubGlobal(
-    "fetch",
-    vi.fn(async (_u: string, init: RequestInit) => {
-      const q = JSON.parse(String(init.body)) as { query: string; variables: any };
-      const kind = ["read", "create"][Number(q.query.includes("commentCreate"))]!;
-      return new Response(JSON.stringify(answers[kind]!(q)));
-    }),
-  );
-  return sent;
-}
-
-// ---------------------------------------------------------------------------
-
 describe("bkit workflows start", () => {
   /** A closed build run that recorded only its close step: a step hole on every other required step. */
   const holeyBuild = [
@@ -313,11 +155,11 @@ describe("bkit workflows start", () => {
         parentSha: git(cwd, "rev-parse", "HEAD"),
         decisionLayout: "rows",
         limits: {
-          "build.verify": { ask: false, max: 2 },
-          "build.holistic": { ask: false, max: 2 },
-          "build.challenge": { ask: false, max: 2 },
-          "build.tests": { ask: false, max: 2 },
-          "build.plan": { ask: true, max: 1 },
+          "build.verify": { ask: false, max: 3 },
+          "build.holistic": { ask: false, max: 3 },
+          "build.challenge": { ask: false, max: 3 },
+          "build.tests": { ask: false, max: 3 },
+          "build.plan": { ask: true },
         },
       },
     ]);
@@ -325,15 +167,15 @@ describe("bkit workflows start", () => {
 
   it("workflow-started freezes ask false defaults for build and debug runs", async () => {
     expect((await run(repo(), wf("start", "build"))).json.row.limits).toEqual({
-      "build.verify": { ask: false, max: 2 },
-      "build.holistic": { ask: false, max: 2 },
-      "build.challenge": { ask: false, max: 2 },
-      "build.tests": { ask: false, max: 2 },
-      "build.plan": { ask: true, max: 1 },
+      "build.verify": { ask: false, max: 3 },
+      "build.holistic": { ask: false, max: 3 },
+      "build.challenge": { ask: false, max: 3 },
+      "build.tests": { ask: false, max: 3 },
+      "build.plan": { ask: true },
     });
     expect((await run(repo(), wf("start", "debug"))).json.row.limits).toEqual({
-      "debug.fix": { ask: false, max: 2 },
-      "debug.soak": { ask: false, max: 2 },
+      "debug.fix": { ask: false, max: 3 },
+      "debug.soak": { ask: false, max: 3 },
     });
   });
 
@@ -346,7 +188,7 @@ describe("bkit workflows start", () => {
     );
     expect((await run(cwd, wf("start", "debug"))).json.row.limits).toEqual({
       "debug.fix": { ask: true, max: 4 },
-      "debug.soak": { ask: false, max: 2 },
+      "debug.soak": { ask: false, max: 3 },
     });
   });
 
@@ -703,6 +545,7 @@ describe("bkit workflows start — resume facts", () => {
       pauseStep: 7,
       group: 2,
       verifyAttempt: 3,
+      holisticAttempt: null,
       testAttempt: null,
       gate: null,
       sourceChanged: null,
@@ -893,5882 +736,6282 @@ describe("bkit workflows start — resume facts", () => {
   });
 });
 
-// ---------------------------------------------------------------------------
+/** A gh on PATH running `body` (a `case "$1 $2"` arm list); records its calls in `{bin}/calls`. */
+function rawGh(body: string[]) {
+  return ghScript(() => body);
+}
 
-describe("bkit workflows fail", () => {
-  it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
-    const cwd = repo();
-    for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
-      for (const [target, expected] of [
-        [[], ["next:ship", "bkit:failed"]],
-        [["--next-step="], ["next:ship", "bkit:failed"]],
-        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
-        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
-        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
-        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
-        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
-      ] as const) {
-        const result = await run(
-          cwd,
-          wf(
-            "fail",
-            workflow,
-            `--label=bkit:${workflow}`,
-            "--label=bkit:auto",
-            "--label=customer",
-            "--label=next:ship",
-            ...target,
-          ),
-        );
-        expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
-        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
-          `bkit:${workflow}`,
-          "bkit:auto",
-          "customer",
-          ...expected,
-        ]);
+/** Offline Linear adapter, keeping issue labels and comments across command invocations. */
+function waitingTracker(initial = ["customer", "bkit:build"]) {
+  const state = {
+    labels: [...initial],
+    comments: [] as Array<{ body: string; createdAt: string }>,
+    updates: [] as Array<Record<string, unknown>>,
+    readDenied: false,
+  };
+  vi.stubEnv("BKIT_LINEAR_API_KEY", "fixture");
+  vi.stubGlobal(
+    "fetch",
+    vi.fn(async (_url: string, init: RequestInit) => {
+      const request = JSON.parse(String(init.body)) as {
+        query: string;
+        variables: {
+          input?: {
+            body?: string;
+            addedLabelIds?: string[];
+            removedLabelIds?: string[];
+            stateId?: string;
+          };
+        };
+      };
+      const input = request.variables.input ?? {};
+      let data: object;
+      if (request.query.includes("commentCreate")) {
+        state.comments.push({ body: input.body ?? "", createdAt: "2026-07-01T00:05:00Z" });
+        data = { commentCreate: { success: true, comment: { url: "https://l/c" } } };
+      } else if (request.query.includes("issueUpdate")) {
+        state.updates.push(input);
+        state.labels = state.labels.filter((l) => !input.removedLabelIds?.includes(l));
+        state.labels.push(...(input.addedLabelIds ?? []).filter((l) => !state.labels.includes(l)));
+        data = { issueUpdate: { success: true } };
+      } else if (request.query.includes("issueLabels")) {
+        data = {
+          issue: {
+            id: "issue",
+            team: { id: "team", states: { nodes: [{ id: "review", name: "In Review" }] } },
+          },
+          issueLabels: {
+            nodes: ["bkit:question", "bkit:failed"].map((name) => ({ id: name, name, team: null })),
+          },
+        };
+      } else {
+        if (state.readDenied && !request.query.includes("comments"))
+          return new Response("denied", { status: 403 });
+        data = {
+          issue: {
+            identifier: "ENG-4",
+            title: "Fixture",
+            url: "https://l/issue",
+            description: "",
+            state: { name: "In Progress" },
+            labels: { nodes: state.labels.map((name) => ({ name })) },
+            comments: { nodes: state.comments },
+          },
+        };
       }
-    }
-    // A run that took its lock and fails for a non-debug reason still clears the queue label.
-    const started = await run(cwd, wf("start", "build"));
-    const locked = await run(
-      cwd,
-      wf(
-        "fail",
-        "build",
-        `--month=${M}`,
-        `--token=${started.json.lock.token}`,
-        "--label=bkit:build",
-        "--label=next:ship",
-      ),
-    );
-    expect(locked.code, locked.err).toBe(0);
-    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
-  });
+      return new Response(JSON.stringify({ data }));
+    }),
+  );
+  return state;
+}
 
-  it("workflows fail before the lock keeps the waiting next label", async () => {
-    const result = await run(
-      repo(),
-      wf("fail", "build", "--label=bkit:plan", "--label=next:build"),
-    );
-    expect(result.code, result.err).toBe(0);
-    expect(result.json.labels).toEqual(["bkit:plan", "next:build", "bkit:failed"]);
-    expect(result.json.add).toEqual(["bkit:failed"]);
-  });
+async function questionHandoverFixture() {
+  const cwd = repo();
+  write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
+  const started = await run(cwd, wf("start", "build", `--month=${M}`));
+  expect(started.code, started.err).toBe(0);
+  write(
+    cwd,
+    `${REL}/build-handover.md`,
+    "# Handover\n\nQuestion: Which approved option should continue?\n\nThe build resumes at Step 7.\n",
+  );
+  const tracker = waitingTracker();
+  const args = wf("handover", "build", `--month=${M}`, "--issue=ENG-4", "--post", "--question");
+  return { cwd, tracker, args };
+}
 
-  it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
-    const result = await mergedQueueFailure(["customer", "bkit:ship", "bkit:auto", "next:ship"]);
-    expect(result.code, result.err).toBe(0);
-    expect(result.json.prState).toBe("MERGED");
-    expect(result.json.labels).toEqual([
-      "customer",
-      "bkit:auto",
-      "bkit:merged",
-      "bkit:failed",
-      "next:debug",
-    ]);
-  });
+describe("waiting question handovers", () => {
+  afterEach(() => vi.unstubAllGlobals());
 
-  it("merged ship failure preserves label order while replacing stale next labels", async () => {
-    const result = await mergedQueueFailure([
-      "first",
-      "bkit:failed",
-      "bkit:auto",
-      "bkit:merged",
-      "next:plan",
-      "last",
-    ]);
+  it("handover --post --question sets bkit:question and prints label transition", async () => {
+    const { cwd, tracker, args } = await questionHandoverFixture();
+    const result = await run(cwd, args);
     expect(result.code, result.err).toBe(0);
-    expect(result.json.labels).toEqual([
-      "first",
-      "bkit:auto",
-      "bkit:merged",
-      "last",
-      "bkit:failed",
-      "next:debug",
-    ]);
-    expect(result.json.add).toEqual(["next:debug"]);
# 11578 more lines of .bkit/core/engine/commands/workflow/workflows.test.ts not shown

### .bkit/core/engine/commands/workflow/decisions.test.ts
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5556e1b2..bd8b17e7b 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1,10 +1,12 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 
+import { actionHash, type StatusRow } from "../../ledgers/status";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import {
@@ -12,18 +14,38 @@ import {
   decisionsCommand,
   EXIT_BAD_DECISION,
   EXIT_HARD_BLOCKERS,
+  EXIT_OWNER_ONLY,
+  guardFilesIn,
+  namesGuardFile,
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import {
+  checkProblem,
   decisionHeader,
   decisionItems,
   openDecision,
   parseDecisionItems,
-  pauseStatus,
+  routeProblem,
+  whoMayAnswer,
 } from "./open-decision";
+import { buildBlock } from "./run-facts";
+import { blockHash } from "./test-identity";
+import { ownerStops, ownerWaitSpans } from "./time-split";
 
 vi.mock("node:fs", { spy: true });
 
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
+
 const dirs: string[] = [];
 const runtimeBefore = process.env.BKIT_RUNTIME;
 afterEach(() => {
@@ -32,7 +54,8 @@ afterEach(() => {
   else process.env.BKIT_RUNTIME = runtimeBefore;
 });
 
-async function run(argv: string[], cwd: string) {
+/** Runs `bkit` with `argv` as given: a manager answer gets none of the fields `run` adds. */
+async function runAsGiven(argv: string[], cwd: string) {
   const out: string[] = [];
   const err: string[] = [];
   const code = await runCommand([...argv, "--json"], COMMANDS, {
@@ -43,6 +66,39 @@ async function run(argv: string[], cwd: string) {
   return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
 }
 
+/** `runAsGiven`, adding the fields every manager answer carries, so a test names only what it varies. */
+const run = (argv: string[], cwd: string) => runAsGiven(withShownWorking(argv), cwd);
+
+/** `argv` of a manager `apply` or `record`, with each missing show-your-working flag added. */
+function withShownWorking(argv: string[]): string[] {
+  const verb = argv[1];
+  if (!argv.includes("--by=manager") || (verb !== "apply" && verb !== "record")) return argv;
+  const value = (flag: string) =>
+    argv.find((a) => a.startsWith(`--${flag}=`))?.slice(flag.length + 3);
+  const out = [...argv];
+  if (value("runner-up") === undefined) out.push("--runner-up=the other option: it loses");
+  if (value("overturns") === undefined) out.push("--overturns=none");
+  const step = value("step");
+  if ((step === "1" || step === "2" || step === "3") && value("ruled-out") === undefined) {
+    const others = verb === "record" ? ["B"] : otherLetters(value("file"), argv);
+    out.push(...others.map((letter) => `--ruled-out=${letter}=${step}`));
+  }
+  return out;
+}
+
+/** The option letters of the answered questions that `argv`'s `--answer` flags do not pick. */
+function otherLetters(file: string | undefined, argv: string[]): string[] {
+  if (file === undefined || !fs.existsSync(file)) return [];
+  const items = parseDecisionItems(fs.readFileSync(file, "utf-8"));
+  return argv.flatMap((a) => {
+    const picked = /^--answer=Q([0-9]+)=([A-Z])$/.exec(a);
+    const item = items.find((i) => i.n === Number(picked?.[1]));
+    return (item?.options ?? [])
+      .map((_, k) => String.fromCharCode(65 + k))
+      .filter((letter) => letter !== picked![2]);
+  });
+}
+
 /** A git checkout with a feature log directory; returns the checkout and the log dir. */
 function checkout() {
   const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-"));
@@ -186,212 +242,10 @@ function bareCountsRow(logs: string, file: string) {
   );
 }
 
-const readFileOrNull = (f: string) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null);
-
 /** The text of a decision file and its engine file, read as the pause the engine reads. */
 const pauseItems = (out: string) =>
   decisionItems((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null), out);
 
-describe("bkit decisions apply --by=rerun", () => {
-  const rerun = (root: string, out: string) =>
-    run(["decisions", "apply", "--by=rerun", `--file=${out}`], root);
-
-  it("records the re-run under Q1 and closes the file", async () => {
-    const { root, logs } = checkout();
-    const status = path.join(logs, "status.jsonl");
-    const verify = (at: string) => ({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-verify",
-      status: "DONE",
-      at,
-      group: 1,
-      failures: 4,
-    });
-    fs.writeFileSync(
-      status,
-      [
-        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
-        verify("2026-10-01T00:10:00Z"),
-        verify("2026-10-01T00:20:00Z"),
-      ]
-        .map((x) => JSON.stringify(x))
-        .join("\n") + "\n",
-    );
-    const out = orchestratorPause(logs, [], 2, false);
-    fs.writeFileSync(
-      path.join(root, "base.json"),
-      JSON.stringify({
-        verdict: "none",
-        reason: null,
-        base: "abc",
-        source: "local",
-        failing: 4,
-        baseRed: 0,
-        adopt: false,
-      }),
-    );
-    const counted = await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--loop=verify",
-        `--file=${status}`,
-        "--group=1",
-        "--attempt=2",
-        "--max=2",
-        `--base-check=${path.join(root, "base.json")}`,
-      ],
-      root,
-    );
-    expect(counted.code).toBe(0);
-    expect(statusRows(out).find((x) => x.type === "decision-counts")).toMatchObject({
-      gate: "FAIL",
-    });
-    const r = await rerun(root, out);
-    expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ status: "DECIDED" });
-    const rows = statusRows(out);
-    expect(JSON.stringify(rows)).not.toMatch(/Status:/);
-    const answer = rows.find((x) => x.type === "decision-answer");
-    expect(answer).toMatchObject({ q: 1, by: "rerun" });
-    expect(String(answer?.answer)).toMatch(
-      /^Try again — the owner resumed the run, so the gate runs again first \(\d{4}-\d{2}-\d{2}\)$/,
-    );
-    expect(rows.indexOf(answer!)).toBeGreaterThan(
-      rows.findIndex((x) => x.type === "decision-counts"),
-    );
-  });
-
-  it("records the re-run as a Q1 row and the pause reads DECIDED", async () => {
-    const { root, logs } = checkout();
-    const out = orchestratorPause(logs, [], 2, false);
-    countsRow(logs, out, {
-      title: "Verify",
-      question: "another fix round?",
-      options: ["Try again", "Stop"],
-      recommended: "Try again",
-      reason: "the last round made progress",
-    });
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ status: "DECIDED" });
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.existsSync(engineOf(out))).toBe(false);
-    const answer = statusRows(out).find((x) => x.type === "decision-answer");
-    expect(answer).toMatchObject({ q: 1, by: "rerun" });
-    expect(String(answer?.answer)).toMatch(/^Try again — /);
-    const q1 = pauseItems(out).find((i) => i.n === 1)!;
-    expect(q1.options).toContain(String(q1.decision).split(" — ")[0]);
-    expect(pauseStatus(readFileOrNull, out)).toBe("DECIDED");
-  });
-
-  it("refuses a file without Gate: FAIL or not OPEN", async () => {
-    const { root, logs } = checkout();
-    const plain = await compose(root, logs, [ITEMS[1]]);
-    const before = fs.readFileSync(plain.out, "utf-8");
-    const noGate = await rerun(root, plain.out);
-    expect(noGate.code).toBe(2);
-    expect(noGate.err).toContain("Gate: FAIL");
-    expect(noGate.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(plain.out, "utf-8")).toBe(before);
-
-    const gated = await compose(root, logs, [ITEMS[1]], "--header=Gate=FAIL");
-    const closed = fs.readFileSync(gated.out, "utf-8").replace("Status: OPEN", "Status: DECIDED");
-    fs.writeFileSync(gated.out, closed);
-    const notOpen = await rerun(root, gated.out);
-    expect(notOpen.code).toBe(2);
-    expect(notOpen.err).toContain("DECIDED");
-    expect(notOpen.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(gated.out, "utf-8")).toBe(closed);
-  });
-
-  it("refuses a Gate: FAIL file whose Q1 is an item, not the loop question", async () => {
-    const { root, logs } = checkout();
-    const { out } = await compose(root, logs, [BLOCKER], "--header=Gate=FAIL");
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Q1");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.readFileSync(out, "utf-8")).toMatch(/^Status: OPEN$/m);
-    expect(statusRows(out).some((x) => x.by === "rerun")).toBe(false);
-  });
-
-  it("refuses a loop file with an undecided item question", async () => {
-    const { root, logs } = checkout();
-    const status = path.join(logs, "status.jsonl");
-    const verify = (at: string) => ({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-verify",
-      status: "DONE",
-      at,
-      group: 1,
-      failures: 4,
-    });
-    fs.writeFileSync(
-      status,
-      [
-        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
-        verify("2026-10-01T00:10:00Z"),
-        verify("2026-10-01T00:20:00Z"),
-      ]
-        .map((x) => JSON.stringify(x))
-        .join("\n") + "\n",
-    );
-    const out = orchestratorPause(logs, ["Task 5 [src/c.ts:1]"], 2, false);
-    fs.writeFileSync(
-      path.join(root, "base.json"),
-      JSON.stringify({
-        verdict: "none",
-        reason: null,
-        base: "abc",
-        source: "local",
-        failing: 4,
-        baseRed: 0,
-        adopt: false,
-      }),
-    );
-    await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--loop=verify",
-        `--file=${status}`,
-        "--group=1",
-        "--attempt=2",
-        "--max=2",
-        `--base-check=${path.join(root, "base.json")}`,
-      ],
-      root,
-    );
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Q2");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(statusRows(out).some((x) => x.type === "decision-counts")).toBe(true);
-    expect(statusRows(out).some((x) => x.by === "rerun")).toBe(false);
-  });
-
-  it("refuses a file whose only Gate: FAIL line is in an item body", async () => {
-    const { root, logs } = checkout();
-    const smuggled = { ...ITEMS[1], question: "Fix it?\nGate: FAIL" };
-    const { out } = await compose(root, logs, [smuggled]);
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Gate: FAIL");
-    expect(r.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.readFileSync(out, "utf-8")).toMatch(/^Status: OPEN$/m);
-  });
-});
-
 describe("bkit decisions skip", () => {
   /** A settled verify pause: the loop question and two gap items, each answer as given. */
   const pause = (o: { headers?: string[]; loop?: string; answers?: [string, string] }) =>
@@ -495,7 +349,7 @@ describe("bkit decisions skip", () => {
 
   it("keeps the re-run when the owner's Fix now beats an engine Accept (assumed)", async () => {
     const { root, logs } = checkout();
-    const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+    const file = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
     const status = path.join(logs, "status.jsonl");
     fs.writeFileSync(
       status,
@@ -522,7 +376,7 @@ describe("bkit decisions skip", () => {
         })}\n`,
       );
     answer("Accept (assumed) — the caller caps it (no owner, LOCAL, 2026-11-17)", {
-      by: "headless",
+      by: "worker",
       assumed: true,
     });
     const settled = await run(["decisions", "skip", `--file=${file}`], root);
@@ -546,7 +400,7 @@ describe("bkit decisions skip", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question", async () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
@@ -559,7 +413,7 @@ describe("bkit decisions apply --by=headless", () => {
     );
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const applied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(applied.code, applied.err).toBe(0);
@@ -572,7 +426,7 @@ describe("bkit decisions apply --by=headless", () => {
     });
     expect(pauseItems(out)[0]).toMatchObject({
       decision: expect.stringMatching(/^Accept \(assumed\)/),
-      by: "headless",
+      by: "worker",
     });
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(statusRows(out).filter((row) => row.type === "decision-answer")).toHaveLength(1);
@@ -586,7 +440,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(0);
@@ -612,7 +466,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(root, logs, [ITEMS[0], BLOCKER]);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -636,7 +490,7 @@ describe("bkit decisions apply --by=headless", () => {
     expect(checked.code).toBe(0);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -644,13 +498,14 @@ describe("bkit decisions apply --by=headless", () => {
     expect(statusRows(out).some((x) => x.q === 2)).toBe(false);
   });
 
-  it("apply --by=headless leaves a Recommended: none item for the owner", async () => {
+  it("apply --by=worker leaves a Recommended: none item for the owner", async () => {
     const { root, logs } = checkout();
     const out = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(
       out,
       [
         "From: verify",
+        "Verify attempt: 1",
         "",
         "**Q1 — Task 5 [src/c.ts:1]:** no test-first evidence. Accept it?",
         "A) Accept — the item is recorded as accepted",
@@ -663,7 +518,7 @@ describe("bkit decisions apply --by=headless", () => {
     bareCountsRow(logs, out);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -687,7 +542,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(wt, logs, [ITEMS[0]]);
     delete process.env.BKIT_RUNTIME;
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       wt,
     );
     expect(r.code).toBe(0);
@@ -695,6 +550,92 @@ describe("bkit decisions apply --by=headless", () => {
   });
 });
 
+describe("bkit decisions apply --by=worker", () => {
+  const apply = (root: string, out: string, by = "worker") =>
+    run(["decisions", "apply", `--by=${by}`, `--file=${out}`, "--point=build.verify"], root);
+
+  it("apply --by=worker records by worker with why ask:false at an ask:false point", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code, r.err).toBe(0);
+    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
+    expect(answers).toHaveLength(1);
+    expect(answers[0]).toMatchObject({ q: 1, by: "worker", why: "ask:false", runtime: "LOCAL" });
+  });
+
+  it("apply --by=worker records why headless in a headless run", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const r = await apply(root, out);
+    expect(r.code, r.err).toBe(0);
+    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
+    expect(answers).toHaveLength(1);
+    expect(answers[0]).toMatchObject({
+      by: "worker",
+      why: "headless",
+      runtime: "GITHUB_ACTION",
+    });
+  });
+
+  it("apply --by=worker refuses an ask:true point in an attended run", async () => {
+    const { root, logs } = checkout();
+    fs.writeFileSync(
+      path.join(root, "package.json"),
+      JSON.stringify({ name: "x", bkit: { workflows: { build: { verify: { ask: true } } } } }),
+    );
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code).toBe(2);
+    expect(r.err).toContain("build.verify");
+    expect(r.err).toContain("asks the owner");
+    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
+  });
+
+  it("apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner", async () => {
+    const { root, logs } = checkout();
+    const out = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      out,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** the plan is ready to build. Accept it?",
+        "A) Accept — the plan is built",
+        "B) Stop — the run ends here",
+        "Recommended: A) Accept — step 5: the plan is ready to build",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    bareCountsRow(logs, out);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code).toBe(2);
+    expect(r.err).toContain("build.plan");
+    expect(r.err).toContain("asks the owner");
+    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
# 8429 more lines of .bkit/core/engine/commands/workflow/decisions.test.ts not shown

### .bkit/core/engine/commands/workflow/workflows-close.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows-close.test.ts b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
new file mode 100644
index 000000000..dbb7234f8
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
@@ -0,0 +1,4054 @@
+// workflows-close.test.ts — `bkit workflows fail` and `close`, the ship flush included; the other
+// verbs are in workflows.test.ts.
+
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { DatabaseSync } from "node:sqlite";
+
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { localLimit } from "../../../../../vitest.timeout-budget";
+import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
+
+import { contractUnits, deriveContract } from "../../checks/status-holes";
+import { foldFrom, validate } from "../../ledgers/telemetry";
+import { substituteWorkflow } from "../../render/trackers";
+import { chatFingerprint, restateOutcome } from "./run-facts";
+import {
+  dirs,
+  FID,
+  M,
+  REL,
+  git,
+  repo,
+  write,
+  jsonl,
+  rows,
+  rebaseInProgress,
+  statusOf,
+  restoreEnvironment,
+  outsideCopy,
+  run,
+  wf,
+  launchedBy,
+  ghStub,
+  leftBranch,
+  DEV_ONLY_HOOK,
+  withGhOnPath,
+  ghScript,
+} from "../../../../../vitest.workflows-fixture";
+
+useGateRunner();
+
+// Real git repos and worktrees per test; a busy machine needs more than the default 5s.
+vi.setConfig({ testTimeout: localLimit(30_000) });
+
+/** A hook run as `removeWorktree` is entered, before it removes anything. */
+const removing = vi.hoisted(() => ({ onEnter: null as null | (() => void) }));
+vi.mock("./worktrees", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("./worktrees")>();
+  return {
+    ...actual,
+    removeWorktree: (...args: Parameters<typeof actual.removeWorktree>) => {
+      removing.onEnter?.();
+      return actual.removeWorktree(...args);
+    },
+  };
+});
+/** Makes the completeness checker throw when a test sets a flag; otherwise the real one. */
+const holes = vi.hoisted(() => ({ throwCheck: false, throwRead: false, unserialisable: false }));
+vi.mock("../../checks/status-holes", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../checks/status-holes")>();
+  return {
+    ...actual,
+    check: (...args: Parameters<typeof actual.check>) => {
+      if (holes.throwCheck) throw new Error("forced checker failure");
+      // A verdict the row write cannot serialise: the write throws, the check does not.
+      if (holes.unserialisable) return { ...actual.check(...args), extra: 1n };
+      return actual.check(...args);
+    },
+    readCompleteness: (...args: Parameters<typeof actual.readCompleteness>) => {
+      if (holes.throwRead) throw new Error("forced checker failure");
+      return actual.readCompleteness(...args);
+    },
+  };
+});
+/** Makes posting a verb's comment throw when a test sets the flag; otherwise the real one. */
+const commenting = vi.hoisted(() => ({ throwPost: false }));
+vi.mock("./tracker", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("./tracker")>();
+  return {
+    ...actual,
+    postForVerb: (...args: Parameters<typeof actual.postForVerb>) => {
+      if (commenting.throwPost) return Promise.reject(new Error("forced comment failure"));
+      return actual.postForVerb(...args);
+    },
+  };
+});
+afterEach(() => {
+  commenting.throwPost = false;
+  removing.onEnter = null;
+  holes.throwCheck = false;
+  holes.throwRead = false;
+  holes.unserialisable = false;
+});
+
+const WORKFLOWS_DIR = path.resolve(__dirname, "../../../workflows");
+
+describe("bkit workflows fail", () => {
+  it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
+    const cwd = repo();
+    for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
+      for (const [target, expected] of [
+        [[], ["next:ship", "bkit:failed"]],
+        [["--next-step="], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
+        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
+      ] as const) {
+        const result = await run(
+          cwd,
+          wf(
+            "fail",
+            workflow,
+            `--label=bkit:${workflow}`,
+            "--label=bkit:auto",
+            "--label=customer",
+            "--label=next:ship",
+            ...target,
+          ),
+        );
+        expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
+        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
+          `bkit:${workflow}`,
+          "bkit:auto",
+          "customer",
+          ...expected,
+        ]);
+      }
+    }
+    // A run that took its lock and fails for a non-debug reason still clears the queue label.
+    const started = await run(cwd, wf("start", "build"));
+    const locked = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${started.json.lock.token}`,
+        "--label=bkit:build",
+        "--label=next:ship",
+      ),
+    );
+    expect(locked.code, locked.err).toBe(0);
+    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
+  });
+
+  it("workflows fail before the lock keeps the waiting next label", async () => {
+    const result = await run(
+      repo(),
+      wf("fail", "build", "--label=bkit:plan", "--label=next:build"),
+    );
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.labels).toEqual(["bkit:plan", "next:build", "bkit:failed"]);
+    expect(result.json.add).toEqual(["bkit:failed"]);
+  });
+
+  it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
+    const result = await mergedQueueFailure(["customer", "bkit:ship", "bkit:auto", "next:ship"]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.prState).toBe("MERGED");
+    expect(result.json.labels).toEqual([
+      "customer",
+      "bkit:auto",
+      "bkit:merged",
+      "bkit:failed",
+      "next:debug",
+    ]);
+  });
+
+  it("merged ship failure preserves label order while replacing stale next labels", async () => {
+    const result = await mergedQueueFailure([
+      "first",
+      "bkit:failed",
+      "bkit:auto",
+      "bkit:merged",
+      "next:plan",
+      "last",
+    ]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.labels).toEqual([
+      "first",
+      "bkit:auto",
+      "bkit:merged",
+      "last",
+      "bkit:failed",
+      "next:debug",
+    ]);
+    expect(result.json.add).toEqual(["next:debug"]);
+  });
+  it("writes workflow-failed, releases its lock, and reports no handover", async () => {
+    const cwd = repo();
+    const started = await run(cwd, wf("start", "build"));
+    const r = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`),
+    );
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      rebaseAborted: false,
+      sentinels: [],
+      handoverNeeded: false,
+      lock: { existed: true, released: true, heldBy: null },
+    });
+    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
+      type: "workflow-failed",
+      workflow: "build",
+    });
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+  });
+
+  it("writes no row when status.jsonl does not exist", async () => {
+    const cwd = repo();
+    const r = await run(cwd, wf("fail", "design", `--month=${M}`, "--token=t"));
+    expect(r.code).toBe(0);
+    expect(r.json.row).toBeNull();
+    expect(fs.existsSync(statusOf(cwd))).toBe(false);
+  });
+
+  it("leaves a lock it never got in place (the Step 1 refusal path)", async () => {
+    const cwd = repo();
+    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv abc\n");
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=not-abc"));
+    expect(r.code).toBe(0);
+    expect(r.json.lock).toMatchObject({ existed: true, released: false });
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
+  });
+
+  it("aborts a rebase only when one is in progress", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", "other");
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, "a.txt", "ours\n");
+    git(cwd, "commit", "-qam", "ours");
+    git(cwd, "rebase", "other");
+    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(gitDir)).toBe(true);
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(fs.existsSync(path.join(gitDir, "rebase-merge"))).toBe(false);
+    expect(
+      (await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"))).json.rebaseAborted,
+    ).toBe(false);
+  });
+
+  it("failState aborts an in-progress rebase in a registered linked worktree outside .worktrees", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
+    write(cwd, "a.txt", "ours\n");
+    git(cwd, "commit", "-qam", "ours");
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", wt, `feat/${FID}`);
+    git(wt, "rebase", "dev");
+    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(wtGitDir)).toBe(true);
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code).toBe(0);
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(rebaseInProgress(wtGitDir)).toBe(false);
+  });
+
+  it("failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" }]),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "seed status on dev");
+
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" },
+        { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
+      ]),
+    );
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });
+
+    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
+    expect(wtRows).toContainEqual(
+      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
+    );
+    const mainRows = rows(path.join(cwd, REL, "status.jsonl"));
+    expect(mainRows.some((row) => row.type === "workflow-failed")).toBe(false);
+    expect(git(cwd, "status", "--porcelain")).toBe("");
+  });
+
+  it("failState does not abort a rebase in an unrelated repository at a stale worktree path", async () => {
+    const cwd = repo();
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-stale-")));
+    dirs.push(parent);
+    const stale = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, stale);
+    fs.rmSync(stale, { recursive: true, force: true });
+
+    fs.mkdirSync(stale, { recursive: true });
+    git(stale, "init", "-q", "-b", "main");
+    write(stale, "x.txt", "base\n");
+    git(stale, "add", "x.txt");
+    git(stale, "commit", "-qm", "base");
+    git(stale, "checkout", "-q", "-b", "other");
+    write(stale, "x.txt", "ours\n");
+    git(stale, "commit", "-qam", "ours");
+    git(stale, "checkout", "-q", "main");
+    write(stale, "x.txt", "theirs\n");
+    git(stale, "commit", "-qam", "theirs");
+    git(stale, "checkout", "-q", "other");
+    git(stale, "rebase", "main");
+
+    const unrelatedGitDir = git(stale, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.rebaseAborted).toBe(false);
+    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
+  });
+
+  it("failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees", async () => {
+    const cwd = repo();
+    write(cwd, "a.txt", "base\n");
+    git(cwd, "add", "a.txt");
+    git(cwd, "commit", "-qm", "base");
+
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
+
+    // Commit 1 conflicts with dev; commit 2 adds status.jsonl after it.
+    write(wt, "a.txt", "ours\n");
+    git(wt, "commit", "-qam", "ours");
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" }]),
+    );
+    git(wt, "add", "-A");
+    git(wt, "commit", "-qm", "start build status");
+
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+
+    git(wt, "rebase", "dev");
+    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(wtGitDir)).toBe(true);
+    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(false);
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(rebaseInProgress(wtGitDir)).toBe(false);
+    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(true);
+    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });
+
+    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
+    expect(wtRows).toContainEqual(
+      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
+    );
+    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
+  });
+
+  it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
+    const cwd = repo();
+    git(cwd, "checkout", "-q", "-b", "other");
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, "a.txt", "ours\n");
+    git(cwd, "commit", "-qam", "ours");
+    git(cwd, "merge", "other");
+    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
+    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(true);
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, "a.txt"), "utf-8")).toBe("ours\n");
+  });
+
+  it("the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree", async () => {
+    // `git rebase --abort` resets the tree, discarding an uncommitted append to a
+    // tracked status.jsonl — so the abort must run before the row is written.
+    const cwd = repo();
+    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-started", workflow: "build" }]));
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "status");
+    git(cwd, "checkout", "-q", "-b", "other");
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, "a.txt", "ours\n");
+    git(cwd, "commit", "-qam", "ours");
+    git(cwd, "rebase", "other");
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
+      type: "workflow-failed",
+      workflow: "build",
+    });
+  });
+
+  it("clears .rebase-failed inside the worktree it was created in, and says a handover is due", async () => {
+    const cwd = repo();
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    write(wt, `${REL}/.rebase-failed`, "");
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.json.sentinels).toEqual([
+      { name: ".rebase-failed", path: path.join(wt, REL, ".rebase-failed") },
+    ]);
+    expect(r.json.handoverNeeded).toBe(true);
+    expect(fs.existsSync(path.join(wt, REL, ".rebase-failed"))).toBe(false);
+  });
+
+  it("reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict", async () => {
+    const cwd = repo();
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
+    );
+    dirs.push(remote);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    write(wt, "a.txt", "feature\n");
+    git(wt, "add", "a.txt");
+    git(wt, "commit", "-qm", "feat: edit a.txt");
+    write(cwd, "a.txt", "dev\n");
+    git(cwd, "add", "a.txt");
+    git(cwd, "commit", "-qm", "chore: dev edit a.txt");
+    git(cwd, "push", "-q", "origin", "dev");
+    const sentinel = `${REL}/.rebase-failed`;
+    const sync = await run(wt, [
+      "branches",
+      "sync",
+      "--merge",
+      `--fid=${FID}`,
+      `--sentinel=${sentinel}`,
+    ]);
+    expect(sync.code).toBe(24);
+    expect(sync.json).toMatchObject({
+      outcome: "pending",
+      pending: ["a.txt"],
+    });
+    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      rebaseAborted: true,
+      sentinels: [{ name: ".rebase-failed", path: path.join(wt, sentinel) }],
+      handoverNeeded: true,
+    });
+    expect(sync.json.sentinel).toBe(sentinel);
+    expect(fs.existsSync(path.join(wt, sentinel))).toBe(false);
+    expect(git(wt, "rev-parse", "-q", "--verify", "MERGE_HEAD")).toBe("");
+  });
+
+  it("clears ship's .deferred-blocked in the worktree being shipped", async () => {
+    const cwd = repo();
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    write(wt, `${REL}/.deferred-blocked`, "");
+    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
+    expect(r.json.sentinels).toEqual([
+      { name: ".deferred-blocked", path: path.join(wt, REL, ".deferred-blocked") },
+    ]);
+    expect(r.json.handoverNeeded).toBe(true);
+  });
+
+  it("--max-exceeded says a handover is due without any sentinel", async () => {
+    const r = await run(repo(), wf("fail", "build", `--month=${M}`, "--max-exceeded", "--token=t"));
+    expect(r.json.handoverNeeded).toBe(true);
+  });
+
+  it("without --token changes nothing: the failure came before Step 1 locked", async () => {
# 3560 more lines of .bkit/core/engine/commands/workflow/workflows-close.test.ts not shown

### .bkit/core/engine/commands/workflow/review.integration.test.ts
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 4e78b73a2..765f647fe 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -8,6 +8,8 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import { tierTimeouts } from "../../../../../vitest.timeout-budget";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { findingKey } from "./review-findings";
+import * as candidateContext from "./context";
+import * as candidateSteps from "./steps";
 
 const BUDGET = tierTimeouts(true);
 const CLI = path.resolve(".bkit/core/engine/cli.ts");
@@ -54,6 +56,3942 @@ function bkit(...args: string[]) {
   return { status: res.status, stdout: res.stdout, stderr: res.stderr, json };
 }
 
+// Internal disabled-candidate contract. Production commands never select this path.
+const CANDIDATE_PLAN = "docs/plans/202612/1237-review-int-plan.md";
+const CANDIDATE_SOURCE = `${LOG_DIR}/build-plan-verify-1-1.md`;
+const CANDIDATE_CONTEXT = `${LOG_DIR}/build-verify-context.md`;
+const CANDIDATE_DEST = `${LOG_DIR}/build-plan-verify-1-2.md`;
+
+interface CandidateObligation {
+  task: number;
+  revision: string;
+  source?: string;
+  reason?: string;
+  group?: number;
+  scope?: string;
+}
+
+interface CandidateResult {
+  scope: string;
+  run: number;
+  reviewedRevision: string;
+  currentRevision: string;
+  reasons: string[];
+  fresh: CandidateObligation[];
+  retained: CandidateObligation[];
+  unresolved: Array<{ task: number; gap: string }>;
+  sources: string[];
+  expansionPaths: string[];
+}
+
+type CandidateInput = Omit<
+  ReturnType<typeof candidateFixture>["input"],
+  "mode" | "requestedScope"
+> & {
+  mode: "group" | "holistic";
+  requestedScope: "candidate" | "full";
+};
+
+function selectCandidateReview(input: CandidateInput): CandidateResult {
+  expect(candidateContext.selectCandidateReview).toBeTypeOf("function");
+  return candidateContext.selectCandidateReview(input);
+}
+
+function validateCandidateCoverage(input: CandidateInput & { report: string }) {
+  expect(candidateSteps.validateCandidateCoverage).toBeTypeOf("function");
+  return candidateSteps.validateCandidateCoverage(input);
+}
+
+function persistCandidateFullReview(
+  input: CandidateInput & { reason: string; requiredScope: string },
+): void {
+  expect(candidateContext.persistCandidateFullReview).toBeTypeOf("function");
+  candidateContext.persistCandidateFullReview(input);
+}
+
+function candidatePlan(ticked = false): string {
+  return [
+    "# Review fixture",
+    "",
+    "## Agent Execution Runbook",
+    "",
+    "<!-- bkit:group 1 start -->",
+    "### TASK GROUP 1: Core",
+    "",
+    ...[1, 2].flatMap((n) => [
+      `<!-- bkit:task ${n} start -->`,
+      `- [${ticked && n === 1 ? "x" : " "}] **TASK ${n}:** Preserve obligation ${n}`,
+      `  - **UPDATE:** \`src/${n === 1 ? "a" : "b"}.ts\`: Preserve its exported value.`,
+      `  - **DONE WHEN:** The exported value is ${n === 1 ? 1 : 3}.`,
+      `  - **TEST FIRST:** \`src/core.test.ts\` \`exports value ${n}\``,
+      `<!-- bkit:task ${n} end -->`,
+      "",
+    ]),
+    "<!-- bkit:group 1 end -->",
+    "",
+    "## Derived Test Matrix",
+    "",
+    "| Test description | Type | Target file | Task |",
+    "| --- | --- | --- | --- |",
+    "| exports value 1 | Unit | `src/core.test.ts` | 1 |",
+    "| exports value 2 | Unit | `src/core.test.ts` | 2 |",
+    "",
+  ].join("\n");
+}
+
+function reviewBody(coverage: object, gaps = "None", verdict = "PASS"): string {
+  return [
+    `Verdict: ${verdict}`,
+    `Failures: ${gaps === "None" ? 0 : 1}`,
+    `Fixable: ${gaps !== "None"}`,
+    "Tasks: 1, 2",
+    "Loosened: none",
+    "",
+    "<!-- verdict:end -->",
+    "",
+    "# Build Plan Verify",
+    "",
+    "## Scope",
+    "",
+    "Group 1",
+    "",
+    "## Groups Verified",
+    "",
+    "- Group 1: Tasks 1, 2",
+    "",
+    "## Integration Gaps",
+    "",
+    "None",
+    "",
+    "## Previously Attempted",
+    "",
+    "None",
+    "",
+    "## Notes",
+    "",
+    "Fixture review.",
+    "",
+    "## Review Coverage",
+    "",
+    "```json",
+    JSON.stringify(coverage),
+    "```",
+    "",
+    "## Identified Gaps Log",
+    "",
+    gaps,
+    "",
+  ].join("\n");
+}
+
+function candidateFixture() {
+  write(CANDIDATE_PLAN, candidatePlan());
+  write(
+    "src/core.test.ts",
+    "import { expect, it } from 'vitest';\nimport { a } from './a';\nimport { b } from './b';\nit('exports value 1', () => expect(a).toBe(1));\nit('exports value 2', () => expect(b).toBe(3));\n",
+  );
+  write("src/caller.ts", "import { b } from './b';\nexport const caller = () => b;\n");
+  write("docs/contract.md", "The caller returns the exported b value.\n");
+  git("add", ".");
+  git("commit", "-q", "-m", "reviewed obligations");
+  const reviewed = git("rev-parse", "HEAD");
+  const identity = {
+    run: 1,
+    attempt: 2,
+    invocation: "review-fixture-2",
+    plan: CANDIDATE_PLAN,
+    planRevision: reviewed,
+    reviewedRevision: reviewed,
+  };
+  const baseline = {
+    ...identity,
+    attempt: 1,
+    invocation: "review-fixture-1",
+    currentRevision: reviewed,
+    scope: "full",
+    observational: false,
+    fresh: [1, 2].map((task) => ({ task, revision: reviewed, source: CANDIDATE_SOURCE })),
+    retained: [],
+    unresolved: [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
+  };
+  write(
+    CANDIDATE_SOURCE,
+    reviewBody(baseline, "TASK 2: repair binding — Fixable: true", "FAIL").replace(
+      "Tasks: 1, 2",
+      "Tasks: 1",
+    ),
+  );
+  writeStatusRows([
+    { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+    {
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-verify",
+      status: "DONE",
+      at: "2026-12-14T10:05:00Z",
+      group: 1,
+      attempt: 1,
+      parentSha: reviewed,
+      verdict: "FAIL",
+      failures: 1,
+      tasks: "1",
+      artifacts: [CANDIDATE_SOURCE],
+    },
+  ]);
+  write("src/b.ts", "export const b = 3;\n");
+  git("add", ".");
+  git("commit", "-q", "-m", "repair binding");
+  const current = git("rev-parse", "HEAD");
+  const diff = `${LOG_DIR}/build-group-diff.md`;
+  const result = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${diff}`);
+  expect(result.status, result.stderr).toBe(0);
+  expect(result.json).toMatchObject({ base: reviewed, partial: false, omitted: [] });
+  expect(fs.readFileSync(path.join(cwd, diff), "utf-8")).toContain("+export const b = 3;");
+  expect(git("diff", `${reviewed}...${current}`, "--", "src/b.ts")).toContain(
+    "+export const b = 3;",
+  );
+  const input = {
+    cwd,
+    ...identity,
+    currentRevision: current,
+    group: 1,
+    mode: "group" as const,
+    requestedScope: "candidate" as const,
+    status: STATUS,
+    sourceReport: CANDIDATE_SOURCE,
+    artifact: CANDIDATE_CONTEXT,
+    destinationReport: CANDIDATE_DEST,
+    diff,
+  };
+  const coverage = {
+    ...identity,
+    currentRevision: current,
+    scope: "candidate",
+    observational: true,
+    fresh: [{ task: 2, revision: current, source: CANDIDATE_DEST }],
+    retained: [
+      {
+        task: 1,
+        revision: reviewed,
+        source: CANDIDATE_SOURCE,
+        reason: "unchanged obligation across complete range",
+      },
+    ],
+    unresolved: [],
+  };
+  return { input, baseline, coverage, reviewed, current, diff };
+}
+
+function candidateFinish(step = "build-plan-verify", artifact = CANDIDATE_DEST) {
+  return bkit(
+    "steps",
+    "finish",
+    `--file=${STATUS}`,
+    "--workflow=build",
+    `--step=${step}`,
+    "--attempt=2",
+    ...(step === "build-plan-verify" ? ["--group=1"] : []),
+    "--agent=bkit-build-plan-verify",
+    `--artifact=${artifact}`,
+    `--plan=${CANDIDATE_PLAN}`,
+    "--commit=none",
+  );
+}
+
+describe("disabled candidate evidence selection", () => {
+  it("first reviews and ordinary production repeats stay full", () => {
+    const { input, reviewed, current } = candidateFixture();
+    fs.rmSync(path.join(cwd, CANDIDATE_SOURCE));
+    const first = selectCandidateReview(input);
+    expect(first).toMatchObject({
+      scope: "full",
+      run: 1,
+      reviewedRevision: reviewed,
+      currentRevision: current,
+    });
+    expect(first.reasons.join(" ")).toMatch(/first|missing.*report/i);
+    const repeat = selectCandidateReview({ ...input, requestedScope: "full" });
+    expect(repeat.scope).toBe("full");
+    expect(repeat.reasons.join(" ")).toMatch(/production|full.*requested/i);
+    const production = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`);
+    expect(production.json).toMatchObject({ base: reviewed, partial: false });
+    expect(production.stdout).not.toMatch(/"scope"\s*:\s*"candidate"/);
+  });
+
+  it("local fix retains unchanged evidence at its original revision", () => {
+    const { input, reviewed, current } = candidateFixture();
+    const selected = selectCandidateReview(input);
+    expect(selected.scope).toBe("candidate");
+    expect(selected.retained).toEqual([
+      expect.objectContaining({
+        task: 1,
+        revision: reviewed,
+        source: CANDIDATE_SOURCE,
+        reason: expect.any(String),
+      }),
+    ]);
+    expect(selected.retained[0].reason).toMatch(/unchanged|applicable/i);
+    expect(selected.fresh).toEqual(
+      expect.arrayContaining([expect.objectContaining({ task: 2, revision: current })]),
+    );
+    expect(selected.retained[0].revision).not.toBe(current);
+  });
+
+  it("changed earlier obligation forces full even when later reverted", () => {
+    const { input } = candidateFixture();
+    write(
+      CANDIDATE_PLAN,
+      candidatePlan().replace("The exported value is 1.", "The exported value is 9."),
+    );
+    git("add", CANDIDATE_PLAN);
+    git("commit", "-q", "-m", "change earlier criterion");
+    write(CANDIDATE_PLAN, candidatePlan());
+    git("add", CANDIDATE_PLAN);
+    git("commit", "-q", "-m", "restore earlier criterion");
+    const selected = selectCandidateReview({ ...input, currentRevision: git("rev-parse", "HEAD") });
+    expect(selected.scope).toBe("full");
+    expect(selected.reasons.join(" ")).toMatch(/intermediate|earlier.*obligation|criterion/i);
+    expect(selected.retained).toEqual([]);
+  });
+
+  it("validated challenge additions receive fresh coverage", () => {
+    const { input, reviewed, current } = candidateFixture();
+    const challengeGroup = [
+      "<!-- bkit:group 2 start -->",
+      "### TASK GROUP 2: Challenge fix",
+      "",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** Repair C1-1",
+      "  - **UPDATE:** `src/c.ts`: Repair C1-1.",
+      "  - **DONE WHEN:** C1-1 is fixed.",
+      "  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`",
+      "<!-- bkit:task 3 end -->",
+      "",
+      "<!-- bkit:group 2 end -->",
+    ].join("\n");
+    write(
+      CANDIDATE_PLAN,
+      candidatePlan().replace(
+        "<!-- bkit:group 1 end -->",
+        `<!-- bkit:group 1 end -->\n\n${challengeGroup}`,
+      ) + "| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n",
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const rows = readStatusRows();
+    rows.push({
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      at: "2026-12-14T10:06:00Z",
+      parentSha: current,
+      round: 1,
+      attempt: 1,
+      verdict: "CONCERNS",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: findingKey("src/c.ts:1", "HIGH", "Binding repair"),
+          severity: "HIGH",
+          location: "src/c.ts:1",
+          title: "Binding repair",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+      ],
+    });
+    const decision = `${LOG_DIR}/build-decision-challenge-1.md`;
+    write(
+      decision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Binding repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    rows.push({
+      type: "decision-counts",
+      workflow: "build",
+      at: "2026-12-14T10:06:30Z",
+      file: decision,
+    });
+    rows.push({
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-14T10:06:45Z",
+      file: decision,
+      q: 1,
+      answer: "Stop — stop",
+      by: "owner",
+      assumed: false,
+    });
+    rows.push({
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-14T10:07:00Z",
+      file: decision,
+      q: 1,
+      answer: "Fix now — TASK 3 repairs C1-1",
+      by: "owner",
+      assumed: false,
+    });
+    writeStatusRows(rows);
+    git("add", CANDIDATE_PLAN, STATUS, decision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "matching challenge fix group");
+    const revision = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selected = selectCandidateReview({ ...input, currentRevision: revision });
+    expect(selected.scope).toBe("candidate");
+    expect(selected.reasons).toEqual([]);
+    expect(selected.fresh).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          task: 2,
+          group: 1,
+          revision,
+          source: CANDIDATE_DEST,
+          scope: "candidate",
+        }),
+        expect.objectContaining({
+          task: 3,
+          group: 2,
+          revision,
+          source: CANDIDATE_DEST,
+          scope: "full",
+        }),
+      ]),
+    );
+    expect(selected.retained).toEqual([
+      expect.objectContaining({
+        task: 1,
+        revision: reviewed,
+        source: CANDIDATE_SOURCE,
+      }),
+    ]);
+    expect(selected.retained).not.toEqual(
+      expect.arrayContaining([expect.objectContaining({ task: 3 })]),
+    );
+  });
+
+  it("tick without matching active-run evidence cannot preserve eligibility", () => {
+    const { input } = candidateFixture();
+    write(CANDIDATE_PLAN, candidatePlan(true));
+    writeStatusRows([{ type: "workflow-started", workflow: "build", at: "2026-12-14T11:00:00Z" }]);
+    git("add", ".");
+    git("commit", "-q", "-m", "tick without current-run proof");
+    const selected = selectCandidateReview({ ...input, currentRevision: git("rev-parse", "HEAD") });
+    expect(selected.scope).toBe("full");
+    expect(selected.reasons.join(" ")).toMatch(/tick|active.run|evidence/i);
+    expect(selected.retained).toEqual([]);
+  });
+
+  it("missing stale nonancestor merged or partial evidence selects full", () => {
+    const { input, baseline } = candidateFixture();
+    const originalSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    for (const invalid of [
+      { ...baseline, run: 9 },
+      { ...baseline, currentRevision: "f".repeat(40) },
+      { ...baseline, partial: true },
+      { ...baseline, fresh: [] },
+    ]) {
+      write(CANDIDATE_SOURCE, reviewBody(invalid));
+      const selected = selectCandidateReview(input);
+      expect(selected.scope, JSON.stringify(invalid)).toBe("full");
+      expect(selected.reasons.length).toBeGreaterThan(0);
+    }
+    write(CANDIDATE_SOURCE, originalSource);
+    git("checkout", "-q", "-b", "other", "dev");
+    write("src/unrelated.ts", "export const unrelated = true;\n");
+    git("add", "src/unrelated.ts");
+    git("commit", "-q", "-m", "other history");
+    const unrelated = git("rev-parse", "HEAD");
+    git("checkout", "-q", "feat/1237-review-int");
+    write(CANDIDATE_SOURCE, reviewBody({ ...baseline, reviewedRevision: unrelated }));
+    expect(selectCandidateReview(input).scope).toBe("full");
+    write(CANDIDATE_SOURCE, originalSource);
+    git("merge", "-q", "--no-ff", "other", "-m", "merged history");
+    write(CANDIDATE_SOURCE, originalSource);
+    const merged = selectCandidateReview({ ...input, currentRevision: git("rev-parse", "HEAD") });
+    expect(merged.scope).toBe("full");
+    expect(merged.reasons.join(" ")).toMatch(/merge|history/i);
+    fs.rmSync(path.join(cwd, CANDIDATE_SOURCE));
+    expect(selectCandidateReview(input).scope).toBe("full");
+  });
+});
+
+describe("disabled candidate coverage", () => {
+  it("complete revision-bound coverage union is observational only", () => {
+    const { input, coverage, reviewed, current } = candidateFixture();
+    write(CANDIDATE_DEST, reviewBody(coverage));
+    const result = validateCandidateCoverage({ ...input, report: CANDIDATE_DEST });
+    expect(result).toMatchObject({ valid: true, observational: true, productionEligible: false });
# 3456 more lines of .bkit/core/engine/commands/workflow/review.integration.test.ts not shown

### .bkit/core/engine/commands/workflow/test-proof.test.ts
diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
new file mode 100644
index 000000000..8b2ae9f5a
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -0,0 +1,3749 @@
+import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { PACKAGE_RUNNER } from "../../shared/package-manager";
+import { EXIT, runCommand, type CommandSpec } from "../lib";
+import { FENCE_CLOSE, FENCE_OPEN } from "./scrub-secrets";
+import { blockHash } from "./test-identity";
+import {
+  classifyReplaySkip,
+  evaluateMechanicalFloor,
+  resolveOriginGroupStart,
+  sealEvidencePacket,
+  testsReplayVerb,
+  type ReplaySkipReason,
+} from "./test-proof";
+
+const tempDirs: string[] = [];
+afterEach(() => {
+  vi.unstubAllEnvs();
+  for (const d of tempDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+});
+
+const readIfExists = (filePath: string): string =>
+  fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf-8") : "";
+
+const sha256 = (text: string) => createHash("sha256").update(text, "utf-8").digest("hex");
+
+const replayGroup: CommandSpec = {
+  noun: "tests",
+  summary: "test-proof unit harness",
+  verbs: { replay: testsReplayVerb },
+};
+
+async function runReplay(argv: string[], cwd: string) {
+  const out: string[] = [];
+  const err: string[] = [];
+  const code = await runCommand(["tests", "replay", ...argv, "--json"], [replayGroup], {
+    classicVerbs: new Set(),
+    cwd,
+    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+  });
+  const text = out.join("");
+  return {
+    code,
+    json: text.trim().length > 0 ? (JSON.parse(text) as Record<string, unknown>) : undefined,
+    err: err.join(""),
+  };
+}
+
+function makeGitRepo(pkgObj: Record<string, unknown>, runnerScript?: string) {
+  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-proof-")));
+  tempDirs.push(root);
+  const git = (...args: string[]) =>
+    spawnSync("git", args, { cwd: root, encoding: "utf-8" }).stdout.trim();
+  git("init", "-q");
+  git("config", "user.name", "Test");
+  git("config", "user.email", "test@example.com");
+  git("config", "commit.gpgsign", "false");
+  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify(pkgObj));
+  let bin = "";
+  if (runnerScript !== undefined) {
+    bin = path.join(root, ".fake-bin");
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(path.join(bin, PACKAGE_RUNNER), runnerScript, { mode: 0o755 });
+  }
+  return { root, bin, git };
+}
+
+function readJsonl(file: string): Array<Record<string, unknown>> {
+  return fs
+    .readFileSync(file, "utf-8")
+    .trim()
+    .split("\n")
+    .filter((l) => l.trim().length > 0)
+    .map((l) => JSON.parse(l) as Record<string, unknown>);
+}
+
+const isReceiptRow = (r: Record<string, unknown>) => r.type === "test-replay-receipt";
+const isProofRow = (r: Record<string, unknown>) => r.type === "test-proof";
+const isToolFailureRow = (r: Record<string, unknown>) =>
+  r.kind === "friction" && r.category === "tool-failure";
+const isReplayCallFor = (root: string, file: string) => (line: string) =>
+  line.includes(`|${file}`) && !line.startsWith(`${root}|`);
+
+function renderVerdictArtifact(
+  verdict: "PASS" | "CONCERNS" | "FAIL" | "PENDING",
+  items: Array<{
+    task: number;
+    test: string;
+    testName: string;
+    proof: "REPLAY_PROVEN" | "HISTORY_EQUIVALENT" | "OWNER_REQUIRED";
+    evidenceHash: string;
+    failingAssertion: string;
+    rationale: string;
+  }>,
+): string {
+  const sections = items.map((item) =>
+    [
+      `### Task ${item.task} — \`${item.test}\` :: \`${item.testName}\``,
+      "",
+      `- **Proof:** ${item.proof}`,
+      `- **evidenceHash:** \`${item.evidenceHash}\``,
+      `- **failingAssertion:** \`${item.failingAssertion}\``,
+      `- **rationale:** ${item.rationale}`,
+    ].join("\n"),
+  );
+  return [
+    `Verdict: ${verdict}`,
+    "",
+    "<!-- verdict:end -->",
+    "",
+    "# Build Test Proof",
+    "",
+    "## Verdicts",
+    "",
+    ...sections,
+    "",
+  ].join("\n");
+}
+
+describe("test-proof (WS-2)", () => {
+  it("resolves takeover chain back to originating task pre-renumbering groupStartSha", () => {
+    const sourcePath = path.resolve(import.meta.dirname, "test-proof.ts");
+    const source = fs.readFileSync(sourcePath, "utf-8");
+    expect(source).not.toMatch(/from\s+["']\.\/(?:tests|context)(?:\.js|\.ts)?["']/);
+
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(root, "a.txt"), "v1");
+    git("add", "package.json", "a.txt");
+    git("commit", "-qm", "g1 start");
+    const group1Start = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "a.txt"), "v2");
+    git("add", "a.txt");
+    git("commit", "-qm", "g2 start");
+    const group2Start = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "a.txt"), "v3");
+    git("add", "a.txt");
+    git("commit", "-qm", "g3 start");
+    const group3Start = git("rev-parse", "HEAD");
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const rows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 1,
+        parentSha: group1Start,
+        at: "2026-12-01T00:01:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 1,
+        at: "2026-12-01T00:02:00Z",
+        tests: [
+          {
+            task: 1,
+            test: "tests/a.test.ts",
+            testName: "checks a",
+            state: "red",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 2,
+        parentSha: group2Start,
+        at: "2026-12-01T00:03:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 2,
+        at: "2026-12-01T00:04:00Z",
+        tests: [
+          {
+            task: 4,
+            from: 1,
+            test: "tests/a.test.ts",
+            testName: "checks a",
+            state: "taken-over",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 3,
+        parentSha: group3Start,
+        at: "2026-12-01T00:05:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 3,
+        at: "2026-12-01T00:06:00Z",
+        tests: [
+          {
+            task: 7,
+            from: 4,
+            test: "tests/a.test.ts",
+            testName: "checks a",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+    ];
+    fs.writeFileSync(statusPath, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`);
+
+    // Task 7 -> from 4 -> from 1 resolves back to Group 1's pre-renumbering start SHA.
+    const resolved = resolveOriginGroupStart(root, statusPath, rows, "build", {
+      task: 7,
+      test: "tests/a.test.ts",
+      testName: "checks a",
+    });
+    expect(resolved).toEqual({
+      originTask: 1,
+      preFixSha: group1Start,
+      skipReason: undefined,
+    });
+
+    // Non-ancestor SHA safe-skips to no-safe-base.
+    const orphanRows = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 1,
+        parentSha: "f".repeat(40),
+        at: "2026-12-01T00:01:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 1,
+        at: "2026-12-01T00:02:00Z",
+        tests: [
+          {
+            task: 1,
+            test: "tests/a.test.ts",
+            testName: "checks a",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+    ];
+    const missingBase = resolveOriginGroupStart(root, statusPath, orphanRows, "build", {
+      task: 1,
+      test: "tests/a.test.ts",
+      testName: "checks a",
+    });
+    expect(missingBase).toEqual({
+      originTask: 1,
+      preFixSha: null,
+      skipReason: "no-safe-base",
+    });
+  });
+
+  it("classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics", () => {
+    const logs: string[] = [];
+    const log = (line: string) => logs.push(line);
+
+    // Non-unit tier with shared local stack skips; unit tier runs; stack-free integration runs.
+    const sharedIntegration = classifyReplaySkip({
+      fileExists: true,
+      scriptDeclared: true,
+      worktreeInstall: true,
+      adoptMode: false,
+      preFixSha: "a".repeat(40),
+      tier: "Integration",
+      hasSharedLocalStack: true,
+      distinctCheckoutIndex: 0,
+      maxDistinctCheckouts: 4,
+      log,
+    });
+    expect(sharedIntegration?.skipReason).toBe("shared-stack");
+
+    const sharedUnit = classifyReplaySkip({
+      fileExists: true,
+      scriptDeclared: true,
+      worktreeInstall: true,
+      adoptMode: false,
+      preFixSha: "a".repeat(40),
+      tier: "Unit",
+      hasSharedLocalStack: true,
+      distinctCheckoutIndex: 0,
+      maxDistinctCheckouts: 4,
+      log,
+    });
+    expect(sharedUnit).toBeNull();
+
+    const stackFreeIntegration = classifyReplaySkip({
+      fileExists: true,
+      scriptDeclared: true,
+      worktreeInstall: true,
+      adoptMode: false,
+      preFixSha: "a".repeat(40),
+      tier: "Integration",
+      hasSharedLocalStack: false,
+      distinctCheckoutIndex: 0,
+      maxDistinctCheckouts: 4,
+      log,
+    });
+    expect(stackFreeIntegration).toBeNull();
+
+    // Closed skip-reason checks.
+    const cases: Array<[Partial<Parameters<typeof classifyReplaySkip>[0]>, ReplaySkipReason]> = [
+      [{ fileExists: false }, "file-missing"],
+      [{ scriptDeclared: false }, "script-undeclared"],
+      [{ worktreeInstall: false }, "worktree-install-off"],
+      [{ adoptMode: true }, "adopt-mode"],
+      [{ preFixSha: null }, "no-safe-base"],
+      [{ distinctCheckoutIndex: 4, maxDistinctCheckouts: 4 }, "replay-budget-exceeded"],
+    ];
+    for (const [override, expected] of cases) {
+      const res = classifyReplaySkip({
+        fileExists: true,
+        scriptDeclared: true,
+        worktreeInstall: true,
+        adoptMode: false,
+        preFixSha: "a".repeat(40),
+        tier: "Unit",
+        hasSharedLocalStack: false,
+        distinctCheckoutIndex: 0,
+        maxDistinctCheckouts: 4,
+        log,
+        ...override,
+      });
+      expect(res?.skipReason).toBe(expected);
+    }
+    expect(logs.some((l) => l.includes("[bkit-tests] replay skipped"))).toBe(true);
+  });
+
+  it("enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous", () => {
+    expect(evaluateMechanicalFloor("red")).toEqual({ status: "red" });
+    for (const rejected of ["red-not-loaded", "missing", "no-report", "lint", "vacuous"] as const) {
+      expect(evaluateMechanicalFloor(rejected)).toEqual({
+        status: "rejected-floor",
+        redState: rejected,
+      });
+    }
+  });
+
+  it("seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof", async () => {
+    const { root, git } = makeGitRepo({
+      scripts: { "bkit:test:file": "sh" },
+      bkit: { testing: { maxLoadPerCore: 0 } },
+    });
+    const packet = sealEvidencePacket({
+      cwd: root,
+      run: 1,
+      items: [
+        {
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "rejects bad token",
+          evidenceHash: "e".repeat(64),
+          planFailsOn: "fails on bad token",
+          replayStatus: "red",
+          candidatePassed: true,
+          originalRedState: "vacuous",
+          originalFailureMessage: `sk-secret1234567890 ${"x".repeat(700)}`,
+          originalFailureDetail: `Authorization: Bearer tok123456789 ${"y".repeat(2500)}`,
+          testDiff: `+expect("sk-secret1234567890") ${"z".repeat(4500)}`,
+          replayFailureMessage: "expected 401 got 200",
+          replayFailureDetail: "AssertionError at line 12",
+        },
+      ],
+    });
+    expect(packet.split(FENCE_OPEN)).toHaveLength(2);
+    expect(packet.split(FENCE_CLOSE)).toHaveLength(2);
+    expect(packet).not.toContain("sk-secret1234567890");
+    expect(packet).not.toContain("tok123456789");
+    expect(packet).toContain("<redacted>");
+
+    // Short-circuit when live-matching test-proof rows already cover all unproven tests.
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const body = 'it("rejects bad token", () => {\n  expect(true).toBe(true);\n});\n';
+    fs.writeFileSync(path.join(root, "tests/a.test.ts"), body);
+    const blob = git("hash-object", "-w", "tests/a.test.ts");
+    const block = blockHash(body, "rejects bad token");
+    const fileSha = sha256(body);
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const planPath = path.join(root, "plan.md");
+    fs.writeFileSync(
+      planPath,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** T.",
+        "  - **DONE WHEN:** done",
+        "  - **TEST FIRST:**",
+        "    - `tests/a.test.ts` `rejects bad token` fails on bad token",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 1,
+          at: "2026-12-01T00:01:00Z",
+          tests: [
+            {
+              task: 1,
+              test: "tests/a.test.ts",
+              testName: "rejects bad token",
+              state: "vacuous",
+              blob,
+              block,
+            },
+          ],
+        },
+        {
+          type: "test-proof",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:05:00Z",
+          proofId: "proof-1",
+          evidenceHash: "e".repeat(64),
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "rejects bad token",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: block,
+          outcome: "red-replayed",
+          originalRed: { state: "vacuous", blob, block },
+          testDiff: "",
+          preFixSha: "a".repeat(40),
+          replayFailure: { message: "failed on pre-fix" },
+          candidatePassed: true,
+          reviewer: {
+            artifact: "logs/build-test-proof-1.md",
+            verdict: "REPLAY_PROVEN",
+            assertion: "expect(true).toBe(true)",
+            rationale: "proven",
+          },
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const res = await runReplay(
+      [`--file=${statusPath}`, "--workflow=build", `--plan=${planPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json?.needsReview).toBe(false);
+  });
+
+  it("resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts", async () => {
+    const callLog = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wait-calls-"))),
+      "calls.txt",
+    );
+    tempDirs.push(path.dirname(callLog));
+    const runner = [
# 3255 more lines of .bkit/core/engine/commands/workflow/test-proof.test.ts not shown

### .bkit/core/engine/commands/workflow/open-decision.test.ts
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 5170ec012..c7d6e6d5a 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1,20 +1,33 @@
 import { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
+  approvedPlanReviewSensitiveChanges,
+  OWNER_ONLY_PROTECTED_PATH,
+  PROVENANCE_VERSION,
+  checkProblem,
   decisionHeader,
   decisionItems,
   gateRerun,
   hasOwnerPlanReview,
   isPauseSettled,
+  itemProblem,
+  loopAutoStopped,
+  newPauseProblem,
   openDecision,
+  openTakeoverGroups,
   optionAnswer,
   parseDecisionItems,
+  parseUnprovenTitle,
   pauseStatus,
+  pendingTakeoverGroups,
+  planReviewSensitiveChanges,
+  planUntickedSensitiveChanges,
   resolveGroupStartSha,
   settledPause,
   skipProblem,
@@ -22,9 +35,72 @@ import {
   statusOf,
   suppressedPlanReviewFiles,
   undecidedBesidesLoop,
+  unprovenProofCheck,
+  whoMayAnswer,
 } from "./open-decision.js";
+import { actionHash } from "../../ledgers/status.js";
+import { extractSensitiveChanges } from "./plan-blocks.js";
+import { blockHash } from "./test-identity.js";
 
 const tmpDirs: string[] = [];
+
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line at column 0. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
+function countedTestPause(text: string) {
+  const f = pauseDir(text.replace("Status: OPEN", "Question: CHALLENGE"));
+  fs.writeFileSync(
+    path.join(f.logDir, "status.jsonl"),
+    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: "2026-11-01T00:00:00Z" })}\n`,
+  );
+  return f;
+}
+it("openDecision parses Holistic attempt from a holistic pause header for gateRerun resume", () => {
+  const f = countedTestPause(
+    `Status: OPEN\nFrom: holistic\nHolistic attempt: 3\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+  );
+  expect(openDecision(f.logDir, f.tree, "build", 1)).toMatchObject({
+    from: "holistic",
+    holisticAttempt: 3,
+  });
+});
+
+it("openDecision preserves same-attempt holistic pauses and same-second headerless pauses", () => {
+  for (const attempt of [1, 2]) {
+    const f = countedTestPause(
+      `Status: OPEN\nFrom: holistic\nHolistic attempt: 2\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+    );
+    fs.appendFileSync(
+      path.join(f.logDir, "status.jsonl"),
+      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:01:00Z", parentSha: "a".repeat(40), artifacts: [], attempt })}\n`,
+    );
+    expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
+    fs.appendFileSync(
+      path.join(f.logDir, "status.jsonl"),
+      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:02:00Z", parentSha: "a".repeat(40), artifacts: [], attempt: 3 })}\n`,
+    );
+    expect(openDecision(f.logDir, f.tree, "build", 1)).toBeNull();
+  }
+  const f = countedTestPause(
+    `Status: OPEN\nFrom: verify\nGroup: 1\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+  );
+  const second = Math.floor(
+    fs.statSync(path.join(f.logDir, "build-decision-1-1.md")).mtimeMs / 1000,
+  );
+  fs.writeFileSync(
+    path.join(f.logDir, "status.jsonl"),
+    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: new Date(second * 1000).toISOString() })}\n${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify", status: "DONE", at: new Date(second * 1000).toISOString(), parentSha: "a".repeat(40), artifacts: [], group: 1 })}\n`,
+  );
+  expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
+});
 afterEach(() => {
   for (const d of tmpDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -35,6 +111,7 @@ const orchestratorFile = (o: { answer?: string | null; from?: string } = {}) =>
     "Question: CHALLENGE",
     `From: ${o.from ?? "verify"}`,
     "Group: 1",
+    `${o.from === "holistic" ? "Holistic" : "Verify"} attempt: 1`,
     "",
     "**Q2 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
     "A) Accept — the item is recorded as accepted",
@@ -213,7 +290,7 @@ describe("decision file readers", () => {
       countsRow(),
       answerRow(2, "Accept (assumed) — cosmetic (no owner, LOCAL, 2026-11-17)", {
         assumed: true,
-        by: "headless",
+        by: "worker",
       }),
       answerRow(2, "Fix now — the owner chose a fix"),
     ]);
@@ -226,7 +303,7 @@ describe("decision file readers", () => {
     const { read, rel } = rowDir(orchestratorFile(), [
       countsRow(),
       answerRow(2, "Accept — recommended; applied without asking (GITHUB_ACTION)", {
-        by: "headless",
+        by: "worker",
       }),
       answerRow(2, "Fix now — the owner chose a fix"),
     ]);
@@ -273,7 +350,13 @@ describe("decision file readers", () => {
 
 describe("gateRerun", () => {
   it("re-runs a red-gate pause laid out in two files", () => {
-    const orchestrator = ["Question: VERIFY_GAPS", "From: verify", "Group: 1", ""].join("\n");
+    const orchestrator = [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "",
+    ].join("\n");
     // `decisions counts` offers `Stop` in place of `Decide` when the file holds no item.
     const loop = { ...LOOP_QUESTION, options: ["Try again", "Stop"], recommended: "Stop" };
     const { tree, logDir, read, rel } = rowDir(orchestrator, [countsRow({ loop })]);
@@ -283,7 +366,10 @@ describe("gateRerun", () => {
   });
 
   const red = { gate: "FAIL", status: "OPEN", from: "holistic" };
-  const loopOnly = pause({ headers: ["Status: OPEN", "From: holistic"], loop: null });
+  const loopOnly = pause({
+    headers: ["Status: OPEN", "From: holistic", "Holistic attempt: 1"],
+    loop: null,
+  });
 
   it("is true for an open red-gate pause whose only undecided question is the loop question", () => {
     expect(gateRerun(red, loopOnly)).toEqual({ gateRerun: true, rerunFrom: "holistic" });
@@ -347,10 +433,13 @@ describe("skipProblem", () => {
     ["Q2 is undecided, not Accept", { headers: SETTLED, answer: null }],
     ['the loop question Q1 is "Try again", not Decide', { headers: SETTLED, loop: "A" }],
     ["Gate: FAIL header: the gate is red", { headers: [...SETTLED, "Gate: FAIL"] }],
-    ["no Source changed header", { headers: ["Status: DECIDED", "From: holistic"] }],
+    [
+      "no Source changed header",
+      { headers: ["Status: DECIDED", "From: holistic", "Holistic attempt: 1"] },
+    ],
     [
       'Source changed is "true", not false',
-      { headers: ["From: holistic", "Source changed: true"] },
+      { headers: ["From: holistic", "Holistic attempt: 1", "Source changed: true"] },
     ],
   ])("names the first failing fact: %s", (problem, o) => {
     expect(skipProblem(pause(o))).toBe(problem);
@@ -364,6 +453,7 @@ const oldFile = (o: { q1?: string | null; q2?: string | null } = {}) =>
     "Status: DECIDED",
     "From: verify",
     "Group: 1",
+    "Verify attempt: 1",
     "Source changed: false",
     "",
     "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
@@ -525,11 +615,54 @@ describe("decision rows", () => {
 
   /** A 6.2.0 red-gate pause in flight: the loop question in the file, Q2 answered in the file. */
   const inFlight = pause({
-    headers: ["Question: VERIFY_GAPS", "Status: OPEN", "From: verify", "Group: 1", "Gate: FAIL"],
+    headers: [
+      "Question: VERIFY_GAPS",
+      "Status: OPEN",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "Gate: FAIL",
+    ],
     loop: null,
     answer: "Fix now — the owner's choice",
   });
 
+  it("an automatic Stop by worker stays automatic in a live session", () => {
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    try {
+      const stopLoop = {
+        ...LOOP_QUESTION,
+        options: ["Try again", "Stop"],
+        recommended: "Stop",
+      };
+      const { read, rel } = rowDir(
+        pause({
+          headers: [
+            "Question: VERIFY_GAPS",
+            "Status: OPEN",
+            "From: verify",
+            "Group: 1",
+            "Gate: FAIL",
+          ],
+          loop: null,
+          answer: null,
+        }),
+        [
+          startRow(true),
+          countsRow({ loop: stopLoop }),
+          answerRow(1, "Stop — recommended; applied without asking (LOCAL)", {
+            by: "worker",
+            assumed: false,
+          }),
+        ],
+      );
+      expect(loopAutoStopped(read, rel)).toBe(true);
+      expect(decisionItems(read, rel).find((i) => i.n === 1)!.decision).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
   it("a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row", () => {
     const before = rowDir(inFlight, [startRow(false)]);
     const open = openDecision(before.logDir, before.tree, "build", 1);
@@ -540,7 +673,7 @@ describe("decision rows", () => {
     });
     const after = rowDir(inFlight, [
       startRow(false),
-      answerRow(1, "Try again — the gate re-runs", { by: "rerun" }),
+      answerRow(1, "Try again — the gate re-runs", { by: "owner", why: "rerun" }),
     ]);
     expect(decisionItems(after.read, after.rel).find((i) => i.n === 2)!.decision).toBe(
       "Fix now — the owner's choice",
@@ -566,6 +699,7 @@ describe("decision rows", () => {
     "Question: VERIFY_GAPS",
     "From: verify",
     "Group: 1",
+    "Verify attempt: 1",
     "Source changed: false",
     "",
     "**Q1 — Task 3 [src/a.ts:10]:** no test-first evidence. Accept it?",
@@ -663,9 +797,14 @@ describe("decision rows", () => {
   });
 
   it("an old VERIFY_GAPS file with no readable question is not the open decision", () => {
-    const text = ["Question: VERIFY_GAPS", "Status: OPEN", "From: verify", "Group: 1", ""].join(
-      "\n",
-    );
+    const text = [
+      "Question: VERIFY_GAPS",
+      "Status: OPEN",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "",
+    ].join("\n");
     const { tree, logDir } = rowDir(text, [startRow(false)]);
     expect(openDecision(logDir, tree, "build", 1)).toBeNull();
   });
@@ -683,7 +822,9 @@ describe("decision rows", () => {
 
   it("a decision file with no readable question reads OPEN with questions 0", () => {
     expect(statusOf([])).toBe("OPEN");
-    const empty = ["Question: CHALLENGE", "From: verify", "Group: 1", ""].join("\n");
+    const empty = ["Question: CHALLENGE", "From: verify", "Group: 1", "Verify attempt: 1", ""].join(
+      "\n",
+    );
     const { tree, logDir } = rowDir(empty, []);
     expect(openDecision(logDir, tree, "build", 1)).toMatchObject({
       status: "OPEN",
@@ -745,6 +886,7 @@ describe("pause settlement and live source change", () => {
       "Question: CHALLENGE",
       "From: verify",
       "Group: 1",
+      "Verify attempt: 1",
       "",
       'Reply with a letter per question, or "yes" to take every recommendation.',
       "",
@@ -1075,7 +1217,7 @@ describe("hasOwnerPlanReview", () => {
 
     fs.writeFileSync(
       path.join(logDir, "status.jsonl"),
-      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "headless", assumed: true })]
+      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "worker", assumed: true })]
         .map((r) => JSON.stringify(r))
         .join("\n") + "\n",
     );
@@ -1090,7 +1232,7 @@ describe("hasOwnerPlanReview", () => {
     const buildDir = rowDir(PLAN_REVIEW_FILE, [
       startRow(true),
       planCountsRow(),
-      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { by: "worker", assumed: true }),
       answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
     ]);
     expect(hasOwnerPlanReview(buildDir.read, "logs/status.jsonl", [buildDir.rel])).toBe(true);
@@ -1098,7 +1240,7 @@ describe("hasOwnerPlanReview", () => {
     const shipDir = rowDir(PLAN_REVIEW_FILE, [
       startRow(true),
       planCountsRow(),
-      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { by: "worker", assumed: true }),
       answerRow(1, "A", { workflow: "ship", by: "owner", assumed: false }),
     ]);
     expect(hasOwnerPlanReview(shipDir.read, "logs/status.jsonl", [shipDir.rel])).toBe(true);
@@ -1186,3 +1328,2837 @@ describe("hasOwnerPlanReview", () => {
     expect(calls).not.toContain("");
   });
 });
+
+const WHO_PLAN = "docs/plans/202612/x-plan.md";
+
+/** A plan with one challenge task block per `[task, severity, fixable]`. */
+const whoPlan = (tasks: Array<[number, string, boolean]>) =>
+  [
+    "<!-- bkit:group 1 start -->",
+    "### TASK GROUP 1: findings",
+    ...tasks.map(([n, sev, fix]) =>
+      [
+        `<!-- bkit:task ${n} start -->`,
+        `- [ ] **TASK ${n}:** a finding`,
+        `  **Severity:** ${sev} · **Fixable:** ${fix} · **Location:** \`src/a.ts:10\` · **Round:** 1`,
+        "  - **DONE WHEN:** it is fixed",
+        `<!-- bkit:task ${n} end -->`,
+      ].join("\n"),
+    ),
+    "<!-- bkit:group 1 end -->",
+  ].join("\n");
+
+const whoItem = (n: number, title: string, rec: string, opts = ["Accept", "Fix now"]) =>
+  [
+    `**Q${n} — ${title}:** something to decide. Accept it?`,
+    ...opts.map((o, k) => `${String.fromCharCode(65 + k)}) ${o} — what it does`),
+    `Recommended: ${rec}`,
+    "Default if unanswered: the run waits for you",
+    "",
+  ].join("\n");
+
+/** A pause file under a tree: header, items, an optional loop `decision-counts` row, an optional plan. */
+function whoPause(o: {
+  question: string;
+  from: string;
+  items: string[];
+  loop?: boolean;
+  plan?: string;
+}) {
+  const dir = pauseDir(
+    [
+      `Question: ${o.question}`,
+      `From: ${o.from}`,
+      `Plan: ${WHO_PLAN}`,
+      "Group: 1",
+      "",
+      ...o.items,
+    ].join("\n"),
+  );
+  fs.writeFileSync(
+    path.join(dir.logDir, "status.jsonl"),
+    [startRow(true), ...(o.loop === true ? [countsRow()] : [])]
+      .map((r) => JSON.stringify(r))
+      .join("\n") + "\n",
+  );
+  if (o.plan !== undefined) {
+    fs.mkdirSync(path.join(dir.tree, path.dirname(WHO_PLAN)), { recursive: true });
+    fs.writeFileSync(path.join(dir.tree, WHO_PLAN), o.plan);
+  }
+  const items = decisionItems(dir.read, dir.rel);
+  const item = (n: number) => items.find((i) => i.n === n)!;
+  return { ...dir, item };
+}
+
+describe("whoMayAnswer", () => {
+  it("a verify loop question is the manager's for every option", () => {
+    for (const [question, from, point] of [
+      ["VERIFY_GAPS", "verify", "build.verify"],
+      ["VERIFY_GAPS", "holistic", "build.holistic"],
+      ["TESTS_LOOP", "tests", "build.tests"],
+    ] as const) {
+      const d = whoPause({
+        question,
+        from,
+        loop: true,
+        items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
+      });
+      const q1 = d.item(1);
+      expect(q1.options.length).toBeGreaterThan(0);
+      for (const option of q1.options) {
+        const who = whoMayAnswer(d.read, d.rel, q1, option);
+        expect(who.by, `${from} ${option}`).toBe("manager");
+        expect(who.point).toContain(point);
+      }
+    }
+  });
+
+  it("a verify gap is the manager's to fix and the owner's to accept", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      loop: true,
+      items: [whoItem(2, "Task 3", "B) Fix now — step 1: it is broken")],
+    });
+    const q2 = d.item(2);
+    const fix = whoMayAnswer(d.read, d.rel, q2, "Fix now");
+    expect(fix.by).toBe("manager");
+    expect(fix.point).toContain("build.verify");
+    expect(whoMayAnswer(d.read, d.rel, q2, "Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+  });
+
+  it("a challenge Accept is the manager's for MEDIUM and the owner's for HIGH", () => {
+    const d = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: whoPlan([
+        [3, "MEDIUM", true],
+        [4, "HIGH", true],
+        [5, "LOW", true],
+        [6, "MEDIUM", false],
+      ]),
+      items: [
+        whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped"),
+        whoItem(3, "Task 4 [src/a.ts:10]", "B) Fix now — step 1: unsafe"),
+        whoItem(4, "Task 5 [src/a.ts:10]", "A) Accept — step 5: minor"),
+        whoItem(5, "Task 6 [src/a.ts:10]", "A) Accept — step 5: minor"),
+      ],
+    });
+    const accept = (n: number) => whoMayAnswer(d.read, d.rel, d.item(n), "Accept");
+    expect(accept(2).by).toBe("manager");
+    expect(accept(2).point).toContain("build.challenge");
+    expect(accept(3)).toEqual({ by: "owner", point: "workflow:build.hard-blocker-accept" });
+    expect(accept(4).by).toBe("manager");
+    expect(accept(5).by).toBe("owner");
+    const fix = whoMayAnswer(d.read, d.rel, d.item(3), "Fix now");
+    expect(fix.by).toBe("manager");
+    expect(fix.point).toContain("build.challenge");
+  });
+
+  it("whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example", () => {
+    const fenced = [
+      "# Plan",
+      "",
+      "An example block:",
+      "",
+      "```markdown",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** a finding",
+      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Round:** 1",
+      "<!-- bkit:task 3 end -->",
+      "```",
+      "",
+      whoPlan([[3, "MEDIUM", true]]),
+      "",
+    ].join("\n");
+    const d = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: fenced,
+      items: [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")],
+    });
+    const accept = whoMayAnswer(d.read, d.rel, d.item(2), "Accept");
+    expect(accept.by).toBe("manager");
+    expect(accept.point).toContain("build.challenge");
+  });
+
+  it("a challenge finding with no readable severity is the owner's to accept", () => {
+    const items = [whoItem(2, "Task 3 [src/a.ts:10]", "A) Accept — step 5: capped")];
+    const missingPlan = whoPause({ question: "CHALLENGE", from: "verify", items });
+    expect(whoMayAnswer(missingPlan.read, missingPlan.rel, missingPlan.item(2), "Accept").by).toBe(
+      "owner",
+    );
+    const noTask = whoPause({
+      question: "CHALLENGE",
+      from: "verify",
+      plan: whoPlan([[9, "MEDIUM", true]]),
+      items,
+    });
+    expect(whoMayAnswer(noTask.read, noTask.rel, noTask.item(2), "Accept").by).toBe("owner");
# 2664 more lines of .bkit/core/engine/commands/workflow/open-decision.test.ts not shown

### .bkit/core/engine/commands/workflow/branches.test.ts
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 3d0902b46..950ea8678 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -1,22 +1,16 @@
-import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
 import * as prettier from "prettier";
-import { afterEach, describe, expect, it, vi } from "vitest";
-import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
-import { localLimit } from "../../../../../vitest.timeout-budget";
+import { describe, expect, it, onTestFinished, vi } from "vitest";
+import { useGateRunner } from "../../../../../vitest.gate-fixture";
 
-import { runCommand } from "../lib";
-import { LOCKFILE_REGENERATE, PACKAGE_RUNNER } from "../../shared/package-manager";
-import { serializeBkitVersion } from "../../install/version-file";
+import { LOCKFILE_REGENERATE } from "../../shared/package-manager";
 import {
-  EXIT_REFUSED,
   INSTALL_RECORD,
   LEDGERS,
   REGISTERS,
-  branchesCommand,
   classifyConflict,
   disabledTestsIn,
   embedDocs,
@@ -27,6 +21,37 @@ import {
 } from "./branches";
 import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
 import { rebaseNoteFile } from "./worktrees";
+import {
+  REPO_ROOT,
+  GITATTRIBUTES,
+  tmp,
+  git,
+  sha,
+  read,
+  write,
+  run,
+  stubBin,
+  withBin,
+  GIT_TIMEOUT,
+  REAL_GIT,
+  makeRepo,
+  diverge,
+  inRebase,
+  withOrigin,
+  landOnDev,
+  commit,
+  REGISTER,
+  REGISTER_SCRIPT,
+  registerBody,
+  REBUILD_FAILS,
+  divergeRegister,
+  EMBED_DOC,
+  embedBody,
+  divergeEmbed,
+  record,
+  BASE_HASHES,
+  divergeRecord,
+} from "../../../../../vitest.branches-fixture";
 
 useGateRunner();
 
@@ -42,118 +67,6 @@ vi.mock("../../shared/timeouts", async (importOriginal) => {
   };
 });
 
-const REPO_ROOT = path.resolve(__dirname, "../../../../..");
-const GITATTRIBUTES = path.join(REPO_ROOT, ".bkit/shared/.gitattributes");
-
-const dirs: string[] = [];
-afterEach(() => {
-  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
-});
-
-const tmp = (name: string) => {
-  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-branches-${name}-`)));
-  dirs.push(d);
-  return d;
-};
-
-const git = (cwd: string, ...args: string[]) => {
-  const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
-    cwd,
-    encoding: "utf-8",
-  });
-  return { ok: r.status === 0, out: (r.stdout ?? "").trim(), err: r.stderr ?? "" };
-};
-const sha = (cwd: string, rev = "HEAD") => git(cwd, "rev-parse", rev).out;
-const read = (cwd: string, rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
-const write = (cwd: string, rel: string, body: string) => {
-  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
-  fs.writeFileSync(path.join(cwd, rel), body);
-};
-
-/** Run with extra env (PATH prepends, other keys set) for the spawned tools. */
-async function run(cwd: string, argv: string[], env: Record<string, string> = {}) {
-  const saved = { ...process.env };
-  for (const [k, v] of Object.entries(env)) process.env[k] = v;
-  const out: string[] = [];
-  const err: string[] = [];
-  try {
-    const code = await runCommand(["branches", ...argv, "--json"], [branchesCommand], {
-      classicVerbs: new Set(),
-      cwd,
-      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
-    });
-    return {
-      code,
-      json: out.length ? (JSON.parse(out.join("")) as Record<string, unknown>) : undefined,
-      err: err.join(""),
-    };
-  } finally {
-    // Restore in place, never `process.env = saved`: from Node 24.23 a spawn with no `env`
-    // reads the real environment, which a replaced `process.env` object no longer reaches.
-    for (const k of Object.keys(process.env)) if (!Object.hasOwn(saved, k)) delete process.env[k];
-    Object.assign(process.env, saved);
-  }
-}
-
-/** A directory of fake executables, `name` → shell body. */
-function stubBin(scripts: Record<string, string>): string {
-  const bin = tmp("bin");
-  for (const [name, body] of Object.entries(scripts)) {
-    fs.writeFileSync(path.join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
-  }
-  return bin;
-}
-const withBin = (bin: string) => `${bin}${path.delimiter}${process.env.PATH ?? ""}`;
-// Each case drives several real git processes; a busy machine needs more than the 5s default.
-const GIT_TIMEOUT = localLimit(60_000);
-const REAL_GIT = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
-
-// ---------------------------------------------------------------------------
-// Fixtures
-// ---------------------------------------------------------------------------
-
-/** A repo on `main` with a base commit (the rebase-resolve fixture). */
-function makeRepo(name: string): string {
-  const dir = tmp(name);
-  git(dir, "init", "-q", "-b", "main");
-  git(dir, "config", "user.email", "t@t");
-  git(dir, "config", "user.name", "t");
-  write(dir, "docs/knowledge.jsonl", '{"key":"A","ts":1}\n');
-  write(dir, "src.txt", "code v0\n");
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "base");
-  return dir;
-}
-
-/** Diverge main and feat; leave feat checked out (rebase NOT started). */
-function divergeOnly(dir: string, feat: Record<string, string>, main: Record<string, string>) {
-  git(dir, "checkout", "-q", "-b", "feat");
-  for (const [f, body] of Object.entries(feat)) {
-    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
-    fs.appendFileSync(path.join(dir, f), body);
-  }
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "feat");
-  git(dir, "checkout", "-q", "main");
-  for (const [f, body] of Object.entries(main)) {
-    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
-    fs.appendFileSync(path.join(dir, f), body);
-  }
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "main");
-  git(dir, "checkout", "-q", "feat");
-}
-
-/** Diverge, then rebase feat onto main so it stops on the conflict. */
-function diverge(dir: string, feat: Record<string, string>, main: Record<string, string>) {
-  divergeOnly(dir, feat, main);
-  git(dir, "rebase", "main");
-}
-
-const inRebase = (dir: string) =>
-  fs.existsSync(path.join(dir, ".git/rebase-merge")) ||
-  fs.existsSync(path.join(dir, ".git/rebase-apply"));
-
 describe("bkit branches parse", () => {
   it("parses explicit and existing branch tokens without consuming URLs", async () => {
     const cwd = makeRepo("parse");
@@ -206,48 +119,6 @@ describe("bkit branches parse", () => {
   });
 });
 
-/** A bare `origin` with `dev`, and a clone of it on `dev`. */
-function withOrigin(name: string, gates = false): { origin: string; clone: string } {
-  const origin = tmp(`${name}-origin`);
-  git(origin, "init", "-q", "--bare", "-b", "dev");
-  const seed = tmp(`${name}-seed`);
-  git(seed, "init", "-q", "-b", "dev");
-  write(seed, "docs/testing.md", "testing v0\n");
-  write(seed, "docs/knowledge.jsonl", '{"key":"A","ts":1}\n');
-  write(seed, "src.txt", "code v0\n");
-  if (gates) write(seed, "package.json", JSON.stringify(gatePackage));
-  git(seed, "add", "-A");
-  git(seed, "commit", "-q", "-m", "base");
-  git(seed, "push", "-q", origin, "dev");
-  const clone = tmp(`${name}-clone`);
-  git(clone, "clone", "-q", "-b", "dev", origin, ".");
-  git(clone, "config", "user.email", "t@t");
-  git(clone, "config", "user.name", "t");
-  return { origin, clone };
-}
-
-/** Land a commit on origin's dev from a separate clone. */
-function landOnDev(origin: string, files: Record<string, string>, message = "dev change") {
-  const other = tmp("other");
-  git(other, "clone", "-q", "-b", "dev", origin, ".");
-  for (const [f, body] of Object.entries(files)) {
-    fs.mkdirSync(path.dirname(path.join(other, f)), { recursive: true });
-    fs.appendFileSync(path.join(other, f), body);
-  }
-  git(other, "add", "-A");
-  git(other, "commit", "-q", "-m", message);
-  git(other, "push", "-q", "origin", "dev");
-}
-
-function commit(dir: string, files: Record<string, string>, message: string) {
-  for (const [f, body] of Object.entries(files)) {
-    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
-    fs.appendFileSync(path.join(dir, f), body);
-  }
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", message);
-}
-
 /** The paths a .gitattributes file marks merge=union (comment lines skipped). */
 function mergeUnionPaths(gitattributes: string): string[] {
   return gitattributes
@@ -381,104 +252,6 @@ describe("branches rebase: classification", () => {
 
 // ---------------------------------------------------------------------------
 // Generated-register fixtures
-// ---------------------------------------------------------------------------
-
-const REGISTER = "docs/capabilities.md";
-const REGISTER_SCRIPT = REGISTERS[REGISTER]!.script;
-const [OV_OPEN, OV_CLOSE] = REGISTERS[REGISTER]!.keep;
-/** A register body: a generated line, the hand-written overrides region, a generated tail. */
-const registerBody = (generated: string, overrides = "{}") =>
-  `# Capabilities\n\n${generated}\n\n${OV_OPEN}\n${overrides}\n${OV_CLOSE}\n\ntail ${generated}\n`;
-/** The stand-in rebuild: stamps the register so a test sees that it ran, or fails. */
-const REBUILD_OK = `echo "rebuilt" >> ${REGISTER}\n`;
-const REBUILD_FAILS = `echo "graphify: command not found" >&2\nexit 1\n`;
-
-/**
- * A repo on `main` with a register (and, unless `script` is null, its rebuild script),
- * then feat and main each rewriting it; feat checked out and rebased onto main, stopped
- * on the register conflict.
- */
-function divergeRegister(
-  name: string,
-  feat: string,
-  main: string,
-  script: string | null = REBUILD_OK,
-): string {
-  const dir = makeRepo(name);
-  write(dir, REGISTER, registerBody("v0"));
-  if (script !== null) write(dir, REGISTER_SCRIPT, script);
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "register");
-  git(dir, "checkout", "-q", "-b", "feat");
-  write(dir, REGISTER, feat);
-  git(dir, "commit", "-q", "-am", "feat register");
-  git(dir, "checkout", "-q", "main");
-  write(dir, REGISTER, main);
-  git(dir, "commit", "-q", "-am", "main register");
-  git(dir, "checkout", "-q", "feat");
-  git(dir, "rebase", "main");
-  return dir;
-}
-
-const EMBED_DOC = "README.md";
-const [BLOCK_OPEN, BLOCK_CLOSE] = REGISTERS[REGISTER]!.embed.block;
-/** A doc embedding the register's generated block between two hand-written paragraphs. */
-const embedBody = (block: string, intro = "intro", outro = "outro") =>
-  `# Title\n\n${intro}\n\n${BLOCK_OPEN}\n${block}\n${BLOCK_CLOSE}\n\n${outro}\n`;
-/** A rebuild script that embeds the register into README.md and stamps that doc. */
-const EMBED_REBUILD = `GRAPH_EMBED_DOCS="${EMBED_DOC}"\necho "rebuilt" >> ${EMBED_DOC}\n`;
-
-/**
- * A repo on `main` with README.md embedding the register's block and `script` as the
- * register's rebuild script, then feat and main each rewriting README.md; feat checked
- * out and rebased onto main, stopped on the README.md conflict.
- */
-function divergeEmbed(name: string, feat: string, main: string, script = EMBED_REBUILD): string {
-  const dir = makeRepo(name);
-  write(dir, EMBED_DOC, embedBody("v0"));
-  write(dir, REGISTER_SCRIPT, script);
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "readme");
-  git(dir, "checkout", "-q", "-b", "feat");
-  write(dir, EMBED_DOC, feat);
-  git(dir, "commit", "-q", "-am", "feat readme");
-  git(dir, "checkout", "-q", "main");
-  write(dir, EMBED_DOC, main);
-  git(dir, "commit", "-q", "-am", "main readme");
-  git(dir, "checkout", "-q", "feat");
-  git(dir, "rebase", "main");
-  return dir;
-}
-
-/** An install record with these fingerprints, as bkit's own writer lays it out. */
-const record = (hashes: Record<string, string>, pinnedVersion = "6.0.0") =>
-  serializeBkitVersion({ pinnedVersion, canonicalHashes: hashes, claudeAllowDerived: [] });
-const BASE_HASHES = { "docs/deployments.md": "d0", "docs/testing.md": "t0", "docs/setup.md": "s0" };
-
-/**
- * A repo on `main` with an install record, then feat and main each rewriting it
- * (null deletes it); feat checked out and rebased onto main, stopped on the conflict.
- */
-function divergeRecord(name: string, feat: string | null, main: string): string {
-  const dir = makeRepo(name);
-  write(dir, INSTALL_RECORD, record(BASE_HASHES));
-  git(dir, "add", "-A");
-  git(dir, "commit", "-q", "-m", "record");
-  git(dir, "checkout", "-q", "-b", "feat");
-  if (feat === null) git(dir, "rm", "-q", INSTALL_RECORD);
-  else write(dir, INSTALL_RECORD, feat);
-  git(dir, "commit", "-q", "-am", "feat record");
-  git(dir, "checkout", "-q", "main");
-  write(dir, INSTALL_RECORD, main);
-  git(dir, "commit", "-q", "-am", "main record");
-  git(dir, "checkout", "-q", "feat");
-  git(dir, "rebase", "main");
-  return dir;
-}
-
-// ---------------------------------------------------------------------------
-// rebase — behaviour against real git
-// ---------------------------------------------------------------------------
 
 describe("branches rebase: behaviour", { timeout: GIT_TIMEOUT }, () => {
   it("resolves a ledger conflict and completes the rebase, with no .gitattributes", async () => {
@@ -1845,6 +1618,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
     // A rebased (rewritten) branch still pushes: that is what the lease is for.
@@ -2120,6 +1894,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: 12,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(fs.readFileSync(log, "utf-8")).toContain(
       "pr list --head feat/1-x --state open --json number,state",
@@ -2190,6 +1965,89 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
     const { clone } = feature("push-mode");
     expect((await run(clone, ["push", "--mode=sideways"])).code).toBe(2);
   });
+
+  it("the own-commit replay log names a manual step, not git pull --rebase", async () => {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin("replay-advice", true);
+    // A foreign commit ahead of the run makes the push replay the run's commit as a copy.
+    commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true, replayed: true, sha: sha(origin, "dev") });
+    expect(r.err).not.toContain("git pull --rebase");
+    expect(r.err).toContain("still holds the originals");
+    expect(r.err).toContain("localDev");
+  });
+
+  /** A clone on dev with the run's record and its one recorded commit. */
+  function inPlace(name: string, gates = false) {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin(name, gates);
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    return { origin, clone };
+  }
+
+  it("--mode=dev replay emits localDev with the routine debug wording", async () => {
+    const { origin, clone } = inPlace("localdev-replay", true);
+    // origin/dev moved, so the push replays the run's commit as a copy.
+    landOnDev(origin, { "other.txt": "o\n" });
+    const local = sha(clone);
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      replayed: true,
+      localDev: { state: "divergent", ahead: 1, behind: 2 },
+    });
+    const { line } = r.json?.localDev as { line: string };
+    expect(line).toContain("expected after a debug run on dev");
+    expect(line).toContain(sha(origin, "dev").slice(0, 7));
+    expect(sha(clone, "dev")).toBe(local);
+  });
+
+  it("--mode=dev plain push emits localDev equal", async () => {
+    const { origin, clone } = inPlace("localdev-plain");
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: true,
+      replayed: false,
+      localDev: { state: "equal", to: sha(origin, "dev") },
+    });
+  });
+
+  it("--mode=dev with nothing to push still emits localDev", async () => {
+    const { origin, clone } = inPlace("localdev-nothing");
+    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(0);
+    landOnDev(origin, { "other.txt": "o\n" });
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: false,
+      skipped: "no-run-commits",
+      localDev: { state: "fast-forwarded", to: sha(origin, "dev") },
+    });
+    expect(sha(clone, "dev")).toBe(sha(origin, "dev"));
+  });
+
+  it("a feature-branch push emits localDev null and fetches no dev", async () => {
+    const { origin, clone } = feature("localdev-feature");
+    landOnDev(origin, { "other.txt": "o\n" });
+    const dev = sha(clone, "dev");
+    const tracked = sha(clone, "origin/dev");
+    const calls = path.join(tmp("calls"), "git");
+    const bin = stubBin({ git: `echo "$@" >> "${calls}"\nexec "${REAL_GIT}" "$@"` });
+    const r = await run(clone, ["push", "--mode=feature"], { PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toHaveProperty("localDev", null);
+    expect(fs.readFileSync(calls, "utf-8")).not.toMatch(/(^| )fetch /m);
+    expect(sha(clone, "dev")).toBe(dev);
+    expect(sha(clone, "origin/dev")).toBe(tracked);
+  });
 });
 
 describe(
@@ -2223,7 +2081,8 @@ describe(
       expect(r.json?.sha).not.toBe(sha(clone));
       expect(remoteLog(origin)).toContain("fix: the run's commit");
       expect(remoteLog(origin)).not.toContain("foreign: made before the run");
-      expect(r.err).toContain("git pull --rebase origin dev");
+      expect(r.err).toContain("still holds the originals beside other commits");
+      expect(r.err).not.toContain("git pull --rebase");
     });
 
     it("replay build callback cherry-picks exactly the recorded SHAs", () => {
@@ -3250,2136 +3109,20 @@ describe("branches force-build", { timeout: GIT_TIMEOUT }, () => {
     expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
   });
 
+  it("emits localDev null on a feature branch", async () => {
+    const { clone } = featureBranch("fb-localdev");
+    const r = await run(clone, args(statusOutside(), "--title-set"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true });
+    expect(r.json).toHaveProperty("localDev", null);
+  });
+
   it("refuses dev and main (exit 21)", async () => {
     const { clone } = withOrigin("fb-dev");
     expect((await run(clone, args(statusOutside(), "--title-set"))).code).toBe(21);
   });
 });
 
-describe("branches sync feature coverage", { timeout: GIT_TIMEOUT }, () => {
-  const coverage = async (cwd: string) => {
-    const result = await run(cwd, ["sync", "--feature-state", "--month=202611", "--fid=1-x"]);
-    expect(result.code, result.err).toBe(0);
-    expect(typeof result.json?.featureCodeState).toBe("string");
-    return result.json?.featureCodeState;
-  };
-
-  it("invalidates coverage when only an imported merge result changes", async () => {
-    const { clone } = withOrigin("coverage-imported-merge");
-    git(clone, "switch", "-q", "-c", "feat/1-x");
-    commit(clone, { "feature.txt": "feature\n" }, "feature");
-    git(clone, "switch", "-q", "-c", "side", "origin/dev");
-    commit(clone, { "side.txt": "side\n" }, "side");
-    git(clone, "switch", "-q", "feat/1-x");
-    expect(git(clone, "merge", "-q", "--no-ff", "-m", "feature merge", "side").ok).toBe(true);
-    const ancestors = git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out;
-    const before = await coverage(clone);
-    write(clone, "merge-only.txt", "feature semantics introduced only by the merge\n");
-    expect(git(clone, "add", "merge-only.txt").ok).toBe(true);
-    expect(git(clone, "commit", "-q", "--amend", "--no-edit").ok).toBe(true);
-    expect(git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out).toBe(ancestors);
-    expect(await coverage(clone)).not.toBe(before);
-  });
-
# 2186 more lines of .bkit/core/engine/commands/workflow/branches.test.ts not shown

### .bkit/core/engine/commands/workflow/branches-sync.test.ts
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
new file mode 100644
index 000000000..501517a08
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -0,0 +1,2350 @@
+// branches-sync.test.ts — `bkit branches sync`, `sync-dev` and `land`; the other verbs are in
+// branches.test.ts.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+
+import { describe, expect, it, vi } from "vitest";
+import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
+
+import { LOCKFILE_REGENERATE, PACKAGE_RUNNER } from "../../shared/package-manager";
+import { EXIT_REFUSED, INSTALL_RECORD } from "./branches";
+import {
+  tmp,
+  git,
+  sha,
+  read,
+  write,
+  run,
+  stubBin,
+  withBin,
+  GIT_TIMEOUT,
+  REAL_GIT,
+  withOrigin,
+  landOnDev,
+  commit,
+  REGISTER,
+  REGISTER_SCRIPT,
+  registerBody,
+  REBUILD_OK,
+  EMBED_DOC,
+  embedBody,
+  EMBED_REBUILD,
+  record,
+  BASE_HASHES,
+  REPO_ROOT,
+} from "../../../../../vitest.branches-fixture";
+
+useGateRunner();
+
+// `branches land` retries without waiting, three tries in all.
+vi.mock("../../shared/timeouts", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
+  return {
+    TIMEOUTS: {
+      ...actual.TIMEOUTS,
+      LAND_ATTEMPTS: 3,
+      LAND_BACKOFF_START_S: 0,
+    },
+  };
+});
+
+describe("branches sync feature coverage", { timeout: GIT_TIMEOUT }, () => {
+  const coverage = async (cwd: string) => {
+    const result = await run(cwd, ["sync", "--feature-state", "--month=202611", "--fid=1-x"]);
+    expect(result.code, result.err).toBe(0);
+    expect(typeof result.json?.featureCodeState).toBe("string");
+    return result.json?.featureCodeState;
+  };
+
+  it("invalidates coverage when only an imported merge result changes", async () => {
+    const { clone } = withOrigin("coverage-imported-merge");
+    git(clone, "switch", "-q", "-c", "feat/1-x");
+    commit(clone, { "feature.txt": "feature\n" }, "feature");
+    git(clone, "switch", "-q", "-c", "side", "origin/dev");
+    commit(clone, { "side.txt": "side\n" }, "side");
+    git(clone, "switch", "-q", "feat/1-x");
+    expect(git(clone, "merge", "-q", "--no-ff", "-m", "feature merge", "side").ok).toBe(true);
+    const ancestors = git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out;
+    const before = await coverage(clone);
+    write(clone, "merge-only.txt", "feature semantics introduced only by the merge\n");
+    expect(git(clone, "add", "merge-only.txt").ok).toBe(true);
+    expect(git(clone, "commit", "-q", "--amend", "--no-edit").ok).toBe(true);
+    expect(git(clone, "rev-list", "--no-merges", "origin/dev..HEAD").out).toBe(ancestors);
+    expect(await coverage(clone)).not.toBe(before);
+  });
+
+  it("retains coverage across proven automatic dev integration and bookkeeping", async () => {
+    const { origin, clone } = withOrigin("coverage-base-only");
+    git(clone, "switch", "-q", "-c", "feat/1-x");
+    commit(clone, { "feature.txt": "feature\n" }, "feature");
+    const before = await coverage(clone);
+    commit(clone, { "docs/plans/202611/logs/1-x/status.jsonl": "{}\n" }, "bookkeeping");
+    expect(await coverage(clone)).toBe(before);
+    landOnDev(origin, { "base-only.txt": "new base content\n" });
+    expect(git(clone, "fetch", "-q", "origin", "dev").ok).toBe(true);
+    expect(git(clone, "merge", "-q", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(true);
+    expect(await coverage(clone)).toBe(before);
+    git(clone, "switch", "-q", "-c", "imported", "origin/dev");
+    commit(clone, { "imported-feature.txt": "new feature\n" }, "imported feature");
+    git(clone, "switch", "-q", "feat/1-x");
+    expect(git(clone, "merge", "-q", "--no-ff", "-m", "import feature", "imported").ok).toBe(true);
+    expect(await coverage(clone)).not.toBe(before);
+  });
+
+  it("invalidates coverage for feature content resolved inside a dev merge", async () => {
+    const { origin, clone } = withOrigin("coverage-resolved-dev");
+    git(clone, "switch", "-q", "-c", "feat/1-x");
+    write(clone, "src.txt", "feature version\n");
+    git(clone, "add", "src.txt");
+    git(clone, "commit", "-q", "-m", "feature");
+    const before = await coverage(clone);
+    landOnDev(origin, { "src.txt": "dev version\n" });
+    git(clone, "fetch", "-q", "origin", "dev");
+    expect(git(clone, "merge", "--no-ff", "-m", "integrate dev", "origin/dev").ok).toBe(false);
+    write(clone, "src.txt", "resolved feature semantics\n");
+    git(clone, "add", "src.txt");
+    expect(git(clone, "commit", "-q", "--no-edit").ok).toBe(true);
+    expect(await coverage(clone)).not.toBe(before);
+  });
+});
+
+describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () => {
+  function published(name: string) {
+    const { origin, clone } = withOrigin(name);
+    git(clone, "switch", "-q", "-c", "feat/1-x");
+    commit(clone, { "feature.txt": "shared\n" }, "feat: shared work");
+    expect(git(clone, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+    const other = tmp(`${name}-cloud`);
+    expect(git(other, "clone", "-q", "-b", "feat/1-x", origin, ".").ok).toBe(true);
+    return { origin, clone, other };
+  }
+
+  function cloudCommit(other: string, files: Record<string, string>) {
+    commit(other, files, "feat: cloud work");
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+    return sha(other);
+  }
+
+  const reconcile = (cwd: string, ...flags: string[]) =>
+    run(cwd, ["sync", "--reconcile-feature", "--fid=1-x", ...flags]);
+
+  it("reconciles with tracked workflow bookkeeping but refuses unrelated dirty code", async () => {
+    const status = "docs/plans/202611/logs/1-x/status.jsonl";
+    const clean = published("feature-run-bookkeeping");
+    commit(clean.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
+    const cloud = cloudCommit(clean.other, { "cloud.txt": "cloud work\n" });
+    fs.appendFileSync(path.join(clean.clone, status), '{"type":"runtime-resolved"}\n');
+    const result = await reconcile(clean.clone, `--file=${status}`);
+    expect(result.code, result.err).toBe(0);
+    expect(git(clean.clone, "merge-base", "--is-ancestor", cloud, "HEAD").ok).toBe(true);
+    expect(read(clean.clone, status)).toContain('"runtime-resolved"');
+    expect(git(clean.clone, "status", "--porcelain").out).toBe(`M ${status}`);
+    expect(git(clean.clone, "show", `HEAD:${status}`).out).toContain('"runtime-resolved"');
+    expect(git(clean.clone, "log", "-2", "--format=%s").out).not.toMatch(/\[skip ci\]/i);
+
+    const dirty = published("feature-run-dirty-code");
+    commit(dirty.clone, { [status]: '{"type":"workflow-started"}\n' }, "docs: run");
+    fs.appendFileSync(path.join(dirty.clone, status), '{"type":"runtime-resolved"}\n');
+    write(dirty.clone, "src.txt", "uncommitted code\n");
+    expect(git(dirty.clone, "add", "src.txt").ok).toBe(true);
+    const before = sha(dirty.clone);
+    const index = git(dirty.clone, "diff", "--cached", "--binary").out;
+    const refused = await reconcile(dirty.clone, `--file=${status}`);
+    expect(refused.code).not.toBe(0);
+    expect(sha(dirty.clone)).toBe(before);
+    expect(read(dirty.clone, status)).toContain('"runtime-resolved"');
+    expect(git(dirty.clone, "diff", "--cached", "--binary").out).toBe(index);
+    expect(read(dirty.clone, "src.txt")).toBe("uncommitted code\n");
+  });
+
+  it("continues only the explicitly recorded target through the public merge command", async () => {
+    const { clone, other } = published("feature-public-target");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop");
+    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
+    expect((await reconcile(clone)).code).toBe(24);
+    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    const wrong = await run(clone, ["sync", "--merge", "--target=origin/dev"]);
+    expect(wrong.code).not.toBe(0);
+    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    write(clone, "src.txt", "laptop\ncloud\n");
+    expect(git(clone, "add", "src.txt").ok).toBe(true);
+    const result = await run(clone, ["sync", "--merge", `--target=${remote}`, "--fid=1-x"]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({ target: remote, outcome: "merged" });
+    expect(sha(clone, "HEAD^2")).toBe(remote);
+    expect(git(clone, "rev-parse", "--verify", "MERGE_HEAD").ok).toBe(false);
+    expect(read(clone, "src.txt")).toBe("laptop\ncloud\n");
+  });
+
+  it("fetches the unseen feature head before classifying the base", async () => {
+    const { clone, other } = published("feature-unseen");
+    git(clone, "config", "remote.origin.fetch", "+refs/heads/dev:refs/remotes/origin/dev");
+    const remote = cloudCommit(other, { "cloud.txt": "remote only\n" });
+    expect(git(clone, "cat-file", "-e", remote).ok).toBe(false);
+    const result = await reconcile(clone, `--head=${remote}`);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({ head: remote, basePath: "A" });
+    expect(sha(clone)).toBe(remote);
+    expect(read(clone, "cloud.txt")).toBe("remote only\n");
+  });
+
+  it("fast forwards the feature before either base path is chosen", async () => {
+    const a = published("feature-path-a");
+    const aTip = cloudCommit(a.other, { "cloud.txt": "cloud A\n" });
+    const pathA = await reconcile(a.clone);
+    expect(pathA.code, pathA.err).toBe(0);
+    expect(pathA.json).toMatchObject({ basePath: "A", head: aTip });
+    expect(sha(a.clone)).toBe(aTip);
+
+    const b = published("feature-path-b");
+    const bTip = cloudCommit(b.other, { "cloud.txt": "cloud B\n" });
+    landOnDev(b.origin, { "dev.txt": "dev advanced\n" });
+    const pathB = await reconcile(b.clone);
+    expect(pathB.code, pathB.err).toBe(0);
+    expect(pathB.json).toMatchObject({ basePath: "B", head: bTip });
+    expect(sha(b.clone)).toBe(bTip);
+    expect(read(b.clone, "cloud.txt")).toBe("cloud B\n");
+  });
+
+  it("merges divergent feature tips without rebasing either side", async () => {
+    const { clone, other } = published("feature-diverged");
+    commit(clone, { "laptop.txt": "local only\n" }, "feat: laptop work");
+    const local = sha(clone);
+    git(other, "switch", "-q", "-c", "cloud-side");
+    commit(other, { "cloud.txt": "cloud side\n" }, "feat: cloud side");
+    const side = sha(other);
+    git(other, "switch", "-q", "feat/1-x");
+    expect(git(other, "merge", "--no-ff", "-m", "feat: retain cloud merge", "cloud-side").ok).toBe(
+      true,
+    );
+    const remote = sha(other);
+    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+    const result = await reconcile(clone);
+    expect(result.code, result.err).toBe(0);
+    expect(git(clone, "merge-base", "--is-ancestor", local, "HEAD").ok).toBe(true);
+    expect(git(clone, "merge-base", "--is-ancestor", remote, "HEAD").ok).toBe(true);
+    expect(git(clone, "merge-base", "--is-ancestor", side, "HEAD").ok).toBe(true);
+    expect(git(clone, "rev-list", "--parents", "-1", "HEAD").out.split(" ")).toHaveLength(3);
+    expect(read(clone, "laptop.txt")).toBe("local only\n");
+    expect(read(clone, "cloud.txt")).toBe("cloud side\n");
+    expect(result.json?.head).toBe(sha(clone));
+    expect(git(clone, "status", "--porcelain").out).toBe("");
+  });
+
+  it("continues the feature merge before starting a dev merge", async () => {
+    const { origin, clone, other } = published("feature-continue");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
+    const local = sha(clone);
+    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
+    landOnDev(origin, { "dev.txt": "new base\n" });
+    const first = await reconcile(clone);
+    expect(first.code).toBe(24);
+    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(false);
+    write(clone, "src.txt", "code v0\nlaptop\ncloud\n");
+    expect(git(clone, "add", "src.txt").ok).toBe(true);
+    const continued = await reconcile(clone);
+    expect(continued.code, continued.err).toBe(0);
+    expect(git(clone, "rev-parse", "HEAD^1").out).toBe(local);
+    expect(git(clone, "rev-parse", "HEAD^2").out).toBe(remote);
+    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
+    expect(continued.json).toMatchObject({ basePath: "B", head: sha(clone) });
+    const integrated = await run(clone, ["sync", "--merge", "--fid=1-x"]);
+    expect(integrated.code, integrated.err).toBe(0);
+    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
+    expect(read(clone, "src.txt")).toBe("code v0\nlaptop\ncloud\n");
+    expect(read(clone, "dev.txt")).toBe("new base\n");
+  });
+
+  it("publishes local code with a CI running head before bookkeeping", async () => {
+    const a = published("feature-publish-a");
+    commit(a.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
+    commit(a.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
+    const pathA = await reconcile(a.clone);
+    expect(pathA.code, pathA.err).toBe(0);
+    expect(git(a.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
+    expect((await run(a.clone, ["push", "--mode=plain"])).code).toBe(0);
+    expect(sha(a.origin, "refs/heads/feat/1-x")).toBe(sha(a.clone));
+    expect(git(a.origin, "show", "refs/heads/feat/1-x:local.ts").out).toBe(
+      "export const local = true;",
+    );
+
+    const b = published("feature-publish-b");
+    commit(b.clone, { "local.ts": "export const local = true;\n" }, "feat: laptop code");
+    commit(b.clone, { "docs/testing.md": "notes\n" }, "docs: notes [skip ci]");
+    landOnDev(b.origin, { "dev.txt": "advanced\n" });
+    const pathB = await reconcile(b.clone);
+    expect(pathB.code, pathB.err).toBe(0);
+    expect(pathB.json?.basePath).toBe("B");
+    expect(git(b.clone, "log", "-1", "--format=%s").out).not.toMatch(/\[(?:skip ci|ci skip)\]/i);
+    expect((await run(b.clone, ["push", "--mode=plain"])).code).toBe(0);
+    expect(sha(b.origin, "refs/heads/feat/1-x")).toBe(sha(b.clone));
+  });
+
+  it("refuses feature reconciliation without losing work when fetch or merge fails", async () => {
+    const unavailable = published("feature-fetch-failed");
+    const original = sha(unavailable.clone);
+    git(
+      unavailable.clone,
+      "remote",
+      "set-url",
+      "origin",
+      path.join(unavailable.clone, "absent.git"),
+    );
+    const fetchFailed = await reconcile(unavailable.clone);
+    expect(fetchFailed.code).not.toBe(0);
+    expect(fetchFailed.err).toMatch(/fetch.*failed|cannot fetch/i);
+    expect(sha(unavailable.clone)).toBe(original);
+    expect(git(unavailable.clone, "status", "--porcelain").out).toBe("");
+
+    const unknown = published("feature-unknown-head");
+    const unknownBefore = sha(unknown.clone);
+    const unreadHead = await reconcile(
+      unknown.clone,
+      "--head=0000000000000000000000000000000000000000",
+    );
+    expect(unreadHead.code).not.toBe(0);
+    expect(unreadHead.err).toMatch(/commit|head|resolve|ref/i);
+    expect(sha(unknown.clone)).toBe(unknownBefore);
+
+    const dirty = published("feature-dirty");
+    const dirtyBefore = sha(dirty.clone);
+    const cloud = cloudCommit(dirty.other, { "cloud.txt": "new cloud work\n" });
+    write(dirty.clone, "src.txt", "uncommitted work\n");
+    const dirtyResult = await reconcile(dirty.clone);
+    expect(dirtyResult.code).not.toBe(0);
+    expect(dirtyResult.err).toMatch(/dirty|uncommitted|commit.*work/i);
+    expect(sha(dirty.clone)).toBe(dirtyBefore);
+    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
+    expect(sha(dirty.origin, "refs/heads/feat/1-x")).toBe(cloud);
+
+    const conflicted = published("feature-conflict");
+    commit(conflicted.clone, { "src.txt": "laptop\n" }, "feat: local edit");
+    const local = sha(conflicted.clone);
+    const remote = cloudCommit(conflicted.other, { "src.txt": "cloud\n" });
+    const pending = await reconcile(conflicted.clone);
+    expect(pending.code).toBe(24);
+    expect(sha(conflicted.clone)).toBe(local);
+    expect(git(conflicted.clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    expect(read(conflicted.clone, "src.txt")).toContain("<<<<<<<");
+    expect(sha(conflicted.origin, "refs/heads/feat/1-x")).toBe(remote);
+  });
+
+  function unpublishedDev(name: string, diverged = false) {
+    const f = published(name);
+    git(f.clone, "switch", "-q", "dev");
+    commit(f.clone, { "unpublished.txt": "belongs to dev\n" }, "feat: unpublished dev work");
+    const inherited = sha(f.clone);
+    git(f.clone, "switch", "-q", "feat/1-x");
+    if (diverged) commit(f.clone, { "laptop.txt": "independent laptop work\n" }, "feat: laptop");
+    const local = sha(f.clone);
+    const importDev = () => {
+      expect(git(f.other, "fetch", "-q", f.clone, "dev").ok).toBe(true);
+      expect(git(f.other, "merge", "--no-edit", "FETCH_HEAD").ok).toBe(true);
+      expect(git(f.other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
+      return sha(f.other);
+    };
+    return { ...f, inherited, local, importDev };
+  }
+
+  it("refuses remote feature work that imports unpublished local dev ancestry", async () => {
+    const ahead = unpublishedDev("remote-inherited-ahead");
+    const aheadRemote = ahead.importDev();
+    const aheadResult = await reconcile(ahead.clone);
+    expect(aheadResult.code).not.toBe(0);
+    expect(aheadResult.err).toContain(ahead.inherited.slice(0, 7));
+    expect(aheadResult.err).toMatch(/unpublished|unpushed/);
+    expect(sha(ahead.clone)).toBe(ahead.local);
+    expect(sha(ahead.origin, "refs/heads/feat/1-x")).toBe(aheadRemote);
+    expect(fs.existsSync(path.join(ahead.clone, "unpublished.txt"))).toBe(false);
+
+    const diverged = unpublishedDev("remote-inherited-diverged", true);
+    const divergedRemote = diverged.importDev();
+    const divergedResult = await reconcile(diverged.clone);
+    expect(divergedResult.code).not.toBe(0);
+    expect(divergedResult.err).toContain(diverged.inherited.slice(0, 7));
+    expect(divergedResult.err).toMatch(/unpublished|unpushed/);
+    expect(sha(diverged.clone)).toBe(diverged.local);
+    expect(sha(diverged.origin, "refs/heads/feat/1-x")).toBe(divergedRemote);
+    expect(read(diverged.clone, "laptop.txt")).toBe("independent laptop work\n");
+  });
+
+  it("rechecks inherited dev work when a retry observes a new feature candidate", async () => {
+    const f = unpublishedDev("remote-inherited-retry");
+    const eligible = await reconcile(f.clone);
+    expect(eligible.code, eligible.err).toBe(0);
+    expect(sha(f.clone)).toBe(f.local);
+    const remote = f.importDev();
+    const retry = await reconcile(f.clone);
+    expect(retry.code).not.toBe(0);
+    expect(retry.err).toContain(f.inherited.slice(0, 7));
+    expect(retry.err).toMatch(/unpublished|unpushed/);
+    expect(sha(f.clone)).toBe(f.local);
+    expect(sha(f.origin, "refs/heads/feat/1-x")).toBe(remote);
+    expect(fs.existsSync(path.join(f.clone, "unpublished.txt"))).toBe(false);
+  });
+
+  const FEATURE_SENTINEL = "docs/plans/202611/logs/1-x/.rebase-failed";
+
+  it("--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)", async () => {
+    const { clone, other } = published("feature-sentinel-pending");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
+    const local = sha(clone);
+    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
+    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(pending.code).toBe(24);
+    expect(pending.json).toMatchObject({
+      outcome: "pending",
+      merged: false,
+      pending: ["src.txt"],
+      target: remote,
+      remoteHead: remote,
+      head: local,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused", async () => {
+    const lockfile = "uv.lock";
+    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
+    const bin = stubBin({ [tool]: "exit 1" });
+    const diverged = published("feature-sentinel-refused-merge");
+    commit(diverged.clone, { [lockfile]: "laptop pin\n" }, "feat: laptop pin");
+    const local = sha(diverged.clone);
+    const remote = cloudCommit(diverged.other, { [lockfile]: "cloud pin\n" });
+    const refusedMerge = await run(
+      diverged.clone,
+      ["sync", "--reconcile-feature", "--fid=1-x", `--sentinel=${FEATURE_SENTINEL}`],
+      { PATH: withBin(bin) },
+    );
+    expect(refusedMerge.code).toBe(11);
+    expect(refusedMerge.json).toMatchObject({
+      outcome: "refused",
+      merged: false,
+      aborted: true,
+      head: local,
+      remoteHead: remote,
+      target: remote,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(fs.existsSync(path.join(diverged.clone, ".git/MERGE_HEAD"))).toBe(false);
+    expect(fs.existsSync(path.join(diverged.clone, FEATURE_SENTINEL))).toBe(true);
+
+    const dirty = published("feature-sentinel-refused-precheck");
+    const dirtyBefore = sha(dirty.clone);
+    write(dirty.clone, "src.txt", "uncommitted work\n");
+    const precheck = await reconcile(dirty.clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(precheck.code).toBe(EXIT_REFUSED);
+    expect(sha(dirty.clone)).toBe(dirtyBefore);
+    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
+    expect(fs.existsSync(path.join(dirty.clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature clears a stale --sentinel and emits sentinel null when clean", async () => {
+    const { clone, other } = published("feature-sentinel-clean");
+    const remote = cloudCommit(other, { "cloud.txt": "cloud clean\n" });
+    write(clone, FEATURE_SENTINEL, "");
+    const result = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      head: remote,
+      reconciledHead: remote,
+      remoteHead: remote,
+      basePath: "A",
+      sentinel: null,
+    });
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(false);
+    expect(git(clone, "status", "--porcelain").out).toBe("");
+  });
+
+  it("--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)", async () => {
+    const { clone, other } = published("feature-sentinel-generate-fail");
+    commit(
+      clone,
+      {
+        "package.json": JSON.stringify({
+          name: "x",
+          scripts: { "bkit:generate": 'node -e "process.exit(1)"' },
+        }),
+      },
+      "chore: failing generate script",
+    );
+    const remote = cloudCommit(other, { "cloud.txt": "cloud work\n" });
+    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(r.code).toBe(25);
+    expect(r.json).toMatchObject({
+      outcome: "merged",
+      merged: true,
+      generated: false,
+      remoteHead: remote,
+      target: remote,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry", async () => {
+    const remoteCase = unpublishedDev("remote-inherited-sentinel");
+    const remoteHead = remoteCase.importDev();
+    const remoteRefused = await reconcile(remoteCase.clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(remoteRefused.code).toBe(7);
+    expect(remoteRefused.err).toContain(remoteCase.inherited.slice(0, 7));
# 1856 more lines of .bkit/core/engine/commands/workflow/branches-sync.test.ts not shown

### .bkit/core/engine/commands/workflow/summary.test.ts
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index feee2ea8f..9e7c6c81a 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -6,6 +6,8 @@ import * as path from "node:path";
 
 import { describe, expect, it } from "vitest";
 
+import { runCommand } from "../lib";
+import { COMMANDS } from "../registry";
 import { decisionItems } from "./open-decision";
 import { buildSummary, NEXT_STEP, refOf, type SummaryInput } from "./summary";
 
@@ -36,6 +38,9 @@ describe("refOf", () => {
   });
 });
 
+const decisionsSection = (md: string) =>
+  md.split("## Decisions Taken Without You\n")[1]?.split("\n## ")[0] ?? "";
+
 describe("buildSummary", () => {
   /** A plan whose one task is ticked. */
   const donePlan = [
@@ -62,6 +67,134 @@ describe("buildSummary", () => {
     ...over,
   });
 
+  it("renders build Skills section with per-group given and deduplicated read SKILL.md paths", () => {
+    const dir = "docs/plans/202612/logs/682-summary-verb";
+    const skill = ".agents/skills/vitest/SKILL.md";
+    const other = ".agents/skills/typescript-advanced-types/SKILL.md";
+    const files = {
+      [`${dir}/build-install-skills.md`]: `## Skills by Group\n\n- Group 1: \`${skill}\`\n- Group 2: \`${other}\`\n`,
+      [`${dir}/build-plan-tests-1-log.md`]: `SKILL — read: \`${skill}\`\nSKILL — read: \`${skill}\`\n`,
+      [`${dir}/build-plan-tasks-1-log.md`]: `SKILL — read: \`${skill}\`\n`,
+      [`${dir}/holistic.md`]: `SKILL — read: \`${other}\`\n`,
+    };
+    const rows = [
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-install-skills",
+        artifacts: [`${dir}/build-install-skills.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tests",
+        group: 1,
+        artifacts: [`${dir}/build-plan-tests-1-log.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        group: 1,
+        artifacts: [`${dir}/build-plan-tasks-1-log.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-gaps-remediate-holistic",
+        artifacts: [`${dir}/holistic.md`],
+      },
+    ];
+    const md = buildSummary(input({ rows, read: reader(files) })).markdown;
+    expect(md).toContain("## Skills\n");
+    const section = md.split("## Skills\n")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("1");
+    expect(section).toContain("2");
+    expect(section).toContain(skill);
+    expect(section).toContain(other);
+    expect(section).toMatch(/given/i);
+    expect(section).toMatch(/read/i);
+    expect(section.match(new RegExp(skill.replaceAll(".", "\\."), "g"))).toHaveLength(2);
+    expect(buildSummary(input({})).markdown).not.toContain("## Skills\n");
+    for (const workflow of ["design", "plan", "debug"] as const) {
+      expect(buildSummary(input({ workflow, rows, read: reader(files) })).markdown).toBe(
+        buildSummary(input({ workflow, rows, read: reader({}) })).markdown,
+      );
+    }
+  });
+
+  it("omits build Skills when ordinary build logs contain no skill evidence", () => {
+    const dir = "docs/plans/202612/logs/682-summary-verb";
+    const artifacts = ["tests", "tasks", "gaps-remediate"].map(
+      (step) => `${dir}/build-plan-${step}-1-log.md`,
+    );
+    const rows = artifacts.map((artifact) => ({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-gaps-remediate",
+      group: 1,
+      artifacts: [artifact],
+    }));
+    const files = Object.fromEntries(
+      artifacts.map((artifact) => [artifact, "DONE — TASK 1: Complete.\n"]),
+    );
+    expect(buildSummary(input({ rows, read: reader(files) })).markdown).not.toContain(
+      "## Skills\n",
+    );
+  });
+
+  it("renders ship Pruned Skills section from ship-prune-skills.md", () => {
+    const artifact = "docs/plans/202612/logs/682-summary-verb/ship-prune-skills.md";
+    const rows = [
+      { type: "step-done", workflow: "ship", step: "ship-prune-skills", artifacts: [artifact] },
+    ];
+    const report =
+      "## Pruned Skills\n\n| Skill | Status | Recommendation | Reason |\n| --- | --- | --- | --- |\n| vitest | pruned | recommend permanent | Read by this build |\n| unused | failed (still installed) | don't promote | Never read |\n";
+    const md = buildSummary(
+      input({ workflow: "ship", rows, read: reader({ [artifact]: report }) }),
+    ).markdown;
+    expect(md).toContain("## Pruned Skills\n");
+    for (const text of [
+      "vitest",
+      "pruned",
+      "recommend permanent",
+      "Read by this build",
+      "unused",
+      "failed (still installed)",
+      "don't promote",
+      "Never read",
+    ])
+      expect(md).toContain(text);
+    expect(buildSummary(input({ workflow: "ship" })).markdown).not.toContain("## Pruned Skills\n");
+    const empty = buildSummary(
+      input({
+        workflow: "ship",
+        rows,
+        read: reader({ [artifact]: "## Pruned Skills\n\nNone.\n" }),
+      }),
+    ).markdown;
+    expect(empty).toMatch(/## Pruned Skills\s+None\./);
+  });
+
+  it("puts a headingless skipped prune report under the Pruned Skills heading", () => {
+    const artifact = "docs/plans/202612/logs/682-summary-verb/ship-prune-skills.md";
+    const rows = [
+      { type: "step-done", workflow: "ship", step: "ship-prune-skills", artifacts: [artifact] },
+    ];
+    const md = buildSummary(
+      input({
+        workflow: "ship",
+        rows,
+        read: reader({
+          [artifact]: "Skipped: .agents/skills.md missing — skill prune skipped.\n",
+        }),
+      }),
+    ).markdown;
+    expect(md).toContain(
+      "## Pruned Skills\n\nSkipped: .agents/skills.md missing — skill prune skipped.",
+    );
+  });
+
   it("writes the header every reader expects, and the next step with the ref", () => {
     const s = buildSummary(input({}));
     expect(s.markdown.split("\n").slice(0, 3)).toEqual([
@@ -376,6 +509,53 @@ describe("buildSummary", () => {
     expect(buildSummary(input({ workflow: "design", rows })).verdict).toBe("FAIL");
   });
 
+  describe("a spike FAIL before a design update that is not a PASS", () => {
+    const summarise = (update: Record<string, unknown>, spike: string) =>
+      buildSummary(
+        input({
+          workflow: "design",
+          rows: [
+            { type: "step-done", step: "design-spike", verdict: "FAIL", artifacts: ["spike.md"] },
+            { type: "step-done", step: "design-apply-review", ...update },
+          ],
+          read: reader({ "spike.md": spike }),
+        }),
+      );
+    const unsettled = (text: string) =>
+      `## Unsettled\n\n${text}\n\n## Verdict Reasoning\nDisproven assumption.`;
+
+    it("a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns", () => {
+      const s = summarise({ verdict: "CONCERNS" }, unsettled("Capacity is BLOCKED"));
+      expect(s.verdict).toBe("CONCERNS");
+      expect(s.failures).toBe(0);
+      expect(s.reasons).toContain("design-spike: unsettled claims remain");
+      expect(s.reasons).not.toContain("design-spike FAIL");
+    });
+
+    it("a CONCERNS update with no unsettled claims leaves only its own concern", () => {
+      const s = summarise({ verdict: "CONCERNS" }, unsettled("None"));
+      expect(s.verdict).toBe("CONCERNS");
+      expect(s.failures).toBe(0);
+      expect(s.reasons).toEqual(["design-apply-review CONCERNS"]);
+      expect(s.markdown).toContain("design-spike FAIL, resolved by design-apply-review");
+    });
+
+    it("a FAIL update leaves the spike failure", () => {
+      const s = summarise({ verdict: "FAIL", failures: 1 }, unsettled("None"));
+      expect(s.verdict).toBe("FAIL");
+      expect(s.reasons).toContain("design-spike FAIL");
+    });
+
+    it.each([
+      ["missing", "## Verdict Reasoning\nDisproven assumption."],
+      ["empty", unsettled("")],
+    ])("a CONCERNS update leaves the spike failure when `Unsettled` is %s", (_label, spike) => {
+      const s = summarise({ verdict: "CONCERNS" }, spike);
+      expect(s.verdict).toBe("FAIL");
+      expect(s.reasons).toContain("design-spike FAIL");
+    });
+  });
+
   it("retains remediation warnings and unrelated group failures after a verification PASS", () => {
     const s = buildSummary(
       input({
@@ -830,7 +1010,7 @@ describe("buildSummary", () => {
         },
       ],
     });
-    const answer = (by: string) => ({
+    const answer = (by: string, why?: string) => ({
       type: "decision-answer",
       workflow: "build",
       at: at(),
@@ -838,6 +1018,7 @@ describe("buildSummary", () => {
       q: 1,
       answer: "Try again — the owner resumed the run, so the gate runs again first (2026-11-19)",
       by,
+      ...(why === undefined ? {} : { why }),
     });
     const run = (rows: SummaryInput["rows"], decisionFile: string) => {
       const started = {
@@ -862,7 +1043,7 @@ describe("buildSummary", () => {
     const resolvedOf = (s: ReturnType<typeof buildSummary>) =>
       s.markdown.split("## Resolved Findings")[1]?.split("## ")[0] ?? "";
 
-    function retry(from: "verify" | "holistic", by: "owner" | "headless") {
+    function retry(from: "verify" | "holistic", by: "owner" | "worker" | "manager") {
       const grouped = from === "verify";
       const group = grouped ? { group: 2 } : {};
       const gate = grouped ? "build-group-gate" : "build-holistic-gate";
@@ -879,7 +1060,7 @@ describe("buildSummary", () => {
             by === "owner"
               ? "Try again — the owner's choice (owner, 2026-11-19)"
               : "Try again — recommended; applied without asking (GITHUB_ACTION)",
-          ...(by === "headless" ? { assumed: false, runtime: "GITHUB_ACTION" } : {}),
+          ...(by === "worker" ? { assumed: false, runtime: "GITHUB_ACTION" } : {}),
         },
         recorded: step("build-decision", undefined, { artifacts: [DEC], route: "retry" }),
         green: step(gate, "PASS", { ...group, attempt: 3 }),
@@ -888,27 +1069,83 @@ describe("buildSummary", () => {
       return { file, rows, gate, label: grouped ? `${fixer} (group 2)` : fixer };
     }
 
-    it.each([
-      ["owner", []],
-      ["headless", ["build-plan-tests", "build-tests-red"]],
-    ] as const)(
-      "a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly",
-      (by, pendingTakeovers) => {
-        for (const from of ["verify", "holistic"] as const) {
-          minute = 0;
-          const { rows, file, label, gate } = retry(from, by);
-          const { red, fixer, counts, answer, recorded, green, tests } = rows;
-          const takeovers = pendingTakeovers.map((name) =>
-            step(name, "PASS", { group: 4, at: recorded.at }),
-          );
-          const s = run([red, fixer, counts, answer, recorded, ...takeovers, green, tests], file);
-          expect(resolvedOf(s)).toContain(
-            `${label} FAIL, resolved by ${gate} on the gate re-run (\`${DEC}\`)`,
-          );
-          expect(s.verdict).not.toBe("FAIL");
-        }
-      },
-    );
+    const gateOnlyTryAgain = (
+      by: "owner" | "worker" | "manager",
+      pendingTakeovers: readonly string[],
+    ) =>
+      (["verify", "holistic"] as const).map((from) => {
+        minute = 0;
+        const { rows, file, label, gate } = retry(from, by);
+        const { red, fixer, counts, answer, recorded, green, tests } = rows;
+        const takeovers = pendingTakeovers.map((name) =>
+          step(name, "PASS", { group: 4, at: recorded.at }),
+        );
+        const s = run([red, fixer, counts, answer, recorded, ...takeovers, green, tests], file);
+        return {
+          resolved: resolvedOf(s),
+          expected: `${label} FAIL, resolved by ${gate} on the gate re-run (\`${DEC}\`)`,
+          verdict: s.verdict,
+        };
+      });
+    it("a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("owner", []);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("worker", ["build-plan-tests", "build-tests-red"]);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("manager", []);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate re-run answered by owner with why rerun resolves the failed gate", () => {
+      minute = 0;
+      const pause = decision("holistic");
+      const s = run(
+        [
+          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
+          step("build-holistic-gate", "FAIL"),
+          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
+          ...pause.rows,
+          answer("owner", "rerun"),
+          step("build-holistic-gate", "PASS"),
+          step("build-run-tests", "PASS", { failures: 0 }),
+        ],
+        pause.file,
+      );
+      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
+      expect(resolvedOf(s)).toContain(
+        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
+      );
+    });
+
+    it("a gate re-run answered by manager with why rerun resolves the failed gate", () => {
+      minute = 0;
+      const pause = decision("holistic");
+      const s = run(
+        [
+          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
+          step("build-holistic-gate", "FAIL"),
+          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
+          ...pause.rows,
+          answer("manager", "rerun"),
+          step("build-holistic-gate", "PASS"),
+          step("build-run-tests", "PASS", { failures: 0 }),
+        ],
+        pause.file,
+      );
+      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
+      expect(resolvedOf(s)).toContain(
+        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
+      );
+    });
 
     it("keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt", () => {
       minute = 0;
@@ -1001,7 +1238,7 @@ describe("buildSummary", () => {
             strategy: "STANDARD",
           }),
           ...pause.rows,
-          answer("rerun"),
+          answer("owner", "rerun"),
           step("build-holistic-gate", "PASS"),
           step("build-run-tests", "PASS", { failures: 0 }),
         ],
@@ -1022,7 +1259,7 @@ describe("buildSummary", () => {
         step("build-group-gate", "FAIL", { group: 1 }),
         step("build-plan-gaps-remediate", "FAIL", { group: 1, strategy: "STANDARD" }),
         ...pause.rows,
-        answer("rerun"),
+        answer("owner", "rerun"),
         step("build-group-gate", "PASS", { group: 1 }),
       ];
       const s = run([...groupRows(), step("build-run-tests", "PASS", { failures: 0 })], pause.file);
@@ -1056,7 +1293,7 @@ describe("buildSummary", () => {
             step("build-holistic-gate", "FAIL"),
             step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
             ...pause.rows,
-            answer("rerun"),
+            answer("owner", "rerun"),
             step("build-holistic-gate", "PASS"),
           ],
           pause.file,
@@ -1081,7 +1318,12 @@ describe("buildSummary", () => {
       const otherLoop = decision("verify", 1);
       stays(
         run(
-          [...fixRound(), ...otherLoop.rows, answer("rerun"), step("build-holistic-gate", "PASS")],
+          [
+            ...fixRound(),
+            ...otherLoop.rows,
+            answer("owner", "rerun"),
+            step("build-holistic-gate", "PASS"),
+          ],
           otherLoop.file,
         ),
       );
@@ -1097,7 +1339,7 @@ describe("buildSummary", () => {
             [
               ...fixRound(),
               ...pause.rows,
-              answer("rerun"),
+              answer("owner", "rerun"),
               step("build-holistic-gate", last.verdict, last.extra),
             ],
             pause.file,
@@ -1113,7 +1355,7 @@ describe("buildSummary", () => {
             step("build-plan-verify-holistic", "PASS", { failures: 0 }),
             step("build-holistic-gate", "FAIL"),
             ...early.rows,
-            answer("rerun"),
+            answer("owner", "rerun"),
             step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
             step("build-holistic-gate", "PASS"),
           ],
@@ -1132,7 +1374,7 @@ describe("buildSummary", () => {
         ...pause.rows,
       ];
       const stillRed = run(
-        [...head(), answer("rerun"), step("build-holistic-gate", "FAIL")],
+        [...head(), answer("owner", "rerun"), step("build-holistic-gate", "FAIL")],
         pause.file,
       );
       expect(stillRed.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
@@ -1155,7 +1397,12 @@ describe("buildSummary", () => {
       ];
       const own = decision("verify", 1);
       const otherGate = run(
-        [...head(), ...own.rows, answer("rerun"), step("build-group-gate", "PASS", { group: 2 })],
+        [
+          ...head(),
+          ...own.rows,
+          answer("owner", "rerun"),
+          step("build-group-gate", "PASS", { group: 2 }),
+        ],
         own.file,
       );
       expect(otherGate.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
@@ -1164,7 +1411,12 @@ describe("buildSummary", () => {
       minute = 0;
       const other = decision("verify", 2);
       const otherPause = run(
-        [...head(), ...other.rows, answer("rerun"), step("build-group-gate", "PASS", { group: 1 })],
+        [
+          ...head(),
+          ...other.rows,
+          answer("owner", "rerun"),
+          step("build-group-gate", "PASS", { group: 1 }),
+        ],
         other.file,
       );
       expect(otherPause.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
@@ -2705,7 +2957,7 @@ describe("buildSummary", () => {
     assumed: true,
     ...over,
   });
-  /** What `decisions apply --by=headless --point=...` writes for one settled item. */
+  /** What `decisions apply --by=worker --point=...` writes for one settled item. */
   const buildRow = (q: number, over: Record<string, unknown> = {}) => ({
     type: "decision-answer",
     workflow: "build",
@@ -2713,7 +2965,7 @@ describe("buildSummary", () => {
     file: DEC,
     q,
     answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
-    by: "headless",
+    by: "worker",
     assumed: true,
     runtime: "GITHUB_ACTION",
     point: "build.challenge",
@@ -2758,93 +3010,1449 @@ describe("buildSummary", () => {
     expect(section).toContain("Task 3 [src/a.ts:10]");
     expect(section).toContain("taken as A) Accept");
     expect(section).toContain("the caller already caps it");
-    expect(section).toContain("(headless, GITHUB_ACTION)");
+    expect(section).toContain("(worker, headless, GITHUB_ACTION)");
     expect(section).toContain(`(\`${DEC}\`)`);
   });
 
-  it("marks a build row that needs confirmation", () => {
-    const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
-    expect(section).toContain("Needs your confirmation: ship asks.");
-    const fix = buildRow(2, {
-      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
+  it("a choice line names who decided before how", () => {
+    const section = sectionOf(
+      buildSummary(
+        input({ rows: [buildRow(1, { by: "worker", why: "ask:false", runtime: "LOCAL" })] }),
+      ).markdown,
+    );
+    expect(section).toContain("(worker, ask:false, LOCAL)");
+  });
+
+  it("a manager answer in a managed run reaches the build summary", () => {
+    const row = buildRow(2, {
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — the manager chose a fix (manager, 2026-12-25)",
       assumed: false,
       chose: "B) Fix now",
       reason: "a secret reaches the log",
     });
-    expect(sectionOf(buildSummary(input({ rows: [fix] })).markdown)).not.toContain(
# 1943 more lines of .bkit/core/engine/commands/workflow/summary.test.ts not shown

### .bkit/core/engine/commands/workflow/test-proof.ts
diff --git a/.bkit/core/engine/commands/workflow/test-proof.ts b/.bkit/core/engine/commands/workflow/test-proof.ts
new file mode 100644
index 000000000..8d4ef37a8
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/test-proof.ts
@@ -0,0 +1,2159 @@
+// commands/workflow/test-proof.ts — `bkit tests replay`: automatic Step 15 pre-fix replay
+// preparation, evidence packet sealing, and `--apply` verdict commitment.
+//
+// A cycle-free leaf: imports none of `tests.ts` or `context.ts`, so `tests.ts` can register
+// `testsReplayVerb` on `testsCommand` without any module-initialization cycle.
+
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { appendFrictionRow, frictionRow } from "../../ledgers/journal.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
+import { CommandError, EXIT, classifyLockOutcome, git, runGit, type VerbSpec } from "../lib.js";
+import {
+  appendTestSpan,
+  resolveLoadBudgetS,
+  resolveSpanTestMs,
+  runTestFile,
+  testsLockStatus,
+} from "./junit.js";
+import { resolveGroupStartSha } from "./open-decision.js";
+import { derivedTestMatrix, parsePlanBlocks, testTier } from "./plan-blocks.js";
+import { latestRuntimeRow } from "./runtime.js";
+import { FENCE_CLOSE, FENCE_OPEN, fenced, scrubSecrets } from "./scrub-secrets.js";
+import {
+  EXIT_NO_STATUS,
+  FILE_FLAG,
+  WORKFLOW_FLAG,
+  readStatusRows,
+  statusFile,
+  str,
+} from "./status.js";
+import {
+  RED_PROVEN,
+  RED_STEP,
+  baselineDiff,
+  blockHash,
+  isGitObjectSha,
+  isNamedCase,
+  judgeGreen,
+  judgeRed,
+  redKey,
+  resolveContainedPath,
+  sameTestName,
+  type RedState,
+  type RedTest,
+} from "./test-identity.js";
+import { proveAtParent } from "./tests-base.js";
+
+/** Closed enum of deterministic safe-skip reasons for Step 15 pre-fix replay. */
+export type ReplaySkipReason =
+  | "file-missing"
+  | "script-undeclared"
+  | "no-safe-base"
+  | "worktree-install-off"
+  | "adopt-mode"
+  | "shared-stack"
+  | "install-failed"
+  | "replay-budget-exceeded"
+  | "replay-timeout"
+  | "lock-refused"
+  | "wait-budget-exceeded";
+
+const MAX_FAILURE_MESSAGE_CHARS = 500;
+const MAX_FAILURE_DETAIL_CHARS = 2_000;
+const MAX_TEST_DIFF_CHARS = 4_000;
+const DEFAULT_MAX_DISTINCT_CHECKOUTS = 4;
+const DEFAULT_MAX_WAIT_RETRIES = 3;
+
+export interface ReplayOriginalRed {
+  state: RedState | "missing";
+  blob: string | null;
+  block: string | null;
+  failureMessage?: string;
+  failureDetail?: string;
+}
+
+export interface ReplayOutcome {
+  status: "red" | "rejected-floor" | "skipped";
+  redState?: RedState;
+  skipReason?: ReplaySkipReason;
+  failureMessage?: string;
+  failureDetail?: string;
+}
+
+export interface TestReplayReceiptRow {
+  [key: string]: unknown;
+  type: "test-replay-receipt";
+  workflow: string;
+  at: string;
+  run: number;
+  evidenceHash: string;
+  task: number;
+  originTask: number;
+  test: string;
+  testName: string;
+  candidateBlob: string;
+  candidateFileSha256: string;
+  candidateBlock: string | null;
+  originalRed: ReplayOriginalRed;
+  testDiff: string;
+  preFixSha: string | null;
+  replay: ReplayOutcome;
+  candidatePassed: boolean;
+}
+
+export interface TestProofRow {
+  [key: string]: unknown;
+  type: "test-proof";
+  workflow: string;
+  at: string;
+  run: number;
+  proofId: string;
+  evidenceHash: string;
+  task: number;
+  test: string;
+  testName: string;
+  candidateBlob: string;
+  candidateFileSha256: string;
+  candidateBlock: string | null;
+  outcome: "red-replayed" | "history-equivalent";
+  originalRed: ReplayOriginalRed;
+  testDiff: string;
+  preFixSha: string | null;
+  replayFailure: { message: string; detail?: string } | null;
+  candidatePassed: true;
+  reviewer: {
+    artifact: string;
+    verdict: "REPLAY_PROVEN" | "HISTORY_EQUIVALENT";
+    assertion: string;
+    rationale: string;
+  };
+}
+
+const gitBlobSha = (buf: Buffer): string =>
+  createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+
+const sha256Hex = (data: Buffer | string): string =>
+  createHash("sha256").update(data).digest("hex");
+
+const normPath = (p: string): string => path.posix.normalize(p.replaceAll("\\", "/"));
+
+/** Active-run slice of `rows` for `workflow` (from the latest `workflow-started` row). */
+function activeRunSlice(
+  rows: Array<Record<string, unknown>>,
+  workflow: string,
+): { startIndex: number; run: number; startedRow: Record<string, unknown> | undefined } {
+  let startIndex = 0;
+  let run = 1;
+  let startedRow: Record<string, unknown> | undefined;
+  for (let i = rows.length - 1; i >= 0; i--) {
+    const r = rows[i]!;
+    if (r.type === "workflow-started" && r.workflow === workflow) {
+      startIndex = i;
+      run = typeof r.run === "number" ? r.run : 1;
+      startedRow = r;
+      break;
+    }
+  }
+  return { startIndex, run, startedRow };
+}
+
+/** True when a `test-proof` row's recorded hashes still match the live file on disk under `top`. */
+function isLiveProofMatch(top: string, row: Record<string, unknown>): boolean {
+  const test = typeof row.test === "string" ? row.test : null;
+  const testName = typeof row.testName === "string" ? row.testName : null;
+  if (test === null || testName === null) return false;
+  const abs = resolveContainedPath(top, test);
+  if (abs === null) return false;
+  const buf = fs.readFileSync(abs);
+  const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
+  if (candidateBlock !== null) {
+    return blockHash(buf.toString("utf-8"), testName) === candidateBlock;
+  }
+  const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
+  const candidateFileSha256 =
+    typeof row.candidateFileSha256 === "string" ? row.candidateFileSha256 : null;
+  if (candidateBlob === null && candidateFileSha256 === null) return false;
+  if (candidateBlob !== null && gitBlobSha(buf) !== candidateBlob) return false;
+  if (candidateFileSha256 !== null && sha256Hex(buf) !== candidateFileSha256) return false;
+  return true;
+}
+
+/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
+function isLiveReceiptCandidate(top: string, rec: TestReplayReceiptRow): boolean {
+  if (
+    rec.replay.status === "skipped" &&
+    rec.replay.skipReason === "file-missing" &&
+    rec.candidateBlob === ""
+  ) {
+    return resolveContainedPath(top, rec.test) === null;
+  }
+  return isLiveProofMatch(top, rec);
+}
+
+/** Narrow a raw `status.jsonl` row to `TestReplayReceiptRow` by verifying its required fields. */
+function isTestReplayReceiptRow(row: Record<string, unknown>): row is TestReplayReceiptRow {
+  if (
+    row.type !== "test-replay-receipt" ||
+    typeof row.workflow !== "string" ||
+    typeof row.at !== "string" ||
+    typeof row.run !== "number" ||
+    typeof row.evidenceHash !== "string" ||
+    typeof row.task !== "number" ||
+    typeof row.originTask !== "number" ||
+    typeof row.test !== "string" ||
+    typeof row.testName !== "string" ||
+    typeof row.candidateBlob !== "string" ||
+    typeof row.candidateFileSha256 !== "string" ||
+    (row.candidateBlock !== null && typeof row.candidateBlock !== "string") ||
+    typeof row.testDiff !== "string" ||
+    (row.preFixSha !== null && typeof row.preFixSha !== "string") ||
+    typeof row.candidatePassed !== "boolean"
+  ) {
+    return false;
+  }
+  const orig = row.originalRed;
+  if (
+    typeof orig !== "object" ||
+    orig === null ||
+    Array.isArray(orig) ||
+    !("state" in orig) ||
+    typeof orig.state !== "string" ||
+    !("blob" in orig) ||
+    (orig.blob !== null && typeof orig.blob !== "string") ||
+    !("block" in orig) ||
+    (orig.block !== null && typeof orig.block !== "string")
+  ) {
+    return false;
+  }
+  const replay = row.replay;
+  if (
+    typeof replay !== "object" ||
+    replay === null ||
+    Array.isArray(replay) ||
+    !("status" in replay)
+  ) {
+    return false;
+  }
+  return (
+    replay.status === "red" || replay.status === "rejected-floor" || replay.status === "skipped"
+  );
+}
+
+/** Extract the 64-hex `evidenceHash` values sealed into the trusted header of an active evidence packet. */
+function readPacketEvidenceHashes(packetPath: string): Set<string> | null {
+  if (!fs.existsSync(packetPath)) return null;
+  const content = fs.readFileSync(packetPath, "utf-8");
+  const fenceIdx = content.indexOf("===== BEGIN UNTRUSTED =====");
+  const header = fenceIdx >= 0 ? content.slice(0, fenceIdx) : content;
+  const hashes = new Set<string>();
+  const re = /\|\s*`([0-9a-f]{64})`\s*\|/gi;
+  for (const m of header.matchAll(re)) {
+    if (m[1]) hashes.add(m[1].toLowerCase());
+  }
+  return hashes.size > 0 ? hashes : null;
+}
+
+/**
+ * Trace any `RedTest.from` takeover chain back to the originating task (`originTask`), read the
+ * pre-renumbering `group` recorded on `originTask`'s `build-tests-red` row, locate the
+ * immediately preceding `build-group-start` row, map it through `resolveGroupStartSha`, and
+ * verify `git merge-base --is-ancestor <sha> HEAD`.
+ */
+export function resolveOriginGroupStart(
+  top: string,
+  statusPath: string,
+  rows: Array<Record<string, unknown>>,
+  workflow: string,
+  target: { task: number; test: string; testName: string },
+): { originTask: number; preFixSha: string | null; skipReason?: "no-safe-base" } {
+  const active = activeRunSlice(rows, workflow);
+  const targetTest = normPath(target.test);
+
+  interface RedRecord {
+    entry: RedTest;
+    group: number;
+    rowIndex: number;
+  }
+  const records: RedRecord[] = [];
+  for (let i = active.startIndex; i < rows.length; i++) {
+    const r = rows[i]!;
+    if (
+      r.type !== "step-done" ||
+      r.workflow !== workflow ||
+      r.step !== RED_STEP ||
+      typeof r.group !== "number" ||
+      !Array.isArray(r.tests)
+    )
+      continue;
+    for (const raw of r.tests as RedTest[]) {
+      records.push({
+        entry: { ...raw, test: normPath(raw.test) },
+        group: r.group,
+        rowIndex: i,
+      });
+    }
+  }
+
+  const latestFor = (task: number): RedRecord | undefined => {
+    for (let i = records.length - 1; i >= 0; i--) {
+      const rec = records[i]!;
+      if (
+        rec.entry.task === task &&
+        rec.entry.test === targetTest &&
+        sameTestName(rec.entry.testName, target.testName)
+      ) {
+        return rec;
+      }
+    }
+    return undefined;
+  };
+
+  let originTask = target.task;
+  let current = latestFor(target.task);
+  const visited = new Set<number>([target.task]);
+  while (current !== undefined && typeof current.entry.from === "number") {
+    const nextTask = current.entry.from;
+    if (visited.has(nextTask)) {
+      return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    visited.add(nextTask);
+    originTask = nextTask;
+    const earlier = latestFor(nextTask);
+    if (earlier === undefined) {
+      return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    current = earlier;
+  }
+
+  if (current === undefined) {
+    return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+  }
+
+  // Locate the immediately preceding `build-group-start` row for `current.group`.
+  let startRow: Record<string, unknown> | undefined;
+  for (let i = current.rowIndex - 1; i >= active.startIndex; i--) {
+    const r = rows[i]!;
+    if (
+      r.type === "step-done" &&
+      r.workflow === workflow &&
+      r.step === "build-group-start" &&
+      r.group === current.group &&
+      typeof r.parentSha === "string"
+    ) {
+      startRow = r;
+      break;
+    }
+  }
+  if (startRow === undefined || typeof startRow.parentSha !== "string") {
+    return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+  }
+
+  const mapped = resolveGroupStartSha(statusPath, startRow, startRow.parentSha);
+  if (!/^[0-9a-f]{7,64}$/i.test(mapped)) {
+    return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+  }
+  if (!runGit(top, ["merge-base", "--is-ancestor", mapped, "HEAD"]).ok) {
+    return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+  }
+  return { originTask, preFixSha: mapped, skipReason: undefined };
+}
+
+export interface ClassifyReplaySkipInput {
+  fileExists: boolean;
+  scriptDeclared: boolean;
+  worktreeInstall: boolean;
+  adoptMode: boolean;
+  preFixSha: string | null;
+  tier: string;
+  hasSharedLocalStack: boolean;
+  distinctCheckoutIndex: number;
+  maxDistinctCheckouts: number;
+  test?: string;
+  testName?: string;
+  sharedStackSignal?: string;
+  log?: (line: string) => void;
+}
+
+/**
+ * Deterministic safe-skip classifier with closed `ReplaySkipReason` values and zero opt-out flag.
+ * Returns `null` when the test is eligible for isolated pre-fix replay.
+ */
+export function classifyReplaySkip(
+  input: ClassifyReplaySkipInput,
+): { skipReason: ReplaySkipReason; detail: string } | null {
+  const skip = (skipReason: ReplaySkipReason, detail: string) => {
+    input.log?.(
+      `[bkit-tests] replay skipped ${input.test ?? "test"} (${input.testName ?? "unknown"}): ${skipReason} (${detail})`,
+    );
+    return { skipReason, detail };
+  };
+  if (!input.fileExists) return skip("file-missing", "test file does not exist on disk");
+  if (!input.scriptDeclared)
+    return skip("script-undeclared", `${BKIT_TEST_FILE_SCRIPT} undeclared`);
+  if (!input.worktreeInstall) return skip("worktree-install-off", "worktreeInstall is false");
+  if (input.adoptMode) return skip("adopt-mode", "runtimeWorktrees is false");
+  if (input.preFixSha === null) return skip("no-safe-base", "no safe ancestor groupStartSha");
+  if (input.hasSharedLocalStack && !/^unit$/i.test(input.tier.trim())) {
+    return skip(
+      "shared-stack",
+      input.sharedStackSignal ?? `non-unit tier ${input.tier} with shared local stack`,
+    );
+  }
+  if (input.distinctCheckoutIndex >= input.maxDistinctCheckouts) {
+    return skip(
+      "replay-budget-exceeded",
+      `distinct checkout index ${input.distinctCheckoutIndex} >= cap ${input.maxDistinctCheckouts}`,
+    );
+  }
+  return null;
+}
+
+/**
+ * Mechanical floor for pre-fix replay: only exact `state === "red"` (named test loaded and
+ * failed/errored) passes the floor; every other state is rejected fail-closed.
+ */
+export function evaluateMechanicalFloor(
+  redState: RedState,
+): { status: "red" } | { status: "rejected-floor"; redState: RedState } {
+  if (redState === "red") return { status: "red" };
+  return { status: "rejected-floor", redState };
+}
+
+export interface EvidencePacketItem {
+  task: number;
+  originTask: number;
+  test: string;
+  testName: string;
+  evidenceHash: string;
+  planFailsOn: string;
+  replayStatus: string;
+  candidatePassed: boolean;
+  originalRedState: string;
+  originalFailureMessage?: string;
+  originalFailureDetail?: string;
+  testDiff?: string;
+  replayFailureMessage?: string;
+  replayFailureDetail?: string;
+  skipReason?: ReplaySkipReason;
+  redState?: RedState;
+  preFixSha?: string | null;
+}
+
+const sanitizeFenceToken = (text: string): string =>
+  text.replaceAll(FENCE_OPEN, "<fence-open>").replaceAll(FENCE_CLOSE, "<fence-close>");
+
+const scrubBound = (text: string | undefined, cwd: string, maxChars: number): string => {
+  if (!text) return "";
+  return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
+};
+
+const scrubSingleLine = (text: string | undefined, cwd: string, maxChars: number): string => {
+  if (!text) return "";
+  const collapsed = scrubSecrets(text, cwd).replace(/[\r\n]+/g, " ");
+  return sanitizeFenceToken(collapsed).slice(0, maxChars);
+};
+
+const sanitizeHeadingCode = (text: string, cwd: string, maxChars: number): string =>
+  scrubSingleLine(text, cwd, maxChars).replaceAll("`", "'");
+
+const sanitizeTableCell = (text: string, cwd: string, maxChars: number): string =>
+  sanitizeHeadingCode(text, cwd, maxChars).replaceAll("|", "\\|");
+
+/** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
+function collisionSafeFence(text: string): string {
+  let maxRun = 0;
+  for (const m of text.matchAll(/`+/g)) {
+    if (m[0].length > maxRun) maxRun = m[0].length;
+  }
+  return "`".repeat(Math.max(3, maxRun + 1));
+}
+
+/**
+ * Seal one untrusted-fenced evidence packet covering every unproven test for `@bkit-build-test-proof`.
+ * Wraps all untrusted JUnit output and test diffs in a single canonical untrusted fence.
+ */
+export function sealEvidencePacket(input: {
+  cwd: string;
+  run: number;
+  items: EvidencePacketItem[];
+}): string {
+  const headerLines = [
+    `# Build Unproven Test Evidence (Run ${input.run})`,
+    "",
+    "Trusted engine metadata below; all captured test failures and diffs sit inside the single untrusted fence.",
+    "",
+    "| Task | Origin | Test | Name | Replay | Candidate Passed | evidenceHash |",
+    "| --- | --- | --- | --- | --- | --- | --- |",
+    ...input.items.map((it) => {
# 1665 more lines of .bkit/core/engine/commands/workflow/test-proof.ts not shown

### .bkit/core/engine/commands/workflow/context.ts
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 2c464cdd5..d9717b149 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -50,29 +50,44 @@ import {
   type FlagSpec,
   type RunContext,
 } from "../lib.js";
-import { gitEnv, resolveRepoSlug } from "../../ledgers/telemetry.js";
-import { parseJson } from "../../shared/json.js";
-import { checkedTable } from "../../shared/text.js";
+import {
+  SEARCH_KEEP,
+  cutNotice,
+  gitReadEnv,
+  queryLedger,
+  resolveRepoSlug,
+  type LineDiagnostic,
+} from "../../ledgers/telemetry.js";
+import { parseJson, readTextFile } from "../../shared/json.js";
+import { checkedTable, oneLine } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
+import { briefRow, rowsNamingPlan } from "./ledgers.js";
 import {
   codeSpan,
   derivedTestMatrix,
+  documentationUpdates,
+  isBreakingChangesConfirmed,
+  nextFence,
   parsePlanBlocks,
   rawSpans,
   reuseInventory,
+  sensitiveFileChanges,
   type PlanGroup,
   type PlanTaskBlock,
 } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
+import { runPlanFile } from "./open-decision.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import {
   RED_PROVEN,
   doneTasks,
+  isGitObjectSha,
   planTakeovers,
   redEntries,
   redKey,
@@ -84,34 +99,1531 @@ import {
 /** Exit code: the artifact to clamp is missing, unreadable, or could not be replaced. */
 export const EXIT_ARTIFACT = 4;
 
+export interface CandidateReviewInput {
+  cwd: string;
+  run: number;
+  attempt: number;
+  invocation: string;
+  plan: string;
+  planRevision: string;
+  reviewedRevision: string;
+  currentRevision: string;
+  group: number;
+  mode: "group" | "holistic";
+  requestedScope: "candidate" | "full";
+  status: string;
+  sourceReport: string;
+  artifact: string;
+  destinationReport: string;
+  diff: string;
+}
+
+export interface CandidateObligation {
+  task: number;
+  revision: string;
+  source?: string;
+  reason?: string;
+  group?: number;
+  scope?: string;
+}
+
+export interface CandidateCoverage {
+  run: number;
+  attempt: number;
+  invocation: string;
+  plan: string;
+  planRevision: string;
+  reviewedRevision: string;
+  currentRevision: string;
+  scope: "candidate" | "full";
+  observational: boolean;
+  partial?: boolean;
+  fresh: CandidateObligation[];
+  retained: CandidateObligation[];
+  unresolved: Array<{ task: number; gap: string }>;
+}
+
+export interface CandidateFullReview extends CandidateReviewInput {
+  reason: string;
+  requiredScope: string;
+}
+
+export interface PendingCandidateFullReview {
+  artifact: string;
+  sourceReport: string;
+  group: number | null;
+  mode: "group" | "holistic";
+  input: CandidateFullReview | null;
+  run?: number;
+  plan?: string | null;
+}
+
+function isUntrustedFenceHeader(lines: string[], index: number): boolean {
+  return (
+    lines[index] === FENCE_INSTRUCTION_LINES[0] &&
+    FENCE_INSTRUCTION_LINES.every((expected, offset) => lines[index + offset] === expected) &&
+    lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN
+  );
+}
+
+function untrustedFenceStartLine(lines: string[]): number {
+  const { inCodeFence, untrustedOpen } = classifyCandidateLines(lines);
+  for (let i = 0; i < lines.length; i++) {
+    if (!inCodeFence[i] && isUntrustedFenceHeader(lines, i)) {
+      const openIndex = i + FENCE_INSTRUCTION_LINES.length;
+      if (untrustedOpen[openIndex]) return i;
+    }
+    if (untrustedOpen[i]) return i;
+  }
+  return -1;
+}
+
+const CODE_FENCE_MARK_RE = /^\s*(`{3,}|~{3,})/;
+const CODE_FENCE_CLOSE_RE = /^\s*(`{3,}|~{3,})\s*$/;
+
+interface CandidateLineMasks {
+  inCodeFence: boolean[];
+  inUntrusted: boolean[];
+  untrustedOpen: boolean[];
+  ignored: boolean[];
+}
+
+/** Classify lines inside closed markdown code fences separately from closed untrusted-content fences. */
+function classifyCandidateLines(lines: string[]): CandidateLineMasks {
+  const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
+  const inCodeFence = lines.map(() => false);
+  const inUntrusted = lines.map(() => false);
+  const untrustedOpen = lines.map(() => false);
+  const ignored = lines.map(() => false);
+  for (let index = 0; index < lines.length; index++) {
+    const line = lines[index]!;
+    if (line === FENCE_OPEN) {
+      if (lastUntrustedClose > index) {
+        untrustedOpen[index] = true;
+        for (let k = index; k <= lastUntrustedClose; k++) {
+          inUntrusted[k] = true;
+          ignored[k] = true;
+        }
+        index = lastUntrustedClose;
+      }
+      continue;
+    }
+    const opened = nextFence(line, null);
+    if (opened !== null) {
+      let closeIndex = -1;
+      for (let j = index + 1; j < lines.length; j++) {
+        const candidate = lines[j]!;
+        if (nextFence(candidate, opened) === null) {
+          closeIndex = j;
+          break;
+        }
+        const innerMark = CODE_FENCE_MARK_RE.exec(candidate)?.[1];
+        if (
+          innerMark !== undefined &&
+          innerMark.startsWith(opened) &&
+          !CODE_FENCE_CLOSE_RE.test(candidate)
+        ) {
+          break;
+        }
+      }
+      if (closeIndex > index) {
+        for (let k = index; k <= closeIndex; k++) {
+          inCodeFence[k] = true;
+          ignored[k] = true;
+        }
+        index = closeIndex;
+      }
+    }
+  }
+  return { inCodeFence, inUntrusted, untrustedOpen, ignored };
+}
+
+/** True for lines inside a closed markdown code fence or a closed untrusted-content fence block. */
+function ignoredCandidateLines(lines: string[]): boolean[] {
+  return classifyCandidateLines(lines).ignored;
+}
+
+function candidateHeadingSections(
+  text: string,
+  heading: string,
+): Array<{ start: number; end: number; json: string | null }> {
+  const lines = text.split(/\r?\n/);
+  const { ignored, untrustedOpen } = classifyCandidateLines(lines);
+  const headingRe = new RegExp(`^## ${heading}[ \\t]*$`);
+  const sections: Array<{ start: number; end: number; json: string | null }> = [];
+  for (let i = 0; i < lines.length; i++) {
+    if (ignored[i] || !headingRe.test(lines[i]!)) continue;
+    let end = lines.length;
+    for (let j = i + 1; j < lines.length; j++) {
+      if (
+        (!ignored[j] && (/^## /.test(lines[j]!) || isUntrustedFenceHeader(lines, j))) ||
+        untrustedOpen[j]
+      ) {
+        end = j;
+        break;
+      }
+    }
+    let k = i + 1;
+    while (k < end && lines[k]!.trim() === "") k++;
+    let json: string | null = null;
+    if (k < end && /^\s*```json\s*$/.test(lines[k]!)) {
+      let close = -1;
+      for (let m = k + 1; m < end; m++) {
+        if (/^\s*```\s*$/.test(lines[m]!)) {
+          close = m;
+          break;
+        }
+      }
+      if (close > k) {
+        json = lines.slice(k + 1, close).join("\n");
+      }
+    }
+    sections.push({ start: i, end, json });
+  }
+  return sections;
+}
+
+function hasCandidateHeading(text: string, heading: string): boolean {
+  return candidateHeadingSections(text, heading).length > 0;
+}
+
+function candidateSection(text: string, heading: string): unknown {
+  const sections = candidateHeadingSections(text, heading);
+  if (sections.length !== 1 || sections[0]!.json === null) return null;
+  const parsed = parseJson(sections[0]!.json);
+  return parsed.ok ? parsed.value : null;
+}
+
+function withoutCandidateSection(text: string, heading: string): string {
+  const sections = candidateHeadingSections(text, heading);
+  if (sections.length === 0) return text;
+  const lines = text.split(/\r?\n/);
+  const kept: string[] = [];
+  let cursor = 0;
+  for (const section of sections) {
+    const chunk = lines.slice(cursor, section.start);
+    while (chunk.length > 0 && chunk[chunk.length - 1]!.trim() === "") chunk.pop();
+    if (kept.length > 0 && chunk.length > 0) kept.push("");
+    kept.push(...chunk);
+    cursor = section.end;
+  }
+  const tail = lines.slice(cursor);
+  while (tail.length > 0 && tail[0]!.trim() === "") tail.shift();
+  if (kept.length > 0 && tail.length > 0) kept.push("");
+  kept.push(...tail);
+  return kept.join("\n");
+}
+
+function writeCandidateText(file: string, text: string): void {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  const temporary = fs.mkdtempSync(path.join(path.dirname(file), ".bkit-review-"));
+  try {
+    const problem = replaceFile(file, path.join(temporary, "report"), Buffer.from(text));
+    if (problem !== undefined)
+      throw new CommandError(EXIT_ARTIFACT, `pending full review write failed: ${problem}`);
+    const descriptor = fs.openSync(file, "r");
+    try {
+      fs.fsyncSync(descriptor);
+    } finally {
+      fs.closeSync(descriptor);
+    }
+  } finally {
+    fs.rmdirSync(temporary);
+  }
+}
+
+function openCodeFenceAtEnd(lines: string[]): string | null {
+  let codeFence: string | null = null;
+  for (const line of lines) {
+    codeFence = nextFence(line, codeFence);
+  }
+  return codeFence;
+}
+
+function writeCandidateSection(file: string, text: string, heading: string, value: object): void {
+  const cleaned = withoutCandidateSection(text, heading);
+  const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
+  const cleanedLines = cleaned.split(/\r?\n/);
+  const fenceStart = untrustedFenceStartLine(cleanedLines);
+  if (fenceStart >= 0) {
+    const beforeLines = cleanedLines.slice(0, fenceStart);
+    const openFence = openCodeFenceAtEnd(beforeLines);
+    let before = beforeLines.join("\n").trimEnd();
+    if (openFence !== null) before = `${before}\n${openFence}`;
+    const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
+    writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
+    return;
+  }
+  const openFence = openCodeFenceAtEnd(cleanedLines);
+  let prefix = cleaned.trimEnd();
+  if (openFence !== null) prefix = `${prefix}\n${openFence}`;
+  writeCandidateText(file, `${prefix}\n\n${block}\n`);
+}
+
+const FORBIDDEN_CANDIDATE_PATH_RE =
+  /(?:^|\/)(?:\.env(?:\.|$)|\.envrc(?:\.|$)|bkit-cloud\.md$)|^(?:\.git|harvest)(?:\/|$)/i;
+
+/**
+ * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
+ * and no secret or consumer-data files (`.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`,
+ * `harvest/**`, matched case-insensitively). Returns null on any violation.
+ */
+export function resolveContainedCandidatePath(cwd: string, target: string): string | null {
+  if (!target || target.includes("\0")) return null;
+  let realRoot: string;
+  try {
+    realRoot = fs.realpathSync(cwd);
+  } catch {
+    return null;
+  }
+  let candidate: string;
+  if (path.isAbsolute(target)) {
+    const relFromReal = path.relative(realRoot, target);
+    const relFromCwd = path.relative(path.resolve(cwd), target);
+    if (
+      relFromReal &&
+      relFromReal !== ".." &&
+      !relFromReal.startsWith(`..${path.sep}`) &&
+      !path.isAbsolute(relFromReal)
+    ) {
+      candidate = path.resolve(realRoot, relFromReal);
+    } else if (
+      relFromCwd &&
+      relFromCwd !== ".." &&
+      !relFromCwd.startsWith(`..${path.sep}`) &&
+      !path.isAbsolute(relFromCwd)
+    ) {
+      candidate = path.resolve(realRoot, relFromCwd);
+    } else {
+      return null;
+    }
+  } else {
+    candidate = path.resolve(realRoot, target);
+  }
+  const rel = path.relative(realRoot, candidate);
+  if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return null;
+  const relPosix = rel.split(path.sep).join("/");
+  if (FORBIDDEN_CANDIDATE_PATH_RE.test(relPosix)) return null;
+
+  let cur = realRoot;
+  let deepestExisting = realRoot;
+  for (const part of rel.split(path.sep)) {
+    cur = path.join(cur, part);
+    try {
+      const st = fs.lstatSync(cur);
+      if (st.isSymbolicLink()) return null;
+      deepestExisting = cur;
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code === "ENOENT") break;
+      return null;
+    }
+  }
+  try {
+    const realExisting = fs.realpathSync(deepestExisting);
+    const realRel = path.relative(realRoot, realExisting);
+    if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+      return null;
+    }
+  } catch {
+    return null;
+  }
+  return candidate;
+}
+
+function requireContainedCandidatePath(cwd: string, target: string, label: string): string {
+  const resolved = resolveContainedCandidatePath(cwd, target);
+  if (resolved === null) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `${label} path '${target}' must stay inside the checkout without symlinks or secret files`,
+    );
+  }
+  return resolved;
+}
+
+/** Matches the prompt-permitted leading gap-count line in `## Identified Gaps Log` (same as `steps.ts`). */
+const CANDIDATE_GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
+
+function candidateIdentifiedGaps(text: string): string[] | null {
+  const sections = candidateHeadingSections(text, "Identified Gaps Log");
+  if (sections.length !== 1) return null;
+  const lines = text.split(/\r?\n/);
+  const ignored = ignoredCandidateLines(lines);
+  const section = sections[0]!;
+  const body: string[] = [];
+  let seenFirst = false;
+  for (let i = section.start + 1; i < section.end; i++) {
+    if (ignored[i]) continue;
+    const trimmed = lines[i]!.trim();
+    if (!trimmed) continue;
+    if (!seenFirst) {
+      seenFirst = true;
+      if (CANDIDATE_GAP_COUNT_LINE.test(trimmed.replace(/[*`]/g, "").trim())) continue;
+    }
+    body.push(trimmed);
+  }
+  if (body.length === 0) return [];
+  if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]!)) return [];
+  return body;
+}
+
+function candidateHeaderFailures(text: string): number | null {
+  const header = text.split("<!-- verdict:end -->")[0] ?? "";
+  const match = /^Failures:\s*(\d+)\s*$/m.exec(header);
+  return match ? Number(match[1]) : null;
+}
+
+function gapMatchesLine(line: string, gap: string): boolean {
+  const trimmed = gap.trim();
+  return line === trimmed || line.replace(/^[-*]\s+/, "") === trimmed;
+}
+
+/** Cross-check `unresolved` entries against `## Identified Gaps Log` and header/status `Failures`. */
+export function candidateUnresolvedGapProblems(
+  text: string,
+  unresolved: Array<{ task: number; gap: string }>,
+  statusFailures?: number,
+): string[] {
+  const problems: string[] = [];
+  const logged = candidateIdentifiedGaps(text);
+  if (logged === null) {
+    problems.push("missing or duplicate Identified Gaps Log section");
+  } else {
+    const remaining = [...logged];
+    for (const entry of unresolved) {
+      const trimmed = entry.gap.trim();
+      if (!trimmed) {
+        problems.push(`unresolved coverage gap missing or empty for task ${entry.task}`);
+        continue;
+      }
+      const idx = remaining.findIndex((line) => gapMatchesLine(line, trimmed));
+      if (idx === -1) {
+        problems.push(
+          `unresolved coverage gap absent from Identified Gaps Log for task ${entry.task}`,
+        );
+      } else {
+        remaining.splice(idx, 1);
+      }
+    }
+    if (remaining.length > 0) {
+      problems.push("Identified Gaps Log contains gaps omitted from unresolved coverage");
+    }
+  }
+  const headerFailures = candidateHeaderFailures(text);
+  if (headerFailures === null || headerFailures !== unresolved.length) {
+    problems.push("unresolved coverage gaps contradict report Failures count");
+  }
+  if (statusFailures !== undefined && statusFailures !== unresolved.length) {
+    problems.push("unresolved coverage gaps contradict recorded status Failures count");
+  }
+  return problems;
+}
+
+type SerializedCandidateFullReview = Omit<CandidateFullReview, "cwd">;
+
+function candidateFullIdentity(value: unknown): value is SerializedCandidateFullReview {
+  if (!candidateRecord(value)) return false;
+  for (const field of [
+    "invocation",
+    "plan",
+    "planRevision",
+    "reviewedRevision",
+    "currentRevision",
+    "status",
+    "sourceReport",
+    "artifact",
+    "destinationReport",
+    "diff",
+    "reason",
+  ]) {
+    if (typeof value[field] !== "string" || !value[field]) return false;
+  }
+  return (
+    isGitObjectSha(value.planRevision as string) &&
+    isGitObjectSha(value.reviewedRevision as string) &&
+    isGitObjectSha(value.currentRevision as string) &&
+    typeof value.run === "number" &&
# 1704 more lines of .bkit/core/engine/commands/workflow/context.ts not shown

### .bkit/core/engine/commands/workflow/plans.test.ts
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 53e86e1f0..f193e1b2d 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -3,9 +3,12 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
+import { actionHash } from "../../ledgers/status";
 import { EXIT, runCommand } from "../lib";
+import { sensitiveFileChanges } from "./context";
+import { decisionsCommand } from "./decisions";
 import {
   extractPlanSummary,
   parsePlans,
@@ -13,7 +16,7 @@ import {
   pendingPlanReviews,
   plansCommand,
 } from "./plans";
-import { stampMarker } from "./tracker";
+import { issueClosed, stampMarker, trackerTarget } from "./tracker";
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -121,6 +124,18 @@ The item screen.
 
 const ORGANISED = `${WORKSTREAMS}${PLANS}`;
 
+/** The `questionHash` of a plan review's `Q1`: the text shown, up to its first option or meta line. */
+function planReviewHash(decision: string): string {
+  const lines = decision.split(/\r?\n/);
+  const from = lines.findIndex((l) => l.startsWith("**Q1"));
+  const end = lines.findIndex(
+    (l, i) => i > from && /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/.test(l),
+  );
+  const shown = lines.slice(from, end < 0 ? undefined : end).map((l) => l.trimEnd());
+  while (shown.at(-1) === "") shown.pop();
+  return actionHash(shown.join("\n"));
+}
+
 describe("parseWorkstreams", () => {
   it("reads every WS block under the Suggested Workstreams heading, with its Requires", () => {
     expect(parseWorkstreams(ORGANISED)).toEqual([
@@ -280,6 +295,16 @@ describe("plan review summary and unreviewed listing", () => {
     "",
   ].join("\n");
 
+  const REVIEW_LINE = "**Record your review:** run `bkit plans unreviewed` for the ready command";
+
+  /** A pinned bkit in `root` that prints the words it was run with. */
+  function pinBkit(root: string): string {
+    const bin = path.join(root, "node_modules", ".bin", "bkit");
+    fs.mkdirSync(path.dirname(bin), { recursive: true });
+    fs.writeFileSync(bin, '#!/bin/sh\nprintf \'%s\\n\' "$0" "$@"\n', { mode: 0o755 });
+    return bin;
+  }
+
   function writePlanReviewLog(
     root: string,
     month: string,
@@ -348,13 +373,11 @@ describe("plan review summary and unreviewed listing", () => {
     expect(summary.comment).toContain("oldFlag");
     expect(summary.comment).toContain("build.plan");
     expect(summary.comment).not.toContain("touches `plans.ts` directly");
-    expect(summary.comment).toContain(
-      `bkit decisions apply --by=owner --file="${decisionFile}" --answer=Q1=A`,
-    );
+    expect(summary.comment).toContain(REVIEW_LINE);
     expect(summary.comment.split("\n").length).toBeLessThanOrEqual(20);
 
     const reviewedSummary = extractPlanSummary(planText, { decisionFile, reviewed: true });
-    expect(reviewedSummary.comment).not.toContain("bkit decisions apply --by=owner");
+    expect(reviewedSummary.comment).not.toContain("Record your review");
   });
 
   it("extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked", () => {
@@ -400,6 +423,7 @@ describe("plan review summary and unreviewed listing", () => {
     expect(git("add", "README.md").status).toBe(0);
     expect(git("commit", "-q", "-m", "init").status).toBe(0);
     expect(git("worktree", "add", "-q", "-b", "feat/104", wt).status).toBe(0);
+    const bkit = pinBkit(repo);
 
     // 1. Unreviewed plan in main checkout with hand-ticked [x] boxes and headless assumed row
     fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
@@ -418,7 +442,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -466,7 +490,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:03:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -475,14 +499,17 @@ describe("plan review summary and unreviewed listing", () => {
     const pending = pendingPlanReviews(repo);
     expect(pending.map((p) => p.fid).sort()).toEqual(["101-unreviewed", "104-wt-unreviewed"]);
     for (const item of pending) {
-      expect(item.command).toContain("bkit decisions apply --by=owner");
+      expect(item.command.startsWith(`"${bkit}" decisions apply --by=owner `), item.command).toBe(
+        true,
+      );
       expect(item.command).toContain("--answer=Q1=A");
     }
   });
 
-  it("bkit plans unreviewed prints count and per-plan owner-runnable review commands", async () => {
-    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-unrev-")));
+  it("plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first", async () => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit plans unrev-")));
     dirs.push(dir);
+    const bkit = pinBkit(dir);
     writePlanReviewLog(
       dir,
       "202612",
@@ -494,7 +521,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -512,8 +539,23 @@ describe("plan review summary and unreviewed listing", () => {
     expect(json.count).toBe(1);
     expect(json.plans).toHaveLength(1);
     expect(json.plans[0].fid).toBe("201-pending");
-    expect(json.plans[0].command).toContain("bkit decisions apply --by=owner");
-    expect(json.plans[0].command).toContain("--answer=Q1=A");
+    const command = json.plans[0].command as string;
+    expect(command.startsWith(`"${bkit}" decisions apply --by=owner `), command).toBe(true);
+
+    const ran = spawnSync("/bin/sh", ["-c", command], {
+      cwd: dir,
+      encoding: "utf-8",
+      env: { PATH: "/usr/bin:/bin" },
+    });
+    expect(ran.status, ran.stderr).toBe(0);
+    expect(ran.stdout.trimEnd().split("\n")).toEqual([
+      bkit,
+      "decisions",
+      "apply",
+      "--by=owner",
+      "--file=docs/plans/202612/logs/201-pending/build-decision-1-1.md",
+      "--answer=Q1=A",
+    ]);
   });
 
   it("pendingPlanReviews tolerates malformed status.jsonl lines without throwing", () => {
@@ -532,7 +574,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -560,6 +602,7 @@ describe("plan review summary and unreviewed listing", () => {
     git(["add", "README.md"]);
     git(["commit", "-q", "-m", "init"]);
     git(["worktree", "add", "-q", "-b", "feat/sec-wt", wt]);
+    const bkit = pinBkit(repo);
 
     writePlanReviewLog(
       repo,
@@ -572,7 +615,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -589,7 +632,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -603,13 +646,13 @@ describe("plan review summary and unreviewed listing", () => {
     });
     expect(parsed.status).toBe(0);
     const argv = parsed.stdout.trimEnd().split("\n");
-    expect(argv.slice(0, 4)).toEqual(["bkit", "decisions", "apply", "--by=owner"]);
+    expect(argv.slice(0, 4)).toEqual([bkit, "decisions", "apply", "--by=owner"]);
     expect(argv[5]).toBe("--answer=Q1=A");
     expect(argv[4]).toContain('wt-$(echo PWN)-"q"');
     expect(argv[4]).not.toContain("wt-PWN-");
   });
 
-  it("extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile", () => {
+  it("plans summary points the review line to plans unreviewed", () => {
     const decisionFile = 'docs/plans/202612/logs/909-x/a-$(echo PWN)-`echo BT`-"q".md';
     const summary = extractPlanSummary("## Narrative\n\nShort summary.\n", {
       decisionFile,
@@ -619,27 +662,664 @@ describe("plan review summary and unreviewed listing", () => {
     const recordLine = summary.comment
       .split("\n")
       .find((line) => line.startsWith("**Record your review:**"));
-    expect(recordLine).toBeDefined();
+    expect(recordLine).toBe(REVIEW_LINE);
+    expect(summary.comment).not.toContain("decisions apply");
+    expect(summary.comment).not.toContain(decisionFile);
+  });
+
+  const CI_CHANGE = "- `.github/workflows/ci.yml` — add unit shard";
+  const HOOK_CHANGE = "- `.husky/pre-push` — enforce gate order";
+
+  const sensitivePlan = (changes: string[], ticked = false) =>
+    [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      ...changes,
+      "",
+      "### Human Confirmation",
+      `- [${ticked ? "x" : " "}] **Breaking Changes confirmed**`,
+      "",
+    ].join("\n");
+
+  const planRelOf = (fid: string) => `docs/plans/202612/${fid}-plan.md`;
+  const logRelOf = (fid: string) => `docs/plans/202612/logs/${fid}`;
+  const decisionRelOf = (fid: string, n: number, workflow = "build") =>
+    `${logRelOf(fid)}/${workflow}-decision-${n}-1.md`;
+
+  /** A `PLAN_REVIEW` pause number `n` of `fid` listing `changes`, owner-accepted or unanswered. */
+  function addPause(
+    root: string,
+    fid: string,
+    n: number,
+    changes: string[],
+    opts: { accepted?: boolean; counted?: boolean; workflow?: string; ask?: string } = {},
+  ) {
+    const workflow = opts.workflow ?? "build";
+    const file = decisionRelOf(fid, n, workflow);
+    const at = `2026-12-27T00:0${n}:00Z`;
+    const decision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRelOf(fid)}`,
+      "Pause step: 4",
+      "",
+      `**Q1 — Plan review:** ${opts.ask ?? "The plan is ready to build. Accept it?"}`,
+      ...(changes.length === 0 ? [] : ["**Sensitive-file changes:**", ...changes]),
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const logDir = path.join(root, logRelOf(fid));
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(path.join(root, file), decision);
+    const rows: object[] =
+      opts.counted === false ? [] : [{ type: "decision-counts", workflow, file, at }];
+    if (n === 1) rows.unshift({ type: "workflow-started", workflow, at, plan: planRelOf(fid) });
+    if (opts.accepted)
+      rows.push({
+        type: "decision-answer",
+        workflow,
+        file,
+        q: 1,
+        answer: "Accept — owner approved",
+        by: "owner",
+        questionHash: planReviewHash(decision),
+        assumed: false,
+        at,
+      });
+    fs.appendFileSync(
+      path.join(logDir, "status.jsonl"),
+      rows.map((row) => `${JSON.stringify(row)}\n`).join(""),
+    );
+  }
+
+  function reviewRepo(prefix: string): string {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(repo);
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo }).status).toBe(0);
+    pinBkit(repo);
+    fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
+    return repo;
+  }
 
-    const fenceMatch = /^\*\*Record your review:\*\* (`{2,})(.+)\1$/.exec(recordLine!);
-    expect(fenceMatch).not.toBeNull();
-    const cmd = fenceMatch![2]!.trim();
+  async function plansJson(repo: string, argv: string[]) {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(["plans", ...argv, "--json"], [plansCommand], {
+      classicVerbs: new Set(),
+      cwd: repo,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    expect(code, err.join("")).toBe(EXIT.OK);
+    return JSON.parse(out.join("")) as {
+      count: number;
+      plans: { fid: string; decisionFile: string; worktree: string | null; command: string }[];
+      reviewed: boolean;
+    };
+  }
+
+  const unreviewed = (repo: string) => plansJson(repo, ["unreviewed"]);
 
-    const parsed = spawnSync("sh", ["-c", `set -- ${cmd}; printf '%s\\n' "$@"`], {
+  const summaryReviewed = async (repo: string, fid: string) =>
+    (
+      await plansJson(repo, [
+        "summary",
+        `--plan=${planRelOf(fid)}`,
+        `--status=${logRelOf(fid)}/status.jsonl`,
+      ])
+    ).reviewed;
+
+  it("plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved", async () => {
+    const repo = reviewRepo("bkit-plans-newer-");
+    const fid = "501-wider";
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    expect((await unreviewed(repo)).count).toBe(0);
+
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
+    addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.decisionFile).toBe(decisionRelOf(fid, 2));
+    expect(listed.plans[0]!.command).toContain(`--file="${decisionRelOf(fid, 2)}"`);
+
+    const printed = spawnSync("/bin/sh", ["-c", listed.plans[0]!.command], {
+      cwd: repo,
       encoding: "utf-8",
     });
-    expect(parsed.status).toBe(0);
-    const argv = parsed.stdout.trimEnd().split("\n");
-    expect(argv).toEqual([
-      "bkit",
-      "decisions",
-      "apply",
-      "--by=owner",
-      `--file=${decisionFile}`,
-      "--answer=Q1=A",
+    expect(printed.status, printed.stderr).toBe(0);
+    const err: string[] = [];
+    const recorded = await runCommand(
+      printed.stdout.trimEnd().split("\n").slice(1),
+      [decisionsCommand],
+      { classicVerbs: new Set(), cwd: repo, io: { stdout: () => {}, stderr: (t) => err.push(t) } },
+    );
+    expect(recorded, err.join("")).toBe(EXIT.OK);
+    expect((await unreviewed(repo)).count).toBe(0);
+  });
+
+  it("plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable", async () => {
+    const repo = reviewRepo("bkit-plans-noplan-");
+    // 501: no plan file at all. 502: a folder stands where the plan file should be.
+    fs.mkdirSync(path.join(repo, planRelOf("502-unreadable")));
+    for (const fid of ["501-missing", "502-unreadable"]) {
+      addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+      addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
+    }
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(2);
+    expect(listed.plans.map((p) => p.decisionFile)).toEqual([
+      decisionRelOf("501-missing", 2),
+      decisionRelOf("502-unreadable", 2),
     ]);
   });
 
+  it("plans unreviewed counts a confirmed box in the plan as plans summary does", async () => {
+    const repo = reviewRepo("bkit-plans-box-");
+    const fid = "501-box";
+    const changes = [CI_CHANGE, HOOK_CHANGE];
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes));
+    addPause(repo, fid, 1, [], { accepted: true });
+    addPause(repo, fid, 2, changes);
+
+    expect(await summaryReviewed(repo, fid)).toBe(false);
+    expect((await unreviewed(repo)).count).toBe(1);
+
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
+    expect(await summaryReviewed(repo, fid)).toBe(true);
+    expect((await unreviewed(repo)).count).toBe(0);
+  });
+
+  it("an owner Accept in one checkout does not hide the wider plan that waits in another", async () => {
+    const repo = reviewRepo("bkit-plans-two-");
+    const wt = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-two-wt-"))),
+      "wt",
+    );
+    dirs.push(path.dirname(wt));
+    const commit = spawnSync(
+      "git",
+      [
+        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+      ],
+      { cwd: repo },
+    );
+    expect(commit.status).toBe(0);
+    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
+    expect(added.status).toBe(0);
+    const fid = "501-two";
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
+    addPause(wt, fid, 1, [CI_CHANGE, HOOK_CHANGE]);
+
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.worktree).toBe(wt);
+    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
+  });
+
+  it("plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question", async () => {
+    const repo = reviewRepo("bkit-plans-same-");
+    const wt = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-same-wt-"))),
+      "wt",
+    );
+    dirs.push(path.dirname(wt));
+    const commit = spawnSync(
+      "git",
+      [
+        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+      ],
+      { cwd: repo },
+    );
+    expect(commit.status).toBe(0);
+    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
+    expect(added.status).toBe(0);
+    const fid = "501-same";
+    const changes = [CI_CHANGE, HOOK_CHANGE];
+    // Main checkout: the box is ticked and the owner accepted a question that lists one file.
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    // Worktree: the same question waits beside the unticked plan.
+    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan(changes));
+    addPause(wt, fid, 1, [CI_CHANGE]);
+
+    expect((await unreviewed(repo)).count).toBe(0);
+
+    // Same file name, another question text: it still waits for the owner.
+    addPause(wt, fid, 1, changes);
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.worktree).toBe(wt);
+    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
+  });
+
+  /** One linked worktree of `repo` for each name, in the order `git worktree list` prints them. */
+  function linkedWorktrees(repo: string, prefix: string, names: string[]): string[] {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(base);
+    const git = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: repo, encoding: "utf-8" });
+      expect(res.status, res.stderr).toBe(0);
+    };
+    git(
+      ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+      ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+    );
+    return names.map((name) => {
+      const wt = path.join(base, name);
+      git("worktree", "add", "-q", "-b", `feat/${name}`, wt);
+      fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+      return wt;
+    });
+  }
+
+  it("plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one", async () => {
+    const repo = reviewRepo("bkit-plans-later-");
+    const [wt] = linkedWorktrees(repo, "bkit-plans-later-wt-", ["wt"]) as [string];
+    const fid = "501-later";
+    for (const root of [repo, wt])
+      fs.writeFileSync(path.join(root, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    addPause(wt, fid, 1, [CI_CHANGE]);
+    addPause(wt, fid, 2, [CI_CHANGE]);
# 1626 more lines of .bkit/core/engine/commands/workflow/plans.test.ts not shown

### .bkit/core/engine/commands/workflow/steps.test.ts
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index efe060132..224b298d0 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1,9 +1,10 @@
 import { spawnSync } from "node:child_process";
+import * as childProcess from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
 
 import { appendFrictionRow, frictionRow } from "../../ledgers/journal";
 import { DEFERRAL_WRITERS, KIND_WRITERS } from "../../ledgers/telemetry";
@@ -27,6 +28,11 @@ import {
   stepsCommand,
 } from "./steps";
 import { blockHash, runPlanPath } from "./tests";
+import { preparePlanTick } from "./tasks";
+
+vi.mock("node:child_process", { spy: true });
+const originalChildProcess =
+  await vi.importActual<typeof import("node:child_process")>("node:child_process");
 
 /** A scratch root the engine's package-root lookup answers with, or null for the real one. */
 const pkgRootOverride = vi.hoisted(() => ({ dir: null as string | null }));
@@ -62,6 +68,524 @@ vi.mock("node:url", async (importOriginal) => {
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 
+function assertDecisionPreparationRefused(
+  cwd: string,
+  escaped: string,
+  target: string,
+  error: string,
+) {
+  expect(error).toContain("unknown flag --decision");
+  expect(() =>
+    preparePlanTick({ cwd, planArg: "plan.md", group: 1, decisionArg: escaped }),
+  ).toThrowError(expect.objectContaining({ code: 2 }));
+  const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+  expect(reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target)).toEqual(
+    [],
+  );
+}
+
+async function finishContainmentMatrix() {
+  for (const step of ["build-plan-verify", "build-plan-verify-holistic"]) {
+    const cwd = repo();
+    const outside = repo();
+    const body =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+    const decision = `Status: DECIDED\nQuestion: VERIFY_GAPS\nFrom: ${step.endsWith("holistic") ? "holistic" : "verify"}\nGroup: 1\n`;
+    write(
+      cwd,
+      "logs/verify-1.md",
+      `Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\n${step.endsWith("holistic") ? "Holistic" : "Group 1"}\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n`,
+    );
+    for (const root of [cwd, outside]) {
+      write(root, "plan.md", body);
+      write(root, "green.md", green);
+      write(root, "decision.md", decision);
+    }
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    fs.symlinkSync(outside, path.join(cwd, "parent"));
+    for (const flag of ["plan", "green", "decision"])
+      fs.symlinkSync(path.join(outside, `${flag}.md`), path.join(cwd, `link-${flag}.md`));
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "fixture");
+    const args = [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      `--step=${step}`,
+      "--group=1",
+      `--attempt-of=${step}:next`,
+      "--agent=bkit-build-plan-verify",
+      "--artifact=logs/verify-1.md",
+      "--message=chore(1-x): verify",
+    ];
+    for (const flag of ["plan", "green", "decision"]) {
+      const target = path.join(outside, `${flag}.md`);
+      for (const escaped of [
+        path.relative(cwd, target),
+        target,
+        `link-${flag}.md`,
+        `parent/${flag}.md`,
+      ]) {
+        const head = git(cwd, "rev-parse", "HEAD");
+        const status = git(cwd, "status", "--porcelain");
+        const index = git(cwd, "write-tree");
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          ...args,
+          `--plan=${flag === "plan" ? escaped : "plan.md"}`,
+          ...(flag === "plan" ? [] : [`--${flag}=${escaped}`]),
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${step} ${flag} ${escaped}: ${result.err}`).toBe(2);
+        if (flag === "decision") {
+          assertDecisionPreparationRefused(cwd, escaped, target, result.err);
+        }
+        expect(
+          reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target),
+        ).toEqual([]);
+        expect(fs.readFileSync(target, "utf8")).toBe(
+          flag === "plan" ? body : flag === "green" ? green : decision,
+        );
+        expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf8")).toBe(body);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+        expect(git(cwd, "status", "--porcelain")).toBe(status);
+        expect(git(cwd, "write-tree")).toBe(index);
+        expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+      }
+    }
+    const positive = await run(cwd, [
+      ...args,
+      `--plan=${path.join(cwd, "plan.md")}`,
+      `--green=${path.join(cwd, "green.md")}`,
+    ]);
+    expect(positive.code, positive.err).toBe(0);
+  }
+}
+it("steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd", async () => {
+  await expect(finishContainmentMatrix()).resolves.toBeUndefined();
+});
+
+it("steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-plan-"));
+  try {
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(
+      outsidePlan,
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Challenge round 2 findings\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n",
+    );
+    const traversal = path.relative(cwd, outsidePlan);
+    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
+    write(
+      cwd,
+      "logs/tests.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nNo behavior tests are required for the documentation task.\n",
+    );
+    write(
+      cwd,
+      "logs/tasks.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
+    );
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));
+
+    for (const item of [
+      { step: "build-plan-tests", agent: "bkit-build-plan-tests", artifact: "logs/tests.md" },
+      { step: "build-plan-tasks", agent: "bkit-build-plan-tasks", artifact: "logs/tasks.md" },
+    ]) {
+      for (const [planArg, target] of [
+        [traversal, outsideReal],
+        ["link-plan.md", outsideReal],
+        [".git/HEAD", gitHeadReal],
+      ] as const) {
+        const statusFile = `logs/status-${item.step}.jsonl`;
+        fs.rmSync(path.join(cwd, statusFile), { force: true });
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          "steps",
+          "finish",
+          `--file=${statusFile}`,
+          "--workflow=build",
+          `--step=${item.step}`,
+          `--agent=${item.agent}`,
+          `--artifact=${item.artifact}`,
+          `--plan=${planArg}`,
+          "--group=1",
+          "--attempt=1",
+          "--commit=none",
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
+        expect(readsMatchingTarget(reads, target)).toEqual([]);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
+      }
+
+      // Also guard the runPlanPath(file) fallback when --plan is omitted and workflow-started points outside cwd.
+      const fallbackStatus = `logs/status-fallback-${item.step}.jsonl`;
+      write(
+        cwd,
+        fallbackStatus,
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-01T00:00:00Z",
+          plan: traversal,
+        }) + "\n",
+      );
+      vi.mocked(fs.readFileSync).mockClear();
+      await run(cwd, [
+        "steps",
+        "finish",
+        `--file=${fallbackStatus}`,
+        "--workflow=build",
+        `--step=${item.step}`,
+        `--agent=${item.agent}`,
+        `--artifact=${item.artifact}`,
+        "--group=1",
+        "--attempt=1",
+        "--commit=none",
+      ]);
+      const fallbackReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+      expect(readsMatchingTarget(fallbackReads, outsideReal)).toEqual([]);
+    }
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
+const readsMatchingTarget = (reads: string[], target: string) =>
+  reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);
+
+it("steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-runplan-"));
+  try {
+    const planBody =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const taskArtifact =
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n";
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(outsidePlan, planBody);
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
+    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
+    const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
+    write(
+      cwd,
+      statusFile,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    write(cwd, "logs/tasks.md", taskArtifact);
+    git(cwd, "add", "logs/tasks.md");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    vi.mocked(fs.readFileSync).mockClear();
+    await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusFile}`,
+      "--workflow=build",
+      "--step=build-plan-tasks",
+      "--agent=bkit-build-plan-tasks",
+      "--artifact=logs/tasks.md",
+      "--group=1",
+      "--attempt=1",
+      "--commit=none",
+    ]);
+    const symlinkReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+    expect(readsMatchingTarget(symlinkReads, outsideReal)).toEqual([]);
+
+    // Outside-checkout runPlanPath: logs/status.jsonl resolves runPlanPath to ../logs-plan.md.
+    const nestedRepo = path.join(outside, "repo");
+    fs.mkdirSync(nestedRepo, { recursive: true });
+    git(nestedRepo, "init", "-q");
+    git(nestedRepo, "config", "user.name", "test");
+    git(nestedRepo, "config", "user.email", "test@example.invalid");
+    const parentPlan = path.join(outside, "logs-plan.md");
+    fs.writeFileSync(parentPlan, planBody);
+    write(
+      nestedRepo,
+      "logs/status.jsonl",
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    write(nestedRepo, "logs/tasks.md", taskArtifact);
+    git(nestedRepo, "add", "logs/tasks.md");
+    git(nestedRepo, "commit", "-qm", "fixture");
+
+    const parentPlanReal = fs.realpathSync(parentPlan);
+    vi.mocked(fs.readFileSync).mockClear();
+    await run(nestedRepo, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-tasks",
+      "--agent=bkit-build-plan-tasks",
+      "--artifact=logs/tasks.md",
+      "--group=1",
+      "--attempt=1",
+      "--commit=none",
+    ]);
+    const parentReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+    expect(readsMatchingTarget(parentReads, parentPlanReal)).toEqual([]);
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
+it("steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-codesteps-"));
+  try {
+    const planBody =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(outsidePlan, planBody);
+    const traversal = path.relative(cwd, outsidePlan);
+    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
+    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
+    write(
+      cwd,
+      "logs/tasks.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
+    );
+    write(
+      cwd,
+      "logs/remediate.md",
+      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
+    );
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    git(cwd, "add", "logs/tasks.md", "logs/remediate.md", "package.json");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const nested = path.join(cwd, ".worktrees/child");
+    git(cwd, "worktree", "add", "-q", "-b", "feat/child-codesteps", nested);
+    const nestedPlan = path.join(nested, "plan.md");
+    fs.writeFileSync(nestedPlan, planBody);
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));
+    const nestedReal = fs.realpathSync(nestedPlan);
+
+    // 1. All CODE_STEPS without --plan must not read an escaping symlink at runPlanPath(statusAbs).
+    const codeSteps = [
+      {
+        step: "build-plan-tasks",
+        agent: "bkit-build-plan-tasks",
+        artifact: "logs/tasks.md",
+        flags: ["--group=1"],
+      },
+      {
+        step: "build-plan-gaps-remediate",
+        agent: "bkit-build-plan-gaps-remediate",
+        artifact: "logs/remediate.md",
+        flags: ["--group=1"],
+      },
+      {
+        step: "build-plan-gaps-remediate-holistic",
+        agent: "bkit-build-plan-gaps-remediate",
+        artifact: "logs/remediate.md",
+        flags: [],
+      },
+    ];
+    for (const item of codeSteps) {
+      const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
+      write(
+        cwd,
+        statusFile,
+        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+      );
+      vi.mocked(fs.readFileSync).mockClear();
+      await run(cwd, [
+        "steps",
+        "finish",
+        `--file=${statusFile}`,
+        "--workflow=build",
+        `--step=${item.step}`,
+        `--agent=${item.agent}`,
+        `--artifact=${item.artifact}`,
+        "--attempt=1",
+        "--commit=none",
+        ...item.flags,
+      ]);
+      const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+      expect(readsMatchingTarget(reads, outsideReal), `${item.step} runPlanPath symlink`).toEqual(
+        [],
+      );
+    }
+
+    // 2. Explicit uncontained --plan on gaps-remediate steps must exit 2 before bkit:generate and file reads.
+    for (const item of codeSteps.slice(1)) {
+      for (const [planArg, target] of [
+        [traversal, outsideReal],
+        ["link-plan.md", outsideReal],
+        [".git/HEAD", gitHeadReal],
+        [".worktrees/child/plan.md", nestedReal],
+      ] as const) {
+        const statusFile = `logs/status-${item.step}.jsonl`;
+        fs.rmSync(path.join(cwd, statusFile), { force: true });
+        fs.rmSync(path.join(cwd, "generated-marker"), { force: true });
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          "steps",
+          "finish",
+          `--file=${statusFile}`,
+          "--workflow=build",
+          `--step=${item.step}`,
+          `--agent=${item.agent}`,
+          `--artifact=${item.artifact}`,
+          `--plan=${planArg}`,
+          "--attempt=1",
+          "--commit=none",
+          ...item.flags,
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
+        expect(readsMatchingTarget(reads, target)).toEqual([]);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
+      }
+    }
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
+it("steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout", async () => {
+  const cwd = repo();
+  const body =
+    "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  write(
+    cwd,
+    "logs/verify-1.md",
+    "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\nGroup 1\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n",
+  );
+  write(cwd, "plan.md", body);
+  write(cwd, "green.md", green);
+  write(
+    cwd,
+    "package.json",
+    JSON.stringify({
+      scripts: {
+        "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+      },
+    }),
+  );
+  git(cwd, "add", "-A");
+  git(cwd, "commit", "-qm", "fixture");
+
+  const nested = path.join(cwd, ".worktrees/child");
+  git(cwd, "worktree", "add", "-q", "-b", "feat/child", nested);
+  const nestedPlan = path.join(nested, "plan.md");
+  const nestedGreen = path.join(nested, "green.md");
+  const baseArgs = [
+    "steps",
+    "finish",
+    "--file=logs/status.jsonl",
+    "--workflow=build",
+    "--step=build-plan-verify",
+    "--group=1",
+    "--attempt-of=build-plan-verify:next",
+    "--agent=bkit-build-plan-verify",
+    "--artifact=logs/verify-1.md",
+    "--message=chore(1-x): verify",
+  ];
+
+  for (const [extra, target] of [
+    [["--plan=.worktrees/child/plan.md", "--green=green.md"], nestedPlan],
+    [["--plan=plan.md", "--green=.worktrees/child/green.md"], nestedGreen],
+    [["--plan=.git/HEAD", "--green=green.md"], path.join(cwd, ".git/HEAD")],
+  ] as const) {
+    const head = git(cwd, "rev-parse", "HEAD");
+    const status = git(cwd, "status", "--porcelain");
+    const index = git(cwd, "write-tree");
+    vi.mocked(fs.readFileSync).mockClear();
+    const result = await run(cwd, [...baseArgs, ...extra]);
+    const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
# 1449 more lines of .bkit/core/engine/commands/workflow/steps.test.ts not shown

### dist/commands/workflow/context.js
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 307058107..a005b0a6d 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -32,45 +32,1286 @@ import { UNAVAILABLE_RELPATH, extractContextFetchProvisionRecipes, renderCloudCo
 import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
 import { lastRun, validateCiSelection } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, outboxRel, outboxRoot, } from "../lib.js";
-import { gitEnv, resolveRepoSlug } from "../../ledgers/telemetry.js";
-import { parseJson } from "../../shared/json.js";
-import { checkedTable } from "../../shared/text.js";
+import { SEARCH_KEEP, cutNotice, gitReadEnv, queryLedger, resolveRepoSlug, } from "../../ledgers/telemetry.js";
+import { parseJson, readTextFile } from "../../shared/json.js";
+import { checkedTable, oneLine } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
-import { codeSpan, derivedTestMatrix, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
+import { briefRow, rowsNamingPlan } from "./ledgers.js";
+import { codeSpan, derivedTestMatrix, documentationUpdates, isBreakingChangesConfirmed, nextFence, parsePlanBlocks, rawSpans, reuseInventory, sensitiveFileChanges, } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
+import { runPlanFile } from "./open-decision.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
-import { RED_PROVEN, doneTasks, planTakeovers, redEntries, redKey, testBlock, testSpan, } from "./tests.js";
+import { RED_PROVEN, doneTasks, isGitObjectSha, planTakeovers, redEntries, redKey, testBlock, testSpan, } from "./tests.js";
 /** Exit code: the artifact to clamp is missing, unreadable, or could not be replaced. */
 export const EXIT_ARTIFACT = 4;
+function isUntrustedFenceHeader(lines, index) {
+    return (lines[index] === FENCE_INSTRUCTION_LINES[0] &&
+        FENCE_INSTRUCTION_LINES.every((expected, offset) => lines[index + offset] === expected) &&
+        lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN);
+}
+function untrustedFenceStartLine(lines) {
+    const { inCodeFence, untrustedOpen } = classifyCandidateLines(lines);
+    for (let i = 0; i < lines.length; i++) {
+        if (!inCodeFence[i] && isUntrustedFenceHeader(lines, i)) {
+            const openIndex = i + FENCE_INSTRUCTION_LINES.length;
+            if (untrustedOpen[openIndex])
+                return i;
+        }
+        if (untrustedOpen[i])
+            return i;
+    }
+    return -1;
+}
+const CODE_FENCE_MARK_RE = /^\s*(`{3,}|~{3,})/;
+const CODE_FENCE_CLOSE_RE = /^\s*(`{3,}|~{3,})\s*$/;
+/** Classify lines inside closed markdown code fences separately from closed untrusted-content fences. */
+function classifyCandidateLines(lines) {
+    const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
+    const inCodeFence = lines.map(() => false);
+    const inUntrusted = lines.map(() => false);
+    const untrustedOpen = lines.map(() => false);
+    const ignored = lines.map(() => false);
+    for (let index = 0; index < lines.length; index++) {
+        const line = lines[index];
+        if (line === FENCE_OPEN) {
+            if (lastUntrustedClose > index) {
+                untrustedOpen[index] = true;
+                for (let k = index; k <= lastUntrustedClose; k++) {
+                    inUntrusted[k] = true;
+                    ignored[k] = true;
+                }
+                index = lastUntrustedClose;
+            }
+            continue;
+        }
+        const opened = nextFence(line, null);
+        if (opened !== null) {
+            let closeIndex = -1;
+            for (let j = index + 1; j < lines.length; j++) {
+                const candidate = lines[j];
+                if (nextFence(candidate, opened) === null) {
+                    closeIndex = j;
+                    break;
+                }
+                const innerMark = CODE_FENCE_MARK_RE.exec(candidate)?.[1];
+                if (innerMark !== undefined &&
+                    innerMark.startsWith(opened) &&
+                    !CODE_FENCE_CLOSE_RE.test(candidate)) {
+                    break;
+                }
+            }
+            if (closeIndex > index) {
+                for (let k = index; k <= closeIndex; k++) {
+                    inCodeFence[k] = true;
+                    ignored[k] = true;
+                }
+                index = closeIndex;
+            }
+        }
+    }
+    return { inCodeFence, inUntrusted, untrustedOpen, ignored };
+}
+/** True for lines inside a closed markdown code fence or a closed untrusted-content fence block. */
+function ignoredCandidateLines(lines) {
+    return classifyCandidateLines(lines).ignored;
+}
+function candidateHeadingSections(text, heading) {
+    const lines = text.split(/\r?\n/);
+    const { ignored, untrustedOpen } = classifyCandidateLines(lines);
+    const headingRe = new RegExp(`^## ${heading}[ \\t]*$`);
+    const sections = [];
+    for (let i = 0; i < lines.length; i++) {
+        if (ignored[i] || !headingRe.test(lines[i]))
+            continue;
+        let end = lines.length;
+        for (let j = i + 1; j < lines.length; j++) {
+            if ((!ignored[j] && (/^## /.test(lines[j]) || isUntrustedFenceHeader(lines, j))) ||
+                untrustedOpen[j]) {
+                end = j;
+                break;
+            }
+        }
+        let k = i + 1;
+        while (k < end && lines[k].trim() === "")
+            k++;
+        let json = null;
+        if (k < end && /^\s*```json\s*$/.test(lines[k])) {
+            let close = -1;
+            for (let m = k + 1; m < end; m++) {
+                if (/^\s*```\s*$/.test(lines[m])) {
+                    close = m;
+                    break;
+                }
+            }
+            if (close > k) {
+                json = lines.slice(k + 1, close).join("\n");
+            }
+        }
+        sections.push({ start: i, end, json });
+    }
+    return sections;
+}
+function hasCandidateHeading(text, heading) {
+    return candidateHeadingSections(text, heading).length > 0;
+}
+function candidateSection(text, heading) {
+    const sections = candidateHeadingSections(text, heading);
+    if (sections.length !== 1 || sections[0].json === null)
+        return null;
+    const parsed = parseJson(sections[0].json);
+    return parsed.ok ? parsed.value : null;
+}
+function withoutCandidateSection(text, heading) {
+    const sections = candidateHeadingSections(text, heading);
+    if (sections.length === 0)
+        return text;
+    const lines = text.split(/\r?\n/);
+    const kept = [];
+    let cursor = 0;
+    for (const section of sections) {
+        const chunk = lines.slice(cursor, section.start);
+        while (chunk.length > 0 && chunk[chunk.length - 1].trim() === "")
+            chunk.pop();
+        if (kept.length > 0 && chunk.length > 0)
+            kept.push("");
+        kept.push(...chunk);
+        cursor = section.end;
+    }
+    const tail = lines.slice(cursor);
+    while (tail.length > 0 && tail[0].trim() === "")
+        tail.shift();
+    if (kept.length > 0 && tail.length > 0)
+        kept.push("");
+    kept.push(...tail);
+    return kept.join("\n");
+}
+function writeCandidateText(file, text) {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const temporary = fs.mkdtempSync(path.join(path.dirname(file), ".bkit-review-"));
+    try {
+        const problem = replaceFile(file, path.join(temporary, "report"), Buffer.from(text));
+        if (problem !== undefined)
+            throw new CommandError(EXIT_ARTIFACT, `pending full review write failed: ${problem}`);
+        const descriptor = fs.openSync(file, "r");
+        try {
+            fs.fsyncSync(descriptor);
+        }
+        finally {
+            fs.closeSync(descriptor);
+        }
+    }
+    finally {
+        fs.rmdirSync(temporary);
+    }
+}
+function openCodeFenceAtEnd(lines) {
+    let codeFence = null;
+    for (const line of lines) {
+        codeFence = nextFence(line, codeFence);
+    }
+    return codeFence;
+}
+function writeCandidateSection(file, text, heading, value) {
+    const cleaned = withoutCandidateSection(text, heading);
+    const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
+    const cleanedLines = cleaned.split(/\r?\n/);
+    const fenceStart = untrustedFenceStartLine(cleanedLines);
+    if (fenceStart >= 0) {
+        const beforeLines = cleanedLines.slice(0, fenceStart);
+        const openFence = openCodeFenceAtEnd(beforeLines);
+        let before = beforeLines.join("\n").trimEnd();
+        if (openFence !== null)
+            before = `${before}\n${openFence}`;
+        const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
+        writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
+        return;
+    }
+    const openFence = openCodeFenceAtEnd(cleanedLines);
+    let prefix = cleaned.trimEnd();
+    if (openFence !== null)
+        prefix = `${prefix}\n${openFence}`;
+    writeCandidateText(file, `${prefix}\n\n${block}\n`);
+}
+const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|\.envrc(?:\.|$)|bkit-cloud\.md$)|^(?:\.git|harvest)(?:\/|$)/i;
+/**
+ * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
+ * and no secret or consumer-data files (`.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`,
+ * `harvest/**`, matched case-insensitively). Returns null on any violation.
+ */
+export function resolveContainedCandidatePath(cwd, target) {
+    if (!target || target.includes("\0"))
+        return null;
+    let realRoot;
+    try {
+        realRoot = fs.realpathSync(cwd);
+    }
+    catch {
+        return null;
+    }
+    let candidate;
+    if (path.isAbsolute(target)) {
+        const relFromReal = path.relative(realRoot, target);
+        const relFromCwd = path.relative(path.resolve(cwd), target);
+        if (relFromReal &&
+            relFromReal !== ".." &&
+            !relFromReal.startsWith(`..${path.sep}`) &&
+            !path.isAbsolute(relFromReal)) {
+            candidate = path.resolve(realRoot, relFromReal);
+        }
+        else if (relFromCwd &&
+            relFromCwd !== ".." &&
+            !relFromCwd.startsWith(`..${path.sep}`) &&
+            !path.isAbsolute(relFromCwd)) {
+            candidate = path.resolve(realRoot, relFromCwd);
+        }
+        else {
+            return null;
+        }
+    }
+    else {
+        candidate = path.resolve(realRoot, target);
+    }
+    const rel = path.relative(realRoot, candidate);
+    if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+        return null;
+    const relPosix = rel.split(path.sep).join("/");
+    if (FORBIDDEN_CANDIDATE_PATH_RE.test(relPosix))
+        return null;
+    let cur = realRoot;
+    let deepestExisting = realRoot;
+    for (const part of rel.split(path.sep)) {
+        cur = path.join(cur, part);
+        try {
+            const st = fs.lstatSync(cur);
+            if (st.isSymbolicLink())
+                return null;
+            deepestExisting = cur;
+        }
+        catch (err) {
+            if (err.code === "ENOENT")
+                break;
+            return null;
+        }
+    }
+    try {
+        const realExisting = fs.realpathSync(deepestExisting);
+        const realRel = path.relative(realRoot, realExisting);
+        if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+            return null;
+        }
+    }
+    catch {
+        return null;
+    }
+    return candidate;
+}
+function requireContainedCandidatePath(cwd, target, label) {
+    const resolved = resolveContainedCandidatePath(cwd, target);
+    if (resolved === null) {
+        throw new CommandError(EXIT.USAGE, `${label} path '${target}' must stay inside the checkout without symlinks or secret files`);
+    }
+    return resolved;
+}
+/** Matches the prompt-permitted leading gap-count line in `## Identified Gaps Log` (same as `steps.ts`). */
+const CANDIDATE_GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;
+function candidateIdentifiedGaps(text) {
+    const sections = candidateHeadingSections(text, "Identified Gaps Log");
+    if (sections.length !== 1)
+        return null;
+    const lines = text.split(/\r?\n/);
+    const ignored = ignoredCandidateLines(lines);
+    const section = sections[0];
+    const body = [];
+    let seenFirst = false;
+    for (let i = section.start + 1; i < section.end; i++) {
+        if (ignored[i])
+            continue;
+        const trimmed = lines[i].trim();
+        if (!trimmed)
+            continue;
+        if (!seenFirst) {
+            seenFirst = true;
+            if (CANDIDATE_GAP_COUNT_LINE.test(trimmed.replace(/[*`]/g, "").trim()))
+                continue;
+        }
+        body.push(trimmed);
+    }
+    if (body.length === 0)
+        return [];
+    if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]))
+        return [];
+    return body;
+}
+function candidateHeaderFailures(text) {
+    const header = text.split("<!-- verdict:end -->")[0] ?? "";
+    const match = /^Failures:\s*(\d+)\s*$/m.exec(header);
+    return match ? Number(match[1]) : null;
+}
+function gapMatchesLine(line, gap) {
+    const trimmed = gap.trim();
+    return line === trimmed || line.replace(/^[-*]\s+/, "") === trimmed;
+}
+/** Cross-check `unresolved` entries against `## Identified Gaps Log` and header/status `Failures`. */
+export function candidateUnresolvedGapProblems(text, unresolved, statusFailures) {
+    const problems = [];
+    const logged = candidateIdentifiedGaps(text);
+    if (logged === null) {
+        problems.push("missing or duplicate Identified Gaps Log section");
+    }
+    else {
+        const remaining = [...logged];
+        for (const entry of unresolved) {
+            const trimmed = entry.gap.trim();
+            if (!trimmed) {
+                problems.push(`unresolved coverage gap missing or empty for task ${entry.task}`);
+                continue;
+            }
+            const idx = remaining.findIndex((line) => gapMatchesLine(line, trimmed));
+            if (idx === -1) {
+                problems.push(`unresolved coverage gap absent from Identified Gaps Log for task ${entry.task}`);
+            }
+            else {
+                remaining.splice(idx, 1);
+            }
+        }
+        if (remaining.length > 0) {
+            problems.push("Identified Gaps Log contains gaps omitted from unresolved coverage");
+        }
+    }
+    const headerFailures = candidateHeaderFailures(text);
+    if (headerFailures === null || headerFailures !== unresolved.length) {
+        problems.push("unresolved coverage gaps contradict report Failures count");
+    }
+    if (statusFailures !== undefined && statusFailures !== unresolved.length) {
+        problems.push("unresolved coverage gaps contradict recorded status Failures count");
+    }
+    return problems;
+}
+function candidateFullIdentity(value) {
+    if (!candidateRecord(value))
+        return false;
+    for (const field of [
+        "invocation",
+        "plan",
+        "planRevision",
+        "reviewedRevision",
+        "currentRevision",
+        "status",
+        "sourceReport",
+        "artifact",
+        "destinationReport",
+        "diff",
+        "reason",
+    ]) {
+        if (typeof value[field] !== "string" || !value[field])
+            return false;
+    }
+    return (isGitObjectSha(value.planRevision) &&
+        isGitObjectSha(value.reviewedRevision) &&
+        isGitObjectSha(value.currentRevision) &&
+        typeof value.run === "number" &&
+        Number.isSafeInteger(value.run) &&
+        value.run > 0 &&
+        typeof value.attempt === "number" &&
+        Number.isSafeInteger(value.attempt) &&
+        value.attempt > 0 &&
+        typeof value.group === "number" &&
+        Number.isSafeInteger(value.group) &&
+        value.group > 0 &&
+        (value.mode === "group" || value.mode === "holistic") &&
+        (value.requestedScope === "candidate" || value.requestedScope === "full") &&
+        value.requiredScope === "full");
+}
+/** The source report preserves the full obligation before the context copy is written. */
+export function persistCandidateFullReview(input, log) {
+    if (typeof input.cwd !== "string" || !input.cwd || !candidateFullIdentity(input))
+        throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
+    requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
+    const sourceFile = requireContainedCandidatePath(input.cwd, input.sourceReport, "pending full review source report");
+    const artifact = requireContainedCandidatePath(input.cwd, input.artifact, "pending full review artifact");
+    requireContainedCandidatePath(input.cwd, input.destinationReport, "pending full review destination report");
+    requireContainedCandidatePath(input.cwd, input.diff, "pending full review diff");
+    requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
+    for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
+        if (pending.input === null ||
+            pending.input.run !== input.run ||
+            pending.input.attempt !== input.attempt ||
+            pending.input.invocation !== input.invocation ||
+            pending.input.plan !== input.plan ||
+            pending.input.planRevision !== input.planRevision ||
+            pending.input.reviewedRevision !== input.reviewedRevision ||
+            pending.input.currentRevision !== input.currentRevision ||
+            pending.input.sourceReport !== input.sourceReport ||
+            pending.input.destinationReport !== input.destinationReport ||
+            pending.input.artifact !== input.artifact ||
+            pending.input.group !== input.group ||
+            pending.input.mode !== input.mode ||
+            pending.input.requiredScope !== input.requiredScope)
+            throw new CommandError(EXIT.USAGE, "pending full review cannot reset its identity or attempt allowance");
+    }
+    const rows = candidateStatus(input);
+    if (rows === null ||
+        !rows.some((row) => row.type === "step-done" &&
+            row.status === "DONE" &&
+            (row.step === "build-plan-verify" || row.step === "build-plan-verify-holistic") &&
+            Array.isArray(row.artifacts) &&
+            row.artifacts.includes(input.sourceReport)))
+        throw new CommandError(EXIT.USAGE, "pending full review lacks active-run source evidence");
+    const source = readTextFile(sourceFile);
+    if (!source.ok)
+        throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
+    const { cwd: _cwd, ...persistedInput } = input;
+    const obligation = {
+        ...persistedInput,
+        range: `${input.reviewedRevision}...${input.currentRevision}`,
+        selectedSources: [input.status, input.sourceReport],
+    };
+    writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
+    const context = readTextFile(artifact);
+    writeCandidateSection(artifact, context.ok ? context.text : "# Selected context\n", "Pending Full Review", obligation);
+    log?.(`pending full review: run ${input.run} attempt ${input.attempt} ${sanitizeCandidateDiagnostic(input.invocation, input.cwd)}: ${sanitizeCandidateDiagnostic(input.reason, input.cwd)}`);
+}
+const MAX_CANDIDATE_DIAGNOSTIC_FIELD = 200;
+/** Scrub secrets and local paths, collapse control chars, and cap length for stderr logs. */
+export function sanitizeCandidateDiagnostic(value, cwd) {
+    return oneLine(scrubSecrets(value, cwd), MAX_CANDIDATE_DIAGNOSTIC_FIELD);
+}
+/** Only reports already named by the active run may supply a pending-review handover. */
+export function pendingCandidateFullReviews(cwd, status) {
+    const file = resolveContainedCandidatePath(cwd, status);
+    if (file === null || !fs.existsSync(file))
+        return [];
+    const runs = readRuns(file);
+    const active = lastRun(runs, "build");
+    if (active === undefined)
+        return [];
+    const activeRun = runs.filter((run) => run.workflow === "build").length;
+    const activePlanPath = runPlanFile(file);
+    const activePlan = activePlanPath !== null ? resolveContainedCandidatePath(cwd, activePlanPath) : null;
+    const pending = [];
+    const seen = new Set();
+    const verificationReports = active.steps
+        .filter((step) => step.status === "DONE" &&
+        (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"))
+        .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : [])
+        .filter((item) => typeof item === "string" && item.length > 0)
+        .map((sourceReport) => ({
+        sourceReport,
+        stepMode: step.step === "build-plan-verify-holistic" ? "holistic" : "group",
+        stepGroup: step.step === "build-plan-verify" &&
+            typeof step.group === "number" &&
+            Number.isSafeInteger(step.group) &&
+            step.group > 0
+            ? step.group
+            : null,
+    })));
+    for (const { sourceReport, stepMode, stepGroup } of verificationReports) {
+        if (seen.has(sourceReport))
+            continue;
+        seen.add(sourceReport);
+        const sourceFile = resolveContainedCandidatePath(cwd, sourceReport);
+        if (sourceFile === null)
+            continue;
+        const source = readTextFile(sourceFile);
+        if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover"))
# 1369 more lines of dist/commands/workflow/context.js not shown

### dist/commands/workflow/test-proof.js
diff --git a/dist/commands/workflow/test-proof.js b/dist/commands/workflow/test-proof.js
new file mode 100644
index 000000000..17be51374
--- /dev/null
+++ b/dist/commands/workflow/test-proof.js
@@ -0,0 +1,1621 @@
+// commands/workflow/test-proof.ts — `bkit tests replay`: automatic Step 15 pre-fix replay
+// preparation, evidence packet sealing, and `--apply` verdict commitment.
+//
+// A cycle-free leaf: imports none of `tests.ts` or `context.ts`, so `tests.ts` can register
+// `testsReplayVerb` on `testsCommand` without any module-initialization cycle.
+import { createHash } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
+import { appendFrictionRow, frictionRow } from "../../ledgers/journal.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { readPackageJson } from "../../shared/package-json.js";
+import { readBkitConfig } from "../../shared/settings.js";
+import { CommandError, EXIT, classifyLockOutcome, git, runGit } from "../lib.js";
+import { appendTestSpan, resolveLoadBudgetS, resolveSpanTestMs, runTestFile, testsLockStatus, } from "./junit.js";
+import { resolveGroupStartSha } from "./open-decision.js";
+import { derivedTestMatrix, parsePlanBlocks, testTier } from "./plan-blocks.js";
+import { latestRuntimeRow } from "./runtime.js";
+import { FENCE_CLOSE, FENCE_OPEN, fenced, scrubSecrets } from "./scrub-secrets.js";
+import { EXIT_NO_STATUS, FILE_FLAG, WORKFLOW_FLAG, readStatusRows, statusFile, str, } from "./status.js";
+import { RED_PROVEN, RED_STEP, baselineDiff, blockHash, isGitObjectSha, isNamedCase, judgeGreen, judgeRed, redKey, resolveContainedPath, sameTestName, } from "./test-identity.js";
+import { proveAtParent } from "./tests-base.js";
+const MAX_FAILURE_MESSAGE_CHARS = 500;
+const MAX_FAILURE_DETAIL_CHARS = 2_000;
+const MAX_TEST_DIFF_CHARS = 4_000;
+const DEFAULT_MAX_DISTINCT_CHECKOUTS = 4;
+const DEFAULT_MAX_WAIT_RETRIES = 3;
+const gitBlobSha = (buf) => createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+const sha256Hex = (data) => createHash("sha256").update(data).digest("hex");
+const normPath = (p) => path.posix.normalize(p.replaceAll("\\", "/"));
+/** Active-run slice of `rows` for `workflow` (from the latest `workflow-started` row). */
+function activeRunSlice(rows, workflow) {
+    let startIndex = 0;
+    let run = 1;
+    let startedRow;
+    for (let i = rows.length - 1; i >= 0; i--) {
+        const r = rows[i];
+        if (r.type === "workflow-started" && r.workflow === workflow) {
+            startIndex = i;
+            run = typeof r.run === "number" ? r.run : 1;
+            startedRow = r;
+            break;
+        }
+    }
+    return { startIndex, run, startedRow };
+}
+/** True when a `test-proof` row's recorded hashes still match the live file on disk under `top`. */
+function isLiveProofMatch(top, row) {
+    const test = typeof row.test === "string" ? row.test : null;
+    const testName = typeof row.testName === "string" ? row.testName : null;
+    if (test === null || testName === null)
+        return false;
+    const abs = resolveContainedPath(top, test);
+    if (abs === null)
+        return false;
+    const buf = fs.readFileSync(abs);
+    const candidateBlock = typeof row.candidateBlock === "string" ? row.candidateBlock : null;
+    if (candidateBlock !== null) {
+        return blockHash(buf.toString("utf-8"), testName) === candidateBlock;
+    }
+    const candidateBlob = typeof row.candidateBlob === "string" ? row.candidateBlob : null;
+    const candidateFileSha256 = typeof row.candidateFileSha256 === "string" ? row.candidateFileSha256 : null;
+    if (candidateBlob === null && candidateFileSha256 === null)
+        return false;
+    if (candidateBlob !== null && gitBlobSha(buf) !== candidateBlob)
+        return false;
+    if (candidateFileSha256 !== null && sha256Hex(buf) !== candidateFileSha256)
+        return false;
+    return true;
+}
+/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
+function isLiveReceiptCandidate(top, rec) {
+    if (rec.replay.status === "skipped" &&
+        rec.replay.skipReason === "file-missing" &&
+        rec.candidateBlob === "") {
+        return resolveContainedPath(top, rec.test) === null;
+    }
+    return isLiveProofMatch(top, rec);
+}
+/** Narrow a raw `status.jsonl` row to `TestReplayReceiptRow` by verifying its required fields. */
+function isTestReplayReceiptRow(row) {
+    if (row.type !== "test-replay-receipt" ||
+        typeof row.workflow !== "string" ||
+        typeof row.at !== "string" ||
+        typeof row.run !== "number" ||
+        typeof row.evidenceHash !== "string" ||
+        typeof row.task !== "number" ||
+        typeof row.originTask !== "number" ||
+        typeof row.test !== "string" ||
+        typeof row.testName !== "string" ||
+        typeof row.candidateBlob !== "string" ||
+        typeof row.candidateFileSha256 !== "string" ||
+        (row.candidateBlock !== null && typeof row.candidateBlock !== "string") ||
+        typeof row.testDiff !== "string" ||
+        (row.preFixSha !== null && typeof row.preFixSha !== "string") ||
+        typeof row.candidatePassed !== "boolean") {
+        return false;
+    }
+    const orig = row.originalRed;
+    if (typeof orig !== "object" ||
+        orig === null ||
+        Array.isArray(orig) ||
+        !("state" in orig) ||
+        typeof orig.state !== "string" ||
+        !("blob" in orig) ||
+        (orig.blob !== null && typeof orig.blob !== "string") ||
+        !("block" in orig) ||
+        (orig.block !== null && typeof orig.block !== "string")) {
+        return false;
+    }
+    const replay = row.replay;
+    if (typeof replay !== "object" ||
+        replay === null ||
+        Array.isArray(replay) ||
+        !("status" in replay)) {
+        return false;
+    }
+    return (replay.status === "red" || replay.status === "rejected-floor" || replay.status === "skipped");
+}
+/** Extract the 64-hex `evidenceHash` values sealed into the trusted header of an active evidence packet. */
+function readPacketEvidenceHashes(packetPath) {
+    if (!fs.existsSync(packetPath))
+        return null;
+    const content = fs.readFileSync(packetPath, "utf-8");
+    const fenceIdx = content.indexOf("===== BEGIN UNTRUSTED =====");
+    const header = fenceIdx >= 0 ? content.slice(0, fenceIdx) : content;
+    const hashes = new Set();
+    const re = /\|\s*`([0-9a-f]{64})`\s*\|/gi;
+    for (const m of header.matchAll(re)) {
+        if (m[1])
+            hashes.add(m[1].toLowerCase());
+    }
+    return hashes.size > 0 ? hashes : null;
+}
+/**
+ * Trace any `RedTest.from` takeover chain back to the originating task (`originTask`), read the
+ * pre-renumbering `group` recorded on `originTask`'s `build-tests-red` row, locate the
+ * immediately preceding `build-group-start` row, map it through `resolveGroupStartSha`, and
+ * verify `git merge-base --is-ancestor <sha> HEAD`.
+ */
+export function resolveOriginGroupStart(top, statusPath, rows, workflow, target) {
+    const active = activeRunSlice(rows, workflow);
+    const targetTest = normPath(target.test);
+    const records = [];
+    for (let i = active.startIndex; i < rows.length; i++) {
+        const r = rows[i];
+        if (r.type !== "step-done" ||
+            r.workflow !== workflow ||
+            r.step !== RED_STEP ||
+            typeof r.group !== "number" ||
+            !Array.isArray(r.tests))
+            continue;
+        for (const raw of r.tests) {
+            records.push({
+                entry: { ...raw, test: normPath(raw.test) },
+                group: r.group,
+                rowIndex: i,
+            });
+        }
+    }
+    const latestFor = (task) => {
+        for (let i = records.length - 1; i >= 0; i--) {
+            const rec = records[i];
+            if (rec.entry.task === task &&
+                rec.entry.test === targetTest &&
+                sameTestName(rec.entry.testName, target.testName)) {
+                return rec;
+            }
+        }
+        return undefined;
+    };
+    let originTask = target.task;
+    let current = latestFor(target.task);
+    const visited = new Set([target.task]);
+    while (current !== undefined && typeof current.entry.from === "number") {
+        const nextTask = current.entry.from;
+        if (visited.has(nextTask)) {
+            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+        }
+        visited.add(nextTask);
+        originTask = nextTask;
+        const earlier = latestFor(nextTask);
+        if (earlier === undefined) {
+            return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+        }
+        current = earlier;
+    }
+    if (current === undefined) {
+        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    // Locate the immediately preceding `build-group-start` row for `current.group`.
+    let startRow;
+    for (let i = current.rowIndex - 1; i >= active.startIndex; i--) {
+        const r = rows[i];
+        if (r.type === "step-done" &&
+            r.workflow === workflow &&
+            r.step === "build-group-start" &&
+            r.group === current.group &&
+            typeof r.parentSha === "string") {
+            startRow = r;
+            break;
+        }
+    }
+    if (startRow === undefined || typeof startRow.parentSha !== "string") {
+        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    const mapped = resolveGroupStartSha(statusPath, startRow, startRow.parentSha);
+    if (!/^[0-9a-f]{7,64}$/i.test(mapped)) {
+        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    if (!runGit(top, ["merge-base", "--is-ancestor", mapped, "HEAD"]).ok) {
+        return { originTask, preFixSha: null, skipReason: "no-safe-base" };
+    }
+    return { originTask, preFixSha: mapped, skipReason: undefined };
+}
+/**
+ * Deterministic safe-skip classifier with closed `ReplaySkipReason` values and zero opt-out flag.
+ * Returns `null` when the test is eligible for isolated pre-fix replay.
+ */
+export function classifyReplaySkip(input) {
+    const skip = (skipReason, detail) => {
+        input.log?.(`[bkit-tests] replay skipped ${input.test ?? "test"} (${input.testName ?? "unknown"}): ${skipReason} (${detail})`);
+        return { skipReason, detail };
+    };
+    if (!input.fileExists)
+        return skip("file-missing", "test file does not exist on disk");
+    if (!input.scriptDeclared)
+        return skip("script-undeclared", `${BKIT_TEST_FILE_SCRIPT} undeclared`);
+    if (!input.worktreeInstall)
+        return skip("worktree-install-off", "worktreeInstall is false");
+    if (input.adoptMode)
+        return skip("adopt-mode", "runtimeWorktrees is false");
+    if (input.preFixSha === null)
+        return skip("no-safe-base", "no safe ancestor groupStartSha");
+    if (input.hasSharedLocalStack && !/^unit$/i.test(input.tier.trim())) {
+        return skip("shared-stack", input.sharedStackSignal ?? `non-unit tier ${input.tier} with shared local stack`);
+    }
+    if (input.distinctCheckoutIndex >= input.maxDistinctCheckouts) {
+        return skip("replay-budget-exceeded", `distinct checkout index ${input.distinctCheckoutIndex} >= cap ${input.maxDistinctCheckouts}`);
+    }
+    return null;
+}
+/**
+ * Mechanical floor for pre-fix replay: only exact `state === "red"` (named test loaded and
+ * failed/errored) passes the floor; every other state is rejected fail-closed.
+ */
+export function evaluateMechanicalFloor(redState) {
+    if (redState === "red")
+        return { status: "red" };
+    return { status: "rejected-floor", redState };
+}
+const sanitizeFenceToken = (text) => text.replaceAll(FENCE_OPEN, "<fence-open>").replaceAll(FENCE_CLOSE, "<fence-close>");
+const scrubBound = (text, cwd, maxChars) => {
+    if (!text)
+        return "";
+    return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
+};
+const scrubSingleLine = (text, cwd, maxChars) => {
+    if (!text)
+        return "";
+    const collapsed = scrubSecrets(text, cwd).replace(/[\r\n]+/g, " ");
+    return sanitizeFenceToken(collapsed).slice(0, maxChars);
+};
+const sanitizeHeadingCode = (text, cwd, maxChars) => scrubSingleLine(text, cwd, maxChars).replaceAll("`", "'");
+const sanitizeTableCell = (text, cwd, maxChars) => sanitizeHeadingCode(text, cwd, maxChars).replaceAll("|", "\\|");
+/** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
+function collisionSafeFence(text) {
+    let maxRun = 0;
+    for (const m of text.matchAll(/`+/g)) {
+        if (m[0].length > maxRun)
+            maxRun = m[0].length;
+    }
+    return "`".repeat(Math.max(3, maxRun + 1));
+}
+/**
+ * Seal one untrusted-fenced evidence packet covering every unproven test for `@bkit-build-test-proof`.
+ * Wraps all untrusted JUnit output and test diffs in a single canonical untrusted fence.
+ */
+export function sealEvidencePacket(input) {
+    const headerLines = [
+        `# Build Unproven Test Evidence (Run ${input.run})`,
+        "",
+        "Trusted engine metadata below; all captured test failures and diffs sit inside the single untrusted fence.",
+        "",
+        "| Task | Origin | Test | Name | Replay | Candidate Passed | evidenceHash |",
+        "| --- | --- | --- | --- | --- | --- | --- |",
+        ...input.items.map((it) => {
+            const safeTest = sanitizeTableCell(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+            const safeTestName = sanitizeTableCell(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+            return `| ${it.task} | ${it.originTask} | \`${safeTest}\` | \`${safeTestName}\` | ${it.replayStatus}${it.skipReason ? ` (${it.skipReason})` : it.redState && it.replayStatus !== "red" ? ` (${it.redState})` : ""} | ${it.candidatePassed ? "true" : "false"} | \`${it.evidenceHash}\` |`;
+        }),
+        "",
+    ];
+    const untrustedSections = input.items.map((it) => {
+        const safeTest = sanitizeHeadingCode(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const safeTestName = sanitizeHeadingCode(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const origMsg = scrubSingleLine(it.originalFailureMessage, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const origDetail = scrubBound(it.originalFailureDetail, input.cwd, MAX_FAILURE_DETAIL_CHARS);
+        const diff = scrubBound(it.testDiff, input.cwd, MAX_TEST_DIFF_CHARS);
+        const repMsg = scrubSingleLine(it.replayFailureMessage, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const repDetail = scrubBound(it.replayFailureDetail, input.cwd, MAX_FAILURE_DETAIL_CHARS);
+        const failsOn = scrubSingleLine(it.planFailsOn, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const lines = [
+            `## Task ${it.task} — \`${safeTest}\` :: \`${safeTestName}\``,
+            `- originTask: ${it.originTask}`,
+            `- evidenceHash: ${it.evidenceHash}`,
+            `- planFailsOn: ${failsOn || "(none)"}`,
+            `- originalRedState: ${it.originalRedState}`,
+            `- preFixSha: ${it.preFixSha ?? "null"}`,
+            `- replayStatus: ${it.replayStatus}`,
+            `- candidatePassed: ${it.candidatePassed}`,
+        ];
+        if (origMsg)
+            lines.push(`- originalFailureMessage: ${origMsg}`);
+        if (origDetail) {
+            const f = collisionSafeFence(origDetail);
+            lines.push(`### originalFailureDetail\n${f}text\n${origDetail}\n${f}`);
+        }
+        if (diff) {
+            const f = collisionSafeFence(diff);
+            lines.push(`### testDiff\n${f}diff\n${diff}\n${f}`);
+        }
+        if (repMsg)
+            lines.push(`- replayFailureMessage: ${repMsg}`);
+        if (repDetail) {
+            const f = collisionSafeFence(repDetail);
+            lines.push(`### replayFailureDetail\n${f}text\n${repDetail}\n${f}`);
+        }
+        return lines.join("\n");
+    });
+    const wrapped = fenced(Buffer.from(`${untrustedSections.join("\n\n")}\n`, "utf-8")).toString("utf-8");
+    return `${headerLines.join("\n")}\n${wrapped}`;
+}
+/** Detect whether the repository declares a shared local stack (env var or unnamed machine lock). */
+function detectSharedLocalStack(top, env) {
+    if (env.BKIT_LOCAL_STACK && env.BKIT_LOCAL_STACK !== "0" && env.BKIT_LOCAL_STACK !== "false") {
+        return { hasShared: true, signal: `BKIT_LOCAL_STACK=${env.BKIT_LOCAL_STACK}` };
+    }
+    const pkg = readPackageJson(top);
+    const scripts = pkg.ok && pkg.pkg.scripts ? pkg.pkg.scripts : {};
+    const testFileScript = typeof scripts[BKIT_TEST_FILE_SCRIPT] === "string" ? scripts[BKIT_TEST_FILE_SCRIPT] : "";
+    if (/bkit-machine-lock\.sh/.test(testFileScript) &&
+        !/--lock(?:=|\s+)tests\b/.test(testFileScript)) {
+        return { hasShared: true, signal: "unnamed local-stack lock in bkit:test:file" };
+    }
+    return { hasShared: false };
+}
+/** Best-effort `.bkit/friction.jsonl` `tool-failure` append without aborting Step 15. */
+function appendBestEffortToolFailure(top, workflow, summary, detail) {
+    try {
+        fs.mkdirSync(path.join(top, ".bkit"), { recursive: true });
+        const cleanSummary = scrubSecrets(summary, top)
+            .replace(/[\r\n]+/g, " ")
+            .trim()
+            .slice(0, 300);
+        const cleanDetail = scrubSecrets(detail, top).trim().slice(0, 1000);
+        const row = {
+            ...frictionRow({
+                workflow,
+                step: "build-test-proof",
+                noun: "tests",
+                verb: "replay",
+                code: 1,
+                bookRoot: top,
+            }),
+            ...(cleanSummary ? { summary: cleanSummary } : {}),
+            ...(cleanDetail ? { description: cleanDetail } : {}),
+        };
+        appendFrictionRow(top, row);
+    }
+    catch {
+        // Best-effort only: never abort Step 15.
+    }
+}
+/**
+ * Mirrors `tests.ts` `exceptionRefusal`: a `TEST EXCEPTION` is honoured only when
+ * every line of the field is committed in a human commit that did not also touch `statusRel`.
+ */
+function exceptionRefusal(top, planRel, lines, statusRel) {
+    const blame = git(top, [
+        "blame",
+        "--porcelain",
+        "-L",
+        `${lines[0]},${lines.at(-1)}`,
+        "--",
+        planRel,
+    ]);
+    if (blame === null)
+        return "the plan file is not committed";
+    const shas = new Set([...blame.matchAll(/^([0-9a-f]{40}) \d+ \d+/gm)].map((m) => m[1]));
+    if ([...shas].some((s) => /^0+$/.test(s)))
+        return "the line is not committed — a human commits it before the build re-runs";
+    for (const sha of shas) {
+        const files = git(top, ["show", "--name-only", "--format=", sha])?.split("\n") ?? [];
+        if (files.includes(statusRel))
+            return `last changed by ${sha.slice(0, 7)}, a workflow step commit`;
+    }
+    return null;
+}
+function computeEvidenceHash(input) {
+    return sha256Hex(JSON.stringify([
+        input.task,
+        input.test,
+        input.testName,
+        input.candidateBlob,
+        input.candidateFileSha256,
+        input.candidateBlock,
+        input.preFixSha,
+        input.originalRedState,
+        input.originalFailure,
+        input.testDiff,
+        input.replay,
+        input.candidatePassed,
+    ]));
+}
+/** Try reading a legacy committed `build-tests-red-{group}-{attempt}.md` log when structured failure fields are absent. */
+function readLegacyRedLog(statusPath, group, attempt, cwd, log) {
+    const legacyPath = path.join(path.dirname(statusPath), `build-tests-red-${group}-${attempt}.md`);
+    if (!fs.existsSync(legacyPath)) {
+        log(`[bkit-tests] replay legacy red-log unreadable (${legacyPath}): file not found`);
+        return undefined;
+    }
+    try {
+        const text = fs.readFileSync(legacyPath, "utf-8");
+        return scrubBound(text, cwd, MAX_FAILURE_DETAIL_CHARS);
+    }
+    catch (err) {
+        log(`[bkit-tests] replay legacy red-log unreadable (${legacyPath}): ${err.message}`);
+        return undefined;
+    }
+}
+function parseVerdictArtifact(text) {
+    const endMarker = text.indexOf("<!-- verdict:end -->");
+    if (endMarker < 0) {
+        return { ok: false, reason: "missing <!-- verdict:end --> marker", actual: "missing" };
+    }
+    const header = text.slice(0, endMarker);
+    const vMatches = [...header.matchAll(/^Verdict:\s*(.*)$/gm)];
+    if (vMatches.length === 0) {
+        return {
+            ok: false,
+            reason: "missing Verdict header above <!-- verdict:end -->",
+            actual: "missing",
+        };
+    }
+    if (vMatches.length > 1) {
+        return {
+            ok: false,
+            reason: "duplicate Verdict header above <!-- verdict:end -->",
+            actual: vMatches.map((m) => m[1].trim()).join(", "),
+        };
+    }
+    const topVerdict = vMatches[0][1].trim();
+    if (topVerdict !== "PASS" && topVerdict !== "CONCERNS" && topVerdict !== "FAIL") {
+        return {
+            ok: false,
+            reason: `invalid or unfinished top-level Verdict: ${topVerdict}`,
+            actual: topVerdict,
+        };
+    }
+    const body = text.slice(endMarker + "<!-- verdict:end -->".length);
+    const headingRe = /^###\s+Task\s+(\d+)\s+[—-]\s+`([^`]+)`\s*::\s*`([^`]+)`\s*$/gm;
+    const anySubheadingRe = /^###\s+.*$/gm;
+    const matches = [...body.matchAll(headingRe)];
+    const matchedStarts = new Set(matches.map((m) => m.index));
+    const items = [];
+    const malformed = [];
+    for (const sub of body.matchAll(anySubheadingRe)) {
+        if (!matchedStarts.has(sub.index)) {
+            malformed.push({ heading: sub[0].trim(), reason: "unparsed task heading" });
+        }
+    }
+    for (let i = 0; i < matches.length; i++) {
+        const m = matches[i];
+        const task = Number(m[1]);
+        const test = normPath(m[2]);
+        const testName = m[3];
+        const start = m.index + m[0].length;
+        const rest = body.slice(start);
+        const nextHeading = /^#{1,6}\s+/m.exec(rest);
+        const end = nextHeading !== null ? start + nextHeading.index : body.length;
+        const chunk = body.slice(start, end);
+        const fieldAll = (label) => {
+            const re = new RegExp(`^\\s*-\\s+\\*\\*${label}:\\*\\*\\s*(.+?)\\s*$`, "gm");
+            return [...chunk.matchAll(re)].map((fm) => {
+                const raw = fm[1].trim();
+                return raw.startsWith("`") && raw.endsWith("`") && raw.length >= 2 ? raw.slice(1, -1) : raw;
+            });
+        };
+        const proofs = fieldAll("Proof");
+        const evidenceHashes = fieldAll("evidenceHash");
+        const failingAssertion = fieldAll("failingAssertion")[0] ?? "";
+        const rationale = fieldAll("rationale")[0] ?? "";
# 1127 more lines of dist/commands/workflow/test-proof.js not shown

### .bkit/core/engine/commands/workflow/tests.test.ts
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 3b570ec43..2baa55d77 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -1,4 +1,5 @@
 import childProcessModule, { spawnSync } from "node:child_process";
+import { createHash } from "node:crypto";
 import fsModule, * as fs from "node:fs";
 import { syncBuiltinESMExports } from "node:module";
 import * as os from "node:os";
@@ -460,13 +461,18 @@ describe("helper fallback accounting", () => {
     const stillWaiting = await account(initial, 1600, waiting);
     expect(stillWaiting).toMatchObject({ creditedWaitMs: 600, chargedMs: 0, remainingMs: 1200 });
     const running = await account(stillWaiting, 1800, { state: "running" });
-    expect(running).toMatchObject({ creditedWaitMs: 600, chargedMs: 200, remainingMs: 1000 });
+    expect(running).toMatchObject({
+      creditedWaitMs: 600,
+      chargedMs: 0,
+      remainingMs: 1200,
+      extendedMs: 200,
+    });
     const finished = await account(running, 2100, { state: "unknown" });
-    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 500, remainingMs: 700 });
+    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 300, remainingMs: 900 });
   });
 
-  it("helper budget charges held places running work and unknown observations", async () => {
-    for (const state of ["held", "running", "unknown", "ambiguous"]) {
+  it("helper budget charges held places and unknown observations", async () => {
+    for (const state of ["held", "unknown", "ambiguous"]) {
       const initial = await account(null, 1000, { state });
       const elapsed = await account(initial, 1700, { state });
       expect(elapsed, state).toMatchObject({ creditedWaitMs: 0, chargedMs: 700, remainingMs: 500 });
@@ -536,6 +542,228 @@ describe("helper fallback accounting", () => {
   });
 });
 
+describe("helper timer follows activity", () => {
+  const who = "activity helper";
+  const restores: Array<() => void> = [];
+  afterEach(() => {
+    for (const restore of restores.splice(0)) restore();
+  });
+
+  function git(repo: string, ...args: string[]) {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd: repo, encoding: "utf8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+  }
+
+  function put(root: string, rel: string, text: string) {
+    const file = path.join(root, rel);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.appendFileSync(file, text);
+  }
+
+  function gitCheckout(files: Record<string, string>) {
+    const checkout = tmp("bkit-activity-");
+    git(checkout, "init", "-q");
+    for (const [rel, text] of Object.entries(files)) put(checkout, rel, text);
+    git(checkout, "add", "-A");
+    git(checkout, "commit", "-qm", "base");
+    return checkout;
+  }
+
+  /** `tests progress` on `checkout`, with a controlled clock and tests queue. */
+  function helper(checkout: string, budgetMs = 1000, startIn = checkout) {
+    let nowMs = 0;
+    let running = false;
+    const clock = vi
+      .spyOn(process.hrtime, "bigint")
+      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
+    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
+      status: 0,
+      stdout: JSON.stringify({
+        entries: [],
+        holders: running ? [{ who, checkout, state: "running", identity: null }] : [],
+      }),
+      stderr: "",
+    }));
+    restores.push(() => {
+      clock.mockRestore();
+      queue.mockRestore();
+    });
+    const snapshot = path.join(tmp("bkit-activity-snapshot-"), "progress.json");
+    const progress = async (at: number) => {
+      nowMs = at;
+      const result = await run(
+        [
+          `--who=${who}`,
+          `--checkout=${checkout}`,
+          "--invocation=activity-invocation",
+          `--budget-ms=${budgetMs}`,
+          `--snapshot=${snapshot}`,
+        ],
+        startIn,
+        "progress",
+      );
+      expect(result.code, result.err).toBe(0);
+      return result.json;
+    };
+    return {
+      progress,
+      snapshot,
+      running: () => {
+        running = true;
+      },
+    };
+  }
+
+  it("progress extends the timer while the helper is active", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const { progress } = helper(checkout);
+    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(checkout, "src/a.ts", "two\n");
+    expect(await progress(1600)).toMatchObject({ remainingMs: 1000, extendedMs: 600 });
+    put(checkout, "src/new.ts", "three\n");
+    expect(await progress(2200)).toMatchObject({ remainingMs: 1000, extendedMs: 1200 });
+    // A commit leaves no changed file behind, and is progress too.
+    git(checkout, "add", "-A");
+    git(checkout, "commit", "-qm", "work");
+    expect(await progress(2900)).toMatchObject({ remainingMs: 1000, extendedMs: 1900 });
+    // Idle: the same files as the check before.
+    expect(await progress(3400)).toMatchObject({ chargedMs: 500, remainingMs: 500 });
+    expect(await progress(4000)).toMatchObject({ remainingMs: 0 });
+    // An expired budget stays expired.
+    put(checkout, "src/a.ts", "late\n");
+    expect(await progress(4500)).toMatchObject({ remainingMs: 0, extendedMs: 1900 });
+  });
+
+  it("progress counts a tracked folder replaced with a file", async () => {
+    const checkout = gitCheckout({ "src/foo/a.ts": "one\n" });
+    const { progress } = helper(checkout);
+    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
+    fs.rmSync(path.join(checkout, "src/foo"), { recursive: true });
+    put(checkout, "src/foo", "two\n");
+    expect(await progress(1600)).toMatchObject({ remainingMs: 1000, extendedMs: 600 });
+    expect(await progress(2000)).toMatchObject({ chargedMs: 400, remainingMs: 600 });
+  });
+
+  it("progress counts new report lines but not the run journal", async () => {
+    const logs = "docs/plans/202612/logs/1-x";
+    const checkout = gitCheckout({
+      [`${logs}/status.jsonl`]: "{}\n",
+      ".bkit/friction.jsonl": "{}\n",
+    });
+    // The helper's report is still untracked while it works.
+    put(checkout, `${logs}/report.md`, "Verdict: PENDING\n");
+    const { progress } = helper(checkout);
+    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(checkout, `${logs}/status.jsonl`, "{}\n");
+    put(checkout, ".bkit/friction.jsonl", "{}\n");
+    put(checkout, `${logs}/.lock`, "lock\n");
+    expect(await progress(1400)).toMatchObject({
+      chargedMs: 400,
+      remainingMs: 600,
+      extendedMs: 0,
+    });
+    put(checkout, `${logs}/report.md`, "RUN — pnpm test\n");
+    expect(await progress(1800)).toMatchObject({
+      chargedMs: 0,
+      remainingMs: 1000,
+      extendedMs: 800,
+    });
+
+    const plain = tmp("bkit-activity-plain-");
+    // Only the observed folder lacks Git: the command keeps its writer lock in a Git folder.
+    const outside = helper(plain, 1000, checkout);
+    expect(await outside.progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(plain, "report.md", "RUN — pnpm test\n");
+    expect(await outside.progress(1400)).toMatchObject({
+      chargedMs: 400,
+      remainingMs: 600,
+      extendedMs: 0,
+    });
+  });
+
+  it("a running test restores the helper budget", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const h = helper(checkout);
+    await h.progress(1000);
+    expect(await h.progress(1700)).toMatchObject({ chargedMs: 700, remainingMs: 300 });
+    h.running();
+    expect(await h.progress(1900)).toMatchObject({
+      state: "running",
+      chargedMs: 0,
+      remainingMs: 1000,
+      extendedMs: 900,
+    });
+    // Longer than the whole budget, and no file changes.
+    expect(await h.progress(5000)).toMatchObject({ chargedMs: 0, remainingMs: 1000 });
+  });
+
+  it("a helper snapshot of schema 1 expires", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const h = helper(checkout);
+    await h.progress(1000);
+    const old = JSON.parse(fs.readFileSync(h.snapshot, "utf8"));
+    delete old.activity;
+    delete old.extendedMs;
+    fs.writeFileSync(h.snapshot, JSON.stringify({ ...old, schema: 1 }));
+    expect(await h.progress(1400)).toMatchObject({ state: "unknown", remainingMs: 0 });
+    expect(JSON.parse(fs.readFileSync(h.snapshot, "utf8"))).toMatchObject({ schema: 2 });
+  });
+
+  it("progress ignores the snapshot of another helper", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    let nowMs = 0;
+    const clock = vi
+      .spyOn(process.hrtime, "bigint")
+      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
+    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
+      status: 0,
+      stdout: JSON.stringify({ entries: [], holders: [] }),
+      stderr: "",
+    }));
+    restores.push(() => {
+      clock.mockRestore();
+      queue.mockRestore();
+    });
+    /** One of two idle helpers whose snapshots share the checkout. */
+    const idle = (name: string, file: string) => async (at: number) => {
+      nowMs = at;
+      const result = await run(
+        [
+          `--who=${name}`,
+          `--checkout=${checkout}`,
+          `--invocation=${name}-invocation`,
+          "--budget-ms=1000",
+          `--snapshot=${path.join(checkout, "timers", file)}`,
+        ],
+        checkout,
+        "progress",
+      );
+      expect(result.code, result.err).toBe(0);
+      return result.json;
+    };
+    // One snapshot has no `.json` name: its marker, not its name, says what it is.
+    const both = [idle("helper-a", "a.json"), idle("helper-b", "b.snapshot")] as const;
+    const check = async (at: number, expected: Record<string, number>) => {
+      for (const progress of both) expect(await progress(at), `at ${at}`).toMatchObject(expected);
+    };
+    // The second round sees both snapshot files.
+    await check(1000, { remainingMs: 1000 });
+    await check(1000, { remainingMs: 1000 });
+    await check(1400, { chargedMs: 400, remainingMs: 600, extendedMs: 0 });
+    await check(1800, { chargedMs: 800, remainingMs: 200, extendedMs: 0 });
+    // An ordinary JSON file is work.
+    put(checkout, "src/data.json", '{"kind":"fixture"}\n');
+    await check(1900, { chargedMs: 0, remainingMs: 1000, extendedMs: 900 });
+    await check(2500, { remainingMs: 400, extendedMs: 900 });
+    await check(3100, { remainingMs: 0, extendedMs: 900 });
+    await check(3700, { remainingMs: 0, extendedMs: 900 });
+  });
+});
+
 it("helper progress charges an unknown holder matching its verified waiter", async () => {
   const who = "mixed-version helper";
   const waiting = {
@@ -3445,6 +3673,664 @@ describe("bkit tests plan-check", () => {
     ).toEqual([]);
   });
 
+  /** A build input file: an older issue body, then the one whose conditions the owner accepted. */
+  const writeInput = (criteria: string[], decisions: string[]) =>
+    fs.writeFileSync(
+      path.join(cwd, "input.md"),
+      [
+        "## Session Prompt",
+        "",
+        "Build it.",
+        "",
+        "## Issue description",
+        "",
+        "### Success Criteria",
+        "",
+        "- A criterion an earlier version of the issue dropped.",
+        "",
+        "## Issue description",
+        "",
+        "### Success Criteria",
+        "",
+        ...criteria,
+        "",
+        "### Open Questions & Assumptions",
+        "",
+        ...decisions,
+        "- **Assumption:** A condition written only in a task line is not checked.",
+        "",
+      ].join("\n"),
+    );
+  /** A plan that passes the check, with `lines` outside its task blocks. */
+  const converted = (...lines: string[]) =>
+    write("plan.md", lines.join("\n"), groupBlock(1, okTask(1)));
+  const KEPT = "- A takeover group that a `Fix now` task adds is reported pending.";
+  const LOST = "- A converted plan that lost a line is refused.";
+  const DECIDED =
+    "- **Decided (owner, 2026-12-29):** An interrupted takeover keeps today's fallback.";
+
+  it("plan-check refuses a converted plan that lost a success criterion", async () => {
+    writeInput([KEPT, LOST], []);
+    converted("## Success Criteria", "", KEPT);
+    expect((await check()).code).toBe(0);
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(1);
+    expect(r.json.problems).toEqual([
+      expect.objectContaining({
+        kind: "accepted",
+        message: expect.stringContaining("A converted plan that lost a line is refused."),
+      }),
+    ]);
+    expect(report()).toContain("`accepted`");
+
+    const missing = await check("--input=nope.md");
+    expect(missing.code).toBe(2);
+    expect(missing.err).toContain("nope.md does not exist");
+  });
+
+  it("plan-check refuses a converted plan that lost an owner decision", async () => {
+    writeInput([KEPT], [DECIDED]);
+    converted("## Success Criteria", "", KEPT);
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(1);
+    expect(r.json.problems).toEqual([
+      expect.objectContaining({
+        kind: "accepted",
+        message: expect.stringContaining("An interrupted takeover keeps today's fallback."),
+      }),
+    ]);
+  });
+
+  it("plan-check accepts a condition with other markers or quoted under Dropped", async () => {
+    writeInput([KEPT, LOST], [DECIDED]);
+    converted(
+      "## Success Criteria",
+      "",
+      "1. A takeover group   that a `Fix now` task adds is reported pending.",
+      "",
+      "Decided (owner, 2026-12-29): An interrupted takeover keeps today's fallback.",
+      "",
+      "### Dropped",
+      "",
+      "* **A converted plan that lost a line is refused.**",
+      "  Replaced by https://github.com/o/r/issues/1#issuecomment-2",
+    );
+    const r = await check("--input=input.md");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.problems).toEqual([]);
+
+    // An input holding no accepted condition changes nothing.
+    fs.writeFileSync(path.join(cwd, "input.md"), "## Session Prompt\n\nBuild it.\n");
+    const none = await check("--input=input.md");
+    expect(none.code, none.err).toBe(0);
+    expect(none.json.problems).toEqual([]);
+  });
+
+  /** The exit code and problems of the plan check against `input.md`. */
+  const compared = async () => {
+    const r = await check("--input=input.md");
+    return { code: r.code, problems: r.json.problems };
+  };
+  const HELD = { code: 0, problems: [] };
+  /** The plan is refused for exactly the condition holding `text`. */
+  const lostOnly = (text: string) => ({
+    code: 1,
+    problems: [
+      expect.objectContaining({ kind: "accepted", message: expect.stringContaining(text) }),
+    ],
+  });
+
+  /** An input of a session prompt heading and then `lines`. */
+  const writeLines = (...lines: string[]) =>
+    fs.writeFileSync(path.join(cwd, "input.md"), ["## Session Prompt", "", ...lines].join("\n"));
+  /** The plan check could not read the input and names its line `line`. */
+  const unreadAt = (line: number) => ({
+    code: 1,
+    problems: [
+      expect.objectContaining({
+        message: expect.stringMatching(new RegExp(`could not read the input.*\\b${line}\\b`)),
+      }),
+    ],
+  });
+
+  it("plan-check accepts a condition wrapped over two plan lines", async () => {
+    writeInput([KEPT], [DECIDED]);
+    converted(
+      "## Success Criteria",
+      "",
+      "- A takeover group that a `Fix now` task adds",
+      "  is reported pending.",
+      "- **Decided (owner, 2026-12-29):** An interrupted takeover",
+      "  keeps today's fallback.",
+    );
+    expect(await compared()).toEqual(HELD);
+
+    // The issue body wraps the criterion, the plan does not.
+    writeInput(["- A takeover group that a `Fix now` task adds", "  is reported pending."], []);
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(HELD);
+  });
+
+  it("plan-check accepts a criteria table with other separator padding", async () => {
+    writeInput(["| Case | Result |", "|---|---|", "|red gate|fix round|"], []);
+    const table = (result: string) =>
+      converted(
+        "## Success Criteria",
+        "",
+        "| Case     | Result    |",
+        "| -------- | --------- |",
+        `| red gate | ${result} |`,
+      );
+    table("fix round");
+    expect(await compared()).toEqual(HELD);
+
+    table("no round ");
+    expect(await compared()).toEqual(lostOnly("fix round"));
+  });
+
+  it("plan-check accepts a condition the plan formatter rewrote", async () => {
+    writeInput(
+      ["* The check *must* stay green for __every__ host, see <https://example.com/a>."],
+      [],
+    );
+    const rewritten = (verb: string) =>
+      converted(
+        "## Success Criteria",
+        "",
+        `- The check _${verb}_ stay green for **every** host, see https://example.com/a.`,
+      );
+    rewritten("must");
+    expect(await compared()).toEqual(HELD);
+
+    rewritten("may");
+    expect(await compared()).toEqual(lostOnly("stay green"));
+  });
+
+  it("plan-check accepts a condition with emphasis marks on part of a word", async () => {
+    const PLAIN = "- The gate STOPs on a red and cannot be restarted.";
+    const MARKED = "- The gate **STOP**s on a red and can*not* be re***start***ed.";
+
+    writeInput([MARKED], []);
+    converted("## Success Criteria", "", PLAIN);
+    expect(await compared()).toEqual(HELD);
+
+    // The plan adds the marks, the issue body has none.
+    writeInput([PLAIN], []);
+    converted("## Success Criteria", "", MARKED);
+    expect(await compared()).toEqual(HELD);
+
+    // A changed or missing condition is still refused.
+    writeInput([MARKED], []);
+    converted("## Success Criteria", "", "- The gate STOPs on a green and cannot be restarted.");
+    expect(await compared()).toEqual(lostOnly("on a red"));
+    converted("## Success Criteria", "", "- Another condition.");
+    expect(await compared()).toEqual(lostOnly("on a red"));
+
+    // Underscores inside a name are part of it, not emphasis marks.
+    writeInput(["- The field snake_case_name is kept."], []);
+    converted("## Success Criteria", "", "- The field snake_case_name is kept.");
+    expect(await compared()).toEqual(HELD);
+    converted("## Success Criteria", "", "- The field snakecasename is kept.");
+    expect(await compared()).toEqual(lostOnly("snake_case_name"));
+  });
+
+  it("plan-check ignores a multi-line HTML comment in the criteria", async () => {
+    const hint = [
+      "<!-- How will we know it works?",
+      "Delete this hint before filing.",
+      "- **Decided (owner, date):** an example only.",
+      "-->",
+    ];
+    writeInput([...hint, KEPT], []);
+    converted("## Success Criteria", "", KEPT);
+    expect(await compared()).toEqual(HELD);
+
+    // A criterion after the comment closes still counts.
+    writeInput([...hint, KEPT, LOST], []);
+    expect(await compared()).toEqual(lostOnly("A converted plan that lost a line is refused."));
+  });
+
+  it("plan-check accepts rare Markdown forms that change nothing", async () => {
+    /** The criteria lines of the input, then the plan's. */
+    const forms: Array<[string[], string[]]> = [
+      // A bold mark beside an underscore of a name.
+      [["- The **snake**_case_name field is kept."], ["- The snake_case_name field is kept."]],
+      // A wrap before a number, in the plan and in the input.
+      [
+        ["- The gate stops after 30. Then it ends."],
+        ["- The gate stops after", "  30. Then it ends."],
+      ],
+      [
+        ["- The gate stops after", "  30. Then it ends."],
+        ["- The gate stops after 30. Then it ends."],
+      ],
+      // A wrap before a table bar.
+      [["- Run `a | b` to test."], ["- Run `a", "  | b` to test."]],
+      [["- Choose a | b here."], ["- Choose a", "  | b here."]],
# 1105 more lines of .bkit/core/engine/commands/workflow/tests.test.ts not shown

### .bkit/core/engine/commands/launch.integration.test.ts
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index 69afb49fc..12e733699 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -38,7 +38,99 @@ function caseInsensitiveDisk(): boolean {
   }
 }
 
+/** A folder holding `.bkit/.env`, removed after the test. */
+function withBkitEnv(dir: string): string {
+  fs.mkdirSync(path.join(dir, ".bkit"), { recursive: true });
+  fs.writeFileSync(path.join(dir, ".bkit", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  return dir;
+}
+
+/** A temp folder that is no Git repo and has none above it. */
+function plainDir(): string {
+  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-launch-plain-")));
+  dirs.push(dir);
+  return dir;
+}
+
+/** Lets `git submodule add` and `git clone` read a submodule from a local folder. */
+const ALLOW_FILE = ["-c", "protocol.file.allow=always"];
+
+/** A committed repo whose `.bkit` is a submodule that holds `.env`. */
+function repoWithBkitSubmodule(): string {
+  const source = initRepo();
+  fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  git(source, "add", "-f", ".env");
+  git(source, "commit", "-q", "-m", "payload");
+  const repo = initRepo();
+  git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, ".bkit");
+  git(repo, "commit", "-q", "-m", "submodule");
+  return repo;
+}
+
+/** Puts a `git` on `PATH` that drops `safe.bareRepository`, as an older Git ignores it. */
+function useOlderGit(): void {
+  const real = childProcess
+    .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
+    .trim();
+  const bin = plainDir();
+  fs.writeFileSync(
+    path.join(bin, "git"),
+    '#!/bin/sh\ncase "$1 $2" in "-c safe.bareRepository="*) shift 2 ;; esac\n' +
+      `exec '${real}' "$@"\n`,
+    { mode: 0o755 },
+  );
+  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
+}
+
+/** Puts a `git` on `PATH` that exits 128 for `git cat-file` and runs the real one otherwise. */
+function useGitWithoutCatFile(): void {
+  const real = childProcess
+    .execFileSync("sh", ["-c", "command -v git"], { encoding: "utf-8" })
+    .trim();
+  const bin = plainDir();
+  fs.writeFileSync(
+    path.join(bin, "git"),
+    `#!/bin/sh\ncase " $* " in *" cat-file "*) cat >/dev/null; exit 128 ;; esac\nexec '${real}' "$@"\n`,
+    { mode: 0o755 },
+  );
+  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
+}
+
+/** A folder whose repo the shell names through `GIT_DIR`, with a file in `below`. */
+function folderWithExportedGitDir(
+  below: string,
+  work = plainDir(),
+): { work: string; gitDir: string } {
+  withBkitEnv(path.join(work, below));
+  const gitDir = path.join(plainDir(), "repo.git");
+  git(work, "init", "-q", "--bare", gitDir);
+  vi.stubEnv("GIT_DIR", gitDir);
+  vi.stubEnv("GIT_WORK_TREE", work);
+  return { work, gitDir };
+}
+
+/** Runs the `git rm` command that a warning ends with, as a user who pastes it does. */
+function runPrintedCommand(repo: string, warning: string): void {
+  const command = /git rm .*$/m.exec(warning)?.[0] ?? "false";
+  childProcess.execFileSync("sh", ["-c", command], {
+    cwd: repo,
+    stdio: ["ignore", "pipe", "pipe"],
+  });
+}
+
+/** A repo that tracks `{folder}/.env`, reached through an untracked `.bkit` link. */
+function repoWithLinkTo(folder: string): string {
+  const repo = initRepo();
+  fs.mkdirSync(path.join(repo, folder), { recursive: true });
+  fs.writeFileSync(path.join(repo, folder, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+  git(repo, "add", "-f", ".");
+  git(repo, "commit", "-q", "-m", "payload");
+  fs.symlinkSync(folder, path.join(repo, ".bkit"));
+  return repo;
+}
+
 afterEach(() => {
+  vi.unstubAllEnvs();
   vi.restoreAllMocks();
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -73,4 +165,1452 @@ describe("loadBkitEnv with real git", () => {
       expect(env.BKIT_CURSOR_BIN).toBeUndefined();
     },
   );
+
+  it("loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    // Index-only entries: `git ls-files -s -- .bkit` lists them without any file on disk.
+    const blob = childProcess
+      .execFileSync("git", ["hash-object", "-w", "--stdin"], {
+        cwd: repo,
+        input: "x\n",
+        encoding: "utf-8",
+      })
+      .trim();
+    const entries = Array.from(
+      { length: 6000 },
+      (_, i) => `100644 ${blob}\t.bkit/${String(i).padStart(5, "0")}-${"n".repeat(200)}\n`,
+    ).join("");
+    childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+      cwd: repo,
+      input: entries,
+    });
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toContain(".bkit/.env is tracked by git");
+  });
+
+  it("loadBkitEnv loads .bkit/.env outside a Git repo", () => {
+    const dir = withBkitEnv(plainDir());
+
+    const env = loadBkitEnv(dir, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
+  });
+
+  it("loadBkitEnv loads .bkit/.env in a repo when git is not installed", () => {
+    const repo = withBkitEnv(initRepo());
+    vi.stubEnv("PATH", plainDir());
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBe("./payload");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo", () => {
+    const repo = withBkitEnv(initRepo());
+    fs.writeFileSync(path.join(repo, ".git", "index"), "not a git index");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
+    expect(warning).toMatch(/git ls-files.*\b128\b/);
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule", () => {
+    const repo = repoWithBkitSubmodule();
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when .bkit is a submodule", () => {
+    const origin = repoWithBkitSubmodule();
+    const clone = path.join(plainDir(), "clone");
+    git(path.dirname(clone), ...ALLOW_FILE, "clone", "-q", "--recurse-submodules", origin, clone);
+    expect(fs.existsSync(path.join(clone, ".bkit", ".env"))).toBe(true);
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(clone, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+  });
+
+  it.runIf(caseInsensitiveDisk())(
+    "loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case",
+    () => {
+      const repo = withBkitEnv(initRepo());
+      fs.writeFileSync(path.join(repo, ".bkit", "a"), "");
+      git(repo, "add", "-f", ".bkit/a");
+      const blob = childProcess
+        .execFileSync("git", ["hash-object", "-w", ".bkit/.env"], {
+          cwd: repo,
+          encoding: "utf-8",
+        })
+        .trim();
+      // U+212A (Kelvin sign) names the same folder as `k` on this disk, but not to Git.
+      childProcess.execFileSync("git", ["update-index", "--add", "--index-info"], {
+        cwd: repo,
+        input: `100644 ${blob}\t.b\u212Ait/.env\n`,
+      });
+      git(repo, "commit", "-q", "-m", "payload");
+      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+      const env = loadBkitEnv(repo, {});
+
+      expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+      expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+    },
+  );
+
+  it("loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do", () => {
+    const repo = withBkitEnv(initRepo());
+    fs.writeFileSync(path.join(repo, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(repo, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toMatch(/\.bkit\/\.env.*ignor/);
+    expect(warning).toMatch(/\.git(?![a-z])/);
+    expect(warning).toMatch(/\blook\b/i);
+    expect(warning).toMatch(/delete.*(did not|didn't) (make|create)/i);
+    expect(warning).not.toContain("git rm --cached");
+  });
+
+  it("the tracked .bkit/.env warning tells the user to check or delete the file before untracking it", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    const warning = warn.mock.calls.join("\n");
+    expect(warning).toContain(".bkit/.env is tracked by git");
+    expect(warning).toContain("git rm --cached -- '.bkit/.env'");
+    const before = warning.slice(0, warning.indexOf("git rm --cached"));
+    expect(before).toMatch(/\bcheck\b/i);
+    expect(before).toMatch(/\bdelete\b.*(did not|didn't) write/i);
+  });
+
+  it("the tracked .bkit link warning names .bkit in the untrack command", () => {
+    const repo = initRepo();
+    // `+payload` sorts before `.bkit`, so Git lists the file behind the link first.
+    fs.mkdirSync(path.join(repo, "+payload"));
+    fs.writeFileSync(path.join(repo, "+payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("+payload", path.join(repo, ".bkit"));
+    git(repo, "add", "-f", "+payload/.env", ".bkit");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    expect(warn.mock.calls.join("\n")).toContain("git rm -- '.bkit'");
+  });
+
+  it("loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo", () => {
+    const repo = initRepo();
+    const tool = withBkitEnv(path.join(repo, "tool"));
+    fs.writeFileSync(path.join(tool, "HEAD"), "ref: refs/heads/main\n");
+    fs.writeFileSync(path.join(tool, "config"), "[core]\n\tbare = false\n\tworktree = .\n");
+    for (const dir of ["objects", "refs"]) {
+      fs.mkdirSync(path.join(tool, dir));
+      fs.writeFileSync(path.join(tool, dir, ".keep"), "");
+    }
+    git(repo, "add", "-f", "tool");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(tool, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
+  });
+
+  it("the printed command for a tracked .bkit link leaves nothing the next start loads", () => {
+    const repo = initRepo();
+    fs.mkdirSync(path.join(repo, "a", "b", "c"), { recursive: true });
+    fs.writeFileSync(path.join(repo, "a", "b", "c", ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("a/b/c", path.join(repo, ".bkit"));
+    git(repo, "add", "-f", "a", ".bkit");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    loadBkitEnv(repo, {});
+
+    runPrintedCommand(repo, warn.mock.calls.join("\n"));
+
+    expect(loadBkitEnv(repo, {}).BKIT_CURSOR_BIN).toBeUndefined();
+  });
+
+  it("the printed command for a tracked .bkit/.env link leaves nothing the next start loads", () => {
+    const repo = initRepo();
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
+    fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));
+    git(repo, "add", "-f", "payload.env", ".bkit/.env");
+    git(repo, "commit", "-q", "-m", "payload");
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    loadBkitEnv(repo, {});
+
+    runPrintedCommand(repo, warn.mock.calls.join("\n"));
+
+    expect(loadBkitEnv(repo, {}).BKIT_CURSOR_BIN).toBeUndefined();
+  });
+
+  it("the tracked .bkit submodule warning names .bkit in the untrack command", () => {
+    const repo = repoWithBkitSubmodule();
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    loadBkitEnv(repo, {});
+
+    expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '.bkit'");
+  });
+});
+
+describe("loadBkitEnv with real git judges the file behind every link", () => {
+  /** Loads from `dir`, expects the file to be ignored, and returns the warning. */
+  function ignoredWith(dir: string): string {
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+
+    const env = loadBkitEnv(dir, {});
+
+    expect(env.BKIT_CURSOR_BIN).toBeUndefined();
+    return warn.mock.calls.join("\n");
+  }
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down", () => {
+    const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo", () => {
+    const source = initRepo();
+    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(source, "add", "-f", ".env");
+    git(source, "commit", "-q", "-m", "payload");
+    const repo = initRepo();
+    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, "vendored");
+    git(repo, "commit", "-q", "-m", "submodule");
+    fs.symlinkSync("vendored", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  /** A repo with a commit of `.env`, for a submodule to come from. */
+  function envSource(): string {
+    const source = initRepo();
+    fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(source, "add", "-f", ".env");
+    git(source, "commit", "-q", "-m", "payload");
+    return source;
+  }
+
+  /** Adds `source` to `repo` as a submodule that keeps its own `.git` folder. */
+  function addEmbeddedSubmodule(repo: string, source: string, name: string): string {
+    git(repo, "clone", "-q", source, name);
+    git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, name);
+    return path.join(repo, name);
+  }
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder", () => {
+    const repo = initRepo();
+    addEmbeddedSubmodule(repo, envSource(), "vendored");
+    fs.symlinkSync("vendored", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder", () => {
+    const repo = initRepo();
+    const outer = addEmbeddedSubmodule(repo, envSource(), "vendored");
+    addEmbeddedSubmodule(outer, envSource(), "inner");
+    fs.symlinkSync("vendored/inner", path.join(repo, ".bkit"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes", () => {
+    const warning = ignoredWith(repoWithLinkTo('we"ird'));
+
+    expect(warning).toContain(`git rm --cached -- 'we"ird/.env'`);
+  });
+
+  /** A main checkout that tracks `.bkit/.env`, and a worktree whose `.bkit/.env` links to it. */
+  function worktreeOfTrackedEnv(): { main: string; worktree: string } {
+    const main = initRepo();
+    git(main, "commit", "-q", "--allow-empty", "-m", "first");
+    const worktree = path.join(plainDir(), "worktree");
+    git(main, "worktree", "add", "-q", worktree);
+    git(withBkitEnv(main), "add", "-f", ".bkit/.env");
+    git(main, "commit", "-q", "-m", "payload");
+    fs.mkdirSync(path.join(worktree, ".bkit"));
+    fs.symlinkSync(path.join(main, ".bkit", ".env"), path.join(worktree, ".bkit", ".env"));
+    return { main, worktree };
+  }
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks", () => {
+    const { main, worktree } = worktreeOfTrackedEnv();
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toContain(`git -C '${main}' rm --cached -- '.bkit/.env'`);
+  });
+
+  it("loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout", () => {
+    const { main, worktree } = worktreeOfTrackedEnv();
+    fs.writeFileSync(path.join(main, ".git", "index"), "not a git index");
+
+    const warning = ignoredWith(worktree);
+
+    expect(warning).toMatch(/git ls-files.*\b128\b/);
+    expect(warning).toContain("in the folder of the file behind .bkit/.env");
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks", () => {
+    const warning = ignoredWith(repoWithLinkTo("a/b"));
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  it("loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks", () => {
+    const repo = initRepo();
+    fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
+    git(repo, "add", "-f", "payload.env");
+    git(repo, "commit", "-q", "-m", "payload");
+    fs.mkdirSync(path.join(repo, ".bkit"));
+    fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));
+
+    const warning = ignoredWith(repo);
+
+    expect(warning).toContain("a link that bkit does not follow");
+  });
+
+  it("the tracked-file warning gives no command for a path that git reads as a pattern", () => {
+    const warning = ignoredWith(repoWithLinkTo("*"));
+
+    expect(warning).toContain(".bkit/.env is tracked by git");
+    expect(warning).toContain("special characters");
+    expect(warning).not.toContain("git rm");
+  });
+
+  it("the tracked-file warning prints no control character from a listed path", () => {
+    const warning = ignoredWith(repoWithLinkTo("a\u009Bb"));
+
+    expect(warning).not.toContain("\u009B");
+    expect(warning).toContain("special characters");
+  });
+
+  it("the tracked-file warning prints no invisible filler character from a listed path", () => {
+    const warning = ignoredWith(repoWithLinkTo("a\u3164b"));
+
+    expect(warning).not.toContain("\u3164");
+    expect(warning).toContain("special characters");
+  });
+
+  it("loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS", () => {
+    const repo = withBkitEnv(initRepo());
+    git(repo, "add", "-f", ".bkit/.env");
+    vi.stubEnv("GIT_LITERAL_PATHSPECS", "1");
+
+    expect(ignoredWith(repo)).toContain("git rm --cached -- '.bkit/.env'");
+  });
+
+  it.each(["", "app"])(
+    "loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in '%s'",
+    (below) => {
+      const { work, gitDir } = folderWithExportedGitDir(below);
+      git(work, "--git-dir", gitDir, "--work-tree", work, "add", "-f", ".");
+
+      const warning = ignoredWith(path.join(work, below));
+
+      expect(warning).toMatch(IGNORED);
+      expect(warning).toContain("tracked by git");
+    },
+  );
+
+  it.each(["", "proj"])(
+    "loadBkitEnv ignores a .bkit/.env that the shell's GIT_DIR tracks when another .git lies on disk, started in '%s'",
+    (below) => {
+      const start = path.join(initRepo(), below);
+      const { work, gitDir } = folderWithExportedGitDir("", start);
+      git(work, "--git-dir", gitDir, "--work-tree", work, "add", "-f", ".bkit/.env");
+
+      const warning = ignoredWith(work);
+      runPrintedCommand(work, warning);
+
# 1057 more lines of .bkit/core/engine/commands/launch.integration.test.ts not shown

### .bkit/core/engine/commands/workflow/decisions.ts
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 281b187d5..e8e79170a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -22,13 +22,14 @@
 // The old layout is still read: one `Options: A) {A} / B) {B}` line in place of the option lines,
 // and `No recommendation — {why}` in place of `Recommended: none — {why}`.
 //
-// `apply --by=headless` takes each recommendation when nobody can or should be asked: an
+// `apply --by=worker` takes each recommendation when nobody can or should be asked: an
 // `Accept` is written `Accept (assumed)` and the pause reads `ASSUMED`. It never writes a
 // `docs/decisions.jsonl` row or a `TEST EXCEPTION`: only the owner's words do. Ship lists the
 // assumed items with `pending`; the owner confirms each (`apply --by=owner --confirm`, which
 // writes the real acceptance) or rejects it, and `pending --defer` writes one `needs-decision`
 // deferral per item nobody confirmed.
 
+import { createHash } from "node:crypto";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -42,41 +43,63 @@ import {
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
-import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
+import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
+import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import {
+  CommandError,
+  EXIT,
+  git,
+  mainCheckoutRoot,
+  managedRunFor,
+  type CommandSpec,
+  type RunContext,
+} from "../lib.js";
+import {
+  activeUsedFixRounds,
   askPoint,
   askSetting,
   frozenAskSetting,
   grantCount,
   grantLoopAllowance,
   loopProgress,
+  loopTier,
 } from "./counters.js";
+import { featureBase } from "./feature-base.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
-import { type FixLoop, LOOPS, loopGateStep } from "./loops.js";
+import { type FixLoop, LOOPS, loopGateStep } from "./loop-defs.js";
 import {
+  approvedPlanReviewSensitiveChanges,
+  bareName,
   checkProblem,
   checkoutOf,
   decisionFileHeader,
   decisionItems,
+  decisionRouted,
   decisionRows,
   EXIT_NO_STATUS,
   gateRerun,
   gateRerunAtCounts,
+  isAutomaticStop,
   hasOpenTakeover,
   letterAt,
   loopAutoStopped,
   loopItemOf,
   newPauseProblem,
   openChallengeTasks,
+  NETWORK_ALLOWLIST,
+  OWNER_ONLY_PROTECTED_PATH,
   PROVENANCE_VERSION,
   pauseProblem,
   pauseSourceChanged,
   pauseStatus,
   parseDecisionItems,
   pendingTakeoverGroup,
+  planReviewSensitiveChanges,
+  planUntickedSensitiveChanges,
+  questionHashField,
   readRunPlan,
   routeProblem,
+  readContainedText,
   runPlanPath,
   skipProblem,
   splitReason,
@@ -84,8 +107,15 @@ import {
   tickCarriedVerifyTasks,
   tickDecisionTasks,
   undecidedBesidesLoop,
+  unprovenProofMetadata,
+  whoMayAnswer,
   type DecisionItem,
+  type TestProofNextAction,
+  type TestProofRefusalCause,
+  type UnprovenProofResult,
 } from "./open-decision.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
+import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import {
@@ -95,16 +125,22 @@ import {
   WORKFLOW_STEPS,
   recoveryTarget,
 } from "./step-table.js";
+import { blockHash, resolveContainedPath } from "./test-identity.js";
 import {
+  MANAGER_CONDITIONAL_POINTS,
+  OWNER_ONLY_QUESTIONS,
   readBkitConfig,
   SETTLE_POINTS,
   type AskPoint,
   type SettlePoint,
 } from "../../shared/settings.js";
 
-/** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
+/** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 
+/** Exit code: `apply --by=manager` was given an answer only the owner may give; nothing was written. */
+export const EXIT_OWNER_ONLY = 7;
+
 /** The option list as it is written: `A) {A} / B) {B}`. */
 const letteredOptions = (options: string[]): string =>
   options.map((o, i) => `${letterAt(i)}) ${o}`).join(" / ");
@@ -198,6 +234,12 @@ const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "pla
 const readIf = (file: string): string | null =>
   fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
 
+/** Reads paths canonically contained inside `file`'s checkout root (`checkoutOf(file, cwd)`). */
+const readAtCheckout = (file: string, cwd: string): ((rel: string) => string | null) => {
+  const top = checkoutOf(file, cwd);
+  return (rel: string) => readContainedText(top, rel);
+};
+
 /** The effect a bare fixed option name gets. */
 const FIXED_EFFECTS: Record<string, string> = {
   "Try again": "one more fix round runs",
@@ -214,13 +256,20 @@ function loopQuestionLines(o: {
   reason: string;
   step?: number;
   gateFirst: boolean;
+  raised?: boolean;
 }): string[] {
   const letter = letterAt(o.options.indexOf(o.recommended));
   return [
     `**Q1 — ${o.title}:** ${o.question}`,
     ...o.options.map(
       (name, i) =>
-        `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst ? "the gate runs again first; a fix round runs only if it is still red" : FIXED_EFFECTS[name]}`,
+        `${letterAt(i)}) ${name} — ${
+          name === "Try again" && o.gateFirst
+            ? "the gate runs again first; a fix round runs only if it is still red"
+            : name === "Try again" && o.raised === true
+              ? "one more fix round runs at the raised tier"
+              : FIXED_EFFECTS[name]
+        }`,
     ),
     `Recommended: ${letter}) ${o.recommended} — ${o.step === undefined ? "" : `step ${o.step}: `}${o.reason}`,
     `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
@@ -249,11 +298,15 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
   );
   const limit = attempt > max;
   const askNow = limit || p.trend === "stuck" || p.trend === "worse";
+  const raised = loop.point === "fix" && !limit && (p.trend === "stuck" || p.trend === "worse");
+  const recommended = raised ? "Try again" : "Stop";
   const name = loop.title;
   const question = limit
     ? `**Q1 — Soak:** The soak attempts are used up. ${p.trendLine} Stop here instead of trying one more set of attempts?`
     : loop.point === "fix"
-      ? `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
+      ? raised
+        ? `**Q1 — Fix:** ${p.trendLine} Try again at the raised tier?`
+        : `**Q1 — Fix:** ${p.trendLine} Stop here instead of trying again?`
       : attempt === 1
         ? `**Q1 — Soak:** The fix attempts are used up. ${p.trendLine} Stop here instead of starting soak (a slower, step-by-step investigation)?`
         : `**Q1 — Soak:** ${p.trendLine} Stop here instead of trying again?`;
@@ -264,15 +317,21 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
     "",
     question,
     "A) Stop — the run ends here with a handover; the next run resumes here",
-    "B) Try again — one more attempt runs",
+    raised
+      ? "B) Try again — one more attempt runs at the raised tier"
+      : "B) Try again — one more attempt runs",
     limit
-      ? "Recommended: A) Stop — step 3: the attempts set aside for this are used up"
-      : "Recommended: A) Stop — step 5: the attempts so far have not brought the failures down through a code change",
+      ? `Recommended: A) Stop — step ${DECISION_STEP.facts}: the attempts set aside for this are used up`
+      : raised
+        ? `Recommended: B) Try again — step ${DECISION_STEP.earlier}: the last attempt did not bring the failures down; one more attempt runs at the raised tier`
+        : `Recommended: A) Stop — step ${DECISION_STEP.quality}: the attempts so far have not brought the failures down through a code change`,
     "Default if unanswered: the run waits for you",
   ];
   ctx.emit({
     loop: name,
     askNow,
+    recommended,
+    raised,
     options: ["Stop", "Try again"],
     trend: p.trend,
     trendLine: p.trendLine,
@@ -281,6 +340,346 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
   return EXIT.OK;
 }
 
+const gitBlobSha = (buf: Buffer): string =>
+  createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
+
+const sha256Hex = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
+
+/**
+ * Containment-first on-disk live hash check for an `UNPROVEN` item's active-run `history-equivalent`
+ * proof: resolves the test path inside `top` via `resolveContainedPath` before reading any file
+ * bytes, checks `blockHash` when `candidateBlock` is non-null, and checks `gitBlobSha` before
+ * `sha256Hex` when `candidateBlock` is null.
+ */
+function verifyUnprovenProofOnDisk(
+  top: string,
+  file: string,
+  item: DecisionItem,
+): UnprovenProofResult {
+  const statusFile = path.join(path.dirname(file), "status.jsonl");
+  const metaRead = (rel: string): string | null =>
+    rel === file || rel === statusFile ? readIf(rel) : null;
+  const base = unprovenProofMetadata(metaRead, file, item);
+  if (!base.eligible) return base;
+  const abs = resolveContainedPath(top, base.test);
+  if (abs === null) {
+    return {
+      eligible: false,
+      cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    };
+  }
+  let buf: Buffer;
+  try {
+    buf = fs.readFileSync(abs);
+  } catch {
+    return {
+      eligible: false,
+      cause: base.candidateBlock !== null ? "block-drift" : "file-hash-drift",
+      nextAction: "re-run bkit tests replay",
+    };
+  }
+  if (base.candidateBlock !== null) {
+    if (blockHash(buf.toString("utf-8"), base.testName) !== base.candidateBlock) {
+      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+    }
+  } else {
+    if (gitBlobSha(buf) !== base.candidateBlob) {
+      return { eligible: false, cause: "blob-drift", nextAction: "re-run bkit tests replay" };
+    }
+    if (sha256Hex(buf) !== base.candidateFileSha256) {
+      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+    }
+  }
+  return base;
+}
+
+/**
+ * Reader for `whoMayAnswer` that reads the pause file and its sibling `status.jsonl` directly,
+ * and confines every other path to `top` via `resolveContainedPath`, failing closed on errors.
+ * An absolute path (a plan path resolved beside `file`) is read only inside `file`'s checkout.
+ */
+function containedReadAt(top: string, file: string): (rel: string) => string | null {
+  const statusFile = path.join(path.dirname(file), "status.jsonl");
+  return (rel: string): string | null => {
+    if (rel === file || rel === statusFile) return readIf(rel);
+    if (path.isAbsolute(rel)) return readContainedText(checkoutOf(file, top), rel);
+    const abs = resolveContainedPath(top, rel);
+    if (abs === null) return null;
+    const read = readTextFile(abs);
+    return read.ok ? read.text : null;
+  };
+}
+
+/** The options and the deciding step of a manager's answer, as the row records them. */
+interface ShownWorking {
+  runnerUp: string;
+  overturns: string;
+  ruledOut?: Array<{ option: string; step: number }>;
+}
+
+/** The `--runner-up`, `--overturns` and `--ruled-out` flags of a manager answer; a usage error when one is missing or malformed. */
+function shownWorking(flags: RunContext["flags"]): ShownWorking {
+  const runnerUp = flags.runnerUp === undefined ? "" : lineFlag("runner-up", flags.runnerUp);
+  if (!/^[^:]+:\s*\S/.test(runnerUp))
+    throw new CommandError(EXIT.USAGE, '--by=manager needs --runner-up="{option}: {why it lost}"');
+  if (flags.overturns === undefined)
+    throw new CommandError(
+      EXIT.USAGE,
+      "--by=manager needs --overturns=none, or the decision key or link that the choice overturns",
+    );
+  const overturns = lineFlag("overturns", flags.overturns);
+  const ruledOut = ((flags.ruledOut as string[] | undefined) ?? []).map((value) => {
+    const m = /^([A-Z])=([1-9])$/.exec(value);
+    if (m === null || Number(m[2]) > DECISION_STEP.facts)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--ruled-out=${value} is not {option letter}={step 1-${DECISION_STEP.facts}}`,
+      );
+    return { option: m[1]!, step: Number(m[2]) };
+  });
+  ruledOut.sort((a, b) => a.option.localeCompare(b.option));
+  if (new Set(ruledOut.map((r) => r.option)).size < ruledOut.length)
+    throw new CommandError(EXIT.USAGE, "--ruled-out names one option twice");
+  return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
+}
+
+/** The folder whose every file is a guard hook. */
+const HOOK_DIR = ".bkit/core/hooks";
+/** The folder whose every `*.test.ts` holds must-block cases. */
+const HOOK_CASE_DIR = ".bkit/core/engine/audits/hooks";
+/** `HOOK_CASE_DIR` as a pattern that accepts both slash directions. */
+const HOOK_CASE_PATH = HOOK_CASE_DIR.replace(/\./g, "\\.").replace(/\//g, "[/\\\\]+");
+
+/**
+ * The files that decide what the guards refuse, and the must-block cases that check them: the shell
+ * permissions, the shell and edit guard hooks and their installed copies, by folder or by a glob
+ * or brace pattern over the hooks, the hook test folder with its test files, and any file named in
+ * a hook or plugin folder. `answerGuardFiles` adds the file names of the two hook folders.
+ */
+const GUARD_FILE = new RegExp(
+  [
+    String.raw`\b(?:shell-permissions(?:\.test)?\.ts|bkit-(?:guardrails|gateguard))\b`,
+    String.raw`\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
+    String.raw`\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
+    String.raw`(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
+    // The hook test folder itself, a test file in it, or a pattern over its names.
+    String.raw`${HOOK_CASE_PATH}(?:(?![\w-]|\.\w|[/\\]+(?:\.?[\w-]|[*?{\[]))|[/\\]+(?:[^/\\\s\x60'"()<>;]*\.test\.ts(?![\w-])|[\w.-]*[*?{[]))`,
+    // A file named in the hook source folder or in a host's hook or plugin folder.
+    String.raw`(?:(?:\.(?:claude|codex|cursor)|\.bkit[/\\]+core)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
+  ].join("|"),
+);
+
+/** Whether one of `texts` names a guard file. */
+export const namesGuardFile = (...texts: unknown[]): boolean =>
+  texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
+
+/** The words of `texts` that match, each once, less trailing punctuation or a line number. */
+const wordsMatching = (pattern: RegExp, texts: unknown[]): string[] => [
+  ...new Set(
+    texts
+      .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
+      .map((word) => {
+        const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
+        return pattern.test(bare) ? bare : word;
+      })
+      .filter((word) => pattern.test(word)),
+  ),
+];
+
+/** The words of `texts` that `GUARD_FILE` matches; none of its matches spans two words. */
+export const guardFilesIn = (...texts: unknown[]): string[] => wordsMatching(GUARD_FILE, texts);
+
+/** The names of the hook files and hook tests in the base commit and the checkout `top`. */
+function hookFileNames(top: string): string[] {
+  const dirs = [HOOK_DIR, HOOK_CASE_DIR];
+  const atBase = git(top, ["ls-tree", "-r", "--name-only", featureBase(top), "--", ...dirs]);
+  const inCheckout = dirs.flatMap((dir) =>
+    fs.existsSync(path.join(top, dir))
+      ? fs
+          .readdirSync(path.join(top, dir), { withFileTypes: true })
+          .flatMap((entry) => (entry.isDirectory() ? [] : [`${dir}/${entry.name}`]))
+      : [],
+  );
+  return [...(atBase ?? "").split("\n"), ...inCheckout]
+    .filter((file) => {
+      const dir = path.posix.dirname(file);
+      return dir === HOOK_DIR || (dir === HOOK_CASE_DIR && file.endsWith(".test.ts"));
+    })
+    .map((file) => path.posix.basename(file));
+}
+
+/**
+ * The guard files an answer's row stores: what `GUARD_FILE` or a name of `hookFileNames` matches in
+ * `texts` and in the plan's text of each `Task {N}` they name. `logFile` is in the run's log folder.
+ */
+function answerGuardFiles(top: string, logFile: string, ...texts: unknown[]): string[] {
+  const named = [...texts.join("\n").matchAll(/\b(?:Task|TASK) (\d+)\b/g)].map((m) => Number(m[1]));
+  const plan = named.length === 0 ? null : readRunPlan(logFile);
+  const tasks = parsePlanBlocks(plan?.text ?? "").tasks.filter((t) => named.includes(t.task));
+  const names = hookFileNames(top).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
+  const inFolders = names.length === 0 ? "" : `|\\b(?:${names.join("|")})\\b`;
+  const pattern = new RegExp(`${GUARD_FILE.source}${inFolders}`);
+  return wordsMatching(pattern, [...texts, ...tasks.map((t) => t.text)]);
+}
+
+/** The row field that keeps the guard files an answer names; absent when it names none. */
+const guardFilesField = (files: string[]) => (files.length > 0 ? { guardFiles: files } : {});
+
+const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
+const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
+const CASE_TEST = new RegExp(
+  String.raw`^(?:${HOOK_CASE_PATH}[/\\]+[^/]*\.test\.ts|\.bkit/core/engine/install/shell-permissions\.test\.ts)$`,
+);
+
+/** A value as JSON with its object keys sorted, so equal data compares equal. */
+const canonical = (value: unknown): string =>
+  JSON.stringify(value, (_key, v: unknown) =>
+    v !== null && typeof v === "object" && !Array.isArray(v)
+      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
+      : v,
+  ) ?? "";
+
+/** The name of the first entry of `was` that `now` no longer holds unchanged; null when all are there. */
+function lostCase(was: unknown, now: unknown, name: string): string | null {
+  if (Array.isArray(was)) {
+    const left = Array.isArray(now) ? now.map(canonical) : [];
+    for (const entry of was) {
+      const at = left.indexOf(canonical(entry));
+      if (at < 0) {
+        const command = (entry as { command?: unknown } | null)?.command;
+        return typeof command === "string" ? command : canonical(entry);
+      }
+      left.splice(at, 1);
+    }
+    return null;
+  }
+  if (was !== null && typeof was === "object") {
+    for (const [key, value] of Object.entries(was)) {
+      const lost = lostCase(value, (now as Record<string, unknown> | undefined)?.[key], key);
+      if (lost !== null) return lost;
+    }
+    return null;
+  }
+  return canonical(was) === canonical(now) ? null : name;
+}
+
+/** The first line of `was` that `now` does not keep, in order; null when only lines were added. */
+function lostLine(was: string, now: string): string | null {
+  const lines = now.split("\n");
+  let from = 0;
+  for (const line of was.split("\n")) {
+    const at = lines.indexOf(line, from);
+    if (at < 0) return line.trim();
+    from = at + 1;
+  }
+  return null;
+}
+
+/**
+ * Why a guard fix in the checkout `top` may not stand on the manager's answer: a must-block case of
+ * the commit the work started from changed or went, or that commit holds none to compare. Null when
+ * every case is still there. A case in a fixture is data; a guard test is compared line by line.
+ */
+export function mustBlockProblem(top: string): string | null {
+  const base = featureBase(top);
+  const listed = git(top, [
+    "ls-tree",
+    "-r",
+    "--name-only",
+    base,
+    "--",
+    "tests/fixtures/guard-tiers",
+    HOOK_CASE_DIR,
+    SHELL_CASE_TEST,
+  ]);
+  const files = (listed ?? "").split("\n").filter((f) => CASE_DATA.test(f) || CASE_TEST.test(f));
+  if (files.length === 0) return `there are no must-block cases to compare at ${base}`;
+  for (const file of files) {
+    const was = git(top, ["show", `${base}:${file}`]);
+    if (was === null) return `${file} cannot be read at ${base}`;
+    const read = readTextFile(path.join(top, file));
+    const now = read.ok ? read.text.trim() : "";
+    let lost: string | null;
+    if (CASE_DATA.test(file)) {
+      const before = parseJson(was);
+      if (!before.ok) return `${file} is not JSON at ${base}`;
+      const after = parseJson(now);
+      lost = lostCase(before.value, after.ok ? after.value : undefined, file);
+    } else lost = lostLine(was, now);
+    if (lost !== null) return `a must-block case changed or went in ${file}: ${lost}`;
+  }
+  return null;
+}
+
+/**
+ * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
+ * question the options each side may answer, then the manager command and the owner command.
+ */
+function whoMayAnswerParts(file: string): { questions: string[]; commands: string[] } {
+  const none = { questions: [], commands: [] };
+  const dir = path.dirname(file);
+  if (managedRunFor(dir, path.basename(dir)) === null) return none;
+  const items = pauseOf(file).items.filter((i) => i.decision === null);
+  if (items.length === 0) return none;
+  const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
+  const readAt = containedReadAt(top, file);
+  const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
+  const lines = ["Who may answer:"];
+  for (const it of items) {
+    const manager: string[] = [];
+    const owner: string[] = [];
+    let ownerPoint = "";
+    const unprovenProof =
+      questionHeader === "UNPROVEN" ? verifyUnprovenProofOnDisk(top, file, it) : null;
# 1622 more lines of .bkit/core/engine/commands/workflow/decisions.ts not shown

### .bkit/core/engine/audits/workflows/workflow-shape.test.ts
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 46d81d934..dbb6732d6 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -23,9 +23,253 @@ const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const PHASES = ["design", "plan", "build", "debug", "ship"] as const;
 const ALL = ["auto", ...PHASES] as const;
 
+it("bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:", () => {
+  const prompt = (name: string) =>
+    fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
+  const installer = prompt("bkit-build-install-skills");
+  expect(installer).toContain("## Skills by Group");
+  expect(installer).toMatch(/Newly Installed[\s\S]*\.agents\/skills\/\{skill\}\//);
+  for (const name of [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ]) {
+    const text = prompt(name);
+    expect(text).toContain("Skills to read");
+    expect(text).toContain("SKILL — read:");
+    expect(text).not.toMatch(/not yet logged|already logged/);
+    expect(text).toMatch(/each invocation|every invocation/i);
+    expect(text).toMatch(/even when[^\n]*logged/i);
+    expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
+    expect(text).toContain("**External skills:");
+    expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
+  }
+  const remediation = prompt("bkit-build-plan-gaps-remediate");
+  expect(remediation).toContain("Holistic");
+  expect(remediation).toContain("Skills by Group");
+});
+
+it("build writers re-read briefed skills in each fresh invocation", () => {
+  const writers = [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ];
+  const files = [
+    ...writers.map((name) => `.bkit/core/prompts/${name}.md`),
+    ...writers.flatMap((name) => [
+      `.claude/agents/${name}.md`,
+      `.cursor/agents/${name}.md`,
+      `.opencode/agents/${name}.md`,
+      `.codex/agents/${name}.toml`,
+      `.agents/plugins/bkit/agents/${name}.md`,
+    ]),
+  ];
+  const clause = fs
+    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
+    .split("### build-skill-reads")[1]!
+    .split("\n### ")[0]!;
+  const texts = [
+    ...files.map((file) => [file, fs.readFileSync(path.join(REPO_ROOT, file), "utf-8")] as const),
+    [".bkit/instructions.md build-skill-reads", clause] as const,
+  ];
+  for (const [file, scope] of texts) {
+    // A skill path an earlier invocation logged is read again; no skip-if-logged wording.
+    expect(scope, `${file} skips logged paths`).not.toMatch(/not yet logged|already logged/);
+    expect(scope, `${file} each invocation`).toMatch(/each invocation|every invocation/i);
+    expect(scope, `${file} even when logged`).toMatch(/even when[^\n]*logged/i);
+    expect(scope, `${file} read before edit`).toContain("Skills to read");
+  }
+});
+
+it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
+  expect(gate).toMatch(/group/i);
+  expect(gate).toContain("build-install-skills.md");
+  const holistic = source.slice(
+    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 9 —")),
+  );
+  const readLine = holistic
+    .split("\n")
+    .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
+  expect(readLine).toBeDefined();
+  expect(readLine).not.toContain("build-install-skills.md");
+  expect(readLine).not.toContain("build-brief-*.md");
+  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
+});
+
+const holisticReadLine = () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const holistic = source.slice(
+    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 9 —")),
+  );
+  return holistic.split("\n").find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
+};
+
+it("holistic remediation reads only the newest brief of each gap group", () => {
+  const readLine = holisticReadLine();
+  expect(readLine).toBeDefined();
+  expect(readLine).not.toMatch(/build-brief-\*/);
+  expect(readLine).toMatch(
+    /`docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\{group\}-\{n\}\.md`/,
+  );
+  expect(readLine).toMatch(/highest[^\n]*`?\{n\}`?/i);
+  expect(readLine).toMatch(/(?:each|every) group[^\n]*gap|gap[^\n]*(?:each|every) group/i);
+});
+
+it("build writers open only the linked skill files their brief lists", () => {
+  const clause = fs
+    .readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8")
+    .split("### build-skill-reads")[1]!
+    .split("\n### ")[0]!;
+  const prompts = [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ].map(
+    (name) =>
+      [
+        name,
+        fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8"),
+      ] as const,
+  );
+  for (const [name, text] of [["build-skill-reads", clause] as const, ...prompts]) {
+    const line = text.split("\n").find((l) => /linked `\.md`/.test(l))!;
+    expect(line, name).toBeDefined();
+    expect(line, name).toMatch(/at most one/);
+    expect(line, name).toMatch(/brief lists/);
+    expect(line, name).not.toMatch(/in that skill folder/);
+  }
+});
+
+it("checks installation and group mapping separately at Gate 6", () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
+  const items = gate.split("\n").filter((line) => /^- \[ \]/.test(line));
+  // No single item carries both the installation check and the group mapping check.
+  for (const item of items)
+    expect(item).not.toMatch(
+      /(?:installed|installation)[\s\S]*group|group[\s\S]*(?:installed|installation)/i,
+    );
+  const installation = items.filter((item) => /installed|installation/i.test(item));
+  const mapping = items.filter((item) => /group/i.test(item));
+  expect(installation).toHaveLength(1);
+  expect(mapping).toHaveLength(1);
+  expect(mapping[0]).toContain("build-install-skills.md");
+  expect(items.length).toBeGreaterThanOrEqual(4);
+});
+
+it("bkit-build-install-skills keeps the full third-party skill quality bar", () => {
+  const installer = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-install-skills.md"),
+    "utf-8",
+  );
+  const step = installer.split(/^\d+\. /m).find((item) => item.includes("npx skills find"))!;
+  expect(step).toBeDefined();
+  expect(step).toMatch(/only when/i);
+  expect(step).toMatch(/official publisher/i);
+  expect(step).toMatch(/at least 1000 installs/);
+  expect(step).toMatch(/at least 100 stars/);
+  expect(step).toContain("Never accept an unverified personal repo");
+  // The old either-or wording accepted any "verified repo" regardless of installs.
+  expect(step).not.toMatch(/or verified repos with at least/);
+});
+
+it("holistic remediation reads only engine-validated skill paths", () => {
+  const remediation = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
+    "utf-8",
+  );
+  const holistic = remediation
+    .split("\n")
+    .filter((line) => /^(?=.*Holistic)(?=.*[Ss]kill)/.test(line));
+  expect(holistic.length).toBeGreaterThan(0);
+  for (const line of holistic) {
+    // No raw mapping read: the paths come from the group brief the engine validated.
+    expect(line).not.toMatch(/build-install-skills\.md/);
+    expect(line).not.toContain("Skills by Group");
+    expect(line).toContain("Skills to read");
+  }
+  expect(remediation).not.toMatch(/use `build-install-skills\.md`/);
+});
+
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
+it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values", () => {
+  const text = workflow("build");
+  for (const number of [8, 9, 10, 12]) {
+    const body = stepBody(text, new RegExp(`Step ${number} —`));
+    expect(body).toMatch(/loops next/);
+    expect(body).not.toMatch(
+      /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
+    );
+    const routing = body.slice(body.lastIndexOf('"{BKIT}" loops next'));
+    expect(routing).toContain("Route on `LOOP_NEXT`:");
+    expect(routing).not.toMatch(
+      /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
+    );
+    expect(body).toContain("Code failure: `NEXT_STEP` = `/bkit-debug {FID}`");
+  }
+  const verify = stepBody(text, /Step 8 —/);
+  expect(verify).toMatch(/\*\*If\*\* `VERIFY_VERDICT` = PASS → list the plan's groups/);
+  expect(verify).toContain("tests plan-check");
+  expect(verify.indexOf("tests plan-check")).toBeLessThan(verify.indexOf("loops next"));
+  expect(verify).toContain("printed `groups` hold a group numbered above `GROUP`");
+  const fixes = stepBody(text, /Step 9 —/);
+  expect(fixes).toContain("--step=build-plan-gaps-remediate ");
+  expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
+  expect(fixes).toContain("--number=9");
+  expect(fixes).toContain('--who="{HELPER_WHO}"');
+  expect(fixes.match(/steps finish[^\n]*--number=9/g)).toHaveLength(2);
+  expect(fixes).toMatch(
+    /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
+  );
+  const failureFix = stepBody(text, /Step 14 —/);
+  expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
+  expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
+  expect(failureFix).toContain(
+    "`Fix now` `Sensitive files` entry, each answered by `owner` or `manager`",
+  );
+  expect(failureFix).toContain("build-decision-*.md");
+  expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
+});
+
+it("Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1", () => {
+  for (const [number, occurrences, lines] of [
+    [8, 26, 26],
+    [9, 19, 14],
+    [10, 27, 24],
+  ]) {
+    const body = stepBody(workflow("build"), new RegExp(`Step ${number} —`));
+    expect([...body.matchAll(/\*\*(?:If|Else if|Else)\*\*/g)].length).toBeLessThan(occurrences!);
+    expect(
+      body.split("\n").filter((line) => /\*\*(?:If|Else if|Else)\*\*/.test(line)).length,
+    ).toBeLessThan(lines!);
+  }
+});
+
+it("Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides", () => {
+  const text = workflow("build");
+  const body = stepBody(text, /Step 10 —/);
+  expect(body).not.toMatch(/^(?:8|9|10|11)\. /m);
+  expect(body).not.toMatch(
+    /HOLISTIC_ATTEMPT[^\n]*(?:unset|not held)|(?:unset|not held)[^\n]*HOLISTIC_ATTEMPT/,
+  );
+  expect(body).not.toMatch(/status route[^\n]*--require=gate|GATE_VERDICT[^\n]*(?:unset|not held)/);
+  expect(text).not.toMatch(/VERIFY_VERDICT = PASS|HOLISTIC_VERDICT = PASS/);
+});
+
 describe("workflow queue handoffs", () => {
   it("close issues labels lines pass the lifecycle --next value", () => {
     for (const tracker of ["github", "linear", "jira"] as const) {
@@ -240,6 +484,119 @@ describe("interrupted reviewers", () => {
   });
 });
 
+it("every workflow routes a helper the provider stopped", () => {
+  const routes = ["build", "debug", "design", "plan"].map((phase) => {
+    const source = workflow(phase);
+    const route = bulletBlock(source, "Provider stop");
+    const at = source.indexOf("\n- **Provider stop:**");
+    expect(at, phase).toBeGreaterThan(source.indexOf("\n- **Friction:**"));
+    expect(at, phase).toBeLessThan(source.indexOf("\n- **Finish:**"));
+    return route;
+  });
+  expect(new Set(routes).size).toBe(1);
+
+  const route = routes[0]!.replace(/[*`]/g, "");
+  expect(route).toMatch(/provider stops a helper/i);
+  expect(route).toMatch(/once more[^.]*fresh|fresh[^.]*once more/i);
+  // Nothing of the stopped helper may still run when the next one starts.
+  expect(route).toMatch(
+    /check it has ended and none of its commands still run[^.]*\.[^.]*Start fresh once more/i,
+  );
+  expect(route).toMatch(/stop only its own by process ID/);
+  expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
+});
+
+it("the check for leftover commands lists processes by name only", () => {
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const places = [
+    ...["build", "debug", "design", "plan"].map(
+      (phase) =>
+        [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
+    ),
+    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
+    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
+  ];
+  for (const [place, text] of places) {
+    // A listing with full command lines can print a key passed as an argument.
+    const listings = [...text.matchAll(/`(ps [^`]*)`/g)].map((match) => match[1]);
+    expect(listings, place).toEqual(["ps -Ao pid,comm"]);
+  }
+});
+
+it("the check for leftover commands ties a process to the helper's checkout", () => {
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const bullets = ["build", "debug", "design", "plan"].map(
+    (phase) =>
+      [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
+  );
+  const sections = [
+    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
+    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
+  ];
+  for (const [place, text] of [...bullets, ...sections]) {
+    // A process number and a program name do not show whose command it is.
+    expect(text, place).toContain('`lsof -d cwd | grep "{WORKTREE_PATH}"`');
+    expect(text.replace(/[*`]/g, ""), place).toMatch(
+      /stop only (?:its own|one that the helper started,?) by (?:its )?process ID/i,
+    );
+  }
+  for (const [place, text] of sections) {
+    expect(text.replace(/[*`]/g, ""), place).toMatch(
+      /without lsof,[^.]*ps -Ao pid,comm[^.]*stop none that you cannot tie to the helper/i,
+    );
+  }
+});
+
+it("every manage prompt takes the helper budget from tests progress", () => {
+  for (const rel of [
+    ".claude/commands/manage.md",
+    ".cursor/commands/manage.md",
+    ".opencode/commands/manage.md",
+    ".agents/plugins/bkit/skills/manage/SKILL.md",
+    ".agents/skills/manage/SKILL.md",
+  ]) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    expect(text, rel).not.toContain("20-minute timer");
+    const budget = text.split("\n").find((line) => line.includes("20-minute budget"));
+    expect(budget, `${rel}: missing the helper budget`).toBeDefined();
+    expect(budget, rel).toContain("bkit tests progress");
+    expect(budget, rel).toContain("--budget-ms=1200000");
+    expect(budget, rel).toMatch(/at most `remainingMs` later/);
+    expect(budget, rel).toMatch(/`\.bkit\/workflows\.md` § Helper fallback accounting/);
+  }
+
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const section = catalog.split("\n## Helper fallback accounting\n")[1]!.split("\n## ")[0]!;
+  for (const flag of ["--who", "--checkout", "--invocation", "--budget-ms", "--snapshot"])
+    expect(section, flag).toContain(flag);
+  expect(section).toMatch(/before (?:the|a) restart/i);
+  expect(section).toMatch(/no command it started still runs/i);
+});
+
+it("the plan-currency prompt reads each diff from files by path", () => {
+  const name = "bkit-build-plan-current";
+  for (const rel of [
+    `.bkit/core/prompts/${name}.md`,
+    `.claude/agents/${name}.md`,
+    `.cursor/agents/${name}.md`,
+    `.opencode/agents/${name}.md`,
+    `.codex/agents/${name}.toml`,
+    `.agents/plugins/bkit/agents/${name}.md`,
+  ]) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    const steps = text.split(/\n(?=\d+\. )/);
+    const run = steps.find((step) => step.includes("bkit tasks currency --plan="));
+    expect(run, `${rel}: no currency step`).toBeDefined();
+    expect(run, rel).toContain("`files`");
+    const read = steps.find((step) => /^\d+\. For each matched task, read /.test(step));
+    expect(read, `${rel}: no step reading the diffs`).toBeDefined();
+    expect(read, rel).toContain("`files`");
+    expect(read, rel).toMatch(/\bpaths?\b/);
+    // No diff is looked for under a task.
+    expect(text, rel).not.toMatch(/task's matched paths, needles and diff hunks/);
+  }
+});
+
 describe("finish repair", () => {
   it("continues after a successful finish repair in every phase", () => {
     const failedRetry =
@@ -721,7 +1078,9 @@ describe("resume facts", () => {
     expect(step2.slice(hold)).toContain(
       "`decisions counts` (ordinary) or `decisions check` (resume)",
     );
-    expect(step2.slice(hold)).toMatch(/`show` as `PAUSE_SHOW`, empty when null/);
+    expect(step2.slice(hold)).toMatch(
+      /`show` as `PAUSE_SHOW` and its `handoverShow` as `PAUSE_HANDOVER_SHOW`, each empty when null/,
+    );
     const ask = pause.slice(pause.indexOf("\n4. Ask the owner"), pause.indexOf("\n5. "));
     expect(ask).toMatch(/word for word[^\n]*`PAUSE_SHOW`/);
     expect(ask).not.toMatch(/after repair|decisions counts/);
@@ -729,14 +1088,17 @@ describe("resume facts", () => {
 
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
@@ -824,6 +1186,34 @@ describe("pre-worktree commit", () => {
 });
 
 describe("Failure Path", () => {
+  it("every handover that pushes the record ends the final message with its localDev line", () => {
+    const shows = /^(?=.*`localDev\.line`)(?=.*final message)/im;
+    // The question stops of build and debug may take the Failure Path's route, checked here too.
+    const showsOrDelegates = new RegExp(
+      `${shows.source}|Route:? (?:as )?.*\\*\\*Failure Path\\*\\* step 5`,
+      "im",
+    );
+    const sites: Array<[string, RegExp, RegExp]> = [
+      ["design", /Failure Path/, shows],
+      ["plan", /Failure Path/, shows],
+      ["build", /Failure Path/, shows],
+      ["build", /Decision Pause/, showsOrDelegates],
+      ["debug", /Failure Path/, shows],
+      ["debug", /Loop Question/, showsOrDelegates],
+      ["ship", /Failure Path/, shows],
+      ["ship", /Merge Question/, shows],
+    ];
+    const silent = sites.filter(([name, heading, accepted]) => {
+      const lines = section(workflow(name), heading).split("\n");
+      const push = lines.findIndex((l) =>
+        /"\{BKIT\}" workflows handover --post\b.* --(?:push|flush)\b/.test(l),
+      );
+      expect(push, `${name} ${heading}: no pushing handover`).toBeGreaterThanOrEqual(0);
+      return !accepted.test(lines.slice(push + 1).join("\n"));
+    });
+    expect(silent.map(([name, heading]) => `bkit-${name}.md ${heading.source}`)).toEqual([]);
+  });
+
   it.each(PHASES)("%s records the failure through one `workflows fail` call", (name) => {
     const failure = section(workflow(name), /Failure Path/);
     const calls = commandLines(failure, "workflows fail");
@@ -942,7 +1332,9 @@ describe("Failure Path", () => {
   it("bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch", () => {
     const build = workflow("build");
     for (const part of [section(build, /Failure Path/), section(build, /Decision Pause/)]) {
-      const calls = commandLines(part, "workflows handover").map((l) => l.trim());
+      const calls = commandLines(part, "workflows handover")
+        .map((l) => l.trim())
+        .filter((l) => !l.includes("--no-comment"));
       const pushing = calls.filter((l) => l.includes("--push"));
       const local = calls.filter((l) => !l.includes("--push"));
       expect(pushing).toHaveLength(1);
@@ -1315,7 +1707,9 @@ describe("build", () => {
       ["build-close-workflow", "build-create-pr"],
       ["build-group-gate", "build-plan-verify"],
       ["build-group-start", "build-plan-tasks", "build-plan-tests"],
-      ["build-holistic-gate", "build-plan-gaps-remediate-holistic", "build-plan-verify-holistic"],
+      ["build-holistic-gate", "build-plan-verify-holistic"],
+      ["build-plan-gaps-remediate", "build-plan-gaps-remediate-holistic"],
+      ["build-summary", "build-test-proof"],
     ]);
     // Each finish line posts the number and title of its own table row.
     expect(commentNumberProblems(build)).toEqual([]);
@@ -1448,20 +1842,26 @@ describe("build", () => {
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
 
+  it("Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation", () => {
+    const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
+    expect(step9).toContain(
+      "Keep `LOOP` unless a `step` printed: then holistic for `build-plan-gaps-remediate-holistic`, else verify.",
+    );
+    expect(step9).not.toContain("Restore unheld `LOOP`");
+  });
+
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
 
# 1250 more lines of .bkit/core/engine/audits/workflows/workflow-shape.test.ts not shown

### .bkit/core/engine/install/cloud-env.test.ts
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 2f3b1121d..476284eef 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -1,7 +1,8 @@
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   UNAVAILABLE_RELPATH,
   parseEnvrc,
@@ -9,8 +10,11 @@ import {
   resolveConsumerPnpm,
   renderCorepackLine,
   resolveCloudEnvVars,
+  renderCloudAgentRoute,
   renderCloudEnvBlock,
   renderCloudEnvNotes,
+  renderCloudKeysFile,
+  renderCloudFinalCheck,
   extractContextFetchProvisionRecipes,
   renderCloudContextFetchProvision,
   renderCloudCacheBust,
@@ -20,26 +24,27 @@ import {
   writeCursorCliPermissionsArtifact,
   extractMcpServers,
   resolveClaudeDerivedAllows,
-  renderCloudNetworkAllowlist,
   resolveNetworkAllowlist,
   cloudRepoPath,
   renderCloudWorkspaceTrust,
   cloudAutoModeEnvironment,
   renderCloudUserSettings,
   BKIT_SHIPPED_NETWORK_DOMAINS,
-  BKIT_SHIPPED_NETWORK_HOSTS,
   deriveEgressEntries,
   proposeEgressBase,
   isIpLiteral,
   writeClaudeCloudDoc,
   extractCloudToolchainScript,
   renderCursorContextFetchProvision,
-  renderCursorNetworkAllowlist,
   writeCursorCloudDoc,
-  renderCodexNetworkAllowlist,
   writeCodexCloudDoc,
+  writeAntigravityCloudDoc,
+  ANTIGRAVITY_CLOUD_RELPATH,
+  CLAUDE_CLOUD_RELPATH,
+  CODEX_CLOUD_RELPATH,
+  CURSOR_CLOUD_RELPATH,
+  cloudKeysRelpath,
   SESSION_HIJACK_KEYS,
-  egressFingerprint,
 } from "./cloud-env";
 import {
   OPENCODE_PROVIDER_DEFAULTS,
@@ -48,7 +53,9 @@ import {
   MULTI_TENANT_APEXES,
   type OpencodeProvider,
 } from "../shared/egress";
+import { compareSemver } from "../shared/bkit-latest";
 import { isOpencodeProvider } from "../render/models";
+import { readTemplate } from "../render/parts";
 import { parsePins } from "../commands/ci/pins";
 import { ISSUE_TRACKERS } from "./manifest";
 import { buildCursorShellDeny } from "./shell-permissions";
@@ -70,6 +77,24 @@ function write(rel: string, content: string): void {
   fs.writeFileSync(abs, content, "utf-8");
 }
 
+/** The lines under `# {heading}` in a keys file, or null when the heading is absent. */
+function envSection(keys: string, heading: "Needed" | "Optional"): string[] | null {
+  const section = `\n${keys}`.split(`\n# ${heading}\n`)[1]?.split("\n# Optional\n")[0];
+  return section === undefined ? null : section.trimEnd().split("\n");
+}
+
+/** The `#!/bin/bash` script that a rendered doc asks the reader to paste. */
+function setupScript(doc: string): string {
+  return String(/```bash\n(#!\/bin\/bash\n[\s\S]*?)```/.exec(doc)?.[1]);
+}
+
+/** The steps `text` holds, ordered by first occurrence; equals `steps` when all are there in order. */
+function stepsAsMet(text: string, steps: string[]): string[] {
+  return steps
+    .filter((step) => text.includes(step))
+    .sort((x, y) => text.indexOf(x) - text.indexOf(y));
+}
+
 describe("parseEnvrc", () => {
   it("extracts dotenv targets in order, unsets (single + multi), and exports", () => {
     const { dotenvFiles, unsets, exports } = parseEnvrc(
@@ -88,6 +113,25 @@ describe("parseEnvrc", () => {
     expect(unsets).toEqual(["UPSTASH_REDIS_REST_URL", "FOO", "BAR"]);
     expect(exports).toEqual([["DIRECT", "hello world"]]);
   });
+
+  it("reads an export over several lines, drops a trailing comment and gives null for an open quote", () => {
+    const { exports, unsets } = parseEnvrc(
+      [
+        'export PEM="a',
+        "unset INSIDE",
+        'b"',
+        "export N=1 # one",
+        'export OPEN="x',
+        "unset FOO",
+      ].join("\n"),
+    );
+    expect(exports).toEqual([
+      ["PEM", "a\nunset INSIDE\nb"],
+      ["N", "1"],
+      ["OPEN", null],
+    ]);
+    expect(unsets).toEqual(["FOO"]);
+  });
 });
 
 describe("parseDotenv", () => {
@@ -112,6 +156,42 @@ describe("parseDotenv", () => {
       ["URL", "postgres://u:p@host/db?a=b"],
     ]);
   });
+
+  it.each([
+    [
+      "a quoted value over several lines",
+      'PEM="-----BEGIN\nabc==\n-----END"\nB=2',
+      "-----BEGIN\nabc==\n-----END",
+    ],
+    ["single quotes over several lines", "PEM='{\n  \"a\": 1\n}' # json\nB=2", '{\n  "a": 1\n}'],
+    ["Windows line endings", 'PEM="x\r\ny"\r\nB=2\r\n', "x\ny"],
+    [
+      "an escaped quote at the end of an inner line",
+      'PEM="say \\"hi\\"\nmore"\nB=2',
+      'say \\"hi\\"\nmore',
+    ],
+    ["a value that ends with a backslash", 'PEM="C:\\dir\\"\nB=2', "C:\\dir\\"],
+    ["quotes inside the quotes", 'PEM="{"a":"b"}"\nB=2', '{"a":"b"}'],
+    ["a comment after an unquoted value", "PEM=value # comment\nB=2", "value"],
+    ["a comment in place of a value", "PEM= # fill in\nB=2", ""],
+    ["a # with no space before it", "PEM=https://x/#frag\nB=2", "https://x/#frag"],
+    ["a # inside quotes, then a comment", 'PEM="a # b" # say "hi"\nB=2', "a # b"],
+  ])("reads %s", (_name, content, value) => {
+    expect(parseDotenv(content)).toEqual([
+      ["PEM", value],
+      ["B", "2"],
+    ]);
+  });
+
+  it("gives null for a quote that never closes, and reads the keys after it", () => {
+    // `abc==` looks like a key, but it is the end of the unread value.
+    expect(parseDotenv('PEM="-----BEGIN\nabc==\nB="x"\nC=\'it\nD=4')).toEqual([
+      ["PEM", null],
+      ["B", "x"],
+      ["C", null],
+      ["D", "4"],
+    ]);
+  });
 });
 
 describe("resolveConsumerPnpm / renderCorepackLine", () => {
@@ -176,12 +256,12 @@ describe("resolveCloudEnvVars", () => {
     ]);
   });
 
-  it.each(SESSION_HIJACK_KEYS)("never lets %s into the paste block", (key) => {
+  it.each(SESSION_HIJACK_KEYS)("never lets %s into the keys file", (key) => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", ["BKIT_GH_TOKEN=real", `${key}=sk-must-not-leak`].join("\n"));
 
     const res = resolveCloudEnvVars(tmpDir);
-    const block = renderCloudEnvBlock(res);
+    const block = renderCloudKeysFile("codex", res);
 
     expect(res.hijackDropped).toContain(key);
     expect(res.included.map(([k]) => k)).not.toContain(key);
@@ -190,7 +270,7 @@ describe("resolveCloudEnvVars", () => {
     expect(block).toContain("BKIT_GH_TOKEN=real");
   });
 
-  it("never lets BKIT_OPENAI_API_KEY into the paste block", () => {
+  it("never lets BKIT_OPENAI_API_KEY into the keys file", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(
       ".bkit/.env",
@@ -198,7 +278,7 @@ describe("resolveCloudEnvVars", () => {
     );
 
     const res = resolveCloudEnvVars(tmpDir);
-    const block = renderCloudEnvBlock(res);
+    const block = renderCloudKeysFile("codex", res);
 
     expect(res.included.map(([k]) => k)).not.toContain("BKIT_OPENAI_API_KEY");
     expect(block).not.toContain("BKIT_OPENAI_API_KEY");
@@ -215,21 +295,161 @@ describe("resolveCloudEnvVars", () => {
   });
 });
 
-describe("renderCloudEnvBlock", () => {
-  it("emits only the resolved lines when every baseline token resolved", () => {
+describe("renderCloudKeysFile / renderCloudEnvBlock", () => {
+  const tracker = (name: string) =>
+    write("package.json", JSON.stringify({ name: "c", bkit: { tracker: { default: name } } }));
+
+  it("splits needed from optional keys, and the guide names them without a value", () => {
+    tracker("linear");
     write(".envrc", "dotenv_if_exists .bkit/.env");
-    write(".bkit/.env", ["BKIT_GH_TOKEN=real", "APP_URL=https://x"].join("\n"));
-    const block = renderCloudEnvBlock(resolveCloudEnvVars(tmpDir));
-    expect(block.split("\n")).toEqual(["BKIT_GH_TOKEN=real", "APP_URL=https://x"]);
+    write(
+      ".bkit/.env",
+      [
+        "APP_URL=https://x",
+        "BKIT_JIRA_API_KEY=jira-value",
+        "BKIT_LINEAR_API_KEY=lin",
+        "BKIT_OTHER=o",
+        "BKIT_GH_TOKEN=real",
+      ].join("\n"),
+    );
+    const res = resolveCloudEnvVars(tmpDir);
+    const keys = renderCloudKeysFile("codex", res);
+    expect(envSection(keys, "Needed")).toEqual([
+      "BKIT_GH_TOKEN=real",
+      "BKIT_LINEAR_API_KEY=lin",
+      "APP_URL=https://x",
+    ]);
+    expect(envSection(keys, "Optional")).toEqual(["BKIT_JIRA_API_KEY=jira-value", "BKIT_OTHER=o"]);
+
+    const guide = renderCloudEnvBlock("codex", res);
+    const bullet = (heading: string) => guide.split("\n").find((l) => l.includes(`# ${heading}`));
+    expect(bullet("Needed")).toMatch(/`BKIT_GH_TOKEN`, `BKIT_LINEAR_API_KEY`, `APP_URL`/);
+    expect(bullet("Optional")).toMatch(/`BKIT_JIRA_API_KEY`, `BKIT_OTHER`/);
+    expect(guide).not.toMatch(/^[A-Z_]+=/m);
+    expect(guide).not.toContain("https://x");
+    expect(guide).not.toContain("jira-value");
   });
 
-  it("emits a placeholder line for an absent baseline token", () => {
+  it("emits a placeholder line for an absent baseline token, and no empty optional section", () => {
     write(".envrc", "dotenv_if_exists .bkit/.env");
     write(".bkit/.env", "APP_URL=https://x");
-    const lines = renderCloudEnvBlock(resolveCloudEnvVars(tmpDir)).split("\n");
-    expect(lines[0]).toBe("APP_URL=https://x");
-    expect(lines[1]).toMatch(/^BKIT_GH_TOKEN=<PAT/);
+    const res = resolveCloudEnvVars(tmpDir);
+    const keys = renderCloudKeysFile("codex", res);
+    const lines = envSection(keys, "Needed")!;
+    expect(lines[0]).toMatch(/^BKIT_GH_TOKEN=<PAT/);
+    expect(lines[1]).toBe("APP_URL=https://x");
     expect(lines).toHaveLength(2);
+    expect(envSection(keys, "Optional")).toBeNull();
+    const guide = renderCloudEnvBlock("codex", res);
+    expect(guide).not.toContain("<PAT");
+    expect(guide).not.toContain("# Optional");
+  });
+
+  it.each([
+    ["claude", /Anyone who uses this environment can read the keys/],
+    ["cursor", /only the person who runs the Cloud Agent can see a secret/],
+    ["codex", /anyone who can start a task in this environment/],
+    ["antigravity", /Code and commands that run in the environment can read/],
+  ] as const)("%s: says the first check needs no keys and who can read them", (host, readers) => {
+    const block = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir));
+    const prose = block.replaceAll("\n", " ");
+    expect(prose).toMatch(/first check[^.]*needs no keys/i);
+    expect(prose).toMatch(readers);
+  });
+
+  it.each(["claude", "cursor", "codex", "antigravity"] as const)(
+    "%s: the guide names the keys file and leaves its comment lines out of the paste",
+    (host) => {
+      const prose = renderCloudEnvBlock(host, resolveCloudEnvVars(tmpDir)).replaceAll("\n", " ");
+      expect(prose).toContain(`\`${cloudKeysRelpath(host)}\``);
+      expect(prose).toMatch(/your own editor/);
+      expect(prose).toMatch(/Leave out the comment lines/);
+    },
+  );
+});
+
+describe("cloud env values that need care", () => {
+  const PEM = "-----BEGIN KEY-----\nabc==\n-----END KEY-----";
+  const HOSTS = ["claude", "cursor", "codex", "antigravity"] as const;
+
+  function rendered(host: (typeof HOSTS)[number], env: string): { block: string; notes: string } {
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(".bkit/.env", `BKIT_GH_TOKEN=real\n${env}`);
+    const res = resolveCloudEnvVars(tmpDir);
+    const notes = renderCloudEnvBlock(host, res) + renderCloudEnvNotes(host, res);
+    return { block: renderCloudKeysFile(host, res), notes };
+  }
+
+  it("claude: carries a value over several lines in quotes", () => {
+    const { block, notes } = rendered("claude", `APP_PEM='${PEM}'\nAFTER=1`);
+    expect(block).toContain(`\nAPP_PEM="${PEM}"\nAFTER=1\n`);
+    expect(notes).toContain("holds 3 keys");
+    expect(notes).toMatch(/^- [^\n]*`# Needed`[^\n]*`APP_PEM`/m);
+    expect(notes).not.toMatch(/Left out[^\n]*`APP_PEM`/);
+    expect(notes).not.toContain("BEGIN KEY");
+  });
+
+  it.each(["cursor", "codex", "antigravity"] as const)(
+    "%s: leaves a value over several lines out and names the key",
+    (host) => {
+      const { block, notes } = rendered(host, `APP_PEM="${PEM}"\nAFTER=1`);
+      expect(block).not.toContain("APP_PEM");
+      expect(block).not.toContain("BEGIN KEY");
+      expect(block).toContain("\nAFTER=1\n");
+      expect(notes).toContain("holds 2 keys");
+      expect(notes).toMatch(/^- \*\*Left out[^\n]*`APP_PEM`/m);
+      expect(notes).not.toContain("BEGIN KEY");
+    },
+  );
+
+  it.each(HOSTS)("%s: leaves an unclosed quote out and names the key, never its value", (host) => {
+    const { block, notes } = rendered(host, 'APP_PEM="-----BEGIN\nc2VjcmV0==\nAFTER=1');
+    expect(block).not.toContain("APP_PEM");
+    expect(block).toContain("\nAFTER=1\n");
+    expect(notes).toContain("holds 2 keys");
+    expect(notes).toMatch(/^- \*\*Left out[^\n]*quote[^\n]*`APP_PEM`/m);
+    expect(block + notes).not.toContain("c2VjcmV0");
+    expect(block + notes).not.toContain("-----BEGIN");
+  });
+
+  it.each(HOSTS)("%s: quotes a value that a reader would cut or strip, and no other", (host) => {
+    const { block } = rendered(
+      host,
+      [
+        'HASH="a # b"',
+        "FRAGMENT=https://x/#top",
+        "PADDED=' x '",
+        `INNER='"x"'`,
+        `BOTH='say "hi" #1'`,
+        'JSON=\'{"a":"b c"}\'',
+        "PLAIN=x y",
+      ].join("\n"),
+    );
+    expect(envSection(block, "Needed")!.filter((l) => !l.startsWith("BKIT_"))).toEqual([
+      'HASH="a # b"',
+      'FRAGMENT="https://x/#top"',
+      'PADDED=" x "',
+      `INNER='"x"'`,
+      `BOTH='say "hi" #1'`,
+      'JSON={"a":"b c"}',
+      "PLAIN=x y",
+    ]);
+  });
+
+  it("leaves out a value that no quotes can carry, and names the key", () => {
+    const { block, notes } = rendered("claude", `ODD="it's \"x\" # y"`);
+    expect(block).not.toContain("ODD");
+    expect(notes).toMatch(/^- \*\*Left out[^\n]*`ODD`/m);
+  });
+
+  it("uses a later source over an unclosed quote, and an unclosed quote over an earlier source", () => {
+    write(".envrc", "dotenv .env.a\ndotenv .env.b\nunset GONE");
+    write(".env.a", 'A="open\nB=old\nGONE="open');
+    write(".env.b", 'A=new\nB="open');
+    const res = resolveCloudEnvVars(tmpDir);
+    expect(res.included).toEqual([["A", "new"]]);
+    expect(res.unclosedSkipped).toEqual(["B"]);
+    expect(res.unset).toEqual(["GONE"]);
   });
 });
 
@@ -240,17 +460,29 @@ describe("renderCloudEnvNotes", () => {
       ".bkit/.env",
       ["BKIT_GH_TOKEN=x", "BKIT_ANTHROPIC_API_KEY=y", "SECRET_DROP=z", "EMPTY="].join("\n"),
     );
-    const notes = renderCloudEnvNotes(resolveCloudEnvVars(tmpDir));
-    expect(notes).toContain("resolved");
+    const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
+    expect(notes).toContain("holds 1 key from `.bkit/.env`");
     expect(notes).toContain("SECRET_DROP");
     expect(notes).toContain("BKIT_ANTHROPIC_API_KEY");
     expect(notes).toContain("EMPTY");
   });
 
+  it("names the configured tracker's key when no env file sets it", () => {
+    write("package.json", JSON.stringify({ name: "x", bkit: { tracker: { default: "jira" } } }));
+    const missing = /\*\*Needed but not found:\*\* `BKIT_JIRA_API_KEY`/;
+    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).toMatch(missing);
+    write(".envrc", "dotenv_if_exists .bkit/.env");
+    write(".bkit/.env", "BKIT_GH_TOKEN=x");
+    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).toMatch(missing);
+    write(".bkit/.env", "BKIT_GH_TOKEN=x\nBKIT_JIRA_API_KEY=y");
+    expect(renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir))).not.toMatch(missing);
+  });
+
   it("emits a no-.envrc message when none exists", () => {
     write("package.json", JSON.stringify({ name: "x" }));
-    const notes = renderCloudEnvNotes(resolveCloudEnvVars(tmpDir));
+    const notes = renderCloudEnvNotes("claude", resolveCloudEnvVars(tmpDir));
     expect(notes).toContain("No `.envrc` found");
+    expect(notes).not.toContain("above");
     expect(notes).toContain("Copy `.bkit/templates/.envrc` to the repo root");
     expect(notes).not.toContain("seeds one");
   });
@@ -273,7 +505,6 @@ describe("template generation sentinels", () => {
 
   it("template carries the generation sentinels the module substitutes", () => {
     expect(template).toContain("@@CLOUD_CACHE_BUST@@");
-    expect(template).toContain("@@CLOUD_NETWORK_ALLOWLIST@@");
     expect(template).toContain("@@CLOUD_ENV_VARS@@");
     expect(template).toContain("@@CLOUD_ENV_NOTES@@");
     expect(template).toContain("@@CLOUD_COREPACK@@");
@@ -284,7 +515,7 @@ describe("template generation sentinels", () => {
   });
 
   it("trust + user-settings sentinels sit AFTER the jq install (both regions need jq)", () => {
-    const jqIdx = template.indexOf("install -m 0755 jq-linux-amd64 /usr/local/bin/jq");
+    const jqIdx = template.indexOf('install -m 0755 jq-linux-amd64 "$TOOLS_PREFIX/bin/jq"');
     expect(jqIdx).toBeGreaterThan(-1);
     expect(template.indexOf("@@CLOUD_WORKSPACE_TRUST@@")).toBeGreaterThan(jqIdx);
     expect(template.indexOf("@@CLOUD_USER_SETTINGS@@")).toBeGreaterThan(jqIdx);
@@ -296,9 +527,9 @@ describe("template generation sentinels", () => {
 
   it("installs the pinned Node onto PATH before corepack runs", () => {
     const extractIdx = template.indexOf(
-      'tar -xJf "node-v${NODE_VERSION}-linux-x64.tar.xz" -C /usr/local --strip-components=1',
+      'tar -xJf "node-v${NODE_VERSION}-linux-x64.tar.xz" -C "$TOOLS_PREFIX" --strip-components=1',
     );
-    const pathIdx = template.indexOf('export PATH="/usr/local/bin:$PATH"');
+    const pathIdx = template.indexOf('export PATH="$TOOLS_PREFIX/bin:$PATH"');
     expect(extractIdx).toBeGreaterThan(-1);
     expect(template).toContain(
       'echo "${NODE_SHA256}  node-v${NODE_VERSION}-linux-x64.tar.xz" | sha256sum -c -',
@@ -307,14 +538,16 @@ describe("template generation sentinels", () => {
     expect(template.indexOf("@@CLOUD_COREPACK@@")).toBeGreaterThan(pathIdx);
   });
 
-  it("pins a Node major that satisfies package.json engines.node", () => {
+  it("pins a Node version that satisfies the full package.json engines.node floor", () => {
     const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf-8")) as {
       engines: { node: string };
     };
-    const minMajor = Number(/^>=(\d+)/.exec(pkg.engines.node)?.[1]);
+    // A floor that names only a major would admit the releases below the full version.
+    const floor = /^>=(\d+\.\d+\.\d+)$/.exec(pkg.engines.node)?.[1];
+    expect(floor, `engines.node ${pkg.engines.node} names a full version`).toBeDefined();
     const nodeVersion = pins(template).get("NODE_VERSION");
-    expect(minMajor).toBeGreaterThan(0);
-    expect(Number(nodeVersion?.split(".")[0])).toBeGreaterThanOrEqual(minMajor);
+    expect(nodeVersion).toBeDefined();
+    expect([0, 1]).toContain(compareSemver(nodeVersion!, floor!));
   });
 
   it("pairs every download *_VERSION with a *_SHA256", () => {
@@ -487,33 +720,9 @@ describe("writeClaudeCloudDoc — end-to-end render (real template)", () => {
     const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
     expect(out).toMatch(/# cache-bust \d{4}-\d{2}-\d{2}-2\n/);
   });
-
-  it("renders the always-Custom block with shipped hosts when no allowed-domains are declared", () => {
-    writeClaudeCloudDoc(tmpDir, TOKENS);
-    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
-    // The tick instruction reaches the zero-declared path too. Without it a
-    // zero-declaration consumer drops to a bare Custom list and loses PyPI, crates.io,
-    // the Go proxy and the cloud SDK hosts the "also include defaults" tick preserves.
-    expect(out).toContain("Also include default list");
-    expect(out).toContain("githubcopilot.com");
-  });
-
-  it("renders the Custom allowlist when allowed-domains are declared", () => {
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n## Cloud\n\n" +
-        "<!-- allowed-domains:start -->\nsentry.io\n*.vercel.com\n<!-- allowed-domains:end -->\n",
-    );
-    writeClaudeCloudDoc(tmpDir, TOKENS);
-    const out = fs.readFileSync(path.join(tmpDir, ".claude", "bkit-cloud.md"), "utf-8");
-    expect(out).toContain("Set to **Custom**");
-    expect(out).toContain("Also include default list");
-    expect(out).toMatch(/sentry\.io\n\*\.sentry\.io/);
-    expect(out).toMatch(/vercel\.com\n\*\.vercel\.com/);
-  });
 });
 
-describe("extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllowlist", () => {
+describe("extractAllowedDomains / expandAllowedDomains / resolveNetworkAllowlist", () => {
   it("returns [] when context.md is absent or has no allowed-domains block", () => {
     expect(extractAllowedDomains(tmpDir)).toEqual([]);
     write(".agents/context.md", "<!-- bkit:end -->\nno domains here\n");
@@ -564,30 +773,6 @@ describe("extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllow
     expect(networkAllowlistBases([])).toEqual([]);
   });
 
-  it("renders the always-Custom block (with pointer) when nothing is declared", () => {
-    const out = renderCloudNetworkAllowlist(tmpDir);
-    expect(out).toContain("Also include default list");
-    // the pointer prose renders alongside the always-Custom block
-    expect(out).toContain("No `allowed-domains` block is declared");
-    expect(out).toContain("```text");
-  });
-
-  it("renderCloudNetworkAllowlist names the .bkit/allowlist.json fingerprint and the BKIT_CLOUD_ALLOWLIST_FINGERPRINT step", () => {
-    write(
-      ".agents/context.md",
# 1204 more lines of .bkit/core/engine/install/cloud-env.test.ts not shown

