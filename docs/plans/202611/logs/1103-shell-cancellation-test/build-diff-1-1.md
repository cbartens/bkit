# partial diff coverage: 6c9eb347aeab1e676144af4c479742910ea8f2e8...HEAD has 10847 diff lines across 306 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit/agents/bkit-audit-generate.md, .agents/plugins/bkit/agents/bkit-build-challenge-1.md, .agents/plugins/bkit/agents/bkit-build-challenge-2.md, .agents/plugins/bkit/agents/bkit-build-install-skills.md, .agents/plugins/bkit/agents/bkit-build-plan-convert.md, .agents/plugins/bkit/agents/bkit-build-plan-current.md, .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md, .agents/plugins/bkit/agents/bkit-build-plan-tasks.md, .agents/plugins/bkit/agents/bkit-build-plan-tests.md, .agents/plugins/bkit/agents/bkit-build-plan-verify.md, .agents/plugins/bkit/agents/bkit-debug-abort-handover.md, .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md, .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md, .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md, .agents/plugins/bkit/agents/bkit-debug-failure-soak.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md, .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md, .agents/plugins/bkit/agents/bkit-design-review-1.md, .agents/plugins/bkit/agents/bkit-design-update.md, .agents/plugins/bkit/agents/bkit-plan-generate.md, .agents/plugins/bkit/agents/bkit-plan-review-1.md, .agents/plugins/bkit/agents/bkit-plan-review-2.md, .agents/plugins/bkit/agents/bkit-plan-scope-check.md, .agents/plugins/bkit/agents/bkit-plan-update.md, .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md, .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md, .agents/plugins/bkit/agents/bkit-ship-update-docs.md, .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md, .agents/plugins/bkit/agents/bkit-utility-update-decisions.md, .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md, .agents/plugins/bkit/agents/bkit-utility-update-documentation.md, .agents/plugins/bkit/agents/bkit-utility-update-failures.md, .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md, .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md, .agents/plugins/bkit/agents/bkit-utility-update-tracker.md, .agents/plugins/bkit/skills/bkit-auto/SKILL.md, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/rules.md, .agents/skills/bkit-auto/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .bkit/authoring.md, .bkit/core/.agents/rules.md, .bkit/core/.bkit/authoring.md, .bkit/core/.bkit/workflows.md, .bkit/core/docs/templates/bkit-audit-adoption.md, .bkit/core/docs/templates/bkit-audit-analytics.md, .bkit/core/docs/templates/bkit-audit-architecture.md, .bkit/core/docs/templates/bkit-audit-config.md, .bkit/core/docs/templates/bkit-audit-database.md, .bkit/core/docs/templates/bkit-audit-deferrals.md, .bkit/core/docs/templates/bkit-audit-dependencies.md, .bkit/core/docs/templates/bkit-audit-documentation.md, .bkit/core/docs/templates/bkit-audit-failures.md, .bkit/core/docs/templates/bkit-audit-llm.md, .bkit/core/docs/templates/bkit-audit-red-team.md, .bkit/core/docs/templates/bkit-audit-reliability.md, .bkit/core/docs/templates/bkit-audit-repo.md, .bkit/core/docs/templates/bkit-audit-testing.md, .bkit/core/docs/templates/bkit-plan.md, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/prompts/bkit-audit-generate.md, .bkit/core/prompts/bkit-build-challenge-1.md, .bkit/core/prompts/bkit-build-challenge-2.md, .bkit/core/prompts/bkit-build-install-skills.md, .bkit/core/prompts/bkit-build-plan-convert.md, .bkit/core/prompts/bkit-build-plan-current.md, .bkit/core/prompts/bkit-build-plan-gaps-remediate.md, .bkit/core/prompts/bkit-build-plan-tasks.md, .bkit/core/prompts/bkit-build-plan-tests.md, .bkit/core/prompts/bkit-build-plan-verify.md, .bkit/core/prompts/bkit-debug-abort-handover.md, .bkit/core/prompts/bkit-debug-failure-diagnose.md, .bkit/core/prompts/bkit-debug-failure-remediate.md, .bkit/core/prompts/bkit-debug-failure-reproduce.md, .bkit/core/prompts/bkit-debug-failure-soak.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-1.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-2.md, .bkit/core/prompts/bkit-design-brainstorm-ideate-3.md, .bkit/core/prompts/bkit-design-review-1.md, .bkit/core/prompts/bkit-design-update.md, .bkit/core/prompts/bkit-plan-generate.md, .bkit/core/prompts/bkit-plan-review-1.md, .bkit/core/prompts/bkit-plan-review-2.md, .bkit/core/prompts/bkit-plan-scope-check.md, .bkit/core/prompts/bkit-plan-update.md, .bkit/core/prompts/bkit-ship-conflict-resolve.md, .bkit/core/prompts/bkit-ship-deferred-sweep.md, .bkit/core/prompts/bkit-ship-update-docs.md, .bkit/core/prompts/bkit-utility-compress-markdown.md, .bkit/core/prompts/bkit-utility-update-decisions.md, .bkit/core/prompts/bkit-utility-update-deferrals.md, .bkit/core/prompts/bkit-utility-update-documentation.md, .bkit/core/prompts/bkit-utility-update-failures.md, .bkit/core/prompts/bkit-utility-update-knowledge.md, .bkit/core/prompts/bkit-utility-update-roadmap.md, .bkit/core/prompts/bkit-utility-update-tracker.md, .bkit/core/workflows/bkit-auto.md, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-ship.md, .bkit/friction.jsonl, .bkit/instructions.md, .bkit/jsonl.md, .bkit/workflows.md, .claude/agents/bkit-audit-generate.md, .claude/agents/bkit-build-challenge-1.md, .claude/agents/bkit-build-challenge-2.md, .claude/agents/bkit-build-install-skills.md, .claude/agents/bkit-build-plan-convert.md, .claude/agents/bkit-build-plan-current.md, .claude/agents/bkit-build-plan-gaps-remediate.md, .claude/agents/bkit-build-plan-tasks.md, .claude/agents/bkit-build-plan-tests.md, .claude/agents/bkit-build-plan-verify.md, .claude/agents/bkit-debug-abort-handover.md, .claude/agents/bkit-debug-failure-diagnose.md, .claude/agents/bkit-debug-failure-remediate.md, .claude/agents/bkit-debug-failure-reproduce.md, .claude/agents/bkit-debug-failure-soak.md, .claude/agents/bkit-design-brainstorm-ideate-1.md, .claude/agents/bkit-design-brainstorm-ideate-2.md, .claude/agents/bkit-design-brainstorm-ideate-3.md, .claude/agents/bkit-design-review-1.md, .claude/agents/bkit-design-update.md, .claude/agents/bkit-plan-generate.md, .claude/agents/bkit-plan-review-1.md, .claude/agents/bkit-plan-review-2.md, .claude/agents/bkit-plan-scope-check.md, .claude/agents/bkit-plan-update.md, .claude/agents/bkit-ship-conflict-resolve.md, .claude/agents/bkit-ship-deferred-sweep.md, .claude/agents/bkit-ship-update-docs.md, .claude/agents/bkit-utility-compress-markdown.md, .claude/agents/bkit-utility-update-decisions.md, .claude/agents/bkit-utility-update-deferrals.md, .claude/agents/bkit-utility-update-documentation.md, .claude/agents/bkit-utility-update-failures.md, .claude/agents/bkit-utility-update-knowledge.md, .claude/agents/bkit-utility-update-roadmap.md, .claude/agents/bkit-utility-update-tracker.md, .claude/agents/utility-new-release.md, .claude/commands/bkit-auto.md, .claude/commands/bkit-build.md, .claude/commands/bkit-debug.md, .claude/commands/bkit-ship.md, .codex/agents/bkit-audit-generate.toml, .codex/agents/bkit-build-challenge-1.toml, .codex/agents/bkit-build-challenge-2.toml, .codex/agents/bkit-build-install-skills.toml, .codex/agents/bkit-build-plan-convert.toml, .codex/agents/bkit-build-plan-current.toml, .codex/agents/bkit-build-plan-gaps-remediate.toml, .codex/agents/bkit-build-plan-tasks.toml, .codex/agents/bkit-build-plan-tests.toml, .codex/agents/bkit-build-plan-verify.toml, .codex/agents/bkit-debug-abort-handover.toml, .codex/agents/bkit-debug-failure-diagnose.toml, .codex/agents/bkit-debug-failure-remediate.toml, .codex/agents/bkit-debug-failure-reproduce.toml, .codex/agents/bkit-debug-failure-soak.toml, .codex/agents/bkit-design-brainstorm-ideate-1.toml, .codex/agents/bkit-design-brainstorm-ideate-2.toml, .codex/agents/bkit-design-brainstorm-ideate-3.toml, .codex/agents/bkit-design-review-1.toml, .codex/agents/bkit-design-update.toml, .codex/agents/bkit-plan-generate.toml, .codex/agents/bkit-plan-review-1.toml, .codex/agents/bkit-plan-review-2.toml, .codex/agents/bkit-plan-scope-check.toml, .codex/agents/bkit-plan-update.toml, .codex/agents/bkit-ship-conflict-resolve.toml, .codex/agents/bkit-ship-deferred-sweep.toml, .codex/agents/bkit-ship-update-docs.toml, .codex/agents/bkit-utility-compress-markdown.toml, .codex/agents/bkit-utility-update-decisions.toml, .codex/agents/bkit-utility-update-deferrals.toml, .codex/agents/bkit-utility-update-documentation.toml, .codex/agents/bkit-utility-update-failures.toml, .codex/agents/bkit-utility-update-knowledge.toml, .codex/agents/bkit-utility-update-roadmap.toml, .codex/agents/bkit-utility-update-tracker.toml, .codex/agents/utility-new-release.toml, .cursor/agents/bkit-audit-generate.md, .cursor/agents/bkit-build-challenge-1.md, .cursor/agents/bkit-build-challenge-2.md, .cursor/agents/bkit-build-install-skills.md, .cursor/agents/bkit-build-plan-convert.md, .cursor/agents/bkit-build-plan-current.md, .cursor/agents/bkit-build-plan-gaps-remediate.md, .cursor/agents/bkit-build-plan-tasks.md, .cursor/agents/bkit-build-plan-tests.md, .cursor/agents/bkit-build-plan-verify.md, .cursor/agents/bkit-debug-abort-handover.md, .cursor/agents/bkit-debug-failure-diagnose.md, .cursor/agents/bkit-debug-failure-remediate.md, .cursor/agents/bkit-debug-failure-reproduce.md, .cursor/agents/bkit-debug-failure-soak.md, .cursor/agents/bkit-design-brainstorm-ideate-1.md, .cursor/agents/bkit-design-brainstorm-ideate-2.md, .cursor/agents/bkit-design-brainstorm-ideate-3.md, .cursor/agents/bkit-design-review-1.md, .cursor/agents/bkit-design-update.md, .cursor/agents/bkit-plan-generate.md, .cursor/agents/bkit-plan-review-1.md, .cursor/agents/bkit-plan-review-2.md, .cursor/agents/bkit-plan-scope-check.md, .cursor/agents/bkit-plan-update.md, .cursor/agents/bkit-ship-conflict-resolve.md, .cursor/agents/bkit-ship-deferred-sweep.md, .cursor/agents/bkit-ship-update-docs.md, .cursor/agents/bkit-utility-compress-markdown.md, .cursor/agents/bkit-utility-update-decisions.md, .cursor/agents/bkit-utility-update-deferrals.md, .cursor/agents/bkit-utility-update-documentation.md, .cursor/agents/bkit-utility-update-failures.md, .cursor/agents/bkit-utility-update-knowledge.md, .cursor/agents/bkit-utility-update-roadmap.md, .cursor/agents/bkit-utility-update-tracker.md, .cursor/commands/bkit-auto.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-debug.md, .cursor/commands/bkit-ship.md, .opencode/agents/bkit-audit-generate.md, .opencode/agents/bkit-build-challenge-1.md, .opencode/agents/bkit-build-challenge-2.md, .opencode/agents/bkit-build-install-skills.md, .opencode/agents/bkit-build-plan-convert.md, .opencode/agents/bkit-build-plan-current.md, .opencode/agents/bkit-build-plan-gaps-remediate.md, .opencode/agents/bkit-build-plan-tasks.md, .opencode/agents/bkit-build-plan-tests.md, .opencode/agents/bkit-build-plan-verify.md, .opencode/agents/bkit-debug-abort-handover.md, .opencode/agents/bkit-debug-failure-diagnose.md, .opencode/agents/bkit-debug-failure-remediate.md, .opencode/agents/bkit-debug-failure-reproduce.md, .opencode/agents/bkit-debug-failure-soak.md, .opencode/agents/bkit-design-brainstorm-ideate-1.md, .opencode/agents/bkit-design-brainstorm-ideate-2.md, .opencode/agents/bkit-design-brainstorm-ideate-3.md, .opencode/agents/bkit-design-review-1.md, .opencode/agents/bkit-design-update.md, .opencode/agents/bkit-plan-generate.md, .opencode/agents/bkit-plan-review-1.md, .opencode/agents/bkit-plan-review-2.md, .opencode/agents/bkit-plan-scope-check.md, .opencode/agents/bkit-plan-update.md, .opencode/agents/bkit-ship-conflict-resolve.md, .opencode/agents/bkit-ship-deferred-sweep.md, .opencode/agents/bkit-ship-update-docs.md, .opencode/agents/bkit-utility-compress-markdown.md, .opencode/agents/bkit-utility-update-decisions.md, .opencode/agents/bkit-utility-update-deferrals.md, .opencode/agents/bkit-utility-update-documentation.md, .opencode/agents/bkit-utility-update-failures.md, .opencode/agents/bkit-utility-update-knowledge.md, .opencode/agents/bkit-utility-update-roadmap.md, .opencode/agents/bkit-utility-update-tracker.md, .opencode/agents/utility-new-release.md, .opencode/commands/bkit-auto.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-debug.md, .opencode/commands/bkit-ship.md, docs/templates/bkit-audit-adoption.md, docs/templates/bkit-audit-analytics.md, docs/templates/bkit-audit-architecture.md, docs/templates/bkit-audit-config.md, docs/templates/bkit-audit-database.md, docs/templates/bkit-audit-deferrals.md, docs/templates/bkit-audit-dependencies.md, docs/templates/bkit-audit-documentation.md, docs/templates/bkit-audit-failures.md, docs/templates/bkit-audit-llm.md, docs/templates/bkit-audit-red-team.md, docs/templates/bkit-audit-reliability.md, docs/templates/bkit-audit-repo.md, docs/templates/bkit-audit-testing.md, docs/templates/bkit-plan.md, docs/testing.md, scripts/gate/bkit-text-ceiling.json

 .agents/plugins/bkit/agents/bkit-audit-generate.md |   8 +-
 .../plugins/bkit/agents/bkit-build-challenge-1.md  |   4 +-
 .../plugins/bkit/agents/bkit-build-challenge-2.md  |   7 +-
 .../bkit/agents/bkit-build-install-skills.md       |   1 -
 .../plugins/bkit/agents/bkit-build-plan-convert.md |   4 +-
 .../plugins/bkit/agents/bkit-build-plan-current.md |   4 +-
 .../bkit/agents/bkit-build-plan-gaps-remediate.md  |  12 +-
 .../plugins/bkit/agents/bkit-build-plan-tasks.md   |  13 +-
 .../plugins/bkit/agents/bkit-build-plan-tests.md   |   2 +-
 .../plugins/bkit/agents/bkit-build-plan-verify.md  |  10 +-
 .../bkit/agents/bkit-debug-abort-handover.md       |   1 -
 .../bkit/agents/bkit-debug-failure-diagnose.md     |  10 +-
 .../bkit/agents/bkit-debug-failure-remediate.md    |   7 +-
 .../bkit/agents/bkit-debug-failure-reproduce.md    |   4 +-
 .../plugins/bkit/agents/bkit-debug-failure-soak.md |   4 +-
 .../bkit/agents/bkit-design-brainstorm-ideate-1.md |   3 -
 .../bkit/agents/bkit-design-brainstorm-ideate-2.md |   1 -
 .../bkit/agents/bkit-design-brainstorm-ideate-3.md |   1 -
 .../plugins/bkit/agents/bkit-design-review-1.md    |   1 -
 .agents/plugins/bkit/agents/bkit-design-update.md  |   2 +-
 .agents/plugins/bkit/agents/bkit-plan-generate.md  |   7 +-
 .agents/plugins/bkit/agents/bkit-plan-review-1.md  |   7 +-
 .agents/plugins/bkit/agents/bkit-plan-review-2.md  |   4 +-
 .../plugins/bkit/agents/bkit-plan-scope-check.md   |   5 +-
 .agents/plugins/bkit/agents/bkit-plan-update.md    |   4 +-
 .../bkit/agents/bkit-ship-conflict-resolve.md      |  10 +-
 .../bkit/agents/bkit-ship-deferred-sweep.md        |   7 +-
 .../plugins/bkit/agents/bkit-ship-update-docs.md   |   3 +-
 .../bkit/agents/bkit-utility-compress-markdown.md  |   1 -
 .../bkit/agents/bkit-utility-update-decisions.md   |   4 +-
 .../bkit/agents/bkit-utility-update-deferrals.md   |   3 +-
 .../agents/bkit-utility-update-documentation.md    |   2 +-
 .../bkit/agents/bkit-utility-update-failures.md    |   3 +-
 .../bkit/agents/bkit-utility-update-knowledge.md   |   4 +-
 .../bkit/agents/bkit-utility-update-roadmap.md     |   3 +-
 .../bkit/agents/bkit-utility-update-tracker.md     |   4 -
 .agents/plugins/bkit/skills/bkit-auto/SKILL.md     |   6 +-
 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |  18 +-
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |  20 +-
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |  22 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |  22 +-
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |  16 +-
 .agents/rules.md                                   |   9 +-
 .agents/skills/bkit-auto/SKILL.md                  |   6 +-
 .agents/skills/bkit-build/SKILL.md                 |  18 +-
 .agents/skills/bkit-debug/SKILL.md                 |  20 +-
 .agents/skills/bkit-design/SKILL.md                |  22 +-
 .agents/skills/bkit-plan/SKILL.md                  |  22 +-
 .agents/skills/bkit-ship/SKILL.md                  |  16 +-
 .bkit/authoring.md                                 |   2 +-
 .bkit/core/.agents/rules.md                        |   2 +-
 .bkit/core/.bkit/authoring.md                      |   2 +-
 .bkit/core/.bkit/workflows.md                      |   2 +-
 .bkit/core/docs/templates/bkit-audit-adoption.md   |   2 +-
 .bkit/core/docs/templates/bkit-audit-analytics.md  |   2 +-
 .../core/docs/templates/bkit-audit-architecture.md |   4 +-
 .bkit/core/docs/templates/bkit-audit-config.md     |   2 +-
 .bkit/core/docs/templates/bkit-audit-database.md   |   2 +-
 .bkit/core/docs/templates/bkit-audit-deferrals.md  |   2 +-
 .../core/docs/templates/bkit-audit-dependencies.md |   6 +-
 .../docs/templates/bkit-audit-documentation.md     |   8 +-
 .bkit/core/docs/templates/bkit-audit-failures.md   |   2 +-
 .bkit/core/docs/templates/bkit-audit-llm.md        |   2 +-
 .bkit/core/docs/templates/bkit-audit-red-team.md   |   2 +-
 .../core/docs/templates/bkit-audit-reliability.md  |   2 +-
 .bkit/core/docs/templates/bkit-audit-repo.md       |   4 +-
 .bkit/core/docs/templates/bkit-audit-testing.md    |   2 +-
 .bkit/core/docs/templates/bkit-plan.md             |   2 +-
 .../render/__snapshots__/bkit-build.none.txt       |  12 +-
 .../render/__snapshots__/bkit-debug.none.txt       |  14 +-
 .../render/__snapshots__/bkit-design.none.txt      |  16 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |  16 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |  10 +-
 .bkit/core/prompts/bkit-audit-generate.md          |   8 +-
 .bkit/core/prompts/bkit-build-challenge-1.md       |   4 +-
 .bkit/core/prompts/bkit-build-challenge-2.md       |   7 +-
 .bkit/core/prompts/bkit-build-install-skills.md    |   1 -
 .bkit/core/prompts/bkit-build-plan-convert.md      |   4 +-
 .bkit/core/prompts/bkit-build-plan-current.md      |   4 +-
 .../core/prompts/bkit-build-plan-gaps-remediate.md |  12 +-
 .bkit/core/prompts/bkit-build-plan-tasks.md        |  13 +-
 .bkit/core/prompts/bkit-build-plan-tests.md        |   2 +-
 .bkit/core/prompts/bkit-build-plan-verify.md       |  10 +-
 .bkit/core/prompts/bkit-debug-abort-handover.md    |   1 -
 .bkit/core/prompts/bkit-debug-failure-diagnose.md  |  10 +-
 .bkit/core/prompts/bkit-debug-failure-remediate.md |   7 +-
 .bkit/core/prompts/bkit-debug-failure-reproduce.md |   4 +-
 .bkit/core/prompts/bkit-debug-failure-soak.md      |   4 +-
 .../prompts/bkit-design-brainstorm-ideate-1.md     |   3 -
 .../prompts/bkit-design-brainstorm-ideate-2.md     |   1 -
 .../prompts/bkit-design-brainstorm-ideate-3.md     |   1 -
 .bkit/core/prompts/bkit-design-review-1.md         |   1 -
 .bkit/core/prompts/bkit-design-update.md           |   2 +-
 .bkit/core/prompts/bkit-plan-generate.md           |   7 +-
 .bkit/core/prompts/bkit-plan-review-1.md           |   7 +-
 .bkit/core/prompts/bkit-plan-review-2.md           |   4 +-
 .bkit/core/prompts/bkit-plan-scope-check.md        |   5 +-
 .bkit/core/prompts/bkit-plan-update.md             |   4 +-
 .bkit/core/prompts/bkit-ship-conflict-resolve.md   |  10 +-
 .bkit/core/prompts/bkit-ship-deferred-sweep.md     |   7 +-
 .bkit/core/prompts/bkit-ship-update-docs.md        |   3 +-
 .../core/prompts/bkit-utility-compress-markdown.md |   1 -
 .../core/prompts/bkit-utility-update-decisions.md  |   4 +-
 .../core/prompts/bkit-utility-update-deferrals.md  |   3 +-
 .../prompts/bkit-utility-update-documentation.md   |   2 +-
 .bkit/core/prompts/bkit-utility-update-failures.md |   3 +-
 .../core/prompts/bkit-utility-update-knowledge.md  |   4 +-
 .bkit/core/prompts/bkit-utility-update-roadmap.md  |   3 +-
 .bkit/core/prompts/bkit-utility-update-tracker.md  |   6 +-
 .bkit/core/workflows/bkit-auto.md                  |   6 +-
 .bkit/core/workflows/bkit-build.md                 |  18 +-
 .bkit/core/workflows/bkit-debug.md                 |  20 +-
 .bkit/core/workflows/bkit-design.md                |  22 +-
 .bkit/core/workflows/bkit-plan.md                  |  22 +-
 .bkit/core/workflows/bkit-ship.md                  |  16 +-
 .bkit/friction.jsonl                               |   1 +
 .bkit/instructions.md                              | 289 +++++++++--------
 .bkit/jsonl.md                                     |  13 +-
 .bkit/templates/scripts/ci/bkit-test-awake.mjs     |  26 +-
 .../templates/scripts/ci/bkit-test-awake.test.mjs  | 219 ++++++++++++-
 .bkit/version                                      | 360 ++++++++++-----------
 .bkit/workflows.md                                 |   2 +-
 .claude/agents/bkit-audit-generate.md              |   8 +-
 .claude/agents/bkit-build-challenge-1.md           |   4 +-
 .claude/agents/bkit-build-challenge-2.md           |   7 +-
 .claude/agents/bkit-build-install-skills.md        |   1 -
 .claude/agents/bkit-build-plan-convert.md          |   4 +-
 .claude/agents/bkit-build-plan-current.md          |   4 +-
 .claude/agents/bkit-build-plan-gaps-remediate.md   |  12 +-
 .claude/agents/bkit-build-plan-tasks.md            |  13 +-
 .claude/agents/bkit-build-plan-tests.md            |   2 +-
 .claude/agents/bkit-build-plan-verify.md           |  10 +-
 .claude/agents/bkit-debug-abort-handover.md        |   1 -
 .claude/agents/bkit-debug-failure-diagnose.md      |  10 +-
 .claude/agents/bkit-debug-failure-remediate.md     |   7 +-
 .claude/agents/bkit-debug-failure-reproduce.md     |   4 +-
 .claude/agents/bkit-debug-failure-soak.md          |   4 +-
 .claude/agents/bkit-design-brainstorm-ideate-1.md  |   3 -
 .claude/agents/bkit-design-brainstorm-ideate-2.md  |   1 -
 .claude/agents/bkit-design-brainstorm-ideate-3.md  |   1 -
 .claude/agents/bkit-design-review-1.md             |   1 -
 .claude/agents/bkit-design-update.md               |   2 +-
 .claude/agents/bkit-plan-generate.md               |   7 +-
 .claude/agents/bkit-plan-review-1.md               |   7 +-
 .claude/agents/bkit-plan-review-2.md               |   4 +-
 .claude/agents/bkit-plan-scope-check.md            |   5 +-
 .claude/agents/bkit-plan-update.md                 |   4 +-
 .claude/agents/bkit-ship-conflict-resolve.md       |  10 +-
 .claude/agents/bkit-ship-deferred-sweep.md         |   7 +-
 .claude/agents/bkit-ship-update-docs.md            |   3 +-
 .claude/agents/bkit-utility-compress-markdown.md   |   1 -
 .claude/agents/bkit-utility-update-decisions.md    |   4 +-
 .claude/agents/bkit-utility-update-deferrals.md    |   3 +-
 .../agents/bkit-utility-update-documentation.md    |   2 +-
 .claude/agents/bkit-utility-update-failures.md     |   3 +-
 .claude/agents/bkit-utility-update-knowledge.md    |   4 +-
 .claude/agents/bkit-utility-update-roadmap.md      |   3 +-
 .claude/agents/bkit-utility-update-tracker.md      |   4 -
 .claude/agents/utility-new-release.md              |   2 +-
 .claude/commands/bkit-auto.md                      |   6 +-
 .claude/commands/bkit-build.md                     |  18 +-
 .claude/commands/bkit-debug.md                     |  20 +-
 .claude/commands/bkit-design.md                    |  22 +-
 .claude/commands/bkit-plan.md                      |  22 +-
 .claude/commands/bkit-ship.md                      |  16 +-
 .codex/agents/bkit-audit-generate.toml             |   8 +-
 .codex/agents/bkit-build-challenge-1.toml          |   4 +-
 .codex/agents/bkit-build-challenge-2.toml          |   7 +-
 .codex/agents/bkit-build-install-skills.toml       |   1 -
 .codex/agents/bkit-build-plan-convert.toml         |   4 +-
 .codex/agents/bkit-build-plan-current.toml         |   4 +-
 .codex/agents/bkit-build-plan-gaps-remediate.toml  |  12 +-
 .codex/agents/bkit-build-plan-tasks.toml           |  13 +-
 .codex/agents/bkit-build-plan-tests.toml           |   2 +-
 .codex/agents/bkit-build-plan-verify.toml          |  10 +-
 .codex/agents/bkit-debug-abort-handover.toml       |   1 -
 .codex/agents/bkit-debug-failure-diagnose.toml     |  10 +-
 .codex/agents/bkit-debug-failure-remediate.toml    |   7 +-
 .codex/agents/bkit-debug-failure-reproduce.toml    |   4 +-
 .codex/agents/bkit-debug-failure-soak.toml         |   4 +-
 .codex/agents/bkit-design-brainstorm-ideate-1.toml |   3 -
 .codex/agents/bkit-design-brainstorm-ideate-2.toml |   1 -
 .codex/agents/bkit-design-brainstorm-ideate-3.toml |   1 -
 .codex/agents/bkit-design-review-1.toml            |   1 -
 .codex/agents/bkit-design-update.toml              |   2 +-
 .codex/agents/bkit-plan-generate.toml              |   7 +-
 .codex/agents/bkit-plan-review-1.toml              |   7 +-
 .codex/agents/bkit-plan-review-2.toml              |   4 +-
 .codex/agents/bkit-plan-scope-check.toml           |   5 +-
 .codex/agents/bkit-plan-update.toml                |   4 +-
 .codex/agents/bkit-ship-conflict-resolve.toml      |  10 +-
 .codex/agents/bkit-ship-deferred-sweep.toml        |   7 +-
 .codex/agents/bkit-ship-update-docs.toml           |   3 +-
 .codex/agents/bkit-utility-compress-markdown.toml  |   1 -
 .codex/agents/bkit-utility-update-decisions.toml   |   4 +-
 .codex/agents/bkit-utility-update-deferrals.toml   |   3 +-
 .../agents/bkit-utility-update-documentation.toml  |   2 +-
 .codex/agents/bkit-utility-update-failures.toml    |   3 +-
 .codex/agents/bkit-utility-update-knowledge.toml   |   4 +-
 .codex/agents/bkit-utility-update-roadmap.toml     |   3 +-
 .codex/agents/bkit-utility-update-tracker.toml     |   4 -
 .codex/agents/utility-new-release.toml             |   2 +-
 .cursor/agents/bkit-audit-generate.md              |   8 +-
 .cursor/agents/bkit-build-challenge-1.md           |   4 +-
 .cursor/agents/bkit-build-challenge-2.md           |   7 +-
 .cursor/agents/bkit-build-install-skills.md        |   1 -
 .cursor/agents/bkit-build-plan-convert.md          |   4 +-
 .cursor/agents/bkit-build-plan-current.md          |   4 +-
 .cursor/agents/bkit-build-plan-gaps-remediate.md   |  12 +-
 .cursor/agents/bkit-build-plan-tasks.md            |  13 +-
 .cursor/agents/bkit-build-plan-tests.md            |   2 +-
 .cursor/agents/bkit-build-plan-verify.md           |  10 +-
 .cursor/agents/bkit-debug-abort-handover.md        |   1 -
 .cursor/agents/bkit-debug-failure-diagnose.md      |  10 +-
 .cursor/agents/bkit-debug-failure-remediate.md     |   7 +-
 .cursor/agents/bkit-debug-failure-reproduce.md     |   4 +-
 .cursor/agents/bkit-debug-failure-soak.md          |   4 +-
 .cursor/agents/bkit-design-brainstorm-ideate-1.md  |   3 -
 .cursor/agents/bkit-design-brainstorm-ideate-2.md  |   1 -
 .cursor/agents/bkit-design-brainstorm-ideate-3.md  |   1 -
 .cursor/agents/bkit-design-review-1.md             |   1 -
 .cursor/agents/bkit-design-update.md               |   2 +-
 .cursor/agents/bkit-plan-generate.md               |   7 +-
 .cursor/agents/bkit-plan-review-1.md               |   7 +-
 .cursor/agents/bkit-plan-review-2.md               |   4 +-
 .cursor/agents/bkit-plan-scope-check.md            |   5 +-
 .cursor/agents/bkit-plan-update.md                 |   4 +-
 .cursor/agents/bkit-ship-conflict-resolve.md       |  10 +-
 .cursor/agents/bkit-ship-deferred-sweep.md         |   7 +-
 .cursor/agents/bkit-ship-update-docs.md            |   3 +-
 .cursor/agents/bkit-utility-compress-markdown.md   |   1 -
 .cursor/agents/bkit-utility-update-decisions.md    |   4 +-
 .cursor/agents/bkit-utility-update-deferrals.md    |   3 +-
 .../agents/bkit-utility-update-documentation.md    |   2 +-
 .cursor/agents/bkit-utility-update-failures.md     |   3 +-
 .cursor/agents/bkit-utility-update-knowledge.md    |   4 +-
 .cursor/agents/bkit-utility-update-roadmap.md      |   3 +-
 .cursor/agents/bkit-utility-update-tracker.md      |   4 -
 .cursor/commands/bkit-auto.md                      |   6 +-
 .cursor/commands/bkit-build.md                     |  18 +-
 .cursor/commands/bkit-debug.md                     |  20 +-
 .cursor/commands/bkit-design.md                    |  22 +-
 .cursor/commands/bkit-plan.md                      |  22 +-
 .cursor/commands/bkit-ship.md                      |  16 +-
 .opencode/agents/bkit-audit-generate.md            |   8 +-
 .opencode/agents/bkit-build-challenge-1.md         |   4 +-
 .opencode/agents/bkit-build-challenge-2.md         |   7 +-
 .opencode/agents/bkit-build-install-skills.md      |   1 -
 .opencode/agents/bkit-build-plan-convert.md        |   4 +-
 .opencode/agents/bkit-build-plan-current.md        |   4 +-
 .opencode/agents/bkit-build-plan-gaps-remediate.md |  12 +-
 .opencode/agents/bkit-build-plan-tasks.md          |  13 +-
 .opencode/agents/bkit-build-plan-tests.md          |   2 +-
 .opencode/agents/bkit-build-plan-verify.md         |  10 +-
 .opencode/agents/bkit-debug-abort-handover.md      |   1 -
 .opencode/agents/bkit-debug-failure-diagnose.md    |  10 +-
 .opencode/agents/bkit-debug-failure-remediate.md   |   7 +-
 .opencode/agents/bkit-debug-failure-reproduce.md   |   4 +-
 .opencode/agents/bkit-debug-failure-soak.md        |   4 +-
 .../agents/bkit-design-brainstorm-ideate-1.md      |   3 -
 .../agents/bkit-design-brainstorm-ideate-2.md      |   1 -
 .../agents/bkit-design-brainstorm-ideate-3.md      |   1 -
 .opencode/agents/bkit-design-review-1.md           |   1 -
 .opencode/agents/bkit-design-update.md             |   2 +-
 .opencode/agents/bkit-plan-generate.md             |   7 +-
 .opencode/agents/bkit-plan-review-1.md             |   7 +-
 .opencode/agents/bkit-plan-review-2.md             |   4 +-
 .opencode/agents/bkit-plan-scope-check.md          |   5 +-
 .opencode/agents/bkit-plan-update.md               |   4 +-
 .opencode/agents/bkit-ship-conflict-resolve.md     |  10 +-
 .opencode/agents/bkit-ship-deferred-sweep.md       |   7 +-
 .opencode/agents/bkit-ship-update-docs.md          |   3 +-
 .opencode/agents/bkit-utility-compress-markdown.md |   1 -
 .opencode/agents/bkit-utility-update-decisions.md  |   4 +-
 .opencode/agents/bkit-utility-update-deferrals.md  |   3 +-
 .../agents/bkit-utility-update-documentation.md    |   2 +-
 .opencode/agents/bkit-utility-update-failures.md   |   3 +-
 .opencode/agents/bkit-utility-update-knowledge.md  |   4 +-
 .opencode/agents/bkit-utility-update-roadmap.md    |   3 +-
 .opencode/agents/bkit-utility-update-tracker.md    |   4 -
 .opencode/agents/utility-new-release.md            |   2 +-
 .opencode/commands/bkit-auto.md                    |   6 +-
 .opencode/commands/bkit-build.md                   |  18 +-
 .opencode/commands/bkit-debug.md                   |  20 +-
 .opencode/commands/bkit-design.md                  |  22 +-
 .opencode/commands/bkit-plan.md                    |  22 +-
 .opencode/commands/bkit-ship.md                    |  16 +-
 docs/templates/bkit-audit-adoption.md              |   2 +-
 docs/templates/bkit-audit-analytics.md             |   6 +-
 docs/templates/bkit-audit-architecture.md          |   4 +-
 docs/templates/bkit-audit-config.md                |   2 +-
 docs/templates/bkit-audit-database.md              |   2 +-
 docs/templates/bkit-audit-deferrals.md             |   2 +-
 docs/templates/bkit-audit-dependencies.md          |   6 +-
 docs/templates/bkit-audit-documentation.md         |   8 +-
 docs/templates/bkit-audit-failures.md              |   2 +-
 docs/templates/bkit-audit-llm.md                   |   2 +-
 docs/templates/bkit-audit-red-team.md              |   2 +-
 docs/templates/bkit-audit-reliability.md           |   2 +-
 docs/templates/bkit-audit-repo.md                  |   4 +-
 docs/templates/bkit-audit-testing.md               |   2 +-
 docs/templates/bkit-plan.md                        |   2 +-
 docs/testing.md                                    |   2 +
 scripts/ci/bkit-test-awake.mjs                     |  26 +-
 scripts/ci/bkit-test-awake.test.mjs                | 219 ++++++++++++-
 scripts/gate/bkit-text-ceiling.json                |   4 +-
 306 files changed, 1627 insertions(+), 1363 deletions(-)

