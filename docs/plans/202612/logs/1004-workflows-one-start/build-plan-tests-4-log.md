Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 13: feature rows `{kind: "feature", key}` that make the checkout's branch carry an issue from .bkit/core/engine/commands/workflow/fids.ts:668
SOURCE — TASK 13: `route`, `askKind` `branch-select`, `B) Use branch {name}` option text from .bkit/core/engine/commands/workflow/workflows.ts:778
SOURCE — TASK 14: output key `shipBranch` from .bkit/core/engine/commands/workflow/workflows.ts:1263
SOURCE — TASK 16: own-branch options `feat/{issue}-` of the branch question from .bkit/core/engine/commands/workflow/workflows.ts:1023
SOURCE — TASK 18: `refusing to ship {target}` refusal text from .bkit/core/engine/commands/workflow/worktrees.ts:2358
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch outside the feature of the session's checkout`
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch the prompt names outside the feature of the session's checkout`
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a wrapped or punctuated branch name with a slash`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a branch word after switch, change or set`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch word next to a merge target`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name`
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when the prompt rules out a branch with a slash in its name`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch with a slash named in quotes or with end punctuation`
WROTE — TASK 18: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads origin/ before a branch name as that branch`
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a branch word after switch, change or set` — changed its last case only: `#101 switch to claude/fix-login` now expects the branch question offering `claude/fix-login` and the feature branch, not a silent choice, and its comment is corrected; allowed by the owner's answer Q132 A
