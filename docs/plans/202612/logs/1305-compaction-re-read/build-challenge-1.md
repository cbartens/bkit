Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A published local build that compacts between Step 15's push and Step 16, and holds neither `PUBLISH` nor its first session folder, closes as "Built locally, not published" although its branch is already on GitHub
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:764` · **Goal:** in · **Confidence:** likely · **Evidence:** Step 15 sub-step 2 writes `Publish: pr` or `Publish: held` to `build-summary.md` (`.bkit/core/engine/commands/workflow/summary.ts:1042`), and sub-step 4 then pushes a published run. § After a compaction never reads that line: sub-step 1 uses the closing row only for a run that has ended, and this run has not. The header's **Comments** rule tells a chat without `SESSION_DIR` to run `repo info` again, which makes a new, empty folder (`newSessionDir`, `.bkit/core/engine/commands/workflow/repo.ts:118`). Run in a throwaway repo with a LOCAL runtime row and a DONE `build-summary` row: `status route` prints `publish: true` with the prompt file and exits 2 (`prompt.md ... does not exist`) without it, `runtime assert` prints `runtime: LOCAL`, and `status resume` prints step 16, `active: true`. Sub-step 2 then sets `PUBLISH` = false, so Step 16 takes **Held close**. The close itself was read, not run. LOW: both values must be lost in a short window, nothing is pushed wrongly, and `/bkit-ship` still lands the build.
  - **DONE WHEN:** under decision `1305-build-resolves-publish-again-after-compaction`, § After a compaction takes the publish value of a run whose Step 15 summary is written from the `Publish:` line of this run's `build-summary.md` before it falls back to the runtime. A run without that line keeps today's order, and a local run with no recorded value stays held. No engine file changes, and the rendered copies match their source. The added words need the owner's approval of a higher workflow word limit.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reads the publish value its summary recorded before it asks the runtime` fails on § After a compaction naming neither `build-summary.md` nor its `Publish:` line ahead of its `runtime assert` block

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A compacted chat whose `workflows start` call fails with any exit except 6 is sent on to the **Open decision** steps, although nothing printed an open decision
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:781` · **Goal:** in · **Confidence:** likely · **Evidence:** § After a compaction sub-step 3 routes that call with "**If** exit 6" and then "**Else**", so the **Else** also takes every failed call. The header's rule "Exit non-zero with no `Route:` ... → **Failure Path**" does not help, because the call has a route. Run in a throwaway repo: with `--month={YYYYMM}` left unfilled, the call exits 2, prints no `openDecision`, and writes nothing. The section says to drop an unheld `--token` or `--session-dir`, but says nothing about the other values of the call. LOW: a chat that sees no `openDecision` most likely notices, and no run has shown the failure.
  - **DONE WHEN:** only an exit 0 of that call leads to the **Open decision** steps, exit 6 still stops the chat, and any other exit goes to the **Failure Path**. The existing tests of the section stay unchanged, and the rendered copies match their source. The added words need the owner's approval of a higher workflow word limit.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reopens a question only when workflows start exits 0` fails on the route after the section's `workflows start` block naming no exit 0 for the **Open decision** steps

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A compacted chat that follows the message to the **Resume** rule is routed past an open owner question, because nothing there names § After a compaction sub-step 3
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:749` · **Goal:** in · **Confidence:** possible · **Evidence:** unchanged since round 2, and already deferred under the same title. The **Resume** rule (now line 51) still reads the open question from what Step 2's `workflows start` printed, and never names § After a compaction (now line 755). The three places that point to the section (lines 407, 1389 and 1433) name sub-steps 1-2 only. · **Prior:** C1-1
  - **DONE WHEN:** the **Resume** rule sends a chat that was compacted after Step 2 to § After a compaction sub-step 3, so one route decides where it carries on, and every rendered header stays under 20000 characters.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the build's Resume rule sends a compacted chat to the compaction section` fails on the **Resume** rule holding no mention of § After a compaction

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** After a compaction between the close commit and the push, a push that fails has two opposite instructions: Step 16 says **Failure Path**, the new section says NEVER enter it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:766` · **Goal:** in · **Confidence:** possible · **Evidence:** unchanged since round 2, and already deferred under the same title. The route for `active` = false (now line 774) still says "NEVER restart the run or the **Failure Path**", while Step 16's `branches push`, `locks release` and `prs open` each send a non-zero exit there. Backed by reading only. · **Prior:** C2-4
  - **DONE WHEN:** the route for an ended run says that the run is not failed merely because it is closed, and that a Step 16 command that fails after the compaction still takes the route its own step names.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted chat finishing an ended run keeps Step 16's own failure routes` fails on the `active` = false route saying nothing about a Step 16 command that exits non-zero

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The trial lines in the pre-push hook can land on `dev` unnoticed, and a later push of a branch with this name then skips type checks, lint and most tests
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** in · **Confidence:** likely · **Evidence:** unchanged since round 2, and already deferred under the same title. Lines 521-524, from commit `481ae1095`, are still in the file, and `origin/dev` does not have them. No plan task, test or gate checks that they are gone before the landing. · **Prior:** C2-5
  - **DONE WHEN:** under decision `1147-cloud-branches-push-with-short-checks`, the four lines of `481ae1095` are gone from `.husky/pre-push` before the code reaches `dev`, and the full gate has run on the result. The manager removes them, so this build does not edit the file, and the test goes in with or after the removal.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `.husky/pre-push gives no single named branch the short gate` fails on the line that compares `$BRANCH` with `feat/1305-compaction-re-read`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A step subagent of a running `/bkit-build` compacts, takes "If you are running a /bkit-* workflow" to mean itself, and starts doing the main chat's steps beside it
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/preflight-rules.sh:11` · **Goal:** in · **Confidence:** possible · **Evidence:** unchanged since round 1, and already deferred under the same title. The message text is the same, and the live-check table in `.bkit/core/.bkit/providers.md` § Rules-read advisory has one subagent row, which does not say that the subagent belonged to a running workflow. No run has shown the failure. · **Prior:** C1-2
  - **DONE WHEN:** the message, or a live check with a real bkit step subagent, shows that a compacted subagent of a running workflow goes on with its own task and runs no `status resume`. No agent can settle the wording, because the text is the owner's (Q2 A): the owner either adds a clause that leaves subagents out or keeps the text and accepts the risk.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the post-compaction constant leaves the workflow part to the chat that started the workflow` fails on the constant saying nothing about subagents

<!-- bkit:task 6 end -->