### .bkit/version
diff --git a/.bkit/version b/.bkit/version
index 4d20ef5ef..2c73d9ed2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,207 +11,207 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
-    ".claude/commands/bkit-auto.md": "023c394a82a09e02bd7cc28affba340720bfc193807366b1d560e189d542b560",
-    ".claude/commands/bkit-build.md": "a65e3f4a05c2fbc1a3bdd854ac941f24cad38355922620c69eafac44c61a60f7",
-    ".claude/commands/bkit-debug.md": "bd93120fccf95af7d85397cbddff6218de308cc43d2afb405717f11daeacb486",
-    ".claude/commands/bkit-design.md": "d317240cf2e364565212d2f96e211f2f793bb656c0fd97ad323c9235c82a40ad",
-    ".claude/commands/bkit-plan.md": "9cda2b694d10a35132a03b59ca31fbe2b426dd764116ee031d23e52a4f30db10",
-    ".claude/commands/bkit-ship.md": "1b8b11c700c0113a82b2bb3374d4e1eeb118d21039cfc92f99a13ca5844dab7f",
-    ".claude/agents/bkit-build-challenge-1.md": "513e6ce823b227acf36afb4a9b53e3ba750707f2be8d48df7b8467c37627a60d",
-    ".claude/agents/bkit-build-challenge-2.md": "e3e9919c8e5ee8c9e1eb38c7e354b3f72ac7e7c4255000b31e589bf6d00d2d86",
-    ".claude/agents/bkit-build-install-skills.md": "e2e1138d445ff7e052821b96a2d2801e4bb1558400fbf4f68d664b4e20284a7e",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "04da33f001ca90018d25719b157a864fa6e8730ed0d9e0cbff89dd4e213164dc",
-    ".claude/agents/bkit-build-plan-verify.md": "7898b98f64efaf85b1809f700e13e3e3237fd7ddaf32c2563ae326a68a57c573",
-    ".claude/agents/bkit-debug-abort-handover.md": "5f02892566845d5b6c62ffc3c49d4d9989d364025528dfdeb7204ee06a01299d",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "6a3275c192bc18d8d30b7ed81f66683234bbf6eb280fa87cbcdef1b7c2f50739",
-    ".claude/agents/bkit-debug-failure-remediate.md": "776957f02470b3f16d76b385edf568cecb94c07557041a6fdafcbb46ed26c8b7",
-    ".claude/agents/bkit-debug-failure-soak.md": "dba60b054572ab0dca4688f369397effacc981dfa9a4c563dc61cbcd1212eb30",
-    ".claude/agents/bkit-design-brainstorm-ideate-1.md": "71a839f21ed32797c8225866394c75722f845edb5130b73fbbad96fd9974cbba",
-    ".claude/agents/bkit-design-brainstorm-ideate-2.md": "ef41366e5871cc573bec6e6a5df75e2c45553ce664dc64430d69e36ffd1095a2",
-    ".claude/agents/bkit-design-brainstorm-ideate-3.md": "04e2d569e4a396945f664af370b81c489861ccd1fe0ed9ef1b331e8cd512e00e",
+    ".claude/commands/bkit-auto.md": "d074784271489ba95a856a166fde72352cd2833513ef4e86afe43d97ef95bc9e",
+    ".claude/commands/bkit-build.md": "c81d504036467bb8939800ce649fa7c923fb3d95577edbff04e663b87bfd7e1b",
+    ".claude/commands/bkit-debug.md": "4d7e28b0798f1cb718027584f93b6830e5ed537299916f7d78ebbf0312a46279",
+    ".claude/commands/bkit-design.md": "f2290e45d4804c966b1b55c0081da0dc8f3906cb1f6fc9e66726d47eab025204",
+    ".claude/commands/bkit-plan.md": "cde575759c0f36af0fc789acb32f019224bcf0a2c2c2ca2ddadb65df6630ca0f",
+    ".claude/commands/bkit-ship.md": "c990ea63225cab9cac64ad87d2b131f5f26e7718389eba02794ebb231a25f53e",
+    ".claude/agents/bkit-build-challenge-1.md": "7e835f8452fcba3b539261381ba0454676be4474bed5751c59599b19bab5e681",
+    ".claude/agents/bkit-build-challenge-2.md": "c5411d9b42a8f74f23671104d7041a857d310b47f829f3ad33cbc793a2b070e5",
+    ".claude/agents/bkit-build-install-skills.md": "318b878acd9e0ba42cb6c467c3de143ff5b3343946f6afbb320814c3fb6fa3db",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "132817c6126f603986c3e761342540475c720118e47372b87848019da49896c0",
+    ".claude/agents/bkit-build-plan-verify.md": "1345c47d24cdc25ccf63b2eb69b5b3f6f6ec1a71cf71e18c077d45b7374c4c03",
+    ".claude/agents/bkit-debug-abort-handover.md": "31245474cb4fdf9cce8822c5d4e4f2102ad728a00bb7763d01a8a9b0a7199096",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "5e4286361e6ebdafebef1831357c7dc131bb16547c2024d69b4d2a64721e74a5",
+    ".claude/agents/bkit-debug-failure-remediate.md": "8bf82db53484ba8dda7a2e40c42d104cacb90c2731d73123e3bc36fccd98e0fb",
+    ".claude/agents/bkit-debug-failure-soak.md": "f9b572153caa2dec12675d548fde4cfb52c8c63312d96ac5803287eb58fb2534",
+    ".claude/agents/bkit-design-brainstorm-ideate-1.md": "54563af758ec3a666de86900c21f632c280e56f50a911c0ff81e31f08d22fb52",
+    ".claude/agents/bkit-design-brainstorm-ideate-2.md": "9f4b9e29306168cc86df89403cbdc6e986564a9b45df5e1fc30386601c5b0626",
+    ".claude/agents/bkit-design-brainstorm-ideate-3.md": "626a7de4a71ae4dd11d74dc9cdfcd745df8272746f5883532e53933ac2473c6b",
     ".claude/agents/bkit-design-generate.md": "36cf1827a355d70789f3ca0c7bf4b8f422f4c1cedd5df70ea54333bbdc16f48f",
     ".claude/agents/bkit-design-organise.md": "1af26e81c7c346863e5eef4645a1550c16bfefdea4b218733131691e3677c784",
