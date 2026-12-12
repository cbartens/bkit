Verdict: PASS
Failures: 0
Fixable: false
Tasks: 26, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 26: `.bkit/core/workflows/bkit-plan.md:281` now passes `Invocation id: {INVOCATION}` to the `@bkit-plan-generate` PENDING rerun, and `:427` and `:552` pass `Invocation id: {UPDATE_INVOCATION}` to the `@bkit-plan-update` fix reruns. Each `UPDATE_INVOCATION` is held earlier in the same step (`:411`, `:539`). Every decision-writing dispatch in `.bkit/core/workflows/*.md` (`bkit-plan.md:277`, `:281`, `:290`, `:412`, `:416`, `:427`, `:540`, `:552`, `bkit-build.md:1270`, `bkit-debug.md:642`) is covered by the new test. The `.bkit/instructions.md` entries, the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` and every host mirror (`.claude`, `.cursor`, `.opencode`, `.agents/skills`, `.agents/plugins`) carry the new text. No tracked file outside `docs/plans/**` keeps the old rerun Context. `pnpm exec vitest run .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`: 19/19 passed, including `every dispatch of a decision-writing subagent hands it an Invocation id`. Its Derived Test Matrix row is plan line 140.
- Task 27: the owner revised this task (commit be92b997f). The DONE WHEN is now "No engine change", with a `TEST EXCEPTION` dated 2026-12-12, and the plan box is `[x]`. Checks: plan line 292 says legacy `accepted by owner` rows are protected by the corrector instructions only; `.bkit/core/prompts/bkit-utility-update-decisions.md:67` names legacy accepted-by-owner rows as owner rows it never corrects; the `ledgers.ts:2002` refusal is still limited to an explicit `decided.by` `owner`. The dropped planned test `an agent revision of a legacy accepted-by-owner decision key is refused before any write` is gone from `.bkit/core/engine/**`. `rg` returned no hit for that name, and the same search returned the known hit for the Task 26 test name. No Derived Test Matrix row names it. The owner's choice is recorded in `docs/decisions.jsonl` key `1180-rules-one-decision-task-27-legacy-owner-rows-accepted` (rationale `accepted by owner: ...`, not assumed).
- Test-first audit (`build-tests-green-8-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`, Task 26 red then passed. The Task 27 test exception was honoured. There are no `Taken over`, `Updated tests` or `Already landed` sections.
- No earlier verify report or remediation log exists for group 8. The supplied decision records `build-decision-1-*` and `build-decision-2-1` cover earlier groups and do not bear on this group.

## Identified Gaps Log

None
