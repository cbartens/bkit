Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Scope: functional delivery, documentation and declared deferrals at `9dc2d800ec504dd4a0b34d519224587bfea64aee`, compared with `dev`. The plan is `docs/plans/202612/1234-owner-answer-chat-plan.md` (below, `plan`). Later option E and Codex decisions supersede earlier spelling requirements. Existing test evidence is reviewed; this sweep runs no tests or owner answers.

<!-- prettier-ignore -->
| Item | Status | Intended outcome and source |
| --- | --- | --- |
| Acceptance | Delivered | Host consent and recorded owner answer, host-specific safeguards and documentation (`plan:24`, revised by Tasks 20, 23 and 26). |
| Task 1 | Delivered | Owner-answer classification, variable forms and host parity (`plan:388`). |
| Task 2 | Delivered | Generated host ask rules, parity and missing-row drift detection (`plan:408`). |
| Task 3 | Delivered | Per-host verification record; retain refusal wherever verification failed or was unavailable (`plan:437`). |
| Task 4 | Delivered | Current provider/security/instruction text and decision record (`plan:452`). |
| Task 5 | Delivered | Built output, generated mirrors and fresh scratch-consumer footprint (`plan:468`). |
| Task 6 | Delivered | OpenCode deny rules retain priority (`plan:488`). |
| Task 7 | Delivered | Exempt generated ask rows from local-rule advisories; retain other advisories (`plan:501`). |
| Task 8 | Delivered | Generated-permission takeover test passes (`plan:523`). |
| Task 9 | Delivered | Cursor managed refusal and field-test documentation (`plan:539`). |
| Task 10 | Delivered | Owner-only ask patterns and ordinary quoted text (`plan:550`, revised by Task 21). |
| Task 11 | Delivered | Owner-answer consent text on Claude and Cursor (`plan:564`). |
| Task 12 | Delivered | Preserve separate-command requirement (`plan:573`). |
| Task 13 | Delivered | Permission parity detects asks on quote-only text (`plan:583`). |
| Task 14 | Delivered | Codex/OpenCode rule takeover test passes (`plan:623`). |
| Task 15 | Delivered | Working classifier test and current prompt/instruction text (`plan:598`). |
| Task 16 | Delivered | Cursor owner-answer headline (`plan:607`). |
| Task 17 | Delivered | Covered-form parity (`plan:639`, revised by Task 21). |
| Task 18 | Delivered | Flag spelling coverage (`plan:649`, revised by option E). |
| Task 19 | Delivered | Program form coverage and quote-only controls (`plan:658`, revised by option E). |
| Task 20 | Delivered | One standard form, exact retry command, path resolution and host mirrors (`plan:674`). |
| Task 21 | Delivered | Four standard-form patterns on Claude/OpenCode and bounded parity checks (`plan:691`). |
| Task 22 | Delivered | Instruction inventory and provider documentation match installed rules (`plan:709`). |
| Task 23 | Delivered | Codex `npx bkit` exception, other-host invariants and managed sensitive-file cases (`plan:727`). |
| Task 24 | Delivered | Cursor ask-advisory takeover test passes (`plan:761`). |
| Task 25 | Delivered | Rendered OpenCode test retains assertions (`plan:771`). |
| Task 26 | Delivered | Two Codex prompt rules, advisory exclusion and recorded policy check (`plan:742`). |
| Task 27 | Delivered | Host/mode classification takeover passes (`plan:787`). |
| Task 28 | Delivered | Variable-program takeover passes (`plan:797`). |
| Task 29 | Delivered | Five-host variable-form takeover passes (`plan:807`). |
| Task 30 | Delivered | Installed permission/guard parity takeover passes (`plan:817`). |
| Task 31 | Delivered | Separate-command takeover passes (`plan:827`). |

Delivery evidence (all paths below are in this worktree):

