Verdict: FAIL
Failures: 4
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-5-1.md` (no `partial diff coverage` marker; `scripts/gate/bkit-text-ceiling.json` is not in the group diff, and `git log` shows its last change is the owner's Q140 B raise `ae7902c49`, before this group).
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` run in the worktree: 424 passed, including both group 5 tests and the TASK 4 test.
- TASK 17: Step 6 wording matches `.agents/skills.md` lines 15-16, and the same sentence is in `.bkit/instructions.md` and all five host mirrors (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`). The only unmet part is the ceiling check, which needs the owner's own raise (rule settled in `build-decision-1-3.md` Q1, answered by the owner, not assumed).
- TASK 18: the prompt side is done in the source, `.bkit/instructions.md` and all five mirrors. The workflow still hands the raw mapping to the holistic agent. The plan treats `bkit-build-plan-gaps-remediate.md` and `bkit-build.md` as sensitive files, and neither TASK 18 change has an owner-approved `Sensitive-file changes` entry, so both the landed edit and the missing `Read:` change need an owner decision.
- The ceiling overrun of 50 words splits as TASK 17 +15 and TASK 18 +35 (the shared-clause parenthetical adds 8 words to each of the three writer prompts, plus the Holistic line).
- Test-first audit `build-tests-green-5-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision records read: `build-decision-1-1.md` to `build-decision-1-4.md`; none accepts a group 5 gap.
- `build-plan-current.md` (`CONCERNS`, TASK 4 locator `:1048` to `:1064`) concerns TASK 4's plan wording only; the Holistic `Read:` line is now at `bkit-build.md:1065`.

## Identified Gaps Log

Gaps: 4
TASK 17: `pnpm bkit:text:ceiling check` exits 1 (prompts 86200 words against the ceiling of 86150, over by 50: `bkit-build-plan-gaps-remediate.md` +19, `bkit-build-install-skills.md` +15, `bkit-build-plan-tasks.md` +8, `bkit-build-plan-tests.md` +8); `scripts/gate/bkit-text-ceiling.json` is unchanged since the owner's Q140 B raise (`ae7902c49`), so the owner's own `pnpm bkit:text:ceiling update --reason "..."` for group 5's words has not run, and no agent may run it or trim text to fit (rule from `build-decision-1-3.md` Q1) — Fixable: false
TASK 18: the change to `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (Process step 4 Holistic line and the shared `build-skill-reads` sentence) landed with no plan `Sensitive-file changes` entry naming it; the plan's entries for that file cover only TASK 11 (Q99 A) and TASK 13 (Q140 B), so the owner has not approved this exact change — Fixable: false
TASK 18: `.bkit/core/workflows/bkit-build.md:1065` (Step 10 sub-step 9 Holistic `@bkit-build-plan-gaps-remediate` `Read:` line) still supplies `build-install-skills.md` and supplies no `build-brief-{group}-{n}.md`, so the raw `Skills by Group` mapping still reaches the holistic remediation agent and the group brief the prompt now tells it to read is not in its inputs; closing it edits `bkit-build.md`, a sensitive file with no plan entry for this change, and takes over the TASK 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` (it asserts `Read:[^\n]*build-install-skills\.md`) — Fixable: false
TASK 18: decision `1127-build-skills-read-by-path-via-brief` in `docs/decisions.jsonl:801` still says `@bkit-build-plan-gaps-remediate` reads skills "from `build-install-skills.md` in Holistic mode"; the holistic source changed and the row was not updated (the execution log records `bkit ledgers append` refusing the row from the tasks step) — Fixable: true
