Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 6,7,8,10
Loosened: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers`

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None. First Group 2 verification attempt.

## Notes

Verified checkout and branch: `feat/1308-serena-lookups-fail`, HEAD `b0fcf94a8b9d8233b32a0dec20d431f016e0bbb2`. Scope is supplied Group 2 briefs, tasks 6–10, against `build-diff-2-1.md`; baseline repair comparison used `ab775ddee`. No implementation, plan, settings, trust, workflow history or personal configuration was changed.

Task 6: setup explicitly leaves worktrees untrusted, names `activation_command` and `ls_path`, and explains bundled TypeScript/indexing defaults. Task 7: `serenaWorktreeCheck` and its CLI entry return eligibility, a reason and an absolute search root without activating anything; explicit exclusions, unreadable/ambiguous settings and local/mode overrides refuse switching. The multiline `default_modes` regression and shipped blank-value positive control exist. Task 8: build, debug and ship restore the parent chat before closing; ship does so before `--flush`. Restoration is conditional on an actual switch and has an explicit scoped fallback. Task 10: executed byte comparisons confirm every adopted Serena script/context matches its template; both contexts exclude `get_current_config` and memory tools.

Task 9 implements the measured policy across launch contexts, workflow/subagent instructions and documentation: shared hosts default to locked operation; only independently verified desktop parent chats can switch after the guard; CLI, cloud, child agents, Pi and unknown modes use explicit worktree search, including when `rg` is unavailable. Baseline GUI Node/npm discovery, absolute roots, launcher resolution, workspace plugin and cloud/TypeScript guidance remain. Executed JSON comparison confirms the adopted `serena_ws` launch configuration equals the template's `serena` configuration. Its unfinished test reconciliation prevents satisfaction.

Owner evidence: `build-decision-1-3.md` records 1B-a, 2B-a, 3B-b. The supplied attachment and readiness report's Final result and Local setup repairs establish the five desktop trials and all 20 explicit search checks. Standalone switch-back trials remain separate. No desktop probe or activation was repeated. Earlier decisions 1 and 2 were read and preserved; no accepted gap or assumed owner answer was invented.

Test evidence: `build-tests-green-2-1.md` reports Enforced true, PASS, Gaps 0, Unproven 0 and recorded red/green for all eight named Group 2 tests. Its three Task 9 takeovers (host-snippet launcher, Antigravity workspace-plugin, live Cursor parity) were reviewed against their line diffs and retain the relevant requirements. No Updated tests or Already landed section is supplied. This review did not rerun Vitest, generation or the group gate; passing test statements here refer to the supplied audit and execution log, not a fresh run. The separately documented dogfood failure remains unresolved. Earlier related/named/prose gate failures are not attributed to a new cause or declared cleared; the workflow must run its required gate on the completed candidate.

The Derived Test Matrix rows for this group map to the named TEST FIRST tests and corresponding DONE WHEN behaviors. Documentation Updates rows have their required source content and testing index entries. Rendered Serena guide content matches its source after managed-marker substitution; the prompts document also retains its local model overrides. Launcher diagnostics go to stderr and eligibility failures return explicit reasons, consistent with `docs/observability.md`. No database boundary applies.

Review limits: the 5,400-line supplied diff was inspected by relevant source/test/config hunks; repetitive generated host mirrors and unrelated generated sections were not all reread line by line. No text-ceiling change or partial-diff marker was present in that diff. Optional plan-current and previous Group 2 remediation/verification inputs were absent. The report is the only file this verifier created; the caller should record the newly identified test-coverage gap through the normal failure-ledger command within its authorized workflow.

## Identified Gaps Log

TASK 9: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` — the recorded Task 3 test still requires `.agents/plugins/bkit-serena/mcp_config.json` to be identical, while Task 9 preserves the required `serena_ws` adaptation. The execution log records 89 passed and 1 failed at line 1124; current code confirms the contradiction. Take over this earlier planned test and verify alias-normalized launch configuration equality while retaining the other copy and ignore assertions. Existing decision `build-decision-1-3.md` (3B-b) and the supplied repair handoff settle the policy; no new owner choice is needed — Fixable: true
TASK 9: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers` — test-loosened: the group diff removes the live repository workspace-plugin expectation and replaces its no-global missing-host check with a final check backed by a temporary template plugin presented as global configuration. This can pass when the adopted workspace plugin is absent or wrong. The test is not among the audit's three recorded takeovers. Preserve the new isolated fixtures and restore coverage of the actual workspace entry under the required alias, through the tests/takeover route under decision `build-decision-1-3.md` (3B-b) and the supplied repair handoff — Fixable: true