-    ".claude/agents/bkit-design-review-1.md": "a0a3e345ee5659eb8bd1c726a390733e34a702b8da0084bd7df26d031e138b41",
+    ".claude/agents/bkit-design-review-1.md": "c508f87b8b38df085f02a458ed7874de0a348701114175ac0197f1c5d96b2e98",
     ".claude/agents/bkit-design-review-2.md": "615c6319af39e7a9965a074521cdf5649e45a2f502e386846ffdf842710ee789",
-    ".claude/agents/bkit-design-update.md": "4b64c7f34900cbeef951ec969e5489a60b21dbf0a5116531ba3c417a67e0455e",
-    ".claude/agents/bkit-plan-generate.md": "84610de6f7b1805e53c0500eb6eff2669ae295665981aa50ca787884681c03d1",
-    ".claude/agents/bkit-plan-review-1.md": "356364e97379cf2062798f035b0b900761de0bae0c8b9702bae097d519430beb",
-    ".claude/agents/bkit-plan-review-2.md": "56cba0121812482e38448814ad1ebe4ad9b5d38fe896392de68788a813e9e137",
-    ".claude/agents/bkit-plan-update.md": "4557fa8910e9857138cbeb4d0806340ac66b2cd887e26321faca7620691b41fe",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "f81640f1be5b716bb7320a7965e12d3814cc8959bc53e2090ed2cac3cdc8fbb9",
-    ".claude/agents/bkit-ship-deferred-sweep.md": "741c5e5eb2b1f47f75fd36207aeee47ef9e5d1a3bc964b93c63e30fea35050b6",
-    ".claude/agents/bkit-ship-update-docs.md": "b67161564875653a0f7d0778b8ef15845e2e14c0391551958aefd00fe9e5da23",
-    ".claude/agents/bkit-utility-compress-markdown.md": "d1ebe87268a53f6a6e73dbfc530c3a383fa2c9c67a6a4165d3d302fc3034605d",
-    ".claude/agents/bkit-utility-update-documentation.md": "8fad1b7393ebd43d35b5f4205e5608639d51e18f7a1e8efcf8f0ffb21ca61cd9",
-    ".cursor/commands/bkit-auto.md": "215bd415eed342587ed2af5c15de381cf58831f461ff8d7bcea76cb0dfd88728",
-    ".cursor/commands/bkit-build.md": "c83ebcaf157baf1963aaa636cf115fb3a6b0df037e9650271422bee05a8b0ee2",
-    ".cursor/commands/bkit-debug.md": "c3910d57d5c60deac76c49b8bc45a6e69ce928619b67fd47e8b1c9357a6e8e7c",
-    ".cursor/commands/bkit-design.md": "087551541b3c4259be569398cc260133c25e29d730f211dfc549655ea5978a85",
-    ".cursor/commands/bkit-plan.md": "3fed0dd53e5481d7593b4d8330bae0f4e226c26a46b90480a611f22ac65fdf86",
-    ".cursor/commands/bkit-ship.md": "65f1e1603440acea3298f15dc9c875e61aa6848cd71d4cb2f67d4339eceba103",
-    ".cursor/agents/bkit-build-challenge-1.md": "1c015fe14d6fb1ab88b07f76c8203b4df87e53f9219c2054a125df9fcfc3faa3",
-    ".cursor/agents/bkit-build-challenge-2.md": "8704d2681348c8147b2c630ac182f4f4c324d1097dc2e8bb6d43059fc31abaa8",
-    ".cursor/agents/bkit-build-install-skills.md": "82b0b0cb142aa8bbba872dd63cc778142ab6095043dc121253e4d60c573c6d29",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "4823e899e2be23946bc1d84e9ab8b6081453839104b745feb253c98978993920",
-    ".cursor/agents/bkit-build-plan-verify.md": "476efcb3be88457d562885d9e1c9c50b03848cac104c87fe87061b8c78119a44",
-    ".cursor/agents/bkit-debug-abort-handover.md": "ba8f6d5b6d98049285458f403b02791eb3cea8515825e7c41f666f02952220c9",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "06ef69da225f11fb4ab71d70d0d39918f0b7c58b69a8a301e4fccec2828416d1",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "fe323e0edf2bd5f170144a706c4af232f3c903d85b93d70d3a5b4ad2911836c9",
-    ".cursor/agents/bkit-debug-failure-soak.md": "774d0c542b8f2f598d89d53a46b1fafe8265a19f130c6dfddc2d08f0dfc7cff4",
-    ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "15ffc9b897e79c9aba8acf043fc84fdc2fe22e577ddc88a873813df9489a1407",
-    ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "b4300ac7c9516f0fe4ff458832d42597b448c98aac9526963cad1b3ee54b7e09",
-    ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "e128fa41af50133339a551bc9606e5c996c4b3fcd2be7bde2ca5daac26d98414",
+    ".claude/agents/bkit-design-update.md": "fd5fcc74f76d413ed729d9298ae79f3a92f39f1cdbbbdc7716bc64c282feb6f4",
+    ".claude/agents/bkit-plan-generate.md": "19de7cfc5e2c3895c72bce7e00fe49541d59ad73a97d9d5f5f94f4195fecf4b6",
+    ".claude/agents/bkit-plan-review-1.md": "56b4b720b27e38fc629541a2071021a61a15f53c40aa16d2fa203f596aefb1fa",
+    ".claude/agents/bkit-plan-review-2.md": "41b6d895a4c6f168275f9d6712899588a6d169d8d75ef11cafe6713adc0b285e",
+    ".claude/agents/bkit-plan-update.md": "7b5d99ee837048cf4e975bd87ff2183768c957b92f33a136a5a4bf2372c8079c",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "26a31c214a3634fea0889704db346a1fea71478aa5b3e0a0d7669117c56f9ae3",
+    ".claude/agents/bkit-ship-deferred-sweep.md": "01e4645894ec7ffc8e210f803dfe8aef56d78bcaf3767397ddf0411430c4a03e",
+    ".claude/agents/bkit-ship-update-docs.md": "a272b701fafb293a7cb9637375f9c844fb73aef6a8c9dbab42823a8e71769d84",
+    ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
+    ".claude/agents/bkit-utility-update-documentation.md": "8d78a7657a2127a4e46ad5c33b450c358d6bd1147ad1aaa3471f8eba9633ef55",
+    ".cursor/commands/bkit-auto.md": "706d0fa72905bdff02e30bb30e9fa223b1419a557f0eb0e17204d1dd80a8554d",
+    ".cursor/commands/bkit-build.md": "21ea61c06c1a3eb912d80950b83e48bced9694c509cc46a5b5d65332347d5070",
+    ".cursor/commands/bkit-debug.md": "a79efe9dc0caf0fabd23619a46b2b374eff5e2fb3f42b9c29e70fc261233def7",
+    ".cursor/commands/bkit-design.md": "0416015859ed69b8f788d2506dc7a5d033e7e11876ea6cf94a7fb2c5b20ca5b8",
+    ".cursor/commands/bkit-plan.md": "656fcb7388420aea101006542cc849499a45f1e4061d11bb58b58c0bcd976602",
+    ".cursor/commands/bkit-ship.md": "99f0c0dc3e6b2517ac78cff0e550962da119fc254b549f881ea39f556ead2d00",
+    ".cursor/agents/bkit-build-challenge-1.md": "907d920e70972592aa822252ac8c029c831636d9d52040f5c88bad64d235374a",
+    ".cursor/agents/bkit-build-challenge-2.md": "ca906b889a925451c06b14c622207865b910d21ea4483536a0f921d0513361b0",
+    ".cursor/agents/bkit-build-install-skills.md": "006fed481642f229996293a6e2647b064499a65901f768f8c792392961312ae9",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2d8673939e5994b58e87642ce1d87b1d314853a64af3c1f0ee9a4f377a575b8f",
+    ".cursor/agents/bkit-build-plan-verify.md": "b317f1635deb25f7e44ae04b5de3938cc5a0e903dfbc06d93d9fd7bfd8e36402",
+    ".cursor/agents/bkit-debug-abort-handover.md": "b9964b41c2532ac3364c162ba1eb723b5c1c162c5578b81f15f62a2e44a81f14",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "5eaf8d8c2773d6ccfe97fd4c62f06cd94f7299ea3c3b90dd9ae84c54181df626",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "075662dd70c681bc757f1419f5eb50b861b6d614f67b4d362178d0865cc3f1df",
+    ".cursor/agents/bkit-debug-failure-soak.md": "2bbfaa2706e8dd7a3d042080e94ca8b529d086bee8ea2f930997dd99b3edc6e6",
+    ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "b71364d2570bcb07292f259bf6038c3f32af03b58bd9dd0116b93a3e6d115fc6",
+    ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "0502963fa45cff069e3d9c603b7a239240af6dae4d53c1b838628cb06aeee7b7",
+    ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "6ef47044c83e53094eca1d5ff72748be646c2f78a9800fdf9ead1cd512fedebe",
     ".cursor/agents/bkit-design-generate.md": "2117333fa366e6a45b6cb4abe1f16cb6a9d38a93357e3bcace4db5c8e515f09d",
     ".cursor/agents/bkit-design-organise.md": "181c22b8030146a28adde66777b0aa8ee323d7dc8cc60ab56bdd908b28076d5a",
-    ".cursor/agents/bkit-design-review-1.md": "a0bd9bc42019091d3c822987efadc18d20b8d105f198473e19ced0667e176590",
+    ".cursor/agents/bkit-design-review-1.md": "5f12ade375c94f8699176803c2f17102c4c7a7b87380f9d8ed2b4d032bdfa1a6",
     ".cursor/agents/bkit-design-review-2.md": "4b37de08d4c614049052bc01f4be2b2c7802ec22b46f4cb599061bb1c0282c7f",
-    ".cursor/agents/bkit-design-update.md": "21fad5a19c7f0738607622eebdf69a8772a549ce033c93e3d738892b50930b09",
-    ".cursor/agents/bkit-plan-generate.md": "ffebbd507a1e3e9e65041d374e7a3a9ddd09069ae5b83176d78fc441e77d4039",
-    ".cursor/agents/bkit-plan-review-1.md": "8f301f853eab3855bfbc4fe95e664bcb7a719b96feb72573dc73da6a4671208a",
-    ".cursor/agents/bkit-plan-review-2.md": "4e139a1b7b4f1f07d222e969c31cce19db3bf2fa6ff38d50ce477fa9ed9c70a0",
-    ".cursor/agents/bkit-plan-update.md": "d02960663f0a91e13aed555c4c4a3bd918f2e8be2b04184603e666f5010700d7",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "d302c2283cb6506aee12349538ed51b27e6b824a8c921e094a773ff64d129357",
-    ".cursor/agents/bkit-ship-deferred-sweep.md": "bfff8154796e84ef3b35fd59416212f063dd3031f4195fc7fdee41c03a48a31f",
-    ".cursor/agents/bkit-ship-update-docs.md": "897c4cb0842a16290ac3ea6c3fbf4a8e5175074972eaf69110ad072d28a88177",
-    ".cursor/agents/bkit-utility-compress-markdown.md": "50a8e1abe2b0c7e8a020a97cd46e6ac12d1fb91601061578ec7f9517bca472f1",
-    ".cursor/agents/bkit-utility-update-documentation.md": "5d77206c6a1d0acda1210d759bf1c7270d8eb988f0b64298214c28639446d369",
-    ".opencode/agents/bkit-build-challenge-1.md": "0d94793ac4a676372157828247106a9674099c4074d81d151943fb2efef0ad4b",
-    ".opencode/agents/bkit-build-challenge-2.md": "9f0a8223f2ef7a62a83c612b8173ad71b86e9d1e1b3989382b2f837581232cd2",
-    ".opencode/agents/bkit-build-install-skills.md": "2d13bf20ceefe88d84f43b7777fe412b6da2200624f3713101526cf10dca31d6",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "c8a5592693755672e5f5e34faa6553211369905dc05507b888add3bd755c4b2b",
-    ".opencode/agents/bkit-build-plan-verify.md": "8f7df87fbc65892ad26ebfa40dbdd5f5eb9f02e3cece69a5e62db02c8724a6d4",
-    ".opencode/agents/bkit-debug-abort-handover.md": "5c244c8ad9f393e3f5a0ebdaad2eb6458c3d2cc45f5d88fa47b56657c44c559b",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "825716a5fdb85b5e034720d2a28fbcc1e355f1705bb999953e3c66a9b87e553c",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "8b6feb4a6083878c2f2b969fb5173f988c956837e09ebc7798751ed0c6b893d1",
-    ".opencode/agents/bkit-debug-failure-soak.md": "6c07b5122bfc6167fe1897c6a00157b85fe99d88a6d89efeddad2f9be1e53eff",
-    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "2f2482bc0a501796a39c49ce6c8e6e56bf7b73d7a76402a355f3e23f3c686f99",
-    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "6f82660758d3f1e8fb0927636410f8a29acfdc301a34094d5c518e04595f53ee",
-    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "303623a25d41e64e8e689f6c35db5bbf6799199a0e6059f9f0a3a64f376c40be",
+    ".cursor/agents/bkit-design-update.md": "7af24cd08895c6de8ee6963b7f9d0c30ca566ed52358803bf1741204d006991d",
+    ".cursor/agents/bkit-plan-generate.md": "c71a23c93a0b577be5f1113d41d0d40abbcd7fa41b4c0ebb8fbb71b27526ea41",
+    ".cursor/agents/bkit-plan-review-1.md": "9e352f277b226440f0bcf9b67c9cce5b550d0781c4acc6af9d8fa81704e7995a",
+    ".cursor/agents/bkit-plan-review-2.md": "7941f79d2f2a8783e5d92dedf67420dd39bc4b4e9a717bdfed0a72d180758677",
+    ".cursor/agents/bkit-plan-update.md": "23a983cbee41fa7f32855759d899f5145b34536e49bd943e1d626487e9bc5d7a",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "ec9ca27caacf6d10797689761f48a76213cb8a83ef24eb03c4cadde443b6ba42",
+    ".cursor/agents/bkit-ship-deferred-sweep.md": "a6c4831409b5161b69657d58f355e706da513ea3d15ff28db5f7c9f448d12115",
+    ".cursor/agents/bkit-ship-update-docs.md": "0f0e379fde538b9186a6bb93a3ee1103d6a91ab78bcf6ff12527abf7b977a849",
+    ".cursor/agents/bkit-utility-compress-markdown.md": "e2ad5d70fe6d4d6ce0d8d0639563c4cdc48c4dce5946f4cc898a5146e4be469e",
+    ".cursor/agents/bkit-utility-update-documentation.md": "15e877348dfe157e11e6b91c90ef5f3fcbc674b5f7f8fedc92fdb6ceb13db19e",
+    ".opencode/agents/bkit-build-challenge-1.md": "92ddad9856866c57b95977d5393ca51fecadfb7d78f57cdedc007a151519da3a",
+    ".opencode/agents/bkit-build-challenge-2.md": "a7fd66d987625795483d462cdcede5322504ae4fd1d6dce55b6dea3c2142dcf4",
+    ".opencode/agents/bkit-build-install-skills.md": "5f16151d46b12c9bb4d0e14da668521d85567cf0fc3c3572c8155a64da6e67d0",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "9fe9615fcc1dcd10abb541ad61074766da9ba96de0a11ad69ef18fce62853c94",
+    ".opencode/agents/bkit-build-plan-verify.md": "4f3f5fdfc200cac1c023eee0ffd41150f03b60dd038c914238b8b5c04bce6e0f",
+    ".opencode/agents/bkit-debug-abort-handover.md": "6fff41653a382dd0111c4e663e31c9f36fa34e0e3d1b049185fe082731d9b23c",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "6bb0992c6730423cd29db1668c192d2533d98c57159269c79474704dcbf1894b",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "93837caf7272dc49e48ff815c899858ceb190646e9f94b7fe877335f9662e1ae",
+    ".opencode/agents/bkit-debug-failure-soak.md": "ee560186e17f5f65f7e4cb69ef849a16cea8fe76dc417b884beffe06676a170d",
+    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "333d684f5a11a041be6b46c88a23500604d679472bf2aa866581aa84152e3bf8",
+    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "22b0c7dc1138a74773799c5824da4d9fab1dbe673999ed569420ca6d083eff8a",
+    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "a19934f1bbf2a1b4dcdc52f7c3be9cf5cab964e4fa3524bafae6e58d6741c2b9",
     ".opencode/agents/bkit-design-generate.md": "5c0cd114c8c9897bab71e8a85c1a866c070602b4e704cf62f495bb596d9b3743",
     ".opencode/agents/bkit-design-organise.md": "c35a1dbcf2db8a28567dfb1b882cf3593362e79549750358a417a7b6da909572",
-    ".opencode/agents/bkit-design-review-1.md": "8875a2fa11c38bb1dfbbf7585dd7c51f4efd4284b49156b399e72ef6f312994d",
+    ".opencode/agents/bkit-design-review-1.md": "6d9065c11030f47b829151cf4de2e9d9c0e1b14abc1eade21cbdef53a21906f3",
     ".opencode/agents/bkit-design-review-2.md": "ef5e054d290209216efc6a495f18753c3208bc9fdcac3e9d886e331b06ec312a",
