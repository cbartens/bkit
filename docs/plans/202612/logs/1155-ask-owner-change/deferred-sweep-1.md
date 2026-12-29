Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Source of the deliverables: `docs/plans/202612/1155-ask-owner-change-plan.md`, last committed in `e26c0dfa7`. Why: the reopened issue #1155 (22 December 2026) and its 27 December 2026 spec. All 5 Success Criteria, 5 edge cases and 32 tasks are `Delivered`; none is left `Planned`.

Paths: `W/` = `.bkit/core/engine/commands/workflow/`, `A/` = `.bkit/core/engine/audits/workflows/`, `P/` = `.bkit/core/prompts/`, `bkit-build.md` = `.bkit/core/workflows/bkit-build.md`.

Checks run in this sweep:

- `pnpm bkit:test:file` on `sensitive-files`, `ask-point-authority`, `workflow-shape`, `plan-blocks`, `plans`, `open-decision`, `context` and `decisions` tests: 8 files, 1194 of 1194 passed, exit 0.
- `W/workflows.integration.test.ts`: 23 of 23 passed, exit 0.
- The plan's `TEST FIRST` entries name 46 distinct tests; all 46 exist.
- `pnpm bkit:text:ceiling check`: `ok — rules 5945, prompts 89857, workflows 59159`. `node dist/cli.js check`: exit 0, `0 write(s) would occur.`
- Live run of `dist/cli.js` in an empty scratch repo with `build.plan.ask` false: a worker answer was refused (exit 4, `hard blockers need the owner: Q1`), the owner's `Accept` gave `approvedSensitive` with the listed line only, a widened plan and a widened question each gave `approvedSensitive` null and `reviewed` false, and the original text gave the approval back.
- The full gate was not re-run. It passed at `281245ca8` (`run-tests-2.md`), and `git diff --stat 281245ca8 HEAD` shows only record files since.

### Success Criteria (plan lines 31-37)

<!-- prettier-ignore -->
| Deliverable | Mark | Evidence |
| --- | --- | --- |
| `bkit plans summary` surfaces the list and the tick state, and Step 4 shows the exact changes and says that `Accept` approves them | `Delivered` | `W/plans.ts:436-437`, `:835-836`; `bkit-build.md:65`, `:259`, `:662`; `W/plans.test.ts:973`; `A/sensitive-files.test.ts:788` |
| A non-empty unticked list needs an owner answer, even with `build.plan.ask` false | `Delivered` | `W/open-decision.ts:1927` (`whoMayAnswer`), `:930` (`routeProblem`); `W/decisions.test.ts:11766`, `:12054`; live run above |
| Steps 7, 8, 9, 10 and 14 and their prompts accept an owner `Accept` that listed the changes, resume included | `Delivered` | `bkit-build.md:820`, `:879`, `:979`, `:1036`, `:1261`; `P/bkit-build-plan-tasks.md:106`, `P/bkit-build-plan-tests.md:96`, `P/bkit-build-plan-gaps-remediate.md:111`, `P/bkit-build-plan-verify.md:109`; `W/workflows.integration.test.ts:1531`; `A/sensitive-files.test.ts:994` |
| Unlisted, widened, worker, manager and generic claims are refused | `Delivered` | `W/open-decision.ts:2077`, `:1622`, `:1638`; `W/open-decision.test.ts:2481`, `:3471`, `:3586`; `W/decisions.test.ts:12596`, `:12610`; `W/plans.test.ts:1948`; live run above |
| The ticked checkbox and per-change owner `Fix now` routes still pass | `Delivered` | `W/context.ts:2827`; `W/workflows.integration.test.ts:1531` (ticked part); `A/sensitive-files.test.ts:906`, `:926` |

### Edge Cases (plan lines 58-68)

<!-- prettier-ignore -->
| Deliverable | Mark | Evidence |
| --- | --- | --- |
| Unticked `ci.yml` entry, owner chooses `Accept` | `Delivered` | `W/workflows.integration.test.ts:1531`; live run above |
| Same plan with `build.plan.ask` false, headless or managed | `Delivered` | `W/decisions.test.ts:11766`, `:12054`, `:12753`; live run above (worker, exit 4) |
| Generic review, or an answer by `worker` or `manager` | `Delivered` | `W/open-decision.test.ts:2481`; `W/plans.test.ts:1177`; `W/decisions.test.ts:12054` |
| A second sensitive file, or a wider change | `Delivered` | `W/open-decision.test.ts:3471`; `W/plans.test.ts:1948`; live run above |
| List is `None`, or the box is already ticked | `Delivered` | `W/plans.test.ts:973`; `W/workflows.integration.test.ts:1531`; `W/open-decision.test.ts:3569` |

