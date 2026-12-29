Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An orchestrator that writes a `From: verify` pause without its `Group:` header and records `steps finish --step=build-decision --field=route=continue` gets `continue` accepted on a whole-build (`build-plan-verify-holistic`) commit, where `bkit decisions skip` and `bkit decisions route` refuse the same file for missing group evidence
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1396` · **Goal:** in
  - **DONE WHEN:** `continueCheck` derives live `sourceChanged` by the same rule as `pauseSourceChanged` (`From: holistic` reads the whole-build row; `From: verify` reads only its own numeric `Group`'s `build-plan-verify` row; a verify pause with no numeric `Group` is unknown, `null`), so `steps finish --field=route=continue` passes exactly when `bkit decisions skip` passes, as its doc comment and the plan's `continueCheck` spec ("returning unknown (`null`) when no applicable verify commit exists") state; cross-reference `docs/security.md` § Trust boundaries (CLI validates status logs it is given).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue on a verify pause with no Group header when only a whole-build verification commit resolves` fails on `continueCheck` passing `group` = null into `sourceChangedSinceVerify`, which then reads the `build-plan-verify-holistic` row at `HEAD`, sees no source change, and lets `steps finish` exit 0 and append a `route: continue` row, while `bkit decisions skip --file` on the same file exits 1

<!-- bkit:task 1 end -->
