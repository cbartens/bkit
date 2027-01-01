Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: askKind branch-select and option "Use branch {name}" from .bkit/core/engine/commands/workflow/workflows.ts:710-716
SOURCE — TASK 6: feature row {kind: feature, key} from .bkit/core/engine/commands/workflow/fids.ts:662-664
SOURCE — TASK 7: exit 3 as the setup code from .bkit/core/engine/commands/workflow/workflows.ts:808
SOURCE — TASK 8: Stop option text "Stop — nothing changes; the run can be started again" from .bkit/core/engine/commands/workflow/workflows.ts:597
SOURCE — TASK 8: saved answer key branch in start-state.json from .bkit/core/engine/commands/workflow/workflows.ts:739
SOURCE — TASK 9: saved answer key issue in start-state.json from .bkit/core/engine/commands/workflow/workflows.ts:746
SOURCE — TASK 9: askKind issue-reference from .bkit/core/engine/commands/workflow/workflows.ts:876
SOURCE — TASK 9: missing issue answers gh: Not Found (HTTP 404) from vitest.workflows-start-fixture.ts:55
SOURCE — TASK 10: askKind issue-ambiguous from .bkit/core/engine/commands/workflow/workflows.ts:763
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch under its own feature and issue`
FAILURE — TASK 6: `workflows start ships the picked branch under its own feature and issue`: AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { Object (route, fid, ...) } (received fid 101-export and issueId 101, expected 102-import and 102)
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch when the other branch of the issue has a worktree`
FAILURE — TASK 6: `workflows start ships the picked branch when the other branch of the issue has a worktree`: AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(3) } (received shipBranch feat/101-export, expected feat/101-other)
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes the feature id from the answered branch when the prompt names a missing feature`
FAILURE — TASK 6: `workflows start takes the feature id from the answered branch when the prompt names a missing feature`: AssertionError: expected [ Array(2) ] to deeply equal [ …(2) ] (received code 3 for both cases)
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start opens the run of the answered branch, not of the missing one the prompt names`
FAILURE — TASK 6: `workflows start opens the run of the answered branch, not of the missing one the prompt names`: AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', fid: '101-real', …(2) } (received fid 101-nope)
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses to ship a named branch when the feature's worktree is on another branch`
FAILURE — TASK 7: `workflows start refuses to ship a named branch when the feature's worktree is on another branch`: AssertionError: expected { code: +0, route: 'go', …(1) } to deeply equal { code: 3, route: null, …(1) } (received shipBranch feat/101-export)
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads an option's own text and letter forms as that branch option`
FAILURE — TASK 8: `workflows start reads an option's own text and letter forms as that branch option`: AssertionError: expected [ { …(4) }, …(5) ] to deeply equal [ { …(4) }, …(5) ] (received code 3 for all six replies)
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops on the full Stop option of the branch question`
FAILURE — TASK 8: `workflows start stops on the full Stop option of the branch question`: AssertionError: [bkit-workflows] branch Stop does not exist : expected 3 to be +0
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships after a mistyped branch answer is corrected in the same session`
FAILURE — TASK 8: `workflows start ships after a mistyped branch answer is corrected in the same session`: AssertionError: expected 'feat/101-exprt' to be undefined (the mistyped name stays in start-state.json)
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when a Linear or Jira reply is a bare number`
FAILURE — TASK 9: `workflows start asks again when a Linear or Jira reply is a bare number`: AssertionError: expected [ { tracker: 'linear', …(6) }, …(3) ] to deeply equal [ { tracker: 'linear', …(5) }, …(3) ] (received code 80 and saved issue 1004)
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes a corrected issue answer after the first could not be read`
FAILURE — TASK 9: `workflows start takes a corrected issue answer after the first could not be read`: AssertionError: expected '999' to be '101' // Object.is equality
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the issue reply names two issues`
FAILURE — TASK 10: `workflows start asks again when the issue reply names two issues`: AssertionError: expected [ { …(7) }, { …(7) } ] to deeply equal [ { …(7) }, { …(7) } ] (received route go with issueId 101)