### Tasks

Each row cites the test lines that the task's own text names.

<!-- prettier-ignore -->
| Task | Plan line | Mark | Evidence |
| --- | --- | --- | --- |
| 1 — summary fields | 327 | `Delivered` | `W/plans.ts:436`, `W/plans.test.ts:973` |
| 2 — engine authorisation | 340 | `Delivered` | `W/open-decision.ts:2077`, `W/decisions.test.ts:11766` |
| 3 — Step 4 display and step forwarding | 356 | `Delivered` | `bkit-build.md:259`, `:820`, `:979`, `:1036`, `:1261`; `A/sensitive-files.test.ts:788` |
| 4 — integration test, mirrors, `dist`, docs | 374 | `Delivered` | `W/workflows.integration.test.ts:1531`; `docs/testing.md:818-819`; `.bkit/core/.bkit/workflows.md:998`, `:1008`; `bkit check` 0 writes |
| 5 — unticked list kept out of briefs | 395 | `Delivered` | `W/context.ts:2827`, `W/context.test.ts:2899`, `A/sensitive-files.test.ts:847` |
| 6 — label shapes in a question | 405 | `Delivered` | `W/open-decision.ts:1666`, `W/open-decision.test.ts:2412`, `W/decisions.test.ts:11949` |
| 7 — list shapes in a plan | 415 | `Delivered` | `W/plan-blocks.ts:946`, `W/plans.test.ts:1082` |
| 8 — list restored on resume | 424 | `Delivered` | `A/sensitive-files.test.ts:872` |
| 9 — unticked list authorises nothing | 433 | `Delivered` | `W/context.test.ts:2951`, `A/sensitive-files.test.ts:906` |
| 10 — prose cannot forge an approval | 449 | `Delivered` | `W/open-decision.test.ts:2481` |
| 11 — authority checks read the plan | 458 | `Delivered` | `W/open-decision.ts:1890`, `W/decisions.test.ts:12054` |
| 12 — tests prompt binds `Fix now` | 467 | `Delivered` | `P/bkit-build-plan-tests.md:96`, `A/sensitive-files.test.ts:926` |
| 13 — torn status line fails closed | 476 | `Delivered` | `W/open-decision.ts:2089`, `W/open-decision.test.ts:2607` |
| 14 — narrower earlier review not `reviewed` | 485 | `Delivered` | `W/plans.ts:814`, `W/plans.test.ts:1177` |
| 15 — uncovered list not `reviewed` | 500 | `Delivered` | `W/plans.ts:814`, `W/plans.test.ts:1297` |
| 16 — one reader for summary and brief | 509 | `Delivered` | `W/context.ts:2614`, `W/plans.test.ts:1418` |
| 17 — takes over task 4's test | 524 | `Delivered` | `W/workflows.integration.test.ts:1531` |
| 18 — takes over task 12's test | 540 | `Delivered` | `A/sensitive-files.test.ts:926` |
| 19 — trailing periods, set checks, blocks | 556 | `Delivered` | `W/open-decision.test.ts:2777` |
| 20 — checklists, fences, loose lists | 565 | `Delivered` | `W/plan-blocks.ts:838`, `W/plans.test.ts:1476` |
| 21 — plan read from the right checkout | 574 | `Delivered` | `W/open-decision.ts:1864`, `W/plans.test.ts:1590`, `W/open-decision.test.ts:2956` |
| 22 — earlier decision files forwarded | 584 | `Delivered` | `bkit-build.md:879`, `A/sensitive-files.test.ts:994` |
| 23 — fenced ticks ignored | 593 | `Delivered` | `W/plan-blocks.ts:935`, `W/plan-blocks.test.ts:585` |
| 24 — bad `Plan:` headers fail closed | 608 | `Delivered` | `W/open-decision.ts:694`, `W/open-decision.test.ts:3054`, `W/decisions.test.ts:12293` |
| 25 — list starts its own line | 618 | `Delivered` | `W/open-decision.test.ts:3207`, `A/sensitive-files.test.ts:1058` |
| 26 — summary from a parent checkout | 628 | `Delivered` | `W/plans.test.ts:1685` |
| 27 — numbered lists and tables | 637 | `Delivered` | `W/plan-blocks.test.ts:644` |
| 28 — takes over task 2's test | 652 | `Delivered` | `W/decisions.test.ts:11766` |
| 29 — `Accept` bound to the text shown | 667 | `Delivered` | `W/open-decision.ts:1611`, `:1622`; `W/decisions.test.ts:12596`, `:12610`, `:12619`; `W/open-decision.test.ts:3471`, `:3498`, `:3569`, `:3586`; `W/plans.test.ts:1948` |
| 30 — accepted reviews stay accepted | 684 | `Delivered` | `W/open-decision.test.ts:3530`, `:3604`; `W/decisions.test.ts:12675`, `:12753`; `W/plans.test.ts:1976` |
| 31 — older tests carry `questionHash` | 697 | `Delivered` | `W/open-decision.test.ts:2607`, `:2777`, `:3054`; `W/decisions.test.ts:12293`; `W/plans.test.ts:1590` |
| 32 — message quotes the differing line | 714 | `Delivered` | `W/open-decision.ts:750`, `W/open-decision.test.ts:3620` |

