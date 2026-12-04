Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Owner-only text ceilings raised by an automated execute step, against the plan's never-raise limit, with only a headless assumed answer as owner attribution
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `scripts/gate/bkit-text-ceiling.json:3`
  - **DONE WHEN:** No agent can settle it: `raise` is owner-only (TTY plus typed RAISE) and leaves no record, so an agent cannot prove or undo the owner's intent, and the plan's Task 8 plus `build-input-2.md:152` say "match or lower, never raise". The owner decides at ship: (A) confirm with `bkit decisions apply --by=owner --confirm --q=3 --reason-file=...` that they ran `pnpm bkit:text:ceiling raise` for prompts 79615 and workflows 56709, replacing the `Accept (assumed)` by `headless` in `build-decision-2-1.md`; or (B) restore prompts 79590 and workflows 56689 and trim 25 prompt words and 20 workflow words. Detecting hand raises in general stays with #1164's audit of confirm-only actions.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `the prompts and workflows ceilings match the plan's limits` fails on prompts ceiling 79615 > 79590 and workflows ceiling 56709 > 56689 (option B only)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A later edit can paste the build-only `gate-opt-out-forbidden` permission into a debug fix prompt and every test stays green, because the debug guard keys on a retired literal
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/tools/instructions.test.ts:2032`
  - **DONE WHEN:** The `permits` predicate in `a debug fix prompt carries no opt-out permission it cannot check against a decision record` reads the live `gate-opt-out-forbidden` clause text from `.bkit/instructions.md` § Clauses and matches it in `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce` and `bkit-debug-failure-soak`, instead of the string "Add an opt-out only on a recorded `Fix now`", which no prompt, workflow or clause holds any more.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the debug opt-out guard flags a debug prompt line that carries the gate-opt-out-forbidden clause` fails on the predicate at :2032 returning false for the clause text under `### gate-opt-out-forbidden`, so a synthetic debug line holding that permission is not flagged

<!-- bkit:task 2 end -->
