Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Owner answering `Stop` (`--answer=Q1=B`) after a headless `PLAN_REVIEW` `Accept (assumed)` clears `assumed` without setting `rejected`, causing `bkit decisions pending` to drop the unreviewed plan, `ship-summary.md` to pass with `"Confirmed by you at ship."`, and `build-summary.md` to print `"Confirmed by you."` alongside `CONCERNS` `"Built from a plan you haven't reviewed"`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:440` · **Goal:** in
  - **DONE WHEN:** `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:440`) and `stateAtShip` (`.bkit/core/engine/commands/workflow/summary.ts:419`) report `"Confirmed by you."` / `"Confirmed by you at ship."` only when the folded owner answer actually accepts the item (`/^Accept(?:$|[ \t]+—)/.test(item.decision)` and `!item.deferred`), reporting non-`Accept` owner answers such as `Stop` honestly instead of claiming confirmation; and `decisions apply --by=owner --answer=Q{n}={letter}` (`.bkit/core/engine/commands/workflow/decisions.ts:1215-1225`) preserves `assumed: true, rejected: true` when a non-`Accept` `Stop` answer overrides an already-`assumed` item (or `decisions pending` and `summary.ts` `unconfirmedItems` continue surfacing assumed items whose owner answer is not `Accept`) so `/bkit-ship` still prompts/defers the unconfirmed `PLAN_REVIEW` and never emits `Verdict: PASS` (`.bkit/core/.bkit/workflows.md` § Confirm Assumed Items, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW` fails on `summary.ts:440` and `summary.ts:419` printing `"Confirmed by you."` / `"Confirmed by you at ship."` (and `ship` returning `Verdict: PASS`) when Q1's folded owner answer is `"Stop — the owner's choice (owner, 2026-12-16)"`.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop` fails on `decisions.ts:1216` clearing `assumed` without `rejected` so `decisions pending` returns `count: 0` and `--defer` writes no `needs-decision` deferral.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `buildSummary` prints `"Not confirmed at ship."` / `"Needs your confirmation: ship asks."` for earlier suppressed `PLAN_REVIEW` choice rows in multi-run features even when a later `PLAN_REVIEW` pause was owner-confirmed (`Verdict: PASS`) or deferred at ship
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:470` · **Goal:** in
  - **DONE WHEN:** `buildSummary` passes plan-review suppression / confirmation state (`suppressedPlan` / `hasOwnerPlanReview` or the superseding latest `PLAN_REVIEW` pause) into `choiceLine` / `stateAtShip` / `stateAtBuild` (`.bkit/core/engine/commands/workflow/summary.ts:408-475, 694-697, 804`) so earlier suppressed `build.plan` choice rows never print `"Not confirmed at ship."` alongside `Verdict: PASS` (or omit deferral status when the latest `PLAN_REVIEW` was deferred at ship) and never print `"Needs your confirmation: ship asks."` in `build-summary.md` once a later `PLAN_REVIEW` pause has an owner review (`.bkit/core/.bkit/workflows.md` § Confirm Assumed Items).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed` fails on `summary.ts:470` and `summary.ts:804` printing `"Not confirmed at ship."` under `## Decisions Taken Without You` on a `Verdict: PASS` ship summary when `featureRows` carries Run 1's headless `build.plan` row (`build-decision-1-1.md`) and Run 2 (`build-decision-2-1.md`) is owner-confirmed.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed` fails on `summary.ts:473` and `summary.ts:441` printing `"Needs your confirmation: ship asks."` when `planReviewed` is `true` via a later `PLAN_REVIEW` pause.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `buildSummary` passes empty `statusRel` (`""`) to `suppressedPlanReviewFiles`, causing `hasOwnerPlanReview` to call `read("")` and throw `EISDIR` on standard filesystem `ReadText` callbacks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1195` · **Goal:** in
  - **DONE WHEN:** `hasOwnerPlanReview` (`.bkit/core/engine/commands/workflow/open-decision.ts:1194-1196`) skips `read(statusRel)` when `statusRel === ""` (`(statusRel !== "" ? read(statusRel) : null) ?? read(target)`), so `buildSummary({ workflow: "ship", ... })` (`.bkit/core/engine/commands/workflow/summary.ts:696`), `suppressedPlanReviewFiles(read, "", files)`, and `hasOwnerPlanReview(read, "", files)` never invoke `read("")` and never throw `EISDIR` against standard `fs.existsSync` / `fs.readFileSync` `ReadText` callbacks (`docs/data-schema.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty` fails with `EISDIR` when called with `statusRel = ""` (matching `summary.ts:696`) and a disk-backed `ReadText` callback (`fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null`).

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `bkit plans summary` leaks raw absolute host paths or broken subdirectory-relative `..` paths into public issue comments when `--decision-file` targets an external git worktree, an uncreated log directory under a symlinked checkout, or a relative path from a subdirectory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:731` · **Goal:** in
  - **DONE WHEN:** `plans summary` (`.bkit/core/engine/commands/workflow/plans.ts:728-744`) canonicalizes `decisionAbs` by resolving its nearest existing ancestor with `fs.realpathSync` (matching `canonicalPath` in `.bkit/core/engine/commands/workflow/tracker.ts:1985`), resolves the target's checkout root via `checkoutOf` / `git rev-parse --show-toplevel` on that ancestor (falling back to `ctx.cwd`), and normalizes both absolute and subdirectory-relative (`..`) `--decision-file` paths to checkout-relative POSIX paths so public issue comments never leak raw host paths or broken relative paths (`docs/security.md`, `.bkit/core/.bkit/cli.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative` fails on `plans.ts:731-743` leaking the raw absolute host path for an external worktree or symlinked uncreated log directory and emitting `../docs/plans/...` when invoked from a subdirectory.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `pendingPlanReviews` lets an older unreviewed `PLAN_REVIEW` pause in the main checkout shadow a newer unreviewed `PLAN_REVIEW` pause in an active worktree, directing the owner to mutate the wrong checkout's `status.jsonl`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:594` · **Goal:** in
  - **DONE WHEN:** `pendingPlanReviews` (`.bkit/core/engine/commands/workflow/plans.ts:594-607`) replaces an existing pending entry for the same `(month, fid)` key when a later scanned worktree holds a strictly newer counted `PLAN_REVIEW` pause by `decisionSortKey` (`(run, decision)`), so `bkit plans unreviewed` emits the active worktree's latest decision file and command rather than mutating a stale pause on the main checkout (`.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout` fails on `plans.ts:594` skipping the worktree's `build-decision-2-1.md` because `pendingByKey.has(key)` already holds the main checkout's `build-decision-1-1.md`.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `pendingPlanReviews` / `bkit plans unreviewed` invoked from a repository subdirectory sets `primary = ctx.cwd` instead of the checkout's git top-level, misclassifying the main checkout as an external worktree (`worktree !== null`)
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:478` · **Goal:** in
  - **DONE WHEN:** `activeRoots` (`.bkit/core/engine/commands/workflow/plans.ts:477-495`, called by `plans unreviewed` at `plans.ts:780`) resolves `primary` from `git rev-parse --show-toplevel` on `root` (falling back to `root` outside git) so running `bkit plans unreviewed` from any subdirectory of a checkout reports `worktree: null` for the current checkout (`.bkit/core/.bkit/cli.md`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `pendingPlanReviews reports worktree null for the current checkout when invoked from a subdirectory` fails on `plans.ts:478` and `plans.ts:597` returning `worktree: <repoRoot>` instead of `null` when invoked with `cwd = path.join(repo, "packages", "app")`.

<!-- bkit:task 6 end -->