-    ".opencode/agents/bkit-design-update.md": "406296c66f7276a6f36d2527fba9413b248a7a432f9e40d2d15408ec3979797f",
-    ".opencode/agents/bkit-plan-generate.md": "f63bc28727fb24529f275d89345a381a1dfbf7fb3aa12197840b50624c92a6e5",
-    ".opencode/agents/bkit-plan-review-1.md": "c74c6ca927866821ba1891b02014b1d872055be060b1c7ae1a465d72fba50ba1",
-    ".opencode/agents/bkit-plan-review-2.md": "45ef4ca720839989271123634b181f96be5fedf9a38495736eb457b5dd756903",
-    ".opencode/agents/bkit-plan-update.md": "9d4cf523684103d7cc504268d868c2b74ce2d28654c54214d2daf6c0e837d0e6",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "fde0c8da6740a197cb3d2070234745e9fe99a8a2440e240aa9cf2ea10c72974d",
-    ".opencode/agents/bkit-ship-deferred-sweep.md": "f31015bded2cd52b6dd62b79bb45c2ab8b83a9bae80ec7eb8979c8bba122be28",
-    ".opencode/agents/bkit-ship-update-docs.md": "c0c7e3fc1a5765ea20c85ff3f45669b0a03c9883019a98c13e2889c9f945cacd",
-    ".opencode/agents/bkit-utility-compress-markdown.md": "330190e848f57ab86c9a70f004680a4229d3e350ef33fae3a0b3207cccfde03a",
-    ".opencode/agents/bkit-utility-update-documentation.md": "0f7bbea9649d339d1c0f658c05f37bf2573666e482b411422c874d15c3867b7c",
-    ".opencode/commands/bkit-auto.md": "a4cc36d6b9e87eb9c9f54d7d8cc98ed5ca0ca2d1ccf77d4747b33dd165dc472e",
-    ".opencode/commands/bkit-build.md": "df8c4f565687c3dbb9aa4e1e86102a587b9c69aba9c4549a18f6b160154209e5",
-    ".opencode/commands/bkit-debug.md": "bbe17316ac7e41a1cb5d81a22dd0ed1e0aa71dfad71e8ecdd49bc1da2524a240",
-    ".opencode/commands/bkit-design.md": "bcded16059dcf611243335f617c6b367a7bd4b76f6ee0485e1b42a23e426e63e",
-    ".opencode/commands/bkit-plan.md": "7163263f0a92373b3908da51e5c77c2ffeddf14773552dd610a46226353c7c4c",
-    ".opencode/commands/bkit-ship.md": "1ace5bd1386d61b32841501658fa582a417b1dd30266d569bb954005c4b2a33c",
+    ".opencode/agents/bkit-design-update.md": "bc0169ead0e8d805a035f559b10f3dc4158a7d5ee71638fad8f1465cef947a99",
+    ".opencode/agents/bkit-plan-generate.md": "819d56eee07077d1a699e43a809088786882dfb8806d3b3e664b5e6909778cc9",
+    ".opencode/agents/bkit-plan-review-1.md": "5052164ff7ed255384af87a7a033adfdf72841f1173b5c2608658223fea55d87",
+    ".opencode/agents/bkit-plan-review-2.md": "ef9d66e15a21909ef75d60130ef2656f2baada3c7b159b50492f986edf580241",
+    ".opencode/agents/bkit-plan-update.md": "cc1724136f34893c8a8d6dc07626fd8c0ce3d8661094105c94c5b8e0c400cf76",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "2266ee76958995423dedb90f06b519c08e38bce8dff3a6745ec41e73bcdcb709",
+    ".opencode/agents/bkit-ship-deferred-sweep.md": "aef8fe3eb98b88e45d1d0dbaeee3054144926d3ba83f711895d0da0e1f62a924",
+    ".opencode/agents/bkit-ship-update-docs.md": "b7ad7688e4255f9de12c62e3b653d9615174faa7b1ccacd982c9ffa87fa7c36b",
+    ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
+    ".opencode/agents/bkit-utility-update-documentation.md": "182385b3553a223a21a892ded032df18919c120811b99b423882e8a2aeef05ff",
+    ".opencode/commands/bkit-auto.md": "62f367728a730682a233d0e1334743219e6793abf9b843114d381bc0c4600ec7",
+    ".opencode/commands/bkit-build.md": "8704e5d03fa091b6971e900eb3c09fd500e3ead468204f813614c91656a50fec",
+    ".opencode/commands/bkit-debug.md": "97718e70f0be2868f5d5497a0b690492f40703db18ef3c5f91a25d818e3c28f5",
+    ".opencode/commands/bkit-design.md": "cd8bad71a37b9ee6d2fb7a4c0250789f7dbc103a382c837ee3dfa95a689b9514",
+    ".opencode/commands/bkit-plan.md": "0b0dbcdd25e32ba3e241a4585626f39fdee10fc0abe408de5d6f230b0e87f274",
+    ".opencode/commands/bkit-ship.md": "4377f07d5a5a4a5e00aada77b0836bb1aa00b20a9aed878ea29b7b05b64d1d7a",
     ".claude/agents/bkit-design-spike.md": "8b7a554bba8c71ea87b6c7f2bd03040eba935c5e43c4b9a5aae95aba38ae9b97",
     ".cursor/agents/bkit-design-spike.md": "48b55be3ef17eb0511d96464242a0e9bad6fc8001bbda91e6e44968d8ec48719",
     ".opencode/agents/bkit-design-spike.md": "6f74bb71e7b4423f96babc72f129202d2a232fc3c227886c4430a87f9ab471ba",
-    ".claude/agents/bkit-build-plan-current.md": "bb5f83a08925a8ab79f88914fe67d21d5952496d094b33ab7168eb553b00d85a",
-    ".cursor/agents/bkit-build-plan-current.md": "96f36217936f185cad0265a99f8835fa01337fe38c3dd8727aace687aac60a61",
-    ".opencode/agents/bkit-build-plan-current.md": "10fe8ec71086688e7dff61dba0de8a57c8b3cdab8e49a83b553723a257a93005",
+    ".claude/agents/bkit-build-plan-current.md": "54dc2b6f62c58b4dce1bab1387e5f63ca0b8a39402d61f23bc3b74f7e7e72c9c",
+    ".cursor/agents/bkit-build-plan-current.md": "40517dc4b051ef26e621efa9a35f5b4b48539f6a207cec3b0f90593864fd59b8",
+    ".opencode/agents/bkit-build-plan-current.md": "fe5627d5be623fbd48f77fdd3c9f6334404555a9de06c4ab33f33642b0ad78ff",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "cbe96bbd263beb773f4276eb49c4d7ddf792bcd92b910c2739bc7376ead4ff05",
-    ".codex/agents/bkit-build-challenge-2.toml": "0d79ea3320e968400dbbf02f3af61d1c144a36e96947094d60498fa34d03a357",
-    ".codex/agents/bkit-build-install-skills.toml": "8c00f09159575ba824784b6952e6f0f1058a454b3de6d06ff6ec1fc9caf6c3c5",
-    ".codex/agents/bkit-build-plan-current.toml": "d88a66a394e445254f72a2c8eb035a2cf8dced6135fab7d7a6bee5feeeb33ee5",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "11f6f7f9392aa5bd9e0938ff50e0b40d22b3c0cba29485d4ba18296b75dd5eac",
-    ".codex/agents/bkit-build-plan-verify.toml": "1f82a6fb8a72f7d94dcac003c9bb883a0463b4f87c860008d4d29be1fa948d43",
-    ".codex/agents/bkit-debug-abort-handover.toml": "dbb400f40175d4abdb3e34cf077ae3ed2e72d9da953ba2b98c40d574301af39d",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "f2e60e123457d383c3b37d9424d4505f70a60f576562c586b83673a9f33d20a1",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "efe1b338156267e6ecccb7f35603d1cf1e6f037f6ff9e983e384bd1d2b53c0ae",
-    ".codex/agents/bkit-debug-failure-soak.toml": "ed1f2f0180d82efb3aacb7e50647efe8aefc1b5fc6899e4b891a6a0a3373526d",
-    ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "f36caec8504fa42e53c7fd04822e94883e2e59cf76f79178e7844b68edaa67ba",
-    ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "b9696f5dce305b144ee83c0daca2103b248cc35b01f3ce244c11fa11dbab6486",
-    ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "9752579242a701a93df0cdbb30b2811cd2536e5ec57472126a77a21781f55b78",
+    ".codex/agents/bkit-build-challenge-1.toml": "3e97d259418fea7c319c5484c8c943a45444094928c5c424b1b87048f57687ae",
+    ".codex/agents/bkit-build-challenge-2.toml": "5f0b943585dbbc6b3d0876dd6d23394ec03d445720da1fc29d1a6d742acb868a",
+    ".codex/agents/bkit-build-install-skills.toml": "1ba88167fe3ac5f465365e15f85ab2a7b8aad26db3581f3c26be820e7418f795",
+    ".codex/agents/bkit-build-plan-current.toml": "c66056d4791def6bf344db26b1d88057815064c0395c67be53c1337a0b3e0500",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "c62503f61022608e4aa9b7ea272971eec9d6a227a731b8df9fd1fe53fdbf4d09",
+    ".codex/agents/bkit-build-plan-verify.toml": "9004bcfdc4ee1e2a0836cd30ff6ebde37bccebf5d854c33969cff2d7d3935a4d",
+    ".codex/agents/bkit-debug-abort-handover.toml": "6afdbff4bec1f394050b5f1f8ac402cc5105cce31854419c29ce88b2ff78d81b",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "dffdf6d2fa03e771cdc3e550c80d6318256edfe20f7261ca57cef7e96511328e",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "d3c316daede47ac940c93f5386ce6fd675b2dcaf5d1c0e252249dcdab08a79bc",
+    ".codex/agents/bkit-debug-failure-soak.toml": "9de25c50827d23a9caa4b73334c1658a67d7728fe4b2790f8de7e1103701aa7f",
+    ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "858aced16a7f13c3c0bd10f0313289824951eb8634f94cae66a4140e010e64a2",
+    ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "54be7dda49897399878460a459479f1359114c95e47c80d60ed62efe9e765fd4",
+    ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "66de68f30f6b0b1f703f5624e928612b453f9107bf0f3c0e1087f5a3d138dd26",
     ".codex/agents/bkit-design-generate.toml": "36e6037a64d66f897cf7c05080fdc575f4910397f1736a00037ab7d144b7c932",
     ".codex/agents/bkit-design-organise.toml": "2f4d3a1e9c39c240962fc23454c262b01ffdb98c9d0c04653842c226f6ae4c15",
-    ".codex/agents/bkit-design-review-1.toml": "8ce173f87857d95719ea187ac08b70123dbb12f12a80336aafc4ee078ae8b857",
+    ".codex/agents/bkit-design-review-1.toml": "fdc8f6ff8be27049b7d041cb5c6e16357a6406a3ef3b2756477214853d90c116",
     ".codex/agents/bkit-design-review-2.toml": "60a09996836aeb6f0fd2a811a1137c4423a0b2f99494d93e01eb58b399a3f235",
     ".codex/agents/bkit-design-spike.toml": "ceeb4e7a2896aac27b46f4f136cca04072aaee68c04f734d1b1077284fe3e0fb",
-    ".codex/agents/bkit-design-update.toml": "98238835c0b0415ca45b554b8b4723934dd3cb645c40aab7dbb4be2861f6aae2",
-    ".codex/agents/bkit-plan-generate.toml": "1e3e510b87a6570908c1ff48b6a1ea5c18688561c3ee983f874d817d68f2ec8b",
-    ".codex/agents/bkit-plan-review-1.toml": "227e18ef2febcff3d3c4b02d1c9d15df3cb66634ff8ad905fba16647206d24ee",
-    ".codex/agents/bkit-plan-review-2.toml": "ae47df024b7c08ffdd540f01de2e80db54fe92cfb27dd340a3e77300022e01f8",
-    ".codex/agents/bkit-plan-update.toml": "49451893a03243303dfd8a1ae93a65d638ffba2d1eef0f05f31b6d1aae7edbb8",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "36e8989b2887b43ffe5e8af5e0900b468b0ccc0529f4d9b3306a7aafcc689bb1",
-    ".codex/agents/bkit-ship-deferred-sweep.toml": "5974710fc0f329c1265834b9fc3c99b4af7e477eb0b7548269647d177f153c04",
-    ".codex/agents/bkit-ship-update-docs.toml": "989261ee333a4302f31b275c9ece56a32f6ac87e521002c33f6b60cd2b3d5e10",
-    ".codex/agents/bkit-utility-compress-markdown.toml": "35ed4a9f6c67e4a7dc5029e35a7caf940f4783998f6a9d99cfb7f2f69e404422",
-    ".codex/agents/bkit-utility-update-documentation.toml": "5fc22e6864ed9be0ce90ae7e04e5058c7b5d98421f4ed36e0edec115b7b754d6",
+    ".codex/agents/bkit-design-update.toml": "18b2d8d1271b25650934ccf675e0fd1563d6a888ffc2847f5e14650ca3abec68",
+    ".codex/agents/bkit-plan-generate.toml": "88d162103ce9d5faf735bd4f57100fadeeb7a6270ab7c09ff52e40a57c7c0531",
+    ".codex/agents/bkit-plan-review-1.toml": "d854cf34f8a5dff85010d3a97c36ae21464a9c2fda9576194fd88c8e42dd3bee",
+    ".codex/agents/bkit-plan-review-2.toml": "fc77966a0eaaf13a4b381615d0431c2c59cdc665673a32e2127ff75470b2fca2",
+    ".codex/agents/bkit-plan-update.toml": "a4625698484570a171426484e63672b241db7fa749bc1216aa540a304c766990",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "dad14f482cadd939e99b252439220393c34b6fcdaaba9b588b98ab63a7838c15",
+    ".codex/agents/bkit-ship-deferred-sweep.toml": "f73e86dbd80b1a5707249c85cb46ea30e755bbf0d9290d79a989a3de0037381e",
+    ".codex/agents/bkit-ship-update-docs.toml": "fedd24cddf94952e1c2f8fb13b523dfa7aec89886e9bc7bf62b8d23b60f589e7",
+    ".codex/agents/bkit-utility-compress-markdown.toml": "d6399890cf6bf3baefff4c654cd2d72a33a424ae8f545f9162b8c89e720f69f8",
+    ".codex/agents/bkit-utility-update-documentation.toml": "64c6f4f92e98687c0d3c294b2efc1c74b9c2b4c8bcc5e05d40cbdd5688788bb5",
     ".codex/hooks.json": "30b45abaee09ac88a77f2296fb31166e96f675a77edc605186f5b2b3fd9063b0",
-    ".opencode/agents/bkit-utility-update-decisions.md": "1805e6d2edc523d19c9be8d470470e4969a8de42929e44ad645329bc1d416e4e",
-    ".opencode/agents/bkit-utility-update-deferrals.md": "5216bb4246b5f3dbe8da54c38b3201db31fa505b1ab1329c5df57e037a16c6f6",
-    ".opencode/agents/bkit-utility-update-failures.md": "a9acabe7755c26fc4485c2b9c8389fcc65a51f7e6e305679050af5a70c024fb0",
-    ".opencode/agents/bkit-utility-update-knowledge.md": "aaa7b41578c09af865eb218015684f171974a038ffeab130ec8c23492aa4557a",
-    ".codex/agents/bkit-utility-update-decisions.toml": "00cd807e0dcac26bb866fd634663cd5de6ee869b50d9889dee3c754e582db9f3",
-    ".codex/agents/bkit-utility-update-deferrals.toml": "9226acb916ac8c04b8840bf940ba38be9417966cee4b0038bb70a2dc094faf6c",
-    ".codex/agents/bkit-utility-update-failures.toml": "d9c4ea13b24b43116b4a2f164851797a9ce27995c6deb6bd4290b1515a268240",
-    ".codex/agents/bkit-utility-update-knowledge.toml": "58ce9042e356d354084eded7d9bcd9cdf689885437ba49edce2337ac730bce45",
-    ".claude/agents/bkit-utility-update-decisions.md": "7a4e52c2297c0ef1d8df911c90e686582565245af0f895c1b30d076047267143",
-    ".cursor/agents/bkit-utility-update-decisions.md": "44d5a5b7515dd19435744fbe0422c156828e5714aee3be861114a58f2d60ef3b",
-    ".claude/agents/bkit-utility-update-deferrals.md": "670832c8e560af886ecd23c04b36b6b82503fc832d75547ab215a9a363d731d8",
-    ".cursor/agents/bkit-utility-update-deferrals.md": "8d62b5d3cb018adad76ae80e8a44fcea33ba6afb1173ac0b96db54b7382654c6",
-    ".claude/agents/bkit-utility-update-failures.md": "6a56f128bdd1830f82bcfd0e4fe6a9d37d52c8d3020f3ff6c4a2ef560ac452b1",
-    ".cursor/agents/bkit-utility-update-failures.md": "8b98ec2206de463bdd3584fb443abac34ec38fbfd9b80c80c7a309d35963769a",
-    ".claude/agents/bkit-utility-update-knowledge.md": "ffaa20b48e2fb115ff88beb0ef63594fb81a8885e9a3ad946d78cacf4e6fe16d",
-    ".cursor/agents/bkit-utility-update-knowledge.md": "f8ad48dadb79a92e0b98022e04db73f3dc8d63fa04be5119bc0940be1081a7d4",
-    ".opencode/agents/bkit-audit-generate.md": "89a8f598f7cb3c83707e40856302c714ebff96e4ffa6cdb3dec63e6335586b24",
-    ".codex/agents/bkit-audit-generate.toml": "65a64a8b31f1fd2ac4db0bbe82eae49b511f68ab1def2218bda78eaed964241b",
-    "docs/templates/bkit-plan.md": "91b4614575e88b0f86b87402931501459baa146fdd7b975dc5eb020a812c5bb7",
-    ".claude/agents/bkit-audit-generate.md": "a2adeac8a1fea1fade678205eb1add478ac77ed696ca141edf52f6f88fcd2cf5",
-    ".cursor/agents/bkit-audit-generate.md": "8a5d4c118d1fb34db24b0ada232f35356d6b3deb5fc74dfd9599a8281d7b2457",
+    ".opencode/agents/bkit-utility-update-decisions.md": "21a761ac8a1e7c48d7450ce5d73226af18f720162ef7d3c1e571523e20ef78f8",
+    ".opencode/agents/bkit-utility-update-deferrals.md": "e37ba670dde58e353d38c9895b4accb0dedbfd21b16609e2e40de81726577308",
+    ".opencode/agents/bkit-utility-update-failures.md": "5ba519d3e25117b89e19174f102fd467a6227dceb36d1fd71b763a4864416933",
+    ".opencode/agents/bkit-utility-update-knowledge.md": "b85491881786c8db2228ffe4bcaedcc64fb61300b083c242a08ff1ea74c9ccd1",
+    ".codex/agents/bkit-utility-update-decisions.toml": "748a046766b6ea79c7b3ee9cc32c70a99460ede5c4293860d265b39b6e94af4c",
+    ".codex/agents/bkit-utility-update-deferrals.toml": "bacaa84fd5c29790eae9763a274174944d4d31375684d50202db0bbaabb3fff5",
+    ".codex/agents/bkit-utility-update-failures.toml": "f09578e676f3cc265a03d56e17ded67d5ab00fea94cbc5fd7a8c72918d2fecfd",
+    ".codex/agents/bkit-utility-update-knowledge.toml": "8f9aee2f929b5cb2e2218f17ab39731d27352e2ed15d68100125a7691ccd43a7",
+    ".claude/agents/bkit-utility-update-decisions.md": "06b3c083c7192cf995d312f011facf71c2671b6c644047de64063c0ade859e7f",
+    ".cursor/agents/bkit-utility-update-decisions.md": "2e18c88007b213a5ab898ef6d43f3c2ef776946130bcbc8f1db42807f178c45d",
+    ".claude/agents/bkit-utility-update-deferrals.md": "595c40beb1fed33518aa20a65a003a797f85f4c5f3a155b1a53ac2d5713416af",
+    ".cursor/agents/bkit-utility-update-deferrals.md": "f0613c048b06edf9ef882b5b52267d54fc7a96a49512dfea6d7617269ccafe87",
+    ".claude/agents/bkit-utility-update-failures.md": "0e0479d07b3a834082ed4e718154d2245058e405cca2e2253ec44ec5e5eeecad",
+    ".cursor/agents/bkit-utility-update-failures.md": "9b9161ce41d088cdab89df7981a836f63ccc32ee06ad3984810a4e7c196378e7",
+    ".claude/agents/bkit-utility-update-knowledge.md": "590971c3c7f82afd6be3990b6b12cc83a9e6788c39171089e65a6fb9d4be037a",
+    ".cursor/agents/bkit-utility-update-knowledge.md": "c9ba9d3d99dbb62c99752ccd4af996632e64aed3753919321b4ef5309cbef86f",
+    ".opencode/agents/bkit-audit-generate.md": "a269ccca42180b434aa616d890808797a8577216da180f18f9ee6a208355f564",
+    ".codex/agents/bkit-audit-generate.toml": "970ed9e28d53f94e0198fb839babe26c3e902fb17483ac4e0b036743069e3372",
+    "docs/templates/bkit-plan.md": "707f5a32241974c1984b9486081079b9ff157fa7b44aa255c1b2d834fa6ae83d",
+    ".claude/agents/bkit-audit-generate.md": "a5d6fcf506fefce166663575e4c9e7ac8c0cf06369ece19e6157554e7c9d14b1",
+    ".cursor/agents/bkit-audit-generate.md": "ec81429fa61f752508b562d78a24d2a892bd7573a5f946be1c52a19351f555f1",
     "docs/templates/bkit-audit-accessibility.md": "696546693696d68fd86d83823b172ef71e49b1f6aef7da99d71fb62834bbabf7",
     "docs/templates/bkit-audit-app-performance.md": "032ca6b045d9fb1edab4017e72ba630418097fbc262fffa4293cda11070e22e7",
