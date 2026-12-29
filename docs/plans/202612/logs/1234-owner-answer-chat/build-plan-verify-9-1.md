Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9 — tasks 23 and 26, against `build-brief-9-2.md` and `build-diff-9-1.md`, with the preserved takeover and Q53 evidence. Checked in `feat/1234-owner-answer-chat` at `ccd5ecc0b69ed601aabf2d38cca9057253184309`.

## Groups Verified

None.

## Integration Gaps

None.

## Previously Attempted

None. This is Group 9 verification attempt 1. The historical FAIL entries in `build-plan-tasks-9-log.md` remain evidence of earlier failed implementation/gate attempts, not earlier verification reports.

## Notes

The implementation and recorded checks satisfy the functional requirements of both tasks. The two remaining gaps concern the mandatory matrix-to-DONE WHEN mapping, so neither task is listed as fully satisfied. No source, test, plan, permission or decision record was changed during verification. No tests or gates were rerun, as directed.

- Task 23: `isStandardOwnerAnswer`, `ownerRetry` and `classifyShell` implement the Codex `npx bkit` exception, optional `cd ... &&`, ordered retry flags and retained managed-run refusal. The same function bodies appear in all five installed guards. Other hosts retain the quoted-path standard form. Both provider documents state the Codex form and its PATH/prefix-rule reason.
- Task 26: `codexSpecsForAskRow` generates both required `npx` patterns and examples. `BKIT_OWNER_CODEX_RULE` recognizes them. The rules-file diff changes only the two owner-answer rules. The built JavaScript carries the source changes. The Q43 parity representatives preserve the plain-command negative controls and cover both `npx` flag spellings. The passing named test asserts `verifyShellPermissionParity()` returns `[]`.
- Every file's current Git blob matches its new blob in the supplied group diff. The initial whole-source containment check was false because a rendered hook is assembled from parts; comparing the three relevant function bodies directly confirmed exact agreement on all five hosts. Serena could not access the ignored worktree path, so source inspection used bounded text reads.
- `tmp/1234-takeover-9/q53-1234-q53-gate.log` lists the exact 18 affected paths, including generated guards, provider documents, rules and compiled outputs, and ends `exitCode: 0`, `verdict: PASS`. It records 7,833 related tests passed, 8,336 named Vitest tests passed with 3 skipped, and passing Node, Bats, lint, format, prose and type stages. Its environment limitations remain: `db unavailable: 3 GB free, needs 10 GB` and `UNAVAILABLE in this environment: db, cli`. Those services are not boundaries exercised by tasks 23 or 26.
- `build-live-checks.md` section (c) records both required `codex execpolicy check` commands against the rendered rules: each exited 0 and reported `prompt`. These were policy checks, not real owner-answer applications. The historical live Codex prompt and `cd` prompt were not observed; the plan explicitly leaves those interactive checks advisory.
- `build-tests-green-9-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` for all eight planned tests. No updated-test loosening or unresolved test-first gap is reported. The already-landed test `on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command` passed at red because the existing standard-form refusal already satisfied those hosts.
- The four Group 9 takeovers preserve their behavioral assertions while changing the Codex standard: `guardrails-tiers.test.ts` — `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path`; `guardrails-parity.integration.test.ts` — `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md`; `shell-permissions.test.ts` — `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner`; `host-permissions.test.ts` — `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory`.
- `tmp/1234-takeover-9/dispatcher.txt` assigns tasks 27–31, and `build-tests-red-11-1.md` records them as taken over and passing, not proven failing. Their preserved `fixtures.patch` and supplied group diff retain the standard/plain/managed and chaining assertions. The cases are: task 27, `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity`; task 28, `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner`; task 29, `the variable form of decisions apply --by=owner gets the same verdict on all five hosts`; task 30, `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict`; task 31, `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own`. Those tasks are not themselves judged in this Group 9 report.
- The in-scope documentation is present, including the provider change, the second ask in `docs/security.md`, the managed refusal in `.bkit/instructions.md`, and decision key `1234-owner-answer-asks-on-prompting-hosts` referencing the replaced deny-only decision. No new test file, data schema, API or logging channel is introduced. Existing hook verdict diagnostics remain intact. No `bkit-text-ceiling.json` change appears in the supplied diff, and no supplied decision record accepts the two mapping gaps.

## Identified Gaps Log

TASK 23: The five Derived Test Matrix rows assigned to TASK 23 are named only in TEST FIRST; DONE WHEN does not require those tests to pass. The mandatory matrix-to-DONE WHEN check therefore remains unsatisfied despite the passing implementation evidence. Add those five existing test references to this task's DONE WHEN without changing assertions or code — Fixable: true
TASK 26: Two Derived Test Matrix cases have no DONE WHEN reference: `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples` and `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory`. They appear only in TEST FIRST. The third case is already required by TASK 14's DONE WHEN. Add the two missing existing test references to TASK 26's DONE WHEN without changing assertions or code — Fixable: true
