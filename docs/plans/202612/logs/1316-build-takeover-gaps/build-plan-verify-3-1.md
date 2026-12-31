Verdict: PASS
Failures: 0
Fixable: false
Tasks: 10, 12, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None. The build paused before the first verification of this group; `build-decision-1-11.md` holds the owner's answer to that pause.

## Notes

The three tasks are satisfied against the plan's current text and the owner's answer "Q72 A".

- **Reader (tasks 10, 12, 14):** `git diff 36164f29f` prints nothing for `.bkit/core/engine/commands/workflow/tests.ts` and `dist/commands/workflow/tests.js`, and no other file in `dist/` differs from that commit. So no form that 36164f29f refused is accepted now.
- **Tests:** Since 719762ec3 only the three tests named in the owner's answer changed, with one constant they alone used (`LOST_TEXT`) removed. Names and inputs are the same. Each expects "could not read the input" with the line of the first hidden criteria heading, for the plan that lost a criterion and for the complete one. Since 36164f29f the test file only gained lines. `build-tests-red-3-2.md` shows all three red before the code change.
- **Test runs:** `tests.test.ts` passes 336 of 336, `workflow-shape.test.ts` 449 of 449.
- **Inputs, run with `node dist/cli.js tests plan-check`:** The toy plans in `tmp/v11/` hold no task blocks, so the check refuses them for that reason. The runs used complete plans in `tmp/v12/`; both exit 0 without an input.

<!-- prettier-ignore -->
| Input | Plan that lost a criterion | Complete plan |
| --- | --- | --- |
| `tmp/v11/open_quote.md` | exit 1, could not read, line 17 | exit 1, could not read, line 17 |
| `tmp/v11/tilde.md` | exit 1, could not read, line 20 | exit 1, could not read, line 20 |
| `tmp/v11/closed_quote.md` | exit 1, lost "B holds." | exit 0 |
| `tmp/v11/closed_plain_heading.md` | exit 1, lost "B holds." | exit 0 |

- **Same shapes as the planned tests:** Inputs rebuilt from the tests of tasks 10, 12 and 14 also give "could not read the input" for both plans, with the line of the first hidden heading.
- **Wording (task 12):** One sentence changed in `.bkit/core/.bkit/workflows.md` § Test-first; it now names the test-loosened and test-wrong restores. In `bkit-build-plan-verify.md` the `test-wrong` bullet now covers non-`null` gaps. In `bkit-build-plan-tests.md` the `Updated tests` and `Else` bullets are indented under the `test-loosened` branch, with no word changed. The installed copies carry the same changes, and the hashes in `.bkit/version` match. `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. `bkit-text-ceiling.json` is unchanged.
- **Records:** The last row of `1316-plan-check-unclosed-quoted-input-passes-a-lost-criterion` is `CLOSED`. No row of `1316-build-takeover-gaps-plan-check-reader-known-limits` mentions reading by parts.
- **Already landed:** The tests step accepted both tests of task 14 as passing before this group's code: "the safety rule of group 2 already satisfies it (`unreadLine` and `CLOSED_CODE`)".
- **Brief:** `build-brief-3-1.md` still holds the older text of tasks 10, 12 and 14. The plan's text was used.
- **Not run:** the full suite and the group gate, as instructed.

## Identified Gaps Log

None