Later wording that replaced a `DONE WHEN`: tasks 7, 20 and 27 say the list stops at headings, rules and checkboxes. The landing fix `21580c51c` (`landing-fix-1.md`, F1) reads on to the next label, the `Breaking Changes confirmed` box, `Human Confirmation` or the section end. The owner sees more of the list, never less, so the outcome of those tasks holds.

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` returned a complete result with 3 hits, all removed assertions. No added disabling marker was found.

All three were in `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, in the test `build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan`. They asserted that converting an existing plan resets an unticked list to `None`.

<!-- prettier-ignore -->
| Hit | Removed assertion on the existing-plan line | Disposition |
| --- | --- | --- |
| `:486` | contains `Sensitive-file changes` | `Retired` |
| `:490` | contains `Breaking Changes confirmed` | `Retired` |
| `:493` | contains `None` (the reset) | `Retired` |

- **Approval:** the owner's answer `Q235 A`, 29 December 2026, https://github.com/cbartens/bkit/issues/1155#issuecomment-8170719047: "Answered: A Make this change now, with #1155, by owner". It names the exact change: `bkit-build-plan-convert.md` copies the list "as written and without ticking `Breaking Changes confirmed`", and the reset is deleted. The manager relayed the answer (`status.jsonl:1360`, `by` `owner`, `via` `manager`, commit `bceef9d0d`). The manager, not the owner, chose which existing tests to update for it.
- **No current requirement left uncovered:** the replacing rule is `.bkit/core/prompts/bkit-build-plan-convert.md:34` and `:72`. `sensitive-files.test.ts:475` asserts that the list is kept as written, never comes from issue text, and that the existing-plan line holds no reset; it still asserts `None` for a new plan. `:509` asserts that no other line of the prompt names the list or its box.
- **Why the reset is not needed for safety:** an unticked list still approves nothing, per `sensitive-files.test.ts:847` and `:906`, and `context.test.ts:2899` and `:2951`.
- **Runner:** all of these are enabled and passed in this sweep; they run in the unit tier of `pnpm bkit:gate:static-unit`.

Seen by hand, not listed by the scanner:

- `sensitive-files.test.ts:567` had the same three assertions replaced in `bceef9d0d`, under the same approval.
- `workflow-shape.test.ts` now expects the wider glob `build-decision-*.md` in place of `build-decision-{RUN}-*.md`, as task 22 asks.

## Exempt Deferrals

### Declared in the plan (§ Out of Scope, plan lines 178-184)

- **New path allow-list setting, diff scanner or publication-time re-check:** not built. Settled by the owner's decision of 10 December 2026, `1155-sensitive-files-simple-plan-rule`.
- **Changes to the `/bkit-debug` sensitive-file questions:** not part of this run. Already shipped in run 1 (`417a847b4`).

### Process conditions (advisory only)

- **Unticked plan boxes:** `Human Confirmation`, Gate 1-4 and `Verification Plan`. They are build process steps, not deliverables. The checks behind the automated ones are listed under `Planned vs Delivered`.
- **Manual Verification Step 1:** the owner has not run `/bkit-build` on an unticked `ci.yml` plan by hand. The plan (line 759) calls it advisory. The integration test and the live run above cover the engine side of it, not a full agent-run build.
- **Word limit:** task 3's `DONE WHEN` and `docs/security.md:149` ask for the owner's approval of a raise. `prompts` went from 89819 to 89857. The manager approved it under the owner's decision `manager-approves-edits-carrying-out-owner-decision` (`docs/decisions.jsonl:1135`), which allows such a raise and ends the build `CONCERNS`; `build-summary.md:45` lists it. No owner yes to the counts themselves is recorded.

