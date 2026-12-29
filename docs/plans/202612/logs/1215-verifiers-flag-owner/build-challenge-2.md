Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `reason` change on one tier (`prompts`) waives an unauthorized ceiling raise on the other tier (`workflows`) with no `workflows.reason` change in both Step 7 and Step 9
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` · **Goal:** in
  - **DONE WHEN:** Both the Step 7 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:87`) and the Step 9 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:106`) scope the `reason` change (and the unchanged check) to the raised tier/folder (`prompts` or `workflows`) rather than any `reason` change anywhere in the file, matching `scripts/gate/bkit-text-ceiling.mjs:365-376` (`next`) and `docs/testing.md:726` § Text ceiling; host mirrors and `.bkit/instructions.md` are re-synced. Rated `LOW` under `.agents/rules.md` § Threat model because raising the second tier without `update` requires an agent to hand-edit the record file (and without a hand-edit, `pnpm bkit:text:ceiling check` still fails on unraised disk growth).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify ceiling bullets bind the reason change to the raised tier` fails on `.bkit/core/prompts/bkit-build-plan-verify.md` lines 87 and 106 because neither ceiling bullet contains `tier` or `folder`, so a legitimate `prompts.reason` change (from an earlier owner `update` or `lower` settling a merge conflict) satisfies the exemption for an unapproved `workflows` ceiling raise.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Step 7 and Step 9 match any file named `bkit-text-ceiling.json` at any path (and ship the exemption to consumer verifiers) instead of pinning `scripts/gate/bkit-text-ceiling.json`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:106` · **Goal:** in
  - **DONE WHEN:** Both the Step 7 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:87`) and the Step 9 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:106`) name the canonical path `scripts/gate/bkit-text-ceiling.json` — and Step 9's partial-diff instruction pins `git diff` to `-- scripts/gate/bkit-text-ceiling.json` — so only the record `pnpm bkit:text:ceiling check` reads (`RECORD_REL` at `scripts/gate/bkit-text-ceiling.mjs:41`, bkit-only and never shipped per line 2, documented in `docs/testing.md:726`) can waive an owner-raise gap; host mirrors and `.bkit/instructions.md` are re-synced. Rated `LOW` because no real path in the repo or shipped consumer payload writes another file named `bkit-text-ceiling.json`, and planting a decoy file on purpose is `LOW` under `.agents/rules.md` § Threat model.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify ceiling bullets pin scripts/gate/bkit-text-ceiling.json` fails on `.bkit/core/prompts/bkit-build-plan-verify.md` lines 87 and 106 because both bullets name bare `bkit-text-ceiling.json` without `scripts/gate/`.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Direct edits to `scripts/gate/bkit-text-ceiling.json` are unguarded by edit and shell-write hooks, letting an agent forge a `reason` change that both Step 7 and Step 9 accept as owner authorization
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` · **Goal:** out
  - **DONE WHEN:** No agent can settle this because the plan chose a prompt-only heuristic over a write-protected or tamper-evident owner record (`Alternative Approaches & Recommendations` #1 and `Out of Scope`). Unlike `docs/decisions.jsonl` — which `EDIT_LEDGER_PATTERN` (`.bkit/core/hooks/gateguard-engine.js:392`) and `ledger-write` (`docs/security.md:275`) hard-deny on all five hosts — `scripts/gate/bkit-text-ceiling.json` has no edit or shell-write hard deny (`.bkit/core/hooks/guardrails-deny.js:62-69` blocks only the `pnpm bkit:text:ceiling update` CLI command). The owner must decide either to accept a plain `reason` edit in `scripts/gate/bkit-text-ceiling.json` as an honor-system signal under `Agents mean well` (consistent with `docs/security.md:276` § Shell-Edit Inspection and `.agents/rules.md:220` § Threat model, which rate deliberate hand-edits `LOW`), or to add a write guard or tamper-evident owner record that direct file edits cannot forge.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `direct edit to scripts/gate/bkit-text-ceiling.json is denied` fails on `.bkit/core/hooks/gateguard-engine.js:384-393` because `scripts/gate/bkit-text-ceiling.json` matches neither `EDIT_LIVE_PATTERNS` nor `EDIT_LEDGER_PATTERN`, so a direct file edit raising a ceiling and altering `reason` succeeds and satisfies both the Step 7 (line 87) and Step 9 (line 106) exemptions.

<!-- bkit:task 3 end -->
