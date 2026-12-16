Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Out-of-repo, `..`-traversing, and uncreated-parent symlinked `--decision-file` paths leak host filesystem paths into public issue comments via `bkit plans summary`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:731` · **Goal:** in
  - **DONE WHEN:** `plans summary` (`.bkit/core/engine/commands/workflow/plans.ts:727-744`) canonicalizes every `--decision-file` (both absolute and relative, resolving symlinks through the nearest existing ancestor as in `tracker.ts:1985` `canonicalPath`) against the resolved `repoRoot`, normalizes in-repo paths to repo-relative POSIX paths even from subdirectories or before the parent log directory exists, and throws `CommandError(EXIT.USAGE, ...)` when `--decision-file` resolves outside `repoRoot` instead of silently falling back to embedding raw absolute or `..`-traversing host paths in the posted issue comment (`docs/security.md` § PII, § Public repo content, and § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths` fails on `plans summary` exiting 0 and embedding raw absolute out-of-repo paths, `../`-traversing relative paths, or uncreated-parent symlinked absolute paths into `json.comment`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `stateAtBuild` reports an owner's `Stop`, `Reject`, or other non-`Accept` answer on an assumed `build.*` pause as `"Confirmed by you."` in `build-summary.md`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:440` · **Goal:** in
  - **DONE WHEN:** `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:434-442`) returns `"Confirmed by you."` only when `!item.assumed && item.by === "owner" && !item.deferred && /^Accept(?:$|[ \t]+—)/.test(item.decision ?? "")` (matching `hasOwnerPlanReview` in `open-decision.ts:1203-1210`, `docs/data-schema.md` § Checkout records, and `docs/security.md` § Trust boundaries), so an owner overriding a headless `Accept (assumed)` row via `bkit decisions apply --by=owner ... --answer=Q1=B` (`Stop` / `Reject` / `Fix now`) is never misattributed as `"Confirmed by you."` under `## Decisions Taken Without You`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause` fails on `buildSummary` printing `Confirmed by you.` under `## Decisions Taken Without You` when `status.jsonl` records `by: "owner"` answering `B` (`Stop`) after a headless `build.plan` row

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `routeProblem` denylist routes non-`Accept` and `--reject`-marked `From: plan` pauses forward to Step 5 (`build-plan-current`) instead of refusing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:726` · **Goal:** in
  - **DONE WHEN:** `routeProblem` (`.bkit/core/engine/commands/workflow/open-decision.ts:716-728`) requires `Q1` on a `From: plan` pause to match `ACCEPTED` (`/^Accept(?: \(assumed\))?(?:$|[ \t]+—)/`) with `!q1.rejected` (rather than only denying `/^Stop\b/i`), so `bkit decisions route` exits 6 (`EXIT_BAD_DECISION`) when the owner answered a non-`Accept` option such as `Reject` or previously marked `Q1` with `--reject` (`docs/data-schema.md` § Checkout records, `docs/security.md` § Input validation, and `.bkit/core/.bkit/workflows.md` § Decision Pause).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses to route a From: plan pause answered Reject or marked rejected` fails on `decisions route` exiting 0 with `route: "plan"` and `step: "build-plan-current"` when `Q1` is answered `B` (`Reject`) or marked `rejected: true` via `--reject`

<!-- bkit:task 3 end -->