### Deferral rows

`bkit ledgers triage` matched 17 rows, marked all 17 `Exempt` and wrote none. Keys below leave out the prefix `1155-ask-owner-change-` except where shown in full. `CLB` = `challenge-low-bkit-core-`, `CLW` = `challenge-low-bkit-core-engine-commands-workflow-`.

Rows with `reason` `low-severity`, which the four tests do not apply to:

<!-- prettier-ignore -->
| Key | Status | Declared | What it leaves uncovered |
| --- | --- | --- | --- |
| `CLB…prompts-bkit-build-plan-verify-md-106-c81a8609` | `OPEN` | 14 December 2026, challenge, run 1 | A task blocked on an unnamed sensitive file reaches the owner one fix round late |
| `CLB…prompts-bkit-plan-generate-md-136-3033d422` | `OPEN` | 14 December 2026, challenge, run 1 | `bkit-plan-generate` fills the list before it writes the runbook, so it can miss files |
| `CLB…workflows-bkit-build-md-218-92f9b6fd` | `TRIAGED` | 14 December 2026, challenge, run 1 | A manager's `Fix now` recorded as the owner's in a managed run; belongs to #1234 |
| `CLW…open-decision-ts-1410-9e6566a5` | `OPEN` | 28 December 2026, challenge | Nothing: task 13 did this work (`open-decision.test.ts:2607`), so the row is out of date |
| `CLW…open-decision-ts-1309-a3e91166` | `OPEN` | 29 December 2026, holistic fix | A list hidden in an HTML comment in the question still counts as shown |
| `CLW…open-decision-ts-1572-3f291b54` | `CLOSED` | 29 December 2026, holistic fix | Duplicate of `…1309-a3e91166` |
| `CLW…open-decision-ts-1572-ec4ce6e6` | `CLOSED` | 29 December 2026, holistic fix | Duplicate of `…1309-a3e91166` |
| `CLW…open-decision-ts-1686-d87acbe6` | `OPEN` | 29 December 2026, challenge | A `Plan:` header naming a folder crashes the pause commands; an absolute path loses the answer on resume |
| `CLW…plan-blocks-ts-903-9c188748` | `OPEN` | 29 December 2026, challenge | A list outside a `Breaking Changes` section reads as none |
| `CLW…plan-blocks-ts-340-6ed1d95f` | `OPEN` | 29 December 2026, challenge | With Windows line endings, a ticked example in a code fence puts an unconfirmed list into the brief. Reproduced in this sweep on `isBreakingChangesConfirmed` with the brief's `split("\n")`; no tracked `*-plan.md` under `docs/plans` has such endings |
| `CLW…plan-blocks-ts-932-849153a8` | `OPEN` | 29 December 2026, challenge | A ticked `Breaking Changes confirmed` line quoted inside the list reads as the owner's tick |
| `CLW…plan-blocks-ts-858-46bd99b2` | `OPEN` | 29 December 2026, challenge | An unclosed HTML comment earlier in the plan hides the whole list |
| `landing-review-low-n2-list-layouts-read-as-empty` | `OPEN` | 29 December 2026, landing review | Some list layouts read as empty, so the review does not show them |
| `landing-review-low-n3-bare-none-with-later-text-asks-owner` | `OPEN` | 29 December 2026, landing review | A bare `None` followed by other text asks the owner needlessly |
| `landing-review-low-n5-some-lists-never-pass-the-check` | `OPEN` | 29 December 2026, landing review | A list quoting its own label in a code fence can never pass the check |
| `review-low-plan-review-missing-tests` | `OPEN` | 29 December 2026, landing review | Three plan review rules have no test that fails without them |

Row with `reason` `scope-declared`:

- **`1153-in-flight-sibling-ask-points-1155-1188`** (`OPEN`, 15 December 2026, #1153's plan § Out of Scope): classifying the ask points that #1155 and #1188 add. Triage kept it because it is #1153's row, not this run's own declaration (`own-declaration` fails; the other three tests hold). The #1155 half is done here: `.bkit/core/.bkit/workflows.md` has the ask-point rows, and `ask-point-authority.test.ts` passes.

## Lazy Deferrals

None

## Handover Notes

None
