Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1,2,3,4,5,6,7,8,10,11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3.

## Integration Gaps

1. The setup tip from Group 1 retains earlier Antigravity advice instead of the repaired setup policy preserved by Group 2. The log below names the source, built output and baseline differences. Task 9 remains open for that reconciliation; its host-isolation and fallback behavior is satisfied.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` covered the original group. `build-plan-verify-holistic-1-2.md` covered all three groups. Group 1 attempt 2 closed the owner-applied host configuration gap; Group 2 attempt 2 restored workspace-plugin coverage; Group 3 verified Task 11's exact alias takeover. `build-plan-gaps-remediate-holistic-1-2-log.md` preserves the blocked ceiling and gate history, then records the owner update, wording reduction and passing changed-file and holistic checks.

## Notes

Verified `feat/1308-serena-lookups-fail` at `a4702e30794f07281ff8c015bf0a53db1b846d3c`. Read the supplied plan, execution logs, verification reports, remediation log, decisions, authoring record and relevant source/test/configuration/documentation hunks of the 7,709-line feature diff. This attempt changed only this report. No tests, build, generation, installation, settings changes, live probes or commits were run. Other agents' status changes were preserved.

Tasks 1–3: both lookup contexts exclude editing, shell, memory and project-listing tools. The locked context additionally excludes activation. The launcher checks the project/context files and Node/npm, resolves absolute roots, retains GUI and cloud binary discovery, and reports failures on stderr. All five host configurations use it. Read-only byte comparisons confirmed all seven adopted `scripts/serena/` files match their templates and the adopted plugin configuration differs only by the approved `serena` to `serena_ws` substitution. Task 11 supersedes Task 3's original identical-name requirement. Earlier Group 1 reports supply the real-server empty-folder, worktree tool-list and branch-symbol evidence; those live actions were not repeated.

Tasks 4–5: all 46 source dispatches retain their explicit directory instruction followed by `Use only text search there.` Counts are build 16, debug 6, design 11, plan 8 and ship 5. Each workflow has one fenced eligibility command after target-path resolution, a labelled route requiring both verified desktop-parent isolation and `canSwitch`, and a final fallback explaining `reason` and searching `searchRoot`. The four Documentation Updates rows and setup-skill pointer are present. The later recorded policy replaces the original unconditional-switch wording. The prior reports explain why prefix-only original directory clauses were not retired.

Tasks 6–8: setup leaves worktrees untrusted and explains `activation_command`, `ls_path` and bundled TypeScript defaults. The engine returns `canSwitch`, `reason` and an absolute `searchRoot` without activation. Its real-file/CLI coverage includes exclusions, unreadable configuration, local overrides, unsupported modes, the multiline `default_modes` regression and the shipped blank-value positive control. All five workflows define conditional restoration, verification of the main project, and explicit main-root fallback on failure. Failure paths call restoration; both Build closes and the Design, Plan and Debug closes call it. Ship restores before close/flush can remove the worktree. The shared restoration rule also covers handover and early exit.

Task 9: Cursor, OpenCode and Antigravity default to the locked context. The Claude/Codex launcher flag selects a context without establishing isolation or authorizing activation. Contexts and guidance keep unverified modes, workers, subagents, CLI, cloud, Pi and future hosts on the opened checkout, with explicit target-directory search before relative lookups. `git grep` and host directory-scoped search cover unavailable `rg`. The Group 2 reports record all 20 scoped-search checks and the five desktop trials; standalone switch-back trials remain separate. Those recorded measurements are evidence, not fresh measurements by this verifier. The remaining setup-tip reconciliation is the only integration gap found.

Tasks 10–11: both contexts exclude `get_current_config`. The taken-over adoption test checks the exact sole template/workspace keys, one replacement anchor each, the exact `ADOPTED` policy and all remaining launch bytes. Other copy, obsolete-file and ignore checks remain. The restored MCP round-trip test checks the actual workspace plugin while global configuration is absent, then checks its separate consumer/global fixtures.

Test-first review: `build-tests-green-1-2.md` lists eight passing tests and two null deletion-reference gaps. The current shipped-source hits are absence assertions in `dogfood-templates.test.ts` and `catalogue.test.ts`; archived plan references are historical, so neither is an implementation gap. `build-tests-green-2-2.md` and `build-tests-green-3-1.md` report Enforced true, PASS, Gaps 0 and Unproven 0. Reviewed Task 9's three Taken over diffs and Task 11's Taken over / Updated tests diffs: the launch, root, policy, missing-context, alias and remaining-byte expectations remain covered. No unresolved test-loosened gap remains. No Unproven or Already landed test entries need owner disposition.

Execution evidence: Group 1 attempt 2 records 605 passing tests; the task log records 134 worktree tests; Group 3 records 90. `wording-final-focused.log` records 15 files and 981 tests passed. `authoring-check.md` records successful shared-instruction sync, 308 render tests and the routing check across five sources and 25 installed copies. The remediation log and engine test-run row record the 82-file holistic fix gate PASS, exit 0, failures 0, on tested snapshot `a5d4e42bc47f47e2421b7a4f9ef2ea1ea9f70c5d`. The current checkout has subsequent routing-source and mirror changes, so that earlier gate is not claimed as the final snapshot's full gate. Its failures remain in history; the caller owns the subsequent required gate. Existing YAML fixture and process-supervisor warnings remain in the recorded output.

Every Derived Test Matrix row maps to its task's DONE WHEN behavior and named TEST FIRST check, including Task 11's takeover. Groups contain 5, 5 and 1 tasks within the supplied caps. No database boundary applies; subprocess and filesystem boundaries have real temporary-file/CLI coverage. Launcher stderr and structured eligibility reasons follow `docs/observability.md`.

Decisions 1 and 2 preserve the original plan acceptance and owner-applied configuration repair. Decision 3 preserves 1B-a, 2B-a, 3B-b. Decision 4 and the Group 3 report preserve the headless Fix now mapping to Task 11, assumed false; this repairs a gap rather than accepting it. No new owner acceptance was inferred. The changed text-ceiling reason records the owner's raise; the later reduction to 59,325 workflow words is no gap. The authoring record reports 235 words saved, with prompts 86,042 and rules 5,591 unchanged.

Review limits: repeated generated mirrors, unrelated historical ledger content and unrelated baseline differences were not all reread line by line. Capped displays were followed by relevant bounded reads; the review is not a claim of exhaustive reading of unrelated material. The setup-tip finding is ordinary functional reconciliation, with no host action or offensive review. Only the report is authorized for this agent; the caller should record the newly identified integration gap through the workflow's failure-ledger command.

## Identified Gaps Log

INTEGRATION: Tasks 2 and 5 (Group 1) do not fully agree with Task 9 (Group 2)'s preserved Antigravity setup policy. `.bkit/core/engine/checks/tips/catalogue.ts:124` still says a user-level registration “is removed with `agy mcp remove serena`”, while `.bkit/core/.bkit/templates.md` says to leave it in place and use a distinct workspace key. The approved repair baseline `ab775ddee` instead says to enable the workspace plugin and adds the Node/npm PATH prerequisite in `serenaTipText`; both baseline tip repairs are absent from the feature and its built `dist/checks/tips/catalogue.js`. Reconcile this setup advice with the already-recorded preservation direction, retain the workspace plugin and existing global registration, and preserve the named tip tests. Existing global detection suppresses this host target, so this finding does not claim an observed global deletion. The gap is the unreconciled shipped guidance, not the verified launcher or host-isolation behavior — Fixable: true
