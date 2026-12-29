Verdict: PASS
Fixed: 10

<!-- verdict:end -->

# Landing fix 2

## Remediation Log

DONE — Gap 1: N3 sample — the sample holds the present list bullet and new-plan line, with a manager approving on the second (.bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
DONE — Gap 2: N1 line count — new test `build-plan-convert names the Sensitive-file changes list and its box on three lines only`; it failed on a prompt copy with one injected line (.bkit/core/engine/audits/workflows/sensitive-files.test.ts)
DONE — Gap 3: stricter older test — the worker row has `questionHash` and the test expects `requires an unassumed owner Accept`; no command run here refused the edit (.bkit/core/engine/commands/workflow/decisions.test.ts)
DONE — Gap 4: two accepted lists — new test `a question returning to the first of two accepted lists reads as unanswered` (.bkit/core/engine/commands/workflow/open-decision.test.ts)
DONE — Gap 5: rejection at ship — new test `an owner rejection at ship stands after the plan review question is reworded` (.bkit/core/engine/commands/workflow/decisions.test.ts)
DONE — Gap 6: `decision-answer` row — `questionHash` added, pointing to `.bkit/jsonl.md` § Directed status rows, where the rule sits (.bkit/core/.bkit/workflows.md)
DONE — Gap 7: `prompt:sensitive-file-fix-now` row — names the three prompt sources (.bkit/core/.bkit/workflows.md)
DONE — Gap 8: testing rows — the `sensitive-files.test.ts`, `plans.test.ts` with `decisions.test.ts`, `decisions.test.ts` and `open-decision.test.ts` rows are extended; `upgrade` rendered `.bkit/workflows.md` and re-pinned `.bkit/version` (docs/testing.md)
DONE — Gap 9: duplicate deferrals — `...1309-a3e91166` stays OPEN with the merged `Done when`; `...1572-3f291b54` and `...1572-ec4ce6e6` are CLOSED as duplicates (docs/deferrals.jsonl)
DONE — Gap 10: missing tests deferral — new LOW row `1155-ask-owner-change-review-low-plan-review-missing-tests` (docs/deferrals.jsonl)

## Fault proofs

Each fault was put into a copy of the tree under the session scratchpad, which is deleted. The same tests passed on the clean copy.

<!-- prettier-ignore -->
| Fault | Test | Recorded failure |
| --- | --- | --- |
| Skip a stale `Accept` and use an older matching row | Gap 4 | `expected 'Accept — owner approved' to be null`, and the `ci.yml` list still approved; the `newest plan review answer` test passed |
| Cancel a rejected row on a hash mismatch | Gap 5 | expected `by: "owner", rejected: true`, received `by: null, rejected: false` |
| Extra line resetting the list in the prompt | Gap 2 | `no other line resets or ticks the list: expected [ …(4) ] to deeply equal [ …(3) ]` |

## Results

<!-- prettier-ignore -->
| Test file | Passed | Failed |
| --- | --- | --- |
| `audits/workflows/ask-point-authority.test.ts` | 36 | 0 |
| `audits/workflows/sensitive-files.test.ts` | 38 | 0 |
| `commands/workflow/open-decision.test.ts` | 122 | 0 |
| `commands/workflow/decisions.test.ts` | 328 | 0 |
| `commands/workflow/plans.test.ts` | 36 | 0 |
| `tools/instructions.test.ts` | 154 | 0 |
| `tools/instructions-sources.test.ts` | 28 | 0 |
| `tools/grammar-density.test.ts` | 6 | 0 |
| `audits/workflows/workflow-shape.test.ts` | 446 | 0 |
| `audits/workflows/generated-marker.test.ts` | 29 | 0 |
| `audits/repo/ledger-integrity.test.ts` | 31 | 0 |
| `audits/repo/shipped-docs-refs.test.ts` | 319 | 0 |
| `audits/repo/agent-wording.test.ts` | 15 | 0 |
| `audits/repo/agent-text-ceiling.test.ts` | 64 | 0 |
| `install/version-file.test.ts` | 43 | 0 |

`pnpm typecheck`, oxlint and prettier on the changed files, and `node dist/cli.js check` exited 0. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings. `pnpm bkit:text:ceiling check` printed rules 5945, prompts 89857, workflows 59159.

## Not done or not settled

- The four deferral rows do not name `bkit-build-plan-gaps-remediate` as the subagent. `ledgers append` refused it: `by.subagent="bkit-build-plan-gaps-remediate" disagrees with invocation inv-2cbdd3629ecaadb0559bc85c1d686588 (none)`. The rows carry the invocation's `workflow` and `step`.
- `bkit tests changed --fallback=bkit:gate:static-unit` was not run, because this run may not run a gate script.
- `pnpm bkit:generate` was not run: it refreshes the graph and builds `dist/`, both outside this run.
- The `prompt:sensitive-file-fix-now` row names only the `Fix now` route. The clause in `.bkit/instructions.md` also allows an owner `PLAN_REVIEW` `Accept`.
- The `questionHash` rule in `.bkit/jsonl.md` sits under § Directed status rows, not under § Per-Kind Fields.
