Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Goal:** in · **Confidence:** likely · **Evidence:** The new text (also `.bkit/core/hooks/preflight-rules.sh:11`) says to carry on "without first running Steps 1-2 again". `PUBLISH` is set only by the `status route` block in Step 2 (`.bkit/core/workflows/bkit-build.md:585`), which relies on running again on every resume; `workflow-shape.test.ts` (`re-derives publish on resume`) records that reliance and that the Decision Pause treats an unset value as publish true. `status resume` prints no publish field (run on this run's log: none, while `status route` with a `publish=false` prompt printed `publish: false`). When the summary drops the value, the Decision Pause's **Else** branch runs `workflows handover --push` (`bkit-build.md:409`), and Step 15 sub-step 3 (`bkit-build.md:1356`) and Step 16 (`bkit-build.md:1390`) skip the push only on `PUBLISH` = false. `branches push` and `prs open` have no held-run check. An empty `--publish=` at Step 15 sub-step 2 is refused, but a guessed `true` or a dropped flag is not. This breaks `.bkit/workflows.md` § Publish resolution (a held run has no branch push and no PR), and `docs/security.md` § Public repo content says pushed content cannot be un-published. The live checks did not cover a held run.
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-build.md`, a chat that no longer holds `PUBLISH` runs Step 2's read-only `status route` block again before Step 15 uses the value, and the Decision Pause and Step 15 never push while `PUBLISH` is not held, as the Failure Path already does. The fixed message text stays as the owner approved it (`1305-compaction-message-stays-fixed-text`, `1305-reread-rules-workflow-then-run-record`), and the rendered workflow copies match their source.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push` fails on Step 15 holding no `status route --workflow=build` command ahead of `branches push --mode=feature`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Decision Pause with no held publish value never pushes the record` fails on the Decision Pause guard naming only `PUBLISH` = false, so an unset value takes the `--push` branch

<!-- bkit:task 1 end -->
