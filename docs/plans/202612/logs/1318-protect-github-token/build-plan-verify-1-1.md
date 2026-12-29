Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 1 is satisfied:** the Antigravity clause in `.bkit/core/engine/checks/after/github.ts:104` names the Marketplace plugin sign-in first (where offered), then the `agy mcp add` command from `.bkit/core/.bkit/providers.md:680-686` with both headers, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text.
- **Unchanged wording:** the diff changes one line of the source. The action text before the Antigravity clause is the same, and the other three advisories are untouched.
- **Tests:** `vitest run .bkit/core/engine/checks/after/github.test.ts` passes 79 of 79 in this step, including the planned test and `tracker-setup-github action names every host's MCP config`. The red run failed on the missing guarded command, and the test-first audit has no gaps.
- **Built copy:** the action text in `dist/checks/after/github.js` is identical to the source. This step did not run a build.
- **Edge case:** the advised command, taken from the built text and run in `sh` with a stand-in for `agy`, stops with exit 2 when `BKIT_GH_TOKEN` is unset or empty, and runs when it is set. The real `agy` was not run.
- **Protected edit:** `build-decision-1-1.md` Q1 is answered Accept by `owner`, and `approvedSensitive` names this edit in the source and `dist/`. The change matches it.
- **Ledger rows:** the group diff adds two workflow-written rows to `.bkit/friction.jsonl`, which the brief's `Deviations` list does not name. They record failed tracker comments and are not part of the task's change, so they are not logged as a gap. The new row in `docs/failures.jsonl` is allowed there.
- **Not re-run:** the task log reports 15 permission-based cases failing in 8 untouched test files under uid 0. This step did not repeat that run. No `DONE WHEN` or `TEST FIRST` names those tests.
- **Outside this plan:** the `gh-mcp` tip in `.bkit/core/engine/checks/tips/catalogue.ts:398-400` still names `agy mcp add` without the safe steps. The plan already lists it as a separate proposal.

## Identified Gaps Log

None
