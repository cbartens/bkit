Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. The supplied diff shows the 20 largest files, 500 lines each. The engine files it leaves out were read with `git diff`; the generated copies (`dist/`, `.agents/`, `.claude/`, `.cursor/`, `.opencode/`, `.codex/`) and `.bkit/instructions.md` were not read.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The owner picks branch B in the branch question, and the start still resolves the feature and issue from the branch named first in the prompt, so ship lands branch B under another feature's record or ships the branch that was not picked
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:776` · **Goal:** in · **Confidence:** proven · **Evidence:** `workflows.ts:776` (`namedFid(promptText, …)`) and `workflows.ts:864` (`prompt: promptText`) read the unchanged prompt after `workflows.ts:739` saved the answer in `state.branch`. Observed with `dist/cli.js` in scratch repos: (a) `/bkit-ship feat/101-export feat/102-import`, both features recorded in `.bkit/issues.jsonl`, answer `B` with `--post` gives `go`, `fid` 101-export, `issueId` 101, `shipBranch` feat/102-import, and writes the labels and the Step 1 comment to #101, with only a `branchWarning`; (b) `/bkit-ship #101 feat/101-export feat/101-other` while `.worktrees/101-export` exists, answer `B` gives `go`, `namedBranch` feat/101-other, `shipBranch` feat/101-export and no warning; (c) `/bkit-debug #101 branch=feat/nope`, answer `feat/101-real` exits 3 with `FID "nope" does not match the github shape`; (d) `/bkit-debug #101 branch=feat/101-nope`, same answer, gives `go` with `fid` 101-nope on branch feat/101-real. The existing branch-question tests assert `namedBranch` only, never `fid` or `issueId`.
  - **DONE WHEN:** Once `state.branch` is set from an answer, it replaces every branch name of the prompt when the issue, the feature id and the month are resolved, while `prompt.md` and its modifiers stay as they are. The run, its worktree, its labels and its comment belong to the picked branch's feature.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch under its own feature and issue` fails on `fid` 101-export and a comment on #101 after the answer `B` picks feat/102-import
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch when the other branch of the issue has a worktree` fails on `shipBranch` feat/101-export after the answer picks feat/101-other
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes the feature id from the answered branch, not from the missing one the prompt names` fails on exit 3 for `branch=feat/nope` and on `fid` 101-nope for `branch=feat/101-nope`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `/bkit-ship #101 branch=claude/fix-export` ships `feat/101-export` without a word, because the feature's worktree already exists on that other branch
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1020` · **Goal:** in · **Confidence:** proven · **Evidence:** `workflows.ts:1020` takes `setup.out.branch` as `shipBranch` and never compares it with `namedBranch`. The setup refuses an existing worktree on another branch for debug only (`workflow === "debug" && named`, just above `worktrees.ts:2482`) and resumes it for ship. Observed with `dist/cli.js`: worktree `.worktrees/101-export` on feat/101-export and an existing branch claude/fix-export give `go`, `namedBranch` claude/fix-export, `shipBranch` feat/101-export, `mode` resumed, `branchWarning` null, no advisory. The setup code is unchanged from `origin/dev`, and the old ship Step 1 took the printed branch the same way (read, not run), so the gap is older than this build. Task 1 does not close it, because a branch without `feat/` names no feature.
  - **DONE WHEN:** A ship whose prompt or answer names a branch never returns `go` with a different `shipBranch`: it exits 3 before the run opens, names both branches in `reason`, releases its lock and leaves the existing worktree as it was.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses to ship a named branch when the feature's worktree is on another branch` fails on `route` go with `shipBranch` feat/101-export

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The owner answers ship's branch question with the option's own text, and the start reads it as a branch called "Use", exits 3 into the Failure Path, and keeps the bad answer so a corrected one fails too
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:739` · **Goal:** in · **Confidence:** proven · **Evidence:** the question prints `A) Use branch {name} — …` and asks for "a letter per question", and the workflow lets the agent use the host question tool and write the reply to a file. `workflows.ts:734-739` accepts a letter only alone or before `)`, `stop` only alone, and saves anything else whole as `state.branch`; `workflows.ts:808` then throws for ship without clearing it. Observed for ship, each exit 3 `branch … does not exist`: `Use branch feat/101-two`, `use feat/101-two`, a name in backticks, `feat/101-two.`, `Q1: B`, `B.`, and the full Stop option `Stop — nothing changes; the run can be started again`. Debug asks again for the same replies, this time without listing the candidates. After a mistyped `feat/101-exprt`, the corrected answer `feat/101-export` in the same session exits 3 again, because the second call has no `pendingAsk` and `start-state.json` still holds the first name.
  - **DONE WHEN:** The letter forms and the text of an option pick that option, Stop included, and a reply that contains one existing branch name picks that branch. An answer that names no existing branch does not stay in `start-state.json`, so a corrected answer in the same session is read. A missing branch that the prompt itself names still exits 3 in ship.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads an option's own text and letter forms as that branch option` fails on exit 3 for `Use branch feat/101-two`, `Q1: B` and `B.`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops on the full Stop option of the branch question` fails on exit 3 `branch Stop does not exist`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships after a mistyped branch answer is corrected in the same session` fails on a second exit 3 for the corrected name

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** On a Linear or Jira repo the owner answers the issue question with `#1004`, as the question suggests, and the session is stuck on an issue id that can never resolve
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:746` · **Goal:** in · **Confidence:** proven · **Evidence:** the fallback `/^#?([0-9]+)$/` at `workflows.ts:743-746` runs for every tracker and saves `1004` as `state.issue`, and the question says "name the issue as #N, its key or its URL". Observed on a Linear repo with `/bkit-plan 1004`, for both replies `#1004` and `1004`: exit 80 `issue-fetch`; after the three MCP files the workflow asks for are written, exit 3 `issue "1004" is not a linear issue id`. After the reply `1004`, the corrected answer `ENG-1004` in the same session still works on `1004`, because `pendingAsk` is gone. Jira saves `1004` in the same way. On GitHub, a reply naming an issue that does not exist (`#999`) also stays saved, and the corrected `#101` is ignored. The old Step 1 parsed the reply with the tracker's own id shape.
  - **DONE WHEN:** With Linear or Jira, a reply without a valid key is not saved and the issue question is asked again. A later answer in the same session replaces an issue that came from an earlier answer and could not be read.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when a Linear or Jira reply is a bare number` fails on exit 80 with `start-state.json` holding issue `1004`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes a corrected issue answer after the first could not be read` fails on `start-state.json` still holding issue `999` after the answer `#101`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The owner answers "not #101 but #102", and the run starts on #101
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:744` · **Goal:** in · **Confidence:** proven · **Evidence:** `workflows.ts:741-746` takes `candidates[0]` of the reply and ignores the rest. Observed for `/bkit-plan #101 #102`: the replies `not #101 but #102` and `#101 is done, use #102` both give `go` with `issueId` 101. With `--post` the start then writes its labels and comment to that issue. The old Step 1 ran `fids parse` on the answer, whose exit 8 asked again when more than one issue was named.
  - **DONE WHEN:** A reply that names more than one issue picks none: the start asks the issue question again, and takes no lock and writes nothing to the tracker.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the issue reply names two issues` fails on `route` go with `issueId` 101 for the reply `not #101 but #102`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A start without an issue fails once because the remote cannot be reached, and the next start opens `{fid}-b` instead of the name it just told the owner to use
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:620` · **Goal:** in · **Confidence:** proven · **Evidence:** `releaseStartLock` removes the lock but leaves the empty `docs/plans/{YYYYMM}/logs/{fid}/` folder that taking it made, and `freeFid` (`fids.ts:149`) counts a name with a log folder and no open run as used. Observed for `/bkit-plan tidy export helpers` with the remote moved away: exit 3 and the warning `Name dev-tidy-export-helpers in the next prompt to continue this run`; with the remote back, the same call in the same session gives `dev-tidy-export-helpers-b`. The plan's row for a failed worktree setup says that a created worktree stays and the next start resumes it. Runs with an issue keep their name. No data is lost.
  - **DONE WHEN:** After a start that failed before its run opened, the same issue-less prompt gets the same feature id again, and resumes a worktree that the failed start created.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start keeps an issue-less name after a setup that failed before the run opened` fails on `fid` dev-tidy-export-helpers-b on the second call

<!-- bkit:task 6 end -->
