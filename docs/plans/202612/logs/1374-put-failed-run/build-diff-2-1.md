# partial diff coverage: 3cf45efa15be06296db23657735844259c799e8b...HEAD has 10013 diff lines across 194 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md, .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md, .agents/plugins/bkit/skills/bkit-auto/SKILL.md, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-debug/SKILL.md, .agents/plugins/bkit/skills/bkit-design/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/rules.md, .agents/skills/bkit-auto/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-debug/SKILL.md, .agents/skills/bkit-design/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .bkit/.env.example, .bkit/allowlist.json, .bkit/cli.md, .bkit/cloud.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/cloud.md, .bkit/core/.bkit/install.md, .bkit/core/.bkit/jsonl.md, .bkit/core/.bkit/prompts.md, .bkit/core/.bkit/providers.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts, .bkit/core/engine/audits/templates/templates-content.test.ts, .bkit/core/engine/audits/templates/workflow-templates.integration.test.ts, .bkit/core/engine/audits/workflows/catalog-parity.test.ts, .bkit/core/engine/audits/workflows/workflow-shape.test.ts, .bkit/core/engine/cli.ts, .bkit/core/engine/commands/comply.integration.test.ts, .bkit/core/engine/commands/comply.ts, .bkit/core/engine/commands/install/doctor.ts, .bkit/core/engine/commands/install/upgrade.integration.test.ts, .bkit/core/engine/commands/launch.ts, .bkit/core/engine/commands/workflow/test-identity.test.ts, .bkit/core/engine/commands/workflow/test-identity.ts, .bkit/core/engine/install/cloud-env.test.ts, .bkit/core/engine/install/modules/cloud.integration.test.ts, .bkit/core/engine/install/modules/opencode.integration.test.ts, .bkit/core/engine/install/modules/opencode.ts, .bkit/core/engine/ledgers/journal.integration.test.ts, .bkit/core/engine/ledgers/journal.test.ts, .bkit/core/engine/ledgers/journal.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/engine/render/hosts.test.ts, .bkit/core/engine/render/hosts.ts, .bkit/core/engine/render/models.test.ts, .bkit/core/engine/render/models.ts, .bkit/core/prompts/bkit-debug-failure-diagnose.md, .bkit/core/workflows/bkit-auto.md, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-design.md, .bkit/core/workflows/bkit-plan.md, .bkit/core/workflows/bkit-ship.md, .bkit/friction.jsonl, .bkit/install.md, .bkit/instructions.md, .bkit/issues.jsonl, .bkit/jsonl.md, .bkit/providers.md, .bkit/README.md, .bkit/shared/.bkit/.env.example, .bkit/stats.jsonl, .bkit/templates.md, .bkit/templates/.github/workflows/bkit-cloud.yml, .bkit/templates/.husky/pre-push, .bkit/templates/scripts/ci/bkit-gate-changed.mjs, .claude/agents/bkit-debug-failure-diagnose-raised.md, .claude/agents/bkit-debug-failure-diagnose.md, .claude/commands/bkit-auto.md, .claude/commands/bkit-build.md, .claude/commands/bkit-debug.md, .claude/commands/bkit-design.md, .claude/commands/bkit-plan.md, .claude/commands/bkit-ship.md, .claude/settings.json, .codex/agents/bkit-debug-failure-diagnose-raised.toml, .codex/agents/bkit-debug-failure-diagnose.toml, .cursor/agents/bkit-debug-failure-diagnose-raised.md, .cursor/agents/bkit-debug-failure-diagnose.md, .cursor/commands/bkit-auto.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-debug.md, .cursor/commands/bkit-design.md, .cursor/commands/bkit-plan.md, .cursor/commands/bkit-ship.md, .github/assets/bkit-how-ai-llms-produce-answers.pdf, .github/assets/bkit-how-ai-llms-produce-answers.pptx, .github/workflows/bkit-cloud.yml, .husky/pre-push, .opencode/agents/bkit-audit-generate.md, .opencode/agents/bkit-build-challenge-1.md, .opencode/agents/bkit-build-challenge-2.md, .opencode/agents/bkit-build-install-skills.md, .opencode/agents/bkit-build-plan-convert.md, .opencode/agents/bkit-build-plan-current.md, .opencode/agents/bkit-build-plan-gaps-remediate-raised.md, .opencode/agents/bkit-build-plan-gaps-remediate.md, .opencode/agents/bkit-build-plan-tasks.md, .opencode/agents/bkit-build-plan-tests.md, .opencode/agents/bkit-build-plan-verify.md, .opencode/agents/bkit-build-test-proof.md, .opencode/agents/bkit-debug-abort-handover.md, .opencode/agents/bkit-debug-failure-diagnose-raised.md, .opencode/agents/bkit-debug-failure-diagnose.md, .opencode/agents/bkit-debug-failure-remediate.md, .opencode/agents/bkit-debug-failure-reproduce.md, .opencode/agents/bkit-debug-failure-soak.md, .opencode/agents/bkit-design-brainstorm-ideate-1.md, .opencode/agents/bkit-design-brainstorm-ideate-2.md, .opencode/agents/bkit-design-brainstorm-ideate-3.md, .opencode/agents/bkit-design-generate.md, .opencode/agents/bkit-design-organise.md, .opencode/agents/bkit-design-review-1.md, .opencode/agents/bkit-design-review-2.md, .opencode/agents/bkit-design-spike.md, .opencode/agents/bkit-design-update.md, .opencode/agents/bkit-plan-generate.md, .opencode/agents/bkit-plan-review-1.md, .opencode/agents/bkit-plan-review-2.md, .opencode/agents/bkit-plan-scope-check.md, .opencode/agents/bkit-plan-update.md, .opencode/agents/bkit-ship-conflict-resolve.md, .opencode/agents/bkit-ship-deferred-sweep.md, .opencode/agents/bkit-ship-update-docs.md, .opencode/agents/bkit-utility-compress-markdown.md, .opencode/agents/bkit-utility-update-decisions.md, .opencode/agents/bkit-utility-update-deferrals.md, .opencode/agents/bkit-utility-update-documentation.md, .opencode/agents/bkit-utility-update-failures.md, .opencode/agents/bkit-utility-update-knowledge.md, .opencode/agents/bkit-utility-update-roadmap.md, .opencode/agents/bkit-utility-update-tracker.md, .opencode/commands/bkit-auto.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-debug.md, .opencode/commands/bkit-design.md, .opencode/commands/bkit-plan.md, .opencode/commands/bkit-ship.md, .opencode/opencode.json, DETAILS.md, dist/cli.js, dist/commands/comply.js, dist/commands/install/doctor.js, dist/commands/launch.js, dist/commands/workflow/status.js, dist/commands/workflow/test-identity.js, dist/install/modules/opencode.js, dist/ledgers/journal.js, dist/render/hosts.js, dist/render/models.js, docs/capabilities.md, docs/decisions.jsonl, docs/deferrals.jsonl, docs/deployments.md, docs/failures.jsonl, docs/knowledge.jsonl, docs/roadmap.md, docs/security.md, docs/setup.md, docs/testing.md, package.json, README.md, scripts/gate/bkit-gate-changed.mjs, scripts/gate/bkit-text-ceiling.json

 .../agents/bkit-debug-failure-diagnose-raised.md   |  33 +--
 .../bkit/agents/bkit-debug-failure-diagnose.md     |  33 +--
 .agents/plugins/bkit/skills/bkit-auto/SKILL.md     |   2 +-
 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |   2 +-
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |   2 +-
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |   2 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |   2 +-
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |   2 +-
 .agents/plugins/bkit/skills/manage/SKILL.md        | 215 +++++++++-----
 .agents/rules.md                                   |   4 +-
 .agents/skills/bkit-auto/SKILL.md                  |   2 +-
 .agents/skills/bkit-build/SKILL.md                 |   2 +-
 .agents/skills/bkit-debug/SKILL.md                 |   2 +-
 .agents/skills/bkit-design/SKILL.md                |   2 +-
 .agents/skills/bkit-plan/SKILL.md                  |   2 +-
 .agents/skills/bkit-ship/SKILL.md                  |   2 +-
 .agents/skills/manage/SKILL.md                     | 221 +++++++++-----
 .bkit/.env.example                                 |  11 +-
 .bkit/README.md                                    |   2 +-
 .bkit/allowlist.json                               |   2 +
 .bkit/cli.md                                       |   2 +-
 .bkit/cloud.md                                     |   6 +-
 .bkit/core/.bkit/README.md                         |   2 +-
 .bkit/core/.bkit/cli.md                            |   2 +-
 .bkit/core/.bkit/cloud.md                          |   6 +-
 .bkit/core/.bkit/install.md                        |   8 +-
 .bkit/core/.bkit/jsonl.md                          |   4 +-
 .bkit/core/.bkit/prompts.md                        |  18 +-
 .bkit/core/.bkit/providers.md                      |  18 +-
 .bkit/core/.bkit/templates.md                      |   4 +-
 .bkit/core/.bkit/workflows.md                      | 317 ++++++++-------------
 .../core/engine/audits/repo/agent-wording.test.ts  |  62 +++-
 .../templates/cloud-ctx-step.integration.test.ts   |  33 ++-
 .../audits/templates/templates-content.test.ts     |   1 +
 .../workflow-templates.integration.test.ts         |  11 +-
 .../engine/audits/workflows/catalog-parity.test.ts |  21 ++
 .../engine/audits/workflows/workflow-shape.test.ts |  14 +
 .bkit/core/engine/cli.ts                           |  10 +-
 .../engine/commands/comply.integration.test.ts     |  24 ++
 .bkit/core/engine/commands/comply.ts               |   2 +
 .bkit/core/engine/commands/install/doctor.ts       |  29 +-
 .../commands/install/upgrade.integration.test.ts   |   6 +-
 .../engine/commands/launch.integration.test.ts     |  72 +++++
 .bkit/core/engine/commands/launch.ts               |  33 ++-
 .bkit/core/engine/commands/workflow/status.test.ts |  87 +-----
 .bkit/core/engine/commands/workflow/status.ts      |  58 +---
 .../engine/commands/workflow/test-identity.test.ts |  56 +++-
 .../core/engine/commands/workflow/test-identity.ts |  10 +-
 .../engine/commands/workflow/workflows.test.ts     |  84 ++++++
 .bkit/core/engine/commands/workflow/workflows.ts   |  65 ++++-
 .bkit/core/engine/install/cloud-env.test.ts        |   2 +
 .../install/modules/cloud.integration.test.ts      |   4 +-
 .../install/modules/opencode.integration.test.ts   |  31 +-
 .bkit/core/engine/install/modules/opencode.ts      |  17 +-
 .../engine/ledgers/journal.integration.test.ts     |   4 +-
 .bkit/core/engine/ledgers/journal.test.ts          |  45 ---
 .bkit/core/engine/ledgers/journal.ts               |  41 +--
 .../render/__snapshots__/bkit-build.none.txt       |   2 +-
 .../render/__snapshots__/bkit-debug.none.txt       |   2 +-
 .../render/__snapshots__/bkit-design.none.txt      |   2 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |   2 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |   2 +-
 .bkit/core/engine/render/hosts.test.ts             |   8 +
 .bkit/core/engine/render/hosts.ts                  |  20 +-
 .bkit/core/engine/render/models.test.ts            |  53 +++-
 .bkit/core/engine/render/models.ts                 |  10 +-
 .bkit/core/engine/shared/egress.ts                 |  65 ++++-
 .bkit/core/prompts/bkit-debug-failure-diagnose.md  |  33 +--
 .bkit/core/workflows/bkit-auto.md                  |   2 +-
 .bkit/core/workflows/bkit-build.md                 |   2 +-
 .bkit/core/workflows/bkit-debug.md                 |   2 +-
 .bkit/core/workflows/bkit-design.md                |   2 +-
 .bkit/core/workflows/bkit-plan.md                  |   2 +-
 .bkit/core/workflows/bkit-ship.md                  |   2 +-
 .bkit/friction.jsonl                               |  12 +-
 .bkit/install.md                                   |   8 +-
 .bkit/instructions.md                              |  14 +-
 .bkit/issues.jsonl                                 |   2 +
 .bkit/jsonl.md                                     |   4 +-
 .bkit/prompts.md                                   | 100 +++----
 .bkit/providers.md                                 |  18 +-
 .bkit/shared/.bkit/.env.example                    |  11 +-
 .bkit/stats.jsonl                                  |  16 ++
 .bkit/stats.md                                     | 238 ++++++++++------
 .bkit/templates.md                                 |   4 +-
 .bkit/templates/.github/workflows/bkit-cloud.yml   |  36 ++-
 .bkit/templates/.husky/pre-push                    |   2 +-
 .bkit/templates/scripts/ci/bkit-gate-changed.mjs   |   7 +-
 .bkit/version                                      | 164 +++++------
 .bkit/workflows.md                                 | 317 ++++++++-------------
 .../agents/bkit-debug-failure-diagnose-raised.md   |  33 +--
 .claude/agents/bkit-debug-failure-diagnose.md      |  33 +--
 .claude/commands/bkit-auto.md                      |   2 +-
 .claude/commands/bkit-build.md                     |   2 +-
 .claude/commands/bkit-debug.md                     |   2 +-
 .claude/commands/bkit-design.md                    |   2 +-
 .claude/commands/bkit-plan.md                      |   2 +-
 .claude/commands/bkit-ship.md                      |   2 +-
 .claude/commands/manage.md                         | 225 +++++++++------
 .claude/settings.json                              |   4 +-
 .../agents/bkit-debug-failure-diagnose-raised.toml |  33 +--
 .codex/agents/bkit-debug-failure-diagnose.toml     |  33 +--
 .../agents/bkit-debug-failure-diagnose-raised.md   |  33 +--
 .cursor/agents/bkit-debug-failure-diagnose.md      |  33 +--
 .cursor/commands/bkit-auto.md                      |   2 +-
 .cursor/commands/bkit-build.md                     |   2 +-
 .cursor/commands/bkit-debug.md                     |   2 +-
 .cursor/commands/bkit-design.md                    |   2 +-
 .cursor/commands/bkit-plan.md                      |   2 +-
 .cursor/commands/bkit-ship.md                      |   2 +-
 .cursor/commands/manage.md                         | 228 +++++++++------
 .../assets/bkit-how-ai-llms-produce-answers.pdf    | Bin 4549500 -> 7210917 bytes
 .../assets/bkit-how-ai-llms-produce-answers.pptx   | Bin 499337 -> 506600 bytes
 .github/workflows/bkit-cloud.yml                   |  36 ++-
 .husky/pre-push                                    |   2 +-
 .opencode/agents/bkit-audit-generate.md            |   2 +-
 .opencode/agents/bkit-build-challenge-1.md         |   2 +-
 .opencode/agents/bkit-build-challenge-2.md         |   2 +-
 .opencode/agents/bkit-build-install-skills.md      |   2 +-
 .opencode/agents/bkit-build-plan-convert.md        |   2 +-
 .opencode/agents/bkit-build-plan-current.md        |   2 +-
 .../bkit-build-plan-gaps-remediate-raised.md       |   2 +-
 .opencode/agents/bkit-build-plan-gaps-remediate.md |   2 +-
 .opencode/agents/bkit-build-plan-tasks.md          |   2 +-
 .opencode/agents/bkit-build-plan-tests.md          |   2 +-
 .opencode/agents/bkit-build-plan-verify.md         |   2 +-
 .opencode/agents/bkit-build-test-proof.md          |   2 +-
 .opencode/agents/bkit-debug-abort-handover.md      |   2 +-
 .../agents/bkit-debug-failure-diagnose-raised.md   |  35 ++-
 .opencode/agents/bkit-debug-failure-diagnose.md    |  35 ++-
 .opencode/agents/bkit-debug-failure-remediate.md   |   2 +-
 .opencode/agents/bkit-debug-failure-reproduce.md   |   2 +-
 .opencode/agents/bkit-debug-failure-soak.md        |   2 +-
 .../agents/bkit-design-brainstorm-ideate-1.md      |   2 +-
 .../agents/bkit-design-brainstorm-ideate-2.md      |   2 +-
 .../agents/bkit-design-brainstorm-ideate-3.md      |   2 +-
 .opencode/agents/bkit-design-generate.md           |   2 +-
 .opencode/agents/bkit-design-organise.md           |   2 +-
 .opencode/agents/bkit-design-review-1.md           |   2 +-
 .opencode/agents/bkit-design-review-2.md           |   2 +-
 .opencode/agents/bkit-design-spike.md              |   2 +-
 .opencode/agents/bkit-design-update.md             |   2 +-
 .opencode/agents/bkit-plan-generate.md             |   2 +-
 .opencode/agents/bkit-plan-review-1.md             |   2 +-
 .opencode/agents/bkit-plan-review-2.md             |   2 +-
 .opencode/agents/bkit-plan-scope-check.md          |   2 +-
 .opencode/agents/bkit-plan-update.md               |   2 +-
 .opencode/agents/bkit-ship-conflict-resolve.md     |   2 +-
 .opencode/agents/bkit-ship-deferred-sweep.md       |   2 +-
 .opencode/agents/bkit-ship-update-docs.md          |   2 +-
 .opencode/agents/bkit-utility-compress-markdown.md |   2 +-
 .opencode/agents/bkit-utility-update-decisions.md  |   2 +-
 .opencode/agents/bkit-utility-update-deferrals.md  |   2 +-
 .../agents/bkit-utility-update-documentation.md    |   2 +-
 .opencode/agents/bkit-utility-update-failures.md   |   2 +-
 .opencode/agents/bkit-utility-update-knowledge.md  |   2 +-
 .opencode/agents/bkit-utility-update-roadmap.md    |   2 +-
 .opencode/agents/bkit-utility-update-tracker.md    |   2 +-
 .opencode/commands/bkit-auto.md                    |   2 +-
 .opencode/commands/bkit-build.md                   |   2 +-
 .opencode/commands/bkit-debug.md                   |   2 +-
 .opencode/commands/bkit-design.md                  |   2 +-
 .opencode/commands/bkit-plan.md                    |   2 +-
 .opencode/commands/bkit-ship.md                    |   2 +-
 .opencode/commands/manage.md                       | 215 +++++++++-----
 .opencode/opencode.json                            |   7 +-
 DETAILS.md                                         |  16 +-
 README.md                                          |   2 +-
 dist/cli.js                                        |   7 +-
 dist/commands/comply.js                            |   2 +
 dist/commands/install/doctor.js                    |  24 +-
 dist/commands/launch.js                            |  32 ++-
 dist/commands/workflow/status.js                   |  50 +---
 dist/commands/workflow/test-identity.js            |  10 +-
 dist/commands/workflow/workflows.js                |  57 +++-
 dist/install/modules/opencode.js                   |  17 +-
 dist/ledgers/journal.js                            |  34 +--
 dist/render/hosts.js                               |  20 +-
 dist/render/models.js                              |   8 +-
 dist/shared/egress.js                              |  62 +++-
 docs/capabilities.md                               |  22 +-
 docs/decisions.jsonl                               |  46 +++
 docs/deferrals.jsonl                               |  23 ++
 docs/deployments.md                                |   2 +-
 docs/failures.jsonl                                |  10 +
 docs/knowledge.jsonl                               |   2 +
 docs/roadmap.md                                    |   4 +
 docs/security.md                                   |   9 +-
 docs/setup.md                                      |   5 +-
 docs/testing.md                                    |   4 +-
 package.json                                       |   5 +-
 scripts/gate/bkit-gate-changed.mjs                 |  24 +-
 scripts/gate/bkit-gate-changed.test.mjs            |  66 +++++
 scripts/gate/bkit-text-ceiling.json                |   4 +-
 194 files changed, 2729 insertions(+), 1859 deletions(-)

### .bkit/core/.bkit/workflows.md
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index f689c38a1..31788df5f 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -11,7 +11,7 @@
 > - This file ships to every project that installs bkit. Describe the current setup and the trade-offs behind it.
 > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
 > - Subagents are leaves. A subagent never invokes another subagent.
-> - When you change a workflow file (`.bkit/core/workflows/bkit-*.md`), make the matching change here.
+> - A workflow's steps, routes and exit codes live in its workflow file (`.bkit/core/workflows/bkit-*.md`). Change this file with it only when the edit changes something this file states.
 > - The authoring rules for `.bkit/core/workflows/*.md` are in `.bkit/authoring.md`. The explanations behind them stay here.
 
 ## File Layout
@@ -56,7 +56,7 @@ A published build prepares its close report before the push and includes that re
 
 ## When to Run
 
-Choose by the state of the work, never by whether the owner is live (attended or unattended mode). Procedure stays in the command file and in § Per-Phase Workflows.
+Choose by the state of the work, never by whether the owner is live (attended or unattended mode). The procedure is in the workflow file.
 
 - Settled single-PR work defaults to a `change`-shape issue (`.bkit/trackers.md` § Issue shapes) with `### Tasks` blocks and `next:build`, going straight to `/bkit-build`.
 - When 1-3 bounded questions remain before a workflow starts, propose any obvious default (for example, matching an existing sibling setting), ask the owner upfront, wait for the answers if needed, record the decisions in the issue, and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger below applies) instead of `/bkit-design`. Never defer 1-3 minor or obvious defaults to `/bkit-plan`, and do not omit `### Tasks` blocks as a reason to tag `next:plan`.
@@ -246,7 +246,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
-| **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
+| **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. An owner pause is not friction: only its `owner-pause` status row records it. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
 | **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
@@ -660,7 +660,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
-- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose date was cut off is also left out, and one log line names the file and `git fetch --unshallow`. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
@@ -944,111 +944,78 @@ Both paths are idempotent: a re-run skips when the marker is present. The next d
 
 ## Per-Phase Workflows
 
-Each subsection documents a command's behaviour: steps, subagents, artifacts, verdict routing and close. Agent capability and effort are in `.bkit/prompts.md`.
+Each subsection gives a command's goal, its modes and the reasons behind its design, and names the workflow file that holds its steps. Agent capability and effort are in `.bkit/prompts.md`.
 
 ### `/bkit-design` — 12 steps
 
-**Goal:** the design doc only. No plan, no code. It always hard-stops after the summary for human review (do not invoke `/bkit-plan`).
+**Goal:** the design doc only, with no plan and no code. The run always hard-stops after the summary for human review, and never invokes `/bkit-plan`.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Read | Write | Notes |
-| --- | --- | --- | --- | --- |
-| 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktrees.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). Holds `runtimeHeadless` from `runtime assert` as `RUNTIME_HEADLESS` on fresh starts and resumes. `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; uses the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, never offering or recommending a cut of a safeguard, test or observability part, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` as the option text its `Default if unanswered` names; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
-| 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md`, `related-decisions.md` (active `docs/decisions.jsonl` rows) | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
-| 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, `related-decisions.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
-| 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium), sibling-blind. Reviewers write `CRITICAL` and `OPTIONAL` items with `Confidence`, `Evidence` and optional `Location`. `steps finish --step=design-review` validates item shape, writes `reviewFindings` and `round` snapshots, and applies the `reviewVerdict` floor. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
-| 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code before the design locks, and `steps finish --step=design-spike` commits `design-spike.md` at `HEAD` before Step 8 records spike checks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8, because the step informs and never gates. Probe files stay confined to `docs/plans/`. |
-| 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present), `design-review-open.md` | `design-v2-reviewed.md` (versioned draft), `design-review-open.md` | Runs `bkit review open --step=design-review --round=1` to write `design-review-open.md`, records spike-settled `needsValidation` items via `bkit review check --evidence-file=.../design-spike.md` first when `design-spike.md` exists, checks remaining `possible` `CRITICAL` items up to budget (read-only or `bkit:test:file`, harmful-check `owner-pause` when `RUNTIME_HEADLESS` is false, `unsettled` on lock exit 81, timeout, refusal or headless harmful check), refreshes `design-review-open.md` when any check ran, and passes it to `@bkit-design-update`. `@bkit-design-update` skips `rejected` findings while recording their reasons, applies remaining `CRITICAL` items and `OPTIONAL` items by `Decision order`, surfaces unsettled `CRITICAL` items in `Risks & Open Questions`, and sends `OUT OF SCOPE` items to `docs/deferrals.jsonl`. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion. |
-| 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles without the human, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records settled rows via `decisions record --point=design.questions --from-settled`. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A design update that scored PASS or CONCERNS in Step 8 answers a spike FAIL, and claims the spike left unsettled stay concerns; an update that scored FAIL leaves the failure. |
-| 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
-| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
-
-**Hard stop in Step 12 caution block:** "Design requires human review. Do not invoke `/bkit-plan`."
-
-**Step 11 contract:** the organised design's `Suggested Plans` is the suggestion; a workstream is never a filed unit. Step 11 copies the plan list onto the parent issue as an advisory comment (`NEVER auto-trigger`). It does not file issues. `/bkit-plan` Step 1 parses `**Parent design:**` and `**Workstreams:**` when a human has put those markers on an issue body (a plan issue); absent → the design made on the same issue, which plan shares the FID with (`bkit fids find` resolves it); neither → standalone plan. `/bkit-build` Step 1 honours blocker edges a human has set.
+**Steps:** `.bkit/core/workflows/bkit-design.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-### `/bkit-plan` — 8 steps
+**Modes:** The Step 3 interview runs by default. `grill=false` in the session prompt skips it, and `grill=true` runs it even when `bkit.workflows.design.grill.ask` is false. A headless run asks nothing and records its answers as assumptions.
 
-**Goal:** a plan at `docs/plans/{YYYYMM}/{FID}-plan.md` (canonical bucket; `{YYYYMM}` = creation month). No code, no execution. It always hard-stops after the summary for human review.
+**Grill:**
 
-**Draft formatting in review:** Complete draft `tests plan-check` output containing only `format` / `stray` problems and no existence findings goes to the existing scope review as CRITICAL plan-edit findings. The existing plan-update pass reads the check log with the review critiques and corrects formatting while preserving the intended tasks and tests. Other draft findings retain the single generator correction and failure route. The reviewed plan and owner-answer updates must pass the full check with `--existence=refuse`; their existing single corrective update and failure routes still apply. Review round limits, test execution and other gates are unchanged.
+- The orchestrator interviews the human about the open decisions before any design work starts, and looks up facts itself.
+- The method is adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling).
+- The design starts from the draft acceptance scenario that ends the interview. The plan reads the design, never the draft.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). Set label `bkit:plan`, `In Progress`. `bkit fids design --description-file --prompt-file` → `PARENT_FID`, `PARENT_YYYYMM`, `PARENT_PATH` and `PARENT_PROMOTED` from a `**Parent design:**` link, **else** the feature's own `{FID}-design.md` or highest unpromoted `logs/{FID}/design-v{N}-*.md` draft (a failed design run on the same issue, labelled `(unpromoted draft)` in the Step 1 comment); **else** empty (standalone plan run on issue input alone; a change-shape issue, `.bkit/trackers.md` § Issue shapes, then supplies the Acceptance Scenario). Its `auditPaths` = every `docs/audits/{YYYYMM}/*.md` path the description and prompt name → `AUDIT_PATHS` (a named path that is not a file → exit 7 → Failure Path). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` on `feat/{FID}` (dependencies installed, install failure → **Failure Path**). Holds `runtimeHeadless` from `runtime assert` as `RUNTIME_HEADLESS` on fresh starts and resumes. `bkit workflows input` writes `plan-input-{RUN}.md` = session prompt + issue text. **If** `PARENT_FID` set → also the parent design (`--design="{PARENT_PATH}"`, missing file → Failure Path). **If** `AUDIT_PATHS` set → each report in order (`--audit`, missing file → Failure Path). Standalone plans with neither skip both appends. Superseded plan goes to Step 3 only. |
-| 3 — Generate Plan | `@bkit-plan-generate` | Reads `docs/templates/bkit-plan.md` (canonical plan template), `plan-input-{RUN}.md`, superseded `{YYYYMM}/{FID}-plan.md` (if any). Superseded plan = context only, never a constraint; supplied here only — not via `plan-input-{RUN}.md`, which the Step 5 reviewers + summary also read. Audit reports in `plan-input-{RUN}.md`: **If** the input names which findings → the plan covers only those; the rest of each report is context only, not backlog. Writes `plan-v1-draft.md`: tasks in groups of task blocks (within the `bkit.workflows.plan.tasks` caps Step 1 holds from `repo info` and passes in Context, build order). Draft still holding `PENDING` (turn cap) → a fresh `@bkit-plan-generate` fills only the `PENDING` sections and empty groups. Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-generate-check.md`: formatting-only findings go through review and plan-update as described above; other exit 1 findings (a `ledger` finding is a `**Ledger rows:**` key with no row, or no filled line) get one targeted generator correction with the same invocation id, then the check repeats; a second exit 1 → Failure Path. The invocation id is issued with `--agent=bkit-plan-generate`, so the generator's decision and deferral rows carry it as their writer. |
-| 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
-| 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | Review round on `plan-v1-draft.md` (round 1) or `plan-v2-reviewed.md` (round 2). On round 2, `bkit review open --step=plan-review --round=1` writes `plan-review-open.md` and adds it to all three reviewers' `Read:` lists so they re-read the whole updated plan with open findings carried over. Reviewers write `CRITICAL` and `OPTIONAL` items with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior`. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL); the scope check owns template checks. `steps finish --step=plan-review` validates item shape, writes `reviewFindings` and `round` snapshots, and applies the `reviewVerdict` floor. Worst verdict FAIL with `Redesign: true` or `REVIEW_ROUND = 2` → **Failure Path** directly without checks. Any other FAIL → Step 6, then one bounded re-review (`counters route --max=2`). |
-| 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. Runs `bkit review open --step=plan-review --round={APPLY_ROUND}` to write `plan-review-open.md`, checks each `possible` `CRITICAL` item in `needsValidation` up to budget via `bkit review check` (read-only or `bkit:test:file`, harmful-check `owner-pause` when `RUNTIME_HEADLESS` is false, `unsettled` on lock exit 81, timeout, refusal or headless harmful check), refreshes `plan-review-open.md` when any check ran, and passes it to `@bkit-plan-update` for both apply rounds. `@bkit-plan-update` skips `rejected` findings while recording their reasons, applies remaining items, surfaces unsettled `CRITICAL` items in `Open Questions & Assumptions`, sends `OUT OF SCOPE` items to `Out of Scope` `Exempt` rows and `docs/deferrals.jsonl`, writes added or changed decisions to `docs/decisions.jsonl`, and preserves every task's `DONE WHEN` field. Round 1 writes `plan-v2-reviewed.md`; round 2 edits `plan-v2-reviewed.md` in place. Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md`, exit 1 → one corrective pass on only the named lines, second exit 1 → Failure Path. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles without the human, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records settled rows via `decisions record --point=plan.questions --from-settled`. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
-| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+**Suggested plans:** Step 11 copies the design's `Suggested Plans` onto the parent issue as an advisory comment. A workstream is never filed as an issue.
+
+### `/bkit-plan` — 8 steps
+
+**Goal:** a plan at `docs/plans/{YYYYMM}/{FID}-plan.md` (`{YYYYMM}` = creation month), with no code and no execution. The run always hard-stops after the summary for human review, and never invokes `/bkit-build`.
+
+**Steps:** `.bkit/core/workflows/bkit-plan.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
+**Modes:** A plan builds on a parent design, on named audit reports, on both, or on the issue alone (a standalone plan).
 
 ### `/bkit-build` — 16 steps
 
-**Goal:** implementation and PR creation. CI takes over once the PR exists. The workflow stops on PR creation; there is no human gate within build itself.
+**Goal:** the implementation, and an open PR with a CI run started on it. The workflow stops there, and CI takes over.
 
-**Publish resolution:** `bkit status route` resolves `PUBLISH` from the `publish=true|false` session token, else from `package.json` `bkit.workflows.build.publish`: a local run reads `local`, any other run reads `remote`, and both default to `true`. `remote` accepts only `true`, so `false` there prints the advisory `bkit-build-publish-remote` and resolves `true`. A token `false` on a run that is not local is coerced to `true` with a warning. `PUBLISH` = false holds the run: no branch push, no PR, no CI and no docs sync. The worktree and branch stay, the lock is released, and the close writes `ending: held` and `publish: false`. The issue moves to `In review` with the "built locally, not published" comment, and the summary reads `Publish: held` and `Docs: not synced`. `/bkit-ship <ref>` lands a held build.
+**Steps:** `.bkit/core/workflows/bkit-build.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Build never reads the CI conclusion (by design):** the Step 16 CI-Dispatch Gate proves only that a run started (`bkit runs dispatch`). `/bkit-ship` owns the result (`bkit runs gate` refuses to merge on red). A red PR → `/bkit-debug` (manual, or auto-routed by `bkit-cloud.yml`). Waiting in build would add the full CI duration to every run and race the cloud auto-router on the same branch. The final message says so.
+**Modes:**
 
-**Group loop (Steps 7-9):** build works from one file, `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook): groups within the `bkit.workflows.plan.tasks` caps (§ Test-first). One pass of Steps 7-9 per group, in group order; `bkit context brief --next` picks the first group with a task neither ticked nor logged `DONE`, so a resumed run starts where the last one stopped. `VERIFY_ATTEMPT` is derived per group (`bkit counters derive --group={GROUP}`), so each group starts at 1. Between groups the unit gate runs (§ Group gate). Only verify ticks tasks; the execute log's `DONE` lines are the handover between Steps 7 and 8.
+- **Input:** A plan in task-block form is built as it is. A plan without task markers, or one older than an issue comment, is converted first, and the newer text wins. With no plan, the issue or the session prompt is converted into one.
+- **Published or held:** A published run ends with a PR. A held run ends before the push (**Publish resolution**).
+- **Attended or headless:** § Ask points says which questions reach the owner, and what a run does when nobody can answer.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
-| 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
-| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
-| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. Briefs supply Skills to read; workers read files and log SKILL — read:. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. Production holistic reviews stay full with unchanged gate ordering; disabled candidate observations stay observational and resume any pending full review within `build.holistic.maxAttempts` and § Decision Pause until a matching completed full report clears it. |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
-| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
-| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` and `REPEAT_LINE` through a resume-only `loops next --loop=tests` read. Reads the committed `run-tests-{TEST_ATTEMPT}.md` and prior diagnose/remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. |
-| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` through a resume-only `loops next --loop=tests` read. Gets `Invocation` and `Approved sensitive files` (the plan's ticked `Sensitive-file changes`, any owner `PLAN_REVIEW` `approvedSensitive`, plus `Fix now` `Sensitive files` entries answered by the owner, or by the manager carrying out an earlier owner decision, from `build-decision-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions route --rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). The build summary reports skills given and read by group. |
-| 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
-
-**Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
+**Publish resolution:** `bkit status route` resolves `PUBLISH` from the `publish=true|false` session token, else from `package.json` `bkit.workflows.build.publish`: a local run reads `local`, any other run reads `remote`, and both default to `true`. `remote` accepts only `true`, so `false` there prints the advisory `bkit-build-publish-remote` and resolves `true`. A token `false` on a run that is not local is coerced to `true` with a warning. `PUBLISH` = false holds the run: no branch push, no PR, no CI and no docs sync. The worktree and branch stay, the lock is released, and the close writes `ending: held` and `publish: false`. The issue moves to `In review` with the "built locally, not published" comment, and the summary reads `Publish: held` and `Docs: not synced`. `/bkit-ship <ref>` lands a held build.
+
+**Reasons behind the design:**
+
+- Build proves only that a CI run started, and never reads its conclusion. Waiting would add the full CI time to every run and race the cloud auto-router on the same branch. `/bkit-ship` owns the result, and a red PR goes to `/bkit-debug`.
+- Build looks for an open PR before its first push, because a push into one starts CI and the cloud auto-router on a branch that build is still writing.
+- Only `@bkit-build-plan-convert` reads `build-input-{RUN}.md`, because that file repeats the whole plan. It stays as the record of what the run was given. Every other build agent reads the plan or its group's brief.
+- `@bkit-build-plan-tasks` does not tick the plan. Ticking each task after the code is done is a known cause of time-outs, and the verify step covers the recovery.
+- The test log is committed as `.md`, because `*.log` is gitignored. The committed copy survives the worktree.
+- Build runs local test tiers only. The `@live` tier needs a deployed URL, so `bkit-tests-live` runs it after the merge, and `/bkit-debug` reproduces it on demand. Build records no `testsLiveSkipped`, because the tier is outside its scope rather than skipped.
+- A repo that gates unit branch coverage puts `test:coverage:unit` in `bkit:lane:unit`. The local gate and the CI unit lane then share one script and one threshold, and a coverage regression fails in the worktree instead of on the PR.
+- The migration scan matches any `migrations/` or `migrate/` folder, which covers Supabase, Prisma, Drizzle and Rails.
+- A forced build changes the PR title and then pushes a new commit, never an amended one. The commit's `synchronize` event starts the run that reads the new title.
+- The PR title is passed in a file, so that it never goes through a shell command. The PR's base is read back after creation, to catch a repo whose default base is `main`.
 
 #### Decision Pause
 
-One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step {n} (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step of the order (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, when a goal decided, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
-
-- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. A lone rerun answer after the latest counts, before any naming `build-decision` row, also restores the gate rerun from pre-answer counts. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
-- **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
-- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or a `From: verify` pause with no `Verify attempt:` line, or a `From: holistic` pause with no `Holistic attempt:` line, or a plan review (`From: plan` or `Question: PLAN_REVIEW`) whose `Plan` header names a file it cannot read, one outside the checkout or a plan other than the run's, whose question does not list exactly the plan's unticked `Sensitive-file changes` with `Recommended: none — {why}`, or which holds a `Sensitive-file changes:` label after its first option line, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (every form passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Exception: a plan review's answer still counts when the only problem is that the plan on disk differs from the question, but that `Accept` then approves no sensitive-file change. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`PLAN_REVIEW|VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN|CHECK_HARM|UNSETTLED`), `From` (`plan` / `verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` (verify), `Holistic attempt` (holistic) or `Test attempt` (tests), `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
-- **Who asks:**
-  - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run hands over at step 7 with `bkit:question` and stays `IN_PROGRESS`, never taking the Failure Path (§ Ask points). In a session, `--by=worker` never answers a `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` or `CHANGED_TESTS` pause: the command writes nothing and exits 4 with every undecided question. The owner answers them, except that a manager may accept an `UNPROVEN` item with a live proof (`workflow:build.test-proof-equivalent`). The `PLAN_REVIEW` of a plan with unconfirmed sensitive-file changes is also the owner's alone, in a session and headless.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test titled `Task {N} — {test} :: {testName}`, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Attended `UNPROVEN` pauses skip `decisions apply --by=worker` (`build.verify.ask: false` never auto-stamps them). In an active bound managed run, `decisions apply --by=manager` closes live hash-matched `history-equivalent` items under conditional Group 2 `workflow:build.test-proof-equivalent` (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)`, no `TEST EXCEPTION`, skipped by `/bkit-ship`), while waivers, unprovable or drifted items, and standalone runs remain owner-only (`workflow:build.test-exception`, `TEST EXCEPTION`). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
-- **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
-- **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `worker`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 9 in holistic mode, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
-- **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|challenge|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `challenge`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify`, `build-group-gate` or `build-plan-gaps-remediate`, at Step 9 in holistic mode (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic`, `build-holistic-gate` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
-- **Fixer reads the answer:** Step 9 (`@bkit-build-plan-gaps-remediate`, for a group or in holistic mode) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
-- **Stop:** the owner says stop, or a headless run hits an open question → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_HANDOVER_SHOW` and the decision file, ending with the resume line) → `workflows handover --post --question` (comment posted, `bkit:question` added, `review` state on Linear/Jira, `--push` only when `PUBLISH` is true; on a headless re-stop at the same open question, skips `@bkit-debug-abort-handover` and passes `--no-comment`) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` clears `bkit:question` at Step 1 and resumes at the open decision file (following a recorded authorized answer, asking again in a live session, or stopping again headless). The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
+Every build question goes through one mechanism. § Decision Pause in `.bkit/core/workflows/bkit-build.md` holds its steps: the items, who is asked, how each answer is applied, and the handover.
+
+- **Record:** The orchestrator writes the questions to `build-decision-{RUN}-{K}.md`. The engine writes every answer as a `decision-answer` row in `status.jsonl`, so a line in the file never counts as an answer. Only a file from a run whose `workflow-started` row has no `decisionLayout` field keeps its own answer lines.
+- **Routes:** `bkit decisions route` settles an answered pause and prints the step to go to. `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts` is the one table of routes.
+- **Who asks:** The orchestrator asks, never a subagent, because a subagent cannot reach the human.
+- **Red gate:** After a red gate, the pause first re-runs the failing tests on the base commit. Failures that are also red there keep any fix round from turning the gate green, so the pause can recommend `Stop` or `Decide` over another round.
+- **Owner's words:** The fixing agents read the decision file and its answer rows themselves, never a paraphrase in their `Context`.
+- **Repair by hand:** Use these facts when a pause file is broken:
+  - Within the same run, moving the pause file away makes the resume follow the step rows. The step that raised the pause writes it again under the same number.
+  - `bkit decisions counts` needs the pause's own count flags on every re-run, because the last row wins and a flag left out drops what it wrote.
+  - After a **Failure Path**, the next `/bkit-build` starts a new run, which never reads this run's pause file.
 
 #### Ask points
 
 Every point where a run can ask the owner has two settings under `package.json` `bkit.workflows.<workflow>.<point>`: `ask` (true: stop and ask; false: carry on with the recommendation) and a hard limit. `build.plan` has `ask` only. Install fills missing keys with the defaults below and keeps a value already set; a bad value falls back to its default with the advisory `bkit-ask-settings-invalid` (`bkit check`).
 
-A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting. Plan lists it under `Sensitive-file changes`, which either the owner's `Breaking Changes confirmed` tick or an owner-answered `PLAN_REVIEW` `Accept` explicitly listing those changes approves across Steps 7, 8, 9, 10, and 14 (including across resumes; non-owner, generic, unlisted, or widened claims stay blocked). Build logs an unnamed change `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from the latest `build-failure-remediate-*-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read any older decision file holding an owner `PLAN_REVIEW` or `Fix now` on such a question. Debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` re-runs that round, while `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes named in the question, and Step 8 clears it on entry. Only `Stop` or `runtimeHeadless` = true ends debug with a handover, and any other reply asks again. Reproduce never edits a sensitive file and logs a block instead.
+A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting, and only the changes named in the approved question are approved. Plan lists such changes under `Sensitive-file changes`. The owner's `Breaking Changes confirmed` tick, or an owner `Accept` on a `PLAN_REVIEW` that lists them, approves them for the whole build, resumes included. Build logs an unnamed change `BLOCKED` and asks at the Decision Pause with no recommendation; for a `TESTS_LOOP` pause, the items come from the latest `build-failure-remediate-*-log.md`. Debug asks `**Q1 — Sensitive file:**` before it remediates, and again when a soak round logs such a block.
 
 <!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
@@ -1063,40 +1030,29 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 | `debug.soak` | `{ "ask": false, "maxAttempts": 3 }` | Soak rows in the active run | `Q1 — Soak: …` before the first and each further soak attempt, only when `trend` is `stuck` or `worse` |
 | `ship.merge` | `{ "ask": false, "maxAttempts": 3 }` | Failed arrivals at Step 10: gate refusals plus failed merges | `Q1 — Merge: …` when the allowance is used up on a refusal |
 
-- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
-- **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
-- **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Of these rows, only assumed accepts, assumed grill answers and answers by the manager hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows that name a decision file are one choice when workflow, file and `q` match, and the latest row is listed, so a `--fix-task` copy of a headless Fix now lists once. Other rows are one choice when workflow, point, artifact, `q`, question and `chose` match. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **A used-up limit asks:** With `ask` true and a live session, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path. A used-up `debug.fix` limit goes to `SOAK` first.
+  - A go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) gives that loop alone one more full allowance of `maxAttempts`, and for verify that group alone. The limit becomes `maxAttempts x (1 + grants)`. A question never resets a count, and the run asks again once the new allowance is used up.
+  - `bkit decisions route` grants the allowance in build, and `bkit counters grant` grants it in debug and ship.
+  - With `ask` false or headless, the run takes the option the question recommends. A recommended `Stop` ends the run with a handover and settles nothing: a resume in a live session asks the stopped question even with `ask` false, and a headless resume stops again.
+  - `build.challenge` never fails at its limit. The last round's fixes are not challenged again.
+- **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`, and the run reads that copy. A point with no copy is read from `package.json`. `steps finish` refuses a step commit that changes `bkit.workflows` or `bkit.testing.maxLoadPerCore`, so a step cannot change the run's limits.
+- **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point.
+- **Recorded and shown:** Every choice taken without the owner is written once as a `decision-answer` row with its `point`, by `bkit decisions apply` or `bkit decisions record`, never by hand. All five workflow summaries list these rows in `## Decisions Taken Without You`, right after `## Verdict`, and ship adds the rows of the feature's earlier runs. Of these rows, only assumed accepts, assumed grill answers and answers by the manager hold the verdict at CONCERNS. A plain "continue" with nothing to choose is not listed.
 - **Open questions and who is there:** Separate whether the run can go on (a recommendation exists and `ask` is false) from who is there to answer an open question (a hard blocker, owner-reserved choice, or recommended `Stop`).
   - **Live session:** asks the owner in session and waits; `Stop` hands over `IN_PROGRESS` with `bkit:question`.
   - **Active managed run:** routes Group 2 points to the manager and escalates Group 4 points to the owner (§ Managed-run ask-point authority).
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Progress report:** `bkit counters progress --check=<step> --fix=<step>`, or `--loop=<loop>` before a fix round (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
-
-  <!-- prettier-ignore -->
-  | Field | Source |
-  | --- | --- |
-  | `counts` (`5 → 2`) | `failures` on each check row |
-  | `codeChanged` | `git diff` of source (plan logs and ledgers excluded) between the `parentSha` of the compared same-scope pair; `null` when git cannot compare. For a build verify or holistic check whose failures fell with no source change, an edit to the run's plan file also counts, ticked boxes aside |
-  | `gateCounts` | each round's gate failing tests (`build-group-gate-{GROUP}` for the verify loop, `build-holistic-gate` for the holistic loop), added to `counts`; a round whose gate did not run (verify `CONCERNS` or `FAIL`, so no gate ran) reads `?`, never `0`, and keeps its verify count; a round is clean only when its gate also counted 0, so once the gate ran in any round a clean verify with no gate row is not clean |
-  | `minutesPerRound` | check-row timestamps |
-  | `trend` | Compares the earliest round with the last round's `scope` against the last round. `unknown` = a compared count is missing, or no earlier round shares the last round's `scope` and gate state (the gate ran in only some of the rounds); `worse` = count rose; `closing` = count fell and code changed; `stuck` = otherwise; `first-round` = one check row |
-  | `trendLine` | One plain sentence with the compared counts and the reason for the trend; every loop question states it instead of a fixed claim |
-  | `recommend` | `try-again` when `closing`, else `stop`; `null` on `first-round` and `unknown` |
-  | `rowTrend` | `--loop` only: `trend` as the fix step records it; `null` on the first round |
-  | `repeatTests` | `--loop` only: the tests failing now that also failed in an earlier round |
-  | `alreadyRaised` | `--loop` only: `true` when an earlier round of this loop ran at the raised tier |
-  | `tier`, `agent` | `--loop` only: `normal` or `raised`, and the agent to run for it (Fix-loop tier raising, below) |
-
-- **Fix-loop tier raising and trend recording:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` run `bkit counters progress --loop=<loop>` (and `build.challenge` persists `challenge-merge` `trend`). On ordinary rounds after the first, the engine chooses `tier` anew (`raised` when `trend` is `stuck` or `worse`, or `repeatTests` is non-empty; `normal` on `closing` or `unknown` with no repeat, even after a raised round). Only an owner-granted round after the limit inherits a prior raise (`alreadyRaised`). Only the fixer (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`) or diagnoser (`bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`) dispatches its `-raised` twin; checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups (`Challenge round R findings`, tagged `--tier=normal` with `--trend={CHALLENGE_TREND}` only on challenge fix groups) stay normal. Each fix step's `steps finish` records `trend`, `tier`, `model` and `effort` on its `step-done` row.
-- **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. On `build.tests` and `debug.fix`, when `trend` is `stuck` or `worse` while fix rounds remain (and not all failures are pre-existing on `build.tests`), `Try again` runs at the raised tier and is recommended (with `ask: false`, the loop continues to the raised fix round without pausing). Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` when `ask: true` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
-- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow (`design`, `plan`, `build`, `debug`, `ship`) carries an explicit `escalate` block `{ "ask": true, "maxEscalate": 3 }` seeded by `bkit install` and `bkit upgrade`.
-  - Runtime reads are strict with no hidden fallback default. `bkit check` raises `bkit-escalate-settings-invalid` on invalid values, and `workflows start` freezes a valid setting into `workflow-started.limits["<workflow>.escalate"]`.
-  - `bkit counters escalate --file= --workflow=` counts distinct `episode` ids across active-run `directed-fix` rows with `by: manager` (excluding `by: owner`), exiting 0 when below the effective limit, 1 at the cap (`route: "ask-owner"` with `question` and `grantCommand` when `ask` is true and not headless, else `route: "fail"`), 3 on missing or malformed status rows (including missing `episode`), and 5 when the `escalate` setting is missing or invalid.
-  - `bkit counters grant --point=<workflow>.escalate` always enforces owner-only authorization regardless of `ask`: it requires an `owner-answer` row (`by: owner` or omitted, never `by: manager`) strictly after an `owner-pause` row with `reason: escalate` and strictly after any prior `allowance-granted` row for `<workflow>.escalate`. Each grant adds one allowance (raising `maxEscalate: 0` to 1).
-  - In a managed run (`<git-common-dir>/bkit-outbox/manage/*/active` present), `bkit workflows fail` scrubs error and stderr files in place and checks the cap before modifying `status.jsonl` or tearing down the lock and session folder unless `--escalate-declined` is passed. It exits 8 with `handoff: "manager"` while episodes remain or `handoff: "owner"` at the cap when `ask` is true, and exits 17 when the `escalate` setting is missing or invalid. Unmanaged runs and pre-lock failures skip the hand-off check.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. Only rounds that ran the same tests are compared, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
+  - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
+  - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
+  - Each fix step's `step-done` row records `trend`, `tier`, `model` and `effort`.
+- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow carries an `escalate` block, `{ "ask": true, "maxEscalate": 3 }`, seeded by `bkit install` and `bkit upgrade`. It limits how often a manager may unstick one run.
+  - Reads have no fallback default. `bkit check` raises `bkit-escalate-settings-invalid` on an invalid value, and `workflows start` freezes a valid one into the run's `limits`.
+  - In a managed run, `bkit workflows fail` hands a failure to the manager while episodes remain, and to the owner at the cap when `ask` is true. `--escalate-declined` skips that hand-off, and an unmanaged run never has one.
+  - `bkit counters escalate` counts the episodes. `bkit counters grant --point=<workflow>.escalate` adds one allowance, and only an answer from the owner, never from the manager, permits it, whatever `ask` says.
 
 #### Managed-run ask-point authority
 
@@ -1184,108 +1140,59 @@ Local landing follows ship's list-and-defer route: before it lands it runs `bkit
 
 ### `/bkit-debug` — 11 steps
 
-**Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
-
-**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Step 2 records `runtime row` + `runtime assert` right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references (exit 8 or 82) route `RUNTIME_HEADLESS` = true or owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never the Failure Path), and in a live session ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, writing the answer to `{SESSION_DIR}/owner-answer.md` and parsing again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
+**Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch.
 
-**Selected CI loop:** Step 3 passes saved `--ci-run` / `--ci-url`, records `source: ci` and `ciGeneration`, and does not run a local discovery gate until a matching-generation DONE remediation or soak row exists. Local rounds keep their clamp records; CI evidence rounds have no local clamp. The CI evidence round's `failures` is the selected run's failed job count when `runs locate` read the jobs (capstone left out), else unknown. Step 4 requires freshly checked complete selected-run logs with the matching identity receipt; partial or unavailable evidence stops diagnosis. `[repro]` routes to Step 5 once per generation: YES proceeds directly to Diagnose or Soak; NO blocks resolution. Steps 5-8 carry the selected identity and stamp their rows with `ciGeneration`. At close, every branch, including `main` without a PR, requires the configured gate and selected workflow to pass at the exact head held from the final successful push or dispatch. A missing pushed head stops before success. Original and verifying run links stay separate in the comment and final report. A red, skipped, cancelled, absent or unavailable verification blocks success.
+**Steps:** `.bkit/core/workflows/bkit-debug.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Evidence round contract:** `tests run` writes a CI artifact with `Verdict: FAIL`, `Source: ci`, repository, workflow, run, attempt, commit, URL and generation. Its row has `source: ci`, `scope: ci:<runId>`, and null gate and exit code; its failure count is the run's failed job count when `runs locate` read the jobs, else null; it explicitly says the local gate did not run. `steps finish` checks this artifact against the active selection instead of demanding a local clamp record. `status route` returns `ciRun`, `ciGeneration`, `ciFixDone` and `ciReproduced`; only DONE rows for the current generation count. The reproduction row persists the report's `Reproduced` value as `reproduced`. After a matching fix, ordered declared gates cover known failed tiers first, retain the normal fallback order, and honor `[live=off]`. The configured workflow selector remains `package.json` `bkit.testing.ciWorkflow`; selecting another workflow adds its final proof rather than replacing the configured gate.
+**Modes:**
 
-**Mode detection (Step 1):** `bkit prs probe` (any base): open PR → `PUSH_MODE` = PR, else LOCAL (exit 80 → `list_pull_requests`); Step 11 re-probes and re-records it, so labels and the ` bkit [verbose ci]` suffix on the close follow a PR opened or closed mid-run; one `bkit status route --workflow=debug --fid= --month= --prompt-file={SESSION_DIR}/prompt.md` prints `debugAttempt` (which debug run this is; a resume keeps its number), `debugMode`, `budget` (remaining/total active-run fix and soak attempts, e.g. `2/2 fix, 2/2 soak`), `repro` and `gates`. `debugMode` (NORMAL | SOAK), first match wins: `[soak]` in session prompt → SOAK; the newest run still `IN_PROGRESS` (a resume) is already in SOAK — `debug-failure-soak` rows, or `debugMode` SOAK in its `workflow-meta` (a Step 3 escalation) → SOAK; the open run already spent its fix limit (`debug-failure-remediate` rows in that open run >= its active fix limit) → SOAK; else NORMAL. A finished run's mode, attempt counts, frozen limits and grants never carry into a later run; a resumed open run keeps its own active-run counts, frozen `workflow-started.limits` and active-run `allowance-granted` rows. `repro` = `[repro]` in session prompt; `gates` = debug's candidates, the live one dropped on `[live=off]` in session prompt. The issue body is not read for markers. A cause that cannot be localised → SOAK is judged by the Step-6 diagnose `Mode: SOAK`, not here.
+- **Evidence:** A selected red CI run supplies the first failure. Without one, debug runs the local tests to find it.
+- **Fix loop:** `NORMAL` diagnoses the cause and then remediates it. `SOAK` keeps one accumulating context that adds instrumentation or applies a fix in each round. The diagnose agent recommends `SOAK`, and the orchestrator makes the switch. No observe-only mode exists.
+- **Prompt markers:** `[repro]` asks for a failing test before the fix, even when CI already supplies the failure. `[soak]` starts in `SOAK`, and `[live=off]` drops the live test tier. Debug reads these markers from the session prompt only, never from the issue body.
 
-**Ladder + cutover:** `NORMAL` (diagnose + remediate) and `SOAK` (accumulating-context instrument-or-fix). No observe mode exists; `[DEBUG-OBSERVE]` appears only in the soak agent loop. SOAK entry: invocation start (a resumed open run already soaking or having spent its fix limit, or `[soak]`); mid-run Step-6 `Mode: SOAK` (`Verdict` != PASS); `FIX_ATTEMPT` over `debug.fix.maxAttempts` — final SOAK escalation before handover. `bkit status meta --debug-mode=SOAK` records the switch; `SOAK_ATTEMPT` counts soak rows in the active run against `debug.soak.maxAttempts` — a question never resets a count within a run, and each new run starts fresh (default worst case without asking: 2 fix + 2 soak attempts per run). With `debug.fix.ask` / `debug.soak.ask` true and not headless, the Loop Question asks before a further attempt only when `trend` is `stuck` or `worse` (`Try again` / `Stop`; Stop → handover, run stays `IN_PROGRESS`). Used-up soak attempts with `debug.soak.ask` true in a session → the Loop Question too; `Try again` grants one more allowance of soak attempts (§ Ask points). SOAK is terminal: the switch is one-way. Soak loops on whatever Run Tests fails on (live or mocked). Diagnose recommends; the orchestrator decides.
+**Reasons behind the design:**
 
-**Test round identity:** Step 3 derives `NORMAL_ATTEMPT` with `counters derive --position=next` before running tests and uses it for both the test-run row and completion. `DEBUG_ATTEMPT` remains the workflow run number and names its context artifacts. Every executed local gate emits `source: local`; its clamp record uses `NORMAL_ATTEMPT`.
-
-**Verification provenance:** The additional selected-workflow gate accepts only runs whose repository and head repository match the saved repository, whose branch and commit match the verification target, and whose event matches `--event` when supplied. A missing head-repository identity or a fork result cannot establish success.
-
-**Local discovery loop:** Step 3 Run Tests (head; iter 1 = reproduce) → FAIL with budget → Step 4 Fetch Context → fix step (`NORMAL` → Diagnose 6 + Remediate 7; `SOAK` → Soak 8) → loop Step 3. PASS after fix → Push 9 → Summary 10 → Close 11; PASS no fix → can't-reproduce → Summary (CONCERNS); with `REPRO` → Fetch Context 4 → Reproduce 5: reproduced → test committed → loop Step 3 (records the red; a PASS there with no fix → Summary (CONCERNS)); not reproduced → test changes removed → Summary (CONCERNS). Soak loops only on a failing Run Tests, never a green suite. Reproduce run spends one `NORMAL_ATTEMPT`. Fix attempts used up → SOAK; soak attempts used up → Loop Question. Close asserts no `[DEBUG-OBSERVE]` survives debug diff (no-leak) before CI push.
-
-**Live tier (Step 3):** appends the declared `test:integration:live` / `test:e2e:live` / `test:live` unless `[live=off]`, recorded verbatim in `scope`. No live tier → CONCERNS + `testsLiveSkipped` at close, never a silent pass. To learn whether live ran, read `scope` after the fact.
-
-**Context fetch (Step 4):** once per failing round and before Reproduce. `context list-blocks` enumerates consumer blocks below `bkit:end`; temporary scripts run through `context fetch --ci-selection-file`. Blocks share no mutable state. Selected CI supplies exact identity pins and requires a matching complete receipt plus nonempty logs; missing, partial or unavailable selected evidence blocks diagnosis. Unpinned blocks discover their own sources and keep their skip breadcrumbs. Artifacts are fenced and clamped as `context-<context>-<name>-{DEBUG_ATTEMPT}.md`; flat JSON rows may become tables. Step 3's artifact records either selected CI evidence or actual local output, and tests are not rerun here. Coverage and outcomes are narrated per block; `context finalise` records configured contexts, artifacts, clamp records and the active CI generation. The related-issues search remains advisory.
-
-The following table describes the local discovery route and shared step mechanics. The selected CI loop above replaces its local discovery and reproduction routes.
-
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: `bkit repo info --fetch`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). `bkit issues labels --phase=debug`: sets `bkit:debug`, drops the prior phase label, `next:*` and `bkit:failed`; state `In Progress`. PR-mode: `PR_NUMBER` → `PUSH_MODE`; on `dev` / `main` no `prs probe`, `PUSH_MODE` = LOCAL. `DEBUG_ATTEMPT` + `DEBUG_MODE` + `DEBUG_BUDGET` per Mode detection above; Step 1 posts `Budget={DEBUG_BUDGET}` on its first comment. No commits on `dev`: the `start-workflow` step entry waits for Step 2, inside the worktree. |
-| 2 — Worktree Setup | — | Debug creates no branch. An explicit `--branch` safely adopts the named existing branch; otherwise resume `.worktrees/{FID}`, adopt an existing `feat/{FID}`, or adopt the current branch in place. `main` is ineligible. Another feature's in-place run blocks adoption. Hold `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty. Write the debug input and persist the attempt, modes and validated evidence selection before downstream resume. |
-| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `decisions counts --loop={LOOP_POINT}` prints `askNow` true: `trend` `stuck` or `worse`, or the limit used up) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --point=debug.soak`) within the limit → Loop Question → Step 4; used up → Loop Question (`LOOP_LIMIT`; `LOOP_ASK` false records `A) Stop` and hands over). |
-| 4 — Fetch Context | — | (on FAIL with budget, or before Reproduce) Mode-agnostic. Every consumer `context-fetch` block (`bkit context list-blocks` → `fetch`, fenced + clamped) + a related-issues tracker search → per-context `context-*-{DEBUG_ATTEMPT}.md` written only when content exists; `bkit context finalise` → `FETCH_VERDICT`, `contextsConfigured`, `clamped`. Routes: PASS → Step 5; SOAK → Step 8; else → Step 6. |
-| 5 — Failure Reproduce | `@bkit-debug-failure-reproduce` (only if `REPRO`, and the local Run Tests passed or selected CI has no reproduction for this generation yet) | Writes `debug-failure-reproduce-{NORMAL_ATTEMPT}.md` + tests failing on the reported symptoms (`Mode: SOAK` → they repeat the scenario until they fail reliably); no implementation changes. `steps finish` commits `test({FID}): reproduce reported failure`, holds `Reproduced`. Local path: `YES` → Step 3 (its FAIL row = the red; its PASS row with no fix since → Step 10); `NO` → test changes removed → Step 10. Selected CI: `YES` → Step 8 in SOAK, else Step 6; `NO` → Failure Path with the reproduction blocker. |
-| 6 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if `DEBUG_MODE` = NORMAL) | `Repeat tests` in its Context (`status route` `repeatTests`) names the tests failing now that also failed in an earlier attempt. Writes `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`; when a live tier failed on a functional assertion, anchors on that real-boundary ground truth (treats infra / credential failures as environment, not feature-broken). Sets `Mode` (NORMAL / SOAK) — `SOAK` when the cause is not localisable (gated on `Verdict` != PASS); in `NORMAL` the orchestrator then records the switch (`status meta --debug-mode=SOAK`) and fast-tracks to Step 8 (Soak), else → Step 7. |
-| 7 — Failure Remediate | `@bkit-debug-failure-remediate` (only if `DEBUG_MODE` = NORMAL) | Gets `Your invocation id` (`status invocation`) and any `Approved sensitive files` in its Context. Writes `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md` + source files (or logs `BLOCKED —` without source edits when `Recommended Remediation` carries `BLOCKED —`). Orchestrator commits `fix({FID}): {description}{VERBOSE_SUFFIX}` (`{description}` from the first `DONE — Step` line, truncated to 72 chars; `VERBOSE_SUFFIX = " bkit [verbose ci]"` when `PUSH_MODE` = `LOCAL`); the fix commit is the HEAD the next Run Tests / Push pushes. → loop to Step 3. |
-| 8 — Failure Remediate Soak | `@bkit-debug-failure-soak` (only if `DEBUG_MODE` = SOAK) | `SOAK_ATTEMPT` = soak rows in the active run + 1 (`--count-field=soakAttempt=debug-failure-soak:next`). One accumulating context (reads its prior `debug-failure-soak-*-log.md`) applies the single next instrument-or-fix step against the failing boundary (the real model / DB / stream behind a live tier when one ran, else the failing tier the run surfaced); adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before any declared fix (no-leak). Before `steps finish`, an unresolved `Sensitive files: {file} not approved` block in the soak log → Step 6's `**Q1 — Sensitive file:**` for that file and change: `Approve` scopes `SENSITIVE_APPROVED` to it and reruns the round; `Stop` or `RUNTIME_HEADLESS` = true → Loop Question steps 5-6 handover (`resumes at Step 8.`), never the Failure Path. Commits `fix({FID}): soak {description}` → loop to Step 3. Bounded by `debug.soak.maxAttempts`, counted within the active run. |
-| 9 — Push Remediation | — | (PASS after a fix) Status file-only (no intermediate commit so Step 7/8's `fix(...)` stays HEAD at push). PR-mode: append `bkit [verbose ci]` to PR title if absent. Push (skipped on `dev`: the Step 11 close pushes). → Step 10. |
-| 10 — Summary | `bkit workflows summary` | Commit `chore({FID}): summary{VERBOSE_SUFFIX}` → push (skipped on `dev`). `SUMMARY_VERDICT` = PASS / CONCERNS → Step 11; FAIL → Failure Path. |
-| 11 — Close Workflow | — | A live `prs probe --head` (any base; skipped on `dev` / `main`) sets `{PR_OPEN}` and re-records `PUSH_MODE` (`bkit status meta --push-mode`); labels, the subject suffix, the title strip and `TRIGGER_PR` all key on it, not on the Step-1 value. No-leak assertion: fails the run if any added `[DEBUG-OBSERVE]` line survives the debug diff (`bkit branches scan-diff {NOLEAK_BASE} --marker="[DEBUG-OBSERVE]" --expect-none` (`{NOLEAK_BASE}` = `--base={startSha}` in place on `dev`, else `--base=origin/dev`), exit 1 on a hit: added lines of the run's diff, excluding `docs/plans/`) before the CI-triggering push — diff-scoped, not a tree-wide `git grep`, so the bkit-managed prompt / command files that quote the literal marker never false-trip (the soak agent's own `git grep '[DEBUG-OBSERVE]'` self-check in `bkit-debug-failure-soak.md` is the first layer). Else Failure Path. PR open: strip `bkit [verbose ci]` from PR title. Commit `chore({FID}): close-workflow{VERBOSE_SUFFIX}` → push + (LOCAL, no PR) `chore({FID}): create-pr{VERBOSE_SUFFIX}` (`VERBOSE_SUFFIX = " bkit [verbose ci]"` when `PUSH_MODE` = `LOCAL`) via `bkit branches push --commit= --label=` (one per run, `engine-action` row). Auto-route marker `bkit [auto route]` on the CI-triggering HEAD when `bkit:auto`. Records `testsLiveSkipped` when no live tier ran (no `test:...:live` task in `scope`). Set state `In Review`; phase label `Debug` persists. Worktree persists. On `dev` the close pushes through `bkit branches push --mode=dev --require-ci` (the run's own commits; the pushed `sha` is `{DEV_SHA}` and the close is recorded against it), then `runs dispatch --sha`, `runs wait --until=completed` and `runs gate --capstone-only` on that sha run before `locks release`; `skipped: no-run-commits` (every run commit already on `origin/dev`) → narrated, no CI run gated, lock released; a red run, a refused push or a replay conflict → Failure Path naming the run. The handover path runs via Failure Path. In PR mode the labels are re-read after the push; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Final return displays `debug-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
-
-**Failure Path** includes a conditional handover via `@bkit-debug-abort-handover` when a `MAX_*` limit is exhausted, a `.rebase-failed` sentinel existed, or the run is in `SOAK` mode → `debug-handover.md`; **Loop Question** `Stop` runs the same `context diff` + `@bkit-debug-abort-handover` handover (opening with the question and answer, ending with the resume line), posts it via `workflows handover --post --push`, and releases the lock in its own step with the run staying `IN_PROGRESS` (never `workflows fail`). `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`. In PR mode `bkit [verbose ci]` is kept (not stripped), because the investigator wants verbose CI to continue (§ `bkit [verbose ci]` Marker Propagation, cleanup invariant).
+- Soak loops on whatever the test step fails on, live or mocked, and never on a green suite.
+- The check for leftover `[DEBUG-OBSERVE]` lines reads only the lines the run added, outside `docs/plans/`. A search of the whole tree would fail on the prompt and command files that quote the marker.
+- A selected CI workflow adds a final proof. It never replaces the workflow that `bkit.testing.ciWorkflow` in `package.json` names.
+- A CI run from a fork, or one whose head repository is unknown, never proves the fix.
 
 ### `/bkit-ship` — 12 steps
 
-**Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge to `dev`, and remove only landed work. Staging is path-scoped via `bkit ledgers commit` (frozen allow-list). `BOOK_ROOT` = `{WORKTREE_PATH}` resolves the single tree every status write targets. `{OUTBOX}` (`.bkit/cli.md`) survives guarded cleanup.
+**Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge it to `dev`, and remove only landed work.
 
-**Summary is displayed verbatim before the Failure Path.** A FAIL summary's `Recommended Next Step` is the only handoff that reaches a human on that route, because the Close Workflow step's final return is unreachable once the run enters the Failure Path. All five phase workflows carry it.
+**Steps:** `.bkit/core/workflows/bkit-ship.md` holds the steps, routes and artifacts. § When to Run says when to use this command, and § Ship gate + bookkeeping describes the merge gate and the regeneration of generated files.
 
-**One `git push` per standalone push step.** The permission layer reads the whole command string, so an unexecuted `--force-with-lease` arm in a `case`/`||` chain makes a plain push read as a force-push and the call is refused. Carried in the `Git:` caution bullet of all five phase workflows.
+**Modes:**
 
-**`ship-merged-on-entry` requires current feature evidence.** `prs probe --ship-entry` checks local and freshly fetched remote feature work against dev before accepting a merged PR. Extra work returns the no-PR route so ship opens a new PR. Unreadable evidence refuses the shortcut. Only a branch with no remaining feature work records the marker and goes to Step 11; that route runs no docs sync and may have no summary.
+- **Path A:** The branch already contains `origin/dev`, so ship goes straight to the deferred sweep.
+- **Path B:** Ship merges `origin/dev` into the branch first. This costs one CI run, so that a clash with newer `dev` commits shows as a red PR before the merge, not as a red `dev` run after it.
+- **Already merged:** A merged PR with no feature work left goes to Step 11. That route runs no docs sync and may have no summary.
 
-**Gate asserts carry `--branch`.** The gate's head-keyed run query is filtered server-side, so a moved head returns an empty list whether CI never ran or ran at a superseded SHA; only a second, branch-scoped query separates exit 14 from exit 10. Ship passes `--file={STATUS}` so an override audit row lands in the run's own `BOOK_ROOT` log. When the file is absent or unwritable, the row goes to stderr, so it is never invisible.
+**Docs and bookkeeping ride the PR:**
 
-**Docs and bookkeeping ride the PR (Steps 5-8):**
+- Ship commits docs, logs, ledgers, the `SHIPPED` row and skill removals to the feature branch before the merge, so the merge carries them to `dev`. Every ship write can therefore be published on every runtime.
+- Ship pushes the bookkeeping only when the commit holds something, because an unconditional push would start a CI run on every ship.
+- The docs agent reads `git log origin/dev..HEAD` while the branch is unmerged, so it sees the shipped commits.
+- `lint-staged` formats the bookkeeping commit.
+- The merge leaves branch deletion to the guarded close, so feature work pushed after the merge is kept. The close cleans up only after its record has reached `dev`. GitHub's own automatic branch deletion is a repository setting outside this guarantee.
 
-- Sweep → docs sync + summary → skill prune → one `--scope=pr` `[skip ci]` commit → plain push to `{SHIP_BRANCH}`; all in the feature worktree, before the merge. The merge carries docs, logs, ledgers, the `SHIPPED` row (`$WT/.bkit/issues.jsonl`) and skill removals to `dev`.
-- Pre-merge, every ship write has a publish channel on every runtime. The merge leaves branch deletion to guarded close, so newer feature work remains available after the PR lands.
-- Pre-merge pushes to `{SHIP_BRANCH}` happen only in these steps, none forced: feature reconciliation and a missing PR (Step 2), reconciliation before base classification (Step 3), integration (Step 4), Commit + Push Bookkeeping (Step 8), and regeneration (Step 10). Reconciled unpublished work has a CI-running head before the bookkeeping commit.
-- A Summary FAIL stops the merge. `@bkit-ship-update-docs` reads `git log origin/dev..HEAD` against the unmerged branch, so it sees the shipped commits. `ship-deferred-sweep.md` rides the same commit.
+**The `--scope=pr` allow-list:**
 
-**Validated-head carry-forward (Step 9 + gate `--validated`):**
-
-- `CODE_HEAD` = head before the bookkeeping commit. `VALIDATED_HEAD` = `CODE_HEAD` while the PR head is `CODE_HEAD` plus bookkeeping only (`bkit ledgers only-bookkeeping`, on the `--scope=pr` allow-list below); else the PR head.
-- The `--scope=pr` allow-list is the frozen list, top-level `docs/*.md` and the globs in the repo's `bkit.testing.ciSkipPaths`. A repo lists in `ciSkipPaths` the project docs it keeps outside `docs/`, such as a `CHANGELOG.md`. The globs work as in `bkit.testing.minPushPaths` (`.bkit/templates.md` § Git hooks — Husky), and install seeds `[]`. The engine names no such file itself, and a glob that matches nothing selects nothing.
+- It is the engine's fixed list (the FID's logs, the ledgers, `docs/roadmap.md`, `skills-lock.json` and the skill folders), top-level `docs/*.md`, and the globs in the repo's `bkit.testing.ciSkipPaths`.
+- A repo lists in `ciSkipPaths` the project docs it keeps outside `docs/`, such as a `CHANGELOG.md`. The globs work as in `bkit.testing.minPushPaths` (`.bkit/templates.md` § Git hooks — Husky), and install seeds `[]`.
+- The engine names no such file itself, and a glob that matches nothing selects nothing.
 - This is the one definition of ship's bookkeeping. Ship's Step 8 commit, `bkit ledgers only-bookkeeping`, the merge gate's carry-forward, `bkit ci min-push` and the pre-push hook's `bkit ci bookkeeping-push` all read it, so ship's `[skip ci]` bookkeeping push reaches the open PR.
-- CI is awaited only when `VALIDATED_HEAD` != `ENTRY_HEAD`, or on gate-refusal re-entry, so a PR that arrives green costs zero extra runs. Path B pays one run: the Step 4 merge of `origin/dev` moves the head, and Step 9 dispatches CI at the merged head, so a clash between the branch and newer `dev` commits surfaces as a red PR before the merge, not as a red `dev` push run after it.
-- Step 4 integrates dev locally because GitHub ignores `merge=union`. `branches sync --merge --target=origin/dev` resolves the ref before fetching and emits the pinned target for conflict continuation. After an attempted merge, `prs merge --ship-retry` independently rereads the PR: moved head returns to validation, a new conflict returns to integration, and other refusals stop with a reason. These refusals do not enter CI diagnosis or remediation.
-- `runs revalidate --require-reconciled` refuses newly observed feature code with exit 21 before CI validation. It records one `ship-gate-refusal` arrival and returns to Step 3 for reconciliation, inherited-dev checks and refreshed sweep/docs coverage. Bookkeeping-only descendants retain their covered head; callers without the flag retain generic revalidation.
-- `runs gate --fresh-base` reads fresh dev evidence and requires dev to be an ancestor of the validated code head, before accepting a CI override or bookkeeping carry-forward. Stale dev exits 19 and returns to integration within the merge allowance; missing or mismatched evidence exits 20. Scoped MCP fact files go through the same engine decisions. Their nested Actions runs must prove the requested repository, configured workflow, branch and validated head; every paginated job must prove its selected run, repository URL and head. Missing provenance refuses the gate.
-- The freshness check and GitHub's merge request are separate API operations. The request pins the feature head but cannot atomically pin the base. Dev may move in that interval; the post-merge squash capstone remains the detection boundary for that residual race.
-- `bkit runs gate --head=<PR head> --validated=<VALIDATED_HEAD> --month= --fid=` re-checks the relation itself (non-bookkeeping change or non-ancestor → code 17), then runs every check at the validated SHA. `--match-head-commit <PR head>` still pins what merges.
-- The bookkeeping commit merges untested. `lint-staged` formats it at commit, and post-merge `dev` CI (`ship-merge-ci` row) is the backstop.
-- When `dev` requires status checks (classic protection or ruleset), GitHub refuses a head with no run, so Step 9 probes both and validates at the PR head.
 
-**Close Workflow records the merge-CI verdict and publishes on every runtime:**
+**Validated-head carry-forward:**
 
-- The `ship-merge-ci` row (verdict + reason) is written before a red result routes to **Failure Path**. A red merge is recorded, never inferred from a missing close row.
-- Close commit built in a throwaway `.worktrees/_land-{FID}` off `origin/dev` (book's logs copied, ledgers via `bkit ledgers union`) → push `dev`; `dev` moved → rebuilt, pushed again; refused → `ship-close/{FID}` PR, squash subject `[skip ci]`, built on a `ship-close/{FID}` branch an earlier attempt left (its tip merged in, its open PR reused); a PR GitHub refuses to merge stays open for a human, worktree kept.
-- Cleanup runs only after the close record reaches `dev`. The shared landed comparison checks file content, mode and type, and cleanup separately proves index and working-tree state. Dirty, unlanded, changed or unreadable evidence preserves the worktree/ref and reports the reason; a local ref deletion is bound to the inspected tip.
-- The remote feature ref is deleted only at its proved landed tip, through a lease-guarded push, and retained when origin refuses it. This does not block close-record landing or lock release. GitHub's repository-managed automatic branch deletion is a separate setting outside this guarantee.
-- `bkit ledgers union` never carries `.bkit/issues.jsonl`: the `SHIPPED` row is pre-merge, so unioning it into `dev` after a pre-merge failure would mark an unmerged feature shipped.
+- `CODE_HEAD` = the head before the bookkeeping commit.
+- `VALIDATED_HEAD` = `CODE_HEAD` while the PR head adds only bookkeeping to it, else the PR head. CI is checked at `VALIDATED_HEAD`.
 
-**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 14 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
+**Rules for all five phase workflows:**
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
-| 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| List and Defer Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. The orchestrator reports each item and asks nothing (`ship.merge.ask` does not apply). Then `pending --defer` writes one `needs-decision` deferral per item, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
-| 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
-| 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
-| 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
-| 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
-| 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
-| 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
-| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
-| 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
-| 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
-
-**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted. **Merge Question** `Stop` runs `context diff` + `@bkit-debug-abort-handover` to write `ship-handover.md` (with the question, answer, resume line and any `Next step:`), pushes it via `workflows handover --post --push` in its own block with exit 80 and route/message handling, then releases the lock in a separate step and stops with the run `IN_PROGRESS` (never `workflows fail`).
+- **Failed summary:** The run shows a `FAIL` summary word for word as its final message. The **Failure Path** never reaches the closing step's final return, so the summary's `Recommended Next Step` would otherwise not reach a human.
+- **One `git push` per standalone push step:** The permission layer reads the whole command string. A `--force-with-lease` arm that never runs still makes a plain push read as a force-push, and the call is refused.
 
 ### Audits
 
@@ -1304,15 +1211,21 @@ When `.agents/rules.md` `Project Rules` links a local `How to organise work in t
 
 ### `/bkit-auto` — phase-routed dispatch
 
-**Goal:** a phase-routed cloud dispatcher. It sends `{PHASE}` + `{ARG}` from its args to the matching phase skill. It has two top-level steps only, because the stale-run guard and the `bkit:auto` opt-in gate run cloud-side in `bkit-cloud.yml`'s ctx step, not in this file. **`MODE` = CI** (`ship`/`debug`, `{ARG}` = PR number): Step 1 resolves from the PR, Step 2 dispatches; **`MODE` = CI_DEV** (`debug`, `{ARG}` = FID slug — post-merge `dev` CI failure, no open PR): Step 1 sub-step 3 resolves `{FID}` / `{ISSUE_ID}` / `BRANCH` / `HEAD_SHA` from the slug and routes straight to the comment + dispatch; **`MODE` = BRIEF** (`design`/`plan`/`build`, `{ARG}` = issue): Step 1 → Step 2 — human `workflow_dispatch` = opt-in (`bkit-cloud.yml` offers `plan` / `build` only; `design` runs locally); the dispatched skill owns the brief and `status.jsonl` / worktree / FID. The dispatcher holds no worktree and no tracker state beyond a single comment line.
+**Goal:** route a cloud or CI event to the matching phase workflow.
 
-<!-- prettier-ignore -->
-| Step | Notes |
-| --- | --- |
-| 1 — Start Workflow | `bkit repo info --allow-detached` (holds `{BKIT}`, `{OUTBOX_ROOT}`, `{SESSION_DIR}`), then one `bkit runs context --phase={PHASE} --arg={ARG}`: classifies `{PHASE}` → `MODE` (CI-status aliases `success`/`pass` → `ship`, `failure`/`fail` → `debug` let the Cursor dashboard paste `/bkit-auto $CI_STATUS $PR_NUMBER` literally; unknown → exit 3). `MODE` = CI: `gh pr view {ARG}` → branch / head / state (open required, exit 7) / URL; the CI run at that head (exit 8 when none, except for a debug run whose waiting question has been answered); `{FID}` + `{ISSUE_ID}` from the PR-body marker, else the `feat/{FID}` branch (exit 9 when neither parses); `gh` missing → exit 80 → **Failure Path**. `MODE` = CI_DEV: `{ARG}` is the `{FID}` slug itself (allowlist first), `{ISSUE_ID}` = its leading issue segment, `BRANCH` = `dev`, `HEAD_SHA` = `origin/dev`; no PR, no run link. `MODE` = BRIEF: `{ISSUE_ID}` = `{ARG}`. Gate 1 = `bkit steps gate --placeholder=` for the mode's values. The dispatched skill owns FID / `status.jsonl` / worktree. Create a fresh tracker comment header. Stateless: no `status.jsonl`, no `dev` commit. |
-| 2 — Dispatch | `{REF}` = `ref` from `bkit runs context` — the issue reference in a shape the dispatched workflow's own Step 1 parses (`#N` for GitHub, `ABC-123` for Linear / Jira). Route `{PHASE}` → `/bkit-ship {FID} {REF}` / `/bkit-debug {FID} {REF}` / `/bkit-design {REF}` / `/bkit-plan {REF}` / `/bkit-build {REF}`. Invoke via `Skill` (Claude) / `Task` (Cursor); dispatched skill owns its session from there. The regression-gate-verification gate that catches Vercel-ignore / partial-tier demotion lives in `/bkit-ship` Step 2 — Regression Guard (universal — also applies to manual `/bkit-ship` invocations that bypass the workflow). |
+**Steps:** `.bkit/core/workflows/bkit-auto.md` holds the steps and routes. § When to Run says when to use this command.
+
+**Modes:**
+
+- `CI`: ship or debug an open PR, named by its number.
+- `CI_DEV`: ship or debug on `dev` with no open PR, named by the `FID`. A failed `dev` run after a merge arrives this way.
+- `BRIEF`: design, plan or build an issue. The human who starts the `workflow_dispatch` run has opted in by doing so.
+
+**Reasons behind the design:**
 
-**CI-class skip conditions:** one tracker no-op line, then exit 0. Only real failures (missing args, tracker unreachable, malformed state) → Failure Path. Loop bound: `/bkit-debug` enforces `debug.fix` and `debug.soak` `maxAttempts` per run; cloud counts only `dev` dispatches.
+- It has only two top-level steps, because the stale-run guard and the `bkit:auto` opt-in gate run in the `ctx` step of `bkit-cloud.yml`.
+- It holds no worktree and writes no `status.jsonl`. The dispatched workflow owns the `FID`, the worktree and the run state.
+- The check that catches a CI run skipped or cut short by a preview host's ignore rule is in `/bkit-ship` Step 2, so a ship run started by hand gets it too.
 
 ## Documentation Consultation Coverage
 

### .bkit/workflows.md
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index eb5395b40..756468d6e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -11,7 +11,7 @@
 > - This file ships to every project that installs bkit. Describe the current setup and the trade-offs behind it.
 > - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
 > - Subagents are leaves. A subagent never invokes another subagent.
-> - When you change a workflow file (`.bkit/core/workflows/bkit-*.md`), make the matching change here.
+> - A workflow's steps, routes and exit codes live in its workflow file (`.bkit/core/workflows/bkit-*.md`). Change this file with it only when the edit changes something this file states.
 > - The authoring rules for `.bkit/core/workflows/*.md` are in `.bkit/authoring.md`. The explanations behind them stay here.
 
 ## File Layout
@@ -56,7 +56,7 @@ A published build prepares its close report before the push and includes that re
 
 ## When to Run
 
-Choose by the state of the work, never by whether the owner is live (attended or unattended mode). Procedure stays in the command file and in § Per-Phase Workflows.
+Choose by the state of the work, never by whether the owner is live (attended or unattended mode). The procedure is in the workflow file.
 
 - Settled single-PR work defaults to a `change`-shape issue (`.bkit/trackers.md` § Issue shapes) with `### Tasks` blocks and `next:build`, going straight to `/bkit-build`.
 - When 1-3 bounded questions remain before a workflow starts, propose any obvious default (for example, matching an existing sibling setting), ask the owner upfront, wait for the answers if needed, record the decisions in the issue, and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger below applies) instead of `/bkit-design`. Never defer 1-3 minor or obvious defaults to `/bkit-plan`, and do not omit `### Tasks` blocks as a reason to tag `next:plan`.
@@ -246,7 +246,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
-| **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
+| **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. An owner pause is not friction: only its `owner-pause` status row records it. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
 | **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
@@ -660,7 +660,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
-- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose date was cut off is also left out, and one log line names the file and `git fetch --unshallow`. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
@@ -944,111 +944,78 @@ Both paths are idempotent: a re-run skips when the marker is present. The next d
 
 ## Per-Phase Workflows
 
-Each subsection documents a command's behaviour: steps, subagents, artifacts, verdict routing and close. Agent capability and effort are in `.bkit/prompts.md`.
+Each subsection gives a command's goal, its modes and the reasons behind its design, and names the workflow file that holds its steps. Agent capability and effort are in `.bkit/prompts.md`.
 
 ### `/bkit-design` — 12 steps
 
-**Goal:** the design doc only. No plan, no code. It always hard-stops after the summary for human review (do not invoke `/bkit-plan`).
+**Goal:** the design doc only, with no plan and no code. The run always hard-stops after the summary for human review, and never invokes `/bkit-plan`.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Read | Write | Notes |
-| --- | --- | --- | --- | --- |
-| 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktrees.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). Holds `runtimeHeadless` from `runtime assert` as `RUNTIME_HEADLESS` on fresh starts and resumes. `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; uses the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, never offering or recommending a cut of a safeguard, test or observability part, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` as the option text its `Default if unanswered` names; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
-| 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md`, `related-decisions.md` (active `docs/decisions.jsonl` rows) | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
-| 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, `related-decisions.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
-| 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium), sibling-blind. Reviewers write `CRITICAL` and `OPTIONAL` items with `Confidence`, `Evidence` and optional `Location`. `steps finish --step=design-review` validates item shape, writes `reviewFindings` and `round` snapshots, and applies the `reviewVerdict` floor. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
-| 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code before the design locks, and `steps finish --step=design-spike` commits `design-spike.md` at `HEAD` before Step 8 records spike checks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8, because the step informs and never gates. Probe files stay confined to `docs/plans/`. |
-| 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present), `design-review-open.md` | `design-v2-reviewed.md` (versioned draft), `design-review-open.md` | Runs `bkit review open --step=design-review --round=1` to write `design-review-open.md`, records spike-settled `needsValidation` items via `bkit review check --evidence-file=.../design-spike.md` first when `design-spike.md` exists, checks remaining `possible` `CRITICAL` items up to budget (read-only or `bkit:test:file`, harmful-check `owner-pause` when `RUNTIME_HEADLESS` is false, `unsettled` on lock exit 81, timeout, refusal or headless harmful check), refreshes `design-review-open.md` when any check ran, and passes it to `@bkit-design-update`. `@bkit-design-update` skips `rejected` findings while recording their reasons, applies remaining `CRITICAL` items and `OPTIONAL` items by `Decision order`, surfaces unsettled `CRITICAL` items in `Risks & Open Questions`, and sends `OUT OF SCOPE` items to `docs/deferrals.jsonl`. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion. |
-| 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles without the human, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records settled rows via `decisions record --point=design.questions --from-settled`. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A design update that scored PASS or CONCERNS in Step 8 answers a spike FAIL, and claims the spike left unsettled stay concerns; an update that scored FAIL leaves the failure. |
-| 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
-| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
-
-**Hard stop in Step 12 caution block:** "Design requires human review. Do not invoke `/bkit-plan`."
-
-**Step 11 contract:** the organised design's `Suggested Plans` is the suggestion; a workstream is never a filed unit. Step 11 copies the plan list onto the parent issue as an advisory comment (`NEVER auto-trigger`). It does not file issues. `/bkit-plan` Step 1 parses `**Parent design:**` and `**Workstreams:**` when a human has put those markers on an issue body (a plan issue); absent → the design made on the same issue, which plan shares the FID with (`bkit fids find` resolves it); neither → standalone plan. `/bkit-build` Step 1 honours blocker edges a human has set.
+**Steps:** `.bkit/core/workflows/bkit-design.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-### `/bkit-plan` — 8 steps
+**Modes:** The Step 3 interview runs by default. `grill=false` in the session prompt skips it, and `grill=true` runs it even when `bkit.workflows.design.grill.ask` is false. A headless run asks nothing and records its answers as assumptions.
 
-**Goal:** a plan at `docs/plans/{YYYYMM}/{FID}-plan.md` (canonical bucket; `{YYYYMM}` = creation month). No code, no execution. It always hard-stops after the summary for human review.
+**Grill:**
 
-**Draft formatting in review:** Complete draft `tests plan-check` output containing only `format` / `stray` problems and no existence findings goes to the existing scope review as CRITICAL plan-edit findings. The existing plan-update pass reads the check log with the review critiques and corrects formatting while preserving the intended tasks and tests. Other draft findings retain the single generator correction and failure route. The reviewed plan and owner-answer updates must pass the full check with `--existence=refuse`; their existing single corrective update and failure routes still apply. Review round limits, test execution and other gates are unchanged.
+- The orchestrator interviews the human about the open decisions before any design work starts, and looks up facts itself.
+- The method is adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling).
+- The design starts from the draft acceptance scenario that ends the interview. The plan reads the design, never the draft.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). Set label `bkit:plan`, `In Progress`. `bkit fids design --description-file --prompt-file` → `PARENT_FID`, `PARENT_YYYYMM`, `PARENT_PATH` and `PARENT_PROMOTED` from a `**Parent design:**` link, **else** the feature's own `{FID}-design.md` or highest unpromoted `logs/{FID}/design-v{N}-*.md` draft (a failed design run on the same issue, labelled `(unpromoted draft)` in the Step 1 comment); **else** empty (standalone plan run on issue input alone; a change-shape issue, `.bkit/trackers.md` § Issue shapes, then supplies the Acceptance Scenario). Its `auditPaths` = every `docs/audits/{YYYYMM}/*.md` path the description and prompt name → `AUDIT_PATHS` (a named path that is not a file → exit 7 → Failure Path). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` on `feat/{FID}` (dependencies installed, install failure → **Failure Path**). Holds `runtimeHeadless` from `runtime assert` as `RUNTIME_HEADLESS` on fresh starts and resumes. `bkit workflows input` writes `plan-input-{RUN}.md` = session prompt + issue text. **If** `PARENT_FID` set → also the parent design (`--design="{PARENT_PATH}"`, missing file → Failure Path). **If** `AUDIT_PATHS` set → each report in order (`--audit`, missing file → Failure Path). Standalone plans with neither skip both appends. Superseded plan goes to Step 3 only. |
-| 3 — Generate Plan | `@bkit-plan-generate` | Reads `docs/templates/bkit-plan.md` (canonical plan template), `plan-input-{RUN}.md`, superseded `{YYYYMM}/{FID}-plan.md` (if any). Superseded plan = context only, never a constraint; supplied here only — not via `plan-input-{RUN}.md`, which the Step 5 reviewers + summary also read. Audit reports in `plan-input-{RUN}.md`: **If** the input names which findings → the plan covers only those; the rest of each report is context only, not backlog. Writes `plan-v1-draft.md`: tasks in groups of task blocks (within the `bkit.workflows.plan.tasks` caps Step 1 holds from `repo info` and passes in Context, build order). Draft still holding `PENDING` (turn cap) → a fresh `@bkit-plan-generate` fills only the `PENDING` sections and empty groups. Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-generate-check.md`: formatting-only findings go through review and plan-update as described above; other exit 1 findings (a `ledger` finding is a `**Ledger rows:**` key with no row, or no filled line) get one targeted generator correction with the same invocation id, then the check repeats; a second exit 1 → Failure Path. The invocation id is issued with `--agent=bkit-plan-generate`, so the generator's decision and deferral rows carry it as their writer. |
-| 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
-| 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | Review round on `plan-v1-draft.md` (round 1) or `plan-v2-reviewed.md` (round 2). On round 2, `bkit review open --step=plan-review --round=1` writes `plan-review-open.md` and adds it to all three reviewers' `Read:` lists so they re-read the whole updated plan with open findings carried over. Reviewers write `CRITICAL` and `OPTIONAL` items with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior`. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL); the scope check owns template checks. `steps finish --step=plan-review` validates item shape, writes `reviewFindings` and `round` snapshots, and applies the `reviewVerdict` floor. Worst verdict FAIL with `Redesign: true` or `REVIEW_ROUND = 2` → **Failure Path** directly without checks. Any other FAIL → Step 6, then one bounded re-review (`counters route --max=2`). |
-| 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. Runs `bkit review open --step=plan-review --round={APPLY_ROUND}` to write `plan-review-open.md`, checks each `possible` `CRITICAL` item in `needsValidation` up to budget via `bkit review check` (read-only or `bkit:test:file`, harmful-check `owner-pause` when `RUNTIME_HEADLESS` is false, `unsettled` on lock exit 81, timeout, refusal or headless harmful check), refreshes `plan-review-open.md` when any check ran, and passes it to `@bkit-plan-update` for both apply rounds. `@bkit-plan-update` skips `rejected` findings while recording their reasons, applies remaining items, surfaces unsettled `CRITICAL` items in `Open Questions & Assumptions`, sends `OUT OF SCOPE` items to `Out of Scope` `Exempt` rows and `docs/deferrals.jsonl`, writes added or changed decisions to `docs/decisions.jsonl`, and preserves every task's `DONE WHEN` field. Round 1 writes `plan-v2-reviewed.md`; round 2 edits `plan-v2-reviewed.md` in place. Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md`, exit 1 → one corrective pass on only the named lines, second exit 1 → Failure Path. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles without the human, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records settled rows via `decisions record --point=plan.questions --from-settled`. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
-| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+**Suggested plans:** Step 11 copies the design's `Suggested Plans` onto the parent issue as an advisory comment. A workstream is never filed as an issue.
+
+### `/bkit-plan` — 8 steps
+
+**Goal:** a plan at `docs/plans/{YYYYMM}/{FID}-plan.md` (`{YYYYMM}` = creation month), with no code and no execution. The run always hard-stops after the summary for human review, and never invokes `/bkit-build`.
+
+**Steps:** `.bkit/core/workflows/bkit-plan.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
+**Modes:** A plan builds on a parent design, on named audit reports, on both, or on the issue alone (a standalone plan).
 
 ### `/bkit-build` — 16 steps
 
-**Goal:** implementation and PR creation. CI takes over once the PR exists. The workflow stops on PR creation; there is no human gate within build itself.
+**Goal:** the implementation, and an open PR with a CI run started on it. The workflow stops there, and CI takes over.
 
-**Publish resolution:** `bkit status route` resolves `PUBLISH` from the `publish=true|false` session token, else from `package.json` `bkit.workflows.build.publish`: a local run reads `local`, any other run reads `remote`, and both default to `true`. `remote` accepts only `true`, so `false` there prints the advisory `bkit-build-publish-remote` and resolves `true`. A token `false` on a run that is not local is coerced to `true` with a warning. `PUBLISH` = false holds the run: no branch push, no PR, no CI and no docs sync. The worktree and branch stay, the lock is released, and the close writes `ending: held` and `publish: false`. The issue moves to `In review` with the "built locally, not published" comment, and the summary reads `Publish: held` and `Docs: not synced`. `/bkit-ship <ref>` lands a held build.
+**Steps:** `.bkit/core/workflows/bkit-build.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Build never reads the CI conclusion (by design):** the Step 16 CI-Dispatch Gate proves only that a run started (`bkit runs dispatch`). `/bkit-ship` owns the result (`bkit runs gate` refuses to merge on red). A red PR → `/bkit-debug` (manual, or auto-routed by `bkit-cloud.yml`). Waiting in build would add the full CI duration to every run and race the cloud auto-router on the same branch. The final message says so.
+**Modes:**
 
-**Group loop (Steps 7-9):** build works from one file, `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook): groups within the `bkit.workflows.plan.tasks` caps (§ Test-first). One pass of Steps 7-9 per group, in group order; `bkit context brief --next` picks the first group with a task neither ticked nor logged `DONE`, so a resumed run starts where the last one stopped. `VERIFY_ATTEMPT` is derived per group (`bkit counters derive --group={GROUP}`), so each group starts at 1. Between groups the unit gate runs (§ Group gate). Only verify ticks tasks; the execute log's `DONE` lines are the handover between Steps 7 and 8.
+- **Input:** A plan in task-block form is built as it is. A plan without task markers, or one older than an issue comment, is converted first, and the newer text wins. With no plan, the issue or the session prompt is converted into one.
+- **Published or held:** A published run ends with a PR. A held run ends before the push (**Publish resolution**).
+- **Attended or headless:** § Ask points says which questions reach the owner, and what a run does when nobody can answer.
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
-| 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty) and emits `sensitiveChanges` and `sensitiveConfirmed`; when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. When `sensitiveChanges` is non-empty and `sensitiveConfirmed` is false, Step 4 `PLAN_REVIEW` lists those exact changes as owner-only (`Recommended: none — only you can approve a sensitive-file change`) even when `build.plan.ask` is false or headless, and an owner `Accept` carries `approvedSensitive` (`bkit decisions answers`) into Steps 7, 8, 9, 10, and 14 across resumes. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
-| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
-| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. Briefs supply Skills to read; workers read files and log SKILL — read:. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. Production group reviews stay full; disabled candidate observations cannot tick tasks or complete production verification, keep retained evidence at its actual source revision, and persist any pending full review so `status resume` restarts full within the existing attempt allowance until a matching completed full report clears it. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. The post-fix route measures source and plan edits from the preceding step's base, so intermediate commits count, and a missing baseline or failed comparison exits 2 even when `Fixed` is 0. A completed matching repair outranks an older `Gate rerun` for the same group and both answer paths, and a later check starts a new round. Only the tests loop pauses early on a `stuck` or `worse` trend, and only with `ask` on; with `ask` off it goes on to a raised fix round. `repeatLine` is empty or `Repeat tests: {names}`, and a resume returns it unchanged. `bkit decisions route` is the only allowance grant. Holistic remediation reads the newest brief (`build-brief-{group}-{n}.md`, highest `{n}`) of each group a gap names, when present. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. Production holistic reviews stay full with unchanged gate ordering; disabled candidate observations stay observational and resume any pending full review within `build.holistic.maxAttempts` and § Decision Pause until a matching completed full report clears it. |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
-| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
-| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` and `REPEAT_LINE` through a resume-only `loops next --loop=tests` read. Reads the committed `run-tests-{TEST_ATTEMPT}.md` and prior diagnose/remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. |
-| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` through a resume-only `loops next --loop=tests` read. Gets `Invocation` and `Approved sensitive files` (the plan's ticked `Sensitive-file changes`, any owner `PLAN_REVIEW` `approvedSensitive`, plus `Fix now` `Sensitive files` entries answered by the owner, or by the manager carrying out an earlier owner decision, from `build-decision-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions route --rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). The build summary reports skills given and read by group. |
-| 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
-
-**Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
+**Publish resolution:** `bkit status route` resolves `PUBLISH` from the `publish=true|false` session token, else from `package.json` `bkit.workflows.build.publish`: a local run reads `local`, any other run reads `remote`, and both default to `true`. `remote` accepts only `true`, so `false` there prints the advisory `bkit-build-publish-remote` and resolves `true`. A token `false` on a run that is not local is coerced to `true` with a warning. `PUBLISH` = false holds the run: no branch push, no PR, no CI and no docs sync. The worktree and branch stay, the lock is released, and the close writes `ending: held` and `publish: false`. The issue moves to `In review` with the "built locally, not published" comment, and the summary reads `Publish: held` and `Docs: not synced`. `/bkit-ship <ref>` lands a held build.
+
+**Reasons behind the design:**
+
+- Build proves only that a CI run started, and never reads its conclusion. Waiting would add the full CI time to every run and race the cloud auto-router on the same branch. `/bkit-ship` owns the result, and a red PR goes to `/bkit-debug`.
+- Build looks for an open PR before its first push, because a push into one starts CI and the cloud auto-router on a branch that build is still writing.
+- Only `@bkit-build-plan-convert` reads `build-input-{RUN}.md`, because that file repeats the whole plan. It stays as the record of what the run was given. Every other build agent reads the plan or its group's brief.
+- `@bkit-build-plan-tasks` does not tick the plan. Ticking each task after the code is done is a known cause of time-outs, and the verify step covers the recovery.
+- The test log is committed as `.md`, because `*.log` is gitignored. The committed copy survives the worktree.
+- Build runs local test tiers only. The `@live` tier needs a deployed URL, so `bkit-tests-live` runs it after the merge, and `/bkit-debug` reproduces it on demand. Build records no `testsLiveSkipped`, because the tier is outside its scope rather than skipped.
+- A repo that gates unit branch coverage puts `test:coverage:unit` in `bkit:lane:unit`. The local gate and the CI unit lane then share one script and one threshold, and a coverage regression fails in the worktree instead of on the PR.
+- The migration scan matches any `migrations/` or `migrate/` folder, which covers Supabase, Prisma, Drizzle and Rails.
+- A forced build changes the PR title and then pushes a new commit, never an amended one. The commit's `synchronize` event starts the run that reads the new title.
+- The PR title is passed in a file, so that it never goes through a shell command. The PR's base is read back after creation, to catch a repo whose default base is `main`.
 
 #### Decision Pause
 
-One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step {n} (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step of the order (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, when a goal decided, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
-
-- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. A lone rerun answer after the latest counts, before any naming `build-decision` row, also restores the gate rerun from pre-answer counts. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
-- **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
-- **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or a `From: verify` pause with no `Verify attempt:` line, or a `From: holistic` pause with no `Holistic attempt:` line, or a plan review (`From: plan` or `Question: PLAN_REVIEW`) whose `Plan` header names a file it cannot read, one outside the checkout or a plan other than the run's, whose question does not list exactly the plan's unticked `Sensitive-file changes` with `Recommended: none — {why}`, or which holds a `Sensitive-file changes:` label after its first option line, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (every form passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Exception: a plan review's answer still counts when the only problem is that the plan on disk differs from the question, but that `Accept` then approves no sensitive-file change. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`PLAN_REVIEW|VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN|CHECK_HARM|UNSETTLED`), `From` (`plan` / `verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` (verify), `Holistic attempt` (holistic) or `Test attempt` (tests), `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
-- **Who asks:**
-  - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run hands over at step 7 with `bkit:question` and stays `IN_PROGRESS`, never taking the Failure Path (§ Ask points). In a session, `--by=worker` never answers a `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` or `CHANGED_TESTS` pause: the command writes nothing and exits 4 with every undecided question. The owner answers them, except that a manager may accept an `UNPROVEN` item with a live proof (`workflow:build.test-proof-equivalent`). The `PLAN_REVIEW` of a plan with unconfirmed sensitive-file changes is also the owner's alone, in a session and headless.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). When `unproven` is non-empty, the summary step automatically runs `bkit tests replay` against each originating task's isolated pre-fix `groupStartSha`, invokes `@bkit-build-test-proof` once on the fenced `build-unproven-evidence-{RUN}.md` packet, commits verified `test-proof` rows (`bkit tests replay --apply`) and artifacts (`steps finish --step=build-test-proof`), and re-runs `bkit tests green` so `red-replayed` tests clear automatically with no `TEST EXCEPTION`. Any remaining `unproven` tests enter one pause, `Question: UNPROVEN`, one item per test titled `Task {N} — {test} :: {testName}`, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Attended `UNPROVEN` pauses skip `decisions apply --by=worker` (`build.verify.ask: false` never auto-stamps them). In an active bound managed run, `decisions apply --by=manager` closes live hash-matched `history-equivalent` items under conditional Group 2 `workflow:build.test-proof-equivalent` (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)`, no `TEST EXCEPTION`, skipped by `/bkit-ship`), while waivers, unprovable or drifted items, and standalone runs remain owner-only (`workflow:build.test-exception`, `TEST EXCEPTION`). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
-- **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
-- **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `worker`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `worker`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 9 in holistic mode, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
-- **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|challenge|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `challenge`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify`, `build-group-gate` or `build-plan-gaps-remediate`, at Step 9 in holistic mode (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic`, `build-holistic-gate` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
-- **Fixer reads the answer:** Step 9 (`@bkit-build-plan-gaps-remediate`, for a group or in holistic mode) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
-- **Stop:** the owner says stop, or a headless run hits an open question → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_HANDOVER_SHOW` and the decision file, ending with the resume line) → `workflows handover --post --question` (comment posted, `bkit:question` added, `review` state on Linear/Jira, `--push` only when `PUBLISH` is true; on a headless re-stop at the same open question, skips `@bkit-debug-abort-handover` and passes `--no-comment`) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` clears `bkit:question` at Step 1 and resumes at the open decision file (following a recorded authorized answer, asking again in a live session, or stopping again headless). The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
+Every build question goes through one mechanism. § Decision Pause in `.bkit/core/workflows/bkit-build.md` holds its steps: the items, who is asked, how each answer is applied, and the handover.
+
+- **Record:** The orchestrator writes the questions to `build-decision-{RUN}-{K}.md`. The engine writes every answer as a `decision-answer` row in `status.jsonl`, so a line in the file never counts as an answer. Only a file from a run whose `workflow-started` row has no `decisionLayout` field keeps its own answer lines.
+- **Routes:** `bkit decisions route` settles an answered pause and prints the step to go to. `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts` is the one table of routes.
+- **Who asks:** The orchestrator asks, never a subagent, because a subagent cannot reach the human.
+- **Red gate:** After a red gate, the pause first re-runs the failing tests on the base commit. Failures that are also red there keep any fix round from turning the gate green, so the pause can recommend `Stop` or `Decide` over another round.
+- **Owner's words:** The fixing agents read the decision file and its answer rows themselves, never a paraphrase in their `Context`.
+- **Repair by hand:** Use these facts when a pause file is broken:
+  - Within the same run, moving the pause file away makes the resume follow the step rows. The step that raised the pause writes it again under the same number.
+  - `bkit decisions counts` needs the pause's own count flags on every re-run, because the last row wins and a flag left out drops what it wrote.
+  - After a **Failure Path**, the next `/bkit-build` starts a new run, which never reads this run's pause file.
 
 #### Ask points
 
 Every point where a run can ask the owner has two settings under `package.json` `bkit.workflows.<workflow>.<point>`: `ask` (true: stop and ask; false: carry on with the recommendation) and a hard limit. `build.plan` has `ask` only. Install fills missing keys with the defaults below and keeps a value already set; a bad value falls back to its default with the advisory `bkit-ask-settings-invalid` (`bkit check`).
 
-A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting. Plan lists it under `Sensitive-file changes`, which either the owner's `Breaking Changes confirmed` tick or an owner-answered `PLAN_REVIEW` `Accept` explicitly listing those changes approves across Steps 7, 8, 9, 10, and 14 (including across resumes; non-owner, generic, unlisted, or widened claims stay blocked). Build logs an unnamed change `BLOCKED` and asks at the Decision Pause with no recommendation (`TESTS_LOOP` writes one item per `BLOCKED` sensitive-file entry from the latest `build-failure-remediate-*-log.md` and routes `Fix now` to Step 14), and its task, gap-fix and Step 14 subagents also read any older decision file holding an owner `PLAN_REVIEW` or `Fix now` on such a question. Debug asks `**Q1 — Sensitive file:**` before remediating, and before `steps finish` when a soak round logs an unresolved `Sensitive files: {file} not approved` block (`Approve` re-runs that round, while `Stop` or `runtimeHeadless` = true hands over resuming at Step 8 before any soak row is written). An approval covers only the changes named in the question, and Step 8 clears it on entry. Only `Stop` or `runtimeHeadless` = true ends debug with a handover, and any other reply asks again. Reproduce never edits a sensitive file and logs a block instead.
+A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no setting, and only the changes named in the approved question are approved. Plan lists such changes under `Sensitive-file changes`. The owner's `Breaking Changes confirmed` tick, or an owner `Accept` on a `PLAN_REVIEW` that lists them, approves them for the whole build, resumes included. Build logs an unnamed change `BLOCKED` and asks at the Decision Pause with no recommendation; for a `TESTS_LOOP` pause, the items come from the latest `build-failure-remediate-*-log.md`. Debug asks `**Q1 — Sensitive file:**` before it remediates, and again when a soak round logs such a block.
 
 <!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
@@ -1063,40 +1030,29 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 | `debug.soak` | `{ "ask": false, "maxAttempts": 3 }` | Soak rows in the active run | `Q1 — Soak: …` before the first and each further soak attempt, only when `trend` is `stuck` or `worse` |
 | `ship.merge` | `{ "ask": false, "maxAttempts": 3 }` | Failed arrivals at Step 10: gate refusals plus failed merges | `Q1 — Merge: …` when the allowance is used up on a refusal |
 
-- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
-- **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
-- **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Of these rows, only assumed accepts, assumed grill answers and answers by the manager hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows that name a decision file are one choice when workflow, file and `q` match, and the latest row is listed, so a `--fix-task` copy of a headless Fix now lists once. Other rows are one choice when workflow, point, artifact, `q`, question and `chose` match. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **A used-up limit asks:** With `ask` true and a live session, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path. A used-up `debug.fix` limit goes to `SOAK` first.
+  - A go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) gives that loop alone one more full allowance of `maxAttempts`, and for verify that group alone. The limit becomes `maxAttempts x (1 + grants)`. A question never resets a count, and the run asks again once the new allowance is used up.
+  - `bkit decisions route` grants the allowance in build, and `bkit counters grant` grants it in debug and ship.
+  - With `ask` false or headless, the run takes the option the question recommends. A recommended `Stop` ends the run with a handover and settles nothing: a resume in a live session asks the stopped question even with `ask` false, and a headless resume stops again.
+  - `build.challenge` never fails at its limit. The last round's fixes are not challenged again.
+- **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`, and the run reads that copy. A point with no copy is read from `package.json`. `steps finish` refuses a step commit that changes `bkit.workflows` or `bkit.testing.maxLoadPerCore`, so a step cannot change the run's limits.
+- **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point.
+- **Recorded and shown:** Every choice taken without the owner is written once as a `decision-answer` row with its `point`, by `bkit decisions apply` or `bkit decisions record`, never by hand. All five workflow summaries list these rows in `## Decisions Taken Without You`, right after `## Verdict`, and ship adds the rows of the feature's earlier runs. Of these rows, only assumed accepts, assumed grill answers and answers by the manager hold the verdict at CONCERNS. A plain "continue" with nothing to choose is not listed.
 - **Open questions and who is there:** Separate whether the run can go on (a recommendation exists and `ask` is false) from who is there to answer an open question (a hard blocker, owner-reserved choice, or recommended `Stop`).
   - **Live session:** asks the owner in session and waits; `Stop` hands over `IN_PROGRESS` with `bkit:question`.
   - **Active managed run:** routes Group 2 points to the manager and escalates Group 4 points to the owner (§ Managed-run ask-point authority).
   - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
   - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
-- **Progress report:** `bkit counters progress --check=<step> --fix=<step>`, or `--loop=<loop>` before a fix round (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
-
-  <!-- prettier-ignore -->
-  | Field | Source |
-  | --- | --- |
-  | `counts` (`5 → 2`) | `failures` on each check row |
-  | `codeChanged` | `git diff` of source (plan logs and ledgers excluded) between the `parentSha` of the compared same-scope pair; `null` when git cannot compare. For a build verify or holistic check whose failures fell with no source change, an edit to the run's plan file also counts, ticked boxes aside |
-  | `gateCounts` | each round's gate failing tests (`build-group-gate-{GROUP}` for the verify loop, `build-holistic-gate` for the holistic loop), added to `counts`; a round whose gate did not run (verify `CONCERNS` or `FAIL`, so no gate ran) reads `?`, never `0`, and keeps its verify count; a round is clean only when its gate also counted 0, so once the gate ran in any round a clean verify with no gate row is not clean |
-  | `minutesPerRound` | check-row timestamps |
-  | `trend` | Compares the earliest round with the last round's `scope` against the last round. `unknown` = a compared count is missing, or no earlier round shares the last round's `scope` and gate state (the gate ran in only some of the rounds); `worse` = count rose; `closing` = count fell and code changed; `stuck` = otherwise; `first-round` = one check row |
-  | `trendLine` | One plain sentence with the compared counts and the reason for the trend; every loop question states it instead of a fixed claim |
-  | `recommend` | `try-again` when `closing`, else `stop`; `null` on `first-round` and `unknown` |
-  | `rowTrend` | `--loop` only: `trend` as the fix step records it; `null` on the first round |
-  | `repeatTests` | `--loop` only: the tests failing now that also failed in an earlier round |
-  | `alreadyRaised` | `--loop` only: `true` when an earlier round of this loop ran at the raised tier |
-  | `tier`, `agent` | `--loop` only: `normal` or `raised`, and the agent to run for it (Fix-loop tier raising, below) |
-
-- **Fix-loop tier raising and trend recording:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` run `bkit counters progress --loop=<loop>` (and `build.challenge` persists `challenge-merge` `trend`). On ordinary rounds after the first, the engine chooses `tier` anew (`raised` when `trend` is `stuck` or `worse`, or `repeatTests` is non-empty; `normal` on `closing` or `unknown` with no repeat, even after a raised round). Only an owner-granted round after the limit inherits a prior raise (`alreadyRaised`). Only the fixer (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`) or diagnoser (`bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`) dispatches its `-raised` twin; checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups (`Challenge round R findings`, tagged `--tier=normal` with `--trend={CHALLENGE_TREND}` only on challenge fix groups) stay normal. Each fix step's `steps finish` records `trend`, `tier`, `model` and `effort` on its `step-done` row.
-- **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. On `build.tests` and `debug.fix`, when `trend` is `stuck` or `worse` while fix rounds remain (and not all failures are pre-existing on `build.tests`), `Try again` runs at the raised tier and is recommended (with `ask: false`, the loop continues to the raised fix round without pausing). Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` when `ask: true` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
-- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow (`design`, `plan`, `build`, `debug`, `ship`) carries an explicit `escalate` block `{ "ask": true, "maxEscalate": 3 }` seeded by `bkit install` and `bkit upgrade`.
-  - Runtime reads are strict with no hidden fallback default. `bkit check` raises `bkit-escalate-settings-invalid` on invalid values, and `workflows start` freezes a valid setting into `workflow-started.limits["<workflow>.escalate"]`.
-  - `bkit counters escalate --file= --workflow=` counts distinct `episode` ids across active-run `directed-fix` rows with `by: manager` (excluding `by: owner`), exiting 0 when below the effective limit, 1 at the cap (`route: "ask-owner"` with `question` and `grantCommand` when `ask` is true and not headless, else `route: "fail"`), 3 on missing or malformed status rows (including missing `episode`), and 5 when the `escalate` setting is missing or invalid.
-  - `bkit counters grant --point=<workflow>.escalate` always enforces owner-only authorization regardless of `ask`: it requires an `owner-answer` row (`by: owner` or omitted, never `by: manager`) strictly after an `owner-pause` row with `reason: escalate` and strictly after any prior `allowance-granted` row for `<workflow>.escalate`. Each grant adds one allowance (raising `maxEscalate: 0` to 1).
-  - In a managed run (`<git-common-dir>/bkit-outbox/manage/*/active` present), `bkit workflows fail` scrubs error and stderr files in place and checks the cap before modifying `status.jsonl` or tearing down the lock and session folder unless `--escalate-declined` is passed. It exits 8 with `handoff: "manager"` while episodes remain or `handoff: "owner"` at the cap when `ask` is true, and exits 17 when the `escalate` setting is missing or invalid. Unmanaged runs and pre-lock failures skip the hand-off check.
+- **Loop question:** `Q1` of a pause at a fix loop. The engine words it so that "yes" accepts the recommendation, and the items are numbered from `Q2`. Its `## Progress` block comes from `bkit counters progress`, which counts from `status.jsonl` and git, so no agent judges progress. Only rounds that ran the same tests are compared, and a gate that did not run reads `?`, never `0`. `bkit counters progress --help` names each field.
+- **Fix-loop tier raising:** Before every fix round after the first, `build.verify`, `build.holistic`, `build.tests` and `debug.fix` take their tier from `bkit counters progress --loop=<loop>`.
+  - The tier is `raised` when `trend` is `stuck` or `worse`, or when a failing test repeats. Otherwise it is `normal`, even after a raised round. Only an owner-granted round after the limit keeps an earlier raise.
+  - Only the fixer (`bkit-build-plan-gaps-remediate`) and the diagnoser (`bkit-debug-failure-diagnose`) have a `-raised` twin. Checkers, `bkit-debug-failure-remediate`, `debug.soak` and `build.challenge` fix groups stay normal.
+  - Each fix step's `step-done` row records `trend`, `tier`, `model` and `effort`.
+- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow carries an `escalate` block, `{ "ask": true, "maxEscalate": 3 }`, seeded by `bkit install` and `bkit upgrade`. It limits how often a manager may unstick one run.
+  - Reads have no fallback default. `bkit check` raises `bkit-escalate-settings-invalid` on an invalid value, and `workflows start` freezes a valid one into the run's `limits`.
+  - In a managed run, `bkit workflows fail` hands a failure to the manager while episodes remain, and to the owner at the cap when `ask` is true. `--escalate-declined` skips that hand-off, and an unmanaged run never has one.
+  - `bkit counters escalate` counts the episodes. `bkit counters grant --point=<workflow>.escalate` adds one allowance, and only an answer from the owner, never from the manager, permits it, whatever `ask` says.
 
 #### Managed-run ask-point authority
 
@@ -1184,108 +1140,59 @@ Local landing follows ship's list-and-defer route: before it lands it runs `bkit
 
 ### `/bkit-debug` — 11 steps
 
-**Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
-
-**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Step 2 records `runtime row` + `runtime assert` right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references (exit 8 or 82) route `RUNTIME_HEADLESS` = true or owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never the Failure Path), and in a live session ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, writing the answer to `{SESSION_DIR}/owner-answer.md` and parsing again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
+**Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch.
 
-**Selected CI loop:** Step 3 passes saved `--ci-run` / `--ci-url`, records `source: ci` and `ciGeneration`, and does not run a local discovery gate until a matching-generation DONE remediation or soak row exists. Local rounds keep their clamp records; CI evidence rounds have no local clamp. The CI evidence round's `failures` is the selected run's failed job count when `runs locate` read the jobs (capstone left out), else unknown. Step 4 requires freshly checked complete selected-run logs with the matching identity receipt; partial or unavailable evidence stops diagnosis. `[repro]` routes to Step 5 once per generation: YES proceeds directly to Diagnose or Soak; NO blocks resolution. Steps 5-8 carry the selected identity and stamp their rows with `ciGeneration`. At close, every branch, including `main` without a PR, requires the configured gate and selected workflow to pass at the exact head held from the final successful push or dispatch. A missing pushed head stops before success. Original and verifying run links stay separate in the comment and final report. A red, skipped, cancelled, absent or unavailable verification blocks success.
+**Steps:** `.bkit/core/workflows/bkit-debug.md` holds the steps, routes and artifacts. § When to Run says when to use this command.
 
-**Evidence round contract:** `tests run` writes a CI artifact with `Verdict: FAIL`, `Source: ci`, repository, workflow, run, attempt, commit, URL and generation. Its row has `source: ci`, `scope: ci:<runId>`, and null gate and exit code; its failure count is the run's failed job count when `runs locate` read the jobs, else null; it explicitly says the local gate did not run. `steps finish` checks this artifact against the active selection instead of demanding a local clamp record. `status route` returns `ciRun`, `ciGeneration`, `ciFixDone` and `ciReproduced`; only DONE rows for the current generation count. The reproduction row persists the report's `Reproduced` value as `reproduced`. After a matching fix, ordered declared gates cover known failed tiers first, retain the normal fallback order, and honor `[live=off]`. The configured workflow selector remains `package.json` `bkit.testing.ciWorkflow`; selecting another workflow adds its final proof rather than replacing the configured gate.
+**Modes:**
 
-**Mode detection (Step 1):** `bkit prs probe` (any base): open PR → `PUSH_MODE` = PR, else LOCAL (exit 80 → `list_pull_requests`); Step 11 re-probes and re-records it, so labels and the ` bkit [verbose ci]` suffix on the close follow a PR opened or closed mid-run; one `bkit status route --workflow=debug --fid= --month= --prompt-file={SESSION_DIR}/prompt.md` prints `debugAttempt` (which debug run this is; a resume keeps its number), `debugMode`, `budget` (remaining/total active-run fix and soak attempts, e.g. `2/2 fix, 2/2 soak`), `repro` and `gates`. `debugMode` (NORMAL | SOAK), first match wins: `[soak]` in session prompt → SOAK; the newest run still `IN_PROGRESS` (a resume) is already in SOAK — `debug-failure-soak` rows, or `debugMode` SOAK in its `workflow-meta` (a Step 3 escalation) → SOAK; the open run already spent its fix limit (`debug-failure-remediate` rows in that open run >= its active fix limit) → SOAK; else NORMAL. A finished run's mode, attempt counts, frozen limits and grants never carry into a later run; a resumed open run keeps its own active-run counts, frozen `workflow-started.limits` and active-run `allowance-granted` rows. `repro` = `[repro]` in session prompt; `gates` = debug's candidates, the live one dropped on `[live=off]` in session prompt. The issue body is not read for markers. A cause that cannot be localised → SOAK is judged by the Step-6 diagnose `Mode: SOAK`, not here.
+- **Evidence:** A selected red CI run supplies the first failure. Without one, debug runs the local tests to find it.
+- **Fix loop:** `NORMAL` diagnoses the cause and then remediates it. `SOAK` keeps one accumulating context that adds instrumentation or applies a fix in each round. The diagnose agent recommends `SOAK`, and the orchestrator makes the switch. No observe-only mode exists.
+- **Prompt markers:** `[repro]` asks for a failing test before the fix, even when CI already supplies the failure. `[soak]` starts in `SOAK`, and `[live=off]` drops the live test tier. Debug reads these markers from the session prompt only, never from the issue body.
 
-**Ladder + cutover:** `NORMAL` (diagnose + remediate) and `SOAK` (accumulating-context instrument-or-fix). No observe mode exists; `[DEBUG-OBSERVE]` appears only in the soak agent loop. SOAK entry: invocation start (a resumed open run already soaking or having spent its fix limit, or `[soak]`); mid-run Step-6 `Mode: SOAK` (`Verdict` != PASS); `FIX_ATTEMPT` over `debug.fix.maxAttempts` — final SOAK escalation before handover. `bkit status meta --debug-mode=SOAK` records the switch; `SOAK_ATTEMPT` counts soak rows in the active run against `debug.soak.maxAttempts` — a question never resets a count within a run, and each new run starts fresh (default worst case without asking: 2 fix + 2 soak attempts per run). With `debug.fix.ask` / `debug.soak.ask` true and not headless, the Loop Question asks before a further attempt only when `trend` is `stuck` or `worse` (`Try again` / `Stop`; Stop → handover, run stays `IN_PROGRESS`). Used-up soak attempts with `debug.soak.ask` true in a session → the Loop Question too; `Try again` grants one more allowance of soak attempts (§ Ask points). SOAK is terminal: the switch is one-way. Soak loops on whatever Run Tests fails on (live or mocked). Diagnose recommends; the orchestrator decides.
+**Reasons behind the design:**
 
-**Test round identity:** Step 3 derives `NORMAL_ATTEMPT` with `counters derive --position=next` before running tests and uses it for both the test-run row and completion. `DEBUG_ATTEMPT` remains the workflow run number and names its context artifacts. Every executed local gate emits `source: local`; its clamp record uses `NORMAL_ATTEMPT`.
-
-**Verification provenance:** The additional selected-workflow gate accepts only runs whose repository and head repository match the saved repository, whose branch and commit match the verification target, and whose event matches `--event` when supplied. A missing head-repository identity or a fork result cannot establish success.
-
-**Local discovery loop:** Step 3 Run Tests (head; iter 1 = reproduce) → FAIL with budget → Step 4 Fetch Context → fix step (`NORMAL` → Diagnose 6 + Remediate 7; `SOAK` → Soak 8) → loop Step 3. PASS after fix → Push 9 → Summary 10 → Close 11; PASS no fix → can't-reproduce → Summary (CONCERNS); with `REPRO` → Fetch Context 4 → Reproduce 5: reproduced → test committed → loop Step 3 (records the red; a PASS there with no fix → Summary (CONCERNS)); not reproduced → test changes removed → Summary (CONCERNS). Soak loops only on a failing Run Tests, never a green suite. Reproduce run spends one `NORMAL_ATTEMPT`. Fix attempts used up → SOAK; soak attempts used up → Loop Question. Close asserts no `[DEBUG-OBSERVE]` survives debug diff (no-leak) before CI push.
-
-**Live tier (Step 3):** appends the declared `test:integration:live` / `test:e2e:live` / `test:live` unless `[live=off]`, recorded verbatim in `scope`. No live tier → CONCERNS + `testsLiveSkipped` at close, never a silent pass. To learn whether live ran, read `scope` after the fact.
-
-**Context fetch (Step 4):** once per failing round and before Reproduce. `context list-blocks` enumerates consumer blocks below `bkit:end`; temporary scripts run through `context fetch --ci-selection-file`. Blocks share no mutable state. Selected CI supplies exact identity pins and requires a matching complete receipt plus nonempty logs; missing, partial or unavailable selected evidence blocks diagnosis. Unpinned blocks discover their own sources and keep their skip breadcrumbs. Artifacts are fenced and clamped as `context-<context>-<name>-{DEBUG_ATTEMPT}.md`; flat JSON rows may become tables. Step 3's artifact records either selected CI evidence or actual local output, and tests are not rerun here. Coverage and outcomes are narrated per block; `context finalise` records configured contexts, artifacts, clamp records and the active CI generation. The related-issues search remains advisory.
-
-The following table describes the local discovery route and shared step mechanics. The selected CI loop above replaces its local discovery and reproduction routes.
-
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Pre-flight: `bkit repo info --fetch`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels and comments skipped). `bkit issues labels --phase=debug`: sets `bkit:debug`, drops the prior phase label, `next:*` and `bkit:failed`; state `In Progress`. PR-mode: `PR_NUMBER` → `PUSH_MODE`; on `dev` / `main` no `prs probe`, `PUSH_MODE` = LOCAL. `DEBUG_ATTEMPT` + `DEBUG_MODE` + `DEBUG_BUDGET` per Mode detection above; Step 1 posts `Budget={DEBUG_BUDGET}` on its first comment. No commits on `dev`: the `start-workflow` step entry waits for Step 2, inside the worktree. |
-| 2 — Worktree Setup | — | Debug creates no branch. An explicit `--branch` safely adopts the named existing branch; otherwise resume `.worktrees/{FID}`, adopt an existing `feat/{FID}`, or adopt the current branch in place. `main` is ineligible. Another feature's in-place run blocks adoption. Hold `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty. Write the debug input and persist the attempt, modes and validated evidence selection before downstream resume. |
-| 3 — Run Tests | — | **Loop head (both modes).** `NORMAL_ATTEMPT` = this row's `attempt` (`steps done --attempt=next`). A resume past Step 3 holds `NORMAL_ATTEMPT`, `TEST_VERDICT` and `TEST_SOURCE` from `status resume --workflow=debug` (`normalAttempt`, `testVerdict`, `testSource`: the active run's `debug-run-tests` DONE-row count and its last row's `verdict` and `source`); exit 4 when that round cannot be read back → Failure Path. `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration-e2e-live`, `static-unit-integration-e2e`, `static-unit-integration`, `static-unit`; `[live=off]` drops the live candidate (§ Local gate scripts). Iteration 1 = reproduce. Records `verdict` + `failures` + `scope` (the gate script name; ends `:live` only when the live gate ran); writes the status row but does not commit it — a `chore(...)` HEAD here would let a preview host's `^chore:` ignore rule cancel the preview and demote CI to a partial tier, skipping the suites the loop is proving; `parentSha` advances transitively through Steps 4-7. PASS routes on active-run rows, not the attempt count: a fix step ran (`debug-failure-remediate` / `debug-failure-soak`, one `counters route --of=<step>,<step>:count`) → Step 9; Failure Reproduce ran, no fix since (reproduce tests passed on the re-run — intermittent) → Step 10 (CONCERNS); neither + `REPRO` → Step 4; neither → Step 10; FAIL + NORMAL + `FIX_ATTEMPT` (`counters route --of=debug-failure-remediate:next --point=debug.fix`) within the limit → Loop Question (from the second attempt; asks only when `decisions counts --loop={LOOP_POINT}` prints `askNow` true: `trend` `stuck` or `worse`, or the limit used up) → Step 4; FAIL + NORMAL + used up → `bkit status meta --debug-mode=SOAK` → the SOAK check; FAIL + SOAK + `SOAK_ATTEMPT` (`--of=debug-failure-soak:next --point=debug.soak`) within the limit → Loop Question → Step 4; used up → Loop Question (`LOOP_LIMIT`; `LOOP_ASK` false records `A) Stop` and hands over). |
-| 4 — Fetch Context | — | (on FAIL with budget, or before Reproduce) Mode-agnostic. Every consumer `context-fetch` block (`bkit context list-blocks` → `fetch`, fenced + clamped) + a related-issues tracker search → per-context `context-*-{DEBUG_ATTEMPT}.md` written only when content exists; `bkit context finalise` → `FETCH_VERDICT`, `contextsConfigured`, `clamped`. Routes: PASS → Step 5; SOAK → Step 8; else → Step 6. |
-| 5 — Failure Reproduce | `@bkit-debug-failure-reproduce` (only if `REPRO`, and the local Run Tests passed or selected CI has no reproduction for this generation yet) | Writes `debug-failure-reproduce-{NORMAL_ATTEMPT}.md` + tests failing on the reported symptoms (`Mode: SOAK` → they repeat the scenario until they fail reliably); no implementation changes. `steps finish` commits `test({FID}): reproduce reported failure`, holds `Reproduced`. Local path: `YES` → Step 3 (its FAIL row = the red; its PASS row with no fix since → Step 10); `NO` → test changes removed → Step 10. Selected CI: `YES` → Step 8 in SOAK, else Step 6; `NO` → Failure Path with the reproduction blocker. |
-| 6 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if `DEBUG_MODE` = NORMAL) | `Repeat tests` in its Context (`status route` `repeatTests`) names the tests failing now that also failed in an earlier attempt. Writes `debug-failure-diagnose-{NORMAL_ATTEMPT}.md`; when a live tier failed on a functional assertion, anchors on that real-boundary ground truth (treats infra / credential failures as environment, not feature-broken). Sets `Mode` (NORMAL / SOAK) — `SOAK` when the cause is not localisable (gated on `Verdict` != PASS); in `NORMAL` the orchestrator then records the switch (`status meta --debug-mode=SOAK`) and fast-tracks to Step 8 (Soak), else → Step 7. |
-| 7 — Failure Remediate | `@bkit-debug-failure-remediate` (only if `DEBUG_MODE` = NORMAL) | Gets `Your invocation id` (`status invocation`) and any `Approved sensitive files` in its Context. Writes `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md` + source files (or logs `BLOCKED —` without source edits when `Recommended Remediation` carries `BLOCKED —`). Orchestrator commits `fix({FID}): {description}{VERBOSE_SUFFIX}` (`{description}` from the first `DONE — Step` line, truncated to 72 chars; `VERBOSE_SUFFIX = " bkit [verbose ci]"` when `PUSH_MODE` = `LOCAL`); the fix commit is the HEAD the next Run Tests / Push pushes. → loop to Step 3. |
-| 8 — Failure Remediate Soak | `@bkit-debug-failure-soak` (only if `DEBUG_MODE` = SOAK) | `SOAK_ATTEMPT` = soak rows in the active run + 1 (`--count-field=soakAttempt=debug-failure-soak:next`). One accumulating context (reads its prior `debug-failure-soak-*-log.md`) applies the single next instrument-or-fix step against the failing boundary (the real model / DB / stream behind a live tier when one ran, else the failing tier the run surfaced); adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before any declared fix (no-leak). Before `steps finish`, an unresolved `Sensitive files: {file} not approved` block in the soak log → Step 6's `**Q1 — Sensitive file:**` for that file and change: `Approve` scopes `SENSITIVE_APPROVED` to it and reruns the round; `Stop` or `RUNTIME_HEADLESS` = true → Loop Question steps 5-6 handover (`resumes at Step 8.`), never the Failure Path. Commits `fix({FID}): soak {description}` → loop to Step 3. Bounded by `debug.soak.maxAttempts`, counted within the active run. |
-| 9 — Push Remediation | — | (PASS after a fix) Status file-only (no intermediate commit so Step 7/8's `fix(...)` stays HEAD at push). PR-mode: append `bkit [verbose ci]` to PR title if absent. Push (skipped on `dev`: the Step 11 close pushes). → Step 10. |
-| 10 — Summary | `bkit workflows summary` | Commit `chore({FID}): summary{VERBOSE_SUFFIX}` → push (skipped on `dev`). `SUMMARY_VERDICT` = PASS / CONCERNS → Step 11; FAIL → Failure Path. |
-| 11 — Close Workflow | — | A live `prs probe --head` (any base; skipped on `dev` / `main`) sets `{PR_OPEN}` and re-records `PUSH_MODE` (`bkit status meta --push-mode`); labels, the subject suffix, the title strip and `TRIGGER_PR` all key on it, not on the Step-1 value. No-leak assertion: fails the run if any added `[DEBUG-OBSERVE]` line survives the debug diff (`bkit branches scan-diff {NOLEAK_BASE} --marker="[DEBUG-OBSERVE]" --expect-none` (`{NOLEAK_BASE}` = `--base={startSha}` in place on `dev`, else `--base=origin/dev`), exit 1 on a hit: added lines of the run's diff, excluding `docs/plans/`) before the CI-triggering push — diff-scoped, not a tree-wide `git grep`, so the bkit-managed prompt / command files that quote the literal marker never false-trip (the soak agent's own `git grep '[DEBUG-OBSERVE]'` self-check in `bkit-debug-failure-soak.md` is the first layer). Else Failure Path. PR open: strip `bkit [verbose ci]` from PR title. Commit `chore({FID}): close-workflow{VERBOSE_SUFFIX}` → push + (LOCAL, no PR) `chore({FID}): create-pr{VERBOSE_SUFFIX}` (`VERBOSE_SUFFIX = " bkit [verbose ci]"` when `PUSH_MODE` = `LOCAL`) via `bkit branches push --commit= --label=` (one per run, `engine-action` row). Auto-route marker `bkit [auto route]` on the CI-triggering HEAD when `bkit:auto`. Records `testsLiveSkipped` when no live tier ran (no `test:...:live` task in `scope`). Set state `In Review`; phase label `Debug` persists. Worktree persists. On `dev` the close pushes through `bkit branches push --mode=dev --require-ci` (the run's own commits; the pushed `sha` is `{DEV_SHA}` and the close is recorded against it), then `runs dispatch --sha`, `runs wait --until=completed` and `runs gate --capstone-only` on that sha run before `locks release`; `skipped: no-run-commits` (every run commit already on `origin/dev`) → narrated, no CI run gated, lock released; a red run, a refused push or a replay conflict → Failure Path naming the run. The handover path runs via Failure Path. In PR mode the labels are re-read after the push; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Final return displays `debug-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
-
-**Failure Path** includes a conditional handover via `@bkit-debug-abort-handover` when a `MAX_*` limit is exhausted, a `.rebase-failed` sentinel existed, or the run is in `SOAK` mode → `debug-handover.md`; **Loop Question** `Stop` runs the same `context diff` + `@bkit-debug-abort-handover` handover (opening with the question and answer, ending with the resume line), posts it via `workflows handover --post --push`, and releases the lock in its own step with the run staying `IN_PROGRESS` (never `workflows fail`). `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`. In PR mode `bkit [verbose ci]` is kept (not stripped), because the investigator wants verbose CI to continue (§ `bkit [verbose ci]` Marker Propagation, cleanup invariant).
+- Soak loops on whatever the test step fails on, live or mocked, and never on a green suite.
+- The check for leftover `[DEBUG-OBSERVE]` lines reads only the lines the run added, outside `docs/plans/`. A search of the whole tree would fail on the prompt and command files that quote the marker.
+- A selected CI workflow adds a final proof. It never replaces the workflow that `bkit.testing.ciWorkflow` in `package.json` names.
+- A CI run from a fork, or one whose head repository is unknown, never proves the fix.
 
 ### `/bkit-ship` — 12 steps
 
-**Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge to `dev`, and remove only landed work. Staging is path-scoped via `bkit ledgers commit` (frozen allow-list). `BOOK_ROOT` = `{WORKTREE_PATH}` resolves the single tree every status write targets. `{OUTBOX}` (`.bkit/cli.md`) survives guarded cleanup.
+**Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge it to `dev`, and remove only landed work.
 
-**Summary is displayed verbatim before the Failure Path.** A FAIL summary's `Recommended Next Step` is the only handoff that reaches a human on that route, because the Close Workflow step's final return is unreachable once the run enters the Failure Path. All five phase workflows carry it.
+**Steps:** `.bkit/core/workflows/bkit-ship.md` holds the steps, routes and artifacts. § When to Run says when to use this command, and § Ship gate + bookkeeping describes the merge gate and the regeneration of generated files.
 
-**One `git push` per standalone push step.** The permission layer reads the whole command string, so an unexecuted `--force-with-lease` arm in a `case`/`||` chain makes a plain push read as a force-push and the call is refused. Carried in the `Git:` caution bullet of all five phase workflows.
+**Modes:**
 
-**`ship-merged-on-entry` requires current feature evidence.** `prs probe --ship-entry` checks local and freshly fetched remote feature work against dev before accepting a merged PR. Extra work returns the no-PR route so ship opens a new PR. Unreadable evidence refuses the shortcut. Only a branch with no remaining feature work records the marker and goes to Step 11; that route runs no docs sync and may have no summary.
+- **Path A:** The branch already contains `origin/dev`, so ship goes straight to the deferred sweep.
+- **Path B:** Ship merges `origin/dev` into the branch first. This costs one CI run, so that a clash with newer `dev` commits shows as a red PR before the merge, not as a red `dev` run after it.
+- **Already merged:** A merged PR with no feature work left goes to Step 11. That route runs no docs sync and may have no summary.
 
-**Gate asserts carry `--branch`.** The gate's head-keyed run query is filtered server-side, so a moved head returns an empty list whether CI never ran or ran at a superseded SHA; only a second, branch-scoped query separates exit 14 from exit 10. Ship passes `--file={STATUS}` so an override audit row lands in the run's own `BOOK_ROOT` log. When the file is absent or unwritable, the row goes to stderr, so it is never invisible.
+**Docs and bookkeeping ride the PR:**
 
-**Docs and bookkeeping ride the PR (Steps 5-8):**
+- Ship commits docs, logs, ledgers, the `SHIPPED` row and skill removals to the feature branch before the merge, so the merge carries them to `dev`. Every ship write can therefore be published on every runtime.
+- Ship pushes the bookkeeping only when the commit holds something, because an unconditional push would start a CI run on every ship.
+- The docs agent reads `git log origin/dev..HEAD` while the branch is unmerged, so it sees the shipped commits.
+- `lint-staged` formats the bookkeeping commit.
+- The merge leaves branch deletion to the guarded close, so feature work pushed after the merge is kept. The close cleans up only after its record has reached `dev`. GitHub's own automatic branch deletion is a repository setting outside this guarantee.
 
-- Sweep → docs sync + summary → skill prune → one `--scope=pr` `[skip ci]` commit → plain push to `{SHIP_BRANCH}`; all in the feature worktree, before the merge. The merge carries docs, logs, ledgers, the `SHIPPED` row (`$WT/.bkit/issues.jsonl`) and skill removals to `dev`.
-- Pre-merge, every ship write has a publish channel on every runtime. The merge leaves branch deletion to guarded close, so newer feature work remains available after the PR lands.
-- Pre-merge pushes to `{SHIP_BRANCH}` happen only in these steps, none forced: feature reconciliation and a missing PR (Step 2), reconciliation before base classification (Step 3), integration (Step 4), Commit + Push Bookkeeping (Step 8), and regeneration (Step 10). Reconciled unpublished work has a CI-running head before the bookkeeping commit.
-- A Summary FAIL stops the merge. `@bkit-ship-update-docs` reads `git log origin/dev..HEAD` against the unmerged branch, so it sees the shipped commits. `ship-deferred-sweep.md` rides the same commit.
+**The `--scope=pr` allow-list:**
 
-**Validated-head carry-forward (Step 9 + gate `--validated`):**
-
-- `CODE_HEAD` = head before the bookkeeping commit. `VALIDATED_HEAD` = `CODE_HEAD` while the PR head is `CODE_HEAD` plus bookkeeping only (`bkit ledgers only-bookkeeping`, on the `--scope=pr` allow-list below); else the PR head.
-- The `--scope=pr` allow-list is the frozen list, top-level `docs/*.md` and the globs in the repo's `bkit.testing.ciSkipPaths`. A repo lists in `ciSkipPaths` the project docs it keeps outside `docs/`, such as a `CHANGELOG.md`. The globs work as in `bkit.testing.minPushPaths` (`.bkit/templates.md` § Git hooks — Husky), and install seeds `[]`. The engine names no such file itself, and a glob that matches nothing selects nothing.
+- It is the engine's fixed list (the FID's logs, the ledgers, `docs/roadmap.md`, `skills-lock.json` and the skill folders), top-level `docs/*.md`, and the globs in the repo's `bkit.testing.ciSkipPaths`.
+- A repo lists in `ciSkipPaths` the project docs it keeps outside `docs/`, such as a `CHANGELOG.md`. The globs work as in `bkit.testing.minPushPaths` (`.bkit/templates.md` § Git hooks — Husky), and install seeds `[]`.
+- The engine names no such file itself, and a glob that matches nothing selects nothing.
 - This is the one definition of ship's bookkeeping. Ship's Step 8 commit, `bkit ledgers only-bookkeeping`, the merge gate's carry-forward, `bkit ci min-push` and the pre-push hook's `bkit ci bookkeeping-push` all read it, so ship's `[skip ci]` bookkeeping push reaches the open PR.
-- CI is awaited only when `VALIDATED_HEAD` != `ENTRY_HEAD`, or on gate-refusal re-entry, so a PR that arrives green costs zero extra runs. Path B pays one run: the Step 4 merge of `origin/dev` moves the head, and Step 9 dispatches CI at the merged head, so a clash between the branch and newer `dev` commits surfaces as a red PR before the merge, not as a red `dev` push run after it.
-- Step 4 integrates dev locally because GitHub ignores `merge=union`. `branches sync --merge --target=origin/dev` resolves the ref before fetching and emits the pinned target for conflict continuation. After an attempted merge, `prs merge --ship-retry` independently rereads the PR: moved head returns to validation, a new conflict returns to integration, and other refusals stop with a reason. These refusals do not enter CI diagnosis or remediation.
-- `runs revalidate --require-reconciled` refuses newly observed feature code with exit 21 before CI validation. It records one `ship-gate-refusal` arrival and returns to Step 3 for reconciliation, inherited-dev checks and refreshed sweep/docs coverage. Bookkeeping-only descendants retain their covered head; callers without the flag retain generic revalidation.
-- `runs gate --fresh-base` reads fresh dev evidence and requires dev to be an ancestor of the validated code head, before accepting a CI override or bookkeeping carry-forward. Stale dev exits 19 and returns to integration within the merge allowance; missing or mismatched evidence exits 20. Scoped MCP fact files go through the same engine decisions. Their nested Actions runs must prove the requested repository, configured workflow, branch and validated head; every paginated job must prove its selected run, repository URL and head. Missing provenance refuses the gate.
-- The freshness check and GitHub's merge request are separate API operations. The request pins the feature head but cannot atomically pin the base. Dev may move in that interval; the post-merge squash capstone remains the detection boundary for that residual race.
-- `bkit runs gate --head=<PR head> --validated=<VALIDATED_HEAD> --month= --fid=` re-checks the relation itself (non-bookkeeping change or non-ancestor → code 17), then runs every check at the validated SHA. `--match-head-commit <PR head>` still pins what merges.
-- The bookkeeping commit merges untested. `lint-staged` formats it at commit, and post-merge `dev` CI (`ship-merge-ci` row) is the backstop.
-- When `dev` requires status checks (classic protection or ruleset), GitHub refuses a head with no run, so Step 9 probes both and validates at the PR head.
 
-**Close Workflow records the merge-CI verdict and publishes on every runtime:**
+**Validated-head carry-forward:**
 
-- The `ship-merge-ci` row (verdict + reason) is written before a red result routes to **Failure Path**. A red merge is recorded, never inferred from a missing close row.
-- Close commit built in a throwaway `.worktrees/_land-{FID}` off `origin/dev` (book's logs copied, ledgers via `bkit ledgers union`) → push `dev`; `dev` moved → rebuilt, pushed again; refused → `ship-close/{FID}` PR, squash subject `[skip ci]`, built on a `ship-close/{FID}` branch an earlier attempt left (its tip merged in, its open PR reused); a PR GitHub refuses to merge stays open for a human, worktree kept.
-- Cleanup runs only after the close record reaches `dev`. The shared landed comparison checks file content, mode and type, and cleanup separately proves index and working-tree state. Dirty, unlanded, changed or unreadable evidence preserves the worktree/ref and reports the reason; a local ref deletion is bound to the inspected tip.
-- The remote feature ref is deleted only at its proved landed tip, through a lease-guarded push, and retained when origin refuses it. This does not block close-record landing or lock release. GitHub's repository-managed automatic branch deletion is a separate setting outside this guarantee.
-- `bkit ledgers union` never carries `.bkit/issues.jsonl`: the `SHIPPED` row is pre-merge, so unioning it into `dev` after a pre-merge failure would mark an unmerged feature shipped.
+- `CODE_HEAD` = the head before the bookkeeping commit.
+- `VALIDATED_HEAD` = `CODE_HEAD` while the PR head adds only bookkeeping to it, else the PR head. CI is checked at `VALIDATED_HEAD`.
 
-**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 14 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
+**Rules for all five phase workflows:**
 
-<!-- prettier-ignore -->
-| Step | Subagent(s) | Notes |
-| --- | --- | --- |
-| 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
-| 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| List and Defer Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. The orchestrator reports each item and asks nothing (`ship.merge.ask` does not apply). Then `pending --defer` writes one `needs-decision` deferral per item, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
-| 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
-| 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
-| 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
-| 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
-| 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
-| 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
-| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
-| 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
-| 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
-
-**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted. **Merge Question** `Stop` runs `context diff` + `@bkit-debug-abort-handover` to write `ship-handover.md` (with the question, answer, resume line and any `Next step:`), pushes it via `workflows handover --post --push` in its own block with exit 80 and route/message handling, then releases the lock in a separate step and stops with the run `IN_PROGRESS` (never `workflows fail`).
+- **Failed summary:** The run shows a `FAIL` summary word for word as its final message. The **Failure Path** never reaches the closing step's final return, so the summary's `Recommended Next Step` would otherwise not reach a human.
+- **One `git push` per standalone push step:** The permission layer reads the whole command string. A `--force-with-lease` arm that never runs still makes a plain push read as a force-push, and the call is refused.
 
 ### Audits
 
@@ -1304,15 +1211,21 @@ When `.agents/rules.md` `Project Rules` links a local `How to organise work in t
 
 ### `/bkit-auto` — phase-routed dispatch
 
-**Goal:** a phase-routed cloud dispatcher. It sends `{PHASE}` + `{ARG}` from its args to the matching phase skill. It has two top-level steps only, because the stale-run guard and the `bkit:auto` opt-in gate run cloud-side in `bkit-cloud.yml`'s ctx step, not in this file. **`MODE` = CI** (`ship`/`debug`, `{ARG}` = PR number): Step 1 resolves from the PR, Step 2 dispatches; **`MODE` = CI_DEV** (`debug`, `{ARG}` = FID slug — post-merge `dev` CI failure, no open PR): Step 1 sub-step 3 resolves `{FID}` / `{ISSUE_ID}` / `BRANCH` / `HEAD_SHA` from the slug and routes straight to the comment + dispatch; **`MODE` = BRIEF** (`design`/`plan`/`build`, `{ARG}` = issue): Step 1 → Step 2 — human `workflow_dispatch` = opt-in (`bkit-cloud.yml` offers `plan` / `build` only; `design` runs locally); the dispatched skill owns the brief and `status.jsonl` / worktree / FID. The dispatcher holds no worktree and no tracker state beyond a single comment line.
+**Goal:** route a cloud or CI event to the matching phase workflow.
 
-<!-- prettier-ignore -->
-| Step | Notes |
-| --- | --- |
-| 1 — Start Workflow | `bkit repo info --allow-detached` (holds `{BKIT}`, `{OUTBOX_ROOT}`, `{SESSION_DIR}`), then one `bkit runs context --phase={PHASE} --arg={ARG}`: classifies `{PHASE}` → `MODE` (CI-status aliases `success`/`pass` → `ship`, `failure`/`fail` → `debug` let the Cursor dashboard paste `/bkit-auto $CI_STATUS $PR_NUMBER` literally; unknown → exit 3). `MODE` = CI: `gh pr view {ARG}` → branch / head / state (open required, exit 7) / URL; the CI run at that head (exit 8 when none, except for a debug run whose waiting question has been answered); `{FID}` + `{ISSUE_ID}` from the PR-body marker, else the `feat/{FID}` branch (exit 9 when neither parses); `gh` missing → exit 80 → **Failure Path**. `MODE` = CI_DEV: `{ARG}` is the `{FID}` slug itself (allowlist first), `{ISSUE_ID}` = its leading issue segment, `BRANCH` = `dev`, `HEAD_SHA` = `origin/dev`; no PR, no run link. `MODE` = BRIEF: `{ISSUE_ID}` = `{ARG}`. Gate 1 = `bkit steps gate --placeholder=` for the mode's values. The dispatched skill owns FID / `status.jsonl` / worktree. Create a fresh tracker comment header. Stateless: no `status.jsonl`, no `dev` commit. |
-| 2 — Dispatch | `{REF}` = `ref` from `bkit runs context` — the issue reference in a shape the dispatched workflow's own Step 1 parses (`#N` for GitHub, `ABC-123` for Linear / Jira). Route `{PHASE}` → `/bkit-ship {FID} {REF}` / `/bkit-debug {FID} {REF}` / `/bkit-design {REF}` / `/bkit-plan {REF}` / `/bkit-build {REF}`. Invoke via `Skill` (Claude) / `Task` (Cursor); dispatched skill owns its session from there. The regression-gate-verification gate that catches Vercel-ignore / partial-tier demotion lives in `/bkit-ship` Step 2 — Regression Guard (universal — also applies to manual `/bkit-ship` invocations that bypass the workflow). |
+**Steps:** `.bkit/core/workflows/bkit-auto.md` holds the steps and routes. § When to Run says when to use this command.
+
+**Modes:**
+
+- `CI`: ship or debug an open PR, named by its number.
+- `CI_DEV`: ship or debug on `dev` with no open PR, named by the `FID`. A failed `dev` run after a merge arrives this way.
+- `BRIEF`: design, plan or build an issue. The human who starts the `workflow_dispatch` run has opted in by doing so.
+
+**Reasons behind the design:**
 
-**CI-class skip conditions:** one tracker no-op line, then exit 0. Only real failures (missing args, tracker unreachable, malformed state) → Failure Path. Loop bound: `/bkit-debug` enforces `debug.fix` and `debug.soak` `maxAttempts` per run; cloud counts only `dev` dispatches.
+- It has only two top-level steps, because the stale-run guard and the `bkit:auto` opt-in gate run in the `ctx` step of `bkit-cloud.yml`.
+- It holds no worktree and writes no `status.jsonl`. The dispatched workflow owns the `FID`, the worktree and the run state.
+- The check that catches a CI run skipped or cut short by a preview host's ignore rule is in `/bkit-ship` Step 2, so a ship run started by hand gets it too.
 
 ## Documentation Consultation Coverage
 

### .bkit/stats.md
diff --git a/.bkit/stats.md b/.bkit/stats.md
index 67aedfa0d..d7b58c0b8 100644
--- a/.bkit/stats.md
+++ b/.bkit/stats.md
@@ -12,21 +12,20 @@
 <!-- prettier-ignore -->
 | Kind | Workflow rows | Direct-chat rows |
 | --- | --- | --- |
-| compliance | 523 | 0 |
-| deferral | 434 | 467 |
-| counter | 266 | 0 |
-| outcome | 264 | 0 |
-| friction | 29 | 11 |
+| compliance | 565 | 0 |
+| deferral | 506 | 541 |
+| counter | 287 | 0 |
+| outcome | 287 | 0 |
 
 <!-- prettier-ignore -->
 | Workflow | Rows |
 | --- | --- |
-| build | 794 |
-| plan | 496 |
-| utility | 478 |
-| design | 140 |
-| ship | 74 |
-| debug | 10 |
+| build | 888 |
+| utility | 541 |
+| plan | 507 |
+| design | 164 |
+| ship | 75 |
+| debug | 9 |
 | migrate | 1 |
 | unknown | 1 |
 
@@ -39,40 +38,40 @@ Rows a workflow close wrote at the end of a design, plan, build, debug or ship r
 <!-- prettier-ignore -->
 | Runs | Mean (min) | Median (min) | Min (min) | Max (min) |
 | --- | --- | --- | --- | --- |
-| 261 | 810.0 | 226.7 | 13 | 17630.6 |
+| 282 | 1020.8 | 244.2 | 13 | 17630.6 |
 
 ### Failed runs
 
-3 of 264 runs failed (1.1%).
+5 of 287 runs failed (1.7%).
 
 <!-- prettier-ignore -->
 | Cause | Failed runs |
 | --- | --- |
+| step-error | 2 |
+| summary-failed | 2 |
 | ci-failed | 1 |
-| step-error | 1 |
-| summary-failed | 1 |
 
 ### Build time split
 
 <!-- prettier-ignore -->
 | Kind | Median (min) | p90 (min) |
 | --- | --- | --- |
-| Agent work | 241.3 | 1420.3 |
-| Tests | 153.1 | 398.7 |
-| Lock wait | 31.9 | 131.4 |
-| Owner wait | 5.5 | 709.6 |
-| Idle | 693.5 | 1934.2 |
+| Agent work | 279.8 | 1420.3 |
+| Tests | 242.7 | 524.0 |
+| Lock wait | 35.2 | 206.8 |
+| Owner wait | 57.9 | 948.9 |
+| Idle | 693.5 | 6871.2 |
 
-Idle measured on 11 of 16 split build runs (antigravity 0 of 5, claude-code 11 of 11).
+Idle measured on 26 of 31 split build runs (antigravity 3 of 8, claude-code 22 of 22, codex 1 of 1).
 
 ### Tests lock & concurrency
 
 <!-- prettier-ignore -->
 | Split builds | Slots | Active window (min) | Held (min) | Busy share | Queue (min) | Give-ups | Peak concurrent |
 | --- | --- | --- | --- | --- | --- | --- | --- |
-| 17 | 2 | 6296.7 | 2429.0 | 19.3% | 695.3 | 25 | 5 |
+| 33 | 2 | 15374.7 | 7407.5 | 24.1% | 2672.2 | 756 | 6 |
 
-With 2 tests-lock slots and tests taking 19% of build work+test time, queueing starts at about 10 concurrent builds.
+With 2 tests-lock slots and tests taking 21% of build work+test time, queueing starts at about 9 concurrent builds.
 
 ### Change size vs failures
 
@@ -81,13 +80,13 @@ A run counts as an error when it added failures. Dispatch-size threshold: 50 lin
 <!-- prettier-ignore -->
 | Lines added | Runs | Errors | Error rate |
 | --- | --- | --- | --- |
-| XS (0–49) | 107 | 38 | 35.5% |
-| S (50–199) | 13 | 7 | 53.8% |
+| XS (0–49) | 114 | 41 | 36.0% |
+| S (50–199) | 14 | 8 | 57.1% |
 | M (200–499) | 25 | 10 | 40.0% |
-| L (500–999) | 26 | 12 | 46.2% |
-| XL (1000+) | 90 | 46 | 51.1% |
+| L (500–999) | 28 | 13 | 46.4% |
+| XL (1000+) | 101 | 53 | 52.5% |
 
-Attempt counters: 258 counted by the shell (trusted), 3 reported by the model (untrusted).
+Attempt counters: 279 counted by the shell (trusted), 3 reported by the model (untrusted).
 
 ### Build challenge size
 
@@ -96,58 +95,106 @@ Small changes (under 300 lines and 10 files) run the security reviewer alone.
 <!-- prettier-ignore -->
 | Runs | Small (challenge-1 skipped) | Large |
 | --- | --- | --- |
-| 127 | 10 | 117 |
+| 142 | 11 | 131 |
 
 ### Plan review
 
-Builds built without your review: 5 of 15.
+Builds built without your review: 6 of 30.
+
+### Test proof
+
+<!-- prettier-ignore -->
+| Runs | Unproven | Attempted | Red | Rejected floor | Replay proven | History equivalent | Owner required | Reviewer errors | Hash drift refusals | Manager verified | Owner waivers | Skipped by reason |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 3 | 5 | 5 | 2 | 3 | 2 | 1 | 2 | 0 | 0 | 1 | 2 | \— |
 
 ### Agent context peaks
 
-Cap: 160000 tokens per agent. 170 of 264 runs recorded context.
+Cap: 160000 tokens per agent. 193 of 287 runs recorded context.
 
 <!-- prettier-ignore -->
 | Agent type | Subagents | Runs | Peak (tokens) | Runs over cap |
 | --- | --- | --- | --- | --- |
-| orchestrator | 41 | 41 | 605993 | 20 |
-| bkit-plan-generate | 44 | 40 | 366562 | 38 |
-| bkit-plan-review-2 | 41 | 40 | 366510 | 37 |
-| issue-1127 | 3 | 3 | 360958 | 3 |
-| bkit-plan-review-1 | 41 | 40 | 358164 | 35 |
-| bkit-plan-update | 54 | 40 | 274584 | 33 |
-| bkit-build-challenge-2 | 145 | 82 | 271539 | 43 |
-| bkit-design-review-1 | 11 | 11 | 266961 | 7 |
-| bkit-build-challenge-1 | 131 | 72 | 266956 | 57 |
-| bkit-build-plan-tasks | 308 | 83 | 266606 | 11 |
-| issue-1143 | 3 | 3 | 265208 | 3 |
-| bkit-build-plan-tests | 311 | 82 | 262237 | 4 |
-| bkit-ship-deferred-sweep | 10 | 10 | 257219 | 4 |
-| bkit-build-plan-gaps-remediate | 284 | 73 | 244501 | 1 |
-| bkit-design-spike | 9 | 9 | 244499 | 4 |
+| orchestrator | 68 | 64 | 605993 | 39 |
+| issue-1127 | 9 | 7 | 367184 | 6 |
+| issue-1000 | 3 | 3 | 367023 | 2 |
+| issue-1367-c | 2 | 2 | 366977 | 2 |
+| bkit-ship-deferred-sweep | 27 | 16 | 366937 | 8 |
+| build-1197 | 3 | 3 | 366877 | 3 |
+| issue-1335 | 4 | 4 | 366720 | 3 |
+| issue-1300 | 8 | 7 | 366636 | 7 |
+| bkit-plan-generate | 51 | 44 | 366562 | 42 |
+| build-1300 | 4 | 4 | 366561 | 4 |
+| bkit-plan-review-2 | 48 | 44 | 366510 | 41 |
+| issue-1290 | 5 | 3 | 366414 | 3 |
+| build-1000 | 4 | 4 | 365594 | 4 |
+| bkit-build-plan-gaps-remediate | 374 | 79 | 365400 | 6 |
+| build-1335 | 3 | 3 | 365397 | 3 |
+| bkit-plan-review-1 | 48 | 44 | 365383 | 39 |
+| bkit-build-challenge-1 | 160 | 79 | 365037 | 64 |
+| issue-1289 | 5 | 5 | 361056 | 4 |
+| bkit-build-challenge-2 | 174 | 89 | 346118 | 49 |
+| bkit-build-plan-verify | 970 | 91 | 338717 | 29 |
+| bkit-design-review-1 | 16 | 16 | 307713 | 12 |
+| bkit-design-spike | 14 | 14 | 304260 | 9 |
+| issue-1367-b | 2 | 2 | 295733 | 2 |
+| general-purpose | 29 | 10 | 283955 | 6 |
+| issue-1272 | 2 | 2 | 282585 | 2 |
+| issue-1143 | 5 | 5 | 277524 | 5 |
+| bkit-ship-conflict-resolve | 31 | 13 | 275119 | 2 |
+| bkit-plan-update | 88 | 44 | 274584 | 37 |
+| bkit-design-brainstorm-ideate-3 | 16 | 16 | 272142 | 1 |
+| debug-1354 | 3 | 3 | 272034 | 3 |
+| issue-1305 | 6 | 3 | 271642 | 3 |
+| bkit-build-plan-tasks | 428 | 91 | 266606 | 17 |
+| bkit-design-generate | 16 | 16 | 263117 | 13 |
+| bkit-build-plan-tests | 407 | 89 | 262237 | 10 |
+| bkit-design-update | 23 | 16 | 250191 | 9 |
+| issue-1318 | 2 | 2 | 246816 | 2 |
 | codex-guardian | 14 | 2 | 243516 | 1 |
-| bkit-build-plan-verify | 776 | 84 | 236202 | 24 |
-| bkit-build-plan-current | 29 | 27 | 233952 | 10 |
-| general-purpose | 10 | 4 | 228141 | 2 |
-| bkit-design-generate | 11 | 11 | 227158 | 8 |
+| bkit-build-plan-current | 34 | 30 | 233952 | 13 |
 | bkit-build-plan-execute | 25 | 2 | 225664 | 2 |
-| issue-1300 | 3 | 3 | 224161 | 3 |
-| bkit-plan-scope-check | 41 | 40 | 214691 | 13 |
-| bkit-debug-failure-diagnose | 44 | 31 | 208531 | 4 |
-| bkit-design-review-2 | 11 | 11 | 204767 | 2 |
-| issue-1289 | 2 | 2 | 201211 | 1 |
-| bkit-design-update | 12 | 11 | 183872 | 4 |
-| Explore | 24 | 3 | 172745 | 3 |
-| bkit-build-plan-convert | 62 | 61 | 165455 | 1 |
-| issue-1073 | 2 | 2 | 157240 | 0 |
-| bkit-design-brainstorm-ideate-1 | 11 | 11 | 149471 | 0 |
-| bkit-design-brainstorm-ideate-3 | 11 | 11 | 149027 | 0 |
+| issue-1395 | 2 | 2 | 222908 | 2 |
+| issue-1073 | 5 | 5 | 215272 | 3 |
+| bkit-plan-scope-check | 48 | 44 | 214691 | 17 |
+| bkit-debug-failure-diagnose | 67 | 36 | 208531 | 8 |
+| issue-1320 | 1 | 1 | 208324 | 1 |
+| bkit-design-review-2 | 16 | 16 | 207650 | 6 |
+| bkit-design-brainstorm-ideate-1 | 16 | 16 | 202380 | 1 |
+| review-1305-plan | 2 | 2 | 198179 | 2 |
+| review-1300 | 1 | 1 | 189135 | 1 |
+| plan-1305 | 3 | 3 | 185541 | 3 |
+| review-1383 | 2 | 2 | 179134 | 2 |
+| bkit-build-plan-convert | 75 | 67 | 175463 | 4 |
+| Explore | 56 | 6 | 172745 | 5 |
+| issue-1374 | 2 | 2 | 171369 | 2 |
+| review-1320 | 2 | 2 | 170004 | 2 |
+| review-1399 | 1 | 1 | 164684 | 1 |
+| review-1289-land | 2 | 2 | 161081 | 2 |
+| review-1305-land | 2 | 2 | 159662 | 0 |
+| review-1300b | 1 | 1 | 153635 | 0 |
+| review-1367-c | 1 | 1 | 146519 | 0 |
+| review-1320-b | 2 | 2 | 143249 | 0 |
+| bkit-design-brainstorm-ideate-2 | 16 | 16 | 141668 | 0 |
+| review-1367-b | 2 | 2 | 138708 | 0 |
+| review-1367 | 2 | 2 | 136043 | 0 |
+| review-1318 | 2 | 2 | 132964 | 0 |
+| review-1143-land | 3 | 3 | 124901 | 0 |
+| bkit-build-test-proof | 2 | 2 | 119880 | 0 |
+| bkit-debug-failure-remediate | 37 | 30 | 112426 | 0 |
 | claude-code-guide | 1 | 1 | 109513 | 0 |
-| bkit-design-organise | 11 | 11 | 105656 | 0 |
-| bkit-design-brainstorm-ideate-2 | 11 | 11 | 88959 | 0 |
-| bkit-debug-failure-remediate | 30 | 24 | 87478 | 0 |
+| bkit-design-organise | 16 | 16 | 108234 | 0 |
+| issue-1333 | 1 | 1 | 104839 | 0 |
+| review-1305-land-2 | 2 | 2 | 99659 | 0 |
+| bkit-debug-failure-reproduce | 3 | 3 | 94476 | 0 |
+| review-1305-plan-2 | 2 | 2 | 87750 | 0 |
+| review-1354-land | 3 | 3 | 84576 | 0 |
 | bkit-ship-update-docs | 10 | 10 | 83107 | 0 |
-| bkit-ship-conflict-resolve | 8 | 6 | 81636 | 0 |
-| bkit-build-install-skills | 80 | 77 | 71483 | 0 |
+| bkit-build-install-skills | 95 | 82 | 74265 | 0 |
+| bkit-utility-update-decisions | 1 | 1 | 68014 | 0 |
+| bkit-utility-update-deferrals | 5 | 3 | 65302 | 0 |
+| review-1143-sweep | 3 | 3 | 59987 | 0 |
+| bkit-debug-abort-handover | 3 | 3 | 48925 | 0 |
 | bkit-utility-compress-markdown | 1 | 1 | 43490 | 0 |
 
 ### Hosts and models per run
@@ -213,17 +260,40 @@ The host of each run and its main chat's model and effort. Source: `read` from t
 | plan | `cbb855079bc9` | claude-code | claude-opus-5-5 | high | read |
 | plan | `705554a218f0` | claude-code | claude-opus-5-5 | high | read |
 | build | `e4950fe361fc` | claude-code | claude-opus-5-5 | high | read |
+| build | `5158d97a2e35` | claude-code | claude-opus-5-5 | high | read |
+| plan | `2bf4054bd523` | claude-code | claude-opus-5-5 | high | read |
+| design | `a793a6c37920` | claude-code | claude-opus-5-6 | high | read |
+| build | `7e312b1e338c` | claude-code | claude-opus-5-5 | high | read |
+| build | `4567e8872351` | claude-code | claude-opus-5-5 | high | read |
+| design | `e5342d4ecc2e` | claude-code | claude-opus-5-5 | high | read |
+| plan | `d1e6cd716df6` | antigravity | gemini-4-neon | medium | read |
+| design | `22be962ff6c1` | claude-code | claude-opus-5-6 | high | read |
+| build | `4fc03159d561` | claude-code | claude-opus-5-5 | high | read |
+| build | `f886c8e9552f` | antigravity | gemini-4-neon | medium | read |
+| build | `c5e5a1101931` | claude-code | claude-opus-5-5 | high | read |
+| build | `6036a633ee10` | claude-code | claude-opus-5-5 | high | read |
+| build | `e9370ba9ba5a` | codex | gpt-6.3-astra | medium | read |
+| plan | `97836b755ddd` | antigravity | gemini-4-neon | medium | read |
+| build | `573b802e3ebd` | claude-code | claude-opus-5-5 | high | read |
+| build | `6e3dc4386244` | antigravity | gemini-4-neon | medium | read |
+| build | `c1ef2ec7930d` | antigravity | gemini-4-neon | medium | read |
+| build | `019ae205d42a` | claude-code | claude-opus-5-6 | medium | read |
+| build | `f3e65fc568f4` | claude-code | claude-opus-5-6 | medium | read |
+| build | `605990dfc2f8` | claude-code | claude-opus-5-6 | high | read |
+| build | `e24eb91371fe` | claude-code | claude-opus-5-6 | high | read |
 
 ### Manager unsticks
 
-3 episodes across 3 runs (3 commit rows).
+19 episodes across 13 runs (21 commit rows).
 
 <!-- prettier-ignore -->
 | Effort before | Effort after | Model before | Model after | Episodes |
 | --- | --- | --- | --- | --- |
-| medium | high | gemini-4-neon-medium | gemini-4-neon-high | 1 |
-| medium | high | gpt-6.3-astra | gpt-6.3-astra | 1 |
-| medium | medium | claude-opus-5-5 | claude-opus-5-5 | 1 |
+| medium | medium | claude-opus-5-5 | claude-opus-5-5 | 9 |
+| medium | high | gpt-6.3-astra | gpt-6.3-astra | 4 |
+| medium | medium | claude-sonnet-5-6 | claude-sonnet-5-6 | 3 |
+| medium | high | gemini-4-neon-medium | gemini-4-neon-high | 2 |
+| medium | medium | claude-opus-5-6 | claude-opus-5-6 | 1 |
 
 ### Compaction recommendations
 
@@ -241,8 +311,8 @@ No compactions recorded (0/0, n/a).
 <!-- prettier-ignore -->
 | Rule | Pass | Fail | n/a | Pass rate |
 | --- | --- | --- | --- | --- |
-| skip-ci-not-head | 262 | 0 | 0 | 100.0% |
-| no-mirror-edit | 247 | 14 | 0 | 94.6% |
+| skip-ci-not-head | 283 | 0 | 0 | 100.0% |
+| no-mirror-edit | 268 | 14 | 0 | 95.0% |
 
 ### Compliance by bkit version
 
@@ -260,7 +330,8 @@ No compactions recorded (0/0, n/a).
 | 6.0.0 | 80 | 88.8% |
 | 6.1.1 | 106 | 98.1% |
 | 6.2.0 | 160 | 100.0% |
-| 6.3.0 | 136 | 100.0% |
+| 6.3.0 | 174 | 100.0% |
+| 6.4.0 | 4 | 100.0% |
 
 ## Direct chats (`utility`)
 
@@ -276,25 +347,28 @@ Deferrals adjudicated unjustified, by the writer that deferred.

<!-- prettier-ignore -->
 | Writer | Model | Deferrals | Unjustified | Rate | Reasons |
 | --- | --- | --- | --- | --- | --- |
 | utility (orchestrator) | claude-opus-5-5 | 25 | 3 | 12.0% | hard-blocked=2 needs-decision=4 own-cycle=4 scope-declared=12 unjustified=3 |
-| utility (orchestrator) | unknown | 300 | 3 | 1.0% | hard-blocked=9 low-severity=161 needs-decision=19 out-of-goal=11 own-cycle=13 scope-declared=84 unjustified=3 |
+| utility (orchestrator) | unknown | 292 | 3 | 1.0% | hard-blocked=11 low-severity=157 needs-decision=20 out-of-goal=8 own-cycle=13 scope-declared=80 unjustified=3 |
 | unattributed | claude-opus-5 | 1 | 1 | 100.0% | unjustified=1 |
-| bkit-utility-update-deferrals | claude-opus-5-5 | 33 | 1 | 3.0% | hard-blocked=2 low-severity=13 needs-decision=5 own-cycle=7 scope-declared=5 unjustified=1 |
-| build (orchestrator) | unknown | 256 | 0 | 0.0% | low-severity=247 needs-decision=1 out-of-goal=8 |
-| bkit-utility-update-deferrals | unknown | 101 | 0 | 0.0% | hard-blocked=1 low-severity=35 needs-decision=6 out-of-goal=5 own-cycle=12 scope-declared=42 |
-| bkit-plan-generate | unknown | 45 | 0 | 0.0% | hard-blocked=1 needs-decision=1 own-cycle=1 scope-declared=42 |
-| bkit-plan-update | unknown | 43 | 0 | 0.0% | hard-blocked=2 low-severity=2 own-cycle=3 scope-declared=36 |
-| bkit-design-update | claude-opus-5-5 | 22 | 0 | 0.0% | hard-blocked=2 own-cycle=1 scope-declared=19 |
+| bkit-ship-deferred-sweep | unknown | 2 | 1 | 50.0% | low-severity=1 unjustified=1 |
+| bkit-utility-update-deferrals | claude-opus-5-5 | 32 | 1 | 3.1% | hard-blocked=2 low-severity=13 needs-decision=4 own-cycle=7 scope-declared=5 unjustified=1 |
+| build (orchestrator) | unknown | 307 | 0 | 0.0% | low-severity=285 needs-decision=1 out-of-goal=19 own-cycle=1 scope-declared=1 |
+| bkit-utility-update-deferrals | unknown | 184 | 0 | 0.0% | hard-blocked=2 low-severity=97 needs-decision=6 out-of-goal=13 own-cycle=12 scope-declared=54 |
+| bkit-plan-generate | unknown | 49 | 0 | 0.0% | hard-blocked=1 needs-decision=1 own-cycle=1 scope-declared=46 |
+| bkit-plan-update | unknown | 44 | 0 | 0.0% | hard-blocked=2 low-severity=2 own-cycle=4 scope-declared=36 |
+| bkit-design-update | claude-opus-5-5 | 26 | 0 | 0.0% | hard-blocked=3 own-cycle=1 scope-declared=22 |
 | bkit-plan-generate | claude-opus-5-5 | 21 | 0 | 0.0% | own-cycle=2 scope-declared=19 |
 | bkit-plan-update | claude-opus-5-5 | 11 | 0 | 0.0% | low-severity=3 needs-decision=1 scope-declared=7 |
 | bkit-plan-update | gemini-4-carbon | 11 | 0 | 0.0% | own-cycle=6 scope-declared=5 |
 | bkit-design-generate | deepseek/deepseek-v4.1-flash | 9 | 0 | 0.0% | scope-declared=9 |
+| bkit-design-generate | claude-opus-5-5 | 9 | 0 | 0.0% | own-cycle=2 scope-declared=7 |
 | bkit-utility-update-deferrals | gpt-6.1-sol | 8 | 0 | 0.0% | low-severity=8 |
-| bkit-design-generate | claude-opus-5-5 | 5 | 0 | 0.0% | own-cycle=1 scope-declared=4 |
+| bkit-design-generate | claude-opus-5-6 | 3 | 0 | 0.0% | scope-declared=3 |
 | bkit-plan-update | deepseek/deepseek-v4.1-flash | 3 | 0 | 0.0% | scope-declared=3 |
+| bkit-design-update | claude-opus-5-6 | 2 | 0 | 0.0% | hard-blocked=1 scope-declared=1 |
+| ship (orchestrator) | unknown | 2 | 0 | 0.0% | needs-decision=2 |
 | bkit-design-generate | moonshotai/kimi-k3 | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-design-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-plan-generate | deepseek/deepseek-v4.1-flash | 1 | 0 | 0.0% | scope-declared=1 |
 | bkit-plan-generate | gpt-6.1-sol | 1 | 0 | 0.0% | scope-declared=1 |
 | design (orchestrator) | claude-opus-4-8 | 1 | 0 | 0.0% | unspecified=1 |
 | migrate (orchestrator) | unknown | 1 | 0 | 0.0% | unspecified=1 |
-| ship (orchestrator) | unknown | 1 | 0 | 0.0% | needs-decision=1 |

### .cursor/commands/manage.md
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index c11601cad..d02cc9e9d 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -17,14 +17,16 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 **Start:**
 
 - **Desktop:** the Agents Window, on `grok-4.7` at `high`.
-- **CLI:** `grok -m grok-4.7 --effort high`, with the owner's `--permission-mode`, in a trusted folder, because bkit's permission rows load only there.
-- **Phone access:** `/remote`, then Enter on **Remote Control** until it reads `Connected`.
+- **CLI:** `cursor-agent --model grok-4.7-high`, plus the owner's choice of `--auto-review` or `--force`. The effort is part of the model ID.
+- **Phone access:** None is confirmed on the CLI.
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
 
-**Scope:** Every sub-issue under the parent or milestone, except the parent itself and standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
+**Scope:** Every issue below the parent, at every level, except standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
 
-- `Until: ship` runs every phase. `Until: plan` runs only prep mode (§ Route and start workers, step 4).
+- Look up the sub-issues of every issue you find, because the tracker lists only one level at a time.
+- **If** the parent is a milestone, or an issue that stands for one → take every issue in that milestone and everything below them, except issues set to another milestone.
+- `Until: ship` (`ship` mode) runs every phase. `Until: plan` (`plan` mode) limits the run to the work in § Route and start workers, step 4.
 - `Landing: local` runs workflows with `publish=false` and lands builds on local `dev` (§ Review and land).
 - `Landing: pr` runs builds with `publish=true`, and is the owner's yes for every build branch push and PR under the parent.
 - `Local builds` caps the local builds that can move. It may exceed the test slots, because model-only steps need none. A blocked build (owner pause, or parked behind another build) holds no slot.
@@ -39,19 +41,25 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 - **Host tools:** Take every host action from § Host tools. An action marked `(probe)` is untested: try it on a throwaway worker before you rely on it.
 - **Plain English:** Lead with the answer, name each term once, and keep paths, commands, keys and numbers exact.
 - **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, with repo credentials for read-only checks. Leave the owner only what needs their sign-in, portal or approval.
-- **Big reads:** Hand each read over 200 lines (a log, diff, transcript, comment thread or file) to a read-only subagent with one question, and keep only its answer.
+- **Subagents:** Hand work that would fill this chat to a helper (your own subagent), and keep only its result. Pushes, landings, approvals and owner questions stay with you.
+  - **Reading (read-only):** anything over 200 lines, such as a log, diff, transcript, comment thread or file.
+  - **Research (read-only):** sweeping issues, checking plans, tracing a change through its dependent files, and gathering evidence for a question or pause.
+  - **Debugging:** a failed push, pre-push hook, CI run or check on `dev`, permitted fixes included.
 - **Reused agents:** Where a step has a worker run a bkit agent (`@bkit-…`), append exact Read / Create paths to its call. **If** the agent reports a missing input or stalls → have the worker do that job from the same paths, and log a friction row.
 - **Failed host tool:** Log it with `bkit ledgers append --ledger=friction --rows={FILE}`, use a permitted fallback and tell the owner which capability is unavailable.
 
 **Contract:**
 
-- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 4-5).
+- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 5 and 10).
 - **Mandate:** Start, message, stop and close workers, run workflows per `Landing`, review and squash-land local builds on `dev`, and push `dev` ONLY under § Push.
 - **Speed:** Save time constantly. At every start, wait, hand-off and landing, ask what can start now, what can overlap and what need not run twice, and act on it.
 - **Commits:** Approve routine local step commits and `bkit steps finish --post`. Fix and commit lint or format failures on `dev` with the repo's own scripts.
 - **Follow-up issues:** This prompt is the run-start `manage-permission` grant for up to five follow-up issues under the parent. Search open issues before filing one.
 - **One manager:** Keep this chat and its model for the whole run, including after compaction.
-- **Parent:** `{PARENT}` = the issue or milestone that the owner names with the command. **If** none is named → ask for it before anything else.
+- **Parent:** `{PARENT}` = the one issue or milestone this run works on, taken from whatever the owner gives with the command.
+  - A comment link → the issue the comment is on.
+  - A list of issues → the closest parent they all share, else their milestone. Only the listed issues and everything below them are in scope.
+  - **If** none fits, or more than one still does → ask before anything else.
 - **Run settings:** The header holds the defaults.
   - A setting that the owner gives with the command (e.g. `landing=local local=2 cloud=4`) or later in this chat wins over the header.
   - Open your first message with every setting and its value, mark the defaults, and say that the owner can change any of them by replying. Carry on without waiting for an answer.
@@ -71,7 +79,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 
 ## Host tools
 
-**Surface:** `GROK_AGENT=1` in a shell command → CLI (Grok Build: `grok`, `agent` or `cursor-agent`), else desktop `(probe)`. Use only that column.
+**Surface:** `CURSOR_INVOKED_AS` is set in a shell command → CLI (`cursor-agent`), else desktop `(probe)`. Use only that column.
 
 **Models:** Manager `grok-4.7` at `high`, worker `grok-4.7` at `medium`, landing reviewer a fresh worker.
 
@@ -81,12 +89,12 @@ Manage — Run one parent issue or milestone to completion, only when the owner

<!-- prettier-ignore -->
 | Action | Desktop | CLI |
 | --- | --- | --- |
-| Start worker | `Task`. Manager, worker and helper is the maximum depth `(probe)`. | `Task`. Depth is 5 or 1, so check that `subagents.max_depth` allows a worker's helpers `(probe)`. |
-| Message / return | `Task` with `resume` for an idle worker. Messaging a busy one may fail. Completion wakes you. | `SendToAgent`. Completion wakes you. |
-| Wait | End the turn. No timer is confirmed `(probe)`. | End the turn with one background `sleep` as the timer. Its end wakes you. |
+| Start worker | `Task`. Manager, worker and helper is the maximum depth `(probe)`. | `Task` with `run_in_background`. A worker can start its own helpers. |
+| Message / return | `Task` with `resume` for an idle worker. Messaging a busy one may fail. Completion wakes you. | `Task` with `resume` for an idle worker. Completion wakes you `(probe)`. |
+| Wait | End the turn. No timer is confirmed `(probe)`. | End the turn with one background `sleep` as the timer. Its end wakes you `(probe)`. |
 | Approval prompt | Unknown `(probe)`. | In your chat. |
 | Close worker | The owner's Stop button. No agent tool is confirmed. | The owner's `Ctrl+C` in the worker's view. No agent tool is confirmed. |
-| Read quota | Settings, Plan & Usage (the owner reads it). | `grok usage` |
+| Read quota | Settings, Plan & Usage (the owner reads it). | `/usage` in the chat (the owner types it). |
 | Alerts | System notifications. | Terminal alerts, only while unfocused. |
 
 - **Close check:** Verify every close. Retry once on a busy or hook refusal, and report any that remains.
@@ -95,7 +103,6 @@ Manage — Run one parent issue or milestone to completion, only when the owner
   - **Start:** `POST /v1/agents` with `repos[0].startingRef` = `feat/{FID}`, `workOnCurrentBranch: true` and `autoCreatePR: false`. Send the brief as its prompt. A refused start means that no cloud place is free.
   - **Message:** `POST /v1/agents/{id}/runs`. It answers `409 agent_busy` while a run is active.
   - **Read:** the state of the run whose ID the start or the last message returned.
-- **CLI message limit:** Agents can send 16 messages to the main chat and 64 per session until the owner writes again. Ask workers for one message per real stop, and warn the owner before the limit stalls the run.
 - **Brief lines:**
   - State every push and destructive-command limit, because bkit's guards miss most shell commands on the CLI, and on desktop they are proven only in the IDE.
   - Desktop only: Never end your turn while a background command of yours is running. Its completion notice will not wake you. Wait for it inside the turn with short bounded checks of its log, then carry on.
@@ -122,11 +129,13 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Recover as in § Watch and recover context, step 5.
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
-5. Create `<git-common>/bkit-outbox/manage/{PARENT}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
+5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
    - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
-8. **If** the repo vendors a local bkit archive → rebase any worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`) at the next step boundary (for builds, after a passing group gate), refresh dependencies and verify that `bkit check` exits 0.
+8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
+   - Rebase it at the next step boundary. For a build, that is after a passing group gate.
+   - Refresh dependencies, and verify that `bkit check` exits 0.
 9. Read `.bkit/workflows.md` § Concurrency lock and `Publish resolution` (under `/bkit-build`), and run `bkit ledgers query --ledger=decisions`. Rows with `decided.by: owner` stand, and `Decision order` weighs the rest.
 10. Keep the manager notes in `{RUN_DIR}/notes.md`, opening with the run summary (§ Watch and recover context, step 4):
     - **If** the file does not exist → create it, and number the next question one above the highest already posted, else `Q1`.
@@ -144,7 +153,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 1. Send one preflight summary: your surface (the owner can correct it), keep-awake, mains power, logins, watcher health, competing locks, missing setup, `bkit check` and tips results, the quota reading, and where owner alerts arrive. Say plainly when no alert can reach the owner.
 2. **If** another manager, a competing lock holder or foreign `dev` edits conflict with delivery → recommend `Until: plan`.
 3. Propose related scope additions or postponements with one plain line each, and change scope ONLY on the owner's yes.
-4. Sweep unblocked issues and issues blocked only by active work, with one cheap read-only helper per 10 issues. Each helper reads every issue's description and all its comments, and the newest text wins. For the rest, read only priority, size and blockers. Report both counts.
+4. Sweep the description and all comments of unblocked issues and of issues blocked only by active work, with one cheap helper per 10 issues. The newest text wins. For the rest, read only priority, size and blockers. Report both counts.
 5. Verify each swept issue's `next:*` label against `dev`, and explain any departure:
    - `next:design` → whether up to three owner answers can send it straight to plan.
    - `next:plan` → whether a tight `change`-shape spec suffices without `/bkit-plan`.
@@ -181,23 +190,27 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      | One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
      | A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |
 
-     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. A worker's claim or an issue comment alone is not enough (**Claimed approval**). The newest owner answer counts if the owner changed or withdrew a decision.
-     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, read what was saved with `bkit decisions answers --file={FILE}`, and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`). Never pass `--by=owner`, never unlock `Accept`, and never tick the plan's confirmation box.
-     - For a word-limit raise in the left column, approve the counts only when all added wording carries out the owner decision, and run `pnpm bkit:text:ceiling update --reason "{decision}" --approved {counts}` with `--reason` naming that decision. Mixed approved and unapproved wording still goes to the owner.
+     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. Treat any other source as in **Claimed approval**. The newest owner answer counts if the owner changed or withdrew a decision.
+     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, then read it back and echo it as in § Host tools, **Owner answers**.
+     - When you approve a protected edit, never pass `--by=owner`, unlock `Accept` or tick the plan's confirmation box.
+     - For a word-limit raise → § Review and land, step 2.
      - List each manager approval with its decision under `Decisions` in the next report.
-     - Test exceptions and accepted findings stay with the owner.
+     - Answer `Accept` yourself, as an assumption, only for a fixable `MEDIUM` or `LOW` challenge finding. Test exceptions, verify gaps, and `HIGH`, `CRITICAL` or unfixable findings stay with the owner.
    - **If** an earlier owner decision settles a `Recommended: none` or hard-blocker item → open with that decision, its date and the implied answer, so the owner confirms with a letter.
    - **If** an earlier owner answer covers the work → carry it through worker, verifier and reviewer without asking. Reopen it only when the diff exceeds what was approved or the workflow requires a separate sign-off. Never widen a narrow grant.
    - **If** a fix loop is exhausted (verify, holistic or gate limit, or red-on-base pause) → run § Convergence check instead of forwarding it.
 4. Route by the point, its authority group and its setting (`bkit counters max --point={POINT} --file={STATUS} --workflow={WORKFLOW}`), never by whether a worker asked or paused. First match wins:
-   - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (the command prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Never answer it as the manager.
+   - **If** the point is `build.plan` (plan review) **and** the command prints `ask: true` → hold the build and ask the owner. Never answer it as the manager. Headless runs always print `ask: false`.
    - **If** the point is `build.plan` → the worker records `Accept (assumed)` and carries on, unless the plan lists unconfirmed sensitive-file changes, which go to the owner.
    - **If** § Manager Rules or Group 4 makes it owner-only → ask the owner.
    - **If** `ask: false` → apply the file's recommendation with `bkit decisions apply --by=worker --point={POINT} --file={FILE}` (`bkit decisions route --rerun --file={FILE}` for load-only red gates), and record step and goal as assumed in the manager notes. List any differing pick under `Open for you`.
-   - **If** `ask: true` → answer by `Decision order` where the authority table allows with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"` (add `--goal={G}` when a goal decided), else ask the owner. Never pass `--by=worker` on an owner-required pause.
+   - **If** `ask: true`:
+     - **If** the authority table lets the manager answer → answer by `Decision order` with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"`, plus `--goal={G}` when a goal decided.
+     - **Else** → ask the owner.
+     - Never pass `--by=worker` on an owner-required pause.
 5. Ask in rounds. At kickoff and at every later pause, show all pending independent questions together, each once. Never hold back an urgent one to fill a round, and go one at a time when the owner asks.
    - **If** the owner says they are leaving → look ahead, and ask everything in one round before they go:
-     - Have one read-only helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
+     - Have one helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
      - Include plans ready for review, exact protected edits, landings that could break running builds, foreign commits that would block a push, and commands only the owner can run.
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
@@ -206,15 +219,14 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
    - First trace each change through every dependent file, check and registry, so that one question carries every affected file, check, retry budget, stop condition and predictable protected edit. Keep independent decisions separate.
-   - Open with the issue's link and full title, the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
+   - In each question, give the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
    - **If** a rule forces a second owner approval for mechanical work → name that rule in the ask, and propose a narrow upstream change.
    - Shape each question per `.bkit/authoring.md` § Workflows Only, **Human questions**. Number `Q{n}` across the whole run, and keep a pause's option wording and letters exact.
    - **If** an option has choices of its own → number them under its letter (`B.1`, `B.2`), and use the full pick in the recommendation (`I recommend B.1`) and in the reply line (`Q7 B.1`).
-   - Sort each round in chat into two groups. First match wins:
+   - Sort each round in chat into two groups, and show **Routine sign-off** first. First match wins:
      - **Needs your decision:** no option is recommended, `Decision order` leaves it open, or the recommendation departs from a recorded decision or an owner's answer, changes scope or trades one goal against another. Show each in full, with what the recommendation costs.
      - **Routine sign-off:** the recommendation follows from an earlier owner decision, a rule or a precedent. Give each one line: what it approves, and the decision, rule or precedent behind it. Its question comment holds the full question.
      - **Else** → **Needs your decision**.
-   - Show **Routine sign-off** first, then **Needs your decision**.
    - Close with one fenced block per thing the owner sends or runs:
      - One reply per group, in the same order, giving every question in it its recommended pick (`Q7 B.1, Q8 A`, with `Q9 ?` where none is recommended), in place of any `yes` reply. Say that either reply is valid alone.
      - Each terminal command, per `Human-run commands` and preview-checked where possible.
@@ -245,7 +257,11 @@ Manage — Run one parent issue or milestone to completion, only when the owner
    - After a second identical block, inspect the last command and simplify its shape without evading any permission check.
    - Respect host refusals, and never retry one through another agent. Your own planned landing and board moves are not retries of a worker's refusal, so run them yourself.
 8. Return a broken existing promise to the writer, and refer any proposed change to one to the owner.
-9. When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit. Check challenge tasks against `Project Rules` before code runs, check before plan acceptance that the test-first runner can run every planned test, and catch plan-text gaps before the last holistic round.
+9. Keep plans consistent:
+   - When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit.
+   - Before plan acceptance, check that the test-first runner can run every planned test.
+   - Before code runs, check challenge tasks against `Project Rules`.
+   - Before the last holistic round, catch plan-text gaps.
 10. Count an instruction to a busy worker as received only once it replies, because delivery can take hours.
 
 ## Route and start workers
@@ -257,21 +273,23 @@ Manage — Run one parent issue or milestone to completion, only when the owner
    - Decided wording, docs or a tiny leftover fix with no new test → one helper writes it, then review and commit on `dev`.
    - Cross-step contract, schema, API or CI break, more than 10 tasks or a required pre-build review → `/bkit-plan` (1-2 task groups).
    - Unknown options or multi-PR shared design → `/bkit-design`. **If** up to three owner decisions settle it → park, record the answers, then route to plan or build.
-   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build` (`/bkit-plan` after two `bkit tests plan-check` Plan Convert failures).
+   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build`. **If** `bkit tests plan-check` fails twice in Plan Convert → `/bkit-plan`.
 2. For size L or larger, post three plain sentences on the end state and who writes what, and get the owner's yes unless a standing rule covers it.
 3. For a monitoring bug, first read last-seen date and event count from the error tracker, and put them in the brief.
-4. **Prep mode (`Until: plan`):**
+4. **`plan` mode:**
    - Run only design, plan, refresh, spec tightening, tracker upkeep and decision capture.
    - Correct `next:*` labels in either direction, and land docs locally with the foreign-edit check (§ Review and land, step 7).
    - Take no test slot, start no build and make no push. Revisit externally blocked issues when dependencies land.
 5. Carry each issue through its phases. Queue each hand-off for step 6 with a fresh worker briefed from the landed files, and close the finished worker:
    - Design landed → `/bkit-plan`. Plan landed → `/bkit-build`. **If** an open question is owner-only → park the issue, ask, and hand it on once answered.
-   - Build finished → § Review and land. **If** `Landing: pr` (branch pushed, PR open, CI started) → run only its steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+   - Build finished:
+     - **If** `Landing: pr` → the branch is pushed, the PR open and CI started. Run only § Review and land, steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+     - **Else** → § Review and land.
    - Failure Path with `next:debug`, or red CI on a build's PR:
      - **If** `Landing: pr` → `/bkit-debug`, then back to the build or ship it came from.
      - **Else** → § Workarounds, **Debug under `Landing: local`**.
    - A build stuck in its own fix loop stays with § Unsticking a worker.
-6. Start a worker only when it can run to its next real stop (no `"plan, then hold"` chats).
+6. Start a worker only when it can run to its next real stop, never to plan and then hold.
    - Use one worker per issue per phase, reused for retries, on the worker model in § Host tools.
    - Before every build start, check § Quota, the cap for its kind (`Local builds` or `Cloud builds`), free test slots, landed blockers and live clashes on the same files. Never wait for machine load: model-only work runs at any load, and bkit's test commands wait by themselves (`bkit.testing.maxLoadPerCore`).
    - Before every wait, check the queue. **If** a slot is free or every running build is blocked → start the next ready item that touches no file a blocked build is changing and needs none of its work on `dev`. Record each skipped item with its reason in the manager notes. **If** nothing can start → state the specific reason in the status comment.
@@ -281,7 +299,8 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Add its questions to the open round, and repeat this each time the new work stops too.
    - Let blocked builds resume even when that takes the count above its cap. Respect explicit stops.
 7. Verify each spawned worker's and reviewer's actual model and effort against its pin before assigning work, and fix a mismatch where the host exposes a setter. Before starting the rest of a batch, and for each replacement worker or changed checkout, check the live worker too, because a saved profile does not prove what it can do:
-   - It can write in its checkout (a read-only reviewer needs no write access), start its own helpers and get a report to you.
+   - It can write in its checkout, unless it is a read-only reviewer.
+   - It can start its own helpers and get a report to you.
    - The owner can see its approval prompts.
    - Report what you cannot see as unknown.
    - **If** a check fails → hold only the affected work, use the fallback in § Host tools, and tell the owner the missing permission or tool, the worker, the effect and the smallest fix. NEVER widen permissions automatically.
@@ -289,7 +308,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
    - Give each worker and reviewer its branch and absolute checkout path once they exist, and verify both on start, resume and handoff.
    - Follow the workflow's lookup rules there. **If** the language server's target or isolation is uncertain → search the worktree by explicit path. Never switch a shared server to inspect another worker's code.
    - Once the worktree exists, have the worker run `git merge dev --no-edit` before its next step. **If** it conflicts → abort and report.
-   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the full test run cover the code that lands.
+   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the test run cover the code that lands.
 9. List pre-existing edits from `git status --short` (ledgers included), set the issue to `In progress` and read it back.
 10. Send a brief naming:
     - Issue link and title, workflow with `#{N} publish={false|true}` per `Landing`, model and return address.
@@ -299,6 +318,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
     - `.agents/rules.md`, naming its managed-run worker rules (§ Orchestrator Rules, `Workflows & Process`).
     - The worker lines in § Workarounds and any brief lines in § Host tools, copied from `{RUN_DIR}/prompt.md`, not from memory.
     - Under `publish=false`, the stop before remote close (`bkit branches land` for design and plan) and the final branch SHA request.
+    - For a build under `Landing: local`: add only `--changed-since=feature-base` to the `tests run` command in Step 12 — Run Tests, because the push runs the full suite. Never skip the step, because an untested build can still reach landing.
 11. Replace a worker without asking in these cases: a host safeguard stopped it, it is superseded or blocked on the owner for several hours, or it has compacted 3 times and is between steps.
     - Record its open decisions, unfinished helper work and current commit.
     - Close it, and ignore its late messages.
@@ -313,8 +333,9 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 2. Budget by priority, remaining gates, landing and stand-down reserve, and the earliest binding reset. Reduce helpers or use one reviewer when tight. Ask the owner before switching providers, and record an approved switch in the manager notes.
 3. Hold new builds at the weekly cutoff, or earlier when a weekly or rolling window cannot cover the next build plus active work, landings and the stand-down. Design and plan may continue while the reserve covers them.
 4. **If** you cannot read the meter → try the fallback in § Host tools, then ask the owner once per run for a reading or standing policy. Until they answer, hold new builds and continue active work.
-5. On entering drain:
-   - Hold new builds, finish and land active work within reserve, update the status comment, and send one owner alert with affected limit, usage and reset.
+5. While step 3 holds new builds:
+   - Finish and land active work within the reserve.
+   - Update the status comment, and send one owner alert with the affected limit, usage and reset.
    - Before exhaustion, run § Stand down.
 6. Read a fresh meter at reset before refilling slots.
 
@@ -347,14 +368,22 @@ Manage — Run one parent issue or milestone to completion, only when the owner
    - Git, the worktrees and the tracker's current state win over the notes, and the notes win over older comments.
    - Never dispatch a task that is already running.
    - Replace lost workers from saved state, on a restart only after § Set up the run is finished.
-6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits. Require >= 40 GB free disk space before a new worktree.
+6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits.
 7. **If** tests or a push stall on the load limit on macOS, or 1-minute load exceeds 15 there → measure load, swap, `fseventsd` CPU and resident memory, and heavy non-bkit watchers (`ps -o pid,pcpu,rss,comm`).
    - **If** `fseventsd` exceeds 100% CPU across three checks 1 minute apart, or exceeds 1 GB resident memory while load is above the test limit or swap is heavily used:
      - Hold new test-heavy builds, and re-measure once the owner has acted.
      - Send the owner one alert with the measurements, `sudo killall fseventsd` (cost: a one-time Time Machine rescan and brief Spotlight re-index) and the heavy watchers to quit (e.g. OrbStack, other coding-app helpers).
      - Never run `sudo` or quit user apps yourself.
    - Refer other hung services to the owner.
-8. Answer status requests or stop an owner-named issue, then continue other eligible work.
+8. Keep disk space free:
+   - Before a new worktree, require at least `bkit.workflows.worktrees.minFreeGb` GB free (`package.json`, 20 by default).
+   - Finish, review and land a build that is nearly done before you start new local work, because its worktree can go only once it has landed. Cloud builds can start meanwhile.
+   - After each landing, after each finished review and at every watchdog, delete what this run made and no longer needs: review copies, test installs, extra checkouts, finished helpers and timers (`Own cleanup only`).
+   - Before you delete something, look at what it holds, and check that nothing uses it and that it has no commit or edit that exists nowhere else. Keep the scripts, results and logs that a later review needs.
+   - Tell every review helper to delete nothing, because a bulk removal can leave it waiting at an approval prompt. Clean up after it yourself.
+   - **If** space still runs short → land first, then clean up, and only then hold new worktrees.
+   - Record the freed space in the manager notes, not in a message to the owner.
+9. Answer status requests or stop an owner-named issue, then continue other eligible work.
 
 ## Stand down
 
@@ -408,8 +437,11 @@ Use on `bkit workflows fail` exit 8 (`handoff: "manager"`), from § Convergence
 ### Unstick by hand
 
 1. Tell the owner in one plain message what stalled, why retries cannot clear it, the exact tasks left and the re-entry step, and wait for their yes.
-2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. Then have it run affected tests, write `manual-finish-{N}.md` in the run's log folder, and tick completed task boxes only (never gate checklists). It NEVER hand-edits `status.jsonl`.
-3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand (with a decision row) only if the engine still cannot continue.
+2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. It NEVER edits `status.jsonl` by hand. Then have it:
+   - Run affected tests.
+   - Write `manual-finish-{N}.md` in the run's log folder.
+   - Tick completed task boxes only, never gate checklists.
+3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand only if the engine still cannot continue, and record a decision row for it.
 
 ## Proportionality and simplicity check
 
@@ -430,13 +462,17 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 
 1. Read `build-summary.md`, both `build-challenge-*.md`, the diff, open assumed acceptances and new friction rows.
    - Check for unrequested guard or allow-list changes, ledger entries, oversized skill installs, vendored manifests and out-of-criteria work.
-   - **If** `Landing: local` → once any docs fix for the issue is on the branch (the sweep fails on docs that do not match the code), have the worker run `@bkit-ship-deferred-sweep` with the plan, `build-summary.md` and the branch diff against `dev` as Read and `deferred-sweep-{N}.md` in the run's log folder as Create. A `FAIL` goes back to the same worker.
+   - **If** `Landing: local` → have the worker run `@bkit-ship-deferred-sweep`:
+     - Wait until any docs fix for the issue is on the branch, because the sweep fails on docs that do not match the code.
+     - Read: the plan, `build-summary.md` and the branch diff against `dev`.
+     - Create: `deferred-sweep-{N}.md` in the run's log folder.
+     - **If** `FAIL` → send it back to the same worker.
    - **If** `tests green` reports `taken-over → passed` with no red recorded → require an old-versus-new evidence pair before landing.
    - Every open assumed acceptance, unreviewed plans included, is reported: by `/bkit-ship` under `Landing: pr`, and by you under `Landing: local`. Never add a question of your own about one, or hold a landing for one. **If** `/bkit-ship` asks about one → § Decisions and worker pauses, step 4.
-2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling` (here and on mid-build ceiling pauses):
+2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling`, both here and on a word-limit pause during a build:
    - **If** genuine new wording raises the count:
-     - Verify that the edits are staged (the script counts staged text only), and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
-     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, run the printed command with `--reason` naming that decision, and list the approval under `Decisions` in the next report.
+     - Verify that the edits are staged, because the script counts staged text only, and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
+     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, and run the printed command with `--reason` naming that decision.
      - **Else** (including mixed approved and unapproved wording) → show the counts to the owner, and run the printed command after the owner's yes in chat.
      - Never recommend trimming equal filler to stay word-neutral.
    - **If** the count shrinks → run its `lower` action.
@@ -458,18 +494,24 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 9. Post the landing commit on the issue, and add issue and commit to the unpushed list.
    - **If** a build → run `bkit issues labels --phase=merged --write --issue={N}`, close as completed and read back `Done`.
    - **Else** → apply the skipped close's labels and move the board out of `In review` (design → `Backlog`, plan → `Ready`, unless the repo records another rule).
-10. Remove the worktree with `bkit worktrees remove` and `--branch=feat/{FID}`.
-    - **If** refused → record the refusal in the manager notes, never force removal, list it under `Cleanup`, and give paste-ready cleanup commands once free space nears 40 GB or a locally squash-landed branch has no worktree.
+10. Right after the landing, remove the worktree and its branch with `bkit worktrees remove --fid={FID} --branch=feat/{FID}`.
+    - **If** refused:
+      - Never force the removal.
+      - Record the refusal in the manager notes, and list it under `Cleanup`.
+      - Give paste-ready cleanup commands once free space nears the limit (§ Watch and recover context, step 8) or a locally squash-landed branch has no worktree.
     - Keep the completed workflow lock for the next run.
     - Close the worker, and queue the issue's next phase (§ Route and start workers, step 5).
 
 ## Push
 
-1. In `ship` mode, push after roughly five local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
+1. In `ship` mode, push after three local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
 2. Right before the push, inspect `git log origin/dev..dev`. **If** a commit is neither a landing from this run nor the run's own records → stop, list it and ask the owner.
 3. Check `bkit ci skip-token --ref=HEAD`. **If** code sits under a trailing docs-only `[skip ci]` commit → add a bare `chore: trigger CI` commit.
 4. Push the checked commit by SHA (`git push origin {SHA}:refs/heads/dev`), because other chats can commit on `dev` while the pre-push hook runs.
-5. **If** the push fails → stop the batch and keep the local history. Never retry automatically, even for a known flaky test. Name the batch's landings, so that each can be tested alone. The guard's one-time refusal of a push is not a failure.
+5. **If** the push fails (the guard's one-time refusal is not a failure):
+   - Stop the batch and keep the local history.
+   - Never retry automatically, even for a known flaky test.
+   - Name the batch's landings, so that each can be tested alone.
 6. Keep each landing on the unpushed list, across restarts too, until `origin/dev` contains it. Its issue is already closed, so the list is the only place that shows it.
 7. Check the pushed run with the repo's CI CLI (e.g. `gh run list`). **If** the push or CI exposes a defect → find the landing with `git log {OLD}..{NEW} -- {FAILING_FILE}`, reopen only that issue and fix it next. A network or CI outage alone reopens nothing.
 
@@ -489,29 +531,29 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
   - Keep the original red and every assertion, then require the type check, the adjacent cases together and full verification. A run selecting zero files proves nothing.
   - **If** an owner exception (`TEST EXCEPTION`) is still needed → before asking, for each test:
     - Show the earlier failure beside the rewrite: what changed in the test and which assertion failed.
-    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit (never the build worktree), then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
+    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit, never in the build worktree, then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
     - Ask only about tests that still lack proof, naming the missing evidence.
 
 ## Workarounds
 
 Each item routes around a current engine gap:
 
-- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
+- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
-- **Local-only sync and gate scope:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing. `bkit:gate:changed` omits `bkit:slop:delta`.
-- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief and run § Convergence check (only a refused code edit creates a takeover).
+- **Local-only sync:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing.
+- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief, because only a refused code edit creates a takeover, and run § Convergence check.
 - **Early effort raise:** **If** you answer a worker's fix-loop pause with `Try again` (trend `stuck` or `worse`, the same gap reported again, or an attempt limit the owner extended) → raise that worker one step first, as in § Unsticking a worker, step 3. Restore `medium` once the check passes, and otherwise carry the raise into that section.
-- **Worker lines (put them in every brief, and send a changed one to every running worker):**
+- **Worker lines:** Send a changed line to every running worker.
   - Start every agent that a step names, several at once where the step says parallel. **If** one cannot start → stop, and report the exact error.
   - Pass this brief's ask rules on to every agent you start.
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer (one retry). The workflow's own gate and `steps finish` commands get no kill timer.
+  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
@@ -522,55 +564,71 @@ Each item routes around a current engine gap:
 
 ### Cloud builds
 
-Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) lands. They need `Landing: local` and a host with a cloud route (§ Host tools, **Cloud builds**), and they run `/bkit-build` only. **If** either is missing → keep `Cloud builds` at 0, and tell the owner why.
+Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host tools gives no cloud route **or** `package.json` `bkit.cloud.environments` holds no ID for this host → start no cloud build, and tell the owner why.
 
 1. Before the first cloud build of a run:
-   - Check that `package.json` `bkit.cloud.environments` holds this host's environment ID, and start every session in that environment, never in the host's default one.
-   - Run `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled` → run no cloud builds in a public repo or one whose visibility you cannot read, and warn the owner once in a private one.
-   - Check that no workflow in `.github/workflows/` starts on a push to a `feat/*` branch. **If** one does → ask the owner first.
-   - Ask the owner once per run for the short push checks: a protected edit to `.husky/pre-push` that runs `bkit:gate:min` when one of this run's cloud branches is pushed alone ([exact lines](https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527)). Without it, every push runs the full checks.
-2. Pick issues whose checks can run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot, but it uses the same quota (§ Quota).
+   - Read the repo's visibility and push protection with `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled`:
+     - **If** the repo is private → warn the owner once.
+     - **Else** → run no cloud builds.
+   - **If** a workflow in `.github/workflows/` starts on a push to a `feat/*` branch → ask the owner first.
+   - Ask the owner once per run to approve this protected edit for each cloud branch, because every push runs the full checks without it. It goes before the first `elif` of the gate choice at the end of `.husky/pre-push`:
+
+     ```sh
+     elif [ "$BRANCH" = "feat/{FID}" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
+       pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
+     ```
+
+2. Pick issues whose checks run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot but uses the same quota.
 3. Start the build from local `dev`:
    - Read `git log origin/dev..dev`, because the branch takes every unpushed commit to GitHub. **If** one is foreign to this run → ask the owner before you push it.
-   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout. Commit the approved hook lines on the branch as a commit of their own, and note its SHA.
+   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout.
+   - Commit the approved hook edit on the branch as a commit of its own.
    - Add the FID to `active`, and push ONLY `feat/{FID}`.
-   - Start the session. Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
-   - Keep the session ID, the hook commit and the last SHA you saw on GitHub in the run summary.
-4. Write the brief from § Route and start workers, step 10, with the lines below. They replace the worker lines on `publish=false`, on messages to the manager and on rebasing:
-   - Fetch with `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`, and stop unless the branch is at `{SHA}`. Switch with `git switch -c feat/{FID} --track origin/feat/{FID}`, repeating it once if the guard holds it. Then install dependencies and read `.agents/rules.md` from the branch.
+   - Start the session in the recorded environment, never in the host's default one.
+   - Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
+   - Keep the session ID, the hook commit and the last SHA seen on GitHub in the run summary.
+4. Write the brief from § Route and start workers, step 10. These lines replace its worker lines on `publish=false`, manager messages and rebasing. They also replace the `dev` merges in § Route and start workers, step 8, because the cloud machine cannot see unpushed `dev` commits:
+   - Run `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`. **If** the branch is not at `{SHA}` → stop.
+   - Run `git switch -c feat/{FID} --track origin/feat/{FID}`, and repeat it once if the guard refuses it.
+   - Install dependencies, then read `.agents/rules.md` from the branch.
    - Work in this clone on this branch. It is ahead of `origin/dev` on purpose, so never rebase it or reset it to `origin/dev`.
    - Push with `git push origin feat/{FID}`, alone in its command, after the plan, after each passed task group and before you end a turn. NEVER push another branch, force a push, skip the push checks or open a PR.
-   - **If** a push is refused twice, or GitHub holds a commit you lack → stop and report it.
-   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Push the plan and end your turn without recording an answer.
-   - Whenever you stop, post an issue comment titled `Cloud build stopped` that gives the reason and any question word for word. The manager sees your pushes and comments, not that you went idle.
-   - Stop after the Build Challenge step, before the full test run, because bkit opens a PR for a cloud build that it closes. Push, and title the last comment `Cloud build handed to the owner's computer`.
-5. Answer a pause on this computer, because a cloud session may refuse to record an answer that you only pass on:
+   - **If** a push is refused twice **or** GitHub holds a commit you lack → stop.
+   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Then push the plan and end your turn without recording an answer.
+   - At every stop, post an issue comment titled `Cloud build stopped` with the reason and each question word for word, because the manager sees your pushes and comments, not that you went idle.
+   - Stop after the Build Challenge step, before Step 12 — Run Tests, because bkit closes a cloud build by opening a PR. Push, and title the last comment `Cloud build handed to the owner's computer`.
+5. Record each answer on this computer, because a cloud session may refuse one that you only pass on:
    - Fast-forward `.worktrees/{FID}` to the pushed SHA, and compare the pause with what the owner approved.
-   - Record the answer there with `bkit decisions apply`, commit it, and push only that branch.
-   - Tell the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and goes on.
+   - Run `bkit decisions apply` there, commit the answer and push only that branch.
+   - Send the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and carries on.
 6. Watch from here, because no cloud worker can wake you:
-   - Keep one background watcher that polls GitHub about every 45 seconds, and ends on a new SHA or a new worker comment on any cloud build.
-   - At every watchdog, read each session's state too. **If** it is idle with no new push or comment → read its log, because it may have stopped without saying so.
+   - Keep one background watcher that polls GitHub every 45 seconds and ends on a new SHA or worker comment on any cloud build.
+   - At every watchdog, read each session's state. **If** it is idle with no new push or comment → read its log, because it may have stopped silently.
    - After each push of code, fast-forward the worktree and start the landing review of the new commits (§ Review and land, step 3).
-7. Finish every cloud build on this computer, in a `Local builds` place:
-   - Hand it over early when a check fails there because of the machine and not the change. Start no repair round for that.
-   - Keep one writer per branch: tell the session to push and stop, and check that it is idle before a local worker starts.
-   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false`, full test run included. Then follow § Review and land.
-   - List the branch left on GitHub under `Cleanup`, with the command that deletes it.
+7. Finish every cloud build on this computer, in a `Local builds` slot:
+   - **If** a check fails only because of the cloud machine → bring the build back at once, with no repair round.
+   - Tell the session to push and stop, and check that it is idle before a local worker starts, so that the branch has one writer.
+   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false` and the Step 12 line from § Route and start workers, step 10. Then follow § Review and land, and have the landing reviewer cover the `dev` merge too.
+   - At § Review and land, step 10, leave `--branch` out of the command, because it also deletes the branch on GitHub, the only copy outside this computer until `dev` is pushed. Once `origin/dev` contains the landing, run the command again with `--branch`.
 8. At § Stand down, tell each session to push and stop, and record its ID, SHA and resume step.
 
 ## Reports and finish
 
-1. In every owner message, follow `Tracker issue mentions`, and add one plain line on what each issue covers, even when mentioned earlier.
+1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
 2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
-3. At wave end, run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect, run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`, run landing chores, push and check CI in `ship` mode, and post the wave report on the parent. Say in it how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
-4. Report at wave end, when the owner is needed or on request, in short paragraphs.
+3. At wave end:
+   - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
+   - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
+   - Run landing chores.
+   - In `ship` mode, push and check CI.
+   - Post the wave report on the parent, with how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
+4. Report at wave end, when the owner is needed or on request.
 5. Alert the owner in this chat, the status comment and the `Alerts` route in § Host tools:
    - Alert once when a new owner action appears, when the required action changes or when a resolved blocker returns. Combine reasons that arrive together.
    - **If** the whole run waits on the owner → alert at once, then at most three more times, an hour apart.
    - **If** other work still moves → send no repeat, and keep the open action in the status comment.
    - Send reminders at any interval the owner sets.
-   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an Allow prompt) with its exact step.
+   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an approval prompt) with its exact step.
    - Record each alert sent in the manager notes, so that a restart does not repeat it, and retry one that failed to send.
    - Send the completion alert once at finish.
 
@@ -595,4 +653,8 @@ Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud w
 
 In a finished run's final message, also link the parent report.
 
-> ⛔ **STOP** in `ship` mode when every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent. In `plan` mode, stop when every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report. Remove the `active` file at either stop. Stand down early (§ Stand down) on the owner's stop, a 6-hour whole-run owner wait with nothing else to start, low quota (§ Quota, step 5), or when every remaining issue waits on outside input no active worker can supply. NEVER start a release.
+> ⛔ **STOP** at the first of these ends, and remove the `active` file. NEVER start a release.
+>
+> - **`ship` mode:** Every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent.
+> - **`plan` mode:** Every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report.
+> - **Early, through § Stand down:** The owner says stop, the whole run has waited on the owner for 6 hours with nothing else to start, quota is low (§ Quota, step 5), or every remaining issue waits on outside input that no active worker can supply.

### .claude/commands/manage.md
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index 01f412c9a..19b663365 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -21,14 +21,16 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 **Start:**
 
 - **Desktop:** `claude-opus-5-6` at `high`, in `Bypass permissions` mode.
-- **CLI:** `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 claude --remote-control "Manage {PARENT}" --permission-mode bypassPermissions --model claude-opus-5-6 --effort high`
+- **CLI:** `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h claude --remote-control "Manage {PARENT}" --permission-mode bypassPermissions --model claude-opus-5-6 --effort high`
 - **Required on the CLI:** `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` = `1` (`printenv`), because workers need it. **If** it is missing → give the owner a command that adds it to `env` in `.claude/settings.local.json`. A running chat picks it up without a restart.
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
 
-**Scope:** Every sub-issue under the parent or milestone, except the parent itself and standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
+**Scope:** Every issue below the parent, at every level, except standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
 
-- `Until: ship` runs every phase. `Until: plan` runs only prep mode (§ Route and start workers, step 4).
+- Look up the sub-issues of every issue you find, because the tracker lists only one level at a time.
+- **If** the parent is a milestone, or an issue that stands for one → take every issue in that milestone and everything below them, except issues set to another milestone.
+- `Until: ship` (`ship` mode) runs every phase. `Until: plan` (`plan` mode) limits the run to the work in § Route and start workers, step 4.
 - `Landing: local` runs workflows with `publish=false` and lands builds on local `dev` (§ Review and land).
 - `Landing: pr` runs builds with `publish=true`, and is the owner's yes for every build branch push and PR under the parent.
 - `Local builds` caps the local builds that can move. It may exceed the test slots, because model-only steps need none. A blocked build (owner pause, or parked behind another build) holds no slot.
@@ -43,19 +45,25 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 - **Host tools:** Take every host action from § Host tools. An action marked `(probe)` is untested: try it on a throwaway worker before you rely on it.
 - **Plain English:** Lead with the answer, name each term once, and keep paths, commands, keys and numbers exact.
 - **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, with repo credentials for read-only checks. Leave the owner only what needs their sign-in, portal or approval.
-- **Big reads:** Hand each read over 200 lines (a log, diff, transcript, comment thread or file) to a read-only subagent with one question, and keep only its answer.
+- **Subagents:** Hand work that would fill this chat to a helper (your own subagent), and keep only its result. Pushes, landings, approvals and owner questions stay with you.
+  - **Reading (read-only):** anything over 200 lines, such as a log, diff, transcript, comment thread or file.
+  - **Research (read-only):** sweeping issues, checking plans, tracing a change through its dependent files, and gathering evidence for a question or pause.
+  - **Debugging:** a failed push, pre-push hook, CI run or check on `dev`, permitted fixes included.
 - **Reused agents:** Where a step has a worker run a bkit agent (`@bkit-…`), append exact Read / Create paths to its call. **If** the agent reports a missing input or stalls → have the worker do that job from the same paths, and log a friction row.
 - **Failed host tool:** Log it with `bkit ledgers append --ledger=friction --rows={FILE}`, use a permitted fallback and tell the owner which capability is unavailable.
 
 **Contract:**
 
-- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 4-5).
+- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 5 and 10).
 - **Mandate:** Start, message, stop and close workers, run workflows per `Landing`, review and squash-land local builds on `dev`, and push `dev` ONLY under § Push.
 - **Speed:** Save time constantly. At every start, wait, hand-off and landing, ask what can start now, what can overlap and what need not run twice, and act on it.
 - **Commits:** Approve routine local step commits and `bkit steps finish --post`. Fix and commit lint or format failures on `dev` with the repo's own scripts.
 - **Follow-up issues:** This prompt is the run-start `manage-permission` grant for up to five follow-up issues under the parent. Search open issues before filing one.
 - **One manager:** Keep this chat and its model for the whole run, including after compaction.
-- **Parent:** `{PARENT}` = the issue or milestone that the owner names with the command. **If** none is named → ask for it before anything else.
+- **Parent:** `{PARENT}` = the one issue or milestone this run works on, taken from whatever the owner gives with the command.
+  - A comment link → the issue the comment is on.
+  - A list of issues → the closest parent they all share, else their milestone. Only the listed issues and everything below them are in scope.
+  - **If** none fits, or more than one still does → ask before anything else.
 - **Run settings:** The header holds the defaults.
   - A setting that the owner gives with the command (e.g. `landing=local local=2 cloud=4`) or later in this chat wins over the header.
   - Open your first message with every setting and its value, mark the defaults, and say that the owner can change any of them by replying. Carry on without waiting for an answer.
@@ -75,7 +83,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 ## Host tools
 
-**Surface:** `mcp__ccd_session__start_session` exists (search deferred tools first) → desktop. `CLAUDE_CODE_ENTRYPOINT` = `cli` → CLI. Use only that column.
+**Surface:** Search deferred tools first. `mcp__ccd_session__start_session` exists → desktop. `CLAUDE_CODE_ENTRYPOINT` = `cli` → CLI. Use only that column.
 
 **Models:** Manager `claude-opus-5-6` at `high`, worker `claude-opus-5-6` at `medium`, landing reviewer a fresh worker.
 
@@ -95,20 +103,22 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 - **Close check:** Verify every close. Retry once on a busy or hook refusal, and report any that remains.
 - **Cloud builds:** Claude on the web, from the desktop app or the CLI.
-  - **Start:** `RemoteTrigger` `run` on the repo's saved task `bkit cloud worker` (`list` finds it). It returns the session ID. **If** the repo has no such task → `create` it on the worker model, in the recorded environment, with no schedule. Its prompt only checks the setup (tools, git hooks, `bkit:gate:min`) and then waits for a message. Then `update` it with `clear_mcp_connections: true`, because `create` attaches the owner's connectors.
+  - **Start:** `RemoteTrigger` `run` on the repo's saved task `bkit cloud worker` (`list` finds it). It returns the session ID. **If** the repo has no such task:
+    - `create` it on the worker model, in the recorded environment, with no schedule and a prompt that only checks the setup (tools, git hooks, `bkit:gate:min`) and then waits for a message.
+    - `update` it with `clear_mcp_connections: true`, because `create` attaches the owner's connectors.
   - **Message:** `claude -p "{MESSAGE}" --cloud {SESSION_ID} --output-format json </dev/null`
   - **Read:** `RemoteTrigger` `list_runs` and `get_run_log`, which only you have, not your helpers. `worker_status: idle` also shows while a background helper works, and `last_run.status: SUCCEEDED` does not mean that the build is finished.
   - **Brief lines for cloud workers:**
     - `gh pr`, `gh issue` and GitHub Projects calls are blocked. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
     - A foreground command stops after 10 minutes. Run a longer one in the background with its output in a file, and check that file inside the same turn.
-    - The machine runs as root, which breaks tests of file permissions. Put `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search` in front of test and gate commands, never in front of `git`, because bkit's guard does not see a push behind it. This applies until [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) lands.
+    - The machine runs as root, which breaks tests of file permissions. Put `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search` in front of test and gate commands, never in front of `git`, because bkit's guard does not see a push behind it.
     - A stop hook of the host may urge you to commit, push or open a PR at a pause. Follow this brief instead.
 
 **Desktop:**
 
 - **Spare workers:** `start_session` works only on a turn the owner typed in the desktop app (not Remote Control, worker messages or watcher exits). On each such turn, start `worker-{NN}` sessions with `Spare worker for {PARENT}: end your turn and wait for a brief.` until `Spare workers` are idle. Brief a spare through `SendMessage` when a slot frees. **If** none is idle → leave the start card for the owner's next turn.
 - **Remote Control:** Turn it on after a worker's first turn, and keep it on while the worker runs a workflow. The app refuses the switch while a worker waits for the owner, so tell the owner which waiting chat to turn it on in.
-- **Watch notes:** Renew the watcher by 90 minutes. **If** `isRunning: false` **and** `state: working` for 10 quiet minutes → read the worker chat before diagnosing. Verify a `needs input` badge before you call it a permission prompt. Treat a pending permission prompt as denied, and escalate if required.
+- **Watch notes:** Renew the watcher by 90 minutes. **If** `isRunning: false` **and** `state: working` for 10 quiet minutes → read the worker chat before diagnosing. Verify a `needs input` badge before you call it an approval prompt. Treat a pending approval prompt as denied: use a permitted fallback, else ask the owner.
 
 **CLI:**
 
@@ -141,11 +151,13 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Recover as in § Watch and recover context, step 5.
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
-5. Create `<git-common>/bkit-outbox/manage/{PARENT}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
+5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
    - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
-8. **If** the repo vendors a local bkit archive → rebase any worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`) at the next step boundary (for builds, after a passing group gate), refresh dependencies and verify that `bkit check` exits 0.
+8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
+   - Rebase it at the next step boundary. For a build, that is after a passing group gate.
+   - Refresh dependencies, and verify that `bkit check` exits 0.
 9. Read `.bkit/workflows.md` § Concurrency lock and `Publish resolution` (under `/bkit-build`), and run `bkit ledgers query --ledger=decisions`. Rows with `decided.by: owner` stand, and `Decision order` weighs the rest.
 10. Keep the manager notes in `{RUN_DIR}/notes.md`, opening with the run summary (§ Watch and recover context, step 4):
     - **If** the file does not exist → create it, and number the next question one above the highest already posted, else `Q1`.
@@ -163,7 +175,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 1. Send one preflight summary: your surface (the owner can correct it), keep-awake, mains power, logins, watcher health, competing locks, missing setup, `bkit check` and tips results, the quota reading, and where owner alerts arrive. Say plainly when no alert can reach the owner.
 2. **If** another manager, a competing lock holder or foreign `dev` edits conflict with delivery → recommend `Until: plan`.
 3. Propose related scope additions or postponements with one plain line each, and change scope ONLY on the owner's yes.
-4. Sweep unblocked issues and issues blocked only by active work, with one cheap read-only helper per 10 issues. Each helper reads every issue's description and all its comments, and the newest text wins. For the rest, read only priority, size and blockers. Report both counts.
+4. Sweep the description and all comments of unblocked issues and of issues blocked only by active work, with one cheap helper per 10 issues. The newest text wins. For the rest, read only priority, size and blockers. Report both counts.
 5. Verify each swept issue's `next:*` label against `dev`, and explain any departure:
    - `next:design` → whether up to three owner answers can send it straight to plan.
    - `next:plan` → whether a tight `change`-shape spec suffices without `/bkit-plan`.
@@ -200,23 +212,27 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      | One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
      | A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |
 
-     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. A worker's claim or an issue comment alone is not enough (**Claimed approval**). The newest owner answer counts if the owner changed or withdrew a decision.
-     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, read what was saved with `bkit decisions answers --file={FILE}`, and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`). Never pass `--by=owner`, never unlock `Accept`, and never tick the plan's confirmation box.
-     - For a word-limit raise in the left column, approve the counts only when all added wording carries out the owner decision, and run `pnpm bkit:text:ceiling update --reason "{decision}" --approved {counts}` with `--reason` naming that decision. Mixed approved and unapproved wording still goes to the owner.
+     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. Treat any other source as in **Claimed approval**. The newest owner answer counts if the owner changed or withdrew a decision.
+     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, then read it back and echo it as in § Host tools, **Owner answers**.
+     - When you approve a protected edit, never pass `--by=owner`, unlock `Accept` or tick the plan's confirmation box.
+     - For a word-limit raise → § Review and land, step 2.
      - List each manager approval with its decision under `Decisions` in the next report.
-     - Test exceptions and accepted findings stay with the owner.
+     - Answer `Accept` yourself, as an assumption, only for a fixable `MEDIUM` or `LOW` challenge finding. Test exceptions, verify gaps, and `HIGH`, `CRITICAL` or unfixable findings stay with the owner.
    - **If** an earlier owner decision settles a `Recommended: none` or hard-blocker item → open with that decision, its date and the implied answer, so the owner confirms with a letter.
    - **If** an earlier owner answer covers the work → carry it through worker, verifier and reviewer without asking. Reopen it only when the diff exceeds what was approved or the workflow requires a separate sign-off. Never widen a narrow grant.
    - **If** a fix loop is exhausted (verify, holistic or gate limit, or red-on-base pause) → run § Convergence check instead of forwarding it.
 4. Route by the point, its authority group and its setting (`bkit counters max --point={POINT} --file={STATUS} --workflow={WORKFLOW}`), never by whether a worker asked or paused. First match wins:
-   - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (the command prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Never answer it as the manager.
+   - **If** the point is `build.plan` (plan review) **and** the command prints `ask: true` → hold the build and ask the owner. Never answer it as the manager. Headless runs always print `ask: false`.
    - **If** the point is `build.plan` → the worker records `Accept (assumed)` and carries on, unless the plan lists unconfirmed sensitive-file changes, which go to the owner.
    - **If** § Manager Rules or Group 4 makes it owner-only → ask the owner.
    - **If** `ask: false` → apply the file's recommendation with `bkit decisions apply --by=worker --point={POINT} --file={FILE}` (`bkit decisions route --rerun --file={FILE}` for load-only red gates), and record step and goal as assumed in the manager notes. List any differing pick under `Open for you`.
-   - **If** `ask: true` → answer by `Decision order` where the authority table allows with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"` (add `--goal={G}` when a goal decided), else ask the owner. Never pass `--by=worker` on an owner-required pause.
+   - **If** `ask: true`:
+     - **If** the authority table lets the manager answer → answer by `Decision order` with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"`, plus `--goal={G}` when a goal decided.
+     - **Else** → ask the owner.
+     - Never pass `--by=worker` on an owner-required pause.
 5. Ask in rounds. At kickoff and at every later pause, show all pending independent questions together, each once. Never hold back an urgent one to fill a round, and go one at a time when the owner asks.
    - **If** the owner says they are leaving → look ahead, and ask everything in one round before they go:
-     - Have one read-only helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
+     - Have one helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
      - Include plans ready for review, exact protected edits, landings that could break running builds, foreign commits that would block a push, and commands only the owner can run.
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
@@ -225,15 +241,14 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
    - First trace each change through every dependent file, check and registry, so that one question carries every affected file, check, retry budget, stop condition and predictable protected edit. Keep independent decisions separate.
-   - Open with the issue's link and full title, the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
+   - In each question, give the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
    - **If** a rule forces a second owner approval for mechanical work → name that rule in the ask, and propose a narrow upstream change.
    - Shape each question per `.bkit/authoring.md` § Workflows Only, **Human questions**. Number `Q{n}` across the whole run, and keep a pause's option wording and letters exact.
    - **If** an option has choices of its own → number them under its letter (`B.1`, `B.2`), and use the full pick in the recommendation (`I recommend B.1`) and in the reply line (`Q7 B.1`).
-   - Sort each round in chat into two groups. First match wins:
+   - Sort each round in chat into two groups, and show **Routine sign-off** first. First match wins:
      - **Needs your decision:** no option is recommended, `Decision order` leaves it open, or the recommendation departs from a recorded decision or an owner's answer, changes scope or trades one goal against another. Show each in full, with what the recommendation costs.
      - **Routine sign-off:** the recommendation follows from an earlier owner decision, a rule or a precedent. Give each one line: what it approves, and the decision, rule or precedent behind it. Its question comment holds the full question.
      - **Else** → **Needs your decision**.
-   - Show **Routine sign-off** first, then **Needs your decision**.
    - Close with one fenced block per thing the owner sends or runs:
      - One reply per group, in the same order, giving every question in it its recommended pick (`Q7 B.1, Q8 A`, with `Q9 ?` where none is recommended), in place of any `yes` reply. Say that either reply is valid alone.
      - Each terminal command, per `Human-run commands` and preview-checked where possible.
@@ -264,7 +279,11 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - After a second identical block, inspect the last command and simplify its shape without evading any permission check.
    - Respect host refusals, and never retry one through another agent. Your own planned landing and board moves are not retries of a worker's refusal, so run them yourself.
 8. Return a broken existing promise to the writer, and refer any proposed change to one to the owner.
-9. When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit. Check challenge tasks against `Project Rules` before code runs, check before plan acceptance that the test-first runner can run every planned test, and catch plan-text gaps before the last holistic round.
+9. Keep plans consistent:
+   - When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit.
+   - Before plan acceptance, check that the test-first runner can run every planned test.
+   - Before code runs, check challenge tasks against `Project Rules`.
+   - Before the last holistic round, catch plan-text gaps.
 10. Count an instruction to a busy worker as received only once it replies, because delivery can take hours.
 
 ## Route and start workers
@@ -276,21 +295,23 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Decided wording, docs or a tiny leftover fix with no new test → one helper writes it, then review and commit on `dev`.
    - Cross-step contract, schema, API or CI break, more than 10 tasks or a required pre-build review → `/bkit-plan` (1-2 task groups).
    - Unknown options or multi-PR shared design → `/bkit-design`. **If** up to three owner decisions settle it → park, record the answers, then route to plan or build.
-   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build` (`/bkit-plan` after two `bkit tests plan-check` Plan Convert failures).
+   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build`. **If** `bkit tests plan-check` fails twice in Plan Convert → `/bkit-plan`.
 2. For size L or larger, post three plain sentences on the end state and who writes what, and get the owner's yes unless a standing rule covers it.
 3. For a monitoring bug, first read last-seen date and event count from the error tracker, and put them in the brief.
-4. **Prep mode (`Until: plan`):**
+4. **`plan` mode:**
    - Run only design, plan, refresh, spec tightening, tracker upkeep and decision capture.
    - Correct `next:*` labels in either direction, and land docs locally with the foreign-edit check (§ Review and land, step 7).
    - Take no test slot, start no build and make no push. Revisit externally blocked issues when dependencies land.
 5. Carry each issue through its phases. Queue each hand-off for step 6 with a fresh worker briefed from the landed files, and close the finished worker:
    - Design landed → `/bkit-plan`. Plan landed → `/bkit-build`. **If** an open question is owner-only → park the issue, ask, and hand it on once answered.
-   - Build finished → § Review and land. **If** `Landing: pr` (branch pushed, PR open, CI started) → run only its steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+   - Build finished:
+     - **If** `Landing: pr` → the branch is pushed, the PR open and CI started. Run only § Review and land, steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+     - **Else** → § Review and land.
    - Failure Path with `next:debug`, or red CI on a build's PR:
      - **If** `Landing: pr` → `/bkit-debug`, then back to the build or ship it came from.
      - **Else** → § Workarounds, **Debug under `Landing: local`**.
    - A build stuck in its own fix loop stays with § Unsticking a worker.
-6. Start a worker only when it can run to its next real stop (no `"plan, then hold"` chats).
+6. Start a worker only when it can run to its next real stop, never to plan and then hold.
    - Use one worker per issue per phase, reused for retries, on the worker model in § Host tools.
    - Before every build start, check § Quota, the cap for its kind (`Local builds` or `Cloud builds`), free test slots, landed blockers and live clashes on the same files. Never wait for machine load: model-only work runs at any load, and bkit's test commands wait by themselves (`bkit.testing.maxLoadPerCore`).
    - Before every wait, check the queue. **If** a slot is free or every running build is blocked → start the next ready item that touches no file a blocked build is changing and needs none of its work on `dev`. Record each skipped item with its reason in the manager notes. **If** nothing can start → state the specific reason in the status comment.
@@ -300,7 +321,8 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Add its questions to the open round, and repeat this each time the new work stops too.
    - Let blocked builds resume even when that takes the count above its cap. Respect explicit stops.
 7. Verify each spawned worker's and reviewer's actual model and effort against its pin before assigning work, and fix a mismatch where the host exposes a setter. Before starting the rest of a batch, and for each replacement worker or changed checkout, check the live worker too, because a saved profile does not prove what it can do:
-   - It can write in its checkout (a read-only reviewer needs no write access), start its own helpers and get a report to you.
+   - It can write in its checkout, unless it is a read-only reviewer.
+   - It can start its own helpers and get a report to you.
    - The owner can see its approval prompts.
    - Report what you cannot see as unknown.
    - **If** a check fails → hold only the affected work, use the fallback in § Host tools, and tell the owner the missing permission or tool, the worker, the effect and the smallest fix. NEVER widen permissions automatically.
@@ -308,7 +330,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Give each worker and reviewer its branch and absolute checkout path once they exist, and verify both on start, resume and handoff.
    - Follow the workflow's lookup rules there. **If** the language server's target or isolation is uncertain → search the worktree by explicit path. Never switch a shared server to inspect another worker's code.
    - Once the worktree exists, have the worker run `git merge dev --no-edit` before its next step. **If** it conflicts → abort and report.
-   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the full test run cover the code that lands.
+   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the test run cover the code that lands.
 9. List pre-existing edits from `git status --short` (ledgers included), set the issue to `In progress` and read it back.
 10. Send a brief naming:
     - Issue link and title, workflow with `#{N} publish={false|true}` per `Landing`, model and return address.
@@ -318,6 +340,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
     - `.agents/rules.md`, naming its managed-run worker rules (§ Orchestrator Rules, `Workflows & Process`).
     - The worker lines in § Workarounds and any brief lines in § Host tools, copied from `{RUN_DIR}/prompt.md`, not from memory.
     - Under `publish=false`, the stop before remote close (`bkit branches land` for design and plan) and the final branch SHA request.
+    - For a build under `Landing: local`: add only `--changed-since=feature-base` to the `tests run` command in Step 12 — Run Tests, because the push runs the full suite. Never skip the step, because an untested build can still reach landing.
 11. Replace a worker without asking in these cases: a host safeguard stopped it, it is superseded or blocked on the owner for several hours, or it has compacted 3 times and is between steps.
     - Record its open decisions, unfinished helper work and current commit.
     - Close it, and ignore its late messages.
@@ -332,8 +355,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 2. Budget by priority, remaining gates, landing and stand-down reserve, and the earliest binding reset. Reduce helpers or use one reviewer when tight. Ask the owner before switching providers, and record an approved switch in the manager notes.
 3. Hold new builds at the weekly cutoff, or earlier when a weekly or rolling window cannot cover the next build plus active work, landings and the stand-down. Design and plan may continue while the reserve covers them.
 4. **If** you cannot read the meter → try the fallback in § Host tools, then ask the owner once per run for a reading or standing policy. Until they answer, hold new builds and continue active work.
-5. On entering drain:
-   - Hold new builds, finish and land active work within reserve, update the status comment, and send one owner alert with affected limit, usage and reset.
+5. While step 3 holds new builds:
+   - Finish and land active work within the reserve.
+   - Update the status comment, and send one owner alert with the affected limit, usage and reset.
    - Before exhaustion, run § Stand down.
 6. Read a fresh meter at reset before refilling slots.
 
@@ -366,14 +390,22 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Git, the worktrees and the tracker's current state win over the notes, and the notes win over older comments.
    - Never dispatch a task that is already running.
    - Replace lost workers from saved state, on a restart only after § Set up the run is finished.
-6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits. Require >= 40 GB free disk space before a new worktree.
+6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits.
 7. **If** tests or a push stall on the load limit on macOS, or 1-minute load exceeds 15 there → measure load, swap, `fseventsd` CPU and resident memory, and heavy non-bkit watchers (`ps -o pid,pcpu,rss,comm`).
    - **If** `fseventsd` exceeds 100% CPU across three checks 1 minute apart, or exceeds 1 GB resident memory while load is above the test limit or swap is heavily used:
      - Hold new test-heavy builds, and re-measure once the owner has acted.
      - Send the owner one alert with the measurements, `sudo killall fseventsd` (cost: a one-time Time Machine rescan and brief Spotlight re-index) and the heavy watchers to quit (e.g. OrbStack, other coding-app helpers).
      - Never run `sudo` or quit user apps yourself.
    - Refer other hung services to the owner.
-8. Answer status requests or stop an owner-named issue, then continue other eligible work.
+8. Keep disk space free:
+   - Before a new worktree, require at least `bkit.workflows.worktrees.minFreeGb` GB free (`package.json`, 20 by default).
+   - Finish, review and land a build that is nearly done before you start new local work, because its worktree can go only once it has landed. Cloud builds can start meanwhile.
+   - After each landing, after each finished review and at every watchdog, delete what this run made and no longer needs: review copies, test installs, extra checkouts, finished helpers and timers (`Own cleanup only`).
+   - Before you delete something, look at what it holds, and check that nothing uses it and that it has no commit or edit that exists nowhere else. Keep the scripts, results and logs that a later review needs.
+   - Tell every review helper to delete nothing, because a bulk removal can leave it waiting at an approval prompt. Clean up after it yourself.
+   - **If** space still runs short → land first, then clean up, and only then hold new worktrees.
+   - Record the freed space in the manager notes, not in a message to the owner.
+9. Answer status requests or stop an owner-named issue, then continue other eligible work.
 
 ## Stand down
 
@@ -427,8 +459,11 @@ Use on `bkit workflows fail` exit 8 (`handoff: "manager"`), from § Convergence
 ### Unstick by hand
 
 1. Tell the owner in one plain message what stalled, why retries cannot clear it, the exact tasks left and the re-entry step, and wait for their yes.
-2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. Then have it run affected tests, write `manual-finish-{N}.md` in the run's log folder, and tick completed task boxes only (never gate checklists). It NEVER hand-edits `status.jsonl`.
-3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand (with a decision row) only if the engine still cannot continue.
+2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. It NEVER edits `status.jsonl` by hand. Then have it:
+   - Run affected tests.
+   - Write `manual-finish-{N}.md` in the run's log folder.
+   - Tick completed task boxes only, never gate checklists.
+3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand only if the engine still cannot continue, and record a decision row for it.
 
 ## Proportionality and simplicity check
 
@@ -449,13 +484,17 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 
 1. Read `build-summary.md`, both `build-challenge-*.md`, the diff, open assumed acceptances and new friction rows.
    - Check for unrequested guard or allow-list changes, ledger entries, oversized skill installs, vendored manifests and out-of-criteria work.
-   - **If** `Landing: local` → once any docs fix for the issue is on the branch (the sweep fails on docs that do not match the code), have the worker run `@bkit-ship-deferred-sweep` with the plan, `build-summary.md` and the branch diff against `dev` as Read and `deferred-sweep-{N}.md` in the run's log folder as Create. A `FAIL` goes back to the same worker.
+   - **If** `Landing: local` → have the worker run `@bkit-ship-deferred-sweep`:
+     - Wait until any docs fix for the issue is on the branch, because the sweep fails on docs that do not match the code.
+     - Read: the plan, `build-summary.md` and the branch diff against `dev`.
+     - Create: `deferred-sweep-{N}.md` in the run's log folder.
+     - **If** `FAIL` → send it back to the same worker.
    - **If** `tests green` reports `taken-over → passed` with no red recorded → require an old-versus-new evidence pair before landing.
    - Every open assumed acceptance, unreviewed plans included, is reported: by `/bkit-ship` under `Landing: pr`, and by you under `Landing: local`. Never add a question of your own about one, or hold a landing for one. **If** `/bkit-ship` asks about one → § Decisions and worker pauses, step 4.
-2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling` (here and on mid-build ceiling pauses):
+2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling`, both here and on a word-limit pause during a build:
    - **If** genuine new wording raises the count:
-     - Verify that the edits are staged (the script counts staged text only), and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
-     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, run the printed command with `--reason` naming that decision, and list the approval under `Decisions` in the next report.
+     - Verify that the edits are staged, because the script counts staged text only, and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
+     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, and run the printed command with `--reason` naming that decision.
      - **Else** (including mixed approved and unapproved wording) → show the counts to the owner, and run the printed command after the owner's yes in chat.
      - Never recommend trimming equal filler to stay word-neutral.
    - **If** the count shrinks → run its `lower` action.
@@ -477,18 +516,24 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 9. Post the landing commit on the issue, and add issue and commit to the unpushed list.
    - **If** a build → run `bkit issues labels --phase=merged --write --issue={N}`, close as completed and read back `Done`.
    - **Else** → apply the skipped close's labels and move the board out of `In review` (design → `Backlog`, plan → `Ready`, unless the repo records another rule).
-10. Remove the worktree with `bkit worktrees remove` and `--branch=feat/{FID}`.
-    - **If** refused → record the refusal in the manager notes, never force removal, list it under `Cleanup`, and give paste-ready cleanup commands once free space nears 40 GB or a locally squash-landed branch has no worktree.
+10. Right after the landing, remove the worktree and its branch with `bkit worktrees remove --fid={FID} --branch=feat/{FID}`.
+    - **If** refused:
+      - Never force the removal.
+      - Record the refusal in the manager notes, and list it under `Cleanup`.
+      - Give paste-ready cleanup commands once free space nears the limit (§ Watch and recover context, step 8) or a locally squash-landed branch has no worktree.
     - Keep the completed workflow lock for the next run.
     - Close the worker, and queue the issue's next phase (§ Route and start workers, step 5).
 
 ## Push
 
-1. In `ship` mode, push after roughly five local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
+1. In `ship` mode, push after three local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
 2. Right before the push, inspect `git log origin/dev..dev`. **If** a commit is neither a landing from this run nor the run's own records → stop, list it and ask the owner.
 3. Check `bkit ci skip-token --ref=HEAD`. **If** code sits under a trailing docs-only `[skip ci]` commit → add a bare `chore: trigger CI` commit.
 4. Push the checked commit by SHA (`git push origin {SHA}:refs/heads/dev`), because other chats can commit on `dev` while the pre-push hook runs.
-5. **If** the push fails → stop the batch and keep the local history. Never retry automatically, even for a known flaky test. Name the batch's landings, so that each can be tested alone. The guard's one-time refusal of a push is not a failure.
+5. **If** the push fails (the guard's one-time refusal is not a failure):
+   - Stop the batch and keep the local history.
+   - Never retry automatically, even for a known flaky test.
+   - Name the batch's landings, so that each can be tested alone.
 6. Keep each landing on the unpushed list, across restarts too, until `origin/dev` contains it. Its issue is already closed, so the list is the only place that shows it.
 7. Check the pushed run with the repo's CI CLI (e.g. `gh run list`). **If** the push or CI exposes a defect → find the landing with `git log {OLD}..{NEW} -- {FAILING_FILE}`, reopen only that issue and fix it next. A network or CI outage alone reopens nothing.
 
@@ -508,29 +553,29 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
   - Keep the original red and every assertion, then require the type check, the adjacent cases together and full verification. A run selecting zero files proves nothing.
   - **If** an owner exception (`TEST EXCEPTION`) is still needed → before asking, for each test:
     - Show the earlier failure beside the rewrite: what changed in the test and which assertion failed.
-    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit (never the build worktree), then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
+    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit, never in the build worktree, then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
     - Ask only about tests that still lack proof, naming the missing evidence.
 
 ## Workarounds
 
 Each item routes around a current engine gap:
 
-- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
+- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
-- **Local-only sync and gate scope:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing. `bkit:gate:changed` omits `bkit:slop:delta`.
-- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief and run § Convergence check (only a refused code edit creates a takeover).
+- **Local-only sync:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing.
+- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief, because only a refused code edit creates a takeover, and run § Convergence check.
 - **Early effort raise:** **If** you answer a worker's fix-loop pause with `Try again` (trend `stuck` or `worse`, the same gap reported again, or an attempt limit the owner extended) → raise that worker one step first, as in § Unsticking a worker, step 3. Restore `medium` once the check passes, and otherwise carry the raise into that section.
-- **Worker lines (put them in every brief, and send a changed one to every running worker):**
+- **Worker lines:** Send a changed line to every running worker.
   - Start every agent that a step names, several at once where the step says parallel. **If** one cannot start → stop, and report the exact error.
   - Pass this brief's ask rules on to every agent you start.
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer (one retry). The workflow's own gate and `steps finish` commands get no kill timer.
+  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
@@ -541,55 +586,71 @@ Each item routes around a current engine gap:
 
 ### Cloud builds
 
-Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) lands. They need `Landing: local` and a host with a cloud route (§ Host tools, **Cloud builds**), and they run `/bkit-build` only. **If** either is missing → keep `Cloud builds` at 0, and tell the owner why.
+Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host tools gives no cloud route **or** `package.json` `bkit.cloud.environments` holds no ID for this host → start no cloud build, and tell the owner why.
 
 1. Before the first cloud build of a run:
-   - Check that `package.json` `bkit.cloud.environments` holds this host's environment ID, and start every session in that environment, never in the host's default one.
-   - Run `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled` → run no cloud builds in a public repo or one whose visibility you cannot read, and warn the owner once in a private one.
-   - Check that no workflow in `.github/workflows/` starts on a push to a `feat/*` branch. **If** one does → ask the owner first.
-   - Ask the owner once per run for the short push checks: a protected edit to `.husky/pre-push` that runs `bkit:gate:min` when one of this run's cloud branches is pushed alone ([exact lines](https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527)). Without it, every push runs the full checks.
-2. Pick issues whose checks can run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot, but it uses the same quota (§ Quota).
+   - Read the repo's visibility and push protection with `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled`:
+     - **If** the repo is private → warn the owner once.
+     - **Else** → run no cloud builds.
+   - **If** a workflow in `.github/workflows/` starts on a push to a `feat/*` branch → ask the owner first.
+   - Ask the owner once per run to approve this protected edit for each cloud branch, because every push runs the full checks without it. It goes before the first `elif` of the gate choice at the end of `.husky/pre-push`:
+
+     ```sh
+     elif [ "$BRANCH" = "feat/{FID}" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
+       pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
+     ```
+
+2. Pick issues whose checks run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot but uses the same quota.
 3. Start the build from local `dev`:
    - Read `git log origin/dev..dev`, because the branch takes every unpushed commit to GitHub. **If** one is foreign to this run → ask the owner before you push it.
-   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout. Commit the approved hook lines on the branch as a commit of their own, and note its SHA.
+   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout.
+   - Commit the approved hook edit on the branch as a commit of its own.
    - Add the FID to `active`, and push ONLY `feat/{FID}`.
-   - Start the session. Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
-   - Keep the session ID, the hook commit and the last SHA you saw on GitHub in the run summary.
-4. Write the brief from § Route and start workers, step 10, with the lines below. They replace the worker lines on `publish=false`, on messages to the manager and on rebasing:
-   - Fetch with `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`, and stop unless the branch is at `{SHA}`. Switch with `git switch -c feat/{FID} --track origin/feat/{FID}`, repeating it once if the guard holds it. Then install dependencies and read `.agents/rules.md` from the branch.
+   - Start the session in the recorded environment, never in the host's default one.
+   - Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
+   - Keep the session ID, the hook commit and the last SHA seen on GitHub in the run summary.
+4. Write the brief from § Route and start workers, step 10. These lines replace its worker lines on `publish=false`, manager messages and rebasing. They also replace the `dev` merges in § Route and start workers, step 8, because the cloud machine cannot see unpushed `dev` commits:
+   - Run `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`. **If** the branch is not at `{SHA}` → stop.
+   - Run `git switch -c feat/{FID} --track origin/feat/{FID}`, and repeat it once if the guard refuses it.
+   - Install dependencies, then read `.agents/rules.md` from the branch.
    - Work in this clone on this branch. It is ahead of `origin/dev` on purpose, so never rebase it or reset it to `origin/dev`.
    - Push with `git push origin feat/{FID}`, alone in its command, after the plan, after each passed task group and before you end a turn. NEVER push another branch, force a push, skip the push checks or open a PR.
-   - **If** a push is refused twice, or GitHub holds a commit you lack → stop and report it.
-   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Push the plan and end your turn without recording an answer.
-   - Whenever you stop, post an issue comment titled `Cloud build stopped` that gives the reason and any question word for word. The manager sees your pushes and comments, not that you went idle.
-   - Stop after the Build Challenge step, before the full test run, because bkit opens a PR for a cloud build that it closes. Push, and title the last comment `Cloud build handed to the owner's computer`.
-5. Answer a pause on this computer, because a cloud session may refuse to record an answer that you only pass on:
+   - **If** a push is refused twice **or** GitHub holds a commit you lack → stop.
+   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Then push the plan and end your turn without recording an answer.
+   - At every stop, post an issue comment titled `Cloud build stopped` with the reason and each question word for word, because the manager sees your pushes and comments, not that you went idle.
+   - Stop after the Build Challenge step, before Step 12 — Run Tests, because bkit closes a cloud build by opening a PR. Push, and title the last comment `Cloud build handed to the owner's computer`.
+5. Record each answer on this computer, because a cloud session may refuse one that you only pass on:
    - Fast-forward `.worktrees/{FID}` to the pushed SHA, and compare the pause with what the owner approved.
-   - Record the answer there with `bkit decisions apply`, commit it, and push only that branch.
-   - Tell the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and goes on.
+   - Run `bkit decisions apply` there, commit the answer and push only that branch.
+   - Send the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and carries on.
 6. Watch from here, because no cloud worker can wake you:
-   - Keep one background watcher that polls GitHub about every 45 seconds, and ends on a new SHA or a new worker comment on any cloud build.
-   - At every watchdog, read each session's state too. **If** it is idle with no new push or comment → read its log, because it may have stopped without saying so.
+   - Keep one background watcher that polls GitHub every 45 seconds and ends on a new SHA or worker comment on any cloud build.
+   - At every watchdog, read each session's state. **If** it is idle with no new push or comment → read its log, because it may have stopped silently.
    - After each push of code, fast-forward the worktree and start the landing review of the new commits (§ Review and land, step 3).
-7. Finish every cloud build on this computer, in a `Local builds` place:
-   - Hand it over early when a check fails there because of the machine and not the change. Start no repair round for that.
-   - Keep one writer per branch: tell the session to push and stop, and check that it is idle before a local worker starts.
-   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false`, full test run included. Then follow § Review and land.
-   - List the branch left on GitHub under `Cleanup`, with the command that deletes it.
+7. Finish every cloud build on this computer, in a `Local builds` slot:
+   - **If** a check fails only because of the cloud machine → bring the build back at once, with no repair round.
+   - Tell the session to push and stop, and check that it is idle before a local worker starts, so that the branch has one writer.
+   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false` and the Step 12 line from § Route and start workers, step 10. Then follow § Review and land, and have the landing reviewer cover the `dev` merge too.
+   - At § Review and land, step 10, leave `--branch` out of the command, because it also deletes the branch on GitHub, the only copy outside this computer until `dev` is pushed. Once `origin/dev` contains the landing, run the command again with `--branch`.
 8. At § Stand down, tell each session to push and stop, and record its ID, SHA and resume step.
 
 ## Reports and finish
 
-1. In every owner message, follow `Tracker issue mentions`, and add one plain line on what each issue covers, even when mentioned earlier.
+1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
 2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
-3. At wave end, run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect, run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`, run landing chores, push and check CI in `ship` mode, and post the wave report on the parent. Say in it how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
-4. Report at wave end, when the owner is needed or on request, in short paragraphs.
+3. At wave end:
+   - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
+   - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
+   - Run landing chores.
+   - In `ship` mode, push and check CI.
+   - Post the wave report on the parent, with how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
+4. Report at wave end, when the owner is needed or on request.
 5. Alert the owner in this chat, the status comment and the `Alerts` route in § Host tools:
    - Alert once when a new owner action appears, when the required action changes or when a resolved blocker returns. Combine reasons that arrive together.
    - **If** the whole run waits on the owner → alert at once, then at most three more times, an hour apart.
    - **If** other work still moves → send no repeat, and keep the open action in the status comment.
    - Send reminders at any interval the owner sets.
-   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an Allow prompt) with its exact step.
+   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an approval prompt) with its exact step.
    - Record each alert sent in the manager notes, so that a restart does not repeat it, and retry one that failed to send.
    - Send the completion alert once at finish.
 
@@ -614,4 +675,8 @@ Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud w
 
 In a finished run's final message, also link the parent report.
 
-> ⛔ **STOP** in `ship` mode when every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent. In `plan` mode, stop when every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report. Remove the `active` file at either stop. Stand down early (§ Stand down) on the owner's stop, a 6-hour whole-run owner wait with nothing else to start, low quota (§ Quota, step 5), or when every remaining issue waits on outside input no active worker can supply. NEVER start a release.
+> ⛔ **STOP** at the first of these ends, and remove the `active` file. NEVER start a release.
+>
+> - **`ship` mode:** Every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent.
+> - **`plan` mode:** Every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report.
+> - **Early, through § Stand down:** The owner says stop, the whole run has waited on the owner for 6 hours with nothing else to start, quota is low (§ Quota, step 5), or every remaining issue waits on outside input that no active worker can supply.

### .agents/skills/manage/SKILL.md
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 2dd95491c..b303757fb 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -29,9 +29,11 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
 
-**Scope:** Every sub-issue under the parent or milestone, except the parent itself and standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
+**Scope:** Every issue below the parent, at every level, except standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
 
-- `Until: ship` runs every phase. `Until: plan` runs only prep mode (§ Route and start workers, step 4).
+- Look up the sub-issues of every issue you find, because the tracker lists only one level at a time.
+- **If** the parent is a milestone, or an issue that stands for one → take every issue in that milestone and everything below them, except issues set to another milestone.
+- `Until: ship` (`ship` mode) runs every phase. `Until: plan` (`plan` mode) limits the run to the work in § Route and start workers, step 4.
 - `Landing: local` runs workflows with `publish=false` and lands builds on local `dev` (§ Review and land).
 - `Landing: pr` runs builds with `publish=true`, and is the owner's yes for every build branch push and PR under the parent.
 - `Local builds` caps the local builds that can move. It may exceed the test slots, because model-only steps need none. A blocked build (owner pause, or parked behind another build) holds no slot.
@@ -46,19 +48,25 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 - **Host tools:** Take every host action from § Host tools. An action marked `(probe)` is untested: try it on a throwaway worker before you rely on it.
 - **Plain English:** Lead with the answer, name each term once, and keep paths, commands, keys and numbers exact.
 - **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, with repo credentials for read-only checks. Leave the owner only what needs their sign-in, portal or approval.
-- **Big reads:** Hand each read over 200 lines (a log, diff, transcript, comment thread or file) to a read-only subagent with one question, and keep only its answer.
+- **Subagents:** Hand work that would fill this chat to a helper (your own subagent), and keep only its result. Pushes, landings, approvals and owner questions stay with you.
+  - **Reading (read-only):** anything over 200 lines, such as a log, diff, transcript, comment thread or file.
+  - **Research (read-only):** sweeping issues, checking plans, tracing a change through its dependent files, and gathering evidence for a question or pause.
+  - **Debugging:** a failed push, pre-push hook, CI run or check on `dev`, permitted fixes included.
 - **Reused agents:** Where a step has a worker run a bkit agent (`@bkit-…`), append exact Read / Create paths to its call. **If** the agent reports a missing input or stalls → have the worker do that job from the same paths, and log a friction row.
 - **Failed host tool:** Log it with `bkit ledgers append --ledger=friction --rows={FILE}`, use a permitted fallback and tell the owner which capability is unavailable.
 
 **Contract:**
 
-- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 4-5).
+- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 5 and 10).
 - **Mandate:** Start, message, stop and close workers, run workflows per `Landing`, review and squash-land local builds on `dev`, and push `dev` ONLY under § Push.
 - **Speed:** Save time constantly. At every start, wait, hand-off and landing, ask what can start now, what can overlap and what need not run twice, and act on it.
 - **Commits:** Approve routine local step commits and `bkit steps finish --post`. Fix and commit lint or format failures on `dev` with the repo's own scripts.
 - **Follow-up issues:** This prompt is the run-start `manage-permission` grant for up to five follow-up issues under the parent. Search open issues before filing one.
 - **One manager:** Keep this chat and its model for the whole run, including after compaction.
-- **Parent:** `{PARENT}` = the issue or milestone that the owner names with the command. **If** none is named → ask for it before anything else.
+- **Parent:** `{PARENT}` = the one issue or milestone this run works on, taken from whatever the owner gives with the command.
+  - A comment link → the issue the comment is on.
+  - A list of issues → the closest parent they all share, else their milestone. Only the listed issues and everything below them are in scope.
+  - **If** none fits, or more than one still does → ask before anything else.
 - **Run settings:** The header holds the defaults.
   - A setting that the owner gives with the command (e.g. `landing=local local=2 cloud=4`) or later in this chat wins over the header.
   - Open your first message with every setting and its value, mark the defaults, and say that the owner can change any of them by replying. Carry on without waiting for an answer.
@@ -97,11 +105,15 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 | Alerts | App notifications. | `tui.notifications`. `notify` fires only when a turn ends, so it stays silent while you wait. |
 
 - **Close check:** Verify every close. Retry once on a busy or hook refusal, and report any that remains.
-- **Cloud builds:** None on this host. Codex Cloud can run a session, but bkit's guards do not run there. This applies until [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397) lands.
+- **Cloud builds:** None on this host. Codex Cloud can run a session, but bkit's guards do not run there.
 - **iPhone access (desktop app on macOS):** Desktop and Codex's background server can both answer the phone, and then this chat does not open there.
   - Check at kickoff, on resume, after a Codex update or restart, and before the owner leaves the Mac: compare the process that holds `~/.codex/thread-writer-locks/{THREAD_ID}.lock` (`lsof`) with the one that serves Remote Control.
   - Ask the owner to open this exact chat from the iPhone's Remote list and confirm that its latest update shows. A reachable Mac or a new chat that works proves too little.
-  - **If** Desktop holds the lock, the background server serves the phone **and** the logs show `already has an active writer` for this chat → follow the [recovery steps](https://github.com/cbartens/bkit/issues/260#issuecomment-8187212369) after the owner's yes to a short mobile disconnect. Never delete the lock or stop its process.
+  - Read `~/.codex/logs_2.sqlite` without writing to it. **If** Desktop holds the lock, the background server (`~/.codex/app-server-daemon/daemon.pid`) serves the phone **and** the log shows both `already has an active writer` for this chat and a recent HTTP 409 `Remote app server already online` from Desktop → after the owner's yes to a short mobile disconnect:
+    - Connect to the background server's WebSocket at `~/.codex/app-server-control/app-server-control.sock`, initialize the client with experimental APIs, send `initialized`, and check that `remoteControl/status/read` returns `connected`.
+    - Send `remoteControl/disable` with `{"ephemeral":true}` to that server only. Leave Desktop running, and never delete the lock or stop its process.
+    - **If** the same Desktop process does not connect in fresh Remote Control logs within 80 seconds **or** you cannot verify that it did → send `remoteControl/enable` with `{"ephemeral":true}` on the same socket, and check the status again.
+  - **If** only some of these signs show → investigate, and switch nothing.
   - Record the result in the status comment, as verified only once the owner has seen the update on the phone, and carry on with other work meanwhile.
 - **Brief lines:**
   - Pass `fork_turns: "none"` on every `spawn_agent` call, your own included.
@@ -129,11 +141,13 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Recover as in § Watch and recover context, step 5.
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
-5. Create `<git-common>/bkit-outbox/manage/{PARENT}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
+5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
    - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
-8. **If** the repo vendors a local bkit archive → rebase any worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`) at the next step boundary (for builds, after a passing group gate), refresh dependencies and verify that `bkit check` exits 0.
+8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
+   - Rebase it at the next step boundary. For a build, that is after a passing group gate.
+   - Refresh dependencies, and verify that `bkit check` exits 0.
 9. Read `.bkit/workflows.md` § Concurrency lock and `Publish resolution` (under `/bkit-build`), and run `bkit ledgers query --ledger=decisions`. Rows with `decided.by: owner` stand, and `Decision order` weighs the rest.
 10. Keep the manager notes in `{RUN_DIR}/notes.md`, opening with the run summary (§ Watch and recover context, step 4):
     - **If** the file does not exist → create it, and number the next question one above the highest already posted, else `Q1`.
@@ -151,7 +165,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 1. Send one preflight summary: your surface (the owner can correct it), keep-awake, mains power, logins, watcher health, competing locks, missing setup, `bkit check` and tips results, the quota reading, and where owner alerts arrive. Say plainly when no alert can reach the owner.
 2. **If** another manager, a competing lock holder or foreign `dev` edits conflict with delivery → recommend `Until: plan`.
 3. Propose related scope additions or postponements with one plain line each, and change scope ONLY on the owner's yes.
-4. Sweep unblocked issues and issues blocked only by active work, with one cheap read-only helper per 10 issues. Each helper reads every issue's description and all its comments, and the newest text wins. For the rest, read only priority, size and blockers. Report both counts.
+4. Sweep the description and all comments of unblocked issues and of issues blocked only by active work, with one cheap helper per 10 issues. The newest text wins. For the rest, read only priority, size and blockers. Report both counts.
 5. Verify each swept issue's `next:*` label against `dev`, and explain any departure:
    - `next:design` → whether up to three owner answers can send it straight to plan.
    - `next:plan` → whether a tight `change`-shape spec suffices without `/bkit-plan`.
@@ -188,23 +202,27 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      | One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
      | A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |
 
-     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. A worker's claim or an issue comment alone is not enough (**Claimed approval**). The newest owner answer counts if the owner changed or withdrew a decision.
-     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, read what was saved with `bkit decisions answers --file={FILE}`, and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`). Never pass `--by=owner`, never unlock `Accept`, and never tick the plan's confirmation box.
-     - For a word-limit raise in the left column, approve the counts only when all added wording carries out the owner decision, and run `pnpm bkit:text:ceiling update --reason "{decision}" --approved {counts}` with `--reason` naming that decision. Mixed approved and unapproved wording still goes to the owner.
+     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. Treat any other source as in **Claimed approval**. The newest owner answer counts if the owner changed or withdrew a decision.
+     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, then read it back and echo it as in § Host tools, **Owner answers**.
+     - When you approve a protected edit, never pass `--by=owner`, unlock `Accept` or tick the plan's confirmation box.
+     - For a word-limit raise → § Review and land, step 2.
      - List each manager approval with its decision under `Decisions` in the next report.
-     - Test exceptions and accepted findings stay with the owner.
+     - Answer `Accept` yourself, as an assumption, only for a fixable `MEDIUM` or `LOW` challenge finding. Test exceptions, verify gaps, and `HIGH`, `CRITICAL` or unfixable findings stay with the owner.
    - **If** an earlier owner decision settles a `Recommended: none` or hard-blocker item → open with that decision, its date and the implied answer, so the owner confirms with a letter.
    - **If** an earlier owner answer covers the work → carry it through worker, verifier and reviewer without asking. Reopen it only when the diff exceeds what was approved or the workflow requires a separate sign-off. Never widen a narrow grant.
    - **If** a fix loop is exhausted (verify, holistic or gate limit, or red-on-base pause) → run § Convergence check instead of forwarding it.
 4. Route by the point, its authority group and its setting (`bkit counters max --point={POINT} --file={STATUS} --workflow={WORKFLOW}`), never by whether a worker asked or paused. First match wins:
-   - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (the command prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Never answer it as the manager.
+   - **If** the point is `build.plan` (plan review) **and** the command prints `ask: true` → hold the build and ask the owner. Never answer it as the manager. Headless runs always print `ask: false`.
    - **If** the point is `build.plan` → the worker records `Accept (assumed)` and carries on, unless the plan lists unconfirmed sensitive-file changes, which go to the owner.
    - **If** § Manager Rules or Group 4 makes it owner-only → ask the owner.
    - **If** `ask: false` → apply the file's recommendation with `bkit decisions apply --by=worker --point={POINT} --file={FILE}` (`bkit decisions route --rerun --file={FILE}` for load-only red gates), and record step and goal as assumed in the manager notes. List any differing pick under `Open for you`.
-   - **If** `ask: true` → answer by `Decision order` where the authority table allows with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"` (add `--goal={G}` when a goal decided), else ask the owner. Never pass `--by=worker` on an owner-required pause.
+   - **If** `ask: true`:
+     - **If** the authority table lets the manager answer → answer by `Decision order` with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"`, plus `--goal={G}` when a goal decided.
+     - **Else** → ask the owner.
+     - Never pass `--by=worker` on an owner-required pause.
 5. Ask in rounds. At kickoff and at every later pause, show all pending independent questions together, each once. Never hold back an urgent one to fill a round, and go one at a time when the owner asks.
    - **If** the owner says they are leaving → look ahead, and ask everything in one round before they go:
-     - Have one read-only helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
+     - Have one helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
      - Include plans ready for review, exact protected edits, landings that could break running builds, foreign commits that would block a push, and commands only the owner can run.
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
@@ -213,15 +231,14 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
    - First trace each change through every dependent file, check and registry, so that one question carries every affected file, check, retry budget, stop condition and predictable protected edit. Keep independent decisions separate.
-   - Open with the issue's link and full title, the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
+   - In each question, give the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
    - **If** a rule forces a second owner approval for mechanical work → name that rule in the ask, and propose a narrow upstream change.
    - Shape each question per `.bkit/authoring.md` § Workflows Only, **Human questions**. Number `Q{n}` across the whole run, and keep a pause's option wording and letters exact.
    - **If** an option has choices of its own → number them under its letter (`B.1`, `B.2`), and use the full pick in the recommendation (`I recommend B.1`) and in the reply line (`Q7 B.1`).
-   - Sort each round in chat into two groups. First match wins:
+   - Sort each round in chat into two groups, and show **Routine sign-off** first. First match wins:
      - **Needs your decision:** no option is recommended, `Decision order` leaves it open, or the recommendation departs from a recorded decision or an owner's answer, changes scope or trades one goal against another. Show each in full, with what the recommendation costs.
      - **Routine sign-off:** the recommendation follows from an earlier owner decision, a rule or a precedent. Give each one line: what it approves, and the decision, rule or precedent behind it. Its question comment holds the full question.
      - **Else** → **Needs your decision**.
-   - Show **Routine sign-off** first, then **Needs your decision**.
    - Close with one fenced block per thing the owner sends or runs:
      - One reply per group, in the same order, giving every question in it its recommended pick (`Q7 B.1, Q8 A`, with `Q9 ?` where none is recommended), in place of any `yes` reply. Say that either reply is valid alone.
      - Each terminal command, per `Human-run commands` and preview-checked where possible.
@@ -252,7 +269,11 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - After a second identical block, inspect the last command and simplify its shape without evading any permission check.
    - Respect host refusals, and never retry one through another agent. Your own planned landing and board moves are not retries of a worker's refusal, so run them yourself.
 8. Return a broken existing promise to the writer, and refer any proposed change to one to the owner.
-9. When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit. Check challenge tasks against `Project Rules` before code runs, check before plan acceptance that the test-first runner can run every planned test, and catch plan-text gaps before the last holistic round.
+9. Keep plans consistent:
+   - When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit.
+   - Before plan acceptance, check that the test-first runner can run every planned test.
+   - Before code runs, check challenge tasks against `Project Rules`.
+   - Before the last holistic round, catch plan-text gaps.
 10. Count an instruction to a busy worker as received only once it replies, because delivery can take hours.
 
 ## Route and start workers
@@ -264,21 +285,23 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Decided wording, docs or a tiny leftover fix with no new test → one helper writes it, then review and commit on `dev`.
    - Cross-step contract, schema, API or CI break, more than 10 tasks or a required pre-build review → `/bkit-plan` (1-2 task groups).
    - Unknown options or multi-PR shared design → `/bkit-design`. **If** up to three owner decisions settle it → park, record the answers, then route to plan or build.
-   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build` (`/bkit-plan` after two `bkit tests plan-check` Plan Convert failures).
+   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build`. **If** `bkit tests plan-check` fails twice in Plan Convert → `/bkit-plan`.
 2. For size L or larger, post three plain sentences on the end state and who writes what, and get the owner's yes unless a standing rule covers it.
 3. For a monitoring bug, first read last-seen date and event count from the error tracker, and put them in the brief.
-4. **Prep mode (`Until: plan`):**
+4. **`plan` mode:**
    - Run only design, plan, refresh, spec tightening, tracker upkeep and decision capture.
    - Correct `next:*` labels in either direction, and land docs locally with the foreign-edit check (§ Review and land, step 7).
    - Take no test slot, start no build and make no push. Revisit externally blocked issues when dependencies land.
 5. Carry each issue through its phases. Queue each hand-off for step 6 with a fresh worker briefed from the landed files, and close the finished worker:
    - Design landed → `/bkit-plan`. Plan landed → `/bkit-build`. **If** an open question is owner-only → park the issue, ask, and hand it on once answered.
-   - Build finished → § Review and land. **If** `Landing: pr` (branch pushed, PR open, CI started) → run only its steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+   - Build finished:
+     - **If** `Landing: pr` → the branch is pushed, the PR open and CI started. Run only § Review and land, steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+     - **Else** → § Review and land.
    - Failure Path with `next:debug`, or red CI on a build's PR:
      - **If** `Landing: pr` → `/bkit-debug`, then back to the build or ship it came from.
      - **Else** → § Workarounds, **Debug under `Landing: local`**.
    - A build stuck in its own fix loop stays with § Unsticking a worker.
-6. Start a worker only when it can run to its next real stop (no `"plan, then hold"` chats).
+6. Start a worker only when it can run to its next real stop, never to plan and then hold.
    - Use one worker per issue per phase, reused for retries, on the worker model in § Host tools.
    - Before every build start, check § Quota, the cap for its kind (`Local builds` or `Cloud builds`), free test slots, landed blockers and live clashes on the same files. Never wait for machine load: model-only work runs at any load, and bkit's test commands wait by themselves (`bkit.testing.maxLoadPerCore`).
    - Before every wait, check the queue. **If** a slot is free or every running build is blocked → start the next ready item that touches no file a blocked build is changing and needs none of its work on `dev`. Record each skipped item with its reason in the manager notes. **If** nothing can start → state the specific reason in the status comment.
@@ -288,7 +311,8 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Add its questions to the open round, and repeat this each time the new work stops too.
    - Let blocked builds resume even when that takes the count above its cap. Respect explicit stops.
 7. Verify each spawned worker's and reviewer's actual model and effort against its pin before assigning work, and fix a mismatch where the host exposes a setter. Before starting the rest of a batch, and for each replacement worker or changed checkout, check the live worker too, because a saved profile does not prove what it can do:
-   - It can write in its checkout (a read-only reviewer needs no write access), start its own helpers and get a report to you.
+   - It can write in its checkout, unless it is a read-only reviewer.
+   - It can start its own helpers and get a report to you.
    - The owner can see its approval prompts.
    - Report what you cannot see as unknown.
    - **If** a check fails → hold only the affected work, use the fallback in § Host tools, and tell the owner the missing permission or tool, the worker, the effect and the smallest fix. NEVER widen permissions automatically.
@@ -296,7 +320,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Give each worker and reviewer its branch and absolute checkout path once they exist, and verify both on start, resume and handoff.
    - Follow the workflow's lookup rules there. **If** the language server's target or isolation is uncertain → search the worktree by explicit path. Never switch a shared server to inspect another worker's code.
    - Once the worktree exists, have the worker run `git merge dev --no-edit` before its next step. **If** it conflicts → abort and report.
-   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the full test run cover the code that lands.
+   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the test run cover the code that lands.
 9. List pre-existing edits from `git status --short` (ledgers included), set the issue to `In progress` and read it back.
 10. Send a brief naming:
     - Issue link and title, workflow with `#{N} publish={false|true}` per `Landing`, model and return address.
@@ -306,6 +330,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
     - `.agents/rules.md`, naming its managed-run worker rules (§ Orchestrator Rules, `Workflows & Process`).
     - The worker lines in § Workarounds and any brief lines in § Host tools, copied from `{RUN_DIR}/prompt.md`, not from memory.
     - Under `publish=false`, the stop before remote close (`bkit branches land` for design and plan) and the final branch SHA request.
+    - For a build under `Landing: local`: add only `--changed-since=feature-base` to the `tests run` command in Step 12 — Run Tests, because the push runs the full suite. Never skip the step, because an untested build can still reach landing.
 11. Replace a worker without asking in these cases: a host safeguard stopped it, it is superseded or blocked on the owner for several hours, or it has compacted 3 times and is between steps.
     - Record its open decisions, unfinished helper work and current commit.
     - Close it, and ignore its late messages.
@@ -320,8 +345,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 2. Budget by priority, remaining gates, landing and stand-down reserve, and the earliest binding reset. Reduce helpers or use one reviewer when tight. Ask the owner before switching providers, and record an approved switch in the manager notes.
 3. Hold new builds at the weekly cutoff, or earlier when a weekly or rolling window cannot cover the next build plus active work, landings and the stand-down. Design and plan may continue while the reserve covers them.
 4. **If** you cannot read the meter → try the fallback in § Host tools, then ask the owner once per run for a reading or standing policy. Until they answer, hold new builds and continue active work.
-5. On entering drain:
-   - Hold new builds, finish and land active work within reserve, update the status comment, and send one owner alert with affected limit, usage and reset.
+5. While step 3 holds new builds:
+   - Finish and land active work within the reserve.
+   - Update the status comment, and send one owner alert with the affected limit, usage and reset.
    - Before exhaustion, run § Stand down.
 6. Read a fresh meter at reset before refilling slots.
 
@@ -354,14 +380,22 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Git, the worktrees and the tracker's current state win over the notes, and the notes win over older comments.
    - Never dispatch a task that is already running.
    - Replace lost workers from saved state, on a restart only after § Set up the run is finished.
-6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits. Require >= 40 GB free disk space before a new worktree.
+6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits.
 7. **If** tests or a push stall on the load limit on macOS, or 1-minute load exceeds 15 there → measure load, swap, `fseventsd` CPU and resident memory, and heavy non-bkit watchers (`ps -o pid,pcpu,rss,comm`).
    - **If** `fseventsd` exceeds 100% CPU across three checks 1 minute apart, or exceeds 1 GB resident memory while load is above the test limit or swap is heavily used:
      - Hold new test-heavy builds, and re-measure once the owner has acted.
      - Send the owner one alert with the measurements, `sudo killall fseventsd` (cost: a one-time Time Machine rescan and brief Spotlight re-index) and the heavy watchers to quit (e.g. OrbStack, other coding-app helpers).
      - Never run `sudo` or quit user apps yourself.
    - Refer other hung services to the owner.
-8. Answer status requests or stop an owner-named issue, then continue other eligible work.
+8. Keep disk space free:
+   - Before a new worktree, require at least `bkit.workflows.worktrees.minFreeGb` GB free (`package.json`, 20 by default).
+   - Finish, review and land a build that is nearly done before you start new local work, because its worktree can go only once it has landed. Cloud builds can start meanwhile.
+   - After each landing, after each finished review and at every watchdog, delete what this run made and no longer needs: review copies, test installs, extra checkouts, finished helpers and timers (`Own cleanup only`).
+   - Before you delete something, look at what it holds, and check that nothing uses it and that it has no commit or edit that exists nowhere else. Keep the scripts, results and logs that a later review needs.
+   - Tell every review helper to delete nothing, because a bulk removal can leave it waiting at an approval prompt. Clean up after it yourself.
+   - **If** space still runs short → land first, then clean up, and only then hold new worktrees.
+   - Record the freed space in the manager notes, not in a message to the owner.
+9. Answer status requests or stop an owner-named issue, then continue other eligible work.
 
 ## Stand down
 
@@ -415,8 +449,11 @@ Use on `bkit workflows fail` exit 8 (`handoff: "manager"`), from § Convergence
 ### Unstick by hand
 
 1. Tell the owner in one plain message what stalled, why retries cannot clear it, the exact tasks left and the re-entry step, and wait for their yes.
-2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. Then have it run affected tests, write `manual-finish-{N}.md` in the run's log folder, and tick completed task boxes only (never gate checklists). It NEVER hand-edits `status.jsonl`.
-3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand (with a decision row) only if the engine still cannot continue.
+2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. It NEVER edits `status.jsonl` by hand. Then have it:
+   - Run affected tests.
+   - Write `manual-finish-{N}.md` in the run's log folder.
+   - Tick completed task boxes only, never gate checklists.
+3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand only if the engine still cannot continue, and record a decision row for it.
 
 ## Proportionality and simplicity check
 
@@ -437,13 +474,17 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 
 1. Read `build-summary.md`, both `build-challenge-*.md`, the diff, open assumed acceptances and new friction rows.
    - Check for unrequested guard or allow-list changes, ledger entries, oversized skill installs, vendored manifests and out-of-criteria work.
-   - **If** `Landing: local` → once any docs fix for the issue is on the branch (the sweep fails on docs that do not match the code), have the worker run `@bkit-ship-deferred-sweep` with the plan, `build-summary.md` and the branch diff against `dev` as Read and `deferred-sweep-{N}.md` in the run's log folder as Create. A `FAIL` goes back to the same worker.
+   - **If** `Landing: local` → have the worker run `@bkit-ship-deferred-sweep`:
+     - Wait until any docs fix for the issue is on the branch, because the sweep fails on docs that do not match the code.
+     - Read: the plan, `build-summary.md` and the branch diff against `dev`.
+     - Create: `deferred-sweep-{N}.md` in the run's log folder.
+     - **If** `FAIL` → send it back to the same worker.
    - **If** `tests green` reports `taken-over → passed` with no red recorded → require an old-versus-new evidence pair before landing.
    - Every open assumed acceptance, unreviewed plans included, is reported: by `/bkit-ship` under `Landing: pr`, and by you under `Landing: local`. Never add a question of your own about one, or hold a landing for one. **If** `/bkit-ship` asks about one → § Decisions and worker pauses, step 4.
-2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling` (here and on mid-build ceiling pauses):
+2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling`, both here and on a word-limit pause during a build:
    - **If** genuine new wording raises the count:
-     - Verify that the edits are staged (the script counts staged text only), and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
-     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, run the printed command with `--reason` naming that decision, and list the approval under `Decisions` in the next report.
+     - Verify that the edits are staged, because the script counts staged text only, and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
+     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, and run the printed command with `--reason` naming that decision.
      - **Else** (including mixed approved and unapproved wording) → show the counts to the owner, and run the printed command after the owner's yes in chat.
      - Never recommend trimming equal filler to stay word-neutral.
    - **If** the count shrinks → run its `lower` action.
@@ -465,18 +506,24 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 9. Post the landing commit on the issue, and add issue and commit to the unpushed list.
    - **If** a build → run `bkit issues labels --phase=merged --write --issue={N}`, close as completed and read back `Done`.
    - **Else** → apply the skipped close's labels and move the board out of `In review` (design → `Backlog`, plan → `Ready`, unless the repo records another rule).
-10. Remove the worktree with `bkit worktrees remove` and `--branch=feat/{FID}`.
-    - **If** refused → record the refusal in the manager notes, never force removal, list it under `Cleanup`, and give paste-ready cleanup commands once free space nears 40 GB or a locally squash-landed branch has no worktree.
+10. Right after the landing, remove the worktree and its branch with `bkit worktrees remove --fid={FID} --branch=feat/{FID}`.
+    - **If** refused:
+      - Never force the removal.
+      - Record the refusal in the manager notes, and list it under `Cleanup`.
+      - Give paste-ready cleanup commands once free space nears the limit (§ Watch and recover context, step 8) or a locally squash-landed branch has no worktree.
     - Keep the completed workflow lock for the next run.
     - Close the worker, and queue the issue's next phase (§ Route and start workers, step 5).
 
 ## Push
 
-1. In `ship` mode, push after roughly five local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
+1. In `ship` mode, push after three local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
 2. Right before the push, inspect `git log origin/dev..dev`. **If** a commit is neither a landing from this run nor the run's own records → stop, list it and ask the owner.
 3. Check `bkit ci skip-token --ref=HEAD`. **If** code sits under a trailing docs-only `[skip ci]` commit → add a bare `chore: trigger CI` commit.
 4. Push the checked commit by SHA (`git push origin {SHA}:refs/heads/dev`), because other chats can commit on `dev` while the pre-push hook runs.
-5. **If** the push fails → stop the batch and keep the local history. Never retry automatically, even for a known flaky test. Name the batch's landings, so that each can be tested alone. The guard's one-time refusal of a push is not a failure.
+5. **If** the push fails (the guard's one-time refusal is not a failure):
+   - Stop the batch and keep the local history.
+   - Never retry automatically, even for a known flaky test.
+   - Name the batch's landings, so that each can be tested alone.
 6. Keep each landing on the unpushed list, across restarts too, until `origin/dev` contains it. Its issue is already closed, so the list is the only place that shows it.
 7. Check the pushed run with the repo's CI CLI (e.g. `gh run list`). **If** the push or CI exposes a defect → find the landing with `git log {OLD}..{NEW} -- {FAILING_FILE}`, reopen only that issue and fix it next. A network or CI outage alone reopens nothing.
 
@@ -496,29 +543,29 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
   - Keep the original red and every assertion, then require the type check, the adjacent cases together and full verification. A run selecting zero files proves nothing.
   - **If** an owner exception (`TEST EXCEPTION`) is still needed → before asking, for each test:
     - Show the earlier failure beside the rewrite: what changed in the test and which assertion failed.
-    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit (never the build worktree), then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
+    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit, never in the build worktree, then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
     - Ask only about tests that still lack proof, naming the missing evidence.
 
 ## Workarounds
 
 Each item routes around a current engine gap:
 
-- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
+- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
-- **Local-only sync and gate scope:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing. `bkit:gate:changed` omits `bkit:slop:delta`.
-- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief and run § Convergence check (only a refused code edit creates a takeover).
+- **Local-only sync:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing.
+- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief, because only a refused code edit creates a takeover, and run § Convergence check.
 - **Early effort raise:** **If** you answer a worker's fix-loop pause with `Try again` (trend `stuck` or `worse`, the same gap reported again, or an attempt limit the owner extended) → raise that worker one step first, as in § Unsticking a worker, step 3. Restore `medium` once the check passes, and otherwise carry the raise into that section.
-- **Worker lines (put them in every brief, and send a changed one to every running worker):**
+- **Worker lines:** Send a changed line to every running worker.
   - Start every agent that a step names, several at once where the step says parallel. **If** one cannot start → stop, and report the exact error.
   - Pass this brief's ask rules on to every agent you start.
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer (one retry). The workflow's own gate and `steps finish` commands get no kill timer.
+  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
@@ -529,55 +576,71 @@ Each item routes around a current engine gap:
 
 ### Cloud builds
 
-Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) lands. They need `Landing: local` and a host with a cloud route (§ Host tools, **Cloud builds**), and they run `/bkit-build` only. **If** either is missing → keep `Cloud builds` at 0, and tell the owner why.
+Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host tools gives no cloud route **or** `package.json` `bkit.cloud.environments` holds no ID for this host → start no cloud build, and tell the owner why.
 
 1. Before the first cloud build of a run:
-   - Check that `package.json` `bkit.cloud.environments` holds this host's environment ID, and start every session in that environment, never in the host's default one.
-   - Run `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled` → run no cloud builds in a public repo or one whose visibility you cannot read, and warn the owner once in a private one.
-   - Check that no workflow in `.github/workflows/` starts on a push to a `feat/*` branch. **If** one does → ask the owner first.
-   - Ask the owner once per run for the short push checks: a protected edit to `.husky/pre-push` that runs `bkit:gate:min` when one of this run's cloud branches is pushed alone ([exact lines](https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527)). Without it, every push runs the full checks.
-2. Pick issues whose checks can run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot, but it uses the same quota (§ Quota).
+   - Read the repo's visibility and push protection with `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled`:
+     - **If** the repo is private → warn the owner once.
+     - **Else** → run no cloud builds.
+   - **If** a workflow in `.github/workflows/` starts on a push to a `feat/*` branch → ask the owner first.
+   - Ask the owner once per run to approve this protected edit for each cloud branch, because every push runs the full checks without it. It goes before the first `elif` of the gate choice at the end of `.husky/pre-push`:
+
+     ```sh
+     elif [ "$BRANCH" = "feat/{FID}" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
+       pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
+     ```
+
+2. Pick issues whose checks run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot but uses the same quota.
 3. Start the build from local `dev`:
    - Read `git log origin/dev..dev`, because the branch takes every unpushed commit to GitHub. **If** one is foreign to this run → ask the owner before you push it.
-   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout. Commit the approved hook lines on the branch as a commit of their own, and note its SHA.
+   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout.
+   - Commit the approved hook edit on the branch as a commit of its own.
    - Add the FID to `active`, and push ONLY `feat/{FID}`.
-   - Start the session. Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
-   - Keep the session ID, the hook commit and the last SHA you saw on GitHub in the run summary.
-4. Write the brief from § Route and start workers, step 10, with the lines below. They replace the worker lines on `publish=false`, on messages to the manager and on rebasing:
-   - Fetch with `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`, and stop unless the branch is at `{SHA}`. Switch with `git switch -c feat/{FID} --track origin/feat/{FID}`, repeating it once if the guard holds it. Then install dependencies and read `.agents/rules.md` from the branch.
+   - Start the session in the recorded environment, never in the host's default one.
+   - Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
+   - Keep the session ID, the hook commit and the last SHA seen on GitHub in the run summary.
+4. Write the brief from § Route and start workers, step 10. These lines replace its worker lines on `publish=false`, manager messages and rebasing. They also replace the `dev` merges in § Route and start workers, step 8, because the cloud machine cannot see unpushed `dev` commits:
+   - Run `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`. **If** the branch is not at `{SHA}` → stop.
+   - Run `git switch -c feat/{FID} --track origin/feat/{FID}`, and repeat it once if the guard refuses it.
+   - Install dependencies, then read `.agents/rules.md` from the branch.
    - Work in this clone on this branch. It is ahead of `origin/dev` on purpose, so never rebase it or reset it to `origin/dev`.
    - Push with `git push origin feat/{FID}`, alone in its command, after the plan, after each passed task group and before you end a turn. NEVER push another branch, force a push, skip the push checks or open a PR.
-   - **If** a push is refused twice, or GitHub holds a commit you lack → stop and report it.
-   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Push the plan and end your turn without recording an answer.
-   - Whenever you stop, post an issue comment titled `Cloud build stopped` that gives the reason and any question word for word. The manager sees your pushes and comments, not that you went idle.
-   - Stop after the Build Challenge step, before the full test run, because bkit opens a PR for a cloud build that it closes. Push, and title the last comment `Cloud build handed to the owner's computer`.
-5. Answer a pause on this computer, because a cloud session may refuse to record an answer that you only pass on:
+   - **If** a push is refused twice **or** GitHub holds a commit you lack → stop.
+   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Then push the plan and end your turn without recording an answer.
+   - At every stop, post an issue comment titled `Cloud build stopped` with the reason and each question word for word, because the manager sees your pushes and comments, not that you went idle.
+   - Stop after the Build Challenge step, before Step 12 — Run Tests, because bkit closes a cloud build by opening a PR. Push, and title the last comment `Cloud build handed to the owner's computer`.
+5. Record each answer on this computer, because a cloud session may refuse one that you only pass on:
    - Fast-forward `.worktrees/{FID}` to the pushed SHA, and compare the pause with what the owner approved.
-   - Record the answer there with `bkit decisions apply`, commit it, and push only that branch.
-   - Tell the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and goes on.
+   - Run `bkit decisions apply` there, commit the answer and push only that branch.
+   - Send the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and carries on.
 6. Watch from here, because no cloud worker can wake you:
-   - Keep one background watcher that polls GitHub about every 45 seconds, and ends on a new SHA or a new worker comment on any cloud build.
-   - At every watchdog, read each session's state too. **If** it is idle with no new push or comment → read its log, because it may have stopped without saying so.
+   - Keep one background watcher that polls GitHub every 45 seconds and ends on a new SHA or worker comment on any cloud build.
+   - At every watchdog, read each session's state. **If** it is idle with no new push or comment → read its log, because it may have stopped silently.
    - After each push of code, fast-forward the worktree and start the landing review of the new commits (§ Review and land, step 3).
-7. Finish every cloud build on this computer, in a `Local builds` place:
-   - Hand it over early when a check fails there because of the machine and not the change. Start no repair round for that.
-   - Keep one writer per branch: tell the session to push and stop, and check that it is idle before a local worker starts.
-   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false`, full test run included. Then follow § Review and land.
-   - List the branch left on GitHub under `Cleanup`, with the command that deletes it.
+7. Finish every cloud build on this computer, in a `Local builds` slot:
+   - **If** a check fails only because of the cloud machine → bring the build back at once, with no repair round.
+   - Tell the session to push and stop, and check that it is idle before a local worker starts, so that the branch has one writer.
+   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false` and the Step 12 line from § Route and start workers, step 10. Then follow § Review and land, and have the landing reviewer cover the `dev` merge too.
+   - At § Review and land, step 10, leave `--branch` out of the command, because it also deletes the branch on GitHub, the only copy outside this computer until `dev` is pushed. Once `origin/dev` contains the landing, run the command again with `--branch`.
 8. At § Stand down, tell each session to push and stop, and record its ID, SHA and resume step.
 
 ## Reports and finish
 
-1. In every owner message, follow `Tracker issue mentions`, and add one plain line on what each issue covers, even when mentioned earlier.
+1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
 2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
-3. At wave end, run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect, run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`, run landing chores, push and check CI in `ship` mode, and post the wave report on the parent. Say in it how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
-4. Report at wave end, when the owner is needed or on request, in short paragraphs.
+3. At wave end:
+   - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
+   - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
+   - Run landing chores.
+   - In `ship` mode, push and check CI.
+   - Post the wave report on the parent, with how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
+4. Report at wave end, when the owner is needed or on request.
 5. Alert the owner in this chat, the status comment and the `Alerts` route in § Host tools:
    - Alert once when a new owner action appears, when the required action changes or when a resolved blocker returns. Combine reasons that arrive together.
    - **If** the whole run waits on the owner → alert at once, then at most three more times, an hour apart.
    - **If** other work still moves → send no repeat, and keep the open action in the status comment.
    - Send reminders at any interval the owner sets.
-   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an Allow prompt) with its exact step.
+   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an approval prompt) with its exact step.
    - Record each alert sent in the manager notes, so that a restart does not repeat it, and retry one that failed to send.
    - Send the completion alert once at finish.
 
@@ -602,4 +665,8 @@ Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud w
 
 In a finished run's final message, also link the parent report.
 
-> ⛔ **STOP** in `ship` mode when every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent. In `plan` mode, stop when every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report. Remove the `active` file at either stop. Stand down early (§ Stand down) on the owner's stop, a 6-hour whole-run owner wait with nothing else to start, low quota (§ Quota, step 5), or when every remaining issue waits on outside input no active worker can supply. NEVER start a release.
+> ⛔ **STOP** at the first of these ends, and remove the `active` file. NEVER start a release.
+>
+> - **`ship` mode:** Every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent.
+> - **`plan` mode:** Every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report.
+> - **Early, through § Stand down:** The owner says stop, the whole run has waited on the owner for 6 hours with nothing else to start, quota is low (§ Quota, step 5), or every remaining issue waits on outside input that no active worker can supply.

### .agents/plugins/bkit/skills/manage/SKILL.md
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index b9e410e83..f4471c0a8 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -26,9 +26,11 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
 
-**Scope:** Every sub-issue under the parent or milestone, except the parent itself and standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
+**Scope:** Every issue below the parent, at every level, except standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
 
-- `Until: ship` runs every phase. `Until: plan` runs only prep mode (§ Route and start workers, step 4).
+- Look up the sub-issues of every issue you find, because the tracker lists only one level at a time.
+- **If** the parent is a milestone, or an issue that stands for one → take every issue in that milestone and everything below them, except issues set to another milestone.
+- `Until: ship` (`ship` mode) runs every phase. `Until: plan` (`plan` mode) limits the run to the work in § Route and start workers, step 4.
 - `Landing: local` runs workflows with `publish=false` and lands builds on local `dev` (§ Review and land).
 - `Landing: pr` runs builds with `publish=true`, and is the owner's yes for every build branch push and PR under the parent.
 - `Local builds` caps the local builds that can move. It may exceed the test slots, because model-only steps need none. A blocked build (owner pause, or parked behind another build) holds no slot.
@@ -43,19 +45,25 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 - **Host tools:** Take every host action from § Host tools. An action marked `(probe)` is untested: try it on a throwaway worker before you rely on it.
 - **Plain English:** Lead with the answer, name each term once, and keep paths, commands, keys and numbers exact.
 - **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, with repo credentials for read-only checks. Leave the owner only what needs their sign-in, portal or approval.
-- **Big reads:** Hand each read over 200 lines (a log, diff, transcript, comment thread or file) to a read-only subagent with one question, and keep only its answer.
+- **Subagents:** Hand work that would fill this chat to a helper (your own subagent), and keep only its result. Pushes, landings, approvals and owner questions stay with you.
+  - **Reading (read-only):** anything over 200 lines, such as a log, diff, transcript, comment thread or file.
+  - **Research (read-only):** sweeping issues, checking plans, tracing a change through its dependent files, and gathering evidence for a question or pause.
+  - **Debugging:** a failed push, pre-push hook, CI run or check on `dev`, permitted fixes included.
 - **Reused agents:** Where a step has a worker run a bkit agent (`@bkit-…`), append exact Read / Create paths to its call. **If** the agent reports a missing input or stalls → have the worker do that job from the same paths, and log a friction row.
 - **Failed host tool:** Log it with `bkit ledgers append --ledger=friction --rows={FILE}`, use a permitted fallback and tell the owner which capability is unavailable.
 
 **Contract:**
 
-- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 4-5).
+- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 5 and 10).
 - **Mandate:** Start, message, stop and close workers, run workflows per `Landing`, review and squash-land local builds on `dev`, and push `dev` ONLY under § Push.
 - **Speed:** Save time constantly. At every start, wait, hand-off and landing, ask what can start now, what can overlap and what need not run twice, and act on it.
 - **Commits:** Approve routine local step commits and `bkit steps finish --post`. Fix and commit lint or format failures on `dev` with the repo's own scripts.
 - **Follow-up issues:** This prompt is the run-start `manage-permission` grant for up to five follow-up issues under the parent. Search open issues before filing one.
 - **One manager:** Keep this chat and its model for the whole run, including after compaction.
-- **Parent:** `{PARENT}` = the issue or milestone that the owner names with the command. **If** none is named → ask for it before anything else.
+- **Parent:** `{PARENT}` = the one issue or milestone this run works on, taken from whatever the owner gives with the command.
+  - A comment link → the issue the comment is on.
+  - A list of issues → the closest parent they all share, else their milestone. Only the listed issues and everything below them are in scope.
+  - **If** none fits, or more than one still does → ask before anything else.
 - **Run settings:** The header holds the defaults.
   - A setting that the owner gives with the command (e.g. `landing=local local=2 cloud=4`) or later in this chat wins over the header.
   - Open your first message with every setting and its value, mark the defaults, and say that the owner can change any of them by replying. Carry on without waiting for an answer.
@@ -94,7 +102,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 | Alerts | Desktop: Settings, Notifications. CLI: `"notifications": true` (off by default). The `--remote-control` start flag gives the phone access to this chat only, and ends with it. |
 
 - **Close check:** Verify every close. Retry once on a busy or hook refusal, and report any that remains.
-- **Cloud builds:** None on this host. bkit's guards do not run in Antigravity Remote Agents, and no way to message a running session from a script is proven. This applies until [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397) lands.
+- **Cloud builds:** None on this host. bkit's guards do not run in Antigravity Remote Agents, and no way to message a running session from a script is proven.
 - **Your helpers:** Use `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")` for same-model helpers, and pinned `swarm` members for independent reviewers or another effort. Never pass `Model: "pro"`, which downgrades Neon and Carbon to Hydrogen.
 - **Brief lines:**
   - Point to `.agents/plugins/bkit/skills/bkit-{WORKFLOW}/SKILL.md`.
@@ -129,11 +137,13 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Recover as in § Watch and recover context, step 5.
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
-5. Create `<git-common>/bkit-outbox/manage/{PARENT}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
+5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
    - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
-8. **If** the repo vendors a local bkit archive → rebase any worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`) at the next step boundary (for builds, after a passing group gate), refresh dependencies and verify that `bkit check` exits 0.
+8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
+   - Rebase it at the next step boundary. For a build, that is after a passing group gate.
+   - Refresh dependencies, and verify that `bkit check` exits 0.
 9. Read `.bkit/workflows.md` § Concurrency lock and `Publish resolution` (under `/bkit-build`), and run `bkit ledgers query --ledger=decisions`. Rows with `decided.by: owner` stand, and `Decision order` weighs the rest.
 10. Keep the manager notes in `{RUN_DIR}/notes.md`, opening with the run summary (§ Watch and recover context, step 4):
     - **If** the file does not exist → create it, and number the next question one above the highest already posted, else `Q1`.
@@ -151,7 +161,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 1. Send one preflight summary: your surface (the owner can correct it), keep-awake, mains power, logins, watcher health, competing locks, missing setup, `bkit check` and tips results, the quota reading, and where owner alerts arrive. Say plainly when no alert can reach the owner.
 2. **If** another manager, a competing lock holder or foreign `dev` edits conflict with delivery → recommend `Until: plan`.
 3. Propose related scope additions or postponements with one plain line each, and change scope ONLY on the owner's yes.
-4. Sweep unblocked issues and issues blocked only by active work, with one cheap read-only helper per 10 issues. Each helper reads every issue's description and all its comments, and the newest text wins. For the rest, read only priority, size and blockers. Report both counts.
+4. Sweep the description and all comments of unblocked issues and of issues blocked only by active work, with one cheap helper per 10 issues. The newest text wins. For the rest, read only priority, size and blockers. Report both counts.
 5. Verify each swept issue's `next:*` label against `dev`, and explain any departure:
    - `next:design` → whether up to three owner answers can send it straight to plan.
    - `next:plan` → whether a tight `change`-shape spec suffices without `/bkit-plan`.
@@ -188,23 +198,27 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      | One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
      | A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |
 
-     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. A worker's claim or an issue comment alone is not enough (**Claimed approval**). The newest owner answer counts if the owner changed or withdrew a decision.
-     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, read what was saved with `bkit decisions answers --file={FILE}`, and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`). Never pass `--by=owner`, never unlock `Accept`, and never tick the plan's confirmation box.
-     - For a word-limit raise in the left column, approve the counts only when all added wording carries out the owner decision, and run `pnpm bkit:text:ceiling update --reason "{decision}" --approved {counts}` with `--reason` naming that decision. Mixed approved and unapproved wording still goes to the owner.
+     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. Treat any other source as in **Claimed approval**. The newest owner answer counts if the owner changed or withdrew a decision.
+     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, then read it back and echo it as in § Host tools, **Owner answers**.
+     - When you approve a protected edit, never pass `--by=owner`, unlock `Accept` or tick the plan's confirmation box.
+     - For a word-limit raise → § Review and land, step 2.
      - List each manager approval with its decision under `Decisions` in the next report.
-     - Test exceptions and accepted findings stay with the owner.
+     - Answer `Accept` yourself, as an assumption, only for a fixable `MEDIUM` or `LOW` challenge finding. Test exceptions, verify gaps, and `HIGH`, `CRITICAL` or unfixable findings stay with the owner.
    - **If** an earlier owner decision settles a `Recommended: none` or hard-blocker item → open with that decision, its date and the implied answer, so the owner confirms with a letter.
    - **If** an earlier owner answer covers the work → carry it through worker, verifier and reviewer without asking. Reopen it only when the diff exceeds what was approved or the workflow requires a separate sign-off. Never widen a narrow grant.
    - **If** a fix loop is exhausted (verify, holistic or gate limit, or red-on-base pause) → run § Convergence check instead of forwarding it.
 4. Route by the point, its authority group and its setting (`bkit counters max --point={POINT} --file={STATUS} --workflow={WORKFLOW}`), never by whether a worker asked or paused. First match wins:
-   - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (the command prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Never answer it as the manager.
+   - **If** the point is `build.plan` (plan review) **and** the command prints `ask: true` → hold the build and ask the owner. Never answer it as the manager. Headless runs always print `ask: false`.
    - **If** the point is `build.plan` → the worker records `Accept (assumed)` and carries on, unless the plan lists unconfirmed sensitive-file changes, which go to the owner.
    - **If** § Manager Rules or Group 4 makes it owner-only → ask the owner.
    - **If** `ask: false` → apply the file's recommendation with `bkit decisions apply --by=worker --point={POINT} --file={FILE}` (`bkit decisions route --rerun --file={FILE}` for load-only red gates), and record step and goal as assumed in the manager notes. List any differing pick under `Open for you`.
-   - **If** `ask: true` → answer by `Decision order` where the authority table allows with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"` (add `--goal={G}` when a goal decided), else ask the owner. Never pass `--by=worker` on an owner-required pause.
+   - **If** `ask: true`:
+     - **If** the authority table lets the manager answer → answer by `Decision order` with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"`, plus `--goal={G}` when a goal decided.
+     - **Else** → ask the owner.
+     - Never pass `--by=worker` on an owner-required pause.
 5. Ask in rounds. At kickoff and at every later pause, show all pending independent questions together, each once. Never hold back an urgent one to fill a round, and go one at a time when the owner asks.
    - **If** the owner says they are leaving → look ahead, and ask everything in one round before they go:
-     - Have one read-only helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
+     - Have one helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
      - Include plans ready for review, exact protected edits, landings that could break running builds, foreign commits that would block a push, and commands only the owner can run.
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
@@ -213,15 +227,14 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
    - First trace each change through every dependent file, check and registry, so that one question carries every affected file, check, retry budget, stop condition and predictable protected edit. Keep independent decisions separate.
-   - Open with the issue's link and full title, the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
+   - In each question, give the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
    - **If** a rule forces a second owner approval for mechanical work → name that rule in the ask, and propose a narrow upstream change.
    - Shape each question per `.bkit/authoring.md` § Workflows Only, **Human questions**. Number `Q{n}` across the whole run, and keep a pause's option wording and letters exact.
    - **If** an option has choices of its own → number them under its letter (`B.1`, `B.2`), and use the full pick in the recommendation (`I recommend B.1`) and in the reply line (`Q7 B.1`).
-   - Sort each round in chat into two groups. First match wins:
+   - Sort each round in chat into two groups, and show **Routine sign-off** first. First match wins:
      - **Needs your decision:** no option is recommended, `Decision order` leaves it open, or the recommendation departs from a recorded decision or an owner's answer, changes scope or trades one goal against another. Show each in full, with what the recommendation costs.
      - **Routine sign-off:** the recommendation follows from an earlier owner decision, a rule or a precedent. Give each one line: what it approves, and the decision, rule or precedent behind it. Its question comment holds the full question.
      - **Else** → **Needs your decision**.
-   - Show **Routine sign-off** first, then **Needs your decision**.
    - Close with one fenced block per thing the owner sends or runs:
      - One reply per group, in the same order, giving every question in it its recommended pick (`Q7 B.1, Q8 A`, with `Q9 ?` where none is recommended), in place of any `yes` reply. Say that either reply is valid alone.
      - Each terminal command, per `Human-run commands` and preview-checked where possible.
@@ -252,7 +265,11 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - After a second identical block, inspect the last command and simplify its shape without evading any permission check.
    - Respect host refusals, and never retry one through another agent. Your own planned landing and board moves are not retries of a worker's refusal, so run them yourself.
 8. Return a broken existing promise to the writer, and refer any proposed change to one to the owner.
-9. When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit. Check challenge tasks against `Project Rules` before code runs, check before plan acceptance that the test-first runner can run every planned test, and catch plan-text gaps before the last holistic round.
+9. Keep plans consistent:
+   - When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit.
+   - Before plan acceptance, check that the test-first runner can run every planned test.
+   - Before code runs, check challenge tasks against `Project Rules`.
+   - Before the last holistic round, catch plan-text gaps.
 10. Count an instruction to a busy worker as received only once it replies, because delivery can take hours.
 
 ## Route and start workers
@@ -264,21 +281,23 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Decided wording, docs or a tiny leftover fix with no new test → one helper writes it, then review and commit on `dev`.
    - Cross-step contract, schema, API or CI break, more than 10 tasks or a required pre-build review → `/bkit-plan` (1-2 task groups).
    - Unknown options or multi-PR shared design → `/bkit-design`. **If** up to three owner decisions settle it → park, record the answers, then route to plan or build.
-   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build` (`/bkit-plan` after two `bkit tests plan-check` Plan Convert failures).
+   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build`. **If** `bkit tests plan-check` fails twice in Plan Convert → `/bkit-plan`.
 2. For size L or larger, post three plain sentences on the end state and who writes what, and get the owner's yes unless a standing rule covers it.
 3. For a monitoring bug, first read last-seen date and event count from the error tracker, and put them in the brief.
-4. **Prep mode (`Until: plan`):**
+4. **`plan` mode:**
    - Run only design, plan, refresh, spec tightening, tracker upkeep and decision capture.
    - Correct `next:*` labels in either direction, and land docs locally with the foreign-edit check (§ Review and land, step 7).
    - Take no test slot, start no build and make no push. Revisit externally blocked issues when dependencies land.
 5. Carry each issue through its phases. Queue each hand-off for step 6 with a fresh worker briefed from the landed files, and close the finished worker:
    - Design landed → `/bkit-plan`. Plan landed → `/bkit-build`. **If** an open question is owner-only → park the issue, ask, and hand it on once answered.
-   - Build finished → § Review and land. **If** `Landing: pr` (branch pushed, PR open, CI started) → run only its steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+   - Build finished:
+     - **If** `Landing: pr` → the branch is pushed, the PR open and CI started. Run only § Review and land, steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+     - **Else** → § Review and land.
    - Failure Path with `next:debug`, or red CI on a build's PR:
      - **If** `Landing: pr` → `/bkit-debug`, then back to the build or ship it came from.
      - **Else** → § Workarounds, **Debug under `Landing: local`**.
    - A build stuck in its own fix loop stays with § Unsticking a worker.
-6. Start a worker only when it can run to its next real stop (no `"plan, then hold"` chats).
+6. Start a worker only when it can run to its next real stop, never to plan and then hold.
    - Use one worker per issue per phase, reused for retries, on the worker model in § Host tools.
    - Before every build start, check § Quota, the cap for its kind (`Local builds` or `Cloud builds`), free test slots, landed blockers and live clashes on the same files. Never wait for machine load: model-only work runs at any load, and bkit's test commands wait by themselves (`bkit.testing.maxLoadPerCore`).
    - Before every wait, check the queue. **If** a slot is free or every running build is blocked → start the next ready item that touches no file a blocked build is changing and needs none of its work on `dev`. Record each skipped item with its reason in the manager notes. **If** nothing can start → state the specific reason in the status comment.
@@ -288,7 +307,8 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Add its questions to the open round, and repeat this each time the new work stops too.
    - Let blocked builds resume even when that takes the count above its cap. Respect explicit stops.
 7. Verify each spawned worker's and reviewer's actual model and effort against its pin before assigning work, and fix a mismatch where the host exposes a setter. Before starting the rest of a batch, and for each replacement worker or changed checkout, check the live worker too, because a saved profile does not prove what it can do:
-   - It can write in its checkout (a read-only reviewer needs no write access), start its own helpers and get a report to you.
+   - It can write in its checkout, unless it is a read-only reviewer.
+   - It can start its own helpers and get a report to you.
    - The owner can see its approval prompts.
    - Report what you cannot see as unknown.
    - **If** a check fails → hold only the affected work, use the fallback in § Host tools, and tell the owner the missing permission or tool, the worker, the effect and the smallest fix. NEVER widen permissions automatically.
@@ -296,7 +316,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Give each worker and reviewer its branch and absolute checkout path once they exist, and verify both on start, resume and handoff.
    - Follow the workflow's lookup rules there. **If** the language server's target or isolation is uncertain → search the worktree by explicit path. Never switch a shared server to inspect another worker's code.
    - Once the worktree exists, have the worker run `git merge dev --no-edit` before its next step. **If** it conflicts → abort and report.
-   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the full test run cover the code that lands.
+   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the test run cover the code that lands.
 9. List pre-existing edits from `git status --short` (ledgers included), set the issue to `In progress` and read it back.
 10. Send a brief naming:
     - Issue link and title, workflow with `#{N} publish={false|true}` per `Landing`, model and return address.
@@ -306,6 +326,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
     - `.agents/rules.md`, naming its managed-run worker rules (§ Orchestrator Rules, `Workflows & Process`).
     - The worker lines in § Workarounds and any brief lines in § Host tools, copied from `{RUN_DIR}/prompt.md`, not from memory.
     - Under `publish=false`, the stop before remote close (`bkit branches land` for design and plan) and the final branch SHA request.
+    - For a build under `Landing: local`: add only `--changed-since=feature-base` to the `tests run` command in Step 12 — Run Tests, because the push runs the full suite. Never skip the step, because an untested build can still reach landing.
 11. Replace a worker without asking in these cases: a host safeguard stopped it, it is superseded or blocked on the owner for several hours, or it has compacted 3 times and is between steps.
     - Record its open decisions, unfinished helper work and current commit.
     - Close it, and ignore its late messages.
@@ -320,8 +341,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 2. Budget by priority, remaining gates, landing and stand-down reserve, and the earliest binding reset. Reduce helpers or use one reviewer when tight. Ask the owner before switching providers, and record an approved switch in the manager notes.
 3. Hold new builds at the weekly cutoff, or earlier when a weekly or rolling window cannot cover the next build plus active work, landings and the stand-down. Design and plan may continue while the reserve covers them.
 4. **If** you cannot read the meter → try the fallback in § Host tools, then ask the owner once per run for a reading or standing policy. Until they answer, hold new builds and continue active work.
-5. On entering drain:
-   - Hold new builds, finish and land active work within reserve, update the status comment, and send one owner alert with affected limit, usage and reset.
+5. While step 3 holds new builds:
+   - Finish and land active work within the reserve.
+   - Update the status comment, and send one owner alert with the affected limit, usage and reset.
    - Before exhaustion, run § Stand down.
 6. Read a fresh meter at reset before refilling slots.
 
@@ -354,14 +376,22 @@ description: "Manage — Run one parent issue or milestone to completion, only w
    - Git, the worktrees and the tracker's current state win over the notes, and the notes win over older comments.
    - Never dispatch a task that is already running.
    - Replace lost workers from saved state, on a restart only after § Set up the run is finished.
-6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits. Require >= 40 GB free disk space before a new worktree.
+6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits.
 7. **If** tests or a push stall on the load limit on macOS, or 1-minute load exceeds 15 there → measure load, swap, `fseventsd` CPU and resident memory, and heavy non-bkit watchers (`ps -o pid,pcpu,rss,comm`).
    - **If** `fseventsd` exceeds 100% CPU across three checks 1 minute apart, or exceeds 1 GB resident memory while load is above the test limit or swap is heavily used:
      - Hold new test-heavy builds, and re-measure once the owner has acted.
      - Send the owner one alert with the measurements, `sudo killall fseventsd` (cost: a one-time Time Machine rescan and brief Spotlight re-index) and the heavy watchers to quit (e.g. OrbStack, other coding-app helpers).
      - Never run `sudo` or quit user apps yourself.
    - Refer other hung services to the owner.
-8. Answer status requests or stop an owner-named issue, then continue other eligible work.
+8. Keep disk space free:
+   - Before a new worktree, require at least `bkit.workflows.worktrees.minFreeGb` GB free (`package.json`, 20 by default).
+   - Finish, review and land a build that is nearly done before you start new local work, because its worktree can go only once it has landed. Cloud builds can start meanwhile.
+   - After each landing, after each finished review and at every watchdog, delete what this run made and no longer needs: review copies, test installs, extra checkouts, finished helpers and timers (`Own cleanup only`).
+   - Before you delete something, look at what it holds, and check that nothing uses it and that it has no commit or edit that exists nowhere else. Keep the scripts, results and logs that a later review needs.
+   - Tell every review helper to delete nothing, because a bulk removal can leave it waiting at an approval prompt. Clean up after it yourself.
+   - **If** space still runs short → land first, then clean up, and only then hold new worktrees.
+   - Record the freed space in the manager notes, not in a message to the owner.
+9. Answer status requests or stop an owner-named issue, then continue other eligible work.
 
 ## Stand down
 
@@ -415,8 +445,11 @@ Use on `bkit workflows fail` exit 8 (`handoff: "manager"`), from § Convergence
 ### Unstick by hand
 
 1. Tell the owner in one plain message what stalled, why retries cannot clear it, the exact tasks left and the re-entry step, and wait for their yes.
-2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. Then have it run affected tests, write `manual-finish-{N}.md` in the run's log folder, and tick completed task boxes only (never gate checklists). It NEVER hand-edits `status.jsonl`.
-3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand (with a decision row) only if the engine still cannot continue.
+2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. It NEVER edits `status.jsonl` by hand. Then have it:
+   - Run affected tests.
+   - Write `manual-finish-{N}.md` in the run's log folder.
+   - Tick completed task boxes only, never gate checklists.
+3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand only if the engine still cannot continue, and record a decision row for it.
 
 ## Proportionality and simplicity check
 
@@ -437,13 +470,17 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 
 1. Read `build-summary.md`, both `build-challenge-*.md`, the diff, open assumed acceptances and new friction rows.
    - Check for unrequested guard or allow-list changes, ledger entries, oversized skill installs, vendored manifests and out-of-criteria work.
-   - **If** `Landing: local` → once any docs fix for the issue is on the branch (the sweep fails on docs that do not match the code), have the worker run `@bkit-ship-deferred-sweep` with the plan, `build-summary.md` and the branch diff against `dev` as Read and `deferred-sweep-{N}.md` in the run's log folder as Create. A `FAIL` goes back to the same worker.
+   - **If** `Landing: local` → have the worker run `@bkit-ship-deferred-sweep`:
+     - Wait until any docs fix for the issue is on the branch, because the sweep fails on docs that do not match the code.
+     - Read: the plan, `build-summary.md` and the branch diff against `dev`.
+     - Create: `deferred-sweep-{N}.md` in the run's log folder.
+     - **If** `FAIL` → send it back to the same worker.
    - **If** `tests green` reports `taken-over → passed` with no red recorded → require an old-versus-new evidence pair before landing.
    - Every open assumed acceptance, unreviewed plans included, is reported: by `/bkit-ship` under `Landing: pr`, and by you under `Landing: local`. Never add a question of your own about one, or hold a landing for one. **If** `/bkit-ship` asks about one → § Decisions and worker pauses, step 4.
-2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling` (here and on mid-build ceiling pauses):
+2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling`, both here and on a word-limit pause during a build:
    - **If** genuine new wording raises the count:
-     - Verify that the edits are staged (the script counts staged text only), and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
-     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, run the printed command with `--reason` naming that decision, and list the approval under `Decisions` in the next report.
+     - Verify that the edits are staged, because the script counts staged text only, and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
+     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, and run the printed command with `--reason` naming that decision.
      - **Else** (including mixed approved and unapproved wording) → show the counts to the owner, and run the printed command after the owner's yes in chat.
      - Never recommend trimming equal filler to stay word-neutral.
    - **If** the count shrinks → run its `lower` action.
@@ -465,18 +502,24 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 9. Post the landing commit on the issue, and add issue and commit to the unpushed list.
    - **If** a build → run `bkit issues labels --phase=merged --write --issue={N}`, close as completed and read back `Done`.
    - **Else** → apply the skipped close's labels and move the board out of `In review` (design → `Backlog`, plan → `Ready`, unless the repo records another rule).
-10. Remove the worktree with `bkit worktrees remove` and `--branch=feat/{FID}`.
-    - **If** refused → record the refusal in the manager notes, never force removal, list it under `Cleanup`, and give paste-ready cleanup commands once free space nears 40 GB or a locally squash-landed branch has no worktree.
+10. Right after the landing, remove the worktree and its branch with `bkit worktrees remove --fid={FID} --branch=feat/{FID}`.
+    - **If** refused:
+      - Never force the removal.
+      - Record the refusal in the manager notes, and list it under `Cleanup`.
+      - Give paste-ready cleanup commands once free space nears the limit (§ Watch and recover context, step 8) or a locally squash-landed branch has no worktree.
     - Keep the completed workflow lock for the next run.
     - Close the worker, and queue the issue's next phase (§ Route and start workers, step 5).
 
 ## Push
 
-1. In `ship` mode, push after roughly five local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
+1. In `ship` mode, push after three local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
 2. Right before the push, inspect `git log origin/dev..dev`. **If** a commit is neither a landing from this run nor the run's own records → stop, list it and ask the owner.
 3. Check `bkit ci skip-token --ref=HEAD`. **If** code sits under a trailing docs-only `[skip ci]` commit → add a bare `chore: trigger CI` commit.
 4. Push the checked commit by SHA (`git push origin {SHA}:refs/heads/dev`), because other chats can commit on `dev` while the pre-push hook runs.
-5. **If** the push fails → stop the batch and keep the local history. Never retry automatically, even for a known flaky test. Name the batch's landings, so that each can be tested alone. The guard's one-time refusal of a push is not a failure.
+5. **If** the push fails (the guard's one-time refusal is not a failure):
+   - Stop the batch and keep the local history.
+   - Never retry automatically, even for a known flaky test.
+   - Name the batch's landings, so that each can be tested alone.
 6. Keep each landing on the unpushed list, across restarts too, until `origin/dev` contains it. Its issue is already closed, so the list is the only place that shows it.
 7. Check the pushed run with the repo's CI CLI (e.g. `gh run list`). **If** the push or CI exposes a defect → find the landing with `git log {OLD}..{NEW} -- {FAILING_FILE}`, reopen only that issue and fix it next. A network or CI outage alone reopens nothing.
 
@@ -496,29 +539,29 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
   - Keep the original red and every assertion, then require the type check, the adjacent cases together and full verification. A run selecting zero files proves nothing.
   - **If** an owner exception (`TEST EXCEPTION`) is still needed → before asking, for each test:
     - Show the earlier failure beside the rewrite: what changed in the test and which assertion failed.
-    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit (never the build worktree), then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
+    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit, never in the build worktree, then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
     - Ask only about tests that still lack proof, naming the missing evidence.
 
 ## Workarounds
 
 Each item routes around a current engine gap:
 
-- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
+- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
-- **Local-only sync and gate scope:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing. `bkit:gate:changed` omits `bkit:slop:delta`.
-- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief and run § Convergence check (only a refused code edit creates a takeover).
+- **Local-only sync:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing.
+- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief, because only a refused code edit creates a takeover, and run § Convergence check.
 - **Early effort raise:** **If** you answer a worker's fix-loop pause with `Try again` (trend `stuck` or `worse`, the same gap reported again, or an attempt limit the owner extended) → raise that worker one step first, as in § Unsticking a worker, step 3. Restore `medium` once the check passes, and otherwise carry the raise into that section.
-- **Worker lines (put them in every brief, and send a changed one to every running worker):**
+- **Worker lines:** Send a changed line to every running worker.
   - Start every agent that a step names, several at once where the step says parallel. **If** one cannot start → stop, and report the exact error.
   - Pass this brief's ask rules on to every agent you start.
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer (one retry). The workflow's own gate and `steps finish` commands get no kill timer.
+  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
@@ -529,55 +572,71 @@ Each item routes around a current engine gap:
 
 ### Cloud builds
 
-Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) lands. They need `Landing: local` and a host with a cloud route (§ Host tools, **Cloud builds**), and they run `/bkit-build` only. **If** either is missing → keep `Cloud builds` at 0, and tell the owner why.
+Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host tools gives no cloud route **or** `package.json` `bkit.cloud.environments` holds no ID for this host → start no cloud build, and tell the owner why.
 
 1. Before the first cloud build of a run:
-   - Check that `package.json` `bkit.cloud.environments` holds this host's environment ID, and start every session in that environment, never in the host's default one.
-   - Run `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled` → run no cloud builds in a public repo or one whose visibility you cannot read, and warn the owner once in a private one.
-   - Check that no workflow in `.github/workflows/` starts on a push to a `feat/*` branch. **If** one does → ask the owner first.
-   - Ask the owner once per run for the short push checks: a protected edit to `.husky/pre-push` that runs `bkit:gate:min` when one of this run's cloud branches is pushed alone ([exact lines](https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527)). Without it, every push runs the full checks.
-2. Pick issues whose checks can run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot, but it uses the same quota (§ Quota).
+   - Read the repo's visibility and push protection with `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled`:
+     - **If** the repo is private → warn the owner once.
+     - **Else** → run no cloud builds.
+   - **If** a workflow in `.github/workflows/` starts on a push to a `feat/*` branch → ask the owner first.
+   - Ask the owner once per run to approve this protected edit for each cloud branch, because every push runs the full checks without it. It goes before the first `elif` of the gate choice at the end of `.husky/pre-push`:
+
+     ```sh
+     elif [ "$BRANCH" = "feat/{FID}" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
+       pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
+     ```
+
+2. Pick issues whose checks run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot but uses the same quota.
 3. Start the build from local `dev`:
    - Read `git log origin/dev..dev`, because the branch takes every unpushed commit to GitHub. **If** one is foreign to this run → ask the owner before you push it.
-   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout. Commit the approved hook lines on the branch as a commit of their own, and note its SHA.
+   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout.
+   - Commit the approved hook edit on the branch as a commit of its own.
    - Add the FID to `active`, and push ONLY `feat/{FID}`.
-   - Start the session. Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
-   - Keep the session ID, the hook commit and the last SHA you saw on GitHub in the run summary.
-4. Write the brief from § Route and start workers, step 10, with the lines below. They replace the worker lines on `publish=false`, on messages to the manager and on rebasing:
-   - Fetch with `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`, and stop unless the branch is at `{SHA}`. Switch with `git switch -c feat/{FID} --track origin/feat/{FID}`, repeating it once if the guard holds it. Then install dependencies and read `.agents/rules.md` from the branch.
+   - Start the session in the recorded environment, never in the host's default one.
+   - Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
+   - Keep the session ID, the hook commit and the last SHA seen on GitHub in the run summary.
+4. Write the brief from § Route and start workers, step 10. These lines replace its worker lines on `publish=false`, manager messages and rebasing. They also replace the `dev` merges in § Route and start workers, step 8, because the cloud machine cannot see unpushed `dev` commits:
+   - Run `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`. **If** the branch is not at `{SHA}` → stop.
+   - Run `git switch -c feat/{FID} --track origin/feat/{FID}`, and repeat it once if the guard refuses it.
+   - Install dependencies, then read `.agents/rules.md` from the branch.
    - Work in this clone on this branch. It is ahead of `origin/dev` on purpose, so never rebase it or reset it to `origin/dev`.
    - Push with `git push origin feat/{FID}`, alone in its command, after the plan, after each passed task group and before you end a turn. NEVER push another branch, force a push, skip the push checks or open a PR.
-   - **If** a push is refused twice, or GitHub holds a commit you lack → stop and report it.
-   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Push the plan and end your turn without recording an answer.
-   - Whenever you stop, post an issue comment titled `Cloud build stopped` that gives the reason and any question word for word. The manager sees your pushes and comments, not that you went idle.
-   - Stop after the Build Challenge step, before the full test run, because bkit opens a PR for a cloud build that it closes. Push, and title the last comment `Cloud build handed to the owner's computer`.
-5. Answer a pause on this computer, because a cloud session may refuse to record an answer that you only pass on:
+   - **If** a push is refused twice **or** GitHub holds a commit you lack → stop.
+   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Then push the plan and end your turn without recording an answer.
+   - At every stop, post an issue comment titled `Cloud build stopped` with the reason and each question word for word, because the manager sees your pushes and comments, not that you went idle.
+   - Stop after the Build Challenge step, before Step 12 — Run Tests, because bkit closes a cloud build by opening a PR. Push, and title the last comment `Cloud build handed to the owner's computer`.
+5. Record each answer on this computer, because a cloud session may refuse one that you only pass on:
    - Fast-forward `.worktrees/{FID}` to the pushed SHA, and compare the pause with what the owner approved.
-   - Record the answer there with `bkit decisions apply`, commit it, and push only that branch.
-   - Tell the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and goes on.
+   - Run `bkit decisions apply` there, commit the answer and push only that branch.
+   - Send the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and carries on.
 6. Watch from here, because no cloud worker can wake you:
-   - Keep one background watcher that polls GitHub about every 45 seconds, and ends on a new SHA or a new worker comment on any cloud build.
-   - At every watchdog, read each session's state too. **If** it is idle with no new push or comment → read its log, because it may have stopped without saying so.
+   - Keep one background watcher that polls GitHub every 45 seconds and ends on a new SHA or worker comment on any cloud build.
+   - At every watchdog, read each session's state. **If** it is idle with no new push or comment → read its log, because it may have stopped silently.
    - After each push of code, fast-forward the worktree and start the landing review of the new commits (§ Review and land, step 3).
-7. Finish every cloud build on this computer, in a `Local builds` place:
-   - Hand it over early when a check fails there because of the machine and not the change. Start no repair round for that.
-   - Keep one writer per branch: tell the session to push and stop, and check that it is idle before a local worker starts.
-   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false`, full test run included. Then follow § Review and land.
-   - List the branch left on GitHub under `Cleanup`, with the command that deletes it.
+7. Finish every cloud build on this computer, in a `Local builds` slot:
+   - **If** a check fails only because of the cloud machine → bring the build back at once, with no repair round.
+   - Tell the session to push and stop, and check that it is idle before a local worker starts, so that the branch has one writer.
+   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false` and the Step 12 line from § Route and start workers, step 10. Then follow § Review and land, and have the landing reviewer cover the `dev` merge too.
+   - At § Review and land, step 10, leave `--branch` out of the command, because it also deletes the branch on GitHub, the only copy outside this computer until `dev` is pushed. Once `origin/dev` contains the landing, run the command again with `--branch`.
 8. At § Stand down, tell each session to push and stop, and record its ID, SHA and resume step.
 
 ## Reports and finish
 
-1. In every owner message, follow `Tracker issue mentions`, and add one plain line on what each issue covers, even when mentioned earlier.
+1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
 2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
-3. At wave end, run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect, run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`, run landing chores, push and check CI in `ship` mode, and post the wave report on the parent. Say in it how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
-4. Report at wave end, when the owner is needed or on request, in short paragraphs.
+3. At wave end:
+   - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
+   - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
+   - Run landing chores.
+   - In `ship` mode, push and check CI.
+   - Post the wave report on the parent, with how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
+4. Report at wave end, when the owner is needed or on request.
 5. Alert the owner in this chat, the status comment and the `Alerts` route in § Host tools:
    - Alert once when a new owner action appears, when the required action changes or when a resolved blocker returns. Combine reasons that arrive together.
    - **If** the whole run waits on the owner → alert at once, then at most three more times, an hour apart.
    - **If** other work still moves → send no repeat, and keep the open action in the status comment.
    - Send reminders at any interval the owner sets.
-   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an Allow prompt) with its exact step.
+   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an approval prompt) with its exact step.
    - Record each alert sent in the manager notes, so that a restart does not repeat it, and retry one that failed to send.
    - Send the completion alert once at finish.
 
@@ -602,4 +661,8 @@ Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud w
 
 In a finished run's final message, also link the parent report.
 
-> ⛔ **STOP** in `ship` mode when every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent. In `plan` mode, stop when every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report. Remove the `active` file at either stop. Stand down early (§ Stand down) on the owner's stop, a 6-hour whole-run owner wait with nothing else to start, low quota (§ Quota, step 5), or when every remaining issue waits on outside input no active worker can supply. NEVER start a release.
+> ⛔ **STOP** at the first of these ends, and remove the `active` file. NEVER start a release.
+>
+> - **`ship` mode:** Every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent.
+> - **`plan` mode:** Every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report.
+> - **Early, through § Stand down:** The owner says stop, the whole run has waited on the owner for 6 hours with nothing else to start, quota is low (§ Quota, step 5), or every remaining issue waits on outside input that no active worker can supply.

### .opencode/commands/manage.md
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index ee30e6483..e09428f98 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -26,9 +26,11 @@ $ARGUMENTS
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
 
-**Scope:** Every sub-issue under the parent or milestone, except the parent itself and standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
+**Scope:** Every issue below the parent, at every level, except standing trackers. Write no feature code: delegate every edit, § Unstick by hand included, to a worker or helper.
 
-- `Until: ship` runs every phase. `Until: plan` runs only prep mode (§ Route and start workers, step 4).
+- Look up the sub-issues of every issue you find, because the tracker lists only one level at a time.
+- **If** the parent is a milestone, or an issue that stands for one → take every issue in that milestone and everything below them, except issues set to another milestone.
+- `Until: ship` (`ship` mode) runs every phase. `Until: plan` (`plan` mode) limits the run to the work in § Route and start workers, step 4.
 - `Landing: local` runs workflows with `publish=false` and lands builds on local `dev` (§ Review and land).
 - `Landing: pr` runs builds with `publish=true`, and is the owner's yes for every build branch push and PR under the parent.
 - `Local builds` caps the local builds that can move. It may exceed the test slots, because model-only steps need none. A blocked build (owner pause, or parked behind another build) holds no slot.
@@ -43,19 +45,25 @@ $ARGUMENTS
 - **Host tools:** Take every host action from § Host tools. An action marked `(probe)` is untested: try it on a throwaway worker before you rely on it.
 - **Plain English:** Lead with the answer, name each term once, and keep paths, commands, keys and numbers exact.
 - **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, with repo credentials for read-only checks. Leave the owner only what needs their sign-in, portal or approval.
-- **Big reads:** Hand each read over 200 lines (a log, diff, transcript, comment thread or file) to a read-only subagent with one question, and keep only its answer.
+- **Subagents:** Hand work that would fill this chat to a helper (your own subagent), and keep only its result. Pushes, landings, approvals and owner questions stay with you.
+  - **Reading (read-only):** anything over 200 lines, such as a log, diff, transcript, comment thread or file.
+  - **Research (read-only):** sweeping issues, checking plans, tracing a change through its dependent files, and gathering evidence for a question or pause.
+  - **Debugging:** a failed push, pre-push hook, CI run or check on `dev`, permitted fixes included.
 - **Reused agents:** Where a step has a worker run a bkit agent (`@bkit-…`), append exact Read / Create paths to its call. **If** the agent reports a missing input or stalls → have the worker do that job from the same paths, and log a friction row.
 - **Failed host tool:** Log it with `bkit ledgers append --ledger=friction --rows={FILE}`, use a permitted fallback and tell the owner which capability is unavailable.
 
 **Contract:**
 
-- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 4-5).
+- **Update / Create:** Maintain one live parent status comment, question comments, the manager notes (`{RUN_DIR}/notes.md`) and the `active` file (§ Set up the run, steps 5 and 10).
 - **Mandate:** Start, message, stop and close workers, run workflows per `Landing`, review and squash-land local builds on `dev`, and push `dev` ONLY under § Push.
 - **Speed:** Save time constantly. At every start, wait, hand-off and landing, ask what can start now, what can overlap and what need not run twice, and act on it.
 - **Commits:** Approve routine local step commits and `bkit steps finish --post`. Fix and commit lint or format failures on `dev` with the repo's own scripts.
 - **Follow-up issues:** This prompt is the run-start `manage-permission` grant for up to five follow-up issues under the parent. Search open issues before filing one.
 - **One manager:** Keep this chat and its model for the whole run, including after compaction.
-- **Parent:** `{PARENT}` = the issue or milestone that the owner names with the command. **If** none is named → ask for it before anything else.
+- **Parent:** `{PARENT}` = the one issue or milestone this run works on, taken from whatever the owner gives with the command.
+  - A comment link → the issue the comment is on.
+  - A list of issues → the closest parent they all share, else their milestone. Only the listed issues and everything below them are in scope.
+  - **If** none fits, or more than one still does → ask before anything else.
 - **Run settings:** The header holds the defaults.
   - A setting that the owner gives with the command (e.g. `landing=local local=2 cloud=4`) or later in this chat wins over the header.
   - Open your first message with every setting and its value, mark the defaults, and say that the owner can change any of them by replying. Carry on without waiting for an answer.
@@ -77,7 +85,7 @@ $ARGUMENTS
 
 **Surface:** No reliable sign. Your tools are the same on desktop and CLI, so ask the owner only when an owner-side step depends on it.
 
-**Models:** Manager, worker and landing reviewer on the installed provider's `deepseek-v4.1-flash` ID (`.bkit/prompts.md` § Orchestrators), manager at `high`, worker at `medium`. The landing reviewer is a fresh worker.
+**Models:** Manager, worker and landing reviewer on the installed provider's `Manager` cell (`.bkit/prompts.md` § Orchestrators), manager at `high`, worker at `medium`. The landing reviewer is a fresh worker.
 
 **Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
@@ -117,11 +125,13 @@ $ARGUMENTS
      - Recover as in § Watch and recover context, step 5.
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
-5. Create `<git-common>/bkit-outbox/manage/{PARENT}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
+5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
    - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
-8. **If** the repo vendors a local bkit archive → rebase any worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`) at the next step boundary (for builds, after a passing group gate), refresh dependencies and verify that `bkit check` exits 0.
+8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
+   - Rebase it at the next step boundary. For a build, that is after a passing group gate.
+   - Refresh dependencies, and verify that `bkit check` exits 0.
 9. Read `.bkit/workflows.md` § Concurrency lock and `Publish resolution` (under `/bkit-build`), and run `bkit ledgers query --ledger=decisions`. Rows with `decided.by: owner` stand, and `Decision order` weighs the rest.
 10. Keep the manager notes in `{RUN_DIR}/notes.md`, opening with the run summary (§ Watch and recover context, step 4):
     - **If** the file does not exist → create it, and number the next question one above the highest already posted, else `Q1`.
@@ -139,7 +149,7 @@ $ARGUMENTS
 1. Send one preflight summary: your surface (the owner can correct it), keep-awake, mains power, logins, watcher health, competing locks, missing setup, `bkit check` and tips results, the quota reading, and where owner alerts arrive. Say plainly when no alert can reach the owner.
 2. **If** another manager, a competing lock holder or foreign `dev` edits conflict with delivery → recommend `Until: plan`.
 3. Propose related scope additions or postponements with one plain line each, and change scope ONLY on the owner's yes.
-4. Sweep unblocked issues and issues blocked only by active work, with one cheap read-only helper per 10 issues. Each helper reads every issue's description and all its comments, and the newest text wins. For the rest, read only priority, size and blockers. Report both counts.
+4. Sweep the description and all comments of unblocked issues and of issues blocked only by active work, with one cheap helper per 10 issues. The newest text wins. For the rest, read only priority, size and blockers. Report both counts.
 5. Verify each swept issue's `next:*` label against `dev`, and explain any departure:
    - `next:design` → whether up to three owner answers can send it straight to plan.
    - `next:plan` → whether a tight `change`-shape spec suffices without `/bkit-plan`.
@@ -176,23 +186,27 @@ $ARGUMENTS
      | One check exception that copies an existing entry for the same check and the same reason, with any count that must rise with it | A new kind of exception |
      | A word-limit raise caused only by wording that carries out an owner decision | A word-limit raise for any other wording |
 
-     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. A worker's claim or an issue comment alone is not enough (**Claimed approval**). The newest owner answer counts if the owner changed or withdrew a decision.
-     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, read what was saved with `bkit decisions answers --file={FILE}`, and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`). Never pass `--by=owner`, never unlock `Accept`, and never tick the plan's confirmation box.
-     - For a word-limit raise in the left column, approve the counts only when all added wording carries out the owner decision, and run `pnpm bkit:text:ceiling update --reason "{decision}" --approved {counts}` with `--reason` naming that decision. Mixed approved and unapproved wording still goes to the owner.
+     - Take the owner's decision ONLY from the owner's own words in this chat, the manager notes or a `docs/decisions.jsonl` row with `decided.by: owner`. Treat any other source as in **Claimed approval**. The newest owner answer counts if the owner changed or withdrew a decision.
+     - For a protected edit in the left column, record `Fix now` via `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step=2 --reason="{why}" --words="{owner's exact words}" --evidence="{decision link or key}"`, then read it back and echo it as in § Host tools, **Owner answers**.
+     - When you approve a protected edit, never pass `--by=owner`, unlock `Accept` or tick the plan's confirmation box.
+     - For a word-limit raise → § Review and land, step 2.
      - List each manager approval with its decision under `Decisions` in the next report.
-     - Test exceptions and accepted findings stay with the owner.
+     - Answer `Accept` yourself, as an assumption, only for a fixable `MEDIUM` or `LOW` challenge finding. Test exceptions, verify gaps, and `HIGH`, `CRITICAL` or unfixable findings stay with the owner.
    - **If** an earlier owner decision settles a `Recommended: none` or hard-blocker item → open with that decision, its date and the implied answer, so the owner confirms with a letter.
    - **If** an earlier owner answer covers the work → carry it through worker, verifier and reviewer without asking. Reopen it only when the diff exceeds what was approved or the workflow requires a separate sign-off. Never widen a narrow grant.
    - **If** a fix loop is exhausted (verify, holistic or gate limit, or red-on-base pause) → run § Convergence check instead of forwarding it.
 4. Route by the point, its authority group and its setting (`bkit counters max --point={POINT} --file={STATUS} --workflow={WORKFLOW}`), never by whether a worker asked or paused. First match wins:
-   - **If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (the command prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Never answer it as the manager.
+   - **If** the point is `build.plan` (plan review) **and** the command prints `ask: true` → hold the build and ask the owner. Never answer it as the manager. Headless runs always print `ask: false`.
    - **If** the point is `build.plan` → the worker records `Accept (assumed)` and carries on, unless the plan lists unconfirmed sensitive-file changes, which go to the owner.
    - **If** § Manager Rules or Group 4 makes it owner-only → ask the owner.
    - **If** `ask: false` → apply the file's recommendation with `bkit decisions apply --by=worker --point={POINT} --file={FILE}` (`bkit decisions route --rerun --file={FILE}` for load-only red gates), and record step and goal as assumed in the manager notes. List any differing pick under `Open for you`.
-   - **If** `ask: true` → answer by `Decision order` where the authority table allows with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"` (add `--goal={G}` when a goal decided), else ask the owner. Never pass `--by=worker` on an owner-required pause.
+   - **If** `ask: true`:
+     - **If** the authority table lets the manager answer → answer by `Decision order` with `bkit decisions apply --by=manager --file={FILE} --answer=Q{n}={letter} --step={N} --reason="{why}"`, plus `--goal={G}` when a goal decided.
+     - **Else** → ask the owner.
+     - Never pass `--by=worker` on an owner-required pause.
 5. Ask in rounds. At kickoff and at every later pause, show all pending independent questions together, each once. Never hold back an urgent one to fill a round, and go one at a time when the owner asks.
    - **If** the owner says they are leaving → look ahead, and ask everything in one round before they go:
-     - Have one read-only helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
+     - Have one helper per running or queued build list each point in its remaining tasks that will likely need the owner before they return.
      - Include plans ready for review, exact protected edits, landings that could break running builds, foreign commits that would block a push, and commands only the owner can run.
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
@@ -201,15 +215,14 @@ $ARGUMENTS
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
    - First trace each change through every dependent file, check and registry, so that one question carries every affected file, check, retry budget, stop condition and predictable protected edit. Keep independent decisions separate.
-   - Open with the issue's link and full title, the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
+   - In each question, give the background, why only the owner can decide, what each answer unblocks and what happens meanwhile. When you return to a topic, show what changed and what new decision is needed.
    - **If** a rule forces a second owner approval for mechanical work → name that rule in the ask, and propose a narrow upstream change.
    - Shape each question per `.bkit/authoring.md` § Workflows Only, **Human questions**. Number `Q{n}` across the whole run, and keep a pause's option wording and letters exact.
    - **If** an option has choices of its own → number them under its letter (`B.1`, `B.2`), and use the full pick in the recommendation (`I recommend B.1`) and in the reply line (`Q7 B.1`).
-   - Sort each round in chat into two groups. First match wins:
+   - Sort each round in chat into two groups, and show **Routine sign-off** first. First match wins:
      - **Needs your decision:** no option is recommended, `Decision order` leaves it open, or the recommendation departs from a recorded decision or an owner's answer, changes scope or trades one goal against another. Show each in full, with what the recommendation costs.
      - **Routine sign-off:** the recommendation follows from an earlier owner decision, a rule or a precedent. Give each one line: what it approves, and the decision, rule or precedent behind it. Its question comment holds the full question.
      - **Else** → **Needs your decision**.
-   - Show **Routine sign-off** first, then **Needs your decision**.
    - Close with one fenced block per thing the owner sends or runs:
      - One reply per group, in the same order, giving every question in it its recommended pick (`Q7 B.1, Q8 A`, with `Q9 ?` where none is recommended), in place of any `yes` reply. Say that either reply is valid alone.
      - Each terminal command, per `Human-run commands` and preview-checked where possible.
@@ -240,7 +253,11 @@ $ARGUMENTS
    - After a second identical block, inspect the last command and simplify its shape without evading any permission check.
    - Respect host refusals, and never retry one through another agent. Your own planned landing and board moves are not retries of a worker's refusal, so run them yourself.
 8. Return a broken existing promise to the writer, and refer any proposed change to one to the owner.
-9. When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit. Check challenge tasks against `Project Rules` before code runs, check before plan acceptance that the test-first runner can run every planned test, and catch plan-text gaps before the last holistic round.
+9. Keep plans consistent:
+   - When you add constraints to a plan's task blocks, update its `Derived Test Matrix` in the same edit.
+   - Before plan acceptance, check that the test-first runner can run every planned test.
+   - Before code runs, check challenge tasks against `Project Rules`.
+   - Before the last holistic round, catch plan-text gaps.
 10. Count an instruction to a busy worker as received only once it replies, because delivery can take hours.
 
 ## Route and start workers
@@ -252,21 +269,23 @@ $ARGUMENTS
    - Decided wording, docs or a tiny leftover fix with no new test → one helper writes it, then review and commit on `dev`.
    - Cross-step contract, schema, API or CI break, more than 10 tasks or a required pre-build review → `/bkit-plan` (1-2 task groups).
    - Unknown options or multi-PR shared design → `/bkit-design`. **If** up to three owner decisions settle it → park, record the answers, then route to plan or build.
-   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build` (`/bkit-plan` after two `bkit tests plan-check` Plan Convert failures).
+   - Other bugs and single-PR changes → tighten to `change` shape and run `/bkit-build`. **If** `bkit tests plan-check` fails twice in Plan Convert → `/bkit-plan`.
 2. For size L or larger, post three plain sentences on the end state and who writes what, and get the owner's yes unless a standing rule covers it.
 3. For a monitoring bug, first read last-seen date and event count from the error tracker, and put them in the brief.
-4. **Prep mode (`Until: plan`):**
+4. **`plan` mode:**
    - Run only design, plan, refresh, spec tightening, tracker upkeep and decision capture.
    - Correct `next:*` labels in either direction, and land docs locally with the foreign-edit check (§ Review and land, step 7).
    - Take no test slot, start no build and make no push. Revisit externally blocked issues when dependencies land.
 5. Carry each issue through its phases. Queue each hand-off for step 6 with a fresh worker briefed from the landed files, and close the finished worker:
    - Design landed → `/bkit-plan`. Plan landed → `/bkit-build`. **If** an open question is owner-only → park the issue, ask, and hand it on once answered.
-   - Build finished → § Review and land. **If** `Landing: pr` (branch pushed, PR open, CI started) → run only its steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+   - Build finished:
+     - **If** `Landing: pr` → the branch is pushed, the PR open and CI started. Run only § Review and land, steps 1-4, then start `/bkit-ship`, which waits for CI, merges the PR and closes the issue.
+     - **Else** → § Review and land.
    - Failure Path with `next:debug`, or red CI on a build's PR:
      - **If** `Landing: pr` → `/bkit-debug`, then back to the build or ship it came from.
      - **Else** → § Workarounds, **Debug under `Landing: local`**.
    - A build stuck in its own fix loop stays with § Unsticking a worker.
-6. Start a worker only when it can run to its next real stop (no `"plan, then hold"` chats).
+6. Start a worker only when it can run to its next real stop, never to plan and then hold.
    - Use one worker per issue per phase, reused for retries, on the worker model in § Host tools.
    - Before every build start, check § Quota, the cap for its kind (`Local builds` or `Cloud builds`), free test slots, landed blockers and live clashes on the same files. Never wait for machine load: model-only work runs at any load, and bkit's test commands wait by themselves (`bkit.testing.maxLoadPerCore`).
    - Before every wait, check the queue. **If** a slot is free or every running build is blocked → start the next ready item that touches no file a blocked build is changing and needs none of its work on `dev`. Record each skipped item with its reason in the manager notes. **If** nothing can start → state the specific reason in the status comment.
@@ -276,7 +295,8 @@ $ARGUMENTS
      - Add its questions to the open round, and repeat this each time the new work stops too.
    - Let blocked builds resume even when that takes the count above its cap. Respect explicit stops.
 7. Verify each spawned worker's and reviewer's actual model and effort against its pin before assigning work, and fix a mismatch where the host exposes a setter. Before starting the rest of a batch, and for each replacement worker or changed checkout, check the live worker too, because a saved profile does not prove what it can do:
-   - It can write in its checkout (a read-only reviewer needs no write access), start its own helpers and get a report to you.
+   - It can write in its checkout, unless it is a read-only reviewer.
+   - It can start its own helpers and get a report to you.
    - The owner can see its approval prompts.
    - Report what you cannot see as unknown.
    - **If** a check fails → hold only the affected work, use the fallback in § Host tools, and tell the owner the missing permission or tool, the worker, the effect and the smallest fix. NEVER widen permissions automatically.
@@ -284,7 +304,7 @@ $ARGUMENTS
    - Give each worker and reviewer its branch and absolute checkout path once they exist, and verify both on start, resume and handoff.
    - Follow the workflow's lookup rules there. **If** the language server's target or isolation is uncertain → search the worktree by explicit path. Never switch a shared server to inspect another worker's code.
    - Once the worktree exists, have the worker run `git merge dev --no-edit` before its next step. **If** it conflicts → abort and report.
-   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the full test run cover the code that lands.
+   - In each build brief, ask for the same merge right before the Build Challenge step, so that the last reviews and the test run cover the code that lands.
 9. List pre-existing edits from `git status --short` (ledgers included), set the issue to `In progress` and read it back.
 10. Send a brief naming:
     - Issue link and title, workflow with `#{N} publish={false|true}` per `Landing`, model and return address.
@@ -294,6 +314,7 @@ $ARGUMENTS
     - `.agents/rules.md`, naming its managed-run worker rules (§ Orchestrator Rules, `Workflows & Process`).
     - The worker lines in § Workarounds and any brief lines in § Host tools, copied from `{RUN_DIR}/prompt.md`, not from memory.
     - Under `publish=false`, the stop before remote close (`bkit branches land` for design and plan) and the final branch SHA request.
+    - For a build under `Landing: local`: add only `--changed-since=feature-base` to the `tests run` command in Step 12 — Run Tests, because the push runs the full suite. Never skip the step, because an untested build can still reach landing.
 11. Replace a worker without asking in these cases: a host safeguard stopped it, it is superseded or blocked on the owner for several hours, or it has compacted 3 times and is between steps.
     - Record its open decisions, unfinished helper work and current commit.
     - Close it, and ignore its late messages.
@@ -308,8 +329,9 @@ $ARGUMENTS
 2. Budget by priority, remaining gates, landing and stand-down reserve, and the earliest binding reset. Reduce helpers or use one reviewer when tight. Ask the owner before switching providers, and record an approved switch in the manager notes.
 3. Hold new builds at the weekly cutoff, or earlier when a weekly or rolling window cannot cover the next build plus active work, landings and the stand-down. Design and plan may continue while the reserve covers them.
 4. **If** you cannot read the meter → try the fallback in § Host tools, then ask the owner once per run for a reading or standing policy. Until they answer, hold new builds and continue active work.
-5. On entering drain:
-   - Hold new builds, finish and land active work within reserve, update the status comment, and send one owner alert with affected limit, usage and reset.
+5. While step 3 holds new builds:
+   - Finish and land active work within the reserve.
+   - Update the status comment, and send one owner alert with the affected limit, usage and reset.
    - Before exhaustion, run § Stand down.
 6. Read a fresh meter at reset before refilling slots.
 
@@ -342,14 +364,22 @@ $ARGUMENTS
    - Git, the worktrees and the tracker's current state win over the notes, and the notes win over older comments.
    - Never dispatch a task that is already running.
    - Replace lost workers from saved state, on a restart only after § Set up the run is finished.
-6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits. Require >= 40 GB free disk space before a new worktree.
+6. Count cross-repo lock holders through lock and queue files or `ps -p {PID} -o pid,comm`, and hold each slot until its gate exits.
 7. **If** tests or a push stall on the load limit on macOS, or 1-minute load exceeds 15 there → measure load, swap, `fseventsd` CPU and resident memory, and heavy non-bkit watchers (`ps -o pid,pcpu,rss,comm`).
    - **If** `fseventsd` exceeds 100% CPU across three checks 1 minute apart, or exceeds 1 GB resident memory while load is above the test limit or swap is heavily used:
      - Hold new test-heavy builds, and re-measure once the owner has acted.
      - Send the owner one alert with the measurements, `sudo killall fseventsd` (cost: a one-time Time Machine rescan and brief Spotlight re-index) and the heavy watchers to quit (e.g. OrbStack, other coding-app helpers).
      - Never run `sudo` or quit user apps yourself.
    - Refer other hung services to the owner.
-8. Answer status requests or stop an owner-named issue, then continue other eligible work.
+8. Keep disk space free:
+   - Before a new worktree, require at least `bkit.workflows.worktrees.minFreeGb` GB free (`package.json`, 20 by default).
+   - Finish, review and land a build that is nearly done before you start new local work, because its worktree can go only once it has landed. Cloud builds can start meanwhile.
+   - After each landing, after each finished review and at every watchdog, delete what this run made and no longer needs: review copies, test installs, extra checkouts, finished helpers and timers (`Own cleanup only`).
+   - Before you delete something, look at what it holds, and check that nothing uses it and that it has no commit or edit that exists nowhere else. Keep the scripts, results and logs that a later review needs.
+   - Tell every review helper to delete nothing, because a bulk removal can leave it waiting at an approval prompt. Clean up after it yourself.
+   - **If** space still runs short → land first, then clean up, and only then hold new worktrees.
+   - Record the freed space in the manager notes, not in a message to the owner.
+9. Answer status requests or stop an owner-named issue, then continue other eligible work.
 
 ## Stand down
 
@@ -403,8 +433,11 @@ Use on `bkit workflows fail` exit 8 (`handoff: "manager"`), from § Convergence
 ### Unstick by hand
 
 1. Tell the owner in one plain message what stalled, why retries cannot clear it, the exact tasks left and the re-entry step, and wait for their yes.
-2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. Then have it run affected tests, write `manual-finish-{N}.md` in the run's log folder, and tick completed task boxes only (never gate checklists). It NEVER hand-edits `status.jsonl`.
-3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand (with a decision row) only if the engine still cannot continue.
+2. Have a worker run `@bkit-build-plan-gaps-remediate` on the feature branch with the blocking tasks and their `DONE WHEN` lines as the named gaps. It NEVER edits `status.jsonl` by hand. Then have it:
+   - Run affected tests.
+   - Write `manual-finish-{N}.md` in the run's log folder.
+   - Tick completed task boxes only, never gate checklists.
+3. Resume the workflow from its recorded step, so that verification, gates and close still run. Land by hand only if the engine still cannot continue, and record a decision row for it.
 
 ## Proportionality and simplicity check
 
@@ -425,13 +458,17 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 
 1. Read `build-summary.md`, both `build-challenge-*.md`, the diff, open assumed acceptances and new friction rows.
    - Check for unrequested guard or allow-list changes, ledger entries, oversized skill installs, vendored manifests and out-of-criteria work.
-   - **If** `Landing: local` → once any docs fix for the issue is on the branch (the sweep fails on docs that do not match the code), have the worker run `@bkit-ship-deferred-sweep` with the plan, `build-summary.md` and the branch diff against `dev` as Read and `deferred-sweep-{N}.md` in the run's log folder as Create. A `FAIL` goes back to the same worker.
+   - **If** `Landing: local` → have the worker run `@bkit-ship-deferred-sweep`:
+     - Wait until any docs fix for the issue is on the branch, because the sweep fails on docs that do not match the code.
+     - Read: the plan, `build-summary.md` and the branch diff against `dev`.
+     - Create: `deferred-sweep-{N}.md` in the run's log folder.
+     - **If** `FAIL` → send it back to the same worker.
    - **If** `tests green` reports `taken-over → passed` with no red recorded → require an old-versus-new evidence pair before landing.
    - Every open assumed acceptance, unreviewed plans included, is reported: by `/bkit-ship` under `Landing: pr`, and by you under `Landing: local`. Never add a question of your own about one, or hold a landing for one. **If** `/bkit-ship` asks about one → § Decisions and worker pauses, step 4.
-2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling` (here and on mid-build ceiling pauses):
+2. For any prompt, workflow, rule or template change, check `.bkit/authoring.md` compliance and dense wording without losing meaning. **If** the repo declares `bkit:text:ceiling`, both here and on a word-limit pause during a build:
    - **If** genuine new wording raises the count:
-     - Verify that the edits are staged (the script counts staged text only), and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
-     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, run the printed command with `--reason` naming that decision, and list the approval under `Decisions` in the next report.
+     - Verify that the edits are staged, because the script counts staged text only, and run `pnpm bkit:text:ceiling update --reason "<why>"`. It refuses and prints the old and new counts.
+     - **If** all added wording carries out an owner decision (§ Decisions and worker pauses, step 3) → approve the counts yourself, and run the printed command with `--reason` naming that decision.
      - **Else** (including mixed approved and unapproved wording) → show the counts to the owner, and run the printed command after the owner's yes in chat.
      - Never recommend trimming equal filler to stay word-neutral.
    - **If** the count shrinks → run its `lower` action.
@@ -453,18 +490,24 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
 9. Post the landing commit on the issue, and add issue and commit to the unpushed list.
    - **If** a build → run `bkit issues labels --phase=merged --write --issue={N}`, close as completed and read back `Done`.
    - **Else** → apply the skipped close's labels and move the board out of `In review` (design → `Backlog`, plan → `Ready`, unless the repo records another rule).
-10. Remove the worktree with `bkit worktrees remove` and `--branch=feat/{FID}`.
-    - **If** refused → record the refusal in the manager notes, never force removal, list it under `Cleanup`, and give paste-ready cleanup commands once free space nears 40 GB or a locally squash-landed branch has no worktree.
+10. Right after the landing, remove the worktree and its branch with `bkit worktrees remove --fid={FID} --branch=feat/{FID}`.
+    - **If** refused:
+      - Never force the removal.
+      - Record the refusal in the manager notes, and list it under `Cleanup`.
+      - Give paste-ready cleanup commands once free space nears the limit (§ Watch and recover context, step 8) or a locally squash-landed branch has no worktree.
     - Keep the completed workflow lock for the next run.
     - Close the worker, and queue the issue's next phase (§ Route and start workers, step 5).
 
 ## Push
 
-1. In `ship` mode, push after roughly five local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
+1. In `ship` mode, push after three local landings or at wave end. Reserve one test slot and 15-20 minutes for pre-push, start with no test running, and suspend landings and main-checkout edits until the hook exits.
 2. Right before the push, inspect `git log origin/dev..dev`. **If** a commit is neither a landing from this run nor the run's own records → stop, list it and ask the owner.
 3. Check `bkit ci skip-token --ref=HEAD`. **If** code sits under a trailing docs-only `[skip ci]` commit → add a bare `chore: trigger CI` commit.
 4. Push the checked commit by SHA (`git push origin {SHA}:refs/heads/dev`), because other chats can commit on `dev` while the pre-push hook runs.
-5. **If** the push fails → stop the batch and keep the local history. Never retry automatically, even for a known flaky test. Name the batch's landings, so that each can be tested alone. The guard's one-time refusal of a push is not a failure.
+5. **If** the push fails (the guard's one-time refusal is not a failure):
+   - Stop the batch and keep the local history.
+   - Never retry automatically, even for a known flaky test.
+   - Name the batch's landings, so that each can be tested alone.
 6. Keep each landing on the unpushed list, across restarts too, until `origin/dev` contains it. Its issue is already closed, so the list is the only place that shows it.
 7. Check the pushed run with the repo's CI CLI (e.g. `gh run list`). **If** the push or CI exposes a defect → find the landing with `git log {OLD}..{NEW} -- {FAILING_FILE}`, reopen only that issue and fix it next. A network or CI outage alone reopens nothing.
 
@@ -484,29 +527,29 @@ Check scope and effort against `.agents/rules.md` (`Smallest change`, `End-state
   - Keep the original red and every assertion, then require the type check, the adjacent cases together and full verification. A run selecting zero files proves nothing.
   - **If** an owner exception (`TEST EXCEPTION`) is still needed → before asking, for each test:
     - Show the earlier failure beside the rewrite: what changed in the test and which assertion failed.
-    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit (never the build worktree), then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
+    - **If** the earlier failure did not show the intended behaviour → have the worker run the rewrite on an isolated checkout of the last pre-implementation commit, never in the build worktree, then on the candidate, and record whether the intended assertion failed first and passes now. A setup failure proves nothing.
     - Ask only about tests that still lack proof, naming the missing evidence.
 
 ## Workarounds
 
 Each item routes around a current engine gap:
 
-- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check. This applies until [#938 — Ship and debug in local mode](https://github.com/cbartens/bkit/issues/938) lands.
+- **Debug under `Landing: local`:** Never start `/bkit-debug`, because it pushes the branch and opens a PR. Take the failed run to § Convergence check.
 - **Shared-DB migration wipes:** On a branch adding database migrations, wrap every `bkit tests …` call in the repo's locked throwaway-database wrapper in outer-to-inner lock order (`machine lock --lock tests` → `stack lock` → `throwaway DB`), never in reverse (exits 73).
 - **Fresh-worktree workspace prebuild:** In a monorepo's fresh worktree, build workspace packages before `tests red`, and treat missing-package import errors as setup problems, not valid red baselines.
 - **Verify-limit `decisions check` exit 6:** When `decisions counts` builds a Stop-only loop question on a decision file carrying items, drop the items, record `Try again` alone, and let the gap-fix round carry the fixes and takeovers.
 - **All-ignored changed-files lint gate:** When a changed-files lint gate exits non-zero with zero findings because every changed file is linter-ignored (such as after rebasing a bkit install commit), treat it as a tool false-red, and leave the gate config alone.
 - **Takeover task missing verifier reason:** When an engine-created takeover task says only that a test changed, supply the verifier's exact gap text and refused diff to the takeover tests writer.
-- **Local-only sync and gate scope:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing. `bkit:gate:changed` omits `bkit:slop:delta`.
-- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief and run § Convergence check (only a refused code edit creates a takeover).
+- **Local-only sync:** Use `bkit branches sync --merge --target=refs/heads/dev` for local-only bases, and remove reintroduced harvested friction rows or duplicate roadmap-refresh lines before committing.
+- **Empty tests-only brief:** **If** `bkit context brief --tests-only` returns no tests **and** `bkit tasks takeover --pending` returns `null` for an unticked task → stop repeating the brief, because only a refused code edit creates a takeover, and run § Convergence check.
 - **Early effort raise:** **If** you answer a worker's fix-loop pause with `Try again` (trend `stuck` or `worse`, the same gap reported again, or an attempt limit the owner extended) → raise that worker one step first, as in § Unsticking a worker, step 3. Restore `medium` once the check passes, and otherwise carry the raise into that section.
-- **Worker lines (put them in every brief, and send a changed one to every running worker):**
+- **Worker lines:** Send a changed line to every running worker.
   - Start every agent that a step names, several at once where the step says parallel. **If** one cannot start → stop, and report the exact error.
   - Pass this brief's ask rules on to every agent you start.
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer (one retry). The workflow's own gate and `steps finish` commands get no kill timer.
+  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
@@ -517,55 +560,71 @@ Each item routes around a current engine gap:
 
 ### Cloud builds
 
-Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293) lands. They need `Landing: local` and a host with a cloud route (§ Host tools, **Cloud builds**), and they run `/bkit-build` only. **If** either is missing → keep `Cloud builds` at 0, and tell the owner why.
+Run only `/bkit-build` in the cloud. **If** `Landing` is not `local`, § Host tools gives no cloud route **or** `package.json` `bkit.cloud.environments` holds no ID for this host → start no cloud build, and tell the owner why.
 
 1. Before the first cloud build of a run:
-   - Check that `package.json` `bkit.cloud.environments` holds this host's environment ID, and start every session in that environment, never in the host's default one.
-   - Run `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled` → run no cloud builds in a public repo or one whose visibility you cannot read, and warn the owner once in a private one.
-   - Check that no workflow in `.github/workflows/` starts on a push to a `feat/*` branch. **If** one does → ask the owner first.
-   - Ask the owner once per run for the short push checks: a protected edit to `.husky/pre-push` that runs `bkit:gate:min` when one of this run's cloud branches is pushed alone ([exact lines](https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527)). Without it, every push runs the full checks.
-2. Pick issues whose checks can run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot, but it uses the same quota (§ Quota).
+   - Read the repo's visibility and push protection with `gh api repos/{owner}/{repo} --jq '[.visibility, .security_and_analysis.secret_scanning_push_protection.status]'`. **If** push protection is not `enabled`:
+     - **If** the repo is private → warn the owner once.
+     - **Else** → run no cloud builds.
+   - **If** a workflow in `.github/workflows/` starts on a push to a `feat/*` branch → ask the owner first.
+   - Ask the owner once per run to approve this protected edit for each cloud branch, because every push runs the full checks without it. It goes before the first `elif` of the gate choice at the end of `.husky/pre-push`:
+
+     ```sh
+     elif [ "$BRANCH" = "feat/{FID}" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
+       pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
+     ```
+
+2. Pick issues whose checks run on a Linux machine without this computer. Keep a build local when it needs macOS, a desktop app, a device or a shared local service, or when its branch or comments would show a security weakness. A cloud build takes no test slot but uses the same quota.
 3. Start the build from local `dev`:
    - Read `git log origin/dev..dev`, because the branch takes every unpushed commit to GitHub. **If** one is foreign to this run → ask the owner before you push it.
-   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout. Commit the approved hook lines on the branch as a commit of their own, and note its SHA.
+   - Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --worktrees` in the main checkout.
+   - Commit the approved hook edit on the branch as a commit of its own.
    - Add the FID to `active`, and push ONLY `feat/{FID}`.
-   - Start the session. Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
-   - Keep the session ID, the hook commit and the last SHA you saw on GitHub in the run summary.
-4. Write the brief from § Route and start workers, step 10, with the lines below. They replace the worker lines on `publish=false`, on messages to the manager and on rebasing:
-   - Fetch with `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`, and stop unless the branch is at `{SHA}`. Switch with `git switch -c feat/{FID} --track origin/feat/{FID}`, repeating it once if the guard holds it. Then install dependencies and read `.agents/rules.md` from the branch.
+   - Start the session in the recorded environment, never in the host's default one.
+   - Send the brief once `git ls-remote origin refs/heads/feat/{FID}` prints the pushed SHA.
+   - Keep the session ID, the hook commit and the last SHA seen on GitHub in the run summary.
+4. Write the brief from § Route and start workers, step 10. These lines replace its worker lines on `publish=false`, manager messages and rebasing. They also replace the `dev` merges in § Route and start workers, step 8, because the cloud machine cannot see unpushed `dev` commits:
+   - Run `git fetch origin feat/{FID}:refs/remotes/origin/feat/{FID} dev:refs/remotes/origin/dev`. **If** the branch is not at `{SHA}` → stop.
+   - Run `git switch -c feat/{FID} --track origin/feat/{FID}`, and repeat it once if the guard refuses it.
+   - Install dependencies, then read `.agents/rules.md` from the branch.
    - Work in this clone on this branch. It is ahead of `origin/dev` on purpose, so never rebase it or reset it to `origin/dev`.
    - Push with `git push origin feat/{FID}`, alone in its command, after the plan, after each passed task group and before you end a turn. NEVER push another branch, force a push, skip the push checks or open a PR.
-   - **If** a push is refused twice, or GitHub holds a commit you lack → stop and report it.
-   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Push the plan and end your turn without recording an answer.
-   - Whenever you stop, post an issue comment titled `Cloud build stopped` that gives the reason and any question word for word. The manager sees your pushes and comments, not that you went idle.
-   - Stop after the Build Challenge step, before the full test run, because bkit opens a PR for a cloud build that it closes. Push, and title the last comment `Cloud build handed to the owner's computer`.
-5. Answer a pause on this computer, because a cloud session may refuse to record an answer that you only pass on:
+   - **If** a push is refused twice **or** GitHub holds a commit you lack → stop.
+   - At `PLAN_REVIEW`, check that `Sensitive-file changes` lists every protected edit, because the convert step tends to write `None`. Then push the plan and end your turn without recording an answer.
+   - At every stop, post an issue comment titled `Cloud build stopped` with the reason and each question word for word, because the manager sees your pushes and comments, not that you went idle.
+   - Stop after the Build Challenge step, before Step 12 — Run Tests, because bkit closes a cloud build by opening a PR. Push, and title the last comment `Cloud build handed to the owner's computer`.
+5. Record each answer on this computer, because a cloud session may refuse one that you only pass on:
    - Fast-forward `.worktrees/{FID}` to the pushed SHA, and compare the pause with what the owner approved.
-   - Record the answer there with `bkit decisions apply`, commit it, and push only that branch.
-   - Tell the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and goes on.
+   - Run `bkit decisions apply` there, commit the answer and push only that branch.
+   - Send the session the new SHA. It fetches, runs `git merge --ff-only`, reads the answer with `bkit decisions answers` and carries on.
 6. Watch from here, because no cloud worker can wake you:
-   - Keep one background watcher that polls GitHub about every 45 seconds, and ends on a new SHA or a new worker comment on any cloud build.
-   - At every watchdog, read each session's state too. **If** it is idle with no new push or comment → read its log, because it may have stopped without saying so.
+   - Keep one background watcher that polls GitHub every 45 seconds and ends on a new SHA or worker comment on any cloud build.
+   - At every watchdog, read each session's state. **If** it is idle with no new push or comment → read its log, because it may have stopped silently.
    - After each push of code, fast-forward the worktree and start the landing review of the new commits (§ Review and land, step 3).
-7. Finish every cloud build on this computer, in a `Local builds` place:
-   - Hand it over early when a check fails there because of the machine and not the change. Start no repair round for that.
-   - Keep one writer per branch: tell the session to push and stop, and check that it is idle before a local worker starts.
-   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false`, full test run included. Then follow § Review and land.
-   - List the branch left on GitHub under `Cleanup`, with the command that deletes it.
+7. Finish every cloud build on this computer, in a `Local builds` slot:
+   - **If** a check fails only because of the cloud machine → bring the build back at once, with no repair round.
+   - Tell the session to push and stop, and check that it is idle before a local worker starts, so that the branch has one writer.
+   - Have the local worker revert the hook commit, merge `dev`, regenerate the generated files and resume the workflow with `publish=false` and the Step 12 line from § Route and start workers, step 10. Then follow § Review and land, and have the landing reviewer cover the `dev` merge too.
+   - At § Review and land, step 10, leave `--branch` out of the command, because it also deletes the branch on GitHub, the only copy outside this computer until `dev` is pushed. Once `origin/dev` contains the landing, run the command again with `--branch`.
 8. At § Stand down, tell each session to push and stop, and record its ID, SHA and resume step.
 
 ## Reports and finish
 
-1. In every owner message, follow `Tracker issue mentions`, and add one plain line on what each issue covers, even when mentioned earlier.
+1. In every owner message, add one plain line on what each mentioned issue covers, even when mentioned earlier.
 2. Update the live parent status comment at every start, stop and landing: landed and unpushed SHAs, active workers with their `Progress:` lines, open question links, manager decisions with deciding step and goal, open assumed acceptances (unreviewed plans included), out-of-goal `MEDIUM` findings, stop details (step, cause, restart condition) and `bkit stats` split timings. Routine progress goes only here.
-3. At wave end, run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect, run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`, run landing chores, push and check CI in `ship` mode, and post the wave report on the parent. Say in it how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
-4. Report at wave end, when the owner is needed or on request, in short paragraphs.
+3. At wave end:
+   - Run `bkit-utility-update-documentation` on the docs in `.agents/docs.md` that the wave's landed commits affect.
+   - Run `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
+   - Run landing chores.
+   - In `ship` mode, push and check CI.
+   - Post the wave report on the parent, with how long the run waited on the owner, what moved meanwhile and which owner actions were not really needed.
+4. Report at wave end, when the owner is needed or on request.
 5. Alert the owner in this chat, the status comment and the `Alerts` route in § Host tools:
    - Alert once when a new owner action appears, when the required action changes or when a resolved blocker returns. Combine reasons that arrive together.
    - **If** the whole run waits on the owner → alert at once, then at most three more times, an hour apart.
    - **If** other work still moves → send no repeat, and keep the open action in the status comment.
    - Send reminders at any interval the owner sets.
-   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an Allow prompt) with its exact step.
+   - Open each alert with `Waiting on you:`, one `Q7 — {title} → {comment link}` line per open item, and one line on what is held up. Put every command, chat text or choice in the question comment, and link a direct action (such as an approval prompt) with its exact step.
    - Record each alert sent in the manager notes, so that a restart does not repeat it, and retry one that failed to send.
    - Send the completion alert once at finish.
 
@@ -590,4 +649,8 @@ Run cloud builds this way until [#1293 — Feature: Let /bkit-manage run cloud w
 
 In a finished run's final message, also link the parent report.
 
-> ⛔ **STOP** in `ship` mode when every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent. In `plan` mode, stop when every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report. Remove the `active` file at either stop. Stand down early (§ Stand down) on the owner's stop, a 6-hour whole-run owner wait with nothing else to start, low quota (§ Quota, step 5), or when every remaining issue waits on outside input no active worker can supply. NEVER start a release.
+> ⛔ **STOP** at the first of these ends, and remove the `active` file. NEVER start a release.
+>
+> - **`ship` mode:** Every delivery issue is closed with `bkit:merged` and `Done`, `origin/dev` contains all deliveries, CI is green, no owner question is open and the final report is on the parent.
+> - **`plan` mode:** Every unblocked issue has a current plan or settled `change`-shape spec with `next:build` and `Ready`, and the parent has the report.
+> - **Early, through § Stand down:** The owner says stop, the whole run has waited on the owner for 6 hours with nothing else to start, quota is low (§ Quota, step 5), or every remaining issue waits on outside input that no active worker can supply.

### .bkit/version
diff --git a/.bkit/version b/.bkit/version
index e57f78400..a0f5b471d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,28 +2,28 @@
   "pinnedVersion": "6.4.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "ce447f16c22f4df6f79db9795456a057b414fc848991f12590a146518c906aa6",
+    ".claude/settings.json": "2b1f2e2e253299128da80f7e6c3846a784e3af80223fa849d3df90ee7c4c2d7c",
     "AGENTS.md": "7d613324e0056f521f4e10a6a2fd395e37b721210622c2138bcaef0abb7b7e37",
     "CLAUDE.md": "53037efeae1de1ba570c753ed8ed0e5a772b1914ed676d91315d505022699758",
     ".gitattributes": "dca245fc9d91bf0a6b7266e07c3325b44287adbfe1a9ca36e99785d4b44c1451",
     ".cursor/hooks.json": "4a26679b9c0f65c11a325242ec3f290e4344b070bc1711cb47b86d2ddeb8c371",
     ".gitignore": "4000dc0793f7eb0e09cb2d08245b826ef16e6e5e24c20a3c4dc4855f8f3d26df",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
-    ".bkit/.env.example": "0f67b0f15c0faf6f2e9a3e41ed580d960bf937a004aea174da92bd4e6ba3e5b6",
-    ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
-    ".claude/commands/bkit-auto.md": "ef687d8f108136c52104dcc51fca5138dcd0beda7d14acdc0a72b29c49fe75a3",
-    ".claude/commands/bkit-build.md": "fd7838023178541f4043544e5c2de65b933cb8252b174744abfb227451da4ec8",
-    ".claude/commands/bkit-debug.md": "2627d8e5cc7617dba1e36b4f0e71be1145057ad835b837ca3ad1a5dd0aabb83e",
-    ".claude/commands/bkit-design.md": "8e370323e280f358c8e6f78f9fae8f44fc0601334de1bd1277d04f41203915d1",
-    ".claude/commands/bkit-plan.md": "944b4f95734eb60df59aea02908746c87e90bf6a60df980baaf39b6c761c8079",
-    ".claude/commands/bkit-ship.md": "353577dcd0aac1b777b2a27eab1b1ea1b2cbdf4d7df9ce28ea0df84856b80ccc",
+    ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
+    ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
+    ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
+    ".claude/commands/bkit-build.md": "4f82e7c750155b96d25aa080244cd8b0c2cd8ce033b816101f45573f2adb4a42",
+    ".claude/commands/bkit-debug.md": "39442dd050250c05d3776c3db54afce19081a5bd58a31ea94d8e85f0acfe6c30",
+    ".claude/commands/bkit-design.md": "1894761451e1c0159b606b54ef4fd67044b6b34ee13d3e1be44b7079146169ee",
+    ".claude/commands/bkit-plan.md": "0a06d6902420c85c68ba0cc96492e3989f21c83c813221e8d99b598822af82d3",
+    ".claude/commands/bkit-ship.md": "ebe174e94a262a1293e1128dbfd2bcfa1df66f0b65ff68c978412e9136b36235",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "c95e59bab51ac81605dc0764a919c14f9003e88c9034d704e31c6a3e4b77ad52",
     ".claude/agents/bkit-build-plan-verify.md": "be2099c4a11dfc4f2474889a52512f35ad4024382d992c36940990b287c5510a",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "80202fa0319f0bc51279a1744204a19af1616bd872c7904a80e81ebe26e85bac",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "226c9a1955adadbd04b7315a65cf46761706c7a591508316946a2f4a03929338",
     ".claude/agents/bkit-debug-failure-remediate.md": "f40b49ed3086dc6df2e3c485b61d582bc249ff5f73c8a5fdf0e20ee8e96f224c",
     ".claude/agents/bkit-debug-failure-soak.md": "3a889de210d8c8b89f934577fc7fcb265ab7557f97a7ad64124bad9915afe7cf",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "2fbfa458b334932ba2254e32b2fb35565af87eedc9be0738349f6381cae72460",
@@ -43,19 +43,19 @@
     ".claude/agents/bkit-ship-update-docs.md": "3ebe3359e89abbdf2c2701239af970c956c7bcd7409d613f8c55508223232736",
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
-    ".cursor/commands/bkit-auto.md": "3ca714babcce31ee28148f8346ad45357dc87064e3aa440398a6281a6e87f876",
-    ".cursor/commands/bkit-build.md": "a78729ce8703b5a6cc7b4151017d1cb5136f2056b9df4f6b28ec505c2ffd7f0d",
-    ".cursor/commands/bkit-debug.md": "2ac4dd590c60fbadf057bc2d8be74d1b1ccb88d4f9df6da288d9fcb8a9d69146",
-    ".cursor/commands/bkit-design.md": "d8bcbd114da083907384b116e46daf7aa12c15da1d29ff8485c6c4259b118a1f",
-    ".cursor/commands/bkit-plan.md": "9183784d65c6f741a2cfc7fa6b543c3245b882e56313feaebd3970f55d0228b5",
-    ".cursor/commands/bkit-ship.md": "4ae19df946cde520fc3726dd5254e3abbceea7eb3291632cf8784349ebf18970",
+    ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
+    ".cursor/commands/bkit-build.md": "6ec9d7cdbec4f88f6171155fd711d710ee3acf4523c3fd1cbe8cfde0abc7e540",
+    ".cursor/commands/bkit-debug.md": "e523509c313a0307adf91b5a7adfb7fbc6b82c5376af372a72c54b447a58aa52",
+    ".cursor/commands/bkit-design.md": "e8cf6bd4a7f5351108de8e32b8134c634bdf80eaa9091747de3b2d9d2183c487",
+    ".cursor/commands/bkit-plan.md": "8691d9a107af96ea1dbe27f2580aacb4b31f8735c42fa7deaa47931b4ade6668",
+    ".cursor/commands/bkit-ship.md": "958f678d424135623167c8bf9dd0e5ff552e15017720512feb5f19d4b276a63d",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ae176c87d8380edf8ce26b6a63ac2d1ad6f9a651547e42c75e00c0ceb8f8d853",
     ".cursor/agents/bkit-build-plan-verify.md": "8386327858401146c915efa64adc5366fd22af24916054c007a5d57f33d77cf8",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "950754bb906f194549ac4044509cbda0d815a668d62f5f22074a84a13345bdad",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "6a740063fb9a6596038f4f23e5bb3416184863d79a0445016c4f27c3aae459b5",
     ".cursor/agents/bkit-debug-failure-remediate.md": "64a3916b9a3578b5952068b5d1591b15cd4fe71db4d10a978778563114728058",
     ".cursor/agents/bkit-debug-failure-soak.md": "572bda54776c45eb35be9c484dcaabd311a51664091308e75eec9cf7aab1bbed",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "3c385e260f9f9f794d07615c07f2eae5a5c444e4330845bcaea6a29806e0555a",
@@ -75,44 +75,44 @@
     ".cursor/agents/bkit-ship-update-docs.md": "d95b92717b142972aca7d0b17a51fd80d767a1fd332068180b3a63e352404824",
     ".cursor/agents/bkit-utility-compress-markdown.md": "a3ee0109d9a9a979558446084649950eb9e9ed60860aaba5b22591cdf9efbe59",
     ".cursor/agents/bkit-utility-update-documentation.md": "ccdb2927e46909a7d8ea9d04d52b69f2ec56fa33d7372154a4201de47312b568",
-    ".opencode/agents/bkit-build-challenge-1.md": "f208313e98acc41b4deba50980fd6696e4ddc75c882d908fefcc4ca08812f013",
-    ".opencode/agents/bkit-build-challenge-2.md": "9dd7379028d9ec285854970424c9347504e1df17f956e87b2ee2ed864cf116b4",
-    ".opencode/agents/bkit-build-install-skills.md": "90abe204ad40a4dd64e19add1f6e9a770ebb05b9b189ded248a4db518dd7a719",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "be70eaf8a5fcd20def220bd8c0c62f71e01f11089e685563d39a038dff1c8209",
-    ".opencode/agents/bkit-build-plan-verify.md": "3d9d75690574a413cb44100541cc9760ffad4fd6eee075e40e741482ec30158e",
-    ".opencode/agents/bkit-debug-abort-handover.md": "935f2866546155718f9a4eb8c0342c023ba7863aef919c3b96e836f7637f7a97",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "c5d8e8eec32f4cecb8f5acc33bf51d364404e8b462faa5f47f988fd261213053",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "306481abac2c72b57ed656fdb74697892ee3d2ef3cb06c872ed9ece6346b6211",
-    ".opencode/agents/bkit-debug-failure-soak.md": "50f9b898d73f2871427a8c63d5e401847e802f443191d7b94c3fccb3d6dd24db",
-    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "85d922342be01f8a224caee0f81f24b99ba4df3058e7b1068d646282c06ec5e8",
-    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "126ee65379bc6dc8f36a4354736427871a5fcaa9d8ebed65ed85302653cd3607",
-    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "8de6a9c4829cfb4a3294046620850cc15a547c4822675d0ed0e137a92fa0ee5b",
-    ".opencode/agents/bkit-design-generate.md": "0db83dc7ceec4aee004dece821e04a7b2cf6af2a79eeae57d27768fc790d2dab",
-    ".opencode/agents/bkit-design-organise.md": "af2aa3d2dd4ae4cac36da93436d3992b3da77fefe799a2dc50c4cbdc756e977f",
-    ".opencode/agents/bkit-design-review-1.md": "b6da72e7fc1bbfec16bfe52148e03a0940f23d46bb859780b9173163d7f0ed0f",
-    ".opencode/agents/bkit-design-review-2.md": "1b69369de6afb8f2ed6de79b8bc73df8de62b9150381e5a164f0c03d8629fd98",
-    ".opencode/agents/bkit-design-update.md": "c5b01cbe88e1da359e9f2a22cd865f0cd6f6cfda362ef4d2944283e5abaab295",
-    ".opencode/agents/bkit-plan-generate.md": "85287812a4077f9b07e66d7299f1ee62ed1bd1cbdbc3a40d9c4dfc0743448a40",
-    ".opencode/agents/bkit-plan-review-1.md": "e83c2f9b203bfc84f903033183d9ccdcdd6e7318cfabd8c20b9ed16756f3c778",
-    ".opencode/agents/bkit-plan-review-2.md": "17fa371f8efb931bf0aadcc922b24fb443288ce2201d6b65b67fa1eeb3275717",
-    ".opencode/agents/bkit-plan-update.md": "99bbfe8f41f671cee8a29f5bc80e2959d44f0271f65e007e9b11b82cd7259360",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "84734bb821375c1a586af25d086980cffc861737695d4e61503020374c3ab243",
-    ".opencode/agents/bkit-ship-deferred-sweep.md": "3bc96ac153e630b1d47713271e3b9006aac3a57a1249c0b6e45bbacaa2f5ab30",
-    ".opencode/agents/bkit-ship-update-docs.md": "72a76eb1b5374de3d40475eec1b7498f5b9f6ffd70047d44058703d6025d832d",
-    ".opencode/agents/bkit-utility-compress-markdown.md": "af812d9212e14f0b4a23a834e41dd50420d879d40c509750dc0cf401ded182ef",
-    ".opencode/agents/bkit-utility-update-documentation.md": "c65ee616c339011a0d05548f418ef3985cae741dac24408dff9ff7b4e048ff05",
-    ".opencode/commands/bkit-auto.md": "ae41bd1b3f901ba94dee36e75cecc47411dea947f82b9f2ff8f3ead373630be9",
-    ".opencode/commands/bkit-build.md": "d4b8834fbf7b371d48e06f4fa5b340b20032117999a8b3f3ae7d745b1e80845e",
-    ".opencode/commands/bkit-debug.md": "c3a34d73338dabf8ad99d801de95c3e8a674ce15fa2d06b9735a83ca287d2c3f",
-    ".opencode/commands/bkit-design.md": "0973cda5d41463d46cc0fb4beaa41566b8be8d2101bb2f8bc8cc25af1ce22485",
-    ".opencode/commands/bkit-plan.md": "709c43811cc7d13867b677883d869c21ea6d493dee2eebe472f4e110bbb23aad",
-    ".opencode/commands/bkit-ship.md": "a0423d8e02d39697748c214f2ffce2bb29f00b846b8d3552543345af3cd09e57",
+    ".opencode/agents/bkit-build-challenge-1.md": "8ffc78d6709e4d0a8eead3fb5042e81009cd9c074596caf8addb4a270f8d26e7",
+    ".opencode/agents/bkit-build-challenge-2.md": "56b43d891258af8970f2445c1758c15807c2cdf672ebfed5576b0fa43ab19bff",
+    ".opencode/agents/bkit-build-install-skills.md": "a15e5643de6145a329917045fdfdc631a6ff77bcede1cc65ae0b647e771f6ec0",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "d10f8cfaf84f9ea220253d463348deec0f77132a4e6375a7fe3a38a1b72d347c",
+    ".opencode/agents/bkit-build-plan-verify.md": "442a4612e83604f5a4fba8f5ec7e5dba43ec8689ba888edc26da25b49f99d76d",
+    ".opencode/agents/bkit-debug-abort-handover.md": "fbcd3ab94a83e4da1bb5904a6725d4067eca7b9cf47573c4a4f9a7286f03e878",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "163ec1b756b0e223a5371ceacf76fa094fac54730cb1a1a3110c69575dd9a2c7",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "bfe7335300b1a78fb6edee0b78ad4c5aef0f39df6d6c8ac1857d134a728a6c4b",
+    ".opencode/agents/bkit-debug-failure-soak.md": "9661916f694fbc79395340839388952a771db78f360d9f1dde60f48d1e39b0ba",
+    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "73268925a85c586b0420beb260a44903d9aa890f355271af4d4d03158710f0e9",
+    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "38d2f44707fb6f27ef4145d3f56212cb84ffdd82898aabd2771f8b51c96ce16f",
+    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "3956deb4d8df1f9845532d8e27d13494056d657179b7d109e20a4b949973ed70",
+    ".opencode/agents/bkit-design-generate.md": "64966b3853b9e413be7560fe43598ff2f408342db8bce7dda15fd51ba0abfc4b",
+    ".opencode/agents/bkit-design-organise.md": "8e420adc5afc8c3569ce8d1d5340283e1735ceb2cd68e6ea3ee1ff8107e9de5c",
+    ".opencode/agents/bkit-design-review-1.md": "7a02e11e0c7714e1ea7a7dedf89cbd3b6a50b8dfedf5f4aec68d684ddb9f7be6",
+    ".opencode/agents/bkit-design-review-2.md": "2b61a9562991336b9dd6b0199142c209822af660e6e68a3ea7f1bff0c7edb36a",
+    ".opencode/agents/bkit-design-update.md": "05d15761565d6b54ec9ac01db67041a7236834be5f94f47c3fdc5505dfa049e9",
+    ".opencode/agents/bkit-plan-generate.md": "19d7966c260c1031009e9bd35845ffca39051816ef65c98c247b3b2163305a29",
+    ".opencode/agents/bkit-plan-review-1.md": "b0f20b5f9562cbc0198ca06ab6f4fdc8637e4a15184a970c2131bb95ab391611",
+    ".opencode/agents/bkit-plan-review-2.md": "68d9a9e733efe8bde9bad3a7cc09b97d48871542367325e73eccb0282e3fd6ac",
+    ".opencode/agents/bkit-plan-update.md": "f6f7558c81187a31511ce1f4c59523fd2d371e0b0cfdded46b9b32327f812d72",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "69a37f889f36e411aacaaf110c73a4f1de954c71483111f09233752902f6cb9d",
+    ".opencode/agents/bkit-ship-deferred-sweep.md": "b4a81a6b37d11e317c03a714196746cdf9e844636f2e9c21b3711743028e2cd4",
+    ".opencode/agents/bkit-ship-update-docs.md": "350e369602ecf77f43cc638045d5265bd1d9ad26d0f7ac5cb08f2fa4998f671d",
+    ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
+    ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
+    ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
+    ".opencode/commands/bkit-build.md": "eb97f3739d6af748608c57417eaf49a7879918f2ba7a9d99e33ef51d13be18f5",
+    ".opencode/commands/bkit-debug.md": "ac010a7541e4411c5371f786952e3b0cebaac7bee8f01b335b96289fedb09441",
+    ".opencode/commands/bkit-design.md": "1886690b9bd04850fbc687b2c86fd4714aee91e07f42a787533b17ca36009633",
+    ".opencode/commands/bkit-plan.md": "0d9196de0ef89ce768e2cc968cd92ec5b835887dcdc004078e04b829dcb544ba",
+    ".opencode/commands/bkit-ship.md": "de343356e435c210c8a8c4b6a31ce3d12e2f7dcd31309887829f6c0ecd4a78a3",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
-    ".opencode/agents/bkit-design-spike.md": "5b6de01b48ef5cec31d92ce87be48ecf6e2243371f344319c69db426e2887485",
+    ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
     ".claude/agents/bkit-build-plan-current.md": "cb784a43792c483810e005fe577bf471e7de0591f955d1a95973f59e33c2a77c",
     ".cursor/agents/bkit-build-plan-current.md": "be34830dca3724303ef95f33e1b885e50ead56f06164b0972652a11edde530c8",
-    ".opencode/agents/bkit-build-plan-current.md": "9bdac627be2c69262dc1bcb94015408dc17632ec4d65d16c3df8d9c207c84162",
+    ".opencode/agents/bkit-build-plan-current.md": "3428ba368b159648b567f96e5f4ab39f4239ecb8060f61a9705a933c6b503748",
     "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
     ".codex/agents/bkit-build-challenge-1.toml": "6915fdec53bb5b307b3c99978211d15cf30707c8a5be00de2e5b6d3f3c62795a",
     ".codex/agents/bkit-build-challenge-2.toml": "f6b00b23b338025f6ed4e0e3547d5d889eb13cc30ff1f69c427679b233a34e34",
@@ -121,7 +121,7 @@
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fe1e5a4fe46905199159d48d5c6914f6ec8e358fc57862c2b89c619ba3d8bd24",
     ".codex/agents/bkit-build-plan-verify.toml": "95699519a2307359ba0ff4f62cd727ea56c2733791c17148d316d7fcad6fd7ca",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "840abaf2add905b1ccc8a585c1bbae65c961111f1ad9456213d15607c580540d",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "442fce188053ee3b5e049d8520f43a4b59ac8452da92972199509eb830bb51f0",
     ".codex/agents/bkit-debug-failure-remediate.toml": "e59c05da57f86e98cd68e81f6f16eb00e0f6752378133ee5e93a055e8103baa5",
     ".codex/agents/bkit-debug-failure-soak.toml": "7bd202a3640ecb8f082322bec7b42b531e13efa142108ca2cae5e466907af6ea",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "24106e5c8e6ef961d5bc611677d48fed56c10e6321b77903843e05222b2a25e6",
@@ -143,10 +143,10 @@
     ".codex/agents/bkit-utility-compress-markdown.toml": "38dec758d566b7eebafbffc68df6fd4c55ea031f844c78df11f16b27d0eee5c6",
     ".codex/agents/bkit-utility-update-documentation.toml": "df88751932a9cf2d82903a4cf8c575d9ed163504048516e74dba8a86ae00e238",
     ".codex/hooks.json": "91cec42cdf47514eebf2ba7c48de319c12b2fdb8f58270cd28bd2b659362cae1",
-    ".opencode/agents/bkit-utility-update-decisions.md": "19e791fb552bde58c90731cc10b39758f1a6a32f47cdca1931e9fc8ae3be2cc7",
-    ".opencode/agents/bkit-utility-update-deferrals.md": "0f89a434df4ef4d4a0bbfb75ad992c16c3a713acfa53b9849b57c62736aac05c",
-    ".opencode/agents/bkit-utility-update-failures.md": "2eb9af099f79114e9d42b55883e9b242963e37073213ba463332c1950ff45f8c",
-    ".opencode/agents/bkit-utility-update-knowledge.md": "3fcd28183f35897e1f95cabbdb6c5c82cf29dfe7cc008cab4f1d157cc1d04d7e",
+    ".opencode/agents/bkit-utility-update-decisions.md": "7fd492ba391e75023c75b9fa1302254cb88341f36c5d45206df5d92fc50a5411",
+    ".opencode/agents/bkit-utility-update-deferrals.md": "af8b12b847f3228dadbd54b421a2c90c9ab59992cca003c85f1246bcb6478932",
+    ".opencode/agents/bkit-utility-update-failures.md": "9f2dbf430d51aabc6b628cbdcdecbe923873acbb0f5600e3f4b63a7faf013cde",
+    ".opencode/agents/bkit-utility-update-knowledge.md": "025fcca494efc514820632a509c99190ebf56b337433631119cd009cf987d555",
     ".codex/agents/bkit-utility-update-decisions.toml": "93a042fbbf1dc8f2ff37ac11b09e0124b7a7c543cec79ee55f371197137b6156",
     ".codex/agents/bkit-utility-update-deferrals.toml": "a6fdfc6bf8b1b145cf9d52803b56256a8b10b223166a6cfd2b9a827f0cfd2dbd",
     ".codex/agents/bkit-utility-update-failures.toml": "54cc3757250626f9a422b270731adfc139f085b3413896e814b1cf16a3205286",
@@ -159,7 +159,7 @@
     ".cursor/agents/bkit-utility-update-failures.md": "04ea9e365b2f7abaaae07aeb94ec166d127d124219e4d0936e517d70cd8d525f",
     ".claude/agents/bkit-utility-update-knowledge.md": "21afee5367fb5a81f2f13130df4e6862d2e36a4ff35da1cdeac2179f93c73fff",
     ".cursor/agents/bkit-utility-update-knowledge.md": "3a5636df89e592eb4b33aec53023d80a94e715a6c393c9975fd2f37499ab76dc",
-    ".opencode/agents/bkit-audit-generate.md": "b53987a0f6189f08239eb6a095e27e46c33a88c33f6f890a6e7e192c09fa016d",
+    ".opencode/agents/bkit-audit-generate.md": "d54d23a1989a9b65219438741dd7b6c26c19193610d0ac99753da871b4d0c80d",
     ".codex/agents/bkit-audit-generate.toml": "da2e8f2be4d10815e3e7e679df2fa83cd4cdd413cad935c3f4e2127981c8eee6",
     "docs/templates/bkit-plan.md": "ded94090c47948bd1711ab0de2c417a4cb88be03a4ffb83fbb17f321d8a17d45",
     ".claude/agents/bkit-audit-generate.md": "791f7868883e79190acda3359fdb0260dff0a655512a66303a97d36d95953229",
@@ -180,7 +180,7 @@
     "docs/templates/bkit-audit-slop.md": "9693a783858f60b8c81aeb2828facd68ee4fadf5c41635fa28d1cf1eae70156b",
     "docs/templates/bkit-audit-usability.md": "436b25205852098c6179f8a9d3e3dd055576728d336cbe341f82459369251458",
     "docs/templates/bkit-audit-testing.md": "64f17ebf2f942969026ff55ff7e2741cb7693058fc022a69a1f0056ee9043e7a",
-    ".opencode/agents/bkit-utility-update-roadmap.md": "3c8644d698a92a1c22bf5c149b6a4d02e1d06c26208230f525c3ba4e321d5ab6",
+    ".opencode/agents/bkit-utility-update-roadmap.md": "74e7ed8516957c7652790480f2db2e04cc91dcc82c64dafbed1db7dca88b017b",
     ".codex/agents/bkit-utility-update-roadmap.toml": "506e7dd31e3cff650b8719e031b8f87a9827f9211b72a53613e5c1e0565e1095",
     "docs/templates/bkit-audit-aio-seo.md": "2db2f3e6583da46f8e804c6e10a06fc2b9060c03054d4161bedc20019ae3911d",
     "docs/templates/bkit-audit-analytics.md": "f85bdf4792959e15ad9e7ee1cc073756c1204f05f8e6b25344d665ec35fd62a3",
@@ -202,17 +202,17 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "925c839cf3e000b0eff04617499370d0f30c2bd12670734160af751fe00863a4",
+    ".bkit/templates.md": "d1e1c866d9b9dece5485cd4bef63a809dc59b6deaed0daffa1b6552f297a6e39",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
-    ".bkit/cloud.md": "1547cff805dd5dba5c18d7050871def5f74fc18ae184d7d6629bdb122f7612c5",
+    ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
-    ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
-    ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
+    ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
+    ".bkit/jsonl.md": "bfccfe62e663f606bb99e8be76216396d29346edb54101c40791f5ef5a8de0f5",
+    ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
+    ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "1703faaa93f4799b85b61fbfd0d1fa2e9ecbad87c9357cfed063e2f1045f3271",
-    ".bkit/README.md": "bc452634ab6693d1a8b7165c0671f482c3c2fd76f6894ba3cee5cf6ec96e3084",
+    ".bkit/workflows.md": "50121a16eda5f8f2d1cbf6d610fffe525b67048e1b73bdfe470a4af3fcf8a0cf",
+    ".bkit/README.md": "c7643294cdd10e6e5ccbab039fd2b9055a6912847f180e9b24a6711b1f2fd171",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
     ".claude/hooks/bkit-guardrails.cjs": "1a7567c4b35e43f41ae71f51ac7bd8f9cd184fa7852d4694541ec1c39f0ef69b",
@@ -232,48 +232,48 @@
     ".bkit/pipeline.md": "c22c4f95bd7356db1e53409364a3aca9e8b734db94dfb60924603c91308a20ce",
     ".claude/agents/bkit-debug-failure-reproduce.md": "94687f58dba742e9def8dd22b387ac0a71dfd6061e6acca88bddff072fc08b82",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "7ee9afe309fe3c3a1e0cec178b5186de81baae50b48b2f79003d0885a1012ddc",
-    ".opencode/agents/bkit-debug-failure-reproduce.md": "b233380bcddaea7d22b2b8b94808a009147642b0018e74eed9708a1be33b3a0a",
+    ".opencode/agents/bkit-debug-failure-reproduce.md": "152de63e0f65313845bfaf4ff4ac46d29879d8b4f8103dd7bf16ab3604e30662",
     ".codex/agents/bkit-debug-failure-reproduce.toml": "b5976ee291c1a680aeba8d321254e0c079b84fc0857c89b537b277429e848b53",
-    ".bkit/allowlist.json": "47f68886cd8488cd0ff0b77ac7bd985b9e33bc0484db2c4cbfca3b84c694fbce",
+    ".bkit/allowlist.json": "79a1acd23aa2e22c1a158c9f238cf502a8a47d43152041edc10beb23c51ff30d",
     ".claude/agents/bkit-utility-update-tracker.md": "02c58c5076f0e211dc1db580f7bb297866a803ce06be225a835cbf93912f8df0",
     ".cursor/agents/bkit-utility-update-tracker.md": "3d9e20f01a63c70d29247442aff9bf8ddbf6a39a0508e79b313e52dd815cf3eb",
-    ".opencode/agents/bkit-utility-update-tracker.md": "86ed3b500d5f2b50ffef81cbca13eb5d56a6a50a4b7b51df5b830fb5c6488c39",
+    ".opencode/agents/bkit-utility-update-tracker.md": "8f98065796ce0ff51f689b487129883e2e5f1c136d8f9935fb16f82f8aa4558d",
     ".codex/agents/bkit-utility-update-tracker.toml": "4bfec5ff63d75fb422a8660c1c4fdcd417c81512decba18ff172f5ce57a9ae1b",
     ".claude/agents/bkit-plan-scope-check.md": "9b76052be52dd6cabb8cf3b300128b1d6b76589e7bc9737c78a8d361dcf1768c",
     ".cursor/agents/bkit-plan-scope-check.md": "5624e4a0ae50b34547f447f058698dfadf4ff58188113af93a1af6a62cdfb2af",
-    ".opencode/agents/bkit-plan-scope-check.md": "6b807dfc8b26da2822d2b9f9a2bef4614307c4e94747a088adda7f6746373622",
+    ".opencode/agents/bkit-plan-scope-check.md": "bfa638bafa29eb48e484ad1ae316eb744d9ad2800fa0a1a78f552fe7a4f0907b",
     ".codex/agents/bkit-plan-scope-check.toml": "99ea23dd10e7d1726dbb385300b540fd0b9b542af6afb8762199a2e26d48317c",
     ".claude/agents/bkit-build-plan-convert.md": "d344c887a44378ce06c8bf1b340c98fe24749d80dd5c34e5f01ffbb4b129a8e7",
     ".cursor/agents/bkit-build-plan-convert.md": "d18e79811d5b9ac23fbd887770a42414126b771e455bb95d9d230d87d8eaa757",
-    ".opencode/agents/bkit-build-plan-convert.md": "4b47adcb8c2d1d92cac3ffe490f7e4b48ab562322a6d3110da7579309b729b31",
+    ".opencode/agents/bkit-build-plan-convert.md": "dfade7f743fd89fcef0e1527b2db665d608b6021d8517be3326b6ffb41ccbc82",
     ".codex/agents/bkit-build-plan-convert.toml": "6a50e118b51b642388021caf178635665f4b86a0b5355dcb0faf8adabdd5ccfa",
     ".bkit/authoring.md": "cd5a109a0f793c8a5f007d31e7f885a498465f021e94cee7d53a407cd81d3aae",
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "6090fc71e80baafcb76bd97b5b521ea0c375c3aa44a6b681ab210a6e64b0084d",
+    ".bkit/cli.md": "85ff3ecb4c8c2d80d8e967bb96c76653f68adca4d85adcb7d2487e0bf035c062",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
-    ".opencode/agents/bkit-build-plan-tests.md": "dc295695468fb0c3f5fd757a70615feac8650bfce462369bf9e4e19f31cd975b",
+    ".opencode/agents/bkit-build-plan-tests.md": "0775f316849dad4dead50d84ebaae87592ab2165c4a549d73a11adb54556ab1a",
     ".codex/agents/bkit-build-plan-tests.toml": "1badcc19d63069f9a00ecb073f7a4f85c020bfbe6f4c5f8abe89c6123d1f8634",
     ".claude/agents/bkit-build-plan-tasks.md": "482515d70d29253f58cff8b20bcb9ae9c65db65ba839d72cdbe26403e32f77f8",
     ".cursor/agents/bkit-build-plan-tasks.md": "d7e647cd0217f9d89a67d182360ec5148df6c2ed7f9e053dac09be88c21a27cb",
-    ".opencode/agents/bkit-build-plan-tasks.md": "1e84a8daed1ab8b5ab29fc4a9e850e99ae09531b3988dfd26f82e19eb190cb86",
+    ".opencode/agents/bkit-build-plan-tasks.md": "604b5bfb4be3edf5ab0270209ee39f4a423c8ea7c37ecd010ea3078a350fddd7",
     ".codex/agents/bkit-build-plan-tasks.toml": "6199d468c604109267c06728fd893bb381e048d3e042566463403b08d8d64061",
     ".opencode/plugin/bkit-guardrails.js": "20f93c9ba5e4dd0c36085812d36af54b62d7d082609f1565fa6db0a04a222b75",
     ".codex/rules/bkit.rules": "ac1aff75f99d7bc37b5f55362937a8d97f9e87b02fa1f3302983aa842ea69c53",
     ".claude/agents/bkit-build-test-proof.md": "0f6a1e5d84998b8e7cea3be00d020a8075c4cf1a2b48c52f2a4927cb7967c764",
     ".cursor/agents/bkit-build-test-proof.md": "803503429d42479c03619cb0fe1b0d0fc4299dfc090dad0c1d8e7fbd5eb85601",
-    ".opencode/agents/bkit-build-test-proof.md": "0d10dfd433f8a9ca11d6f29a03fe308a15806b2eef47f04d9e4126823e7d5c81",
+    ".opencode/agents/bkit-build-test-proof.md": "a49321b3b93a5d7b265aea5799e6e34a4fa6ab295a031bf720d769422edab65d",
     ".codex/agents/bkit-build-test-proof.toml": "abe718d46fddb48da5b7d7b40a43a2cd48e1e52f04fbd95fedaac32be24ae4da",
     ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "636951d0061962ee297b196fef8e4cfa4f3a8e3f235041cc0a532e01c2a0f36c",
-    ".claude/agents/bkit-debug-failure-diagnose-raised.md": "713925dd94df4310923bfa0cc3ac7c8fb9229f4ecf16108c78c121fe824e3265",
+    ".claude/agents/bkit-debug-failure-diagnose-raised.md": "e8bc624aae3cc82c656363908c047d12098b5b5c429524cff0886fd2e09fa7f3",
     ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "083b2920153751f5cc3379b2d60678e343afbdea05a8ea5484d363c514fcc7a9",
-    ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "df396f680a4991072544d138e1e6070fb81d873289d669ac29e6d6e7498455b0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "52bb916f3bef869660c6cd5adf7cf83dfb91ef6fa3d10ae95c2be416df36fcde",
-    ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "6703687b34293415113ef423ad4a319d2421bd16a0eaf4d3100785417b6fd6c4",
+    ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "22aef3c5c54cc9976a34c7b6ac921785403f7107fb6eef0cc595bfbb36b2ae4a",
+    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "602de9c9886eb95ad7986d498c807087515ed4d0b8f7de35ea8986224bacafe3",
+    ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "ef66452efd738ff371f208602aa5ff25b2160e440f5150a4fe74918cb7bb763d",
     ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "0f19f22ac97b09d10ea843e0ea1db37cb840087525d0318c3777689eeaa2f18a",
-    ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "e7b61ed127cc2adf8edde39552eee5834afab78fa058b4dcd06573d9ecb3874c"
+    ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "a070c487f2562f08acc9e622e05e4d81d804f62f4f8c8eeff8f73b9bdd70437b"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
@@ -441,6 +441,8 @@
     "mcp__github__*",
     "mcp__claude_ai_github__*",
     "mcp__serena__*",
-    "mcp__claude_ai_serena__*"
+    "mcp__claude_ai_serena__*",
+    "WebFetch(domain:generativelanguage.googleapis.com)",
+    "WebFetch(domain:*.generativelanguage.googleapis.com)"
   ]
 }

### .bkit/prompts.md
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 55a0651f3..b6f52a504 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -71,7 +71,7 @@ Pinning `model:` locks an agent's model, whatever model the orchestrator session
 **OpenCode `variant:` is per model per gateway, not per host.** The ladder above is what bkit asks for. The renderer (`clampOpencodeVariant`) clamps it to what the pinned model exposes on that gateway (`reasoning_options` in models.dev), because OpenCode 2.0 hard-errors on a variant the model does not carry there. On the current pins:
 
 - `deepseek-v4.1-flash` takes `max`. It exposes `none/low/high/max` on `openrouter` and `low/high/max` on Zen and Go, so a `low` agent clamps `none` → `low` there.
-- `gpt-6.2-sol` exposes `low…max`, so it keeps the agent's own `high` / `medium`.
+- `claude-opus-5-6`, `claude-sonnet-5-6`, `gpt-6.3-astra` and `gpt-6.2-sol` expose `low…max`, so they keep the agent's own effort.
 - `gemini-4-neon` and `gemini-4-hydrogen` expose `low/medium/high/xhigh`, and clamp `max` → `xhigh`.
 - `gemini-4-carbon` and `gemini-4-argon` expose `low/medium/high`, and clamp `xhigh`/`max` → `high`.
 - `ollama` gets no variant on any model.
@@ -159,7 +159,7 @@ The `maxTurns` tiers are S=50 / M=100 / L=200 / XL=400, assigned per agent in §
 
 ## Models
 
-Canonical per-agent metadata, and the single source of truth for each agent's model. The table is keyed on provider, not host, because a model ID belongs to the gateway serving it, so a shared provider is one column, never two, and the table never grows as hosts x providers. The columns, subscription providers first: `Anthropic` (Claude's pinned provider, with a locked ID that does not depend on the session), `OpenAI` (Codex), `Google` (Antigravity), then `Cursor` (Cursor's pinned provider, for cross-family diversity), then one per OpenCode provider (`OpenRouter`, `Ollama`, `OpenCode Zen`, `OpenCode Go`). `bkit install --opencode=<provider>` reads the matching column, and every allowlisted provider ships one.
+Canonical per-agent metadata, and the single source of truth for each agent's model. The table is keyed on provider, not host, because a model ID belongs to the gateway serving it, so a shared provider is one column, never two, and the table never grows as hosts x providers. The columns, subscription providers first: `Anthropic` (Claude's pinned provider, with a locked ID that does not depend on the session), `OpenAI` (Codex), `Google` (Antigravity), then `Cursor` (Cursor's pinned provider, for cross-family diversity), then one per gateway that only OpenCode uses (`OpenRouter`, `Ollama`, `OpenCode Zen`, `OpenCode Go`). `bkit install --opencode=<provider>` reads the column named for its provider.
 
 **Cells = bare provider-scoped model ID** (`deepseek-v4.1-flash`, `moonshotai/kimi-k3`), never with a provider prefix. `formatModelPin` adds the host-format prefixes at render, and also maps the key `opencode-zen` → OpenCode's own id `opencode`. A prefixed cell (`opencode/deepseek-v4.1-flash`) gets a double prefix.
 
@@ -173,7 +173,7 @@ Canonical per-agent metadata, and the single source of truth for each agent's mo
 
 > **Context-window note:** Claude `model:` is the API ID. `claude-opus-5-6` and `claude-sonnet-5-6` are 1M context. Haiku pins `claude-haiku-5-5` (1M context).
 >
-> **OpenCode model IDs:** one column per provider. Each cell holds the bare model ID that provider serves (e.g. `moonshotai/kimi-k3`, `deepseek-v4.1-flash:1214`). `bkit install --opencode=<provider>` reads the column and adds the OpenCode provider prefix (`formatModelPin`), so `moonshotai/kimi-k3` is written as `openrouter/moonshotai/kimi-k3`. Allowlisted: `openrouter`, `ollama`, `opencode-zen` + `opencode-go` (both `BKIT_OPENCODE_API_KEY`). All four ship curated columns below. Zen's models.dev id is `opencode/<id>`, and Go's is `opencode-go/<id>`. Both gateways are built-ins (apiKey only). The `/zen/v1/models` REST probe cannot see Go-only models, so models.dev is the source of truth. See `.bkit/providers.md` § Provider models.
+> **OpenCode model IDs:** one column per provider. Each cell holds the bare model ID that provider serves (e.g. `moonshotai/kimi-k3`, `deepseek-v4.1-flash:1214`). `bkit install --opencode=<provider>` reads the column and adds the OpenCode provider prefix (`formatModelPin`), so `moonshotai/kimi-k3` is written as `openrouter/moonshotai/kimi-k3`. Zen's models.dev id is `opencode/<id>`, and Go's is `opencode-go/<id>`. Both gateways are built-ins (`BKIT_OPENCODE_API_KEY` only). The `/zen/v1/models` REST probe cannot see Go-only models, so models.dev is the source of truth. See `.bkit/providers.md` § Provider models.
 >
 > **Model selection.** OpenCode uses the closest affordable model to each Claude tier (`providers.md` § Selecting pins). Codex matches the Claude tiers above. Anthropic and Google use the models selected for their respective subscriptions.
 >
@@ -257,9 +257,9 @@ Fix loops raise only the fixer or diagnosis twin on stalled, worsening, or repea
 <!-- prettier-ignore -->
 | Provider | `gaps-remediate` normal → raised | `diagnose` normal → raised |
 | --- | --- | --- |
-| Anthropic (Claude) | `claude-sonnet-5-6` `medium` → `claude-opus-5-6` `medium` | `claude-opus-5-6` `high` → `claude-opus-5-6` `xhigh` |
-| OpenAI (Codex) | `gpt-6.2-sol` `medium` → `gpt-6.3-astra` `medium` | `gpt-6.3-astra` `high` → `gpt-6.3-astra` `xhigh` |
-| Google (Antigravity) | `gemini-4-neon` `medium` → `gemini-4-neon` `high` | `gemini-4-neon` `high` → `gemini-4-neon` `xhigh` |
+| Anthropic (Claude, OpenCode) | `claude-sonnet-5-6` `medium` → `claude-opus-5-6` `medium` | `claude-opus-5-6` `high` → `claude-opus-5-6` `xhigh` |
+| OpenAI (Codex, OpenCode) | `gpt-6.2-sol` `medium` → `gpt-6.3-astra` `medium` | `gpt-6.3-astra` `high` → `gpt-6.3-astra` `xhigh` |
+| Google (Antigravity, OpenCode) | `gemini-4-neon` `medium` → `gemini-4-neon` `high` | `gemini-4-neon` `high` → `gemini-4-neon` `xhigh` |
 | Cursor | `composer-2.5` `medium` → `grok-4.7-medium` `medium` | `grok-4.7-high` `high` → `grok-4.7-xhigh` `xhigh` |
 | OpenRouter | `deepseek/deepseek-v4.1-flash-1214` `max` → `openai/gpt-6.2-sol` `medium` | `openai/gpt-6.2-sol` `high` → `openai/gpt-6.2-sol` `xhigh` |
 | Ollama | `deepseek-v4.1-flash:1214` (no `variant:`) → `deepseek-v4.1-flash:1214` (no `variant:`) | `deepseek-v4.1-flash:1214` (no `variant:`) → `deepseek-v4.1-flash:1214` (no `variant:`) |
@@ -372,7 +372,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 <!-- prettier-ignore -->
 | Goal | How |
 | --- | --- |
-| Workflow model | Pick the installed provider's cell above, prefixed with the provider: `openrouter/deepseek/deepseek-v4.1-flash-1214`, `ollama/deepseek-v4.1-flash:1214`, `opencode/deepseek-v4.1-flash` (Zen) or `opencode-go/deepseek-v4.1-flash` (Go). Select it in the OpenCode TUI model picker, or set it as the top-level `model` in `.opencode/opencode.json`, before `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
+| Workflow model | Pick the installed provider's cell above, prefixed with the provider: `openrouter/deepseek/deepseek-v4.1-flash-1214`, `ollama/deepseek-v4.1-flash:1214`, `opencode/deepseek-v4.1-flash` (Zen), `opencode-go/deepseek-v4.1-flash` (Go) or `anthropic/claude-opus-5-6`. Select it in the OpenCode TUI model picker, or set it as the top-level `model` in `.opencode/opencode.json`, before `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`. |
 | Manager | The same model, because the OpenCode columns pin one model for every row. |
 | One headless run | `opencode run -m <provider>/<model> "<message>"`. The interactive `opencode` command has no model flag. |
 
@@ -428,7 +428,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
-| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
+| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output ends with `Causes Checked`, one append-only `Cause {N}` block per cause (`Check`, `Evidence`, `Result`); refuted and inconclusive checks remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
 | `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
 | `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths and owner-Stop paths. |
@@ -735,49 +735,49 @@ OpenRouter IDs: `gpt-6.2-sol` = `openai/gpt-6.2-sol`, `deepseek-v4.1-flash-1214`
 
 ## Model Overrides
 
-> Add rows below to override bkit's default models, one per agent — `| bkit-plan-review-2 | openrouter | openai/gpt-6.2-sol |`. Override wins; re-run `bkit install --opencode=<provider>` after editing. Preset blocks to copy live in § Model Presets above. Claude Code pins are prompt frontmatter and are not overridable here.
+> Add rows below to override bkit's default models, one per agent — `| bkit-plan-review-2 | openrouter | openai/gpt-6.2-sol |`. Override wins; re-run `bkit install --opencode=<provider>` after editing. Preset blocks to copy live in § Model Presets above. An `openai` or `google` row applies to Codex or Antigravity, and to OpenCode on that provider. An `anthropic` row applies only to OpenCode.
 
 <!-- prettier-ignore -->
 | Prompt | Provider | Model |
 | --- | --- | --- |
-| bkit-design-brainstorm-ideate-1 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-brainstorm-ideate-2 | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-design-brainstorm-ideate-3 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-generate | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-review-1 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-review-2 | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-design-spike | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-update | openrouter | anthropic/claude-opus-5.6 |
-| bkit-design-organise | openrouter | anthropic/claude-opus-5.6 |
-| bkit-plan-generate | openrouter | anthropic/claude-opus-5.6 |
-| bkit-plan-review-1 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-plan-review-2 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-plan-scope-check | openrouter | anthropic/claude-opus-5.6 |
-| bkit-plan-update | openrouter | anthropic/claude-opus-5.6 |
-| bkit-build-plan-convert | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-build-plan-current | openrouter | anthropic/claude-opus-5.6 |
-| bkit-build-install-skills | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-build-plan-tests | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-build-plan-tasks | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-build-plan-verify | openrouter | anthropic/claude-opus-5.6 |
-| bkit-build-plan-gaps-remediate | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-build-challenge-1 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-build-challenge-2 | openrouter | anthropic/claude-opus-5.6 |
-| bkit-build-test-proof | openrouter | anthropic/claude-opus-5.6 |
-| bkit-debug-failure-reproduce | openrouter | anthropic/claude-opus-5.6 |
-| bkit-debug-failure-diagnose | openrouter | anthropic/claude-opus-5.6 |
-| bkit-debug-failure-remediate | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-debug-failure-soak | openrouter | anthropic/claude-opus-5.6 |
-| bkit-debug-abort-handover | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-ship-conflict-resolve | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-ship-deferred-sweep | openrouter | anthropic/claude-opus-5.6 |
-| bkit-ship-update-docs | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-audit-generate | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-deferrals | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-failures | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-decisions | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-knowledge | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-roadmap | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-update-tracker | openrouter | anthropic/claude-opus-5.6 |
-| bkit-utility-compress-markdown | openrouter | anthropic/claude-sonnet-5.6 |
-| bkit-utility-update-documentation | openrouter | anthropic/claude-sonnet-5.6 |
+| bkit-design-brainstorm-ideate-1 | anthropic | claude-opus-5-6 |
+| bkit-design-brainstorm-ideate-2 | anthropic | claude-sonnet-5-6 |
+| bkit-design-brainstorm-ideate-3 | anthropic | claude-opus-5-6 |
+| bkit-design-generate | anthropic | claude-opus-5-6 |
+| bkit-design-review-1 | anthropic | claude-opus-5-6 |
+| bkit-design-review-2 | anthropic | claude-sonnet-5-6 |
+| bkit-design-spike | anthropic | claude-opus-5-6 |
+| bkit-design-update | anthropic | claude-opus-5-6 |
+| bkit-design-organise | anthropic | claude-opus-5-6 |
+| bkit-plan-generate | anthropic | claude-opus-5-6 |
+| bkit-plan-review-1 | anthropic | claude-opus-5-6 |
+| bkit-plan-review-2 | anthropic | claude-opus-5-6 |
+| bkit-plan-scope-check | anthropic | claude-opus-5-6 |
+| bkit-plan-update | anthropic | claude-opus-5-6 |
+| bkit-build-plan-convert | anthropic | claude-sonnet-5-6 |
+| bkit-build-plan-current | anthropic | claude-opus-5-6 |
+| bkit-build-install-skills | anthropic | claude-sonnet-5-6 |
+| bkit-build-plan-tests | anthropic | claude-sonnet-5-6 |
+| bkit-build-plan-tasks | anthropic | claude-sonnet-5-6 |
+| bkit-build-plan-verify | anthropic | claude-opus-5-6 |
+| bkit-build-plan-gaps-remediate | anthropic | claude-sonnet-5-6 |
+| bkit-build-challenge-1 | anthropic | claude-opus-5-6 |
+| bkit-build-challenge-2 | anthropic | claude-opus-5-6 |
+| bkit-build-test-proof | anthropic | claude-opus-5-6 |
+| bkit-debug-failure-reproduce | anthropic | claude-opus-5-6 |
+| bkit-debug-failure-diagnose | anthropic | claude-opus-5-6 |
+| bkit-debug-failure-remediate | anthropic | claude-sonnet-5-6 |
+| bkit-debug-failure-soak | anthropic | claude-opus-5-6 |
+| bkit-debug-abort-handover | anthropic | claude-sonnet-5-6 |
+| bkit-ship-conflict-resolve | anthropic | claude-sonnet-5-6 |
+| bkit-ship-deferred-sweep | anthropic | claude-opus-5-6 |
+| bkit-ship-update-docs | anthropic | claude-sonnet-5-6 |
+| bkit-audit-generate | anthropic | claude-opus-5-6 |
+| bkit-utility-update-deferrals | anthropic | claude-opus-5-6 |
+| bkit-utility-update-failures | anthropic | claude-opus-5-6 |
+| bkit-utility-update-decisions | anthropic | claude-opus-5-6 |
+| bkit-utility-update-knowledge | anthropic | claude-opus-5-6 |
+| bkit-utility-update-roadmap | anthropic | claude-opus-5-6 |
+| bkit-utility-update-tracker | anthropic | claude-opus-5-6 |
+| bkit-utility-compress-markdown | anthropic | claude-sonnet-5-6 |
+| bkit-utility-update-documentation | anthropic | claude-sonnet-5-6 |

### .bkit/core/engine/commands/workflow/status.test.ts
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 66fdd4125..ace89d188 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2427,15 +2427,6 @@ describe("bkit status row owner-pause friction", () => {
     fs.writeFileSync(file, `${JSON.stringify(started(workflow, at(0)))}\n`);
     return { root, file };
   }
-  const friction = (root: string) => {
-    const f = path.join(root, ".bkit", "friction.jsonl");
-    if (!fs.existsSync(f)) return [];
-    return fs
-      .readFileSync(f, "utf-8")
-      .trim()
-      .split("\n")
-      .map((l) => JSON.parse(l) as Record<string, unknown>);
-  };
   const row = (root: string, file: string, workflow: string, type: string, ...fields: string[]) =>
     run(
       [
@@ -2448,88 +2439,18 @@ describe("bkit status row owner-pause friction", () => {
       ],
       root,
     );
-  const pause = (root: string, file: string, workflow: string, reason: string) =>
-    row(root, file, workflow, "owner-pause", `reason=${reason}`);
-  const stepDone = (file: string, workflow: string, step: string) =>
-    fs.appendFileSync(file, `${JSON.stringify(done(workflow, step, at(30)))}\n`);
 
-  it("status row owner-pause appends one human-confirm friction row", async () => {
+  it("an owner pause writes no friction row", async () => {
     const { root, file } = book("debug");
-    const r = await pause(root, file, "debug", "foreign-path");
+    const r = await row(root, file, "debug", "owner-pause", "reason=foreign-path");
     expect(r.code).toBe(0);
     expect(r.json.row).toMatchObject({
       type: "owner-pause",
       workflow: "debug",
       reason: "foreign-path",
     });
-    const rows = friction(root);
-    expect(rows).toHaveLength(1);
-    expect(rows[0]).toMatchObject({
-      kind: "friction",
-      key: "owner-pause/debug.foreign-path",
-      category: "human-confirm",
-      by: { workflow: "debug", step: "owner-pause" },
-      recurrenceCount: 1,
-    });
-  });
-
-  it("status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason", async () => {
-    const { root, file } = book("build");
-    expect((await pause(root, file, "build", "decision")).code).toBe(0);
-    expect((await row(root, file, "build", "owner-answer")).code).toBe(0);
-    expect((await pause(root, file, "build", "decision")).code).toBe(0);
-    expect((await pause(root, file, "build", "decision")).code).toBe(0);
-    expect(friction(root)).toHaveLength(1);
-    const pauses = readStatusRows(file).filter((r) => r.type === "owner-pause");
-    expect(pauses).toHaveLength(3);
-  });
-
-  it("status row owner-pause with a new reason appends its own row with no step-done in between", async () => {
-    const { root, file } = book("design");
-    for (const reason of ["grill", "grill", "draft", "grill", "draft"]) {
-      expect((await pause(root, file, "design", reason)).code).toBe(0);
-    }
-    const rows = friction(root);
-    expect(rows.map((r) => r["key"])).toEqual([
-      "owner-pause/design.grill",
-      "owner-pause/design.draft",
-    ]);
-    expect(rows.map((r) => r["recurrenceCount"])).toEqual([1, 1]);
-  });
-
-  it("status row owner-pause in a later pause appends a same-key recurrence", async () => {
-    const { root, file } = book("build");
-    expect((await pause(root, file, "build", "decision")).code).toBe(0);
-    stepDone(file, "build", "build-decisions");
-    expect((await pause(root, file, "build", "decision")).code).toBe(0);
-    const rows = friction(root);
-    expect(rows.map((r) => r["key"])).toEqual([
-      "owner-pause/build.decision",
-      "owner-pause/build.decision",
-    ]);
-    expect(rows.map((r) => r["recurrenceCount"])).toEqual([1, 2]);
-    expect(rows[0]).not.toHaveProperty("lastConfirmed");
-    expect(rows[1]!["lastConfirmed"]).toBe(rows[1]!["ts"]);
-  });
-
-  it("status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off", async () => {
-    const { root, file } = book("ship");
-    expect((await row(root, file, "ship", "ship-gate-refusal", "exitCode=11")).code).toBe(0);
-    expect((await row(root, file, "ship", "owner-answer")).code).toBe(0);
-    expect(friction(root)).toHaveLength(0);
-    vi.stubEnv("BKIT_ENGINE_JOURNAL", "off");
-    expect((await pause(root, file, "ship", "merge")).code).toBe(0);
-    expect(friction(root)).toHaveLength(0);
-    expect(readStatusRows(file).filter((r) => r.type === "owner-pause")).toHaveLength(1);
-  });
-
-  it("status row owner-pause keeps the status row and exits 4 when the friction row cannot be written", async () => {
-    const { root, file } = book("build");
-    fs.writeFileSync(path.join(root, ".bkit"), "not a directory");
-    const r = await pause(root, file, "build", "decision");
-    expect(r.code).toBe(4);
-    expect(r.err).toContain("friction");
-    expect(readStatusRows(file).filter((r) => r.type === "owner-pause")).toHaveLength(1);
+    expect(readStatusRows(file).filter((x) => x.type === "owner-pause")).toHaveLength(1);
+    expect(fs.existsSync(path.join(root, ".bkit", "friction.jsonl"))).toBe(false);
   });
 });
 

### .bkit/core/engine/commands/workflow/workflows.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 9060ca898..a8a8f7599 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5299,6 +5299,90 @@ describe("bkit workflows input", () => {
     expect((await run(older, wf("start", "build"))).code).toBe(0);
     expect((await inputOf(older, "build")).text).toBe(PROMPT);
   });
+
+  /** The first failed build wrote the handover; the second, newest one wrote none. */
+  const OUTDATED = [
+    started("build", 2),
+    failed("build", 3),
+    started("build", 5),
+    failed("build", 7),
+  ];
+  /** A repo whose history holds a commit before the handover's and two after it. */
+  const published = (statusRows: object[]) => {
+    const cwd = repo();
+    write(cwd, "early.txt", "early\n");
+    commitAt(cwd, "early.txt", hour(1));
+    committedHandover(cwd, "build", 3);
+    write(cwd, STATUS, jsonl(statusRows));
+    commitAt(cwd, STATUS, hour(7));
+    write(cwd, "late.txt", "late\n");
+    commitAt(cwd, "late.txt", hour(8));
+    return cwd;
+  };
+  const shallowClone = (source: string, depth: number) => {
+    const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-shallow-")));
+    dirs.push(cwd);
+    git(cwd, "clone", "-q", `--depth=${depth}`, `file://${source}`, ".");
+    git(cwd, "config", "user.email", "t@t");
+    git(cwd, "config", "user.name", "t");
+    expect(git(cwd, "rev-parse", "--is-shallow-repository")).toBe("true");
+    write(cwd, "s/prompt.md", "/bkit-design #12\n\nplease\n");
+    return cwd;
+  };
+  const unshallowLines = (err: string) =>
+    err.split("\n").filter((line) => line.includes("git fetch --unshallow"));
+  /** The handover is left out, and one log line names the file and the way out. */
+  const leftOutAsUndated = async (cwd: string) => {
+    const { text, err } = await inputOf(cwd, "debug");
+    expect(text).toBe(PROMPT);
+    expect(unshallowLines(err)).toHaveLength(1);
+    expect(unshallowLines(err)[0]).toContain("build-handover.md");
+  };
+
+  it("a shallow clone leaves out a handover whose date was cut off", async () => {
+    const outdated = published(OUTDATED);
+    await leftOutAsUndated(shallowClone(outdated, 1));
+
+    // Deep enough to hold the handover's own commit: judged as in a full clone.
+    const stale = await inputOf(shallowClone(outdated, 4), "debug");
+    expect(stale.text).toBe(PROMPT);
+    expect(unshallowLines(stale.err)).toEqual([]);
+
+    const current = published([started("build", 2), failed("build", 4)]);
+    const kept = await inputOf(shallowClone(current, 4), "debug");
+    expect(kept.text).toBe(`${PROMPT}\n${section("build", committed(3))}`);
+    expect(unshallowLines(kept.err)).toEqual([]);
+  });
+
+  it("a shallow clone leaves out a handover only on origin/dev whose date was cut off", async () => {
+    const cwd = shallowClone(published(OUTDATED), 1);
+    // This checkout holds neither file; origin/dev still holds both.
+    fs.rmSync(path.join(cwd, REL), { recursive: true });
+    expect(git(cwd, "cat-file", "-t", `origin/dev:${handoverOf("build")}`)).toBe("blob");
+
+    await leftOutAsUndated(cwd);
+  });
+
+  it("a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off", async () => {
+    const moved = `${REL}/build-run-2/build-handover.md`;
+
+    // Cut at the commit Git names for the handover; the next build start then moves it.
+    const starting = shallowClone(published(OUTDATED), 1);
+    expect((await run(starting, wf("start", "build"))).code).toBe(0);
+    expect(fs.existsSync(path.join(starting, moved))).toBe(true);
+    await leftOutAsUndated(starting);
+
+    // Cut after the committed move: no commit left writes the handover at its old path.
+    const source = published(OUTDATED);
+    fs.mkdirSync(path.dirname(path.join(source, moved)), { recursive: true });
+    git(source, "mv", handoverOf("build"), moved);
+    git(source, "commit", "-qm", "moved");
+    write(source, "later.txt", "later\n");
+    commitAt(source, "later.txt", hour(9));
+    const after = shallowClone(source, 1);
+    expect(fs.existsSync(path.join(after, moved))).toBe(true);
+    await leftOutAsUndated(after);
+  });
 });
 
 /** What `bkit tips --workflow=build` prints, under its heading; nothing when no tip fires. */

### .bkit/core/engine/commands/launch.integration.test.ts
diff --git a/.bkit/core/engine/commands/launch.integration.test.ts b/.bkit/core/engine/commands/launch.integration.test.ts
index 69afb49fc..bbb44346a 100644
--- a/.bkit/core/engine/commands/launch.integration.test.ts
+++ b/.bkit/core/engine/commands/launch.integration.test.ts
@@ -38,7 +38,22 @@ function caseInsensitiveDisk(): boolean {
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
 afterEach(() => {
+  vi.unstubAllEnvs();
   vi.restoreAllMocks();
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -73,4 +88,61 @@ describe("loadBkitEnv with real git", () => {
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
 });

### scripts/gate/bkit-gate-changed.test.mjs
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index ddb9b6c29..f7183294d 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -763,3 +763,69 @@ test("both gate and template emit parseable JUnit XML for warning-only lint, sco
     assert.match(fallbackCases[0].detail, /fatal <config> error/);
   }
 });
+
+/**
+ * Put a `git` in `bin` that answers the call matching `pattern` with more blank lines than the
+ * gate's 64 MiB limit and still exits 0; ignoring TERM and PIPE lets it outlive Node's kill.
+ * Every other call runs the system git.
+ */
+function cutGitList(bin, pattern) {
+  writeFileSync(
+    join(bin, "git"),
+    [
+      "#!/bin/sh",
+      'case "$*" in',
+      `${pattern})`,
+      "  trap '' TERM PIPE",
+      `  { yes '' | head -c ${68 * 1024 * 1024}; } 2>/dev/null`,
+      "  exit 0 ;;",
+      "esac",
+      'PATH=/usr/bin:/bin exec git "$@"',
+      "",
+    ].join("\n"),
+    { mode: 0o755 },
+  );
+}
+
+test("the gate ends with an error when git's list of tracked files is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '*"ls-files -z"*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /git ls-files.*ENOBUFS/);
+});
+
+test("the gate ends with an error when git's list of deleted ceiling files is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '*"--diff-filter=D"*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /git diff.*ENOBUFS/);
+});
+
+test("the gate fails its named stage when git grep's list of tests is cut", (t) => {
+  const fx = mechanicalGateFixture(t);
+  cutGitList(join(fx.repo, "node_modules/.bin"), '"grep "*');
+  const res = fx.run(["docs/changed.md"]);
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
+  assert.match(res.stderr, /failed:.*named/);
+});
+
+test("the template gate fails its named stage when git grep's list of tests is cut", (t) => {
+  const repo = gitRepo(t, { "package.json": "{}", "notes.txt": "changed\n" });
+  const bin = join(repo, "node_modules/.bin");
+  mkdirSync(bin, { recursive: true });
+  for (const name of ["vitest", "prettier"])
+    writeFileSync(join(bin, name), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
+  cutGitList(bin, '"grep "*');
+  const template = join(root, ".bkit/templates/scripts/ci/bkit-gate-changed.mjs");
+  const res = spawnSync(process.execPath, [template, "notes.txt"], {
+    cwd: repo,
+    encoding: "utf-8",
+    env: { ...process.env, PATH: `${bin}:/usr/bin:/bin`, BKIT_TEST_REPORT_DIR: "" },
+  });
+  assert.notEqual(res.status, 0, res.stdout + res.stderr);
+  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
+  assert.match(res.stderr, /failed:.*named/);
+});

### .bkit/core/engine/commands/workflow/workflows.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 99cf1cdaf..74b090b10 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3748,22 +3748,49 @@ function textAt(cwd: string, ref: string, name: string): string | undefined {
 }
 
 /**
- * The date of a handover `archiveBuildRun` moved out of `dir`: the author date of the
- * last commit that wrote `name` there with this text, so the move itself never dates
- * it. Undefined when no commit holds the text.
+ * The commits where a shallow clone's history is cut off; none in a full clone. Git
+ * shows each as adding every file it holds, so its date is not a file's date.
  */
-function movedHandoverDate(dir: string, name: string, text: string): string | undefined {
+function shallowCuts(cwd: string): string[] {
+  const rel = git(cwd, ["rev-parse", "--git-path", "shallow"]);
+  const file = rel ? path.resolve(cwd, rel) : "";
+  return file && fs.existsSync(file) ? fs.readFileSync(file, "utf-8").split("\n") : [];
+}
+
+/** Whether the commit that dates `rel`, on `ref` when given, is a shallow cut. */
+function datedByShallowCut(cwd: string, rel: string, ref?: string): boolean {
+  const from = ref === undefined ? [] : [ref];
+  const hash = git(cwd, ["log", "-1", "--format=%H", ...from, "--", rel]);
+  return !!hash && shallowCuts(cwd).includes(hash);
+}
+
+/**
+ * The date of a handover `archiveBuildRun` moved out of `dir` to `moved`: the author
+ * date of the last commit that wrote `name` there with this text, so the move itself
+ * never dates it. Null when a shallow clone cannot know it: that commit is a shallow
+ * cut, or `moved` is committed and the history holds no such commit. Undefined when
+ * no commit holds the text otherwise.
+ */
+function movedHandoverDate(
+  dir: string,
+  name: string,
+  moved: string,
+  text: string,
+): string | null | undefined {
+  const cuts = shallowCuts(dir);
   const logged = git(dir, ["log", "-1", "--diff-filter=AM", "--format=%H %aI", "--", name]);
-  if (!logged) return undefined;
-  const [hash = "", at] = logged.split(" ");
-  return textAt(dir, hash, name)?.replace(/\s+$/, "") === text ? utc(at) : undefined;
+  const [hash = "", at] = (logged ?? "").split(" ");
+  if (logged && textAt(dir, hash, name)?.replace(/\s+$/, "") === text)
+    return cuts.includes(hash) ? null : utc(at);
+  return cuts.length > 0 && committedAt(dir, moved) !== undefined ? null : undefined;
 }
 
 /**
  * The input section holding the handover of the feature's newest finished run, when
  * that run failed and its handover is still its own, in `dir` or in the folder a later
- * build start moved it to; null otherwise. Runs are read from `status` and from its
- * copy on origin/dev.
+ * build start moved it to; null otherwise, and, with a log line, when a shallow clone
+ * cannot know the handover's date. Runs are read from `status` and from its copy on
+ * origin/dev.
  */
 function failedRunHandover(ctx: RunContext, status: string): [string, string] | null {
   const dir = path.dirname(status);
@@ -3801,13 +3828,17 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
   let text: string | undefined;
   let changed: string | undefined;
   let date: string;
+  let undated = false;
   if (onlyShared) {
     text = textAt(dir, ref, name)?.replace(/\s+$/, "");
     changed = committedAt(dir, name, ref);
+    undated = datedByShallowCut(dir, name, ref);
     date = `last committed ${changed}`;
   } else if (fs.existsSync(abs)) {
     text = inputText(dir, name, "handover");
-    changed = committedAt(dir, name) ?? fs.statSync(abs).mtime.toISOString();
+    const committed = committedAt(dir, name);
+    undated = committed !== undefined && datedByShallowCut(dir, name);
+    changed = committed ?? fs.statSync(abs).mtime.toISOString();
     date = fileDate(dir, name);
   } else {
     if (workflow !== "build") return null;
@@ -3817,16 +3848,24 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
     const moved = `build-run-${run}/${name}`;
     if (!fs.existsSync(path.join(dir, moved))) return null;
     text = inputText(dir, moved, "handover");
-    const at = movedHandoverDate(dir, name, text);
+    const at = movedHandoverDate(dir, name, moved, text);
+    undated = at === null;
     changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
-    date = at === undefined ? "uncommitted changes, newer than any commit" : `last committed ${at}`;
+    date = at ? `last committed ${at}` : "uncommitted changes, newer than any commit";
     name = moved;
   }
   if (!text || changed === undefined) return null;
+  const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
+  if (undated) {
+    ctx.log(
+      `cannot tell when ${prefix}${name} was written in this shallow clone — left out; ` +
+        "run `git fetch --unshallow` to get the history",
+    );
+    return null;
+  }
   const at = Date.parse(changed);
   // A stop in a later, still open run of the same workflow rewrites the file.
   if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at)) return null;
-  const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
   return [`Handover — ${prefix}${name} — ${date}`, text];
 }
 

### .bkit/core/engine/shared/egress.ts
diff --git a/.bkit/core/engine/shared/egress.ts b/.bkit/core/engine/shared/egress.ts
index ca375ed36..959bcd684 100644
--- a/.bkit/core/engine/shared/egress.ts
+++ b/.bkit/core/engine/shared/egress.ts
@@ -6,7 +6,7 @@
  * ONLY these — anything else is rejected (no generic/arbitrary-endpoint fallback).
  */
 export const OPENCODE_PROVIDERS = [
-  // OpenAI-compatible npm driver — endpoint + key per provider.
+  // npm driver — endpoint + key per provider.
   "openrouter",
   "ollama",
   // opencode-native gateways — two DISTINCT models.dev providers with separate catalogs.
@@ -14,6 +14,10 @@ export const OPENCODE_PROVIDERS = [
   // opencode-go/<id>. Both auth via BKIT_OPENCODE_API_KEY. See providers.md § Provider models.
   "opencode-zen",
   "opencode-go",
+  // Model vendors called directly, on the vendor's own API key or connected account.
+  "anthropic",
+  "openai",
+  "google",
 ] as const;
 
 export type OpencodeProvider = (typeof OPENCODE_PROVIDERS)[number];
@@ -45,7 +49,7 @@ export interface EgressSource {
 
 // Per-provider provider key name + base URL + env var suggestions.
 // These are sane defaults; consumers tune after install.
-// npmPackage: set for custom OpenAI-compatible providers that use npm-based AI SDK driver.
+// npmPackage: the AI SDK driver of a provider that is not built in.
 export const OPENCODE_PROVIDER_DEFAULTS: Record<
   OpencodeProvider,
   {
@@ -54,6 +58,8 @@ export const OPENCODE_PROVIDER_DEFAULTS: Record<
     apiPlaceholder: string;
     npmPackage?: string;
     displayName?: string;
+    // keyPage: where the owner creates a direct vendor's API key.
+    keyPage?: string;
     // builtin: opencode-native provider that opencode resolves from models.dev — no npm
     // driver and no baseURL. Per-model routing (openai-compatible vs anthropic /messages)
     // stays correct; a forced npm+baseURL causes wrong-URL errors on Qwen/MiniMax.
@@ -67,11 +73,13 @@ export const OPENCODE_PROVIDER_DEFAULTS: Record<
   // opencode custom providers use the npm driver (NOT an "api" field, which is invalid
   // and makes opencode reject the whole config) and read keys via {env:VAR} — never
   // shell ${VAR}. See https://opencode.ai/docs/config + /docs/providers.
+  // The driver is OpenRouter's own: `@ai-sdk/openai-compatible` sends no `cache_control`,
+  // so every Claude request would pay the full input price.
   openrouter: {
     envVar: "BKIT_OPENROUTER_API_KEY",
     baseURL: "https://openrouter.ai/api/v1",
     apiPlaceholder: "{env:BKIT_OPENROUTER_API_KEY}",
-    npmPackage: "@ai-sdk/openai-compatible",
+    npmPackage: "@openrouter/ai-sdk-provider",
     displayName: "OpenRouter",
   },
   // Cloud-hosted Ollama (ollama.com). Matches opencode's own naming where built-in
@@ -103,6 +111,32 @@ export const OPENCODE_PROVIDER_DEFAULTS: Record<
     providerId: "opencode-go",
     displayName: "OpenCode Go",
   },
+  // Direct vendors — built into opencode under the same id, each with its own SDK, so prompt
+  // caching works. An account connected in opencode is used before this key.
+  anthropic: {
+    envVar: "BKIT_ANTHROPIC_API_KEY",
+    baseURL: "",
+    apiPlaceholder: "{env:BKIT_ANTHROPIC_API_KEY}",
+    builtin: true,
+    displayName: "Anthropic",
+    keyPage: "https://console.anthropic.com/settings/keys",
+  },
+  openai: {
+    envVar: "BKIT_OPENAI_API_KEY",
+    baseURL: "",
+    apiPlaceholder: "{env:BKIT_OPENAI_API_KEY}",
+    builtin: true,
+    displayName: "OpenAI",
+    keyPage: "https://platform.openai.com/api-keys",
+  },
+  google: {
+    envVar: "BKIT_GOOGLE_API_KEY",
+    baseURL: "",
+    apiPlaceholder: "{env:BKIT_GOOGLE_API_KEY}",
+    builtin: true,
+    displayName: "Google",
+    keyPage: "https://aistudio.google.com/apikey",
+  },
 };
 
 /**
@@ -117,8 +151,7 @@ export const OPENCODE_PROVIDER_DEFAULTS: Record<
  *   skips exactly "none" and asserts it was the only skip.
  * - `json.schemastore.org`: fetched by the editor JSON language server, never by an
  *   agent tool call.
- * - `kimi.com`: outside the four-provider opencode allowlist
- *   (`opencode-provider-allowlist-cut-to-four`).
+ * - `kimi.com`: not in `OPENCODE_PROVIDERS`.
  */
 export const BKIT_EGRESS_SOURCES: readonly EgressSource[] = [
   {
@@ -142,6 +175,28 @@ export const BKIT_EGRESS_SOURCES: readonly EgressSource[] = [
     bases: ["opencode.ai", "models.dev"],
     reason: "baseURL is empty (builtin); a distinct registry key, so a distinct row",
   },
+  {
+    id: "anthropic",
+    kind: "opencode-provider",
+    hosts: ["api.anthropic.com", "models.dev"],
+    bases: ["anthropic.com", "models.dev"],
+    reason: "baseURL is empty (builtin); opencode's Anthropic SDK calls the API host",
+  },
+  {
+    id: "openai",
+    kind: "opencode-provider",
+    hosts: ["api.openai.com", "models.dev"],
+    bases: ["openai.com", "models.dev"],
+    reason: "baseURL is empty (builtin); opencode's OpenAI SDK calls the API host",
+  },
+  {
+    id: "google",
+    kind: "opencode-provider",
+    hosts: ["generativelanguage.googleapis.com", "models.dev"],
+    bases: ["generativelanguage.googleapis.com", "models.dev"],
+    reason:
+      "baseURL is empty (builtin); the base is the exact API host, because googleapis.com is a shared-tenant apex",
+  },
   {
     id: "mcp-github",
     kind: "tracker-mcp",

### .bkit/core/engine/audits/repo/agent-wording.test.ts
diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index 84fda2dba..82a60dc50 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -7,7 +7,8 @@
 // copies. Refuses "get around / get past" wordings, and "forged" / "smuggled" in engine
 // sources. Each failure names `file:line`. It never reads `.bkit/instructions.md` as prose,
 // because its `retired` blocks keep the old wording on purpose; the register is read only
-// for the one retired rule id.
+// for the one retired rule id. It also refuses agent prompts that ask for a running record of
+// reasoning.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
@@ -281,6 +282,65 @@ function sectionText(lines: string[], start: RegExp): string {
   return (end < 0 ? rest : rest.slice(0, end)).join("\n");
 }
 
+/** Wording that asks an agent for a running record of its reasoning. */
+const REASONING_RECORD: RegExp[] = [
+  /\bReAct\b/,
+  /^#{1,6} Reason\s*$/,
+  /\b(record|keep|log)\b.*\b(every|each|all) hypothes[ie]s\b/i,
+  /\brunning record\b/i,
+];
+
+function reasoningRecordHits(sources: Source[]): string[] {
+  return REASONING_RECORD.flatMap((p) => findHits(sources, p));
+}
+
+describe("agent prompts ask for evidence, not reasoning", () => {
+  const PR = `${CORE}/prompts`;
+  const DIAGNOSE = `${PR}/bkit-debug-failure-diagnose.md`;
+
+  it("agent prompts ask for checks and evidence, not a running record of reasoning", () => {
+    const refused = [
+      "[Append-only ReAct blocks, one per hypothesis.]",
+      "#### Reason",
+      "11. Record every hypothesis in **Create**, dismissed ones included:",
+      "Keep a running record as you go.",
+    ];
+    expect(reasoningRecordHits([{ rel: "refused.md", lines: refused }])).toHaveLength(
+      refused.length,
+    );
+    const prompts = mdIn(PR).map((rel) => ({ rel, lines: readLines(rel) }));
+    expect(prompts.map((s) => s.rel)).toContain(DIAGNOSE);
+    expect(reasoningRecordHits(prompts)).toEqual([]);
+
+    const diagnose = readLines(DIAGNOSE);
+    expect(diagnose.filter((l) => /^## /.test(l)).at(-1)).toBe("## Causes Checked");
+    const report = sectionText(diagnose, /^## Causes Checked$/);
+    expect(report).toMatch(/^### Cause \{N\}/m);
+    for (const heading of ["Check", "Evidence", "Result"]) {
+      expect(report).toMatch(new RegExp(`^#### ${heading}$`, "m"));
+    }
+    const process = diagnose.slice(
+      diagnose.indexOf("**Process:**"),
+      diagnose.indexOf("**Output format:**"),
+    );
+    expect(process.join("\n")).toMatch(/inconclusive/i);
+    expect(diagnose.join("\n")).not.toContain("`Hypotheses`");
+  });
+
+  it("a short explanation of a verdict is allowed", () => {
+    const allowed = [
+      "## Mode Reasoning",
+      "## Verdict Reasoning",
+      "Record a one-line reason in `Mode Reasoning`.",
+      "Refuted hypotheses must remain. Do not delete them.",
+    ];
+    expect(reasoningRecordHits([{ rel: "allowed.md", lines: allowed }])).toEqual([]);
+    const diagnose = readLines(DIAGNOSE);
+    expect(diagnose).toContain("## Mode Reasoning");
+    expect(reasoningRecordHits([{ rel: DIAGNOSE, lines: diagnose }])).toEqual([]);
+  });
+});
+
 describe("design and plan sources follow the Decision order", () => {
   const WF = `${CORE}/workflows`;
   const PR = `${CORE}/prompts`;

### dist/shared/egress.js
diff --git a/dist/shared/egress.js b/dist/shared/egress.js
index b0f5c1dae..69a780d8e 100644
--- a/dist/shared/egress.js
+++ b/dist/shared/egress.js
@@ -5,7 +5,7 @@
  * ONLY these — anything else is rejected (no generic/arbitrary-endpoint fallback).
  */
 export const OPENCODE_PROVIDERS = [
-    // OpenAI-compatible npm driver — endpoint + key per provider.
+    // npm driver — endpoint + key per provider.
     "openrouter",
     "ollama",
     // opencode-native gateways — two DISTINCT models.dev providers with separate catalogs.
@@ -13,21 +13,27 @@ export const OPENCODE_PROVIDERS = [
     // opencode-go/<id>. Both auth via BKIT_OPENCODE_API_KEY. See providers.md § Provider models.
     "opencode-zen",
     "opencode-go",
+    // Model vendors called directly, on the vendor's own API key or connected account.
+    "anthropic",
+    "openai",
+    "google",
 ];
 // Per-provider provider key name + base URL + env var suggestions.
 // These are sane defaults; consumers tune after install.
-// npmPackage: set for custom OpenAI-compatible providers that use npm-based AI SDK driver.
+// npmPackage: the AI SDK driver of a provider that is not built in.
 export const OPENCODE_PROVIDER_DEFAULTS = {
     // Aggregator — one key, every model (incl :free variants). A named, pinned provider
     // (NOT an any-endpoint fallback).
     // opencode custom providers use the npm driver (NOT an "api" field, which is invalid
     // and makes opencode reject the whole config) and read keys via {env:VAR} — never
     // shell ${VAR}. See https://opencode.ai/docs/config + /docs/providers.
+    // The driver is OpenRouter's own: `@ai-sdk/openai-compatible` sends no `cache_control`,
+    // so every Claude request would pay the full input price.
     openrouter: {
         envVar: "BKIT_OPENROUTER_API_KEY",
         baseURL: "https://openrouter.ai/api/v1",
         apiPlaceholder: "{env:BKIT_OPENROUTER_API_KEY}",
-        npmPackage: "@ai-sdk/openai-compatible",
+        npmPackage: "@openrouter/ai-sdk-provider",
         displayName: "OpenRouter",
     },
     // Cloud-hosted Ollama (ollama.com). Matches opencode's own naming where built-in
@@ -59,6 +65,32 @@ export const OPENCODE_PROVIDER_DEFAULTS = {
         providerId: "opencode-go",
         displayName: "OpenCode Go",
     },
+    // Direct vendors — built into opencode under the same id, each with its own SDK, so prompt
+    // caching works. An account connected in opencode is used before this key.
+    anthropic: {
+        envVar: "BKIT_ANTHROPIC_API_KEY",
+        baseURL: "",
+        apiPlaceholder: "{env:BKIT_ANTHROPIC_API_KEY}",
+        builtin: true,
+        displayName: "Anthropic",
+        keyPage: "https://console.anthropic.com/settings/keys",
+    },
+    openai: {
+        envVar: "BKIT_OPENAI_API_KEY",
+        baseURL: "",
+        apiPlaceholder: "{env:BKIT_OPENAI_API_KEY}",
+        builtin: true,
+        displayName: "OpenAI",
+        keyPage: "https://platform.openai.com/api-keys",
+    },
+    google: {
+        envVar: "BKIT_GOOGLE_API_KEY",
+        baseURL: "",
+        apiPlaceholder: "{env:BKIT_GOOGLE_API_KEY}",
+        builtin: true,
+        displayName: "Google",
+        keyPage: "https://aistudio.google.com/apikey",
+    },
 };
 /**
  * The shipped egress sources. `hosts` and `bases` are literal arrays: the leaf parses
@@ -72,8 +104,7 @@ export const OPENCODE_PROVIDER_DEFAULTS = {
  *   skips exactly "none" and asserts it was the only skip.
  * - `json.schemastore.org`: fetched by the editor JSON language server, never by an
  *   agent tool call.
- * - `kimi.com`: outside the four-provider opencode allowlist
- *   (`opencode-provider-allowlist-cut-to-four`).
+ * - `kimi.com`: not in `OPENCODE_PROVIDERS`.
  */
 export const BKIT_EGRESS_SOURCES = [
     {
@@ -97,6 +128,27 @@ export const BKIT_EGRESS_SOURCES = [
         bases: ["opencode.ai", "models.dev"],
         reason: "baseURL is empty (builtin); a distinct registry key, so a distinct row",
     },
+    {
+        id: "anthropic",
+        kind: "opencode-provider",
+        hosts: ["api.anthropic.com", "models.dev"],
+        bases: ["anthropic.com", "models.dev"],
+        reason: "baseURL is empty (builtin); opencode's Anthropic SDK calls the API host",
+    },
+    {
+        id: "openai",
+        kind: "opencode-provider",
+        hosts: ["api.openai.com", "models.dev"],
+        bases: ["openai.com", "models.dev"],
+        reason: "baseURL is empty (builtin); opencode's OpenAI SDK calls the API host",
+    },
+    {
+        id: "google",
+        kind: "opencode-provider",
+        hosts: ["generativelanguage.googleapis.com", "models.dev"],
+        bases: ["generativelanguage.googleapis.com", "models.dev"],
+        reason: "baseURL is empty (builtin); the base is the exact API host, because googleapis.com is a shared-tenant apex",
+    },
     {
         id: "mcp-github",
         kind: "tracker-mcp",

### .bkit/core/engine/commands/workflow/status.ts
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index 459d970a6..766156b00 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -5,8 +5,6 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
-import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
-import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
 import {
   isPlanAskPoint,
@@ -51,7 +49,6 @@ import {
   EXIT,
   git,
   parseJson,
-  resolveActiveRun,
   statusLocation,
   worktreeFingerprint,
   writeInvocation,
@@ -112,8 +109,6 @@ export const GROUP_FLAG: FlagSpec = {
 
 /** Exit code: status.jsonl missing, unreadable, or not valid NDJSON. */
 export const EXIT_NO_STATUS = 3;
-/** Exit code: the owner-pause friction row was not written; the status row is kept. */
-export const EXIT_PAUSE_FRICTION = 4;
 
 /** Every row of status.jsonl, whatever its type; exit 3 when the file is missing or a line is not JSON. */
 export function readStatusRows(file: string): StatusRow[] {
@@ -1362,7 +1357,7 @@ export const statusCommand: CommandSpec = {
     },
     row: {
       summary:
-        "Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-); an owner-pause row also logs a human-confirm friction row.",
+        "Append a typed audit row the fold does not model (ship's gate refusals, CI probes, merge CI); checks directed-* rows and refuses reserved prefixes (directed-, owner- except owner-pause / owner-answer, manager-, manage-).",
       use: "workflow",
       flags: [
         FILE_FLAG,
@@ -1383,8 +1378,6 @@ export const statusCommand: CommandSpec = {
       output: { row: "the appended row" },
       exitCodes: {
         [EXIT_NO_STATUS]: "status.jsonl does not exist (a row never starts a log)",
-        [EXIT_PAUSE_FRICTION]:
-          "an owner-pause row was appended but its human-confirm friction row was not written",
       },
       run: (ctx) => {
         const type = String(ctx.flags.type);
@@ -1435,59 +1428,10 @@ export const statusCommand: CommandSpec = {
           at: statusTimestamp(),
           ...fields,
         };
-        const prior = type === "owner-pause" ? fs.readFileSync(file, "utf-8") : "";
         fs.appendFileSync(file, appendLine(row));
-        if (type === "owner-pause") recordPause(ctx.cwd, file, row, prior);
         ctx.emit({ row });
         return EXIT.OK;
       },
     },
   },
 };
-
-const pauseReason = (row: Record<string, unknown>) =>
-  row["reason"] === undefined ? undefined : String(row["reason"]);
-
-/**
- * Log an owner pause as `human-confirm` friction in the active run's books. A
- * follow-up wait writes nothing: `prior` (the status file before this row) holds an
- * `owner-pause` row with the same workflow and reason and no `step-done` row after it.
- * Nothing is written outside an active run or with `BKIT_ENGINE_JOURNAL=off`.
- */
-function recordPause(
-  cwd: string,
-  file: string,
-  row: StatusRow & { workflow: string },
-  prior: string,
-) {
-  if (!journalEnabled()) return;
-  const reason = pauseReason(row);
-  let waiting = false;
-  for (const line of prior.split("\n")) {
-    const parsed = parseJson(line);
-    if (!parsed.ok || parsed.value === null || typeof parsed.value !== "object") continue;
-    const r = parsed.value as Record<string, unknown>;
-    if (r["type"] === "step-done") waiting = false;
-    else if (r["type"] === "owner-pause" && r["workflow"] === row.workflow) {
-      waiting ||= pauseReason(r) === reason;
-    }
-  }
-  if (waiting) return;
-  const run = resolveActiveRun({ cwd, file });
-  if (run === undefined) return;
-  const wrote = appendFrictionRow(
-    run.bookRoot,
-    pauseFrictionRow({
-      workflow: row.workflow,
-      reason,
-      bookRoot: run.bookRoot,
-      parentSha: resolveGitSha("HEAD", run.bookRoot),
-    }),
-  );
-  if (!wrote.ok) {
-    throw new CommandError(
-      EXIT_PAUSE_FRICTION,
-      `owner-pause row kept; its friction row was not written: ${wrote.error}`,
-    );
-  }
-}

### dist/commands/workflow/workflows.js
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index ffe23c149..c228d12ac 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -3069,22 +3069,41 @@ function textAt(cwd, ref, name) {
     return shown.status === 0 ? shown.stdout : undefined;
 }
 /**
- * The date of a handover `archiveBuildRun` moved out of `dir`: the author date of the
- * last commit that wrote `name` there with this text, so the move itself never dates
- * it. Undefined when no commit holds the text.
+ * The commits where a shallow clone's history is cut off; none in a full clone. Git
+ * shows each as adding every file it holds, so its date is not a file's date.
  */
-function movedHandoverDate(dir, name, text) {
+function shallowCuts(cwd) {
+    const rel = git(cwd, ["rev-parse", "--git-path", "shallow"]);
+    const file = rel ? path.resolve(cwd, rel) : "";
+    return file && fs.existsSync(file) ? fs.readFileSync(file, "utf-8").split("\n") : [];
+}
+/** Whether the commit that dates `rel`, on `ref` when given, is a shallow cut. */
+function datedByShallowCut(cwd, rel, ref) {
+    const from = ref === undefined ? [] : [ref];
+    const hash = git(cwd, ["log", "-1", "--format=%H", ...from, "--", rel]);
+    return !!hash && shallowCuts(cwd).includes(hash);
+}
+/**
+ * The date of a handover `archiveBuildRun` moved out of `dir` to `moved`: the author
+ * date of the last commit that wrote `name` there with this text, so the move itself
+ * never dates it. Null when a shallow clone cannot know it: that commit is a shallow
+ * cut, or `moved` is committed and the history holds no such commit. Undefined when
+ * no commit holds the text otherwise.
+ */
+function movedHandoverDate(dir, name, moved, text) {
+    const cuts = shallowCuts(dir);
     const logged = git(dir, ["log", "-1", "--diff-filter=AM", "--format=%H %aI", "--", name]);
-    if (!logged)
-        return undefined;
-    const [hash = "", at] = logged.split(" ");
-    return textAt(dir, hash, name)?.replace(/\s+$/, "") === text ? utc(at) : undefined;
+    const [hash = "", at] = (logged ?? "").split(" ");
+    if (logged && textAt(dir, hash, name)?.replace(/\s+$/, "") === text)
+        return cuts.includes(hash) ? null : utc(at);
+    return cuts.length > 0 && committedAt(dir, moved) !== undefined ? null : undefined;
 }
 /**
  * The input section holding the handover of the feature's newest finished run, when
  * that run failed and its handover is still its own, in `dir` or in the folder a later
- * build start moved it to; null otherwise. Runs are read from `status` and from its
- * copy on origin/dev.
+ * build start moved it to; null otherwise, and, with a log line, when a shallow clone
+ * cannot know the handover's date. Runs are read from `status` and from its copy on
+ * origin/dev.
  */
 function failedRunHandover(ctx, status) {
     const dir = path.dirname(status);
@@ -3118,14 +3137,18 @@ function failedRunHandover(ctx, status) {
     let text;
     let changed;
     let date;
+    let undated = false;
     if (onlyShared) {
         text = textAt(dir, ref, name)?.replace(/\s+$/, "");
         changed = committedAt(dir, name, ref);
+        undated = datedByShallowCut(dir, name, ref);
         date = `last committed ${changed}`;
     }
     else if (fs.existsSync(abs)) {
         text = inputText(dir, name, "handover");
-        changed = committedAt(dir, name) ?? fs.statSync(abs).mtime.toISOString();
+        const committed = committedAt(dir, name);
+        undated = committed !== undefined && datedByShallowCut(dir, name);
+        changed = committed ?? fs.statSync(abs).mtime.toISOString();
         date = fileDate(dir, name);
     }
     else {
@@ -3136,18 +3159,24 @@ function failedRunHandover(ctx, status) {
         if (!fs.existsSync(path.join(dir, moved)))
             return null;
         text = inputText(dir, moved, "handover");
-        const at = movedHandoverDate(dir, name, text);
+        const at = movedHandoverDate(dir, name, moved, text);
+        undated = at === null;
         changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
-        date = at === undefined ? "uncommitted changes, newer than any commit" : `last committed ${at}`;
+        date = at ? `last committed ${at}` : "uncommitted changes, newer than any commit";
         name = moved;
     }
     if (!text || changed === undefined)
         return null;
+    const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
+    if (undated) {
+        ctx.log(`cannot tell when ${prefix}${name} was written in this shallow clone — left out; ` +
+            "run `git fetch --unshallow` to get the history");
+        return null;
+    }
     const at = Date.parse(changed);
     // A stop in a later, still open run of the same workflow rewrites the file.
     if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at))
         return null;
-    const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
     return [`Handover — ${prefix}${name} — ${date}`, text];
 }
 function inputVerb(ctx) {

