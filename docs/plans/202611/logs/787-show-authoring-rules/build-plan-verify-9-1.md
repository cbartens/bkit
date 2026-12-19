Verdict: PASS
Failures: 0
Fixable: false
Tasks: 30, 31
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 30: `.bkit/core/.opencode/plugin/bkit-guardrails.js` splices `gateguard-engine.js` after `guardrails-advice.js`, declares `GATEGUARD_PROCESS_PERSISTS = true`, passes `session` to `composeAdvice`, holds the `edit` tier once through `adviseOnceDelivery("guardrails", sessionID, JSON.stringify([dir, c]), advice.text)`, and acknowledges `advice.selected` only when `delivered`. The `refuse-once` branch acknowledges after a first-call hold. The `deny` / `ask` results, the `read` / `webfetch` guards, the exports and the driver are unchanged. The header comment is updated. `gateguard-parity.integration.test.ts` has `opencode` in `ShellHost`, `SHELL_HOSTS`, `GUARDS`, `shellPayload` and `BUDGETS` (`{ limit: 8000, unit: "chars" }`), and runs it through a child-process runner. Both Derived Test Matrix rows for group 9 (`holds an OpenCode shell edit once with its authoring checklist`, `acknowledges the checklist an OpenCode fetch-plus-edit hold showed`) are in task 30's `DONE WHEN` / `TEST FIRST`, and they exist in `guardrails-parity.integration.test.ts`.
- Task 31: the `providers.md` Shell-as-edit-channel row, the `gateguard-engine.js` part row, the OpenCode `guardrails` parts line and the OpenCode edit-tool row are updated. The `prompts.md` Guardrails row and the three `docs/testing.md` rows are updated too. `rg -n -i 'except opencode|not on opencode'` over `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `docs/testing.md`, `.bkit/providers.md` and `.bkit/prompts.md` returned exit 1 (no match). A known-hit check on the same file found 123 `opencode` lines in `.bkit/core/.bkit/providers.md`. The installed mirrors `.opencode/plugin/bkit-guardrails.js`, `.bkit/providers.md` and `.bkit/prompts.md` were rewritten by `upgrade` in the diff.
- Checks run in this verify: `pnpm exec vitest run` on `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-dogfood.integration.test.ts`, `dogfood-noop.test.ts`, `dogfood-templates.test.ts` and `render/parts.test.ts`: 6 files passed, 629 tests passed (263 s). `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 and reported no drift. Its advisories include a `BKIT_GH_TOKEN` notice, which appears because the caller requires `unset BKIT_GH_TOKEN`.
- Unplanned test change 1, `the rendered OpenCode guardrails plugin carries GateGuard checklists and the shell-write guard and checks webfetch against the allowlist`: this change follows from the planned behaviour and does not loosen a check. Task 30 requires the template to splice `gateguard-engine.js`, so the old `not.toContain("gateguard-engine.js")` assertion and the absence checks for `GATE_CONFIG_PATTERNS`, `investigationChecklist` and `reuseChecklist` (all defined by that engine) could no longer hold. They are replaced by positive assertions on the template part and on `shellTargetBlocks` / `acknowledgeSelected`, the engine functions the new edit path calls (both confirmed in `.bkit/core/hooks/gateguard-engine.js:345` and `:365`). Every shell-write guard, `classifyShell`, `composeAdvice`, `lexShell`, `KNOWN_WRITERS`, `shellEditTargets` and webfetch assertion is kept.
- Unplanned test change 2, `MATRIX_HOST_ROWS` `git checkout -- a.txt`: this change follows from the planned behaviour and does not loosen a check. In the three `feature/clean/*` contexts, the command is a shell edit with nothing to lose. OpenCode now holds the `edit` tier once, exactly as Antigravity does, so its expected verdict becomes `refuse-once` instead of the inherited run-through. That is stricter than before, not looser. The row is shared with Antigravity through `CHECKOUT_EDIT_HOLD`, and the other contexts keep their inherited expectations.
- Test-first audit `build-tests-green-9-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Taken over: `keeps rendered classification advice and acknowledgement equivalent` and `bounds rendered cold-start time and complete response size` (both from task 12). Their diffs match task 30's `DONE WHEN`: `python3 gen.py` and `cat` stay silent, an unresolved `"$FILE"` target keeps the "cannot be determined" notice, and the OpenCode cold-start budget is 8000 chars with an assertion that the maximum input carries the shell notice. No gap.
- Not judged as group 9's deliverable, per the caller: the `dev` merge 4936e6415 (`planned-test-lock`, `workflow/steps.ts`, `workflow/tests.ts`, `dist/`, `DETAILS.md`, `docs/capabilities.md` and others) and 409aa8311 (the restored 910 plan log).
- Decision records: `build-decision-2-1.md` (the plan review that accepted group 9) and the sensitive-file approval in the brief cover the guard-file change. No gap needed a decision record. There is no `bkit-text-ceiling.json` change in the diff. `docs/observability.md`: the change adds no new error path; the plugin still lets the command run on its own errors.

## Identified Gaps Log

None