- Acceptance and Tasks 1, 3, 9, 12, 20, 23, 27–29, 31: `.bkit/core/hooks/guardrails-tiers.js:1297` and `:1458` implement the final host/mode rules, standard form and retry. Current enabled cases are in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1496`, `:1567`, `:1652`, `:1709`, `:1740`, `:1765`, `:1798`, `:1814` and `:1897`; the managed integration case is in `guardrails-tiers.integration.test.ts:579`. `.bkit/core/.bkit/providers.md:345` records all five hosts, including unavailable/failed verification and retained refusals.
- Tasks 2, 6–8, 10, 13–14, 17–19, 21, 24–26, 30: `.bkit/core/engine/install/shell-permissions.ts:226`, `:252`, `:458`, `:934` and `:1204` contain the generators and parity checker. `.bkit/core/engine/checks/after/host-permissions.ts:167` and `:204` exclude generated rows. Enabled cases are in `shell-permissions.test.ts:353`, `:502`, `:979`, `:1033`, `:1069`, `:1133`, `:1194`, `:1225`, `:1265`, `:1283`, `:1336`, `:1377`, `:1405`; `checks/after/host-permissions.test.ts:402`, `:415`, `:432`; `checks/before/files.integration.test.ts:106`; and `install/modules/index.integration.test.ts:1094`.
- Tasks 4, 11, 15–16, 22: `.bkit/core/hooks/guardrails-advice.js:51` and `.bkit/core/.cursor/hooks/bkit-guardrails.cjs:115` distinguish owner-answer text. Current docs are `.bkit/core/.bkit/providers.md:323`, `.bkit/core/.bkit/prompts.md:487`, `.bkit/core/.bkit/workflows.md`, `docs/security.md:22` and `.bkit/instructions.md`. The final holistic report verifies their rendered passages and manifest hashes, plus decision key `1234-owner-answer-asks-on-prompting-hosts`.
- Task 5: `build-plan-tasks-1-log.md:24` records a built CLI, successful check and fresh scratch consumer with the then-current eight/eight/two rows. This is historical dogfood evidence, not a fresh final four/four/two run. Final generated outputs and installed-consumer assertions are covered by `build-plan-verify-holistic-1-6.md:24` and `install/modules/index.integration.test.ts:1094`. Repeating the standalone dogfood process is advisory under this sweep's process-step rule.
- Execution and takeovers: `docs/plans/202612/logs/1234-owner-answer-chat/build-tests-green-final.md:1` records `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; its task matrix records red/green results, and `:99` preserves takeover deltas. `build-summary.md:24` records all 31 tasks complete; `:269` records the full static/unit/integration gate PASS. `run-tests-1.md:2` identifies that command and `:4482` records 73 integration files and 2,863 tests passing. Its truncation notice at `:4488` is retained: dropped output was not read and absence is not evidence. No tests were rerun here.
- Task 26: `build-live-checks.md:87` records both regenerated Codex policy checks, each exit 0 with `prompt`; this is offline evaluation, not an interactive Allow tap. The original warnings and unavailable live checks remain recorded.
- `build-plan-verify-holistic-1-6.md:1` verifies every final task at `4723189f09a282e001c4652023f58b0c8181fcd9`. `git diff --name-only 4723189f09a282e001c4652023f58b0c8181fcd9..HEAD` contains only workflow evidence, ledgers and roadmap files; those reviewed product/test blobs are unchanged. Historical blocked text in the summary is superseded by the final verification and current source, not treated as a new blocker.

## Blocking Deferrals

None.

## Test Coverage Review

`node dist/cli.js branches scan-diff --disabled-tests --base=dev --json` returned a complete seven-hit result and exit 1 (candidates found, not a scan failure). The scanner used `dev...HEAD`; its merge base was `2e781011cb3576d868049aeea90ece36a054d8a4`. Each base assertion, diff and current case was read. All hits are removed assertions; none adds a disabling marker.

Runner for both files: `package.json:61` runs the full static/unit/integration gate. The unit command at `package.json:86` selects `shell-permissions.test.ts`; the integration command at `package.json:85` selects `guardrails-tiers.integration.test.ts`. Both are included by `vitest.config.ts:21`. They are ordinary enabled Vitest cases, with no standalone suite requiring another caller.

The following coordinates are the scanner's original report, not base-file line numbers. `tiers` means `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`; `permissions` means `.bkit/core/engine/install/shell-permissions.test.ts`.

