Verdict: CONCERNS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 1: TASK 5 docs/observability.md logging text — the line-215 bullet names the `Tracker not wired` log and every reason a start logs when it exits 3 (docs/observability.md:215)
DONE — Gap 2: TASK 5 .bkit/core/.bkit/workflows.md start exits — a refused setup reads exit 3, and the exit-80 bullet gives the issue-fetch / blocked-by and prs-probe routes; copy rebuilt by pnpm bkit:generate (.bkit/core/.bkit/workflows.md, .bkit/workflows.md)
CHANGED — .bkit/core/.bkit/workflows.md (line numbers approximate): 117 Step 1 rebase; 232 exit 3; exit-80 sub-bullets; status-log table row (~317, file printed by workflows start); Inputs written by Step 2; rebase tier table ~904; PUSH_MODE ~957; pause table ~1137; Issue blockers ~1560; GitHub calls table ~1579-1580; FID rules ~1781, ~1787, ~1793, ~1801; ~1929 tasks printed by workflows start
CHANGED — docs/deployments.md:670,679 (prepare-input commit); .bkit/core/.bkit/README.md workflow steps items 3-4 (~26) and the warning at ~220; .bkit/core/.bkit/providers.md ~176; .bkit/core/.bkit/trackers.md:134,218; .bkit/core/.bkit/pipeline.md:272
CHANGED — comments only: checks/status-holes.ts ~37-40, ~621, ~1217; commands/comply.ts:134; commands/workflow/worktrees.ts:3; commands/workflow/workflows.ts:4-7 and ~4169; commands/workflow/repo.ts:1-2,8; render/hosts.ts ~669-671; audits/workflows/ship-invariants.test.ts ~389-394; audits/workflows/workflow-shape.test.ts:3464; audits/workflows/workflow-lock-snippet.integration.test.ts header (all under .bkit/core/engine/)
CHANGED — generated: .bkit/{README,pipeline,providers,trackers,workflows}.md, .bkit/version, dist/{checks/status-holes,commands/comply,commands/workflow/repo,commands/workflow/workflows,commands/workflow/worktrees,render/hosts}.js
STILL CORRECT — .bkit/core/.bkit/workflows.md 163, 175 and 298 (exit 7 = split month bucket, still from start), 876, 883, 1073, 1293, 1446-1466 (exit codes of the worktrees setup verb), 1528, 1546-1550, 1567, 1580-1635 (ship Step 2), 1618, 1942-1946, 2022 (not from this build), 2036-2039; .bkit/core/.bkit/cli.md 31-41; docs/testing.md 845-890, 882, 990-996, 1013-1015; docs/deployments.md 662, 683, 720; docs/observability.md 196, 299, 381; docs/security.md 294, 304; docs/data-schema.md 68, 84
STILL CORRECT — engine comments: status-holes.ts 15, 65, ~1147-1155; fids.ts; prs.ts; shared/bkit-latest.ts; checks/before/index.ts ~106-118; test comments workflows.test.ts ~5303 and worktrees.test.ts ~632
LEFT — needs a code change: the render rule near .bkit/core/engine/render/hosts.ts:726 matches the text `→ `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.`, which no workflow holds now
LEFT — docs/decisions.jsonl: the summary of `test-suite-guard-reasons` still says the ship step keys are frozen; another agent writes that ledger
CHECK — pnpm build, pnpm bkit:generate, pnpm bkit:text:ceiling check (rules 6095, prompts 89840, workflows 55281), pnpm bkit:lint:prose (0 errors), pnpm exec tsc --noEmit: exit 0. This round edits no workflow file, so the top part of bkit-build changes by 0 characters
FLAKE — bkit tests changed exit 1: one case each in the related and named stages of commands/launch.integration.test.ts failed with spawnSync git EPIPE (a file this round does not change); the file alone then passed (112 passed, 6 skipped); the lint, format, prose, types, slop, instructions, mirror, graph and tables stages did not fail; row appended to docs/failures.jsonl
