Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A published local build that compacts after its close commit and no longer holds `PUBLISH` always gets `false` back, so it closes a second time as "Built locally, not published" and never opens its PR
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:751` · **Goal:** in · **Confidence:** proven · **Evidence:** Step 16 **Publish close** sub-step 3 runs `workflows close --session-dir="{SESSION_DIR}"`, and that verb deletes the session folder (`sessionRemoval`, `.bkit/core/engine/commands/workflow/workflows.ts:4832`). The push, `prs open` and the CI dispatch come after it. From then on sub-step 1's `status route --prompt-file="{SESSION_DIR}/prompt.md"` cannot work, and sub-step 2 turns every LOCAL run into `PUBLISH` = false, although `publish.local` defaults to true. Run in a throwaway repo with `publish=true` in the saved prompt: `publish: true` before the close; `sessionRemoved: true` from the close; then `status route` exit 2 (`prompt.md does not exist`), `runtime: LOCAL`, `active: false`. Step 16's **Held close** block then exited 0 on the closed run, added a second `workflow-done` row with `"ending":"held","publish":false`, and printed the "Built locally, not published" comment. Gate 16's first `steps gate` passed, and the `build-create-pr` gate runs only when `PUBLISH` = true, so nothing reports the missing PR. The first close had recorded `"ending":"done"`, so the true answer was on disk. Not seen in a live chat: a summary that keeps `PUBLISH` hides it.
  - **DONE WHEN:** in `.bkit/core/workflows/bkit-build.md` § After a compaction, a chat whose run has already ended takes the publish value from that run's last `workflow-done` row (`ending` `done` = published, `held` = not published) before the prompt file and the runtime are tried, so a published run finishes **Publish close** and a held run never pushes. The existing tests of the section stay unchanged, no engine file changes (decision `1305-build-resolves-publish-again-after-compaction`), and the rendered workflow copies match their source.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat takes the publish value of an ended run from its workflow-done row` fails on § After a compaction naming neither `workflow-done` nor `ending` ahead of its `runtime assert` block

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A cloud build that compacts, no longer holds `PUBLISH` and then fails leaves its commits and its record unpushed in a container that is thrown away, and reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:195` · **Goal:** in · **Confidence:** proven · **Evidence:** the change sends Decision Pause step 7, Step 15 and Step 16 to § After a compaction when `PUBLISH` is not held, but not the **Failure Path**. Its step 5 still treats "not held yet" as a failure before `status route` ran and never passes `--push`. Step commits are never pushed before Step 15 (**Status branch:** "per-step commits, no pushes"), so on a cloud run that push is the only copy. Run in a throwaway repo with a `CLOUD_CLAUDE` runtime row: `workflows handover --ref=...` without `--push` exited 0 with `pushed: false` and `message: ""`, left the handover and `status.jsonl` uncommitted, and linked the issue comment to a file that is not on GitHub. `.bkit/workflows.md` § Publish resolution says a non-local run always publishes, and sub-step 2 of the new section follows that; the Failure Path does not. Cursor cloud runs are the most exposed, because that host sends no message after a compaction. The loss itself was shown by command; a live compacted cloud run was not.
  - **DONE WHEN:** a chat in the **Failure Path** that has passed Step 2 and does not hold `PUBLISH` reads it back before step 1, because `workflows fail --session-dir` deletes the saved prompt: a cloud run then pushes its record, and a local held run still pushes nothing. A read that fails leaves the value not held and goes on with the Failure Path, never back into it (`.bkit/workflows.md`: "Failure Path never calls `bkit runtime assert`: its non-zero route would loop into itself"; that line is updated if the fix reads the runtime there). The guard that `PUBLISH` = false or not held never passes `--push` stays word for word, and the rendered workflow copies match their source.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt` fails on the Failure Path holding no line that names § After a compaction ahead of its `workflows fail` block

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A compacted chat that follows the message to the **Resume** rule is routed past an open owner question, because nothing there names § After a compaction sub-step 3
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:749` · **Goal:** in · **Confidence:** possible · **Evidence:** the fixed message sends the chat to "the `status resume` command its **Resume** rule names" and tells it to carry on from there. The **Resume** rule's open-question route reads what Step 2's `workflows start` printed, which a compacted chat does not have, so the next match is "**Else** → Step `number`". The working route is sub-step 3 of the new section, but the three pointers the change adds name sub-steps 1-2 only. The section is found only by a chat that acts on its "Run only if" line between Step 6 and § Pending takeovers. Its own last route, "go on where the chat was", also differs from the **Resume** rule's "Step `number`". The five live checks predate the section. This is the open-question half of C1-1. LOW, because the whole file is read again and the cost is a repeated step or question, not lost work. · **Prior:** C1-1
  - **DONE WHEN:** the **Resume** rule sends a chat that was compacted after Step 2 to § After a compaction sub-step 3, so one route decides where it carries on, and every rendered header stays under 20000 characters. The Jira header is at 19996 now, so the fix shortens the **Resume** rule by at least what it adds.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the build's Resume rule sends a compacted chat to the compaction section` fails on the **Resume** rule holding no mention of § After a compaction

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** After a compaction between the close commit and the push, a push that fails has two opposite instructions: Step 16 says **Failure Path**, the new section says NEVER enter it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:766` · **Goal:** in · **Confidence:** possible · **Evidence:** **Publish close** sub-step 3 writes the `workflow-done` row before `branches push`, so `status resume` prints `active: false` while the push, the lock release and the PR are still to come. The section then says "NEVER run `workflows start` or enter the **Failure Path** anew", while the push, the lock release and `prs open` each route a non-zero exit to the **Failure Path**. A chat that obeys the capitals stops with no failure comment and no `bkit:failed` label, and the issue still reads as in progress. Backed by reading only; the plan's Task 19 asks that an ended run is not failed again, and does not say what a command that fails afterwards does.
  - **DONE WHEN:** the route for an ended run says that the run is not failed merely because it is closed, and that a Step 16 command that fails after the compaction still takes the route its own step names.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted chat finishing an ended run keeps Step 16's own failure routes` fails on the `active` = false route saying nothing about a Step 16 command that exits non-zero

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The trial lines in the pre-push hook can land on `dev` unnoticed, and a later push of a branch with this name then skips type checks, lint and most tests
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** in · **Confidence:** likely · **Evidence:** commit `481ae1095` makes pushes of `feat/1305-compaction-re-read` run `bkit:gate:min` in place of the full gate. The owner allowed it for this managed run (`1147-cloud-branches-push-with-short-checks`), and the manager's brief says he removes the lines before the code lands (`build-input-1.md:33`). No plan task, test or gate checks that, so the removal rests on memory. Success Criterion 5 says nothing else changes. The same finding on another trial branch was deferred as LOW (`1425-manager-rerun-recorded-challenge-low-husky-pre-push-521-70f5c7f7`).
  - **DONE WHEN:** under decision `1147-cloud-branches-push-with-short-checks`, the four lines of `481ae1095` are gone from `.husky/pre-push` before the code reaches `dev`, and the full gate has run on the result. The manager removes them, so this build does not edit the file, and the test goes in with or after the removal.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `.husky/pre-push gives no single named branch the short gate` fails on the line that compares `$BRANCH` with `feat/1305-compaction-re-read`

<!-- bkit:task 5 end -->