<!-- prettier-ignore -->
| Hit and original test | Removed assertion | Disposition and evidence |
| --- | --- | --- |
| `tiers:591`, `context › decisions apply --by=owner is a hard deny in a managed run only` | Managed owner call matches `{tier:"deny", table:"hard"}`. | Retired. The owner's 2026-12-18 approval in the plan's Sensitive-file changes replaces Claude's managed refusal with consent; option E of 2026-12-21 restricts the permitted spelling. Current enabled `decisions apply --by=owner asks in a managed run on Claude` at `tiers:579` verifies a real managed marker, standard-form ask at `:594`, no hard-deny table/fix, and bare/variable refusal at `:605`. The current requirement remains covered. |
| `tiers:1151`, `context › decisions apply --by owner in the space form is a hard deny in a managed run` | Space/variable owner values are not denied before the managed marker. | Retired. Option E, owner-approved 2026-12-21 (`plan:674` and Sensitive-file changes), explicitly refuses every nonstandard spelling in every mode. Current case at `tiers:1146` retains the identical two inputs and asserts hard refusal plus the standard retry before and after the real marker. The former outside-managed allowance is no longer a requirement. |
| `tiers:1165`, same original space-form test | Both inputs match `{tier:"deny", table:"hard"}` after the marker. | Preserved. Current case `context › decisions apply --by owner in the space form is refused with the standard form as the retry, in and out of a managed run` at `tiers:1146` defines the identical inputs at `:1147`, asserts the same tier/table in enabled helper `expectRefused` at `:1153`, and calls it after `writeActiveMarker()` at `:1166`. The worker-value negative control remains at `:1169`. The helper is called directly by that enabled integration test. |
| `permissions:519`, `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` | Every generated rule is `forbidden`. | Retired for the new owner rows only. The 2026-12-18 approved permission-file addition (`plan` § Sensitive-file changes, Task 2) requires prompt rules; 2026-12-21 Q13 A/Task 26 specifies both npx patterns. Current case at `permissions:502` asserts exactly those two prompt patterns at `:509`, and every other rule remains forbidden at `:513`; examples and justifications remain asserted. No existing deny requirement was retired. |
| `permissions:982`, `shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs` | Generated Claude asks equal `[]`. | Retired. The same 2026-12-18 owner-approved ask-row addition explicitly replaces the no-ask requirement; option E limits it to the standard form. Current `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` at `permissions:979` checks nonempty, unique, standard-only rows at `:985`; `permissions:1377` independently checks both required prefix forms and command behavior. |
| `permissions:985`, same original no-ask test | Rendered Claude `permissions.ask` is undefined. | Retired by the same dated approval. Current `permissions:985` applies its standard-only assertions to both generated and rendered rows, then `:991` requires their exact equality. The enabled standard-form case at `:1377` also compares rendered rows. |
| `permissions:996`, same original no-ask test | Every OpenCode effect is `deny`. | Retired for the approved owner ask rows only. Current `permissions:998` validates every ask glob against the owner standard form, `:1005` keeps every non-ask effect `deny`, and `:1009` requires asks before denies. `permissions:1194` retains generated/rendered sudo denial and standard-form ask behavior. The owner approval is the 2026-12-18 ask-row addition and the plan's later approved deny-priority correction, not a general cleanup permission. |

Disposition totals: one Preserved, six Retired, zero Blocked. The retained test-first audit provides takeover provenance; it is not the basis for declaring missing coverage preserved.

## Exempt Deferrals

<!-- prettier-ignore -->
| Item | Status | Where, when and reason |
| --- | --- | --- |
| Who may answer and which questions require the owner | Exempt | `plan:233`; original scope declaration, retained by the current plan; no separate declaration date given. `scope-declared`; belongs to #1153. |
| Manager prompt wording | Exempt | `plan:234`; original scope declaration, no separate date given. `scope-declared`; belongs to #260. |
| Creating the managed-run marker | Exempt | `plan:235`; original scope declaration, no separate date given. `scope-declared`; belongs to #1073. |
| Symlink-specific guard | Exempt | `plan:236`; owner exclusion of 2026-12-18. `scope-declared`. |
| Human confirmation boxes, prerequisite checks, build/merge process gates | Exempt | `plan:159`, `plan:255`, `plan:835`; advisory process conditions under this sweep's contract, not missing product deliverables. |
| Phone Remote Control and interactive host checks | Exempt | `plan:210`, `plan:873`; explicitly advisory owner-run verification, with desktop evidence dated 14/18 December and later live checks recorded 21 December. Task 4 requires an honest record of unavailable proof. |
| Removing hand-added local Claude rows | Exempt | `plan:878`; post-landing owner action, explicitly advisory. |
| Repeating the fresh scratch-consumer procedure after the final spelling changes | Exempt | Task 5, `plan:468`; build-process verification, advisory under the sweep contract. The available standalone dogfood record is historical; current installed-consumer behavior is covered by the final enabled integration case. |
| Known unrelated #910 plan-log change | Exempt | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`; identified by `build-plan-tasks-1-log.md:24` and explicitly excluded from this review's edits by the handoff. Remains in the branch diff, untouched. This PASS is not a landing or scope-cleanup sign-off. |