-    "docs/templates/bkit-audit-architecture.md": "0903cced5ed0790997ece2f98f254c5309b1d609378a23e156f2034762cf42a0",
+    "docs/templates/bkit-audit-architecture.md": "be441f141259e015b0a5a5e2ca475cd11bf34dbf687d2c6c63be18249290da5c",
     "docs/templates/bkit-audit-ci-performance.md": "547e65a45c8869382ce4d31215266e65c982cd477aad525a46b71fd1bafa47df",
-    "docs/templates/bkit-audit-database.md": "47e3934668a43311ad05893a26afd038d7997d5abfb8cb192c5aacd6a55c520d",
+    "docs/templates/bkit-audit-database.md": "09ec8de13d5a44a79bb836f75bf5881d1db9a819afe4a6487c65a62a6cba8931",
     "docs/templates/bkit-audit-dead-code.md": "094b6ecd3407075e35e1839923b0cd9632d1e849270ff0fea851e14a915618b9",
-    "docs/templates/bkit-audit-documentation.md": "6ef0b94316ed8080c435fab8cbe9c42ded4ff5fa0e6a07d7d2e1552940f91743",
+    "docs/templates/bkit-audit-documentation.md": "90361d0fd6292523c411dd2d0c4c34c9dd7e161827bd5dba9275ebebfe7565c8",
     "docs/templates/bkit-audit-duplication.md": "b434e460e7edf10b341777bb5d616a96ec1ce6b9421737084b83b6a5d769bd78",
-    "docs/templates/bkit-audit-llm.md": "27385b9e57762e840edec3650a76ba1f696fb640f8ce032fd9f6b39c6d929594",
+    "docs/templates/bkit-audit-llm.md": "c21558c4753a88e5102e0ecc29c1190e897842246282a9a0ec1cee21ae950fc2",
     "docs/templates/bkit-audit-privacy.md": "9c436717ef05f065e95ff2dbc0b5aa797a7a6afebfa69bb7cd3abdf86ae6c059",
-    "docs/templates/bkit-audit-red-team.md": "5caa4c9829609e9ab1f5c05f3c924d67e558e39ace4a58b79c48bb01859f1ce2",
-    "docs/templates/bkit-audit-repo.md": "0a41e3ee81a2222d5e2f3f9bd2bfcb1b5330efb2b7928227f85af68171063a09",
+    "docs/templates/bkit-audit-red-team.md": "7ace3d36064c96a76364bb08b8e1632c8215173ce71a67dd16c219470adf2fc3",
+    "docs/templates/bkit-audit-repo.md": "deadb9b1ecfdeac4f3f790e4f65125ec5ecbb261be10449770b37680c0278158",
     "docs/templates/bkit-audit-security.md": "9b25909c036573c688eed9842ab2449135b903dfc53ffbb91032d0e7e5842cc5",
     "docs/templates/bkit-audit-slop.md": "5574afb1c520d88f07b092d56fe30d6f6d27faa6264a6624e67388c35902f57a",
     "docs/templates/bkit-audit-usability.md": "f454fb34138fe990617c1616a90de05e48060db62b4afe33be62998502db2c6c",
-    "docs/templates/bkit-audit-testing.md": "8fd4d7c49b8cd1a5e2f67154cd2861be22bd7d5cfbdc74c7cc09c999f54b6fc1",
-    ".opencode/agents/bkit-utility-update-roadmap.md": "fb387582a3aea96d0cfad0b35412f9aba898d1045a51da6158519ae54934c3af",
-    ".codex/agents/bkit-utility-update-roadmap.toml": "0d97bb3eecc0da5205470aa9d82295a57f8d1f4c3d6b4c498e6ab33b6eaae5d0",
+    "docs/templates/bkit-audit-testing.md": "f0a9515219d99ab4055d4acbd3d5ad1fcab1f8c293add0b9b039dec23b0ca654",
+    ".opencode/agents/bkit-utility-update-roadmap.md": "a9cd7b7703b84ca30223aad70b698927db27e182bd144882024b6189a05827e3",
+    ".codex/agents/bkit-utility-update-roadmap.toml": "1869fe44fb222255291f1e870e4ff265d03d8c765f2dbf0e73f0d5d080a7ba6a",
     "docs/templates/bkit-audit-aio-seo.md": "28aac3c86b71029f5d06e9f2cf71d7570a0a0f61cf3143ad456d7b287c46d51c",
-    "docs/templates/bkit-audit-analytics.md": "8817c3a82826dd1228387b19bd0f4f3982f3255b63ae9b9e2c41599dba2a5396",
+    "docs/templates/bkit-audit-analytics.md": "f1032d4577e7b6c64eec0cc1569b6a1017f4c8e46a80dc9ecc45f9d2e4471362",
     "docs/templates/bkit-audit-annotations.md": "35b159a445c4c67bb367d6d28d69df765d1a132e85d9eb3a84386e22265026c6",
     "docs/templates/bkit-audit-app-store.md": "c6800a52d3ef2d9e12f5b32b5a2e9f76189d39654bb5f6b24ab71105964de6a0",
-    "docs/templates/bkit-audit-config.md": "ea18a27b8dab826c9bc60c0b421eeba1355d696d3268d71b1d142e470ea0ad28",
+    "docs/templates/bkit-audit-config.md": "d45f01734015f7d15d73308e1b27792c8ee0c4542ddcfdc94a1911aebff7cde6",
     "docs/templates/bkit-audit-cost.md": "72ad0391e4dd22596fcab47e1702c29fc175fc006dac0eed926ca8188cfd9f97",
     "docs/templates/bkit-audit-coverage.md": "083f495c7afccfba0104a20ba12ecb62cb2d3ad9a4da426dd70c50b0c6dc04fa",
-    "docs/templates/bkit-audit-deferrals.md": "8098b27c959af8b3504c4496587dee0eb79dec0456525e31b41693a7d9f30400",
-    "docs/templates/bkit-audit-dependencies.md": "e5a489509ab8f0a5c083c1820783614d7bceeecfed86abd7be16ab157319fc6b",
-    "docs/templates/bkit-audit-failures.md": "eb57cb07821196179bcc30a1e862e96696684c6a119a3fa43ea3f3422c7aae0a",
+    "docs/templates/bkit-audit-deferrals.md": "d77ec05869d5ed9b6de78928a255f8202d9ba48c0f6e7f10f36095322c92747c",
+    "docs/templates/bkit-audit-dependencies.md": "fdc8594d16d0e0a7cfc43911d9f63c5d5430a998401025ad31cc31c97b36d437",
+    "docs/templates/bkit-audit-failures.md": "b474aee0d691e7f6249d675bd9a730bad2a440239d58fffccb6b396b3ba982fa",
     "docs/templates/bkit-audit-flakes.md": "0d518d76f9a191b740ebbd1419300adc782f7d06f50303a3b6ae9a5e0b8c34e4",
     "docs/templates/bkit-audit-gates.md": "1b0e51656b53afadbf15ac12514d8846a6b5b54755c34f3152866e05b2e4a0d9",
     "docs/templates/bkit-audit-issues.md": "0d85514cd40e422b87dc4c51a8d2ad2f3ad486e9198cf93b2d86ba8fd2b3e007",
     "docs/templates/bkit-audit-logs.md": "68df90cd6431dd4d8f2ba18f69129abb0b5c988d3d6ed460d35020e02e7f6178",
     "docs/templates/bkit-audit-models.md": "d1fb36bde896555e0d6897046e1c624e1ab44ebaf632e84a82de0dceacf514ef",
-    "docs/templates/bkit-audit-reliability.md": "dd276ff366fb42d16319f4b4659fec0afbeb4d2d134ca536783bf05d802211ed",
-    ".claude/agents/bkit-utility-update-roadmap.md": "b44d1e321b4189ed1da72c6174d0974f1d97864aa30e0e431236d1dc7d068b4a",
-    ".cursor/agents/bkit-utility-update-roadmap.md": "896ef0bdab8ef9b1c1fa2f18a6da8fb64d57fe9b5bdeafe1b64d46b2994a2ea7",
+    "docs/templates/bkit-audit-reliability.md": "3712631b5027333ac8e41572256811bd84f1fcb1e09643d43f84fb4301cdaf51",
+    ".claude/agents/bkit-utility-update-roadmap.md": "3f891a91ffb08b94169efabb4f8fc7125c61805b61e2efac513e7778407f47a4",
+    ".cursor/agents/bkit-utility-update-roadmap.md": "ead71a5274cd327e67b4dffff9730ab5b40dc9d8f20be72c2840b231def9513b",
     "docs/templates/bkit-audit-agents.md": "eb66920753b43e14310fc1793744a8aa435fa5beaed31ee126a9efb015f6d206",
     "docs/templates/bkit-audit-prompts.md": "33c49c5f9e936298ff392f082251ab183f93821d5c44a9e56aadd8bf8e4e29a4",
     ".bkit/templates.md": "f6a6e8f33c9370a40063852a60097b746f9d14e7d3613e0cadc5f2d6917e4c0f",
-    "docs/templates/bkit-audit-adoption.md": "3635b05002201d995862d5dd17738e52ab96acbd5af29bf9c91a09a1128dfc72",
+    "docs/templates/bkit-audit-adoption.md": "5a586f80365374f3e38e6df44e8f7c8934f8806d4c86250e716289dbea87904c",
     ".bkit/cloud.md": "945c4abe584a15aeca979d5e13b2ea5f8915c5198dc8dd9226b1d020118c4c7d",
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
-    ".bkit/jsonl.md": "0b22a966e290304b91257577bdea6b075bf177ca77ca45df296741b392962b39",
+    ".bkit/jsonl.md": "aa9f286b55863d81a97d83096bf2d915382edd0d3b1e108fa1744bee1aa8f5d9",
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "90c04829bd2427b22b1ea180e767cae7b4577088bac7d9ee3042758945ed4f5c",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "93258f96e623109432a94df41d2cc387bedbca479afdc95fdb4c1d680ecff96c",
+    ".bkit/workflows.md": "a19cfdde3861438b09c5b90fffb3148b6f46cef4643c7b0e4937efad648d6cef",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -230,36 +230,36 @@
     ".opencode/plugin/bkit-readguard.js": "1fb13f6da6ae0441f4222e55ef580610e0d9c7b42960bb10da260cbef3a5d454",
     ".codex/hooks/bkit-readguard.cjs": "19f11907e749a8ae45208fd1f1f8f4d5e035426b8beec00d557e5a7586fef2a7",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
-    ".claude/agents/bkit-debug-failure-reproduce.md": "12a6e9a68ee791232f5a406d77f428e2baa53c0f0c4b90fb1a134bc442d23d46",
-    ".cursor/agents/bkit-debug-failure-reproduce.md": "48168c1fe701b427fdb1fb401f9666cf6fa0c4fc2fdf8b2da4af4c849d9e0e10",
-    ".opencode/agents/bkit-debug-failure-reproduce.md": "9e3f6448db6ed2a1ee308130bb3b9fcb24bfebdc2a1154fc7b04a0ac4794a9f0",
-    ".codex/agents/bkit-debug-failure-reproduce.toml": "94a535c472935b576ada959076970f58ad3a4a75c7df463bdd14e53786b3ded1",
+    ".claude/agents/bkit-debug-failure-reproduce.md": "bf2185defd224cdcaff2fa5139ff0f3ccfe9c2840137cc5a518d5198e4919468",
+    ".cursor/agents/bkit-debug-failure-reproduce.md": "90572c2adc4b3aba33c0d4d300858a426f57af1e06515ed24b6ef8cbd60dba1d",
+    ".opencode/agents/bkit-debug-failure-reproduce.md": "87a39c4d55a8af38f77ef12713c55b906d1fc53067aac71fb5d5351b5894e972",
+    ".codex/agents/bkit-debug-failure-reproduce.toml": "323a7071e3eb931ccc66e2362015e380aa9baf0d7460e37498f74103b14828bb",
     ".bkit/allowlist.json": "79268cabd25db8488d631c42fe8e9f011f06ce365cf807084aef9fa0cafb5b3c",
-    ".claude/agents/bkit-utility-update-tracker.md": "41204eaf76615718b6f0beb5782a72299588c5878fce72830e3c411acbd5bd98",
-    ".cursor/agents/bkit-utility-update-tracker.md": "848b6fc05d9f96bc98ebd25ac8dfbe2f3de28f4ef58e243001799c4bd43d2706",
-    ".opencode/agents/bkit-utility-update-tracker.md": "c3bc0ac3e4c608500d269bc23b0537da8a667905f3a58ff7d4588842780a79f3",
-    ".codex/agents/bkit-utility-update-tracker.toml": "da9d6f7a276083db13de8c5decf22eea8df1612de1ed1a7501c4a1dc498c32ce",
-    ".claude/agents/bkit-plan-scope-check.md": "33126c1794cb8c5769482d8707fd15e7c62fa1d9fd3eb56d9fe57ce54a2ee9e2",
-    ".cursor/agents/bkit-plan-scope-check.md": "50c4b729c52522fee2317c6be5df4a2f6d5116a137bd9cb8bcea1576463cb19b",
-    ".opencode/agents/bkit-plan-scope-check.md": "2961e10067a430919fd002d3e5d6241e13a52a32c62a10d24739707871c8888d",
-    ".codex/agents/bkit-plan-scope-check.toml": "2919a23308a0ae0d7370e01d42ba0922c3211180e6ce72f1dd7b152cba80edb3",
-    ".claude/agents/bkit-build-plan-convert.md": "c7762b8ced41016efeb30ddd58ccc8e281ebeec4c37ce30b503ca4f124920c0e",
-    ".cursor/agents/bkit-build-plan-convert.md": "d45929e57d201a4b793377317d2c91d058061e50035acbafe92788d2f06559d0",
-    ".opencode/agents/bkit-build-plan-convert.md": "97a75d1b476893c2d7a49339a53427c12b886513af9a5240356c4526e5f065e0",
-    ".codex/agents/bkit-build-plan-convert.toml": "7280053b103e695537ae0617a97e3c70917f7983cc77c5f0130cb95786920194",
-    ".bkit/authoring.md": "99870de0f57637ba60994182e03f607cf5e26a5ed6dabca138b4cba18a26ecb4",
+    ".claude/agents/bkit-utility-update-tracker.md": "9bd75f9aa9e09840d87d9493e9749a9fa84763b4ba605a501b8264969e9d6651",
+    ".cursor/agents/bkit-utility-update-tracker.md": "7560e9985004930012b8624081f41b5024bf9b15a7ad85ed2f7050589bc668ca",
+    ".opencode/agents/bkit-utility-update-tracker.md": "c57d4b250e7f33f2117ee2dc81cd50ef156dc27bd66913538ef424cbddb276e2",
+    ".codex/agents/bkit-utility-update-tracker.toml": "870ee91baf2621694249efa45e39e488b62c69125bf7278ff6d08034aff8846a",
+    ".claude/agents/bkit-plan-scope-check.md": "8631e0f7c28f6507377ff49e386fb7bb9d284775535b918ba27a6e08c7f1f507",
+    ".cursor/agents/bkit-plan-scope-check.md": "aec3a5d069a6278e70c8ef285626b28f588f4f95997a136de0b4c5259b5d7303",
+    ".opencode/agents/bkit-plan-scope-check.md": "6ba753f557f15802830577392bff8cd3d4b1eb8849cd337c447f1477015748f7",
+    ".codex/agents/bkit-plan-scope-check.toml": "bb572a4e073aea29143682208504dfd2db17ef1e88f123cb3c895acc1e938f32",
+    ".claude/agents/bkit-build-plan-convert.md": "33ea1d00e2adb3dbab0f8bf9abbfa7adde2be1b3980e6432670a77a0f2f11ece",
+    ".cursor/agents/bkit-build-plan-convert.md": "c27f98ecc516c06cdffe15274334f6393b6b970430fac0e9b8090b18f33a1ba3",
+    ".opencode/agents/bkit-build-plan-convert.md": "881f1b57db97657e4afea4d7c6a25f40554edaaa75f24438ce569f49ec1b7643",
+    ".codex/agents/bkit-build-plan-convert.toml": "07ab0e02b1d6402145ad820824278a9a95ff202cda062115ae45bbf7cae680e2",
+    ".bkit/authoring.md": "3808c36e937f8c7a7b6ac366383d547d066807025d2c2dccd28c7f1dd896b662",
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
     ".bkit/cli.md": "9367aae0fb97b6a8e02c064e9c2a9c201106cf49cebd2e811a6ac05174276193",
