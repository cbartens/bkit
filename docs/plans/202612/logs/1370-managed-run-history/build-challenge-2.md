Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Active managed-run binding in `decisions apply --by=manager` and `decisions answers` checks `ctx.cwd` instead of `path.dirname(file)`, allowing a bound run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing a FID or issue number
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1795` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1795`, `.bkit/core/engine/commands/workflow/decisions.ts:1861`, `.bkit/core/engine/commands/workflow/decisions.ts:2117` (contrast `whoMayAnswerParts` using `managedRunFor(dir, path.basename(dir))` at `.bkit/core/engine/commands/workflow/decisions.ts:387`; `docs/security.md` § Trust boundaries & § Input validation) · **Prior:** C2-5
  - **DONE WHEN:** `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1795`) and `decisions answers` (`.bkit/core/engine/commands/workflow/decisions.ts:2117`) resolve active managed-run binding via `managedRunFor(path.dirname(file), fid)` matching `whoMayAnswerParts`, keeping linked-worktree invocations inside the same git common directory working while refusing `--file` targets in a separate unbound standalone repository with exit `2` and zero rows written (and emitting the unbound manager `flag` in `decisions answers`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager and decisions answers bind active managed-run authorization to the decision file repository rather than ctx.cwd` fails on `decisions apply --by=manager` from a bound repo `A` succeeding with exit `0` and writing a permanent `verified: true, assumed: false` row into a separate standalone repo `B` sharing the same FID, and `decisions answers` from repo `A` omitting the unbound manager `flag` on repo `B`'s manager answer

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Unchecked `Object.prototype` property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` with `TypeError` and return prototype functions or manager authority in `whoMayAnswer` for prototype-named headers
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1676` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1676-1677`, `.bkit/core/engine/commands/workflow/open-decision.ts:1433`, `.bkit/core/engine/commands/workflow/open-decision.ts:1445-1448` (`docs/security.md` § Input validation) · **Prior:** C1-9
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/decisions.ts:1676` and `.bkit/core/engine/commands/workflow/open-decision.ts:1433,1445-1448` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype-key `Question:` or `From:` headers never throw `TypeError: ownerPoint.startsWith is not a function` in attended `decisions apply --by=worker` and always fail closed to `{ by: "owner", point: "unclassified" }` in `whoMayAnswer`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker does not crash on prototype-key Question headers` fails on attended `decisions apply --by=worker` throwing `TypeError: ownerPoint.startsWith is not a function` when the decision file header sets `Question: toString`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer fails closed to unclassified on prototype-key Question and From headers` fails on `whoMayAnswer` returning an inherited `Object.prototype` function for `Question: toString` and returning `{ by: "manager" }` for `Question: VERIFY_GAPS` with `From: toString`

<!-- bkit:task 2 end -->
