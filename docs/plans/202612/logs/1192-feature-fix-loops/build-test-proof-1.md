Verdict: CONCERNS

<!-- verdict:end -->

# Test Proof Review

## Proofs

### Task 4 — `.bkit/core/engine/commands/workflow/decisions.test.ts` :: `decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds`

- **Proof:** HISTORY_EQUIVALENT
- **evidenceHash:** ab198f404d18b6f0b2fd3dd3c1789bab1ac17046e2e2a64cda0e642032c9cd83
- **failingAssertion:** AssertionError: expected 'Stop' to be 'Try again' // Object.is equality (`expect(result.json.loopRecommended).toBe("Try again")`, from `build-tests-red-1-1.md`; the packet's own failure text is cut off before this test's row)
- **rationale:** Replay did not load the test (`red-not-loaded`), but the original red is the `fails on` behaviour (a `build.tests` stuck pause recommending `Stop`), and the only change in the diff is the expected literal `step 2:` to `step 7:`, an equally strict check that follows the renumbered `Decision order` (`DECISION_STEP.earlier = 7`). The packet cuts the diff off before the test's last lines; the live file still holds the strict grant and resume assertions there, `build-tests-green-1-2.md` still listed the test as `red` rather than `changed`, and `merge-dev-1.md` records only `step 2:` to `step 7:` edits to this file's expectations.

### Task 4 — `.bkit/core/engine/commands/workflow/decisions.test.ts` :: `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`

- **Proof:** OWNER_REQUIRED
- **evidenceHash:** 1593c69553c5f5383b25b15890e3e2ea27c6c2351bfe4de48828fa34fab8f250
- **failingAssertion:** none
- **rationale:** Replay did not load the test (`red-not-loaded`) and the packet records `originalRedState: vacuous`, so no proven red shows the resumed wording being dropped or `debug.fix` recommending `Stop`. An earlier version did fail in `build-tests-red-1-1.md` (expected 'Stop' to be 'Try again'), but at its first `build.tests` check, before the resume and `debug.fix` checks ran, and its `resumed.code` assertion was later rewritten from `EXIT_BAD_DECISION` to `0`.

### Task 9 — `.bkit/core/engine/commands/workflow/decisions.test.ts` :: `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`

- **Proof:** OWNER_REQUIRED
- **evidenceHash:** a37e94def97f063e2564261fd3e4c8bba6e877f2bc537270e17f49441d8b717d
- **failingAssertion:** none
- **rationale:** Replay did not load the test (`red-not-loaded`) and the packet records `originalRedState: taken-over`, which `build-tests-red-1-2.md` describes as "changed hands, not proven failing". The task's `fails on` clause describes a wrong expectation inside the test itself (`EXIT_BAD_DECISION` instead of `0`), which the live test now has corrected to `0`, so there is no proven product failure to carry forward.