-    ".claude/agents/bkit-build-plan-tests.md": "73c55b54a6bedb69530f380b01df4653bdde9fb32f0aec4c6875a3c6dce4faf0",
-    ".cursor/agents/bkit-build-plan-tests.md": "cf914700fd3cd34c3e944f3d96c808dfa723e90127961b0a919b3cc8f075210d",
-    ".opencode/agents/bkit-build-plan-tests.md": "b25723162ea010cd69398b05149f4d783d95edeb4a0649f3757b1207cce84daa",
-    ".codex/agents/bkit-build-plan-tests.toml": "cb9a7d9bae2ebc61d476fb433bf4f648fd6388a6ac163c90e11e759a7589d0d1",
-    ".claude/agents/bkit-build-plan-tasks.md": "26a40b81b23988e3d4e5b22022f128f3a4fd56a054770d2e9dff2bafb8bf3529",
-    ".cursor/agents/bkit-build-plan-tasks.md": "adf4eeb28f95f9b755d376984b6b8be8f99e52e943ba8051c1283ef4f78ae2be",
-    ".opencode/agents/bkit-build-plan-tasks.md": "0ac27a3c877e069406ee6345958529afb9a5b0357dd2b438b841496b26ad8f1f",
-    ".codex/agents/bkit-build-plan-tasks.toml": "a869b77f8f0d86fcca84c078d652c7c46c8b67185c5a0230be5e16c65a3dcde5",
+    ".claude/agents/bkit-build-plan-tests.md": "b3c3bb00dd77943ad5a0a4581308550a787ad53c98fd2b8e0dd8ff3ce9b9335e",
+    ".cursor/agents/bkit-build-plan-tests.md": "f7e5256d9ce9a80787617345599710feb3980e9b3f9bb114a0a395c51bddf093",
+    ".opencode/agents/bkit-build-plan-tests.md": "1c820a90a3b7b3b37d8a5b1fcd88228860b4c660fdbe225412a730baa2ef0bcb",
+    ".codex/agents/bkit-build-plan-tests.toml": "301888ef82829f00b1446f48826a2b99aa64fe7243db5daa7bd047f38465e198",
+    ".claude/agents/bkit-build-plan-tasks.md": "4780bfc7398bcbea1ff07fb09156737021c28ffb9f52e25d61e948794efff7b7",
+    ".cursor/agents/bkit-build-plan-tasks.md": "67d17831377b3208723f74d7f4140f1130cd95d39ada6d96726204c0bfb42931",
+    ".opencode/agents/bkit-build-plan-tasks.md": "438646a5afc35fa05fd02a7bae235d2ab00df1a67a3863efd310beb0551537c3",
+    ".codex/agents/bkit-build-plan-tasks.toml": "accd1dc5649d07d10ae06f8e08aedc7bf49fbef408e5b8d91a306dff96c3b040",
     ".opencode/plugin/bkit-guardrails.js": "fa2dcd0c2f23778b803fda2d5fed2b3c8a704c673ef5e02014880bac49e0492d"
   },
   "claudeAllowDerived": [

### .bkit/instructions.md
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8c51e62fa..c77f2d8ff 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -137,7 +137,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:49`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
+  - `bkit-design-brainstorm-ideate-1:46`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -152,7 +152,7 @@ Clause section lines:
 ### improve-over-duplicate
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-plan-scope-*`, `bkit-build-plan-tasks`, `bkit-design-brainstorm-ideate-1`, `bkit-design-generate`, `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`
+- carry: `bkit-plan-scope-*`, `bkit-build-plan-tasks`, `bkit-design-generate`, `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-gaps-remediate`
   - condensed: `bkit-design-brainstorm-ideate-1`, `bkit-design-review-1`
@@ -161,9 +161,9 @@ Clause section lines:
 - hook:
   - specialised: `gateguard-new-file`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:52`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
-  - `bkit-design-brainstorm-ideate-2:49`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
+  - `bkit-design-brainstorm-ideate-2:48`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -226,12 +226,12 @@ Clause section lines:
 ### no-speculative-scope
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-design-brainstorm-ideate-1`, `bkit-plan-review-1`
+- carry: `bkit-plan-review-1`
 - prompt:
   - condensed: `bkit-design-brainstorm-ideate-1`
   - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:52`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -246,7 +246,7 @@ Clause section lines:
 ### research-investigate-first
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-design-generate`, `bkit-design-review-1`
+- carry: `bkit-design-generate`
 - prompt:
   - specialised: `bkit-design-generate`
   - applies: `bkit-design-review-1`
@@ -368,11 +368,8 @@ Clause section lines:
 ### skills
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-build-install-skills`
 - refs:
   - `.agents/skills.md`
-- prompt:
-  - verbatim: `bkit-build-install-skills`
 
 ```text
 **Skills:** Select skills through `.agents/skills.md` § Activation Rules before loading them, and invoke them through the host's skill mechanism. Apply their guidance within the authorized task and the repository's workflow, testing and approval rules.
@@ -411,7 +408,7 @@ Clause section lines:
 ### read-files-first
 
 - rule: Universal Rules › Code Changes
-- carry: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-compress-markdown`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`, `bkit-build-plan-tests`
+- carry: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-convert`, `bkit-build-plan-tests`
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`
   - specialised: `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-utility-compress-markdown`, `bkit-utility-update-documentation`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
@@ -498,7 +495,7 @@ Clause section lines:
 - rule: Universal Rules › Code Changes
 - carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-build-install-skills`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
 - prompt:
-  - verbatim: all except `bkit-build-plan-current`,
+  - verbatim: all
   - specialised: `bkit-build-plan-current`
 
 ```text
@@ -515,7 +512,7 @@ Clause section lines:
 - rule: Universal Rules › Code Changes
 - carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-brainstorm-*`, `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-plan-scope-*`, `bkit-utility-*`, `bkit-audit-generate`, `bkit-build-install-skills`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
 - prompt:
-  - verbatim: all except
+  - verbatim: all
 - hook:
   - partial: `readguard-repeat-read`
 
@@ -571,7 +568,7 @@ Clause section lines:
 ### file-edits
 
 - rule: Universal Rules › Code Changes
-- carry: all except `bkit-utility-update-tracker`
+- carry: all except `bkit-design-brainstorm-ideate-*`, `bkit-utility-update-tracker`
 - prompt:
   - specialised: `bkit-build-challenge-2`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 
@@ -820,7 +817,6 @@ Clause section lines:
 ### plans
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-plan-scope-*`, `bkit-plan-generate`, `bkit-plan-review-1`
 - refs:
   - `docs/templates/bkit-plan.md`
 - prompt:
@@ -834,7 +830,6 @@ Clause section lines:
 ### audits
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-audit-generate`
 - refs:
   - `docs/templates/bkit-audit-*.md`
 - prompt:
@@ -849,9 +844,9 @@ Clause section lines:
 - rule: Universal Rules › Workflows & Process
 - carry: `bkit-audit-generate`, `bkit-build-plan-tasks`, `bkit-design-organise`, `bkit-plan-generate`
 - prompt:
-  - verbatim: `bkit-build-plan-tasks`
-  - condensed: `bkit-audit-generate`, `bkit-plan-generate`
-  - specialised: `bkit-design-organise`,
+  - verbatim: `bkit-audit-generate`, `bkit-build-plan-tasks`, `bkit-design-organise`, `bkit-plan-generate`
+  - condensed: `bkit-audit-generate`
+  - specialised: `bkit-design-organise`
 - repo-agent:
   - applies: `utility-new-release`
 
@@ -868,7 +863,7 @@ Clause section lines:
 ### deferred-work
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-design-generate`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-debug-abort-handover`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-utility-update-deferrals`
+- carry: `bkit-design-generate`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-debug-abort-handover`, `bkit-ship-deferred-sweep`, `bkit-utility-update-deferrals`
 - refs:
   - `docs/deferrals.jsonl`
   - `.bkit/jsonl.md`
@@ -885,7 +880,7 @@ Clause section lines:
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
   - `bkit-build-plan-gaps-remediate:33`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-ship-update-docs:70`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
+  - `bkit-ship-update-docs:69`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
     - kept: the rows it surfaces already sit in `docs/deferrals.jsonl`; it reads them for human review and adds no deferral of its own
 
 ```text
@@ -901,7 +896,7 @@ Clause section lines:
 ### discovered-bugs
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-audit-generate`, `bkit-debug-abort-handover`, `bkit-utility-update-failures`
+- carry: `bkit-audit-generate`, `bkit-utility-update-failures`
 - clause: `ledger-append`
 - refs:
   - `docs/failures.jsonl`
@@ -964,7 +959,6 @@ Clause section lines:
 ### tracker-issue-creation
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-audit-generate`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
 - refs:
   - `.bkit/trackers.md` § Issue shapes
 - workflow:
@@ -1015,7 +1009,7 @@ Clause section lines:
 ### tracker-next-labels
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-audit-generate`, `bkit-utility-update-tracker`
+- carry: `bkit-utility-update-tracker`
 - workflow:
   - condensed: `bkit-debug`, `bkit-design`, `bkit-plan`
 - prompt:
@@ -1035,7 +1029,7 @@ Clause section lines:
 ### tracker-workflow-labels
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-audit-generate`, `bkit-utility-update-tracker`
+- carry: `bkit-utility-update-tracker`
 - workflow:
   - condensed: all
   - applies: `bkit-build`, `bkit-debug`, `bkit-plan`
@@ -1087,7 +1081,6 @@ Clause section lines:
 ### tracker-work-comments
 
 - rule: Universal Rules › Workflows & Process
-- carry: `bkit-utility-update-tracker`
 - prompt:
   - specialised: `bkit-utility-update-tracker`
 
@@ -1127,6 +1120,9 @@ Clause section lines:
   - applies: `bkit-audit-generate`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
 - audit:
   - specialised: `bkit-audit-issues`
+- drift:
+  - `bkit-utility-update-tracker:104`: "`mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })`" Reads and writes the tracker through `mcp__github__*` tools in steps 7 and 9 with no `bkit` verb tried first; `tracker-mcps` allows the MCP only when a verb prints `tracker.done: false` or exits 80
+    - kept: the prompt's front matter grants these `mcp__github__*` tools and its steps are written around them; routing them through `bkit` verbs first is an owner decision
 
 ```text
 **Tracker MCPs:** Do tracker reads / writes via `bkit` verbs; use the configured tracker MCP only when a verb prints `tracker.done: false` or exits 80.
@@ -1222,7 +1218,6 @@ Clause section lines:
 ### secrets
 
 - rule: Universal Rules › Git, CI & Merges
-- carry: `bkit-build-challenge-2`
 - workflow:
   - specialised: `bkit-build`, `bkit-plan`
 - prompt:
@@ -1248,12 +1243,6 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-repo`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:518`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:208`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:222`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `utility-new-release:30`: "are pre-approved by the owner's release request" Declares commit / push / PR / merge into main / tag pre-approved by 'the owner's release request'; `pushes` says one approval covers one push, but this run does up to three pushes (dev backmerge, release branch, tag); `production-merge` requires explicit human confirmation for any merge into main
     - kept: release flow as designed: the human release request approves its commit, pushes, PR into `main`, merge and tag
   - `utility-new-release:71`: "Push with `git push origin dev`" Pushes `dev` mid-procedure without asking (`pushes`); merge commit uses `-m` with a commit-message literal
@@ -1317,7 +1306,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-duplication`
 - drift:
-  - `utility-new-release:90`: "13. `git checkout dev`." `git checkout dev` (and `git checkout main` at line 69) switch branches; `other-parallel-agents` says NEVER switch branches
+  - `utility-new-release:90`: "13. `git checkout dev`." `git checkout dev` (and `git checkout main` at line 78) switch branches; `other-parallel-agents` says NEVER switch branches
     - kept: release flow as designed: the human release request approves its commit, pushes, PR into `main`, merge and tag
 
 ```text
@@ -1332,9 +1321,6 @@ Clause section lines:
 ### pre-push
 
 - rule: Universal Rules › Git, CI & Merges
-- carry: `bkit-debug-failure-remediate`
-- prompt:
-  - verbatim: `bkit-debug-failure-remediate`
 - permission:
   - partial: `ask-no-verify`
 - drift:
@@ -1511,7 +1497,7 @@ Clause section lines:
 ### reproduce-first
 
 - rule: Universal Rules › Testing & Debugging
-- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-reproduce`
+- carry: `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-reproduce`
 - workflow:
   - applies: `bkit-build`, `bkit-debug`
 - prompt:
@@ -1531,9 +1517,9 @@ Clause section lines:
 ### no-downgrades
 
 - rule: Universal Rules › Testing & Debugging
-- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`
+- carry: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`
 - prompt:
-  - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`
+  - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`
 
 ```text
 **No downgrades:** Do not fix a failure by downgrading; **STOP** if stuck.
@@ -1548,7 +1534,7 @@ Clause section lines:
 ### fix-code-not-gates
 
 - rule: Universal Rules › Testing & Debugging
-- carry: `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-soak`, `bkit-design-spike`, `bkit-ship-deferred-sweep`, `bkit-build-plan-tasks`, `bkit-debug-failure-remediate`, `bkit-build-plan-tests`
+- carry: `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-soak`, `bkit-design-spike`, `bkit-build-plan-tasks`, `bkit-debug-failure-remediate`, `bkit-build-plan-tests`
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-debug-failure-remediate`
   - specialised: `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-soak`, `bkit-design-spike`
@@ -1583,17 +1569,16 @@ Clause section lines:
 ### check-gotchas-first
 
 - rule: Universal Rules › Testing & Debugging
-- carry: `bkit-build-plan-tasks`, `bkit-plan-review-1`, `bkit-utility-update-decisions`, `bkit-utility-update-knowledge`, `bkit-build-plan-tests`
+- carry: `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 - clause: `ledger-fold`
 - refs:
   - `docs/knowledge.jsonl`
 - prompt:
-  - verbatim: `bkit-build-plan-tasks`, `bkit-utility-update-knowledge`
-  - condensed: `bkit-debug-failure-diagnose`, `bkit-plan-review-2`
+  - verbatim: `bkit-build-plan-tasks`
+  - condensed: `bkit-debug-failure-diagnose`, `bkit-plan-review-1`, `bkit-plan-review-2`
   - specialised: `bkit-utility-update-decisions`
-  - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-utility-update-decisions:60`: "Fold `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
+  - `bkit-utility-update-decisions:58`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
     - kept: every append-only ledger is read by folding on `key` with the highest `ts` winning (`.bkit/jsonl.md`); `check-gotchas-first` names the knowledge ledger only
 
 ```text
@@ -1827,7 +1812,7 @@ Clause section lines:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-debug-failure-remediate`
 - drift:
-  - `bkit-debug-failure-remediate:86`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-debug-failure-remediate:85`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-pre-commit`: `/bkit-*` steps run their own gates) and the pre-push hook runs the push gate
 
 ```text
@@ -1975,7 +1960,6 @@ Clause section lines:
 ### data-access
 
 - rule: Universal Rules › Security & Data
-- carry: `bkit-build-challenge-2`
 - prompt:
   - applies: `bkit-build-challenge-2`
 
@@ -2009,7 +1993,6 @@ Clause section lines:
 ### pii
 
 - rule: Universal Rules › Security & Data
-- carry: `bkit-build-challenge-2`
 - prompt:
   - applies: `bkit-build-challenge-2`
 - audit:
@@ -2240,10 +2223,11 @@ Clause section lines:
     - kept: release flow as designed: the human release request approves its commit, pushes, PR into `main`, merge and tag
 
 ```text
-**Branches:** `feat/{FID}` is preferred when minting new branches; resolve `FID` from tracker markers or, with no tracker wired, from a `feat/{FID}` branch. Use adopted `claude/…` / `cursor/…` branches that cannot be renamed without a `{FID}`.
+**Branches:** `feat/{FID}` is preferred when minting new branches; resolve `FID` from tracker markers or, with no tracker wired, from a `feat/{FID}` branch. When an adopted `claude/…` / `cursor/…` branch cannot be renamed, use it as it is, with no `{FID}` in its name.
 ```
 
 ```retired
+**Branches:** `feat/{FID}` is preferred when minting new branches; resolve `FID` from tracker markers or, with no tracker wired, from a `feat/{FID}` branch. Use adopted `claude/…` / `cursor/…` branches that cannot be renamed without a `{FID}`.
 **Branches:** `feat/{FID}` preferred when minting new branches; resolve `FID` from tracker markers; with no tracker wired, from a `feat/{FID}` branch. Use adopted branches `claude/…` / `cursor/…` that cannot be renamed without `{FID}`.
 **Branches:** `feat/{FID}` preferred when minting new branches; resolve `FID` from tracker markers not branch names. Use adopted branches `claude/…` / `cursor/…` that cannot be renamed without `{FID}`.
 ```
@@ -2369,14 +2353,11 @@ Rules below `bkit:end` in `.agents/rules.md`: bkit's own, never shipped; no ship
 - rule: Project Rules › Universal Rules › Repo Authoring
 
 ```text
-**Shared wording sync:** After a clause edit in `.bkit/instructions.md` § Clauses, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first; it reports what would change and writes nothing. Run `pnpm instructions:sync` only when the report shows the change you expect. After editing a bkit rule, run the same check and sync. Checked by `.bkit/core/engine/tools/instructions.test.ts`.
+**Shared wording sync:** After changing a rule, a clause (`.bkit/instructions.md` § Clauses) or `.bkit/authoring.md`, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first; it reports what would change and writes nothing. Run `pnpm instructions:sync` only when the report shows the change you expect. Then run the tests named in the `Checked by:` lines of the rules you touched. Checked by `.bkit/core/engine/tools/instructions.test.ts`.
 ```
 
-### save-checklist
-
-- rule: Project Rules › Universal Rules › Repo Authoring
-
-```text
+```retired
+**Shared wording sync:** After a clause edit in `.bkit/instructions.md` § Clauses, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` first; it reports what would change and writes nothing. Run `pnpm instructions:sync` only when the report shows the change you expect. After editing a bkit rule, run the same check and sync. Checked by `.bkit/core/engine/tools/instructions.test.ts`.
 **Save checklist:** After changing a rule, a clause or `.bkit/authoring.md`, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and read what it reports. Run the tests named in the `Checked by:` lines of the rules you touched.
 ```
 
@@ -2477,10 +2458,11 @@ Rules below `bkit:end` in `.agents/rules.md`: bkit's own, never shipped; no ship
   - `docs/migrations.md`
 
 ```text
-**Migrations:** Add a migration only when asked. **If** a change breaks old installs → propose a migration, and build it ONLY after the owner confirms. Each migration is idempotent, sits in the install / upgrade path, is tested on the old shape and has a row in `docs/migrations.md`.
+**bkit migrations:** Add a migration only when asked. **If** a change breaks old installs → propose a migration, and build it ONLY after the owner confirms. Each migration is idempotent, sits in the install / upgrade path, is tested on the old shape and has a row in `docs/migrations.md`.
 ```
 
 ```retired
+**Migrations:** Add a migration only when asked. **If** a change breaks old installs → propose a migration, and build it ONLY after the owner confirms. Each migration is idempotent, sits in the install / upgrade path, is tested on the old shape and has a row in `docs/migrations.md`.
 **Migrations:** NEVER add one unasked. A change breaks old installs → propose a migration, and build it ONLY on confirmation. Each migration is idempotent, sits in the install / upgrade path, is tested on the old shape and has a row in `docs/migrations.md`.
 **Migrations:** NEVER add unasked; old installs break → propose, build ONLY on confirmation. Each one idempotent, in install / upgrade path, tested on old shape, row in `docs/migrations.md`.
 ```
@@ -2489,16 +2471,17 @@ Rules below `bkit:end` in `.agents/rules.md`: bkit's own, never shipped; no ship
 
 - rule: Project Rules › Universal Rules › Repo Authoring
 - refs:
-  - `.bkit/workflows.md`
-  - `.bkit/prompts.md`
-  - `.bkit/prompts.md` § Audit (Ad-hoc)
-  - `.bkit/templates.md`
+  - `.bkit/core/.bkit/workflows.md`
+  - `.bkit/core/.bkit/prompts.md`
+  - `.bkit/core/.bkit/prompts.md` § Audit (Ad-hoc)
+  - `.bkit/core/.bkit/templates.md`
 
 ```text
-**Index updates:** Update the index in the same change as the file it lists; index drift is a regression. Update `.bkit/workflows.md` with any `.bkit/core/workflows/*.md` edit and `.bkit/prompts.md` with any `.bkit/core/prompts/*.md` edit. Update the row in `.bkit/prompts.md` § Audit (Ad-hoc) when a `.bkit/core/docs/templates/bkit-audit-*.md` template is added, removed or renamed, or its title or purpose changes. Update `.bkit/templates.md` when a `.bkit/templates/` template is added or removed, or its install steps change.
+**Index updates:** Update the index in the same change as the file it lists; index drift is a regression. Update `.bkit/core/.bkit/workflows.md` with any `.bkit/core/workflows/*.md` edit and `.bkit/core/.bkit/prompts.md` with any `.bkit/core/prompts/*.md` edit. Update the row in `.bkit/core/.bkit/prompts.md` § Audit (Ad-hoc) when a `.bkit/core/docs/templates/bkit-audit-*.md` template is added, removed or renamed, or its title or purpose changes. Update `.bkit/core/.bkit/templates.md` when a `.bkit/templates/` template is added or removed, or its install steps change.
 ```
 
 ```retired
+**Index updates:** Update the index in the same change as the file it lists; index drift is a regression. Update `.bkit/workflows.md` with any `.bkit/core/workflows/*.md` edit and `.bkit/prompts.md` with any `.bkit/core/prompts/*.md` edit. Update the row in `.bkit/prompts.md` § Audit (Ad-hoc) when a `.bkit/core/docs/templates/bkit-audit-*.md` template is added, removed or renamed, or its title or purpose changes. Update `.bkit/templates.md` when a `.bkit/templates/` template is added or removed, or its install steps change.
 **Index updates:** Update `.bkit/workflows.md` in the same change as a `.bkit/core/workflows/*.md` edit, and `.bkit/prompts.md` in the same change as a `.bkit/core/prompts/*.md` edit; index drift is a regression.
 ```
 
@@ -2973,6 +2956,10 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all
 
 ```text
