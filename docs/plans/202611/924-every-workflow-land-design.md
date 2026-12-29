<!-- bkit:anchor
baseSha: c12808aa7d4c89d9098f54d17f5a12bc6c56ba54
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Design: Land every workflow on local dev without pushing

## Related Issues

- #849 — Keep local dev synchronized after workflow close (open, `PLANNED`)
- #1133 — Extract bkit `package.json` config into `.bkit/settings.json` (open)
- #1139 — Define project board lanes and close issues as Done on `bkit:merged` (open)
- #813 — Add a rollback path for shipped workflow changes; decide dev checks (open)
- #818 — Decide pre-push lint/typecheck scope: CI push base or whole repo (open)
- #101 — Agentic workflow: review routing, dry-runs, commit hygiene (open)
- #911 — Ship: a failed merge never reaches the diagnose and fix steps (closed, landed — ship is now 12 steps)
- #960 — Build diffs count: measure a feature's diff from where its own work starts (`featureBase`, closed, landed)
- #966 — Tests lock: outcomes by exit code and status file, arrival-order ticket queue and hold limit (closed, landed)
- #998 — Tests lock: one gate runner (`runGateUnderLock`), one stale-holder rule and one process supervisor (closed, landed)
- #921 — Machine-wide test lock default slots from core count (closed, landed)
- #288 — Remove Step 1 local dev sync gate from phase workflows (closed)
- #71 — Workflow optimisation: fewer commits and pushes (closed)
- #209 — Workflow state model: squash to dev, persistent feat branch (closed)
- #639 — Land parallel workflow closes on dev without colliding (closed)
- #756 — Workflow optimisation: ship, land and close steps (done) (closed)
- #755 — Workflow optimisation: CI, tests and gates (done) (closed)

Sequencing notes (refreshed against `c12808aa7` / v6.2.0):

- **#911 has landed:** `/bkit-ship` is now a 12-step workflow (`Step 1` through `Step 12 — Close Workflow`, with `Confirm Assumed Items` after Step 2 and `Step 11 — Update Local Dev`; the unreachable diagnose and remediate steps were dropped).
- **#849 remains open (`PLANNED`):** `local-dev.ts` does not exist yet on `dev`, and #849 still retires `Step 11 — Update Local Dev` into `Step 12 — Close Workflow`. All four plan issues (#936–#939) wait for #849 where noted (`#936`, `#937`, `#938` are blocked by `#849`).
- **#966 and #998 have landed:** `scripts/ci/bkit-machine-lock.sh` already implements the arrival-order ticket queue, hold limit (`LOCAL_STACK_LOCK_HOLD_S` + `bkit-test-awake.mjs`), and structured status-file outcomes (`refused` / `gave-up` / `held-too-long`), and `.bkit/core/engine/commands/workflow/junit.ts` (`runGateUnderLock`) is the single engine runner consumed by `tests-changed.ts`.
- **#960 has landed:** `.bkit/core/engine/commands/workflow/feature-base.ts` (`featureBase` / `defaultRange`) measures a feature branch's own diff range. It stays distinct from `landingRef(mode)` (which chooses the delivery target ref `dev` vs `origin/dev`).
- **#1133 is open (build-order interaction):** if P-1 (#936) builds before #1133, the `landing` setting lives in `package.json` as `bkit.workflows.landing`; if #1133 lands first, it lives in `.bkit/settings.json` as `workflows.landing` (no `"bkit"` wrapper). Either way, `readBkitConfig` in `.bkit/core/engine/shared/settings.ts` is the single settings seam.
- **#1139 is open (decision recorded):** owner decision `924-local-ship-closes-done-matching-1139` (2026-12-01, superseding 2026-11-12 Answer 4) aligns local ship's tracker close directly with #1139 (`bkit:merged`, board lane `Done`, issue closed immediately).
- **#715** (retire lite workflows; build `publish`) is the decision this design partly reverses for local runs. Its `build.publish` setting is replaced by `landing` (`924-one-landing-setting-replaces-publish`).
- **Past issues carried forward** (owner comment 2026-11-14): #842 (never land an untested combination), #916 (arrival-order queue for locks), #928 / #929 (hold limit on locks; run frozen install after lock release), #841 (`[skip ci]` batch-shape refusal applies to `dev` pushes only, never feature-branch pushes), #921 (`BKIT_TEST_SLOTS > 1` makes `moved` routine so the retest path must hold up), and #69 (ledger conflicts during `git pull --rebase origin dev` covered in the runbook).

## Acceptance Scenario

Built from the input's accepted Draft Acceptance Scenario (Settled Q9), updated with all 2026-11-14 owner answers, the 2026-12-01 decision `924-local-ship-closes-done-matching-1139` and the 2026-12-26 decision `924-one-landing-setting-replaces-publish`. Local mode means `landing` is `"local"`, and published mode means `landing` is `"pr"`. Each change against the draft has a `Decisions` row (D-AS1 to D-AS5 and the owner-answer rows).

### Narrative

