Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/branches-sync.test.ts
RUN — pnpm bkit:lint:file .bkit/core/engine/commands/workflow/branches.ts
RUN — pnpm typecheck
RUN — pnpm build
RUN — pnpm bkit:generate
RUN — pnpm bkit:lint:prose
RUN — pnpm bkit:text:ceiling check
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/audits/workflows/close-squash.integration.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/commands/workflow/branches.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/audits/repo/agent-wording.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/audits/workflows/catalog-parity.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/tools/instructions-sources.test.ts
RUN — BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file .bkit/core/engine/tools/instructions-coverage.test.ts
EVIDENCE — TASK 9 (1, ancestor remote): branches-sync.test.ts 118/118 passed after the edit, including "a --pr re-run after exit 81 pushes the merge of dev that the first run committed" (TASK 8) and the recorded TASK 9 test.
EVIDENCE — TASK 9 (method for 2-6): scratch trials of `branches land --pr=5` with a bare remote, a `gh` stand-in and a `git` wrapper, run on copies of dist from before (HEAD) and after the change, with LAND_ATTEMPTS 3 and backoff start 0 in both copies (script scratchpad/t9/trial.sh).
EVIDENCE — TASK 9 (2, failed branch fetch): before and after match. Merge of dev made in this run: 1 push, exit 17 "still not merged". Unpushed merge from an earlier run: 0 pushes, exit 17 "still not merged". After adds one log line "its remote commits are not checked" in the first case.
EVIDENCE — TASK 9 (3, deleted remote branch): before and after match. Merge of dev made in this run: exit 8, push rejected "stale info". Unpushed merge from an earlier run: 0 pushes, exit 17 "still not merged".
EVIDENCE — TASK 9 (4, nothing to push): before and after match, with the remote branch equal and with it ahead: 0 pushes, exit 17 "still not merged".
EVIDENCE — TASK 9 (5, repeat after exit 17 with dev moved): after: first re-run exit 17 with 0 pushes, tracking ref then equals the other commit; dev moved; repeat exit 17 with 0 pushes; the remote branch keeps the other commit. Before: the first re-run exited 0 and the remote branch lost the commit.
EVIDENCE — TASK 9 (6, bring the commits in): after `git merge origin/feat/12-x` in the checkout, the repeated command exited 0 with 1 push, and the landed commit on dev holds the other commit's file.
DONE — TASK 9: A --pr re-run that still holds an unpushed merge of dev overwrites commits that only the remote PR branch has — every push in mergeDevIntoPrBranch stops with exit 17 when the fetched origin/{branch} is not an ancestor of the local branch (.bkit/core/engine/commands/workflow/branches.ts)