+**Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+```
+
+```retired
 **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
 ```
 
@@ -2993,6 +2980,10 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all
 
 ```text
+**Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+```
+
+```retired
 **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
 ```
 
@@ -3003,6 +2994,10 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all
 
 ```text
+**Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
+```
+
+```retired
 **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
 ```
 
@@ -3495,6 +3490,10 @@ Read `.agents/docs.md` → load docs for workflow / step / task{{focus?}}; skip
 - carriers: prompt `bkit-audit-generate`, `bkit-build-plan-convert`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-update-docs`, `bkit-utility-update-documentation`; audit `bkit-audit-adoption`, `bkit-audit-documentation`
 
 ```text
+Write each gap as one JSON object in a fenced `jsonl` block under `## Documentation Warnings`, with the fields `topic`, `gap`, `recommendedPath`, `alternativeEvidence` and `action` (all non-empty; `"None available"` when no alternative evidence exists):
+```
+
+```retired
 Write each gap as one JSON object per line in a fenced `jsonl` block under `## Documentation Warnings`, with the fields `topic`, `gap`, `recommendedPath`, `alternativeEvidence` and `action` (all non-empty; `"None available"` when no alternative evidence exists):
 ```
 
@@ -3546,6 +3545,15 @@ Mark an irrelevant topic not applicable, with the reason.
 Read the recommended path or a valid indexed equivalent (`Equivalent to docs/{topic}.md` in its Scope cell).
 ```
 
+### workflow-summary-write
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Write `{{workflow}}-summary.md` from this run's status rows{{inputs?}}:
+```
+
 ### doc-warnings-summary
 
 - workflow: where-used
@@ -3666,10 +3674,12 @@ Questions and regions no answer touches stay verbatim.
 - carriers: prompt `bkit-build-challenge-*`, `bkit-plan-review-*`, `bkit-plan-scope-check`
 
 ```text
-Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`, or each `CRITICAL` task block under `## Findings Log`.
+Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
+Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
 ```
 
 ```retired
+Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`, or each `CRITICAL` task block under `## Findings Log`.
 Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings, counting only complete ones.
 Update **Create** — set `Failures` via `Edit` = `CRITICAL` count; do not count incomplete findings.
 ```
@@ -3720,10 +3730,11 @@ Display output format verbatim as final message to user; do NOT summarise or tri
 - carriers: prompt `bkit-build-challenge-*`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-debug-failure-diagnose`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`
 
 ```text
-set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the final pass.
+set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 ```
 
 ```retired
+set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the final pass.
 set `Verdict` = `FAIL` via `Edit` immediately; do not defer to final pass.
 set `Verdict` = `FAIL` via `Edit` immediately; do NOT defer to final pass.
 ```
@@ -3773,7 +3784,7 @@ Update **Create** after each {{unit}} — append {{entry}} at EOF via Bash `echo
 - rules: where-used
 - anchored: yes
 - rule: check-gotchas-first
-- carriers: prompt `bkit-debug-failure-diagnose`, `bkit-plan-review-2`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`; rules
+- carriers: prompt `bkit-plan-review-*`, `bkit-debug-failure-diagnose`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`; rules
 
 ```text
 by `key`, highest `ts` wins → read only the winning rows where `status` is {{status}}.
@@ -4181,10 +4192,11 @@ Never write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an in
 - carriers: prompt `bkit-build-plan-convert`, `bkit-plan-generate`, `bkit-plan-scope-check`, `bkit-plan-update`
 
 ```text
-**Issue tasks:** A change-shape issue's `Tasks` blocks (`.bkit/trackers.md` § Issue shapes) seed the runbook. Each keeps its `DONE WHEN` and `TEST FIRST`, tightened and never weakened, and is renumbered in build order. An issue's `TEST EXCEPTION` is a request: copy it into its task word for word, and NEVER write one of your own.
+**Issue tasks:** A change-shape issue's `Tasks` blocks (`.bkit/trackers.md` § Issue shapes) seed the runbook. Each keeps its `DONE WHEN` and `TEST FIRST`, tightened and never weakened, and is renumbered in build order. An issue's `TEST EXCEPTION` is a request: copy it into its task word for word.
 ```
 
 ```retired