The owner sets `workflows.landing` to `"local"` (in `package.json` under `bkit`, or in `.bkit/settings.json` if #1133 lands first), or puts `landing=local` in the prompt, and runs design, plan, build, debug and ship for a few issues in a row. Each run works in its own worktree, starts from the owner's local `dev` so it sees what landed earlier, and brings its result onto local `dev` as one commit; a build stays held on its branch until ship lands it. Nothing reaches GitHub until the owner pushes `dev` once for the batch, and that one push gets one pre-push hook run and one `dev` CI run.

### Success Criteria

1. After a local design, plan or ship run, local `dev` holds exactly one new commit with the run's code, docs and ledger rows; `origin/dev` is unchanged; the run made no `git push`, no PR call and no Actions call (a debug run in place on local `dev` keeps its own commits there, D-Q1 / D-AS1).
2. A local run for feature B starts from local `dev` and contains feature A's code, docs and ledger rows from A's earlier local ship, both when local `dev` is only ahead of `origin/dev` and when the two have split (one warning with the ahead and behind counts in the split case).
3. Without the setting or token, every workflow behaves exactly as today; cloud and Actions runs always use `"pr"`, whatever the setting or token says.
4. On a batch push to `dev`, the pre-push hook refuses a push that carries code and ends on a `[skip ci]` commit and tells the owner to add an empty trigger commit (never refusing feature-branch pushes, #841); on a red `dev` CI run, `bkit-cloud.yml` maps every code-carrying `{type}({FID}):` commit landed since the last green `dev` run into one `/bkit-debug` run (D-AS2, 2026-11-14 Answer 3).
5. A local ship sets `bkit:merged`, moves the project board lane to `Done`, closes the issue as completed immediately, and posts a "landed on local dev, not pushed" comment with a line saying the `blob/dev/...` links resolve after the owner pushes `dev` (`924-local-ship-closes-done-matching-1139`, matching #1139).

### Key Edge Cases

- Uncommitted edits in the main checkout overlap the incoming commit → the run stops before `dev` moves and names the paths; local `dev` and the edits are untouched, the worktree is kept, and a re-run of the same workflow lands once the owner commits or moves the edits.
- Main checkout on a branch other than `dev` → the `dev` ref is advanced by fast-forward without a checkout; the owner's branch and files stay as they are.
- `dev` checked out in another linked worktree → the run stops and names that worktree; it never moves a ref another worktree has checked out (D-AS3).
- Two local runs land at the same moment (or `BKIT_TEST_SLOTS > 1` runs their checks in parallel, #921) → checks run under the `tests` lock and release it; the first run takes the landing lock and advances `dev`; the second queues in arrival order on the landing lock, sees `dev` moved off `DEV_AT`, releases the landing lock, rebuilds on the new `dev`, re-queues for the `tests` lock and re-runs its checks on the combined result (#842, Answer 7).
- The owner commits on `dev` by hand between green checks and the CAS advance → the compare-and-swap advance loses (`moved`), the run releases the landing lock, rebuilds on the new `dev` and re-runs its checks, within `LAND_ATTEMPTS` (D-AS3, Answer 7).
- Affected tests or static checks fail on the combined result in the scratch checkout (exit `1`, `verdict: FAIL`) → no landing (landing lock never taken), the worktree is kept, and the run routes to `/bkit-debug`.
- Another bkit run on the machine holds the machine-wide `tests` lock → pre-land checks wait for it; if that wait runs out (exit `81`, `outcome=gave-up`) or the lock refuses / hits its hold limit (exit `4`, `outcome=refused` or `held-too-long`), the run stops with the holder or reason named and does not route to `/bkit-debug`, because no test failed (D-AS5, #966 / #998).
- A landing lock holder hangs or crashes (including PID reuse after a crash) → the landing lock's hold limit stops a hung holder and PID-liveness / start-time checks reclaim a crashed holder, without leaving later landings blocked (#928, #929, D-AS5, Answer 7).
- A crashed landing left `.worktrees/_land-{FID}` behind → the next landing for that FID removes it (safe under the per-FID workflow lock) and says so (D-AS5).
- `bkit:gate:changed` is undeclared → the landing runs `bkit:gate:static-unit` whole and says so.
- Mixed modes: a branch built or designed locally and then run with `landing=pr` → today's refusal of a branch carrying unpushed `dev` work applies, and its message names both ways out (push `dev`, or re-run with `landing=local`) (D-AS4).
- A prompt still carries the retired `publish=true` or `publish=false` token → the run stops at Step 1 before any write and names the `landing=` token to use, so an old `publish=false` prompt never pushes.
- `workflows.landing` holds any other value → it resolves `"pr"`, and `bkit check` reports `bkit-landing-invalid`.
- Held feature branches: build holds, debug fixes the held branch and pushes nothing, only ship lands it.
- A copy-and-own pre-push hook that lacks the `[skip ci]` tail guard → `bkit check` advises while `workflows.landing` is `"local"`.

### Process Sketch

- WHEN a local design or plan closes → THEN one `docs({FID}): {phase} DONE bkit [skip ci]` commit lands on local `dev`; nothing is pushed.
- WHEN a local build finishes → THEN it stays held on `feat/{FID}` and the issue says built locally, not published.
- WHEN a local ship runs on a held build → THEN the deferred sweep, docs update and skill prune run in the worktree, affected tests and static checks pass on the combined result under the `tests` lock (then released), the landing lock guards the CAS advance of one `{type}({FID}): {title}` commit (no skip token, empty body) onto local `dev`, frozen install runs after lock release if the main checkout is on `dev`, the clean worktree and branch are removed, and the issue is labelled `bkit:merged`, moved to `Done` and closed with a "landed on local dev, not pushed" comment.
- WHEN a local debug fixes a held branch → THEN the fix is committed there and stays held for ship; WHEN it runs in place on local `dev` → THEN its commits stay on `dev` and the close push is skipped.
- WHEN a second local landing finds `dev` moved after its checks passed → THEN its CAS fails (`moved`), it releases the landing lock, rebuilds on the new `dev`, re-runs its checks under the `tests` lock, and lands on top of the first.
- WHEN the owner pushes a batch to `dev` → THEN the pre-push hook and `dev` CI run once, and on a red `dev` run `bkit-cloud.yml` dispatches one `/bkit-debug` covering every code-carrying feature landed since the last green `dev` run.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One landing setting | `BuildPublish` / `buildPublish` / `invalidBuildPublish` (`.bkit/core/engine/shared/settings.ts:68-73, 268-286, 418`) | EXTEND | Replace with one `landing` value (`"pr"` \| `"local"`) that every workflow reads, and remove `build.publish`. Lives under `package.json` (`bkit.workflows.*`) or `.bkit/settings.json` (`workflows.*`) depending on build order with #1133, behind `readBkitConfig`. |
| Settings conversion on upgrade | `migrateBkitLayout` and its neighbours, called by `seedCorePackageJsonScripts` (`.bkit/core/engine/install/modules/core.ts`) | EXTEND | Add one idempotent step in the same install / upgrade path: `build.publish.local: false` → `landing: "local"`, anything else → `"pr"`, then remove `build.publish`. |
| Landing resolution (token, setting, runtime coercion) | `publishRoute` + `PUBLISH_TOKEN` (`.bkit/core/engine/commands/workflow/status.ts:348-374`) | EXTEND | Rename to `landingRoute` and `LANDING_TOKEN`, drop the `workflow === "build"` filter and take the workflow; the non-LOCAL coercion (now `"local"` → `"pr"`) already covers the cloud / Actions constraint. |
| Freezing the mode for the run | `runtime-resolved` row (written at Step 2 by `bkit runtime row`; read by `publishRoute`, `branches.ts:2879`, `prs.ts:987`) | EXTEND | Add `landing` and `landingSource` to the row; today `publishRoute` re-reads config on every call, so a mid-run edit can flip the mode between start and close. |
| Start base per workflow | `devBase` / `worktreeBase` (`.bkit/core/engine/commands/workflow/worktrees.ts:273-318`) | EXTEND | Take the frozen mode: local → `refs/heads/dev` always, with one ahead / behind warning; published → today's choice unchanged. |
| Mode → ref mapping | None (`featureBase` in `.bkit/core/engine/commands/workflow/feature-base.ts:15` from #960 measures a feature branch's diff range, not the delivery target ref; `origin/dev` / `UPSTREAM` is named across engine command files) | NEW | `landingRef(mode)` replaces `origin/dev` literals at the start base, the cleanup proof, the close gate and the unpushed-`dev` refusals, while keeping `featureBase` untouched in its diff-measurement seam. |
| Unpushed-`dev` refusals | `inheritedDevCommits` / `assertShipEligible` (`worktrees.ts:327-347, 381-393`), design / plan Step 2 exit 7 | EXTEND | Skipped when the mode is local (a squash onto local `dev` carries only the branch's own delta); kept, with both ways out in the message, when published. |
| Landing loop | `pushToDev` (`.bkit/core/engine/commands/land.ts:221-276`), its five callers `landDirect`, `shipClose`, `landFailedRecord`, the roadmap mirror and `pushOwnCommits` | EXTEND | The issue forbids a second landing routine. Add `target: "remote" \| "local"`; `remote` stays today's code path byte for byte. The local target returns its own result union, `LocalLand`, with no `refused` kind, because every caller maps `DevPush`'s `refused` to a PR fallback that must be unreachable in local mode. |
| Pre-land checks | `checkLanding` (`land.ts:187-210`), `bkit tests changed --base= --fallback=` (`.bkit/core/engine/commands/workflow/tests-changed.ts:186-301`, exported `changedFiles` at `:52`), `runGateUnderLock` (`.bkit/core/engine/commands/workflow/junit.ts:98`, landed in #998 / #966), `bkit:gate:changed` (`.bkit/workflows.md` § Local gate scripts) | EXTEND | Owner answer 2 is `bkit:gate:changed`'s contract; local target swaps gate selection and keeps the "checkout unchanged" assertions. Pull gate selection and exit classification out of `testsChangedVerb.run` into an exported function that `checkLanding` calls in process (reusing `runGateUnderLock` and its status-file classification for `lock-wait` / `could-not-run`), instead of spawning the CLI. |
| Advance local `dev` | #849's `.bkit/core/engine/commands/workflow/local-dev.ts` (still open / `PLANNED`, built before P-2): `syncLocalDev`, `LocalDevSync`, the `occupied` and `edited-files` blocked reasons classified from git state (decision `849-blocked-reasons-from-git-state`), the ahead / behind count by `rev-list --left-right --count`, the frozen install after a move under the main checkout (`849-keep-local-dev-plan.md` § Reuse Inventory, § Architecture & Component Changes) | ADAPT | `advanceLocalDev` is a strict sibling export in `local-dev.ts`. It shares #849's move, `occupied` detection and `edited-files` classification, adds compare-and-swap from `DEV_AT` and a fail-closed result, and leaves the frozen install to run **after** the landing lock is released (Answer 7, #928 / #929). `syncLocalDev` keeps its contract that it never changes the caller's exit code (decision `849-sync-local-dev-after-every-dev-push`). `LocalDevSync` gains `state: "unpushed"` (Answer 6). |
| Landing lock | `scripts/ci/bkit-machine-lock.sh` (arrival-order `<name>.queue/` ticket queue + hold limit `LOCAL_STACK_LOCK_HOLD_S` + structured status file, landed in #916 / #966 / #998) and `acquirePublicationLock` / `releasePublicationLock` (`.bkit/core/engine/commands/workflow/locks.ts:160-217`, one caller `tracker.ts:1734`) | ADAPT | Separate from the `tests` lock, never nested (Answer 7). Reuse #966's landed arrival-order ticket-queue and hold-limit design from `scripts/ci/bkit-machine-lock.sh` (scoped per repo under `{git-common-dir}`, with no jump-to-front command and with PID-reuse reclaim), returning a structured result union for the landing caller. `acquirePublicationLock` in `locks.ts` keeps its 30 s fail-open `null` for `tracker.ts`. |
| Lock wait and hold bounds | `TIMEOUTS` (`.bkit/core/engine/shared/timeouts.ts:16`, `LAND_ATTEMPTS: 10`) | EXTEND | Add `LAND_TESTS_LOCK_WAIT` (passed to the pre-land check as `--lock-wait-s`), plus independent, short `LAND_LOCK_HOLD` and `LAND_LOCK_WAIT` constants sized for the fast CAS advance only (never derived from `LAND_TESTS_LOCK_WAIT` + a check budget, Answer 7). |
| Ship close commit | `shipClose` (`.bkit/core/engine/commands/workflow/workflows.ts:1975`), `buildClose`, `carryBook`, `bkit ledgers union`, `AUTO_ROUTE_SUFFIX` (`issues.ts:228`) | EXTEND | Local target builds one commit: squash of `feat/{FID}` plus the carried close book, in the same scratch checkout, with subject `{type}({FID}): {title}` (plus ` bkit [auto route]` when the re-read tracker labels hold `bkit:auto`, matching published `bkit prs merge --label`), no skip token, and an empty body (Answer 2). |
| Guarded cleanup | Step 12 landed comparison (file content, mode, type) against `origin/dev` (was Step 14 before #911) | EXTEND | The comparison ref becomes `landingRef(mode)`; the proof is "the landed sha is an ancestor of local `dev` and the branch's files match at that sha", so a later landing on top does not falsify it. |
| `[skip ci]` tail refusal on batch push | `.bkit/templates/.husky/pre-push:235-250` and bkit's adopted `.husky/pre-push:292-307` (`bkit ci skip-token` + `bkit ci min-push` over `$PUSH_SHARED_SHAS`) | EXTEND | Already ships owner answer 6 and scopes the refusal to shared branches (`dev` / `main`), never feature branches (#841); propagate ` bkit [auto route]` in the suggested trigger-commit line in both copies when any commit in the pushed range carries it, and add batch-shape and feature-branch non-refusal tests. |
| Stale-copy warning | Preflight advisories in `.bkit/core/engine/checks/before/repo.ts:90-122` (beside `bkit-build-publish-remote` at `:103`) | EXTEND | New `PreflightFinding`s, while `workflows.landing` is `"local"`: one when the installed `.husky/pre-push` lacks the skip-token tail guard, one when the installed `.github/workflows/bkit-cloud.yml` lacks the range read (copy-and-own files are never rewritten). |
| Batch FID mapping | `bkit fids parse` (`--prompt-file`, `--marker`, `--branch`; `fids.ts:723-736`) and the `dev` arm of `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml:83-121, 536-622` (the two `dev` arms are identical on `c12808aa7`; only the template's `{{CLOUD_RUNNER}}` / `{{NODE_VERSION}}` placeholder lines differ) | EXTEND | Add `--range=A..B` emitting `{ fids, overCap }` aggregated per FID (`issueId`, `code`, `autoRoute`, latest code-carrying `sha`/`subject`, ordered oldest-first by each entry's representative commit), constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`; `.agents/rules.md` § Workflow bash blocks puts parsing in a `bkit` verb, not YAML bash. Admit failed `dev` runs through `concurrency.group` (`:87`) and `context.if` (`:119`) into `context`, check live `bkit_gate` on each `code && autoRoute` FID's `issueId`, keep the last live-gated `code && autoRoute` entry in `fids` as single primary `ARG` (`:682`), and forward all `code` FIDs in a separate guarded `batch_fids` output through all three router jobs (`run`, `opencode`, `codex`) into `/bkit-auto` → `/bkit-debug` (Answer 3; CI sign-off given in Answer 5). Land the YAML edit in both copies. |
| Tracker state after a local ship | `issue-update-merged` marker block; build's "built locally, not published" comment; #1139 | EXTEND | Set `bkit:merged`, move board lane to `Done`, close the issue as completed immediately, and post the "landed on local dev, not pushed" comment plus the links line (`924-local-ship-closes-done-matching-1139`, Q4). |
| No-push guarantee in tests | `ship-invariants.test.ts`, `skip-ci-subject-audit.test.ts`, `runtime-prose-audit.test.ts` (`.bkit/core/engine/audits/workflows/`) | EXTEND | Add local-mode cases: no `git push` / `prs` / `runs dispatch` reachable in local branches, the ship landing subject and body carry no skip token, no new `origin/dev` literal outside `landingRef` (keeping `featureBase` intact). `skip-ci-subject-audit.test.ts`'s header premise ("a local commit's token never decides whether CI runs") stops holding and is rewritten. |

## Architecture

**Shape:** local mode is a different delivery for the same five workflows, not a second implementation of any of them. One value, the run's frozen landing mode, is resolved once and threaded through one engine seam. Published mode (the default) keeps today's code path byte for byte.

**Components and boundaries:**

1. **Landing resolver** (EXTEND `publishRoute` as `landingRoute`, `shared/settings.ts`). Precedence, in order: a `landing=pr|local` token in the session prompt file; else the one `landing` setting (`bkit.workflows.landing` in `package.json`, or `workflows.landing` in `.bkit/settings.json` if #1133 lands first, both behind `readBkitConfig`); default `"pr"`. On a runtime that is not LOCAL, `"local"` (token or setting) resolves `"pr"` with a warning. A retired `publish=` token stops the run at Step 1 and names its replacement. Applies to `design`, `plan`, `build`, `debug` and `ship`; `/bkit-auto` passes a given token through to the workflow it delegates to, and without a token the delegated workflow reads the same setting (Settled Q5, narrowed to one setting on 2026-12-26). The token is read only from the session prompt file, never from issue, PR or comment text (`docs/security.md` § Untrusted Content).
2. **Frozen mode** (EXTEND the `runtime-resolved` row). Step 1 resolves the mode from the token, the setting and `bkit runtime detect`, because Step 2's `worktrees setup` needs it before the row exists. Step 2 writes `landing` and `landingSource` into the `runtime-resolved` row. Every later read (route, close, failure path, resume) folds the row and never re-reads the settings file. On resume, a row value that differs from a fresh resolution wins, with one warning naming both.
3. **`landingRef(mode)`** (NEW, distinct from #960's `featureBase`). Returns `dev` for local and `origin/dev` for published. The start base, the guarded-cleanup proof, the close verification gate (`steps gate --ref=`) and the unpushed-`dev` refusals call it instead of naming `origin/dev`. #960's `featureBase` / `defaultRange` (`.bkit/core/engine/commands/workflow/feature-base.ts`) answers a different question — where a feature branch's own diff starts relative to both `origin/dev` and local `dev` — and remains the diff-measurement helper for `branches.ts:82`, `challenge.ts:30`, `context.ts:56` and `tests.ts:90`.
4. **Start base** (EXTEND `worktreeBase` / `devBase`). Local mode: every workflow that creates a branch cuts it from `refs/heads/dev`, always. Step 1 computes `ahead` / `behind` of `dev` against `origin/dev` once (after `bkit repo info --fetch`, which stays a read-only fetch), with #849's `rev-list --left-right --count` in `local-dev.ts`, and prints one line: the unpushed count when only ahead, and both counts when split. Local mode skips design / plan's Step 2 exit 7, `assertShipEligible`, and build / ship's "publish `dev` before the feature PR" narration. Debug adopts or resumes its branch as today; a debug run that has to create its branch uses this rule.
5. **Landing seam** (EXTEND `pushToDev` with `target`). The parts that never change stay shared: `dropLandTree`, `withoutHooks`, the caller's `build(dir)` callback, `prepareLandInputs`, the "checkout unchanged" assertions and the attempt loop. Only where the scratch checkout starts and how it finishes differ:
   - `target: "remote"`: today (fetch, base `origin/dev`, `bkit:gate:min` or `requiredPushGate`, `git push origin HEAD:dev`, retry on `moved`).
   - `target: "local"` (2026-11-14 Answer 7 — separate, never-nested locks):
     1. Remove any stale `.worktrees/_land-{FID}` left by a crashed landing (safe under the per-FID workflow lock, which already guarantees no live run for that FID).
     2. Capture `DEV_AT = rev-parse refs/heads/dev`; `worktree add --detach .worktrees/_land-{FID} DEV_AT`; the caller builds its one commit.
     3. Run pre-land checks **without** holding the landing lock: `bkit:gate:min` for a bookkeeping-only landing, else the changed-files check in process via `tests-changed.ts` / `runGateUnderLock` (`#998` / `#966`) with `--base=DEV_AT --fallback=bkit:gate:static-unit --lock-wait-s=TIMEOUTS.LAND_TESTS_LOCK_WAIT`. The `tests` lock is acquired for the check and released when the check finishes. Any failure or lock timeout stops immediately (landing lock never taken).
     4. On green checks, acquire the arrival-order queued **landing lock** (with its short hold limit), call `advanceLocalDev(NEW, DEV_AT)` (CAS from `DEV_AT`), and **release** the landing lock immediately.
     5. If `advanceLocalDev` returned `moved` (because another landing or hand commit moved `dev` between green checks and the CAS advance — routine when `BKIT_TEST_SLOTS > 1`, #921), drop the scratch tree, rebuild on the new `dev`, re-queue for the `tests` lock and re-run the checks, within `LAND_ATTEMPTS` (never landing an untested combination, #842).
     6. If `advanceLocalDev` returned `advanced` and the main checkout is on `dev`, run #849's frozen install **after** releasing the landing lock (#928 / #929).
     7. No `push` argv is reachable on this target. It returns `LocalLand` (Data Model), never `DevPush`.
   - **Landing invariant, restated in `land.ts`'s header:** "On `target: 'remote'`, the main checkout's branch, index and edits are never touched. On `target: 'local'`, the only write to the main checkout is `advanceLocalDev`'s compare-and-swap fast-forward of `refs/heads/dev`, done last under the landing lock; git refuses it on any overlapping edit, so the branch, index and edits are never changed."
   - **Why the advance runs inside `pushToDev`, unlike #849's sync:** a lost compare-and-swap (`moved`) must rebuild the commit and re-run the checks, and that retry is the shared attempt loop inside `pushToDev`. #849's second reason for keeping its sync out, that a throw there turns a landed close into `EXIT_FLUSH_FAILED`, does not apply: on the local target the advance is the landing itself, so a failed advance means nothing landed and is a `LocalLand` stop result, never a flush failure.
6. **`advanceLocalDev`** (ADAPT #849's `local-dev.ts`, a sibling export of `syncLocalDev`). The only write to the owner's `dev`, done inside `withoutHooks` as a compare-and-swap from `DEV_AT` while the landing lock is held:
   - `dev` not checked out in any worktree (from `git worktree list --porcelain`, #849's `occupied` detection) → `git update-ref refs/heads/dev NEW DEV_AT`. The explicit check is required because `update-ref` moves a `dev` checked out elsewhere without refusing (spike C2).
   - Main checkout on `dev` → assert `HEAD` = `DEV_AT`, then `git merge --ff-only NEW`; git refuses on its own when an uncommitted, staged or untracked file sits on a path `NEW` changes (spike C3).
   - `merge --ff-only` refused → re-read `HEAD`: `HEAD` != `DEV_AT` → `moved` (a hand commit landed between the assertion and the merge, spike C5); `HEAD` = `DEV_AT` → classify with #849's `edited-files` from git state, never from git's stderr.
   - `dev` checked out in another linked worktree → `blocked` with reason `occupied`, naming that worktree.
   - Outcomes: `advanced` (plus whether the main checkout is on `dev`, so the caller runs #849's frozen install **after** releasing the landing lock), `moved` (the CAS lost: release the landing lock, rebuild and re-check within `LAND_ATTEMPTS`), and `blocked` (reason `occupied` or `edited-files`, with the worktree or the paths; `dev` and the edits untouched).
   - Post-release frozen install: when `advanced` with the main checkout on `dev`, run #849's frozen install after the landing lock is released so slow network/disk installs never block later landings (#928 / #929, Answer 7). An install failure keeps the landing and exit 0, and the `localDev` line names the install command to re-run (decision `849-close-exit-0-on-install-failure`).
   - **Why `withoutHooks`:** a plain `merge --ff-only` fires the consumer's `post-merge` and `reference-transaction` hooks, and the engine's `withoutHooks` override stops all of them (spike C4). The advance is an engine-driven move of a commit already checked in the scratch checkout, which also runs with hooks off; the post-release frozen install covers what a `post-merge` install hook would do.
7. **Landing lock** (ADAPT #966's landed lock-queue and hold-limit design in `scripts/ci/bkit-machine-lock.sh`, never nested with the `tests` lock). One repo-wide lock for local landings, under `{git-common-dir}/bkit-outbox/publication-locks/`, so every worktree resolves the same lock and it never rides a commit. Held **only** across `advanceLocalDev` (seconds, never across builds, checks or frozen installs). Reuses #966's arrival-order ticket queue (`<name>.queue/`, dead waiters skipped and removed, no random winner, #916) and hold limit (`TIMEOUTS.LAND_LOCK_HOLD`, freeing a hung holder so it cannot block later landings, #928 / #929), with **no jump-to-front command** (Answer 7). `acquirePublicationLock` in `locks.ts` keeps its existing 30 s fail-open `null` contract for `tracker.ts`. The landing lock returns a structured result union:
   - `acquired` → run `advanceLocalDev`, then release immediately.
   - `held` (a live holder or live tickets ahead in the arrival-order queue) → wait in arrival order, printing the holder and queue position periodically, up to `TIMEOUTS.LAND_LOCK_WAIT`, then `timeout`.
   - `timeout` → stop the run, worktree kept, naming the holder (workflow, FID, since, host and PID) and the lock path; the line says to stop that run, or delete the lock file if that host or PID is gone.
   - Holder dead (`ESRCH`), PID alive with a different start time (PID reuse after a crash, spike C8), or hold limit exceeded → reclaim / release cleanly.
   - `unavailable`, reason `holder-unreadable` (corrupt holder metadata) → stop the run, worktree kept, naming the path to delete.
   - `unavailable`, reason `no-process-identity` (host without `ps` lstart) or `common-dir-unreadable` → advance without the lock, compare-and-swap only, with one warning naming the reason. CAS alone still refuses a moved `dev` (spike C1); the cost is extra `moved` retries under parallel landings.
   - The CAS stays as the backstop against any writer that ignores the lock, such as the owner's own `git commit` on `dev`.
8. **Callers on the local target:** `landDirect` (design / plan close), `shipClose` (ship close), `landFailedRecord` (Failure Path record), the roadmap mirror. `pushOwnCommits` (debug in place on `dev`) is not called in local mode, because the run's commits are already on local `dev` (Answer 1). On a `LocalLand` stop result, no caller opens a PR:
   - `landDirect` and `shipClose` → stop the run with a non-zero exit, worktree kept, and print the stop line (Data Model, `landing` log line).
   - `landFailedRecord` and the roadmap mirror → print the stop line as a warning, leave the record in the run's worktree, and keep the caller's exit code, because they run on a path that is already failing or is ancillary to the close.
   - **`localDev` on a local landing (Answer 6):** every local-target verb emits #849's `LocalDevSync` field extended with `state: "unpushed"` and the line "Your work landed on local dev ({NEW}), not pushed. Local dev is {ahead} ahead of origin/dev; push dev to publish." It never prints #849's "Your work landed on origin/dev" opening, and #849's reachability test is updated to accept `state: "unpushed"` from local-target verbs.
9. **Workflow sources** (`.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md`). They branch on `LANDING` only where delivery differs: the start narration, the summary-step branch push, the close, and ship's PR / CI / merge steps. Every git decision stays in `bkit` verbs, so the sources carry flags, not git commands.
10. **Batch push support (Answers 3, 4, 5 and #841):** the existing pre-push `[skip ci]` tail guard scoped to `dev` / `main` only (never feature-branch pushes, #841), propagating ` bkit [auto route]` onto its suggested trigger-commit line whenever any commit in the pushed range carries it (in both `.bkit/templates/.husky/pre-push` and `.husky/pre-push`); `bkit check` advisories for a pre-push hook that lacks the guard and for a `bkit-cloud.yml` that lacks the range read; `bkit fids parse --range` emitting `{ fids, overCap }` aggregated per FID (`issueId`, `code`, `autoRoute`, latest code-carrying `sha`/`subject`, ordered oldest-first by representative commit) constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`; and the `dev` arm of `bkit-cloud.yml`, where `concurrency.group` (`:87`) and `context.if` (`:119`) admit failed `dev` runs (`head_branch == 'dev' && conclusion == 'failure'`) while keeping green `dev` and non-auto `feat/**` runs at zero runner minutes, `context` reads the range since the last green `dev` run, checks live `bkit_gate` on each `code && autoRoute` FID's `issueId`, keeps the last live-gated `code && autoRoute` entry in `fids` as the single primary `ARG` (`:682`), and forwards all `code` FIDs in a separate guarded `batch_fids` output through all three router jobs (`run`, `opencode`, `codex`) into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}`; owner CI sign-off given on 2026-11-14, Answer 5). A consumer's older copy falls back to the head-commit parse and does nothing after a trigger commit, which is why it gets the advisory.

**Integration points:** `package.json` `bkit.workflows.*` (or `.bkit/settings.json` `workflows.*` once #1133 lands), `status.jsonl` rows (frozen mode, outcome), the git common dir (landing lock + queue), `scripts/ci/bkit-machine-lock.sh` (`tests` lock), the main checkout's `dev` ref (advance), the tracker (labels, board lane `Done`, issue close, comments), the copy-and-own `.husky/pre-push`, and `bkit-cloud.yml`.

**Host parity:** the engine is host-independent, and the workflow sources render to every host's mirror through `bkit upgrade`, so Claude Code, Cursor, OpenCode, Codex and Antigravity get the same behaviour. No host-specific setting or hook is added.

**Non-goals:** pushing `dev` (the owner does it), a bkit batch-push command (#715's decision, `715-no-batch-publish-verb`, closed by the owner as a deliberate non-goal; this design does not reopen it), a jump-to-front command on the landing lock (Answer 7), a tool that reconciles an existing split (#849's cut, `849-local-dev-recovery-tool`), and any change to published mode.

**Plan split** (owner comment 2026-11-12; plan issues filed 2026-11-14). #911 has landed; P-1, P-2 and P-3 wait on #849 (still open):

- **P-1 (#936): Landing mode and start base.** Resolver, the one `landing` setting and its conversion on upgrade (following `readBkitConfig` / #1133 interaction), frozen row, `landingRef` (distinct from #960's `featureBase`), start base, the skipped refusals and narration, `/bkit-auto` pass-through. Blocked by #849.
- **P-2 (#937): Local landing target.** `pushToDev` `target`, `LocalLand`, `advanceLocalDev` in #849's `local-dev.ts` with `LocalDevSync` `state: "unpushed"` (Answer 6), the separate arrival-order queued landing lock with hold limit (Answer 7, reusing #966's design), in-process pre-land checks via `runGateUnderLock` (#998 / #966), post-release frozen install, the moved-between-checks-and-advance retest, the four local-target callers, design / plan local close, the Failure Path record. Requires P-1 and a re-read + C1-C5 probes against #849's landed `local-dev.ts`.
- **P-3 (#938): Ship and debug in local mode.** Ship's local step routing (12-step ship after #911) and one-commit close with no skip token and empty body (Answer 2), guarded cleanup against local `dev`, uniform tracker close (`bkit:merged`, `Done`, closed immediately, per `924-local-ship-closes-done-matching-1139`), debug on a held branch and in place on `dev` keeping its commits (Answer 1). Requires P-1 and P-2.
- **P-4 (#939, #1389): Batch push.** Postponed to Future Releases (owner, 2026-12-29, `924-batch-push-support-postponed`): the owner pushes `dev` by hand, and local mode is complete without P-4. Pre-push batch-shape and `dev`-only tests (#841), stale-copy advisories, `bkit fids parse --range`, the `bkit-cloud.yml` last-green-`dev` range read and single `/bkit-debug` dispatch in the template and the adopted copy (Answers 3 and 5 — CI sign-off given), and the `git pull --rebase origin dev` + ledger-conflict runbook in `docs/deployments.md` (Answer 4, #69). Requires P-1.

## Data Model

No database. The data is configuration, run rows, one lock + queue folder and git refs.

**Landing setting** (`bkit.workflows.landing` in `package.json`, or `workflows.landing` in `.bkit/settings.json` if #1133 lands before P-1; read through `readBkitConfig` by `design`, `plan`, `build`, `debug` and `ship`):

<!-- prettier-ignore -->
| Value | Meaning |
| --- | --- |
| `"pr"` (default) | Code reaches `dev` on GitHub through a pull request. Design and plan docs push straight to `origin/dev`, and open a pull request only when that push is refused, as today. |
| `"local"` | Design, plan, ship and debug land on local `dev`, build holds on its branch, and nothing is pushed. LOCAL runtimes only. |

The setting's `comments` text says that `"pr"` describes how code lands, because docs skip the pull request.

**Conversion on install and upgrade** (owner-approved 2026-12-26, one row in `docs/migrations.md`): `workflows.build.publish.local: false` → `landing: "local"`; any other or missing value → `landing: "pr"`; then `build.publish` is removed. An existing `landing` value is never changed, so a second run writes nothing. In this repo it rewrites one file, `package.json`. Without it, a repo set to hold its builds would start pushing them, because the engine reads only the new key. The release's Upgrade Notes say that `/bkit-ship` in a converted `"local"` repo lands on local `dev` and stops opening pull requests.

**`runtime-resolved` row** (`status.jsonl`, Step 2) gains:

<!-- prettier-ignore -->
| Field | Type | Notes |
| --- | --- | --- |
| `landing` | `"pr"` \| `"local"` | The frozen mode for the whole run. |
| `landingSource` | `"token"` \| `"setting"` \| `"coerced"` | Where the mode came from. An unset setting counts as `"setting"`. |

A run started before the upgrade has no `landing` field, so its readers resolve the token and the setting live. If its prompt carries a `publish=` token, it stops and is resumed with the matching `landing=` token.

**`close-transport` row:** `shape` gains `unpushed` (landed on local `dev`, not pushed) beside `local` (direct push to `origin/dev`) and `pr`. The new value cannot be `local`, because `local` already means "pushed directly" in every existing reader.

**`LocalDevSync` (`local-dev.ts`, #849):** `state` gains `"unpushed"` (Answer 6), emitted by every local-target landing with the local `NEW` sha and the `ahead` count against `origin/dev`.

**`landing` log line** (local target, success): `FID`, `DEV_AT`, `NEW`, the gate script, its exit, the changed-file count and `attempts` (the number of `moved` retries), so a wrong base shows as a file count far above the run's diff, a busy batch shows before it exhausts `LAND_ATTEMPTS`, and `DEV_AT` is the sha the owner reverts to by hand if a bad landing must be undone. `NEW` is the local sha; a `git pull --rebase origin dev` before the batch push changes it, so the FID in the subject, not `NEW`, is what finds the landing afterwards.

**Stop lines** (local target, every stop): one stderr line with the owning verb's prefix (`[bkit-branches]` for `branches land`, `[bkit-workflows]` for ship's close, per `docs/observability.md`), carrying `FID`, `DEV_AT`, the reason and its detail (the holder, the paths or the worktree, the exit), plus the same reason on the `outcome` row:

<!-- prettier-ignore -->
| `LocalLand` kind | Reason | Detail | Run's response |
| --- | --- | --- | --- |
| `advanced` | none | `NEW`, `attempts` | Land; `close-transport` `shape: unpushed`; `localDev` `state: "unpushed"`. |
| `stopped` | `lock-timeout` | holder, lock path | Stop, worktree kept. |
| `stopped` | `lock-unreadable` | lock path to delete | Stop, worktree kept. |
| `stopped` | `blocked-occupied` | the worktree holding `dev` | Stop, worktree kept. |
| `stopped` | `blocked-edited-files` | the paths | Stop, worktree kept; re-run after the owner commits or moves the edits. |
| `stopped` | `moved-exhausted` | `attempts` | Stop, worktree kept. |
| `stopped` | `checks-red` | gate, exit `1`, `verdict: FAIL` | Stop, worktree kept, route to `/bkit-debug` (landing lock never taken). |
| `stopped` | `tests-lock-timeout` | the `tests` lock holder, exit `81` (`gave-up`) | Stop, worktree kept; no `/bkit-debug`, because no test ran. |
| `stopped` | `checks-could-not-run` | gate, exit (`3`, `4` incl. `refused` / `held-too-long` `124`, `126` or `127`) | Stop, worktree kept, with the reason; no `/bkit-debug`. |

A landing lock that is `unavailable` for `no-process-identity` or `common-dir-unreadable` is not a stop: the advance proceeds CAS-only, and the `landing` line carries `lock: "none"` and the reason.

**`outcome` row** (`.bkit/stats.jsonl`): `publish?` widens from build-only to all five workflows and keeps its meaning: `true` for `"pr"`, `false` for `"local"`, so older rows stay comparable. `ending` is `held` for a local build (today) and `done` for a local design, plan, ship or debug. A stopped local landing adds `landingStop: { reason }` with the reason from the table above, so stopped landings can be counted by reason.

**Landing lock and queue files:** repo-scoped under `{git-common-dir}/bkit-outbox/publication-locks/`, using `{sha256("dev-landing\0local")}.lock` and its arrival-order ticket folder `{sha256("dev-landing\0local")}.queue/` following #966's queue design in `scripts/ci/bkit-machine-lock.sh` (live ticket per waiter, dead waiters skipped and removed, no jump-to-front marker). Holder metadata carries `{ token, path, owner: { host, pid, startTime }, label: { workflow, fid, at } }` for periodic wait narration and PID-reuse reclaim.

**Lock wait and hold constants (Answer 7, independent bounds):** the `tests` lock and landing lock are separate and never nested, and frozen install runs after the landing lock is released, so the landing lock is held only for the fast CAS advance (seconds):

- `TIMEOUTS.LAND_TESTS_LOCK_WAIT`: passed to the pre-land check as `--lock-wait-s` (`LOCAL_STACK_LOCK_WAIT_S`), proposed 30 minutes. Exhausted (`gave-up`, exit `81`) → `tests-lock-timeout`.
- `TIMEOUTS.LAND_LOCK_HOLD`: hold limit on a single landing-lock holder (proposed 60 s — generous for a local fast-forward ref advance while bounding any hung holder, #928 / #929).
- `TIMEOUTS.LAND_LOCK_WAIT`: independent wait limit for the arrival-order landing-lock queue (proposed 5 minutes — covers several queued short advances, never derived from `LAND_TESTS_LOCK_WAIT` + check time). Exhausted → `lock-timeout`, holder named.

**`bkit fids parse --range=A..B --json`:** emits one JSON object (`ctx.emit`, `lib.ts:250-253`): `{ fids: [{ fid, issueId, sha, subject, code, autoRoute }], overCap: boolean }`, aggregated per FID across `A..B`, ordered oldest-first by each entry's **representative commit** (latest code-carrying commit when `code == true`, else latest commit):

- **FID extraction and allow-list:** every extracted FID (used for both primary `ARG` and `batch_fids`) MUST match `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (`fids.ts:47-53`, explicitly excluding `FID_PATTERNS.none` / `SLUG` at `:51, 61` so an unset or `"none"` tracker never falls back to an unrestricted slug regex) or a logged FID per `loggedNames` (`fids.ts:434`) — rejecting non-FID commit topics (`chore(deps):`, `fix(ci):`) and bare numeric scopes (`fix(924):`) that would otherwise misroute `runs.ts:2995` (`!/^[0-9]+$/.test(arg)`) to PR lookup (`MODE=CI`). `issueId` is resolved per FID from `.bkit/issues.jsonl` (matching `fids parse --branch`) so `bkit_gate` receives each candidate's issue id directly.
- `code` is `true` if **any** commit for that FID in `A..B` lacks a CI-suppressing token per `SKIP_CI_TOKEN` (`lib.ts:1251`), else `false` (so a batch holding `design DONE bkit [skip ci]` before `feat(FID): …`, or a trailing `FAILED [skip ci]` after a ship, never drops the FID's code commit).
- `autoRoute` is `true` if **any** code-carrying commit for that FID in `A..B` carries `bkit [auto route]` (`AUTO_ROUTE_SUFFIX` in `issues.ts:228`), else `false` (so a trailing non-auto or docs commit never masks an opted-in ship).
- Representative `sha` and `subject` are taken from the **latest code-carrying commit** for that FID when `code == true`, else the latest commit for that FID. Because `fids` is sorted oldest-first by that representative commit, the last live-gated `code && autoRoute` entry in `fids` is always the newest code-carrying gated FID without re-walking git in YAML.
- `overCap` is `true` when the range holds more distinct FIDs than the fixed per-run cap, distinguishing an exact-cap batch from an over-cap no-op. For a red `dev` CI run in `bkit-cloud.yml` (Answer 3), the range base `A` is the `headSha` of the most recent **successful (`conclusion == "success"`)** `bkit-ci.yml` `dev` run in `gh run list` whose `headSha` differs from `HEAD_SHA`, so the range covers every code-carrying feature landed since the last green `dev` run.

**Commit subjects on local `dev`:**

<!-- prettier-ignore -->
| Run | Commits on local `dev` | Subject |
| --- | --- | --- |
| design / plan close | 1 | `docs({FID}): {phase} DONE bkit [skip ci]` (as today) |
| ship close | 1 | `{type}({FID}): {title}` (plus ` bkit [auto route]` when the re-read issue labels hold `bkit:auto`, matching published `bkit prs merge --label`); no skip token in the subject, empty body (Answer 2) |
| Failure Path record | 1 | `chore({FID}): {phase} FAILED [skip ci]` (as today) |
| debug in place on `dev` | the run's own commits | as today (Answer 1 / D-Q1) |
| build | 0 | held on `feat/{FID}` |

**`docs/decisions.jsonl` rows:**

- `924-local-ship-closes-done-matching-1139` (recorded 2026-12-01, `ACTIVE`): local unpushed ship into `dev` sets `bkit:merged`, moves the board item to `Done`, and closes the issue immediately (superseding 2026-11-12 Answer 4), matching #1139.
- `924-local-runs-land-on-local-dev` (to be recorded in `docs/decisions.jsonl` when P-2 / WS-8 lands, as it is not yet in `docs/decisions.jsonl`): summary "Local runs may land on local `dev` without a PR or CI; the check moves to the owner's push", partly reversing #715 for local runs only, citing `docs/knowledge.jsonl` KN-11 and `.bkit/templates/.husky/pre-push` as evidence that GitHub reads a push's skip token from its head commit only.

## Components / Flows

Step names, not numbers, where #849 will still retire `Step 11 — Update Local Dev` into `Step 12 — Close Workflow` (note: #911 already landed and reduced ship to 12 steps).

**Local landing (shared by every local close; separate, never-nested locks per Answer 7):**

1. If `.worktrees/_land-{FID}` exists or git still lists it → remove it (`git worktree remove --force`, then `git worktree prune`) and print one line saying a stale landing checkout from a crashed run was removed. This is safe under the per-FID workflow lock, which rules out another live run for this FID.
2. `DEV_AT` = local `dev`; add `.worktrees/_land-{FID}` detached at `DEV_AT`, hooks off.
3. The caller builds one commit (`NEW`) there.
4. Check (holding **no** landing lock): verify the checkout is clean and unchanged; bookkeeping-only → `bkit:gate:min`; else call the extracted changed-files check in process (backed by `runGateUnderLock` from #998 / #966) with `--base=DEV_AT --fallback=bkit:gate:static-unit --lock-wait-s=TIMEOUTS.LAND_TESTS_LOCK_WAIT`, narrating the fallback when `bkit:gate:changed` is undeclared. The `tests` lock is acquired for the check and released when the check ends. Classify the exit:
   - `0` (`PASS` or nothing changed) → step 5.
   - `1` with `verdict: FAIL` → `checks-red`: stop, drop or keep per caller (worktree kept), nothing moved, route to `/bkit-debug` (landing lock never taken).
   - `81` (`lockExit: "lock-wait"` / `outcome=gave-up`, `verdict: null`, no test ran) → `tests-lock-timeout`: stop, nothing moved, holder named, no `/bkit-debug`.
   - `3`, `4` (`EXIT_COULD_NOT_RUN`, including `126` / `127`, `outcome=refused` exit `73`, and `outcome=held-too-long` exit `124`) → `checks-could-not-run`: stop, nothing moved, with the reason, no `/bkit-debug`.
5. Acquire the arrival-order queued **landing lock** (hold limit `TIMEOUTS.LAND_LOCK_HOLD`, wait limit `TIMEOUTS.LAND_LOCK_WAIT`, no jump-to-front command):
   - `acquired` → step 6.
   - `held` → wait in arrival order, narrating holder and queue position, up to `TIMEOUTS.LAND_LOCK_WAIT`.
   - `timeout` or `holder-unreadable` → stop, worktree kept, stop line.
   - `no-process-identity` or `common-dir-unreadable` → one warning, continue CAS-only (`lock: "none"`).
6. Run `advanceLocalDev(NEW, DEV_AT)` (CAS from `DEV_AT`, inside `withoutHooks`), then **release the landing lock immediately** (in a `finally` block):
   - `advanced` → step 7.
   - `moved` → drop the scratch tree, back off, and go to step 2 within `LAND_ATTEMPTS` to rebuild on the new `dev` and **re-run checks under the `tests` lock** (exhausted → `moved-exhausted`, stop).
   - `blocked` (`occupied` or `edited-files`) → stop with the worktree or paths that blocked the move (`dev` and edits untouched).
7. Post-release finish: if `advanced` with the main checkout on `dev`, run #849's frozen install now (after the landing lock is released, #928 / #929; install failure keeps exit 0 and names the command). Drop the scratch tree, log the `landing` line, write `close-transport` `shape: unpushed`, emit `localDev` with `state: "unpushed"`.

Every stop in steps 4, 5 and 6 prints its stop line and writes the reason on the `outcome` row (Data Model); any lock taken is released before returning.

**`/bkit-design` and `/bkit-plan` (local):** Step 1 resolves `LANDING` and prints the ahead / behind line; Step 2 cuts from local `dev` and skips exit 7; the phase steps are unchanged; the summary step skips its branch push; the close runs `landDirect` on the local target (`buildClose` unchanged: its doc-only check stays valid because the base already holds every earlier local landing), the close gate reads `--ref=dev`, and the tracker comment adds the "landed on local dev, not pushed" line and the links line. A plan run reads a locally landed design because its worktree starts from local `dev`.

**`/bkit-build` (local):** the behaviour `publish=false` has today (Settled Q2): held on `feat/{FID}`, no push, no PR, `ending: held`. Only the base changes (local `dev` always) and the "publish `dev` first" narration goes.

**`/bkit-debug` (local):**

- On a held `feat/{FID}`: the fix is committed on the branch; the remediation pushes, the summary push, the CI wait and the PR creation are skipped; the branch stays held for ship (Settled Q3). Verification is the run's local tests step.
- In place on local `dev`: the run's commits stay on `dev` without squashing (Answer 1 / D-Q1); `pushOwnCommits` is not called (no commits are replayed); the close reports "committed on local dev, not pushed" with the local commit count and ahead count.

**`/bkit-ship` (local, on a held build — 12-step ship after #911):**

- Start (`Step 1 — Start Workflow`): as today, plus `LANDING` resolution and the ahead / behind line; setup cuts or resumes on local `dev` and skips `assertShipEligible`.
- Verify PR (`Step 2 — Verify PR`): reconcile the feature branch locally; skip the PR lookup, the PR creation and every branch push.
- Confirm Assumed Items: unchanged.
- Base Check (`Step 3`) and Integrate (`Step 4`): against local `dev` (`branches sync --merge --target=dev`); a code conflict goes to `@bkit-ship-conflict-resolve` as today.
- Deferred Sweep (`Step 5`), Update Docs & Summary (`Step 6`), Prune Skills (`Step 7`): unchanged, in the worktree (the outcome the issue asks for).
- `Step 8 — Commit + Push Bookkeeping`: the same `--scope=pr` commit on the branch, no push.
- Re-validate (`Step 9`), Merge Gate + Merge PR (`Step 10`, leaving `Merge Question` at `bkit-ship.md:820` unreachable) and Update Local Dev (`Step 11`, until #849 retires it): skipped. (Failure Diagnose and Failure Remediate were already removed by #911.) The pre-land checks in the landing replace CI for this run; a red check stops the run and routes to `/bkit-debug` on the held branch (Settled Q8).
- Close (`Step 12 — Close Workflow`): re-read the issue's tracker labels (`--label`, matching published `bkit prs merge --label`) so `shipClose` appends ` bkit [auto route]` (`AUTO_ROUTE_SUFFIX`) when the issue carries `bkit:auto`. `shipClose` on the local target builds one commit in the scratch checkout: `git merge --squash feat/{FID}` (no `-X ours`: a code conflict stops, and a re-run of ship re-integrates) plus `carryBook` of the close rows, committed with explicit subject `{type}({FID}): {title}` (plus ` bkit [auto route]` if opted in, no skip token) and an empty body so no `[skip ci]` from the branch's commits rides into the message (Answer 2). Then the shared local landing (checks under `tests` lock → release → landing lock → CAS advance → release → post-release frozen install). Guarded cleanup compares against local `dev`. The tracker sets `bkit:merged`, moves the project board lane to `Done`, closes the issue as completed immediately, and posts the "landed on local dev, not pushed" comment plus the links line (`924-local-ship-closes-done-matching-1139`, Q4).

**`/bkit-auto` (local):** passes a `landing=` token through to the workflow it starts; with nothing pushed, the `bkit-cloud.yml` auto-route starts nothing until the owner pushes (Settled Q5).

**Owner's batch push:** `git push origin dev` → `.husky/pre-push` runs the full gates once; a code-carrying push to `dev` (or `main`, never a feature branch, #841) whose last commit has a skip token is refused with the empty-trigger-commit line (appending ` bkit [auto route]` to the suggested `chore: trigger CI` subject when any commit in the pushed range carries `bkit [auto route]`); `dev` CI runs once. On green `dev` CI, `bkit-cloud.yml` routes to `skip-${{ github.run_id }}` (`:90`) and skips `context` at zero runner minutes (as today). On red `dev` CI (`head_branch == 'dev' && conclusion == 'failure'`), `bkit-cloud.yml` admits the run through `concurrency.group` (`:87`) and `context.if` (`:119`) without requiring `bkit [auto route]` on the single head commit alone; `context`'s `dev` arm (`PHASE=debug`) finds the `headSha` of the most recent green (`conclusion == "success"`) `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`, runs `bkit fids parse --range=$LAST_GREEN..$HEAD_SHA --json` (`{ fids, overCap }`, ordered oldest-first by each entry's representative commit), stops with a `::notice` if `overCap == true`, filters to `code == true`, checks `bkit_gate "$ISSUE"` (`:449-534`) on each `code && autoRoute` FID's resolved `issueId` to confirm at least one still carries `bkit:auto` (live kill switch — no-op exit if none passes), selects the last live-gated `code && autoRoute` entry in `fids` (the newest by latest code-carrying commit) as the single primary `ARG` (keeping `bkit-cloud.yml:682`, `bkit_dev_dispatch_guard` at `:375, 621`, `bkit-auto.md:123, 166`, and `runs.ts:2997` single-FID safe), and passes the full comma-separated list of all `code` FIDs in `$LAST_GREEN..$HEAD_SHA` via a separate guarded `batch_fids` output (validated by `^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) through all three router jobs (`run` `:749`, `opencode` `:829-833` via `env:`, `codex` `:916`) into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}` so `namedFid` at `fids.ts:446-447` still resolves primary `{FID}`) so **one `/bkit-debug` run covers every code-carrying feature landed since the last green `dev` run** (Answer 3; if too many fail for one turn budget, the run hits its turn limit and the owner either raises the limit or runs debug again). No previous green run, an unreachable base or `overCap == true` → no-op with a summary row and a `::notice` annotation saying no batch mapping ran and why, so the owner sees it on the run page.

**Docs in the same change:** `.bkit/workflows.md` § Common Workflow Anatomy (worktree isolation rules per mode), § `/bkit-build` **Publish resolution** (renamed and generalised to `landing`), § `/bkit-ship` (local routing), § Concurrency lock (the separate landing lock and queue), § Retry / timeout / iteration constants; `.bkit/cli.md` (new flags); `.bkit/templates.md` § Git hooks (the batch shape and `dev`-only scope); `docs/deployments.md` (the owner's batch push and recovery runbook: `git pull --rebase origin dev` when `origin/dev` moved including how to resolve ledger conflicts during that rebase per #69, that local landing shas change after a rebase and the FID finds a landing, how to revert `dev` to a landing's `DEV_AT` by hand, how the landing-lock hold limit / stale reclaim works, and a link to #813). Workflow sentence edits go through `pnpm instructions:show` first.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| One landing loop with a `target` (`remote` \| `local`) inside `pushToDev`; `remote` unchanged | Local `dev` as the push remote (`git push . HEAD:dev`); prompt-level git in each close; a private queue ref; a two-phase landing journal | The issue forbids a second landing routine, and #715's recorded reason for retiring lite workflows is drift between two implementations. `git push .` with `updateInstead` refuses any dirty main checkout, the owner's usual state, and without it a checked-out `dev` answers with text that matches `REFUSED` and sends the run down the PR path. |
| Freeze the mode in the `runtime-resolved` row; resolve it at Step 1 and pass it to `worktrees setup` | `workflow-started` row; keep reading settings live | Today `publishRoute` reads config on every call (`status.ts`), so an edit mid-run can start a worktree from local `dev` and then push the close to `origin/dev`. The `runtime-resolved` row already carries the runtime the mode depends on, and every existing reader folds it. |
| Keep `landingRef(mode)` distinct from #960's `featureBase` | Reuse `featureBase` for start base and close verification | `featureBase` (`feature-base.ts`, #960) measures where a branch's own diff starts relative to both `origin/dev` and `dev`; `landingRef(mode)` picks the single delivery target ref (`dev` vs `origin/dev`). Mixing them would mis-target published-mode cleanup or break local-branch diff ranges. |
| **One `landing` setting for all five workflows (`924-one-landing-setting-replaces-publish`, 2026-12-26):** `workflows.landing` is `"pr"` or `"local"`, a `landing=` token overrides it for one run, and `build.publish` is removed | One `publish.local` / `publish.remote` pair per workflow (2026-11-12 Answer 1, superseded); `publish: "remote" \| "local"` | Owner decision. The old keys name where a build runs, while the manager prompt's `Publish: local\|remote` names where the code lands, so the same words meant two things. `"pr"` and `"local"` name only the landing, one value rules out mixed defaults, and no key is left that accepts a single value. It reverses the rejection of `pr` / `local` in `715-build-publish-setting`. |
| Convert the old setting on install and upgrade, with `publish.local: false` → `"local"` | No conversion; `false` → `"pr"` | Owner-approved on 2026-12-26. Without it a repo that holds its builds would start pushing them. `"local"` fits because #715 recommends `false` for landing several small local builds together. |
| A retired `publish=` token stops the run at Step 1 | Read it as the matching `landing=` value; ignore it | The engine reads only the current shape (`.agents/rules.md` § bkit migrations), and ignoring `publish=false` would push work the owner asked to hold. |
| P-1, P-2 and P-3 reach consumers in one release, and this repo keeps `"pr"` until P-3 lands | Release P-1 alone | One setting switches all five workflows, so `"local"` is only complete once design, plan, ship and debug can land locally. |
| Settings sit behind `readBkitConfig` in `shared/settings.ts` (`package.json` `bkit.workflows.*`, or `.bkit/settings.json` `workflows.*` if #1133 lands first) | Hard-code `package.json` paths across callers | Keeps #924 and #1133 decoupled regardless of build order. |
| Advance local `dev` by compare-and-swap from `DEV_AT` (`update-ref NEW DEV_AT`, or `merge --ff-only` after asserting `HEAD` = `DEV_AT`), in `advanceLocalDev`, a strict sibling export of `syncLocalDev` in #849's `local-dev.ts` that shares its move, `occupied` detection and `edited-files` classification | Reuse `syncLocalDev` as is; a separate module beside `local-dev.ts`; `fetch . sha:refs/heads/dev` alone | `fetch .` checks fast-forward against whatever `dev` is now, so a `dev` moved back to an ancestor of `NEW` would be accepted as an untested combination; the CAS makes "checked tree = landed tree" hold (spike C1, #842). `syncLocalDev` must keep its contract that it never changes the caller's exit code (decision `849-sync-local-dev-after-every-dev-push`), so it is not changed; a separate module would duplicate #849's `occupied` and `edited-files` logic. |
| The advance runs inside `pushToDev`'s local target under the landing lock; `land.ts`'s header invariant is restated per target | The caller advances after `pushToDev` returns the built sha; keep the invariant unchanged | A lost CAS must rebuild and re-check, and that retry is the shared attempt loop inside `pushToDev`; moving the advance to the callers would copy the loop into four places. On the local target the advance is the landing, so a failure is a `LocalLand` stop result, not a flush failure. |
| The local target returns its own `LocalLand` union (`advanced` \| `stopped` with a reason), never `DevPush` | Reuse `DevPush` and test that `refused` never occurs | Every caller maps `DevPush`'s `refused` to a PR fallback; a separate union makes "no PR in local mode" a compile-time fact rather than a test. |
| The advance runs inside `withoutHooks`; #849's frozen install runs **after** the landing lock is released when the main checkout is on `dev` | Let the consumer's `post-merge` hooks run; run frozen install while holding the landing lock | A plain `merge --ff-only` fires `post-merge` and `reference-transaction` hooks, and `withoutHooks` stops all of them (spike C4). Running frozen install after lock release keeps the landing lock hold time in seconds so slow installs never stall queued landings (Answer 7, #928 / #929). |
| A refused `merge --ff-only` re-reads `HEAD`: moved off `DEV_AT` → `moved`, else `edited-files` from git state | Treat every refusal as `blocked` | A hand commit between the `HEAD` assertion and the merge makes git refuse (spike C5); calling that `blocked` would stop a run that a retry lands. |
| `dev` checked out in another linked worktree → stop and name it | Move the ref anyway | `update-ref` would move the ref under that worktree, which then shows the landing as reverted uncommitted edits: the "uncommitted edits are never changed" constraint broken from the other side. |
| **Separate, never-nested locks (2026-11-14 Answer 7):** `tests` lock for pre-land checks → release → arrival-order queued repo-wide landing lock with hold limit (reusing #966's queue and hold-limit design in `scripts/ci/bkit-machine-lock.sh`, no jump-to-front command) → CAS advance from `DEV_AT` → release; `moved` triggers rebuild and retest within `LAND_ATTEMPTS` | Nest `tests` lock inside landing lock (50-minute wait); take `tests` lock before landing lock and pass it in; polling `acquirePublicationLock` without a queue or hold limit; CAS-only without a landing lock | Owner Answer 7 chose separate, never-nested locks. Holding the landing lock only across the fast CAS advance keeps its hold limit and wait bound independent of `LAND_TESTS_LOCK_WAIT` (seconds, not an hour). Arrival-order queuing prevents random-winner starvation (#916); a hold limit frees hung holders (#928 / #929); refusing `moved` and retesting preserves the #842 invariant even when `BKIT_TEST_SLOTS > 1` runs checks in parallel (#921). |
| The landing lock returns `acquired` \| `held` \| `timeout` \| `unavailable` with a reason, and reclaims dead or PID-reused holders (spike C8, C10); `tracker.ts` keeps `acquirePublicationLock`'s 30 s fail-open `null` | Map today's `null` to "stop, holder named" | Today's `null` covers six causes (truncated holder file, cross-host holder, missing `ps`, PID reuse) and would stop landings on hosts without `ps` or block forever after a crash. |
| The landing lock applies only to the local target, lives in the git common dir, and does not serialise published closes | One lock for every `dev` landing | Decision `design-plan-close-throwaway-origin-dev-worktree` says the published close takes no `dev` lock, and the retired `.bkit/.dev.lock` path (`docs/migrations.md`) stays untouched. |
| Pre-land checks: the changed-files check with `--base=DEV_AT --fallback=bkit:gate:static-unit` for code, `bkit:gate:min` for bookkeeping, called in process from `checkLanding` via `runGateUnderLock` (#998 / #966) | `requiredPushGate` (today's deepest full gate); `--fallback=bkit:gate:static`; no checks; spawning the `bkit tests changed` CLI | Owner answer 2 names `bkit:gate:changed`'s contract, run on the combined result. Basing on `DEV_AT` keeps the cost per landing flat as the batch grows. `static-unit` is the existing fallback that runs tests and format checks. Calling in process reuses `runGateUnderLock`'s status-file classification directly. |
| Pre-land exit classes: only exit `1` with `verdict: FAIL` routes to `/bkit-debug`; `81` (`gave-up`) stops as `tests-lock-timeout`; `3`, `4` (including `126` / `127`, `refused` `73`, `held-too-long` `124`) stop as `checks-could-not-run` | Any non-zero exit is red | A `tests`-lock timeout or refusal runs no tests (spike C13, #966 / #998); routing that to `/bkit-debug` starts a fix loop for a passing change. |
| Independent lock bounds in `TIMEOUTS`: `LAND_TESTS_LOCK_WAIT` (proposed 30 min), `LAND_LOCK_HOLD` (proposed 60 s), `LAND_LOCK_WAIT` (proposed 5 min) | Derive `LAND_LOCK_WAIT` from `LAND_TESTS_LOCK_WAIT` + check budget (50 min) | With separate, never-nested locks and post-release frozen install (Answer 7), the landing lock holds only the fast CAS advance, so its wait and hold bounds are short and independent of test duration. |
| The next landing for a FID removes a stale `.worktrees/_land-{FID}` (guarded by the per-FID workflow lock) | Leave it for the owner; fail on the existing path | Every stop recovers by re-run, and `worktree add` fails on an existing path. The per-FID workflow lock guarantees no live run for that FID is using `.worktrees/_land-{FID}`. |
| Local mode starts every created branch from local `dev`, warns once on a split, skips the unpushed-`dev` refusals and the "publish `dev` first" narration | Keep the `origin/dev` fallback on a split; refuse on a split | Owner scope addition (2026-11-12). A squash onto local `dev` carries only the branch's own delta, so the refusals guard nothing in local mode. |
| Published-mode refusal of a branch carrying unpushed `dev` work stays, and its message names both ways out | Drop it in published mode too | A published PR from such a branch would publish the batch's other features unreviewed. |
| **Ship local close = ONE commit (2026-11-14 Answer 2):** squash of `feat/{FID}` plus the carried close book; subject `{type}({FID}): {title}`, no skip token, empty body | Keep a separate `docs({FID}): ship DONE bkit [skip ci]` commit; keep `[skip ci]` on the one commit | Owner Answer 2 confirmed Option A. Matches Settled Q1 and keeps a batch ending on a ship pushable without a trigger commit. The empty body keeps `[skip ci]` subjects from the branch's commits out of the landing message. |
| **D-Q1 (2026-11-14 Answer 1):** debug in place on local `dev` keeps its own commits; no squash | Squash them after the fact; route debug-on-`dev` through a scratch branch | Owner Answer 1 confirmed Option A. Squashing commits already on `dev` requires a reset, which the constraints forbid, and matches Settled Q3. |
| **Red batch debug (2026-11-14 Answer 3):** one `/bkit-debug` run covers every code-carrying feature landed since the last green `dev` run | One `/bkit-debug` per FID; newest code-carrying FID only (Option B); comment only | Owner Answer 3 chose one `/bkit-debug` over the full range since the last green `dev` run (not only the latest push and not only the newest FID). If too many features fail in one run, it hits its turn limit and the owner raises the limit or re-runs debug. |
| **Moved `origin/dev` runbook (2026-11-14 Answer 4):** document `git pull --rebase origin dev` plus ledger-conflict handling (#69) in `docs/deployments.md` | Document `--no-rebase`; document both with no default | Owner Answer 4 confirmed Option A. Keeps `dev` history linear; telemetry joins on worktree shas, not landing shas; #69 conflict guidance prevents ledger rebase traps. |
| **CI sign-off (2026-11-14 Answer 5):** P-4 may edit `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml` | Hold YAML edits for a later approval | Owner gave explicit `.agents/rules.md` § CI edits sign-off on 2026-11-14. |
| **`LocalDevSync` `state: "unpushed"` (2026-11-14 Answer 6):** extend #849's `LocalDevSync` type in place and update its reachability test | Separate local-target report shape; defer decision until after #849 | Owner Answer 6 confirmed Option A: one report shape (`localDev`) across every landing. Re-check against #849's landed `local-dev.ts` and re-run C1-C5 probes before P-2 tasks are fixed. |
| **Local ship closes as Done (`924-local-ship-closes-done-matching-1139`, 2026-12-01):** local ship sets `bkit:merged`, moves the board lane to `Done`, closes the issue as completed immediately, and posts the "landed on local dev, not pushed" comment plus the links line | Leave local-shipped issues open in `In review` until `dev` is pushed (superseded 2026-11-12 Answer 4) | Owner decision `924-local-ship-closes-done-matching-1139` keeps `bkit:merged` and `Done` semantics uniform across local and published ships with zero special-case state in #1139. |
| Pre-push batch-shape `[skip ci]` refusal applies only to pushes of `dev` (and `main`), never feature branches (#841) | Apply to all branches | Workflows routinely push `[skip ci]` code heads on `feat/*` branches mid-run (#841). |
| D-AS1: Success criterion 1 scoped to design, plan and ship, with the debug-in-place exception | Draft wording "after a local run" | Build holds and lands nothing (Settled Q2), and debug in place keeps its commits (D-Q1), so the draft wording was false for two of five workflows. |
| D-AS2: Success criterion 4 maps only code-carrying FIDs | Every `{type}({FID}):` commit in the range | Design and plan landings in the same range carry `[skip ci]` and no code, so including them in debug scope wastes turns on commits that cannot have broken CI. |
| D-AS3: two edge cases added: `dev` checked out in another worktree, and a hand commit on `dev` during a landing | Draft list only | Both shape the advance design (stop vs CAS retry) and were not in the draft. |
| D-AS4: two edge cases added: mixed modes and a stale copy-and-own pre-push hook; plus `bkit:gate:changed` undeclared | Draft list only | Criterion 4 holds only where the installed hook carries the guard, and bkit never rewrites a copy-and-own hook; mixed modes cross the two base rules. |
| D-AS5: three edge cases added: a held machine-wide `tests` lock, a PID-reused / hung landing lock, and a stale `.worktrees/_land-{FID}`; the red-checks case scoped to exit `1` with `verdict: FAIL` | Draft list only | The spike showed a held `tests` lock exits non-zero with no test run (C13) and a PID-reused holder blocks the lock (C8); a crashed landing's scratch checkout breaks the re-run that every stop relies on. |
| Stale-copy advisories in `bkit check` (`checks/before/repo.ts`, beside `bkit-landing-invalid`) when `workflows.landing` is `"local"` and `.husky/pre-push` lacks the skip-token tail guard, or `bkit-cloud.yml` lacks the range read | Rely on the files as shipped | bkit is public and both files are copy-and-own; without the advisory a consumer's older hook silently lets a batch skip CI, and an older `bkit-cloud.yml` silently maps nothing after a trigger commit. The advisory text carries the fix inline (`.agents/rules.md` § Advisories self-contained). |
| Batch FID mapping, `bkit [auto route]` gate, and single-FID `ARG` + `batch_fids` handoff: `bkit fids parse --range` emits `{ fids: [{ fid, issueId, sha, subject, code, autoRoute }], overCap }` (`ctx.emit`), constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`, aggregated per FID across `A..B` (`code = true` if any commit lacks `SKIP_CI_TOKEN`, `autoRoute = true` if any code commit carries `bkit [auto route]`, `sha`/`subject` from the latest code commit) and ordered oldest-first by each entry's representative commit; local ship appends ` bkit [auto route]` on `bkit:auto`; `.husky/pre-push` propagates ` bkit [auto route]` onto its suggested trigger commit when any commit in the pushed range carries it; `bkit-cloud.yml` admits failed `dev` runs (`:87`, `:119`), checks `bkit_gate` on each `code && autoRoute` FID's `issueId`, sets `ARG` to the last live-gated `code && autoRoute` entry in `fids` (keeping `:682`, `bkit_dev_dispatch_guard`, `bkit-auto.md` and `runs.ts:2997` single-FID safe), and forwards all `code` FIDs via a separate guarded `batch_fids` (`^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) output across `run`, `opencode` (`env:`) and `codex` into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}`); base = `headSha` of the most recent successful `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`; no base or `overCap == true` → no-op with summary row and `::notice` | First-wins or last-wins deduplication; first-appearance ordering; including `FID_PATTERNS.none` (`SLUG`) when `tracker === "none"`; passing multiple FIDs in `ARG` (weakening `:682`); requiring `bkit [auto route]` only on `head_commit.message` for failed `dev` runs; a `Bkit-Fids:` trailer; `.[0].headSha` | First-wins drops a FID when `design DONE [skip ci]` precedes `feat(FID): …` in the same batch, last-wins breaks on trailing `FAILED [skip ci]` or non-auto commits, and ordering by first appearance prevents YAML from picking the newest code-carrying FID without re-walking git. `FID_PATTERNS.none` (`fids.ts:51`) is the unrestricted slug regex that admits topics like `chore(deps):` or bare numbers like `fix(924):` (which misroute `runs.ts:2995` to PR lookup). Downstream single-FID guards (`bkit-cloud.yml:682`, `bkit_dev_dispatch_guard`, `bkit-auto.md:123, 166`, `runs.ts:2997`) reject multi-FID `ARG`, so a single primary `ARG` plus a separate guarded `batch_fids` output (appended after `{FID} {REF}` so `namedFid` at `fids.ts:446-447` keeps primary `{FID}` first) preserves every existing guard while giving `/bkit-debug` the full range since the last green `dev` run (Answer 3). |
| Sequence P-1, P-2 and P-3 after #849 (#911 already landed) | Build alongside #849 | #849 owns `local-dev.ts` and retires `Step 11 — Update Local Dev` into `Step 12 — Close Workflow`. |
| No `docs/deferrals.jsonl` row for the batch-push command | Re-append `715-no-batch-publish-verb` | That row is `CLOSED` with the owner's sign-off as a deliberate non-goal, not deferred work; re-appending it would misstate the owner's decision. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| One landing loop with a `target` (`remote` \| `local`) and a strict advance (pragmatic lens, Approach A) | MERGED | The base of the chosen design: reuses the loop, `checkLanding`, `buildClose`, `carryBook`, the coercion and the pre-push guard. Its `fetch .` advance is replaced by the premortem lens's CAS. |
| Landing routine split into shared parts plus a swappable destination, one resolver, one start-base function (optimal lens, Approach A) | MERGED | Supplies the shape: shared loop, two finishes, one resolver for five workflows, the plan split along the seams. |
| Frozen landing target, one engine seam, separate `tests` lock + arrival-order landing lock + CAS advance (premortem lens, Approach A, refined by 2026-11-14 Answer 7) | KEPT | The selected approach. Combines the frozen mode, `landingRef`, separate never-nested locks with arrival-order queue and hold limit, CAS from `DEV_AT` with rebuild-and-retest on `moved`, post-release frozen install, stop on `dev` held by another worktree, and audit tests. |
| Nested locks (`tests` lock inside a 50-minute landing lock) | REJECTED | Superseded by 2026-11-14 Answer 7: nesting stalls queued landings for up to an hour and conflicts with `BKIT_TEST_SLOTS > 1` parallel checks (#921). |
| Local `dev` as the push remote, `git push . HEAD:dev` (pragmatic B, premortem B) | REJECTED | `updateInstead` refuses any dirty main checkout; without it a checked-out `dev` is refused with text the loop reads as a server refusal and routes to a PR. Correctness would rest on git's local refusal wording. |
| Approach A without the lock, CAS retry only (pragmatic C) | MERGED | Not the sole concurrency mechanism (Settled Q7 and Answer 7 require an arrival-order landing lock), but kept as the backstop for hand commits on `dev` and parallel `BKIT_TEST_SLOTS > 1` check races. |
| Prompt-level local close in each workflow, engine untouched (optimal B) | REJECTED | A second landing routine in five copies, with the riskiest operation (moving the owner's `dev`) in the least testable place. |
| Private queue ref published on demand (optimal C) | REJECTED | A batch-push command in all but name, which #715 turned down; `git push origin dev` would push nothing until an extra step runs. |
| Two-phase landing with a durable journal and a FID trailer (premortem C) | REJECTED | A second state store beside `status.jsonl`, `.bkit/issues.jsonl` and git, and close to a second landing routine. Its mitigation "derive the batch FIDs from git at use time" is MERGED into the `--range` read. |

## Trade-offs Accepted

- **One seam with a target over a separate local path.** Gain: one loop to test, published mode untouched, no drift between two implementations. Sacrifice: the mode threads through five callers and every place that named `origin/dev`; mitigated by `landingRef`, an audit test for new `origin/dev` literals and a no-push spy test.
- **Frozen mode over live config.** Gain: start base and close always agree. Sacrifice: an owner who edits settings mid-run must re-run to change the mode; the start comment and summary header show the frozen value.
- **CAS from `DEV_AT` over `fetch .`.** Gain: the landed tree is always the checked tree (#842). Sacrifice: an explicit worktree-list check is needed, because `update-ref` does not refuse a checked-out ref the way `fetch .` does.
- **Separate, never-nested locks over nested locks (Answer 7).** Gain: the landing lock is held only for seconds (no 50-minute stalls, no frozen install under lock), `BKIT_TEST_SLOTS > 1` runs checks in parallel (#921), arrival-order queuing prevents starvation (#916), and a hold limit prevents hung-holder deadlocks (#928 / #929). Sacrifice: when two landings check in parallel, the second routinely hits `moved` and re-runs its checks on the combined result before landing; bounded by `LAND_ATTEMPTS`.
- **CAS-only when the landing lock is unavailable.** Gain: a host without `ps` or with an unreadable git common dir can still land, and a moved `dev` is still refused. Sacrifice: parallel landings on that host have no arrival-order queue and rely on CAS retries.
- **Affected checks over the full push gate.** Gain: landings stay fast, so batching pays. Sacrifice: integration tiers wait for the owner's pre-push run; a red there surfaces at batch time, further from its cause.
- **One ship commit with no skip token and empty body (Answer 2).** Gain: Settled Q1, and a batch that ends on a ship never needs a trigger commit. Sacrifice: ship's per-step history and its separate close record are not on `dev`; the run log carries them inside the same commit.
- **Debug in place keeps its commits (Answer 1).** Gain: no reset on `dev`, matching Settled Q3. Sacrifice: that one path lands several commits rather than one squashed commit.
- **One `/bkit-debug` over the full range since the last green `dev` run (Answer 3).** Gain: one fixer session with full visibility of every candidate feature across one or more red pushes, no conflicting parallel debug runs. Sacrifice: a very large broken batch can exhaust the debug turn budget, requiring the owner to raise the turn limit or run debug again.
- **Uniform `Done` + closed issue on local ship (`924-local-ship-closes-done-matching-1139`).** Gain: identical `bkit:merged` and `Done` semantics across local and published ships with zero special-case state in #1139. Sacrifice: the tracker shows the issue closed while its commit sits unpushed on one machine; mitigated by the "landed on local dev, not pushed" comment and Step 1's ahead count.
- **Range read in CI over a trailer.** Gain: the copy-and-own hook stays out of the CI contract. Sacrifice: a first push, a force-push or a missing green run leaves no reliable base, and the follow-up then no-ops with a `::notice` for that batch.

## Risks & Open Questions

All seven owner questions from the 2026-11-13 design review (D-Q1, ship commit skip token, red-batch debug fan-out, `origin/dev` rebase runbook, CI sign-off, spike C15 `LocalDevSync` shape, and lock separation) and the 2026-12-01 local-ship close alignment (`924-local-ship-closes-done-matching-1139`) are **resolved**. `Verdict` stays `CONCERNS` solely because spike claim C15 (`#849`'s `local-dev.ts`) cannot be probed until `#849` lands. Remaining risks and build-time verification checks:

- **The trigger commit carries no FID (and a mixed batch's head may lack `bkit [auto route]`):** the hook's suggested `chore: trigger CI` commit becomes the batch head, and today's head-only `bkit [auto route]` gate (`bkit-cloud.yml:87, 119`) and head-only FID parse then skip or no-op. Mitigated across three points: local ship appends ` bkit [auto route]` when the issue carries `bkit:auto` (WS-9); `.husky/pre-push` propagates ` bkit [auto route]` onto its suggested trigger-commit line when any commit in the pushed range carries it (WS-11); and `bkit-cloud.yml` admits failed `dev` runs into `context` and checks `autoRoute` across the `$LAST_GREEN..$HEAD_SHA` range before dispatching (WS-12).
- **Concurrency group and turn budget in `bkit-cloud.yml`:** per `.github/workflows/bkit-cloud.yml:84-101`, `cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}` queues in-flight `dev` runs in `bkit-auto-dev` rather than cancelling them, superseding only an older pending run when a newer one arrives (logged as `dev-dispatch-dropped` on stale check), and #973 routes non-matching and green-`dev` runs into `format('skip-{0}', github.run_id)` (`:90`) so they never occupy `bkit-auto-dev`. Answer 3 runs one `/bkit-debug` covering every code-carrying feature landed since the last green `dev` run; if a large red batch exceeds the turn limit, the owner raises the limit or re-runs debug.
- **Commit subjects are untrusted input in CI:** constrain every parsed scope to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`, rejecting non-FID topics and bare numbers, aggregate per FID, and cap the FIDs acted on per run via `overCap` (`docs/security.md` § Untrusted Content).
- **Closed as `Done` before GitHub has the commit:** per `924-local-ship-closes-done-matching-1139`, a local ship sets `bkit:merged`, moves the issue to `Done`, and closes it while the commit sits unpushed on one machine. Mitigated by the "landed on local dev, not pushed" comment and the ahead count printed at every local Step 1; the risk of an unpushed local machine is accepted by the owner's workflow choice.
- **A later call site naming `origin/dev`:** `origin/dev` / `UPSTREAM` appears across engine command files. Mitigation: `landingRef(mode)` (kept distinct from #960's `featureBase`), a Tier-2 audit failing on a new literal in `.bkit/core/engine/commands/workflow/` outside an allow-list of published-only paths, a `runGit` spy asserting no `push` argv on the local target, and a dogfood run with `origin` pointed at an unreachable URL.
- **Routine `moved` retries under `BKIT_TEST_SLOTS > 1` (#921):** because `tests` and landing locks are separate and local runs default to 2 test slots on 8+-core machines, parallel landings will routinely hit `moved` and re-run their checks. Mitigated by `LAND_ATTEMPTS` (10) and Answer 7's mandatory test that moves `dev` between green checks and the CAS advance and verifies re-testing.
- **Integration tiers move to batch time:** the landing runs affected checks only; an integration break shows up at the owner's pre-push, after several more features landed on top. Accepted by owner answer 2.
- **External prerequisites and build-order interactions:**
  - **#849 (`local-dev.ts`, still open):** P-1, P-2 and P-3 wait on #849. Before P-2 (#937) tasks are fixed, re-read #849's landed `local-dev.ts` and re-run probes C1-C5 against `advanceLocalDev` and `LocalDevSync` `state: "unpushed"`. (#911 has already landed.)
  - **#1133 (`.bkit/settings.json`, open):** P-1 (#936) places `workflows.landing` in `package.json` (under `bkit`) if built before #1133, or in `.bkit/settings.json` (top-level `workflows`) if #1133 lands first, behind `readBkitConfig`.
  - **#1139 (`Done` + close on `bkit:merged`, open):** P-3 (#938) implements `924-local-ship-closes-done-matching-1139` so local ship matches #1139's tracker close state uniformly.

## Documentation Warnings

```jsonl
{"topic":"data-schema","gap":"docs/data-schema.md holds only the managed starter header; bkit has no database, so the design records its data model (settings, run rows, lock file) in the design itself","recommendedPath":"docs/data-schema.md","alternativeEvidence":".bkit/jsonl.md § Per-Kind Fields; .bkit/workflows.md § status.jsonl — workflow state SoT","action":"none — the doc does not apply to a repo with no database"}
{"topic":"landing-topology","gap":"docs/architecture.md does not describe how workflow closes land on dev (scratch checkout, push, local fast-forward); the contract lives only in .bkit/workflows.md and land.ts","recommendedPath":"docs/architecture.md","alternativeEvidence":".bkit/workflows.md § Common Workflow Anatomy; .bkit/core/engine/commands/land.ts pushToDev; #639","action":"add a short landing-topology pointer to docs/architecture.md in the build that adds the local target"}
```

## Suggested Workstreams

### WS-1: Landing mode resolution and frozen mode

#### Scope

- Replace `BuildPublish` / `buildPublish` / `invalidBuildPublish` (`.bkit/core/engine/shared/settings.ts`) with one `landing` value, `"pr"` (default) or `"local"`, read by `design`, `plan`, `build`, `debug` and `ship`. Lives in `package.json` (`bkit.workflows.landing`) if P-1 builds before #1133, or `.bkit/settings.json` (`workflows.landing`) if #1133 lands first, behind `readBkitConfig`.
- Remove `build.publish` with its two advisories (`bkit-build-publish-remote`, `bkit-build-publish-invalid`), and add `bkit-landing-invalid`. `bkit repo info` prints `landing` in place of `buildPublishRemote` and `buildPublishLocal`.
- Conversion on install and upgrade (Data Model), beside the existing `package.json` moves in `.bkit/core/engine/install/modules/core.ts`: idempotent, tested on the old shape, one row in `docs/migrations.md`, one Upgrade Notes line. The new default is seeded with its `comments` text.
- EXTEND `publishRoute` (`.bkit/core/engine/commands/workflow/status.ts`): drop the `workflow === "build"` filter, rename it `landingRoute`, take the workflow, keep the precedence token → setting → default `"pr"`, keep the non-LOCAL coercion (`"local"` → `"pr"`) with its warning, and stop on a retired `publish=` token. The `LANDING_TOKEN` is read from the session prompt file only, never from issue, PR or comment text (`docs/security.md` § Untrusted Content).
- Frozen mode: add `landing` and `landingSource` (`"token"` | `"setting"` | `"coerced"`) to the `runtime-resolved` row written by `bkit runtime row`. Every later read (route, close, failure path, resume) folds the row and never re-reads the settings file. On resume, a row value that differs from a fresh resolution wins, with one warning naming both. A run with no `landing` field resolves it live.
- `outcome` row (`.bkit/stats.jsonl`): `publish?` widens from build-only to all five workflows.
- Docs in the same change: `.bkit/workflows.md` § `/bkit-build` **Publish resolution**, renamed and generalised to every workflow; every other doc that names `publish=` or `build.publish` (`.bkit/README.md`, `.bkit/pipeline.md`, `DETAILS.md`, `docs/observability.md`, `docs/testing.md`); `.bkit/jsonl.md` row fields if it lists `runtime-resolved` fields.
- Success criterion 3 (no setting or token → today's behaviour; cloud and Actions runs always use `"pr"`).

#### Requires

[]

#### Rationale

One value, the frozen landing mode, is the input every other workstream reads. It is engine-only (one setting, its conversion and a status row), has no git side effects, and changes nothing for a run that sets nothing, so it is the root of the dependency graph.

### WS-2: `landingRef` and the local start base

#### Scope

- NEW `landingRef(mode)`: `dev` for local, `origin/dev` for published. Replace the `origin/dev` literal at the start base, the guarded-cleanup proof, the close verification gate (`steps gate --ref=`) and the unpushed-`dev` refusals. Keep #960's `featureBase` (`.bkit/core/engine/commands/workflow/feature-base.ts`) untouched in its diff-measurement seam.
- EXTEND `worktreeBase` / `devBase` (`.bkit/core/engine/commands/workflow/worktrees.ts`): take the frozen mode; local cuts every created branch from `refs/heads/dev`, always; published keeps today's choice.
- The one ahead / behind line against `origin/dev` after `bkit repo info --fetch` (still a read-only fetch), using #849's `rev-list --left-right --count` in `local-dev.ts`: the unpushed count when only ahead, both counts when split (success criterion 2). This line is also the visibility mitigation for `bkit:merged` / `Done` on a local-only landing.
- Local mode skips `inheritedDevCommits` / `assertShipEligible` and design / plan Step 2 exit 7. Published mode keeps the refusal, and its message names both ways out: push `dev`, or re-run with `landing=local` (D-AS4, the mixed-modes edge case).
- Tier-2 audit (`.bkit/core/engine/audits/workflows/`) failing on a new `origin/dev` literal in `.bkit/core/engine/commands/workflow/` outside an allow-list of published-only paths and `feature-base.ts`.
- Docs in the same change: `.bkit/workflows.md` § Common Workflow Anatomy and § Worktree Model (worktree isolation rules per mode); `.bkit/cli.md` for any new `worktrees setup` flag that carries the mode.

#### Requires

[WS-1]

#### Rationale

The mode → ref mapping and the start base are one engine seam in `worktrees.ts`: both read the frozen mode and both decide which copy of `dev` a run sees. Keeping `landingRef` here means every later workstream calls one function rather than naming refs.

### WS-3: Start-phase workflow wiring and `/bkit-auto` pass-through

#### Scope

- Workflow sources `.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md`, start steps only: Step 1 resolves `LANDING` (token, setting, `bkit runtime detect`) and prints the ahead / behind line; Step 2 passes the mode to `worktrees setup` and writes the frozen row.
- Remove build's and ship's "publish `dev` before the feature PR" narration in local mode.
- `/bkit-build` local: the behaviour `publish=false` has today (Settled Q2), only the base changes; commit-subject table row "build: 0 commits, held on `feat/{FID}`".
- `/bkit-auto`: pass a given `landing=` token through to the delegated workflow; without one, it reads the same setting (Settled Q5).
- `runtime-prose-audit.test.ts` local-mode start cases.
- Shared-instruction check (`pnpm instructions:show`) before sentence edits; `.bkit/workflows.md` index update; mirror re-render through `bkit upgrade` for host parity across Claude Code, Cursor, OpenCode, Codex and Antigravity.

#### Requires

[WS-1, WS-2]

#### Rationale

The workflow-source half of the start: prose and flags only, every git decision staying in the verbs from WS-1 and WS-2. It is split from the engine workstreams because the authoring rules, the shared-instruction check and the mirror render apply to these files and not to the engine.

### WS-4: Arrival-order landing lock, hold limit and wait bounds

#### Scope

- Implement the repo-wide landing lock (2026-11-14 Answer 7), **separate from and never nested with** the `tests` lock, reusing #966's landed arrival-order ticket-queue and hold-limit design from `scripts/ci/bkit-machine-lock.sh` (scoped under `{git-common-dir}/bkit-outbox/publication-locks/`, with **no jump-to-front command**, #916, #928 / #929).
- Return a structured result union `acquired` | `held` | `timeout` | `unavailable` (reasons `holder-unreadable`, `no-process-identity`, `common-dir-unreadable`), reclaim dead (`ESRCH`) and PID-reused (start-time mismatch, spike C8 / C10) holders, and enforce the hold limit so a hung holder cannot block later landings. Keep `acquirePublicationLock` (`locks.ts`) unchanged at its 30 s fail-open `null` contract for `tracker.ts`.
- Landing lock files `{git-common-dir}/bkit-outbox/publication-locks/{sha256("dev-landing\0local")}.lock` and `.queue/`, holder JSON `{ token, path, owner: { host, pid, startTime }, label: { workflow, fid, at } }`; periodic wait narration naming holder and queue position.
- Independent constants in `.bkit/core/engine/shared/timeouts.ts`: `TIMEOUTS.LAND_TESTS_LOCK_WAIT` (proposed 30 min, for the separate pre-land `tests` lock), `TIMEOUTS.LAND_LOCK_HOLD` (proposed 60 s), and `TIMEOUTS.LAND_LOCK_WAIT` (proposed 5 min, never derived from `LAND_TESTS_LOCK_WAIT` + a check budget).
- Decisions row: the landing lock applies only to the local target, lives in the git common dir, and does not serialise published closes (decision `design-plan-close-throwaway-origin-dev-worktree`; the retired `.bkit/.dev.lock` path stays untouched).
- Docs in the same change: `.bkit/workflows.md` § Concurrency lock and § Retry / timeout / iteration constants.

#### Requires

[]

#### Rationale

The landing lock is a self-contained unit with arrival-order queue, hold-limit, and PID-reuse reclaim tests, independent of `tracker.ts`'s existing publication lock and independent of landing mode, so it can be built first inside P-2.

### WS-5: In-process pre-land checks and exit classes

#### Scope

- Pull gate selection and exit classification out of `testsChangedVerb.run` (`.bkit/core/engine/commands/workflow/tests-changed.ts`, already backed by #998 / #966's `runGateUnderLock` in `junit.ts`) into an exported function; `checkLanding` (`.bkit/core/engine/commands/land.ts`) calls it in process instead of spawning the CLI.
- Local selection (run **without** holding the landing lock, Answer 7): `bkit:gate:min` for a bookkeeping-only landing; else the changed-files check with `--base=DEV_AT --fallback=bkit:gate:static-unit --lock-wait-s=TIMEOUTS.LAND_TESTS_LOCK_WAIT`, narrating the fallback when `bkit:gate:changed` is undeclared (edge case). The `tests` lock is taken for the check and released when the check ends.
- Exit classes: `0` → proceed to landing lock; `1` with `verdict: FAIL` → `checks-red`, route to `/bkit-debug`; `81` (`lock-wait` / `gave-up`) → `tests-lock-timeout`, holder named, no `/bkit-debug` (spike C13, #966); `3`, `4` (`EXIT_COULD_NOT_RUN`, including `126` / `127`, `refused` `73`, `held-too-long` `124`) → `checks-could-not-run`, no `/bkit-debug`.
- Keep the "checkout unchanged" assertions; `bkit tests changed` CLI behaviour stays as it is for its other callers.

#### Requires

[WS-4]

#### Rationale

The check is its own unit: a refactor of `tests-changed.ts` plus a classification table over `runGateUnderLock`'s landed outcomes, testable without moving any ref. It reads `LAND_TESTS_LOCK_WAIT` from WS-4.

### WS-6: `advanceLocalDev` compare-and-swap advance

#### Scope

- ADAPT #849's `.bkit/core/engine/commands/workflow/local-dev.ts`: `advanceLocalDev(NEW, DEV_AT)`, a strict sibling export of `syncLocalDev`, which is not changed (decision `849-sync-local-dev-after-every-dev-push`).
- Extend #849's `LocalDevSync` type with `state: "unpushed"` and teach #849's reachability test that local-target verbs emit it (2026-11-14 Answer 6).
- `dev` not checked out anywhere (#849's `occupied` detection from `git worktree list --porcelain`) → `git update-ref refs/heads/dev NEW DEV_AT` (spike C2). Main checkout on `dev` → assert `HEAD` = `DEV_AT`, then `git merge --ff-only NEW` (spike C3); a refusal re-reads `HEAD`: moved → `moved` (spike C5), else #849's `edited-files` from git state, never from stderr. `dev` in another linked worktree → `blocked` / `occupied`, naming it (D-AS3).
- Runs inside `withoutHooks` (spike C4). Return whether the main checkout is on `dev` so the caller runs #849's frozen install **after** releasing the landing lock (Answer 7, #928 / #929); an install failure keeps the landing and exit 0, and the line names the install command (decision `849-close-exit-0-on-install-failure`).
- Edge cases: overlapping uncommitted edits, main checkout on another branch (ref advanced without checkout), `dev` in another worktree, hand commit during a landing.
- Before tasks are fixed: re-read #849's landed `local-dev.ts` and re-run the C1-C5 probes against `advanceLocalDev`.

#### Requires

[]

#### Rationale

The only write to the owner's `dev`, so it is isolated as one function with its own probe-backed tests. It lives in #849's module and depends on #849 being built (an external prerequisite of P-2), not on any other workstream here.

### WS-7: Local landing target in `pushToDev`

#### Scope

- EXTEND `pushToDev` (`.bkit/core/engine/commands/land.ts`) with `target: "remote" | "local"`; `remote` stays today's code path byte for byte. Shared parts: `dropLandTree`, `withoutHooks`, the caller's `build(dir)` callback, `prepareLandInputs`, the "checkout unchanged" assertions and the attempt loop.
- Local flow (Components / Flows, Local landing, steps 1-7; Answer 7): remove any stale `.worktrees/_land-{FID}` (under the per-FID workflow lock, D-AS5); capture `DEV_AT`; `worktree add --detach`; caller builds one commit; run pre-land checks under the `tests` lock (WS-5) and release the `tests` lock; on green, acquire the arrival-order landing lock (WS-4), run `advanceLocalDev` (WS-6), and release the landing lock immediately; on `moved` (including under `BKIT_TEST_SLOTS > 1`, #921), drop the scratch tree, rebuild on the new `dev` and re-run checks under the `tests` lock within `LAND_ATTEMPTS` (exhausted → `moved-exhausted`); on `advanced` with the main checkout on `dev`, run #849's frozen install **after** lock release (#928 / #929).
- Mandatory test (Answer 7, #842): move `dev` on purpose between green checks and the CAS advance, and assert the run refuses to land on stale checks and re-runs its checks on the rebuilt commit.
- NEW `LocalLand` union (`advanced` | `stopped` with reason `lock-timeout`, `lock-unreadable`, `blocked-occupied`, `blocked-edited-files`, `moved-exhausted`, `checks-red`, `tests-lock-timeout`, `checks-could-not-run`); never `DevPush`, so no `refused` → PR fallback is reachable.
- Run records: `landing` log line (`FID`, `DEV_AT`, `NEW`, gate, exit, changed-file count, `attempts`); stop lines with the owning verb's prefix (`docs/observability.md`); `outcome` row `landingStop: { reason }`; `close-transport` `shape: unpushed`; `localDev` with `state: "unpushed"` and its line (Answer 6), never #849's "landed on origin/dev" opening.
- `land.ts` header invariant restated per target; `runGit` spy test asserting no `push` argv on the local target.
- Docs in the same change: the landing-topology pointer in `docs/architecture.md` (Documentation Warnings).

#### Requires

[WS-4, WS-5, WS-6]

#### Rationale

The seam that assembles the separate `tests`-lock checks, arrival-order landing lock, CAS advance, and post-release frozen install into one landing inside the shared attempt loop. It is the "one landing routine" the issue mandates, so it has to be one unit; its callers are a separate workstream.

### WS-8: Design / plan local close and the ancillary local callers

#### Scope

- Callers on the local target: `landDirect` (design / plan close), `landFailedRecord` (Failure Path record) and the roadmap mirror. On a `LocalLand` stop, `landDirect` stops the run non-zero with the worktree kept; `landFailedRecord` and the roadmap mirror print the stop line as a warning, leave the record in the worktree and keep the caller's exit code. No caller opens a PR.
- `.bkit/core/workflows/bkit-design.md` and `bkit-plan.md` close: the summary step skips its branch push; `buildClose` unchanged; the close gate reads `--ref=` from `landingRef`; the tracker comment adds "landed on local dev, not pushed" and the line saying the `blob/dev/...` links resolve after the owner pushes `dev` (Settled Q4).
- Commit subjects: `docs({FID}): {phase} DONE bkit [skip ci]` and `chore({FID}): {phase} FAILED [skip ci]` as today; `outcome` `ending: done`.
- A plan run reads a locally landed design (worktree starts from local `dev`).
- Success criterion 1 for design and plan; the parallel-landings edge case (second run queues on the landing lock, sees `moved` if checks ran concurrently, rebuilds, re-checks, and lands on top).
- Record `924-local-runs-land-on-local-dev` in `docs/decisions.jsonl` (if not already present), citing KN-11 and the pre-push comment.
- Dogfood: a local design or plan close with `origin` pointed at an unreachable URL.
- Docs in the same change: `.bkit/workflows.md` § `/bkit-design`, § `/bkit-plan`, § Failure Path; the tracker marker text in `.bkit/trackers.md` if the marker blocks change.

#### Requires

[WS-1, WS-2, WS-3, WS-7]

#### Rationale

The first end-to-end use of the local target: design and plan closes are bookkeeping-only, so they exercise the landing lock, `bkit:gate:min` and the advance without the ship squash. The Failure Path record and the roadmap mirror share the same callers' contract and stop handling.

### WS-9: Ship in local mode

#### Scope

- `.bkit/core/workflows/bkit-ship.md` local routing, by step name (12-step ship after #911; #849 retires Step 11 into Step 12): Start and setup on local `dev` with `assertShipEligible` skipped; Verify PR reconciles locally and skips PR lookup, creation and every branch push; Confirm Assumed Items unchanged; Base Check and Integrate against local `dev` (`branches sync --merge --target=dev`, code conflict → `@bkit-ship-conflict-resolve`); Deferred Sweep, Update Docs & Summary, Prune Skills unchanged in the worktree; `Step 8 — Commit + Push Bookkeeping` writes the `--scope=pr` commit with no push; Re-validate (`Step 9`), Merge Gate + Merge PR (`Step 10`, leaving `Merge Question` at `bkit-ship.md:820` unreachable) and Update Local Dev (`Step 11`) skipped; a red pre-land check routes to `/bkit-debug` on the held branch (Settled Q8).
- `shipClose` (`.bkit/core/engine/commands/workflow/workflows.ts`) on the local target: re-read tracker labels (`--label`, matching published `bkit prs merge --label`) and build one commit in the scratch checkout — `git merge --squash feat/{FID}` (no `-X ours`) plus `carryBook` of the close rows — with subject `{type}({FID}): {title}` (appending ` bkit [auto route]` via `AUTO_ROUTE_SUFFIX` when the issue carries `bkit:auto`), empty body, and no skip token (2026-11-14 Answer 2). A stop exits non-zero with the worktree kept.
- Guarded cleanup against `landingRef(mode)`: the landed sha is an ancestor of local `dev` and the branch's files match at that sha.
- Tracker (`924-local-ship-closes-done-matching-1139`, matching #1139): set `bkit:merged`, move board lane to `Done`, close the issue as completed immediately, and post the "landed on local dev, not pushed" comment plus the links line (success criterion 5); `outcome` `ending: done`.
- Tests: `ship-invariants.test.ts` local cases (no `git push` / `prs` / `runs dispatch` reachable); `skip-ci-subject-audit.test.ts` local ship subject and body carry no skip token, and its header premise rewritten; local ship `bkit [auto route]` suffix test matching `auto-route-marker.integration.test.ts`.
- Success criterion 1 for ship.
- Docs in the same change: `.bkit/workflows.md` § `/bkit-ship` (local routing).

#### Requires

[WS-1, WS-2, WS-3, WS-7, WS-8]

#### Rationale

Ship is the only local close that carries code, so it adds the squash, the no-skip-token subject (with ` bkit [auto route]` on `bkit:auto`) and empty body, the skipped PR / CI / merge steps, the guarded cleanup, and the uniform `bkit:merged` / `Done` / closed tracker transition on top of the landing seam.

### WS-10: Debug in local mode

#### Scope

- `.bkit/core/workflows/bkit-debug.md`: on a held `feat/{FID}`, commit the fix on the branch and skip the remediation pushes, the summary push, the CI wait and PR creation; the branch stays held for ship (Settled Q3); verification is the run's local tests step.
- In place on local `dev` (2026-11-14 Answer 1 / D-Q1): the run's commits stay on `dev` (exempt from Settled Q1's single-squash rule; local `dev` is never reset); `pushOwnCommits` is not called (no commits are replayed); the close reports "committed on local dev, not pushed" with the local commit count and ahead count; `outcome` `ending: done`.
- A debug run that has to create its branch uses the WS-2 start-base rule; adopt / resume unchanged.
- Held-feature-branches edge case: debug pushes nothing; only ship lands it.
- Docs in the same change: `.bkit/workflows.md` § `/bkit-debug`.

#### Requires

[WS-1, WS-2, WS-3]

#### Rationale

Debug in local mode never calls the landing seam: it either commits on a held branch or keeps commits already on `dev`. It is a workflow-source change keyed on the frozen mode.

### WS-11: Batch push guard, advisories and FID range parse

#### Scope

- Pre-push (both `.bkit/templates/.husky/pre-push:235-250` and bkit's adopted `.husky/pre-push:292-307`): batch-shape test for the existing `bkit ci skip-token` + `bkit ci min-push` tail guard over `$PUSH_SHARED_SHAS` refusing a code-carrying push to `dev` that ends on a `[skip ci]` commit with the empty-trigger-commit line (success criterion 4, first half) — propagating ` bkit [auto route]` onto the suggested `chore: trigger CI` subject in both copies when any commit in the pushed range carries `bkit [auto route]` — plus a test confirming feature-branch pushes are never refused by the batch-shape guard (#841).
- `bkit check` advisories in `.bkit/core/engine/checks/before/repo.ts:90-122`, beside `bkit-landing-invalid`, while `workflows.landing` is `"local"`: installed `.husky/pre-push` lacks the tail guard; installed `.github/workflows/bkit-cloud.yml` lacks the range read. Fix text inline (`.agents/rules.md` § Advisories self-contained). Edge case: stale copy-and-own pre-push hook.
- `bkit fids parse --range=A..B --json` (`fids.ts`): emits `{ fids: [{ fid, issueId, sha, subject, code, autoRoute }], overCap: boolean }` (`ctx.emit`, `lib.ts:250-253`), aggregated per FID across `A..B` and ordered oldest-first by each entry's **representative commit** (latest code-carrying commit when `code == true`, else latest commit), with `overCap: true` when distinct FIDs exceed the fixed cap: extract only FIDs matching `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (`fids.ts:47-53`, explicitly excluding `FID_PATTERNS.none` / `SLUG` at `:51, 61`) or logged FIDs per `loggedNames` (`fids.ts:434`) so non-FID topics (`chore(deps):`, `fix(ci):`) and bare numeric scopes (`fix(924):`) never slip in even when `bkit.tracker.default` is unset / `"none"`; resolve `issueId` per FID for `bkit_gate`; `code: true` if **any** commit for that FID lacks `SKIP_CI_TOKEN` (`lib.ts:1251`); `autoRoute: true` if **any** code-carrying commit for that FID carries `bkit [auto route]`; representative `sha`/`subject` from the latest code-carrying commit when `code == true` (else the latest commit for that FID). Untrusted-subject handling per `docs/security.md` § Untrusted Content.
- Owner runbook in `docs/deployments.md` (2026-11-14 Answer 4, #69): the batch push; `git pull --rebase origin dev` when `origin/dev` moved before the push, including how to resolve ledger conflicts during that rebase (#69); local landing shas change after a rebase and the FID finds a landing; reverting `dev` to a landing's `DEV_AT` by hand; clearing a hung landing lock; a link to #813.
- Docs in the same change: `.bkit/cli.md` (`--range`); `.bkit/templates.md` § Git hooks (the batch shape and `dev`-only scope).

#### Requires

[WS-1]

#### Rationale

Everything the owner's batch push needs that does not edit a CI workflow file: pre-push tests, two advisories, one verb flag and the runbook. It reads the `landing` setting from WS-1 for the advisory condition, which is why it is not a root.

### WS-12: `bkit-cloud.yml` range read and batch dispatch

#### Scope

- Both `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml` (whose `dev` arms are identical on `c12808aa7`):
  - **Free-tier `bkit [auto route]` gate on failed `dev` batches (`:87`, `:119`):** keep `contains(github.event.workflow_run.head_commit.message, 'bkit [auto route]')` unchanged on `feat/**` runs and keep green `dev` runs routed to `format('skip-{0}', github.run_id)` (`:90`) at zero runner minutes. For failed `dev` runs only (`github.event.workflow_run.head_branch == 'dev' && github.event.workflow_run.conclusion == 'failure'`), admit the run through `concurrency.group` (`:87`) and `context.if` (`:119`) without requiring `bkit [auto route]` on the single head commit alone.
  - **Range read, live `bkit_gate`, and primary-FID + `batch_fids` handoff (`dev` arm, `PHASE=debug`, `:536-622`):** range base = `headSha` of the most recent successful (`conclusion == "success"`) `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`; run `bkit fids parse --range=$LAST_GREEN..$HEAD_SHA --json` (`{ fids, overCap }`); stop as a no-op with summary row and `::notice` if `overCap == true`; filter to `code == true` (success criterion 4, second half; D-AS2). Run `bkit_gate "$ISSUE"` (`:449-534`) on each `code && autoRoute` FID's resolved `issueId` and admit the dispatch if at least one still carries `bkit:auto` (live kill switch — exit as a no-op if all opted-in features dropped `bkit:auto`).
  - **Single-FID `ARG` + separate `batch_fids` output:** set `ARG` to the last live-gated `code && autoRoute` entry in `fids` (which is always the newest by latest code-carrying commit because `--range` orders `fids` oldest-first by each entry's representative commit, needing no git re-walk in YAML) so every downstream single-FID guard stays intact without weakening its allowlist (`bkit-cloud.yml:682` `^[0-9A-Za-z._/-]+$`, `bkit_dev_dispatch_guard` at `:375, 621`, `bkit-auto.md:123, 166`, and `runs.ts:2997` `FID_PATTERNS.any`). Emit the full comma-separated list of all `code` FIDs in `$LAST_GREEN..$HEAD_SHA` via a separate guarded output `batch_fids` (validated by `^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty; every element already constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` — excluding `FID_PATTERNS.none` — or logged FIDs per `loggedNames` by `--range`).
  - **Router job forwarding:** forward `batch_fids` across all three router jobs — `run` (`:749`), `opencode` (`:829-833`, passed via `env:` to preserve the shell-injection guard), and `codex` (`:916`).
- Workflow handoff (`.bkit/core/workflows/bkit-auto.md`, and `.bkit/core/workflows/bkit-debug.md` as needed, plus mirror render via `bkit upgrade`): forward `batch_fids` from the `bkit-cloud.yml` router job through `/bkit-auto` into `/bkit-debug` prompt context — appending `batch_fids=...` **after** primary `{FID} {REF}` in the `/bkit-debug` invocation (`bkit-auto.md:166`) so `namedFid` (`fids.ts:446-447`, which picks the first match by text offset) still resolves primary `{FID}` as `fidNamed` in `bkit-debug` Step 1 — so **one `/bkit-debug` run covers every code-carrying feature landed since the last green `dev` run** (2026-11-14 Answer 3). If there are too many failures for one run, it exhausts its turn budget and the owner either raises the turn limit or runs debug again.
- No previous green run, an unreachable base or `overCap == true` → no-op with a summary row and a `::notice` annotation.
- Constraints: the trigger commit carries no FID and a mixed batch's head may lack `bkit [auto route]`, so both the failed-`dev` gate admission and the range read are required; `cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}` (`:101`) queues in-flight `dev` runs in `bkit-auto-dev` and supersedes only older pending runs (`dev-dispatch-dropped`), while #973 routes non-matching and green-`dev` runs into `format('skip-{0}', github.run_id)` (`:90`).
- CI sign-off: granted by the owner on 2026-11-14 (Answer 5, `.agents/rules.md` § CI edits satisfied).

#### Requires

[WS-11]

#### Rationale

The only CI workflow edit in the design, authorized by owner Answer 5. It consumes WS-11's `--range` verb, and the WS-11 advisory checks for the range read this workstream adds.

## Suggested Plans

### P-1: Landing mode and local start base (#936)

#### Deliverable

Every workflow resolves and freezes a landing mode (`landing=` token, then the one `workflows.landing` setting behind `readBkitConfig`, with `"local"` on LOCAL runtimes only), the old `build.publish` setting is converted on upgrade, and in local mode cuts its branch from local `dev` with one ahead / behind line, skips the unpushed-`dev` refusals and the "publish `dev` first" narration, keeps `landingRef(mode)` distinct from #960's `featureBase`, and `/bkit-auto` passes the token through. Published mode and unset settings behave exactly as today. External prerequisite: #849 built first (#911 already landed); coordinate settings path with #1133 depending on build order.

#### Covers

[WS-1, WS-2, WS-3]

#### Requires

[]

### P-2: Local landing target with design / plan local close (#937)

#### Deliverable

`pushToDev`'s local target with separate, never-nested locks (in-process pre-land checks under the `tests` lock via `runGateUnderLock` → release → arrival-order queued landing lock with hold limit reusing #966's queue/hold-limit design → compare-and-swap `advanceLocalDev` → release → post-release frozen install; `moved` triggers rebuild and retest, verified by a dedicated test; `LocalDevSync` `state: "unpushed"`), wired into design / plan closes, the Failure Path record and the roadmap mirror, so a local design or plan lands one `[skip ci]` commit on local `dev` with no push. External prerequisite: #849's landed `local-dev.ts`, re-read and probed (C1-C5) before tasks are fixed.

#### Covers

[WS-4, WS-5, WS-6, WS-7, WS-8]

#### Requires

[P-1]

### P-3: Ship and debug in local mode (#938)

#### Deliverable

A local ship (12-step ship after #911) lands a held build as one `{type}({FID}): {title}` commit (plus ` bkit [auto route]` when the re-read labels hold `bkit:auto`, no skip token, empty body) on local `dev` after the deferred sweep, docs and prune run in the worktree, with guarded cleanup against local `dev`, setting `bkit:merged`, moving the board lane to `Done`, and closing the issue immediately with the "landed on local dev, not pushed" comment (`924-local-ship-closes-done-matching-1139`, matching #1139); a local debug fixes a held branch or keeps its own commits in place on `dev` without pushing.

#### Covers

[WS-9, WS-10]

#### Requires

[P-1, P-2]

### P-4: Batch push support (#939)

#### Deliverable

The owner's single `git push origin dev` is safe and mapped: pre-push batch-shape and `dev`-only tests for both `.bkit/templates/.husky/pre-push` and `.husky/pre-push` (#841, propagating ` bkit [auto route]` on the suggested trigger commit when any commit in the batch carries it), the stale-copy advisories, `bkit fids parse --range` (emitting `{ fids, overCap }` aggregated per FID and ordered oldest-first by each entry's representative commit, with `issueId`, `code` via `SKIP_CI_TOKEN`, and `autoRoute`, constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` — excluding `FID_PATTERNS.none` — or `loggedNames`), the `git pull --rebase origin dev` + ledger-conflict runbook (#69) in `docs/deployments.md`, and (under owner Answer 5 CI sign-off) the `bkit-cloud.yml` failed-`dev` gate admission, last-green-`dev` range read with live `bkit_gate` on each `code && autoRoute` FID's `issueId`, single primary `ARG` (last live-gated `code && autoRoute` entry in `fids`) + guarded `batch_fids` (`^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) forwarded across `run`, `opencode` (`env:`) and `codex` through `bkit-auto.md` (and `bkit-debug.md`, appended after primary `{FID} {REF}`) into one `/bkit-debug` run covering every code-carrying feature since the last green `dev` run in both the template and the adopted copy.

#### Covers

[WS-11, WS-12]

#### Requires

[P-1]