The complete paged `ledgers query --ledger=deferrals` read reached `nextCursor: null`, `coverage.status: clean`, 870 rows and no diagnostics. Nine rows belong to this run; a tenth references this feature from #1155. Before invoking triage, their full rows and the implementation's exempt branches were checked, proving no append was needed. `node dist/cli.js ledgers triage --fid=1234-owner-answer-chat --plan=docs/plans/202612/1234-owner-answer-chat-plan.md --json` exited 0: ten Exempt, zero written. All retain their existing status and reason; no ledger or workflow state was changed.

Each key below identifies its full row in `docs/deferrals.jsonl`. The first five were recorded by `build-challenge` on 2026-12-20. The four spelling rows cite the owner's 2026-12-21 direction in their descriptions; that date is retained as written. The related #1155 row was updated on 2026-12-21.

<!-- prettier-ignore -->
| Key | Status | Reason and remaining scope |
| --- | --- | --- |
| `1234-owner-answer-chat-challenge-low-bkit-core-hooks-guardrails-advice-js-52-d56ca417` | Exempt | `low-severity`; owner consent wording. Current `guardrails-advice.js:51` and Cursor headline implement the requested distinction, but the historical row remains OPEN. |
| `1234-owner-answer-chat-challenge-low-bkit-core-engine-install-shell-permissions-ts-259-0d46eb58` | Exempt | `low-severity`; historical false prompts from broad program globs. Option E changed the surface; this sweep does not assert the entire historical finding fixed. |
| `1234-owner-answer-chat-challenge-low-docs-security-md-22-52bbfc0d` | Exempt | `low-severity`; Cursor's absent-hook caveat. Current `docs/security.md:22` states that no hook runs and no prompt appears; the recorded row remains OPEN. |
| `1234-owner-answer-chat-challenge-low-bkit-core-engine-install-shell-permissions-ts-271-15701a0d` | Exempt | `low-severity`; cd-prefixed quoted-text false prompts. The existing finding is retained without fresh probing or a closure claim. |
| `1234-owner-answer-chat-challenge-out-of-goal-scripts-ci-bkit-machine-lock-sh-482-153d84f6` | Exempt | `out-of-goal`; machine-lock output names consumer checkout paths in recorded logs. Existing publication concern remains for the caller; no logs or lock scripts were changed. |
| `1234-owner-answer-chat-owner-ask-by-single-quoted-owner` | Exempt | `low-severity`; no permission row for the single-quoted owner value. Current option-E guard treats this as a nonstandard form. |
| `1234-owner-answer-chat-owner-ask-by-quoted-whole-flag` | Exempt | `low-severity`; no permission row for a wholly quoted flag. Current option-E guard treats this as a nonstandard form. |
| `1234-owner-answer-chat-owner-ask-by-variable-value` | Exempt | `low-severity`; no permission row for a variable value. Current option-E guard treats this as a nonstandard form. |
| `1234-owner-answer-chat-owner-ask-by-quoted-variable-value` | Exempt | `low-severity`; no permission row for a quoted variable value. Current option-E guard treats this as a nonstandard form. |
| `1155-ask-owner-change-challenge-low-bkit-core-workflows-bkit-build-md-218-92f9b6fd` | Exempt | `low-severity`; related managed sensitive-file answer case, currently TRIAGED. Task 23 and `guardrails-tiers.test.ts:1765` now cover the requested Claude ask/Codex managed refusal. The external manager wording remains excluded by `plan:234`. |

These reasons are exempt under `.bkit/jsonl.md` § Deferral Reason; triage reports `tests: []` for each. No severity was changed and no existing finding was recreated or investigated as a new challenge.

## Lazy Deferrals

None. No unmet product deliverable remained Planned, and triage returned no Lazy row. No unjustified deferral row was appended.

## Handover Notes

None.
