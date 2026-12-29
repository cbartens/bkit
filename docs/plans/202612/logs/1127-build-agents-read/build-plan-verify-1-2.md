Verdict: CONCERNS
Failures: 6
Fixable: true
Tasks: 3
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

`build-plan-verify-1-1.md`: four fixable gaps; `build-plan-gaps-remediate-1-1-log.md`: two fixed, Task 4 and Task 5 still blocked.

## Notes

Judged all five tasks against the supplied briefs, current group diff `build-diff-1-2.md`, and the plan's Architecture and Task 2 contract at HEAD `1e433d80b68298e55833ae833eca83ab9e1cf1bf`. Task 3 remains satisfied; the other tasks have the gaps below. New checks wrote full output to `tmp/1127-verify2-*.log`; no tests were rerun, no source or planned test was edited, and no commit was made.

Previous Task 1 empty-summary and Task 2 indented-reference gaps are resolved. The group diff adds two regression cases without loosening existing expectations, moves summary evidence creation inside the actual read match, and rejects whitespace-prefixed historical lines before matching paths. Direct probes confirm ordinary logs without skill evidence omit Skills and indented references yield no installation. `tmp/1127-fix1-green.log` records both affected files passing, 152 tests. These resolved defects are not counted again.

`build-tests-green-1-2.md` is enforced and records 13 planned tests passed, one Task 4 not-green, zero unproven, and no updated/already-landed/taken-over entries (`tmp/1127-green-1-2.log`). Its failed file had 79 passed and one failed test. The failure remains `AssertionError: expected [ 'ship-bookkeeping-push', …(8) ] to deeply equal [ 'ship-bookkeeping-push', …(11) ]`. This report does not classify it as test-loosened: the test has not been rewritten. Fixing a planned test through a takeover is fixable under the verification contract.

The supplied generation re-entry log records four render files and 309 tests passing after the earlier `Error: Vitest tests lock exited before readiness (75)` attempt. That earlier failure remains evidence, not a new unresolved generation gap. The supplied changed check reports one failure and 3224 passed tests: `shared-checkout.integration.test.ts` / `close commit tree excludes foreign files`, caused by `spawnSync git ETIMEDOUT` on `hash-object -- .bkit/issues.jsonl`. The remediation report records it under the existing failure key. It is not named by this group's DONE WHEN or TEST FIRST and belongs to the workflow gate route, so it is not an additional task gap here.

The ceiling check executed once in this attempt and exited 0: `rules 5591, prompts 86042, workflows 58541` (`tmp/1127-verify2-ceiling.log`). The previously reviewed scoped reason change in `bkit-text-ceiling.json` remains the owner's raise and is no gap. The new group diff leaves prompt/workflow sources, catalogs and instruction clauses unchanged from attempt 1; Task 3's earlier five named-file passes, zero-drift check, and all-host render proof still apply. The added tests are within the stated group caps. All 14 Derived Test Matrix rows remain assigned to owning DONE WHEN test files; the newly identified input/output variants need coverage in those tasks.

Documentation inventory, catalogs, mirrors and plan-time decision/deferral rows remain present. The recommendation CLI documentation is generated from the currently wrong mandatory-artifact interface and must follow its correction; failure-ledger closure is the remaining Task 5 documentation gap. The plan-currency report's sub-step 9 locator remains honored. `build-decision-1-1.md` accepts the plan's missing Narrative, not any implementation gap; no supplied record accepts the six gaps below.

The source missing-registry branch was independently inspected; the runtime recommendation probe used an existing fixture whose registry was present, so no missing-registry runtime result is claimed. Existing fixture inputs were preserved. New findings were sent to the orchestrator for failure-ledger recording within its authorized writer scope. Foreign ledger/status edits were preserved.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/context.ts` `parseGroupSkills` rejects planned valid mapping forms: it extracts only backticked spans and restricts names to A-Za-z0-9_- instead of the plan's A-Za-z0-9._- grammar. With an existing vitest/SKILL.md, the backticked control returns that path but the bare token returns an empty group; dotted names are also rejected. The plan Architecture explicitly permits bare comma/space-separated paths and dotted names. Extend the context tests for those valid inputs while retaining traversal rejection. Evidence: tmp/1127-verify2-parsers.log. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/skills.ts` skill-path parsing is narrower than the planned historical/read contract: priorBuildInstalls misses a folder path without a trailing slash and dotted names; readSkillsInBuild misses linked markdown reads and dotted names; reportRows also cannot retain dotted skill names on resume. Controls using a plain name and SKILL.md pass, while the planned valid variants return empty sets. This can turn a previously installed or read skill into don't promote and discard dotted-skill report rows on resume. Cover the plan's shared path/name grammar in historical, read-log and report parsing. Evidence: tmp/1127-verify2-parsers.log and reportRows source. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/skills.ts` `recommend` does not implement its planned public command contract: --artifact is mandatory, its JSON is {artifact,skills} instead of {recommendations,skipped}, and the missing-registry branch warns but still evaluates candidates and never emits skipped:no-registry or the planned Skipped artifact line. The real CLI without --artifact exits 2 with missing required flag --artifact; an in-process command against the existing fixture emits only artifact and skill names. Restore the optional artifact and explicit skip/result contract and sync CLI docs/tests. Evidence: tmp/1127-verify2-cli.log, tmp/1127-verify2-recommend.log, and the registry branch in skills.ts. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/skills.ts` loses the evidence needed for promotion recommendations: prior installations and reads are collapsed into Sets, no priorBuilds/readLogs are retained, and reasons omit the earlier FIDs and current log filenames. When both conditions hold, evaluateUnlistedSkills reports only Installed by an earlier build, dropping the read evidence. The plan Architecture requires both source lists and a combined reason when both exist. Preserve and render those sources, including through resume, and verify them in the owning tests. Evidence: tmp/1127-verify2-parsers.log and tmp/1127-verify2-recommend.log. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` — not-green persists in build-tests-green-1-2.md: the extractor sees only steps finish keys and omits ship-start-workflow, ship-close-workflow and ship-worktree-setup. The planned test still needs an authorized takeover reflecting the existing canonical lifecycle recording; changing workflow completion commands to satisfy its extractor is not required. — Fixable: true
TASK 5: `docs/failures.jsonl` still reports TRIAGED for build-installs-skills-that-no-code-writing-agent-is-told-to-open, with no same-key CLOSED revision. Generation re-entry succeeded, but the task's DONE WHEN and Documentation Updates closure remain incomplete while implementation/test gaps are unresolved. Evidence: tmp/1127-verify2-ledger.log. — Fixable: true
