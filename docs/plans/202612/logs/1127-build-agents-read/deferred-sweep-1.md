Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

- **Build log shows per-group `SKILL.md` paths given and read, on each supported host** (`Delivered`) — `parseGroupSkills` and `### Skills to read` in `.bkit/core/engine/commands/workflow/context.ts:1223,1391,1820`; `buildSummary` `## Skills` in `.bkit/core/engine/commands/workflow/summary.ts`; `SKILL — read:` contract in `.bkit/core/prompts/bkit-build-plan-{tests,tasks,gaps-remediate}.md` and `.bkit/core/prompts/bkit-build-install-skills.md`; all five host mirrors updated and verified by `.bkit/core/engine/render/hosts.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`.
- **Ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason** (`Delivered`) — `bkit skills recommend` and `bkit skills prune --artifact` in `.bkit/core/engine/commands/workflow/skills.ts`; Step 7 wiring and post-prune summary refresh in `.bkit/core/workflows/bkit-ship.md:634-650`; `## Pruned Skills` rendering in `.bkit/core/engine/commands/workflow/summary.ts:1298-1302`; verified by `.bkit/core/engine/commands/workflow/skills.test.ts`, `summary.test.ts` and `ship-invariants.test.ts`.
- **Skill installed by an earlier build is recommended for keeping** (`Delivered`) — `priorBuildInstalls` and `readSkillsInBuild` in `.bkit/core/engine/commands/workflow/skills.ts:76,82,234,240`; `keepPinnedInstalls` in `.bkit/core/engine/commands/workflow/steps.ts`; verified by `.bkit/core/engine/commands/workflow/skills.test.ts` and `steps.test.ts`.
- **Close `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl`** (`Delivered`) — verified `status: CLOSED` via `node dist/cli.js ledgers query --ledger=failures --key=build-installs-skills-that-no-code-writing-agent-is-told-to-open`.
- **All 25 plan tasks (Groups 1–7, including challenge round 1 and 2 remediations)** (`Delivered`) — all 25 of 25 tasks ticked in `docs/plans/202612/1127-build-agents-read-plan.md`, verified PASS in `docs/plans/202612/logs/1127-build-agents-read/build-plan-verify-holistic-1-4.md` and `run-tests-2.md` (attempt 2 PASS, 0 failures).

## Blocking Deferrals

None

## Test Coverage Review

None (`node dist/cli.js branches scan-diff --disabled-tests --base=dev` returned `found: false`, `paths: []`, `disabled: []`).

## Exempt Deferrals

- `1127-alternative-skill-installer-evaluation` — Replacing `npx skills` with an alternative installer (`#953`). Declared out of scope in `docs/plans/202612/1127-build-agents-read-plan.md` § Out of Scope (2026-12-16). Triage: `Exempt`.
- `1127-debug-workflow-skill-path-handoff` — Handing `SKILL.md` paths to `/bkit-debug` code-writing agents. Declared out of scope in `docs/plans/202612/1127-build-agents-read-plan.md` § Out of Scope (2026-12-16). Triage: `Exempt`.
- `1127-backfill-historical-build-install-skills-logs` — Back-filling historical `build-install-skills.md` logs into the pinned `## Newly Installed` bullet shape (requires separate owner-approved migration). Declared out of scope in `docs/plans/202612/1127-build-agents-read-plan.md` § Out of Scope (2026-12-16). Triage: `Exempt`.
- `1127-measure-skill-read-code-quality-impact` — Measuring whether reading installed skills improves build code quality. Declared out of scope in `docs/plans/202612/1127-build-agents-read-plan.md` § Out of Scope (2026-12-16). Triage: `Exempt`.
- `1127-per-skill-reference-read-policy` — Broader per-skill reference-file read policy beyond Q1's task-matched index links. Declared out of scope in `docs/plans/202612/1127-build-agents-read-plan.md` § Out of Scope (2026-12-16). Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-skills-ts-301-a6c8db49` — LOW build challenge finding (round 1) at `.bkit/core/engine/commands/workflow/skills.ts:301`, `reason: low-severity`. Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-summary-ts-1279-358bbd03` — LOW build challenge finding (round 1) at `.bkit/core/engine/commands/workflow/summary.ts:1279`, `reason: low-severity`. Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-skills-ts-179-704995c9` — LOW build challenge finding (round 1) at `.bkit/core/engine/commands/workflow/skills.ts:179` (told privately), `reason: low-severity`. Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-skills-ts-301-60f9af56` — LOW build challenge finding (round 2) at `.bkit/core/engine/commands/workflow/skills.ts:301`, `reason: low-severity`. Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-summary-ts-1279-4d515eb6` — LOW build challenge finding (round 2) at `.bkit/core/engine/commands/workflow/summary.ts:1279`, `reason: low-severity`. Triage: `Exempt`.
- `1127-build-agents-read-challenge-low-bkit-core-engine-commands-workflow-skills-ts-179-197865bb` — LOW build challenge finding (round 2) at `.bkit/core/engine/commands/workflow/skills.ts:179` (told privately), `reason: low-severity`. Triage: `Exempt`.
- Note (advisory): `build-decision-1-5.md` Q4 recorded an assumed acceptance (`by: headless`, `assumed: true`) for updating decision row `1127-build-skills-read-by-path-via-brief` in `docs/decisions.jsonl` (flagged for owner confirmation at ship in `build-summary.md`).

## Lazy Deferrals

None

## Handover Notes

None
