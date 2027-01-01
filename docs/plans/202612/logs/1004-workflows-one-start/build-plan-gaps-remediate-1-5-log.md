Verdict: CONCERNS
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 1: TASK 5 workflows.md and testing.md name commands Steps 1 and 2 no longer run — Publish resolution names `bkit workflows start` in Step 1, the workflow-shape row says what the named tests check now, and the Parent design row names `bkit workflows start` (.bkit/core/.bkit/workflows.md:1015, docs/testing.md:1034, .bkit/core/.bkit/trackers.md:217; copies .bkit/workflows.md, .bkit/trackers.md)
DONE — Gap 2: bkit-build.md Failure Path names `status route` — line 194 and its verbatim copy say `workflows start`, and the installed copies are rebuilt. `pnpm instructions:sync` reported only this change and could not pair the entry with its line, because the entry does not sit between its neighbours in file order; the caller then lifted its commands-only limit for this one line, and `.bkit/instructions.md:11378` was edited by hand. After it, the report exits 0 with no output, `pnpm instructions:sync` exits 0 and rewrites nothing, and `pnpm bkit:generate` exits 0 (.bkit/core/workflows/bkit-build.md:194, .bkit/instructions.md:11378)
APPROVAL — Gap 2: `.bkit/core/workflows/bkit-build.md:194`, `status route` becomes `workflows start` and nothing else in the line, approved by the manager on 2027-01-01 (Q2 A); the plan's `Sensitive-file changes` list was not edited
DONE — Gap 3: status.ts runtime message names Step 2 — it says `Step 1 never recorded the runtime` (.bkit/core/engine/commands/workflow/status.ts:575), and the one test that held the old text now asserts `Step 1` (.bkit/core/engine/commands/workflow/status.test.ts:1986; not a planned test)
DONE — Gap 4: unused Antigravity replacement rule — one search over workflows, prompts, templates and tests found the sentence only in the rule, and no test holds it, so the rule is deleted (.bkit/core/engine/render/hosts.ts)
DONE — Gap 5: second search for old Step 1 and Step 2 commands, step names and exit codes — no further text that this build made untrue; old step names are left only in test files
CHANGED — generated: .agents/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-build/SKILL.md, .claude/commands/bkit-build.md, .cursor/commands/bkit-build.md, .opencode/commands/bkit-build.md (line 194 each), .bkit/version (fingerprints), dist/commands/workflow/status.js, dist/render/hosts.js, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt (one line, the item 2 words, written by the render tests' update option)
CHANGED — docs/failures.jsonl: one update row for the launch.integration.test.ts EPIPE flake, same key
STILL CORRECT — .agents/rules.md: 141
STILL CORRECT — .bkit/core/.agents/rules.md: 141
STILL CORRECT — .bkit/core/.bkit/cli.md: 25, 45
STILL CORRECT — .bkit/core/.bkit/cloud.md: 339, 420, 454
STILL CORRECT — .bkit/core/.bkit/providers.md: 389
STILL CORRECT — .bkit/core/.bkit/router.md: 37, 44
STILL CORRECT — .bkit/core/.bkit/templates.md: 1055
STILL CORRECT — .bkit/core/.bkit/trackers.md: 135
STILL CORRECT — .bkit/core/.bkit/workflows.md: 122, 137, 160, 161, 164, 169, 185, 217, 299, 300, 335, 346, 375, 492, 498, 502, 520, 523, 688, 749, 904, 905, 937, 967, 1442, 1448, 1560, 1569, 1580, 1581, 1695, 1771, 1781, 1785, 1787, 1801, 1894
STILL CORRECT — .bkit/core/engine/checks/after/host-permissions.ts: 303
STILL CORRECT — .bkit/core/engine/checks/before/env.ts: 54
STILL CORRECT — .bkit/core/engine/checks/status-holes.ts: 679, 942, 983, 1024
STILL CORRECT — .bkit/core/engine/commands/workflow/branches.ts: 593, 881, 934
STILL CORRECT — .bkit/core/engine/commands/workflow/disk.ts: 15
STILL CORRECT — .bkit/core/engine/commands/workflow/fids.ts: 18, 79
STILL CORRECT — .bkit/core/engine/commands/workflow/ledgers.ts: 305
STILL CORRECT — .bkit/core/engine/commands/workflow/locks.ts: 1
STILL CORRECT — .bkit/core/engine/commands/workflow/prs.ts: 1572
STILL CORRECT — .bkit/core/engine/commands/workflow/repo.ts: 88
STILL CORRECT — .bkit/core/engine/commands/workflow/status.ts: 1, 308, 1439
STILL CORRECT — .bkit/core/engine/commands/workflow/tests-base.ts: 876
STILL CORRECT — .bkit/core/engine/commands/workflow/workflows.ts: 4409, 4559, 5386, 5391
STILL CORRECT — .bkit/core/engine/commands/workflow/worktrees.ts: 1, 7, 712, 2304, 2793
STILL CORRECT — .bkit/core/engine/install/modules/__fixtures__/v6.0.0/.github/workflows/bkit-cloud.yml.fixture: 73
STILL CORRECT — .bkit/core/engine/shared/timeouts.ts: 33
STILL CORRECT — .bkit/core/hooks/preflight-tracker.sh: 155
STILL CORRECT — .bkit/core/prompts/bkit-audit-generate.md: 105, 212
STILL CORRECT — .bkit/core/workflows/bkit-build.md: 83, 279, 701, 793, 821, 1277, 1330, 1354, 1378, 1465, 1478
STILL CORRECT — .bkit/core/workflows/bkit-debug.md: 68, 325, 356, 398, 411, 426, 554, 572, 732, 758, 906, 921
STILL CORRECT — .bkit/core/workflows/bkit-design.md: 54, 220, 222, 638
STILL CORRECT — .bkit/core/workflows/bkit-plan.md: 54, 450, 497, 534
STILL CORRECT — .bkit/core/workflows/bkit-ship.md: 53, 248, 255, 278, 292, 706
STILL CORRECT — docs/deployments.md: 660, 720
STILL CORRECT — docs/observability.md: 325, 381
STILL CORRECT — docs/security.md: 32, 294, 296
STILL CORRECT — docs/setup.md: 92
STILL CORRECT — docs/testing.md: 843, 861, 882, 895, 973, 990, 996, 1013, 1015, 1017, 1024, 1034
STILL CORRECT — .agents/skills/bkit-*/SKILL.md, .agents/skills/manage/SKILL.md and the .agents/plugins/bkit/ copies are generated from the sources above; their hits are the same lines
STILL CORRECT — docs/testing.md rows that name Step 1 or Step 2, read row by row: 845, 847, 878, 890, 990, 994, 1014, 1034, 1037 (line 1034 as edited)
NOTE — .bkit/core/engine/commands/workflow/workflows.ts:4409 help text names `bkit locks acquire` as the source of the lock token; the verb still returns it, so it is left
CHECK — `pnpm bkit:generate` exit 0 on its second run; the first run exited 1 on the `.bkit/instructions.md` entry of Gap 2, before that line was edited
CHECK — exit 0: pnpm build, pnpm bkit:text:ceiling check (rules 6095, prompts 89840, workflows 55281), pnpm bkit:lint:prose (0 errors), pnpm exec tsc --noEmit
CHECK — named test files pass: render/hosts, render/trackers, commands/workflow/status (138 passed after the assertion change), audits/workflows/{workflow-shape, sensitive-files, local-gate-audit, question-option-format, owner-wait-rows, ask-point-authority, untrusted-fence, generated-marker}, audits/repo/{shipped-docs-refs, agent-wording}, tools/{instructions, instructions-sources}, checks/status-holes
CHECK — after the Gap 2 entry, exit 0: tools/instructions-coverage.test.ts (38 passed; it failed 1 before the edit), tools/instructions.test.ts (154 passed), audits/workflows/sensitive-files.test.ts (39 passed), `pnpm bkit:text:ceiling check` (rules 6095, prompts 89840, workflows 55281)
CHECK — bkit tests changed exit 1 (`failed: related, instructions`): related had 1 failed of 10481, the EPIPE flake in commands/launch.integration.test.ts, which passed alone with no code change (112 passed, 6 skipped); named, lint, format, prose, types, slop, mirror, graph and tables did not fail; instructions failed on the Gap 2 entry. That run was before the Gap 2 entry was edited and was not repeated, as the caller directed: the workflow's group gate covers the changed files after verify. An earlier call of the same command was stopped by my 598-second time limit (exit 124)
