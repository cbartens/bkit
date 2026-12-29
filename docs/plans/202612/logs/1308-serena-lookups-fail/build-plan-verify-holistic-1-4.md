Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1,2,3,4,5,6,7,8,9,10,11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3.

## Integration Gaps

0. The setup-tip integration gap from attempt 3 is closed. The contexts, host launchers, return-switch eligibility result, workflow routes, restoration and workspace alias agree under the recorded decisions.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` covered the original group. Attempt 2 covered all three groups; its subsequent remediation record preserves the ceiling and wider-gate history. Attempt 3 found one setup-tip reconciliation gap. `build-plan-gaps-remediate-holistic-1-3-log.md` records its correction. Group 1's guarded host-config gap was repaired by the owner; Group 2's lost workspace-plugin coverage was restored, and Task 11 resolved its remaining alias assertion conflict.

## Notes

Verified checkout `/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail`, branch `feat/1308-serena-lookups-fail`, HEAD `4bb858c0957d7a21727376d8e3a14b6d9e3378ee`. This attempt created only this report. No tests, builds, installs, live probes, settings changes or commits were run. Execution claims below refer to recorded results, not new execution by this verifier. The caller retains responsibility for the next workflow gate on the final candidate.

Tasks 1–3: the switching context contains the project exclusions plus file-reading and memory exclusions; the locked context also excludes activation. Project defaults retain read-only and no-memories settings. The launcher supplies absolute checkout/context paths, checks required files and Node/npm, and preserves local, cloud and PATH Serena discovery. All five host snippets use it. Read-only byte comparisons in this attempt confirmed all seven adopted `scripts/serena/` files match their templates. The workspace plugin matches its template after the sole approved `serena` to `serena_ws` key replacement. Task 11 supersedes the original identical-key assertion. The Group 1 verification records supply the real-server empty-folder, worktree tool-list and branch-only-symbol evidence; these actions were not repeated.

Setup-tip reconciliation: compared the current source and built output with `ab775ddee`. Both exact baseline strings are retained in `.bkit/core/engine/checks/tips/catalogue.ts` and `dist/checks/tips/catalogue.js`: enable the workspace plugin, and ensure Node/npm are available. The former global-removal advice is replaced. The current setup documentation retains the existing global registration and uses a distinct workspace key. Unrelated compaction differences against that newer baseline are outside this plan and were not treated as Serena regressions.

Tasks 4–5: all 46 source dispatches retain the scoped-search suffix, with counts build 16, debug 6, design 11, plan 8 and ship 5. Each workflow has a fenced `worktrees serena-check` invocation and a labelled route requiring both verified per-chat desktop-parent isolation and `canSwitch`; the fallback explains `reason` and searches `searchRoot`. The authoring record supplies the matching five-source/25-installed-copy check, shared-instruction sync and render evidence. The four Documentation Updates rows and setup-skill pointer are present. The later recorded isolation policy supersedes the original unconditional-switch wording; the earlier reports explain the omitted prefix-only retired clauses.

Tasks 6–8: setup leaves workflow worktrees untrusted, explains `activation_command` and `ls_path`, and describes bundled TypeScript defaults. `serenaWorktreeCheck` reads actual target files and emits `canSwitch`, `reason` and absolute `searchRoot` without activation. Existing real-file and CLI tests cover excluded activation, missing/unreadable configuration, local overrides, unsupported modes and the multiline `default_modes` regression with the shipped blank-value positive control. All five workflows condition restoration on an actual switch, verify the main root, and report failure with main-root scoped search. Failure paths and normal closes call restoration, including both Build closes; Ship restores before flush can remove the worktree. The shared rule also covers handover and early exit.

Task 9: Cursor, OpenCode and Antigravity use the locked default. The Claude/Codex flag selects a context without proving isolation or authorizing activation. Guidance keeps unverified modes, subagents, workers, CLI, cloud, Pi and future hosts on the opened checkout and requires explicit target-directory search before relative lookups. `git grep` and host directory-scoped search cover unavailable `rg`. The supplied Group 2 records establish the five desktop measurements and all 20 scoped-search checks, with standalone switch-back trials separate. This report relies on that recorded owner evidence and makes no new host-measurement claim.

Tasks 10–11: both contexts exclude `get_current_config`. The taken-over adoption test checks the exact sole template/workspace keys, one replacement anchor each, the exact ADOPTED policy and every remaining byte. Other copy, obsolete-file and ignore checks remain. The restored MCP round-trip check discovers the actual workspace plugin with no global configuration before checking its separate consumer/global fixtures.

Test-first review: Group 1's two null deletion-reference findings refer to absence assertions and archived plans, as resolved in its verification records; they are not outstanding callers. Group 2 and Group 3 green audits report Enforced true, PASS, Gaps 0 and Unproven 0. The Task 9 launch/plugin/Cursor takeovers and Task 11 Taken over / Updated tests diffs preserve the planned behavior: actual subprocess arguments, absolute roots, restricted PATH, selected policy, missing-context failure, exact alias and remaining launch bytes. No unresolved test-loosened gap remains. No Unproven or Already landed test needs a new owner disposition.

Execution evidence: Group 1 attempt 2 records 605 passing tests; the task log records 134 worktree tests; Group 3 records 90. The authoring record reports 308 render tests and 981 focused tests in 15 files. The earlier remediation gate passed on snapshot `a5d4e42bc47f47e2421b7a4f9ef2ea1ea9f70c5d`; it is not evidence for subsequent edits. For the setup-tip repair, `tmp/verify-1308-wWp8tENj/tips-changed.log` records 42 files and 3,615 tests passed, lint/format/type checks passed, exitCode 0 and verdict PASS. Its non-blocking messages remain: `db unavailable: 3 GB free, needs 10 GB`, provision `cli` failed with exit 1, and `UNAVAILABLE in this environment: db, cli`. The process-supervisor warning is also retained. Earlier failed and incomplete gates are historical evidence, not silently reclassified here.

All Derived Test Matrix rows map to their tasks' DONE WHEN behavior and named TEST FIRST checks, including Task 11's takeover. Groups contain 5, 5 and 1 tasks within the supplied caps. No database boundary applies; filesystem and process boundaries have real temporary-file/CLI coverage. Launcher diagnostics use stderr and eligibility returns explicit reasons, consistent with `docs/observability.md`.

Decisions 1–4 preserve the plan acceptance, owner configuration repair, 1B-a / 2B-a / 3B-b directions and Task 11 Fix now mapping. The prior verification records identify decision 4 as headless, assumed false; it repairs rather than accepts a gap. No new acceptance was inferred. The text-ceiling reason change records the owner's raise, and the later reduction to 59,325 workflow words is no gap. `authoring-check.md` records 235 words saved, with prompts 86,042 and rules 5,591 unchanged.

Review limits: inspected relevant source, test, template, configuration and documentation hunks across the supplied 7,730-line feature diff, plus current implementations and recorded evidence. Repeated generated mirrors and unrelated historical ledger/baseline content were not all reread line by line. Some combined displays were capped; relevant task, implementation, test and reconciliation sections were read separately. This is functional plan verification, not a newly executed full gate or an offensive review.

## Identified Gaps Log

None