+**Issue tasks:** A change-shape issue's `Tasks` blocks (`.bkit/trackers.md` § Issue shapes) seed the runbook. Each keeps its `DONE WHEN` and `TEST FIRST`, tightened and never weakened, and is renumbered in build order. An issue's `TEST EXCEPTION` is a request: copy it into its task word for word, and NEVER write one of your own.
 **Issue tasks:** A change-shape issue's `Tasks` blocks (`.bkit/trackers.md` § Issue shapes) seed the runbook; each keeps its `DONE WHEN` and `TEST FIRST`, tightened and NEVER weakened, renumbered in build order. An issue's `TEST EXCEPTION` is a request: copy it into its task word for word and NEVER write one of your own.
 **Issue tasks:** A change-shape issue's `Tasks` blocks (`.bkit/trackers.md` § Issue shapes) seed the runbook; each keeps its `DONE WHEN` and `TEST FIRST`, tightened and never weakened, renumbered in build order. An issue's `TEST EXCEPTION` is a request: copy it into its task word for word and never write one of your own.
 ```
@@ -4232,10 +4244,11 @@ Never write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an in
# 584 more lines of .bkit/instructions.md not shown

### .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index f23336231..a163ad0ee 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -20,7 +20,7 @@ async function until(check, description) {
   assert.fail(`timed out waiting for ${description}`);
 }
 
-function cancellationFixture(t, command) {
+function cancellationFixture(t, command, prepare = () => {}) {
   const base = resolve("tmp");
   mkdirSync(base, { recursive: true });
   const dir = mkdtempSync(join(base, "awake-cancel-"));
@@ -53,13 +53,18 @@ function cancellationFixture(t, command) {
   for (const key of Object.keys(env)) {
     if (/^LOCAL_STACK_LOCK_(OWNER|PID|NAME)/.test(key)) delete env[key];
   }
+  prepare(dir, env);
   const child = spawn(process.execPath, [script, ...command(worker, dir)], {
     detached: true,
     stdio: ["ignore", "pipe", "pipe"],
     env,
   });
   child.stdout.resume();
-  child.stderr.resume();
+  let stderr = "";
+  child.stderr.setEncoding("utf8");
+  child.stderr.on("data", (chunk) => {
+    stderr = (stderr + chunk).slice(-4096);
+  });
   const closed = once(child, "close");
   let groupKilled = false;
   const killGroup = (signal) => {
@@ -73,6 +78,13 @@ function cancellationFixture(t, command) {
   };
   const deadline = setTimeout(() => killGroup("SIGKILL"), 8000);
   t.after(async () => {
+    if (stderr || (child.exitCode === null && child.signalCode === null)) {
+      const ready = join(dir, "ready");
+      const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
+      t.diagnostic(
+        `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}\n${stderr}`,
+      );
+    }
     killGroup("SIGKILL");
     await closed;
     clearTimeout(deadline);
@@ -88,6 +100,209 @@ function assertionPid(owner) {
   return Number(result.stdout.trim());
 }
 
+function lookupFailurePreload(dir, mode) {
+  const preload = join(dir, "lookup-failure.cjs");
+  writeFileSync(
+    preload,
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const cp = require("node:child_process");
+    const timers = require("node:timers/promises");
+    const { once } = require("node:events");
+    const { syncBuiltinESMExports } = require("node:module");
+    const root = ${JSON.stringify(dir)};
+    const mode = ${JSON.stringify(mode)};
+    const record = (name, value) => fs.appendFileSync(path.join(root, name), JSON.stringify(value) + "\\n");
+    if (process.argv[1]?.endsWith("worker.cjs")) {
+      const on = process.on;
+      process.on = function (event, listener) {
+        if (!["SIGTERM", "SIGINT", "SIGHUP"].includes(event))
+          return on.call(this, event, listener);
+        return on.call(this, event, (...args) => {
+          record("worker-signals", event);
+          listener(...args);
+        });
+      };
+    }
+    if (process.argv[1] === ${JSON.stringify(script)}) {
+      let shell;
+      let shellClosed;
+      let attempts = 0;
+      const spawn = cp.spawn;
+      const spawnSync = cp.spawnSync;
+      cp.spawn = function (command, args, options) {
+        const child = spawn(command, args, options);
+        if (command === "/bin/sh") {
+          shell = child;
+          shellClosed = once(child, "close");
+        }
+        return child;
+      };
+      cp.spawnSync = function (command, args, options) {
+        if (!args.includes("lstart=")) return spawnSync(command, args, options);
+        const worker = JSON.parse(fs.readFileSync(path.join(process.env.TMPDIR, "ready"), "utf8")).pid;
+        record("lookups", { attempt: ++attempts, shell: shell.pid, worker });
+        if (attempts === 1 || mode === "persistent") {
+          if (mode === "exited") fs.writeFileSync(path.join(process.env.TMPDIR, "release"), "finish");
+          return { status: 17, signal: null, stdout: "", stderr: "lookup-fixture-unavailable" };
+        }
+        return spawnSync(command, ["-p", [process.pid, shell.pid, worker].join(","), ...args.slice(1)], options);
+      };
+      const error = console.error;
+      console.error = (...args) => {
+        record("wrapper-errors", args.join(" "));
+        error(...args);
+      };
+      const pause = timers.setTimeout;
+      timers.setTimeout = async function (ms, ...args) {
+        if (mode === "exited" && ms === 50) await shellClosed;
+        return pause(ms, ...args);
+      };
+      syncBuiltinESMExports();
+    }
+  `,
+  );
+  return preload;
+}
+
+function failingLookupFixture(t, mode) {
+  return cancellationFixture(
+    t,
+    (worker, dir) => [
+      "--shell",
+      `${quote(process.execPath)} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
+    ],
+    (dir, env) => {
+      const preload = lookupFailurePreload(dir, mode);
+      env.NODE_OPTIONS = `${env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`;
+    },
+  );
+}
+
+function fixtureRecords(fixture, name) {
+  if (!existsSync(fixture.file(name))) return [];
+  return readFileSync(fixture.file(name), "utf8").split("\n").slice(0, -1).map(JSON.parse);
+}
+
+async function assertLookupRetry(t, signal) {
+  const fixture = failingLookupFixture(t, "transient");
+  await until(() => existsSync(fixture.file("ready")), "worker readiness");
+  const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+  const assertion = assertionPid(fixture.child.pid);
+  assert.equal(fixture.child.kill(signal), true);
+  await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
+  assert.equal(readFileSync(fixture.file("cancelled"), "utf8"), signal);
+  assert.equal(fixtureRecords(fixture, "lookups").length >= 2, true);
+  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
+  assert.equal(isRunning(fixture.child.pid), true, "wrapper must wait for cleanup");
+  if (assertion) assert.equal(isRunning(assertion), true, "assertion must survive cleanup");
+  writeFileSync(fixture.file("release"), "finish cleanup");
+  const [code] = await fixture.closed;
+  assert.equal(code, { SIGTERM: 143, SIGINT: 130, SIGHUP: 129 }[signal]);
+  assert.equal(existsSync(fixture.file("finished")), true);
+  assert.equal(existsSync(fixture.file("later")), false);
+  assert.equal(isRunning(pid), false);
+  if (assertion) assert.equal(isRunning(assertion), false);
+  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
+}
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGTERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGTERM"),
+);
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGINT",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGINT"),
+);
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGHUP",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGHUP"),
+);
+
+test(
+  "shell cancellation bounds persistent lookup failure and reports it",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = failingLookupFixture(t, "persistent");
+    await until(() => existsSync(fixture.file("ready")), "worker readiness");
+    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+    const assertion = assertionPid(fixture.child.pid);
+    assert.equal(fixture.child.kill("SIGHUP"), true);
+    await until(() => fixtureRecords(fixture, "lookups").length === 2, "bounded lookup retry");
+    await delay(150);
+    assert.equal(fixtureRecords(fixture, "lookups").length, 2);
+    const diagnostics = fixtureRecords(fixture, "wrapper-errors").join("\n");
+    assert.match(diagnostics, /lookup-fixture-unavailable/);
+    assert.match(diagnostics, /17/);
+    assert.equal(diagnostics.length < 8192, true);
+    assert.deepEqual(fixtureRecords(fixture, "worker-signals"), []);
+    assert.equal(isRunning(pid), true);
+    assert.equal(isRunning(fixture.child.pid), true);
+    if (assertion) assert.equal(isRunning(assertion), true);
+    writeFileSync(fixture.file("release"), "complete without a forwarded signal");
+    const [code] = await fixture.closed;
+    assert.equal(code, 129);
+    assert.equal(existsSync(fixture.file("finished")), true);
+    assert.equal(existsSync(fixture.file("later")), false);
+    assert.equal(isRunning(pid), false);
+    if (assertion) assert.equal(isRunning(assertion), false);
+
+    const exited = failingLookupFixture(t, "exited");
+    await until(() => existsSync(exited.file("ready")), "exiting worker readiness");
+    const exitingPid = JSON.parse(readFileSync(exited.file("ready"), "utf8")).pid;
+    assert.equal(exited.child.kill("SIGHUP"), true);
+    const [exitCode] = await exited.closed;
+    assert.equal(exitCode, 0, "a completed shell keeps its natural status during retry");
+    assert.equal(fixtureRecords(exited, "lookups").length, 1);
+    assert.deepEqual(fixtureRecords(exited, "worker-signals"), []);
+    assert.equal(existsSync(exited.file("finished")), true);
+    assert.equal(isRunning(exitingPid), false);
+  },
+);
+
+test(
+  "cancellation fixture reports captured wrapper diagnostics on failure",
+  { skip: process.platform === "win32", timeout: 12000 },
+  (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-diagnostics-"));
+    t.after(() => rmSync(dir, { recursive: true, force: true }));
+    const preload = lookupFailurePreload(dir, "persistent");
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        encoding: "utf8",
+        timeout: 8000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    assert.equal(result.error, undefined);
+    assert.equal(result.status, 1, result.stdout + result.stderr);
+    const output = result.stdout + result.stderr;
+    assert.match(output, /worker cancellation/);
+    assert.match(output, /lookup-fixture-unavailable/);
+    assert.match(output, /wrapper.*(?:pid|exit|signal)/i);
+    assert.equal(output.length < 32 * 1024, true);
+  },
+);
+
 for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) {
   for (const shell of [false, true]) {
     test(

### scripts/ci/bkit-test-awake.test.mjs
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index f23336231..a163ad0ee 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -20,7 +20,7 @@ async function until(check, description) {
   assert.fail(`timed out waiting for ${description}`);
 }
 
-function cancellationFixture(t, command) {
+function cancellationFixture(t, command, prepare = () => {}) {
   const base = resolve("tmp");
   mkdirSync(base, { recursive: true });
   const dir = mkdtempSync(join(base, "awake-cancel-"));
@@ -53,13 +53,18 @@ function cancellationFixture(t, command) {
   for (const key of Object.keys(env)) {
     if (/^LOCAL_STACK_LOCK_(OWNER|PID|NAME)/.test(key)) delete env[key];
   }
+  prepare(dir, env);
   const child = spawn(process.execPath, [script, ...command(worker, dir)], {
     detached: true,
     stdio: ["ignore", "pipe", "pipe"],
     env,
   });
   child.stdout.resume();
-  child.stderr.resume();
+  let stderr = "";
+  child.stderr.setEncoding("utf8");
+  child.stderr.on("data", (chunk) => {
+    stderr = (stderr + chunk).slice(-4096);
+  });
   const closed = once(child, "close");
   let groupKilled = false;
   const killGroup = (signal) => {
@@ -73,6 +78,13 @@ function cancellationFixture(t, command) {
   };
   const deadline = setTimeout(() => killGroup("SIGKILL"), 8000);
   t.after(async () => {
+    if (stderr || (child.exitCode === null && child.signalCode === null)) {
+      const ready = join(dir, "ready");
+      const worker = existsSync(ready) ? readFileSync(ready, "utf8") : "unpublished";
+      t.diagnostic(
+        `wrapper pid=${child.pid} exit=${child.exitCode} signal=${child.signalCode}; worker=${worker}; cancelled=${existsSync(join(dir, "cancelled"))}; finished=${existsSync(join(dir, "finished"))}\n${stderr}`,
+      );
+    }
     killGroup("SIGKILL");
     await closed;
     clearTimeout(deadline);
@@ -88,6 +100,209 @@ function assertionPid(owner) {
   return Number(result.stdout.trim());
 }
 
+function lookupFailurePreload(dir, mode) {
+  const preload = join(dir, "lookup-failure.cjs");
+  writeFileSync(
+    preload,
+    `
+    const fs = require("node:fs");
+    const path = require("node:path");
+    const cp = require("node:child_process");
+    const timers = require("node:timers/promises");
+    const { once } = require("node:events");
+    const { syncBuiltinESMExports } = require("node:module");
+    const root = ${JSON.stringify(dir)};
+    const mode = ${JSON.stringify(mode)};
+    const record = (name, value) => fs.appendFileSync(path.join(root, name), JSON.stringify(value) + "\\n");
+    if (process.argv[1]?.endsWith("worker.cjs")) {
+      const on = process.on;
+      process.on = function (event, listener) {
+        if (!["SIGTERM", "SIGINT", "SIGHUP"].includes(event))
+          return on.call(this, event, listener);
+        return on.call(this, event, (...args) => {
+          record("worker-signals", event);
+          listener(...args);
+        });
+      };
+    }
+    if (process.argv[1] === ${JSON.stringify(script)}) {
+      let shell;
+      let shellClosed;
+      let attempts = 0;
+      const spawn = cp.spawn;
+      const spawnSync = cp.spawnSync;
+      cp.spawn = function (command, args, options) {
+        const child = spawn(command, args, options);
+        if (command === "/bin/sh") {
+          shell = child;
+          shellClosed = once(child, "close");
+        }
+        return child;
+      };
+      cp.spawnSync = function (command, args, options) {
+        if (!args.includes("lstart=")) return spawnSync(command, args, options);
+        const worker = JSON.parse(fs.readFileSync(path.join(process.env.TMPDIR, "ready"), "utf8")).pid;
+        record("lookups", { attempt: ++attempts, shell: shell.pid, worker });
+        if (attempts === 1 || mode === "persistent") {
+          if (mode === "exited") fs.writeFileSync(path.join(process.env.TMPDIR, "release"), "finish");
+          return { status: 17, signal: null, stdout: "", stderr: "lookup-fixture-unavailable" };
+        }
+        return spawnSync(command, ["-p", [process.pid, shell.pid, worker].join(","), ...args.slice(1)], options);
+      };
+      const error = console.error;
+      console.error = (...args) => {
+        record("wrapper-errors", args.join(" "));
+        error(...args);
+      };
+      const pause = timers.setTimeout;
+      timers.setTimeout = async function (ms, ...args) {
+        if (mode === "exited" && ms === 50) await shellClosed;
+        return pause(ms, ...args);
+      };
+      syncBuiltinESMExports();
+    }
+  `,
+  );
+  return preload;
+}
+
+function failingLookupFixture(t, mode) {
+  return cancellationFixture(
+    t,
+    (worker, dir) => [
+      "--shell",
+      `${quote(process.execPath)} ${quote(worker)}; echo later > ${quote(join(dir, "later"))}`,
+    ],
+    (dir, env) => {
+      const preload = lookupFailurePreload(dir, mode);
+      env.NODE_OPTIONS = `${env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`;
+    },
+  );
+}
+
+function fixtureRecords(fixture, name) {
+  if (!existsSync(fixture.file(name))) return [];
+  return readFileSync(fixture.file(name), "utf8").split("\n").slice(0, -1).map(JSON.parse);
+}
+
+async function assertLookupRetry(t, signal) {
+  const fixture = failingLookupFixture(t, "transient");
+  await until(() => existsSync(fixture.file("ready")), "worker readiness");
+  const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+  const assertion = assertionPid(fixture.child.pid);
+  assert.equal(fixture.child.kill(signal), true);
+  await until(() => existsSync(fixture.file("cancelled")), "worker cancellation");
+  assert.equal(readFileSync(fixture.file("cancelled"), "utf8"), signal);
+  assert.equal(fixtureRecords(fixture, "lookups").length >= 2, true);
+  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
+  assert.equal(isRunning(fixture.child.pid), true, "wrapper must wait for cleanup");
+  if (assertion) assert.equal(isRunning(assertion), true, "assertion must survive cleanup");
+  writeFileSync(fixture.file("release"), "finish cleanup");
+  const [code] = await fixture.closed;
+  assert.equal(code, { SIGTERM: 143, SIGINT: 130, SIGHUP: 129 }[signal]);
+  assert.equal(existsSync(fixture.file("finished")), true);
+  assert.equal(existsSync(fixture.file("later")), false);
+  assert.equal(isRunning(pid), false);
+  if (assertion) assert.equal(isRunning(assertion), false);
+  assert.deepEqual(fixtureRecords(fixture, "worker-signals"), [signal]);
+}
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGTERM",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGTERM"),
+);
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGINT",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGINT"),
+);
+
+test(
+  "shell cancellation retries an unavailable first lookup for SIGHUP",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => assertLookupRetry(t, "SIGHUP"),
+);
+
+test(
+  "shell cancellation bounds persistent lookup failure and reports it",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    const fixture = failingLookupFixture(t, "persistent");
+    await until(() => existsSync(fixture.file("ready")), "worker readiness");
+    const { pid } = JSON.parse(readFileSync(fixture.file("ready"), "utf8"));
+    const assertion = assertionPid(fixture.child.pid);
+    assert.equal(fixture.child.kill("SIGHUP"), true);
+    await until(() => fixtureRecords(fixture, "lookups").length === 2, "bounded lookup retry");
+    await delay(150);
+    assert.equal(fixtureRecords(fixture, "lookups").length, 2);
+    const diagnostics = fixtureRecords(fixture, "wrapper-errors").join("\n");
+    assert.match(diagnostics, /lookup-fixture-unavailable/);
+    assert.match(diagnostics, /17/);
+    assert.equal(diagnostics.length < 8192, true);
+    assert.deepEqual(fixtureRecords(fixture, "worker-signals"), []);
+    assert.equal(isRunning(pid), true);
+    assert.equal(isRunning(fixture.child.pid), true);
+    if (assertion) assert.equal(isRunning(assertion), true);
+    writeFileSync(fixture.file("release"), "complete without a forwarded signal");
+    const [code] = await fixture.closed;
+    assert.equal(code, 129);
+    assert.equal(existsSync(fixture.file("finished")), true);
+    assert.equal(existsSync(fixture.file("later")), false);
+    assert.equal(isRunning(pid), false);
+    if (assertion) assert.equal(isRunning(assertion), false);
+
+    const exited = failingLookupFixture(t, "exited");
+    await until(() => existsSync(exited.file("ready")), "exiting worker readiness");
+    const exitingPid = JSON.parse(readFileSync(exited.file("ready"), "utf8")).pid;
+    assert.equal(exited.child.kill("SIGHUP"), true);
+    const [exitCode] = await exited.closed;
+    assert.equal(exitCode, 0, "a completed shell keeps its natural status during retry");
+    assert.equal(fixtureRecords(exited, "lookups").length, 1);
+    assert.deepEqual(fixtureRecords(exited, "worker-signals"), []);
+    assert.equal(existsSync(exited.file("finished")), true);
+    assert.equal(isRunning(exitingPid), false);
+  },
+);
+
+test(
+  "cancellation fixture reports captured wrapper diagnostics on failure",
+  { skip: process.platform === "win32", timeout: 12000 },
+  (t) => {
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-diagnostics-"));
+    t.after(() => rmSync(dir, { recursive: true, force: true }));
+    const preload = lookupFailurePreload(dir, "persistent");
+    const result = spawnSync(
+      process.execPath,
+      [
+        "--test",
+        "--test-name-pattern=^shell cancellation waits for SIGHUP cleanup$",
+        fileURLToPath(import.meta.url),
+      ],
+      {
+        encoding: "utf8",
+        timeout: 8000,
+        maxBuffer: 256 * 1024,
+        env: {
+          ...process.env,
+          NODE_TEST_CONTEXT: undefined,
+          NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require=${JSON.stringify(preload)}`,
+        },
+      },
+    );
+    assert.equal(result.error, undefined);
+    assert.equal(result.status, 1, result.stdout + result.stderr);
+    const output = result.stdout + result.stderr;
+    assert.match(output, /worker cancellation/);
+    assert.match(output, /lookup-fixture-unavailable/);
+    assert.match(output, /wrapper.*(?:pid|exit|signal)/i);
+    assert.equal(output.length < 32 * 1024, true);
+  },
+);
+
 for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) {
   for (const shell of [false, true]) {
     test(

### .bkit/templates/scripts/ci/bkit-test-awake.mjs
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
index 9212fe402..767f46df5 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.mjs
@@ -22,7 +22,7 @@ function psBinary() {
   return "/bin/ps";
 }
 
-function processTable() {
+function processTable(onFailure = () => {}) {
   const result = spawnSync(
     psBinary(),
     ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
@@ -32,7 +32,15 @@ function processTable() {
       env: { ...process.env, LC_ALL: "C" },
     },
   );
-  if (result.error || result.status !== 0) return null;
+  if (result.error || result.status !== 0) {
+    const stderr = String(result.stderr ?? "")
+      .trim()
+      .slice(-1024);
+    onFailure(
+      `status=${result.status} signal=${result.signal ?? "none"} error=${result.error?.code ?? "none"} stderr=${stderr}`,
+    );
+    return null;
+  }
   const processes = new Map();
   for (const row of result.stdout.split("\n")) {
     const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
@@ -90,11 +98,21 @@ function inTerminalForeground() {
 
 /** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
 async function cancelShell(child, signal) {
-  let processes = processTable();
+  const failures = [];
+  const recordFailure = (detail) => failures.push(detail);
+  let processes = processTable(recordFailure);
+  if (!processes) {
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    await delay(50);
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    processes = processTable(recordFailure);
+  }
   const root = processes?.get(child.pid);
   if (!root) {
     if (!processes)
-      console.error("bkit-test-awake: could not inspect shell commands; waiting for completion");
+      console.error(
+        `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
+      );
     if (signal) child.kill(signal);
     return;
   }

### scripts/ci/bkit-test-awake.mjs
diff --git a/scripts/ci/bkit-test-awake.mjs b/scripts/ci/bkit-test-awake.mjs
index 9212fe402..767f46df5 100644
--- a/scripts/ci/bkit-test-awake.mjs
+++ b/scripts/ci/bkit-test-awake.mjs
@@ -22,7 +22,7 @@ function psBinary() {
   return "/bin/ps";
 }
 
-function processTable() {
+function processTable(onFailure = () => {}) {
   const result = spawnSync(
     psBinary(),
     ["-A", "-o", "pid=", "-o", "ppid=", "-o", "stat=", "-o", "lstart="],
@@ -32,7 +32,15 @@ function processTable() {
       env: { ...process.env, LC_ALL: "C" },
     },
   );
-  if (result.error || result.status !== 0) return null;
+  if (result.error || result.status !== 0) {
+    const stderr = String(result.stderr ?? "")
+      .trim()
+      .slice(-1024);
+    onFailure(
+      `status=${result.status} signal=${result.signal ?? "none"} error=${result.error?.code ?? "none"} stderr=${stderr}`,
+    );
+    return null;
+  }
   const processes = new Map();
   for (const row of result.stdout.split("\n")) {
     const match = row.trim().match(/^(\d+)\s+(\d+)\s+(\S+)\s+(.+)$/);
@@ -90,11 +98,21 @@ function inTerminalForeground() {
 
 /** Send `signal` through a shell chain and wait for its descendants; a null signal only waits. */
 async function cancelShell(child, signal) {
-  let processes = processTable();
+  const failures = [];
+  const recordFailure = (detail) => failures.push(detail);
+  let processes = processTable(recordFailure);
+  if (!processes) {
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    await delay(50);
+    if (child.exitCode !== null || child.signalCode !== null) return;
+    processes = processTable(recordFailure);
+  }
   const root = processes?.get(child.pid);
   if (!root) {
     if (!processes)
-      console.error("bkit-test-awake: could not inspect shell commands; waiting for completion");
+      console.error(
+        `bkit-test-awake: could not inspect shell commands; waiting for completion (${failures.join("; ")})`,
+      );
     if (signal) child.kill(signal);
     return;
   }

### .agents/plugins/bkit/skills/bkit-design/SKILL.md
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index f4a4bc8a3..ad01db93a 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -36,10 +36,10 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -72,14 +72,14 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=design --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -103,7 +103,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -112,7 +112,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -127,7 +127,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -307,15 +307,15 @@ description: "Design Feature — Autonomous design phase"
    **If** exit 80 → per hit read the issue via the tracker MCP (**Tracker**) → append `## {ref} — {title} ({state})` plus its description and human comments to `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md`.
 2. Launch these subagents in parallel using `view_file` tool:
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md` using `view_file` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md` using `view_file` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md` using `view_file` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .agents/plugins/bkit/skills/bkit-plan/SKILL.md
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index c75383fa4..f3392158e 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -36,10 +36,10 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -72,14 +72,14 @@ description: "Plan Feature — Autonomous plan generation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=plan --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -103,7 +103,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -112,7 +112,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -127,7 +127,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -309,15 +309,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `view_file` tool:
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-plan-review-1.md` using `view_file` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-plan-review-2.md` using `view_file` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-plan-scope-check.md` using `view_file` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .agents/skills/bkit-design/SKILL.md
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index c0131f29a..b2a75e59e 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -36,10 +36,10 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -72,14 +72,14 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=design --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -103,7 +103,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -112,7 +112,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -127,7 +127,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -307,15 +307,15 @@ description: "Design Feature — Autonomous design phase"
    **If** exit 80 → per hit read the issue via the tracker MCP (**Tracker**) → append `## {ref} — {title} ({state})` plus its description and human comments to `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md`.
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-1` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-2` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-3` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .agents/skills/bkit-plan/SKILL.md
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index a6a051ced..43a1c6b3a 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -36,10 +36,10 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -72,14 +72,14 @@ description: "Plan Feature — Autonomous plan generation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=plan --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -103,7 +103,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -112,7 +112,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -127,7 +127,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -309,15 +309,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-plan-review-1` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `@bkit-plan-review-2` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `@bkit-plan-scope-check` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .bkit/core/workflows/bkit-design.md
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 13e227315..313480d1a 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -34,10 +34,10 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -88,7 +88,7 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
@@ -96,7 +96,7 @@ description: "Design Feature — Autonomous design phase"
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+   **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
@@ -124,7 +124,7 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    <!-- bkit:tracker true end -->
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    <!-- bkit:tracker false start -->
@@ -138,7 +138,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
    <!-- bkit:tracker true end -->
 3. <!-- bkit:tracker true start -->
@@ -161,7 +161,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -359,15 +359,15 @@ description: "Design Feature — Autonomous design phase"
    <!-- bkit:tracker true end -->
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-1` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-2` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-3` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .bkit/core/workflows/bkit-plan.md
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index b3893cab3..c6db710e5 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -34,10 +34,10 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -88,7 +88,7 @@ description: "Plan Feature — Autonomous plan generation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
@@ -96,7 +96,7 @@ description: "Plan Feature — Autonomous plan generation"
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+   **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
@@ -124,7 +124,7 @@ description: "Plan Feature — Autonomous plan generation"
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    <!-- bkit:tracker true end -->
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    <!-- bkit:tracker false start -->
@@ -138,7 +138,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
    <!-- bkit:tracker true end -->
 3. <!-- bkit:tracker true start -->
@@ -161,7 +161,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -365,15 +365,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-plan-review-1` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `@bkit-plan-review-2` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `@bkit-plan-scope-check` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .claude/commands/bkit-design.md
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 56745eed2..96c909019 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -35,10 +35,10 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -71,14 +71,14 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=design --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -102,7 +102,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -111,7 +111,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -126,7 +126,7 @@ description: "Design Feature — Autonomous design phase"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -306,15 +306,15 @@ description: "Design Feature — Autonomous design phase"
    **If** exit 80 → per hit read the issue via the tracker MCP (**Tracker**) → append `## {ref} — {title} ({state})` plus its description and human comments to `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md`.
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-1` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-2` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `@bkit-design-brainstorm-ideate-3` using `Agent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .claude/commands/bkit-plan.md
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 4aa88f6dd..aa06ea913 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -35,10 +35,10 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -71,14 +71,14 @@ description: "Plan Feature — Autonomous plan generation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=plan --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -102,7 +102,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -111,7 +111,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -126,7 +126,7 @@ description: "Plan Feature — Autonomous plan generation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -308,15 +308,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `Agent` tool:
    - **Subagent:** Invoke `@bkit-plan-review-1` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `@bkit-plan-review-2` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `@bkit-plan-scope-check` using `Agent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .cursor/commands/bkit-design.md
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 375356f79..e7f715efc 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -34,10 +34,10 @@ Design Feature — Autonomous design phase
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -70,14 +70,14 @@ Design Feature — Autonomous design phase
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=design --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -101,7 +101,7 @@ Design Feature — Autonomous design phase
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -110,7 +110,7 @@ Design Feature — Autonomous design phase
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -125,7 +125,7 @@ Design Feature — Autonomous design phase
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -305,15 +305,15 @@ Design Feature — Autonomous design phase
    **If** exit 80 → per hit read the issue via the tracker MCP (**Tracker**) → append `## {ref} — {title} ({state})` plus its description and human comments to `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md`.
 2. Launch these subagents in parallel using `Task` tool:
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-1` using `Task` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-2` using `Task` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-3` using `Task` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .cursor/commands/bkit-plan.md
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 6cb88f922..86de15ce9 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -34,10 +34,10 @@ Plan Feature — Autonomous plan generation
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -70,14 +70,14 @@ Plan Feature — Autonomous plan generation
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=plan --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -101,7 +101,7 @@ Plan Feature — Autonomous plan generation
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -110,7 +110,7 @@ Plan Feature — Autonomous plan generation
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -125,7 +125,7 @@ Plan Feature — Autonomous plan generation
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -307,15 +307,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `Task` tool:
    - **Subagent:** Invoke `/bkit-plan-review-1` using `Task` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `/bkit-plan-review-2` using `Task` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `/bkit-plan-scope-check` using `Task` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .opencode/commands/bkit-design.md
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 69cd81ad6..d1b9703d2 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -38,10 +38,10 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -74,14 +74,14 @@ $ARGUMENTS
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=design --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -105,7 +105,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -114,7 +114,7 @@ $ARGUMENTS
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -129,7 +129,7 @@ $ARGUMENTS
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -309,15 +309,15 @@ $ARGUMENTS
    **If** exit 80 → per hit read the issue via the tracker MCP (**Tracker**) → append `## {ref} — {title} ({state})` plus its description and human comments to `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md`.
 2. Launch these subagents in parallel using `subagent` tool:
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-1` using `subagent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-1.md`.
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-2` using `subagent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-2.md`.
    - **Subagent:** Invoke `/bkit-design-brainstorm-ideate-3` using `subagent` tool:
-     Context: You are a subagent in the Design phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+     Context: You are a subagent in the Design phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-brainstorm-ideate-3.md`.
 3. Wait for all subagents to complete, then finish:

### .opencode/commands/bkit-plan.md
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 0b6b33544..71b53537b 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -38,10 +38,10 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -74,14 +74,14 @@ $ARGUMENTS
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout). Then commit and push the run's record — NEVER onto a branch with an open PR; **Skip if** `{WORKTREE_PATH}` is not set:
    ```bash
    "{BKIT}" workflows handover --post --workflow=plan --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -105,7 +105,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
    ```bash
@@ -114,7 +114,7 @@ $ARGUMENTS
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -129,7 +129,7 @@ $ARGUMENTS
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -311,15 +311,15 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** the saved output's `nextCursor` is not null → run the same command again with `--limit` set to the saved output's `total`, so `related-knowledge.md` holds every row and never a truncated page.
 2. Launch these subagents in parallel using `subagent` tool:
    - **Subagent:** Invoke `/bkit-plan-review-1` using `subagent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md`.
    - **Subagent:** Invoke `/bkit-plan-review-2` using `subagent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-knowledge.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md`.
    - **Subagent:** Invoke `/bkit-plan-scope-check` using `subagent` tool:
-     Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+     Context: You are a subagent in the Plan phase running in parallel with two other agents. Your working directory is `{WORKTREE_PATH}`: resolve every path against it, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
 3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:

### .agents/plugins/bkit/skills/bkit-debug/SKILL.md
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index ff43e5a26..f10830893 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -37,10 +37,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -89,14 +89,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry (prior phase label persists). Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held) — a `SOAK` run always hands over:
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry (prior phase label persists). Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held) — a `SOAK` run always hands over:
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5. Gate on failure shape only; never on worktree presence.
 4. **Skip if** `{WORKTREE_PATH}` is not set. Write the run's diff to the file the agent reads (a failure leaves it out):
    ```bash
@@ -196,7 +196,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    Parse an explicitly named existing branch before adoption:
    ```bash
@@ -208,7 +208,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - `Recommended: none — only you know which branch you meant`.
    - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
    - The line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row (none exists yet); end turn → wait for the answer; no status file yet.
+   - Write no status row; end turn → wait for the answer; no status file yet.
    - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
@@ -219,7 +219,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -234,7 +234,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -767,7 +767,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `number` as `PR_NUMBER` and `url` as `PR_URL` (the created or the adopted PR).
    - **If** exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → hold its number as `PR_NUMBER` and its URL as `PR_URL`.
    - **Else** → **Failure Path**.
-6. **If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head. `{LABEL_FLAGS}` = one `--label=<name>` per re-read `LABELS` entry, empty when `ISSUE_ID` is empty:
+6. **If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head. `{LABEL_FLAGS}` = one `--label=<name>` per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
 
    ```bash
    BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=feature --require-ci --commit="chore({FID}): create-pr bkit [verbose ci]" {LABEL_FLAGS} --file="{STATUS}" --workflow=debug

### .agents/skills/bkit-debug/SKILL.md
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 0b1fe46e1..58f94b903 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -37,10 +37,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance. Authorization failures, gate and check failures, exhausted budgets and unverified retries keep **Failure Path**.
+- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
-- **Recoverable execution errors:** Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success.
-- **Uncertain effects:** Inspect and reconcile the operation's durable state before retrying a write. Retry only when the engine can establish that it will not duplicate or corrupt an effect. Preserve work and report a blocker when the outcome cannot be established.
+- **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+- **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
 - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery does not permit weakening tests, bypassing gates or granting approval. A recovered command error alone does not fail the workflow.
 - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
 
@@ -89,14 +89,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Failure Path
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry (prior phase label persists). Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held) — a `SOAK` run always hands over:
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry (prior phase label persists). Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held) — a `SOAK` run always hands over:
    ```bash
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
-2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5. Gate on failure shape only; never on worktree presence.
 4. **Skip if** `{WORKTREE_PATH}` is not set. Write the run's diff to the file the agent reads (a failure leaves it out):
    ```bash
@@ -196,7 +196,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```bash
    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
    Parse an explicitly named existing branch before adoption:
    ```bash
@@ -208,7 +208,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - `Recommended: none — only you know which branch you meant`.
    - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
    - The line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row (none exists yet); end turn → wait for the answer; no status file yet.
+   - Write no status row; end turn → wait for the answer; no status file yet.
    - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
    - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
@@ -219,7 +219,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Route:
    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
    - **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
    ```bash
@@ -234,7 +234,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Route:
    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
    - **Else** → **Failure Path**.
 5. Acquire concurrency lock:
    ```bash
@@ -767,7 +767,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `number` as `PR_NUMBER` and `url` as `PR_URL` (the created or the adopted PR).
    - **If** exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → hold its number as `PR_NUMBER` and its URL as `PR_URL`.
    - **Else** → **Failure Path**.
-6. **If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head. `{LABEL_FLAGS}` = one `--label=<name>` per re-read `LABELS` entry, empty when `ISSUE_ID` is empty:
+6. **If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head. `{LABEL_FLAGS}` = one `--label=<name>` per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
 
    ```bash
    BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=feature --require-ci --commit="chore({FID}): create-pr bkit [verbose ci]" {LABEL_FLAGS} --file="{STATUS}" --workflow=debug

