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

- #1416 — Start every cloud task on the latest code and packages (open, lands before #936)
- #981 — Design: a stop between close and land loses the finished run (open, lands before #936)
- #1375 — End every workflow run through `bkit workflows fail` or `pause` (open, lands before #936)
- #1133 — Extract bkit `package.json` config into `.bkit/settings.json` (open)
- #1139 — Define project board lanes and close issues as Done on `bkit:merged` (open)
- #849 — Keep local dev synchronized after workflow close (closed, landed)
- #813 — Add a rollback path for shipped workflow changes; decide dev checks (open)
- #818 — Decide pre-push lint/typecheck scope: CI push base or whole repo (open)
- #101 — Agentic workflow: review routing, dry-runs, commit hygiene (open)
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

Sequencing notes:

- **One build:** #936 covers the setting, the local landing, the start from local `dev`, debug and ship. #937 and #938 have no work of their own.
- **#1416 lands first:** `classify` in `.bkit/core/engine/commands/workflow/runtime.ts` counts a Codex or Antigravity cloud machine as the owner's computer. A local landing there would be lost with the machine. #1416 makes the engine recognise both.
- **#981 and #1375 land first:** #981 makes `branches land` return exit `81` for a tests wait and print the command that finishes a stopped landing, and #1375 changes how a failed or paused run saves its record. This build edits the same code.
- **#849 has landed:** `syncLocalDev` and its checks are in `.bkit/core/engine/commands/workflow/local-dev.ts`, and `/bkit-ship` has 11 steps and no step that updates local `dev`.
- **#960 has landed:** `featureBase` and `defaultRange` (`.bkit/core/engine/commands/workflow/feature-base.ts`) measure a feature branch's own diff range. They stay distinct from `landingRef(mode)`.
- **#1133 is open (build-order interaction):** if #936 builds first, the `landing` setting lives in `package.json` as `bkit.workflows.landing`; if #1133 lands first, it lives in `.bkit/settings.json` as `workflows.landing`. Either way, `readBkitConfig` in `.bkit/core/engine/shared/settings.ts` is the single settings seam.
- **#1139 is open (decision recorded):** `924-local-ship-closes-done-matching-1139` gives a local ship the same tracker close as #1139 (`bkit:merged`, board lane `Done`, issue closed).
- **#715** (retire lite workflows; build `publish`) is the decision this design partly reverses for local runs. `landing` replaces its `build.publish` setting (`924-one-landing-setting-replaces-publish`).

## Acceptance Scenario

Local mode means `landing` is `"local"`, and published mode means `landing` is `"pr"`.

### Narrative

The owner sets `workflows.landing` to `"local"`, or puts `landing=local` in the prompt, and runs design, plan, build, debug and ship for a few issues in a row. Each run works in its own worktree, starts from the owner's local `dev` so it sees what landed earlier, and brings its result onto local `dev` as one commit; a build stays held on its branch until ship lands it. Nothing reaches GitHub until the owner pushes `dev` once for the batch, and that one push gets one pre-push hook run and one `dev` CI run.

### Success Criteria

1. After a local design, plan or ship run, local `dev` holds exactly one new commit with the run's code, docs and ledger rows; `origin/dev` is unchanged; the run made no `git push`, no PR call and no Actions call. A local debug in place on `dev` keeps its own commits there. A failed or paused local run pushes nothing either.
2. A local run for feature B starts from local `dev` and contains feature A's code, docs and ledger rows from A's earlier local ship, both when local `dev` is only ahead of `origin/dev` and when the two have split. One line gives the ahead and behind counts.
3. Without the setting or token, every workflow behaves as today, with two added stops: a run stops when local `dev` holds a newer version of its own design or its parent design than `origin/dev`, and a published run never pushes a branch that carries unpushed `dev` commits. Cloud and Actions runs always use `"pr"`, whatever the setting or token says.
4. A local ship sets `bkit:merged`, moves the project board lane to `Done`, closes the issue as completed immediately, and posts a "landed on local dev, not pushed" comment with a line saying the `blob/dev/...` links resolve after the owner pushes `dev`.
5. Batch push (P-4, postponed): on a batch push to `dev`, the pre-push hook refuses a push that carries code and ends on a `[skip ci]` commit and tells the owner to add an empty trigger commit (never refusing feature-branch pushes, #841); on a red `dev` CI run, `bkit-cloud.yml` maps every code-carrying `{type}({FID}):` commit landed since the last green `dev` run into one `/bkit-debug` run.

### Key Edge Cases

- Uncommitted edits in the main checkout overlap the incoming commit → the run stops before `dev` moves and names the paths; local `dev` and the edits are untouched, the worktree is kept, and a re-run lands once the owner commits or moves the edits.
- Main checkout on a branch other than `dev` → the `dev` ref moves without a checkout; the owner's branch and files stay as they are.
- `dev` checked out in another linked worktree → the run stops and names that worktree; it never moves a ref another worktree has checked out.
- Another git process holds the main checkout's `index.lock` or the lock on the `dev` ref → nothing changes, and the run waits and tries the same checked commit again.
- Two local runs land at the same moment, or the owner commits on `dev` between green checks and the move → one wins. The other finds `dev` off `DEV_AT`, rebuilds on the new `dev`, runs its checks again and lands on top. The main checkout stays clean.
- Ten tries are used up → the run stops with `dev-busy`, the worktree is kept, and a re-run lands.
- Affected tests or static checks fail on the combined result → nothing lands, the worktree is kept, and the run routes to `/bkit-debug`.
- Another run holds the machine-wide `tests` lock, or the machine load is too high → `bkit tests changed` exits `81`, and the workflow ends the turn and runs the block again, as at every other tests wait.
- The gate could not run or none is declared → the run stops with the reason and does not route to `/bkit-debug`, because no test failed.
- `bkit:gate:changed` is undeclared, or the commit only deletes files → the landing runs `bkit:gate:static-unit` whole and says so. For a deletion-only change `bkit tests changed` runs no gate and exits `0`.
- The squash of a held build no longer merges onto `dev` → nothing lands, and a re-run of `/bkit-ship` integrates the branch again.
- A crashed landing left `.worktrees/_land-{FID}` behind → the next landing for that FID removes it, as `dropLandTree` does today.
- A design or plan landing stops after `workflows close` → the run prints the `branches land` command that finishes it (`981-landed-exits-fixed-no-automatic-resume`). A ship landing stops → the next ship lands one close, with no second set of close rows.
- A branch built or designed locally and then run with `landing=pr` → a published build or debug stops while the branch still carries unpushed `dev` commits, and its message names both ways out: push `dev`, or use `landing=local`. Ship and the design and plan closes refuse too.
- Published mode, and local `dev` holds a newer version of the feature's own design or its parent design → the run stops at its worktree setup and names the file and both ways out.
- A prompt still carries the retired `publish=true` or `publish=false` token → the run stops at Step 1 before it takes the lock and names the `landing=` token to use.
- `workflows.landing` holds any other value → it resolves `"pr"`, and `bkit check` reports `bkit-landing-invalid`.
- No local `dev` exists in local mode → setup exits 7 and creates nothing.
- Held feature branches: build holds, debug fixes the held branch and pushes nothing, only ship lands it.
- A copy-and-own pre-push hook that lacks the `[skip ci]` tail guard → `bkit check` advises while `workflows.landing` is `"local"` (P-4, postponed).

### Process Sketch

- WHEN a local design or plan closes → THEN one `docs({FID}): {phase} DONE bkit [skip ci]` commit lands on local `dev`; nothing is pushed.
- WHEN a local build finishes → THEN it stays held on `feat/{FID}` and the issue says built locally, not published.
- WHEN a local debug fixes a held branch → THEN the fix is committed there and stays held for ship; WHEN it runs in place on local `dev` → THEN its commits stay on `dev` and the close push is skipped.
- WHEN a local ship runs on a held build → THEN the deferred sweep, docs update and skill prune run in the worktree, the landing runs once after them, one `{type}({FID}): {title}` commit reaches local `dev`, the clean worktree and branch are removed, and the issue is labelled `bkit:merged`, moved to `Done` and closed.
- WHEN a landing finds `dev` moved after its checks passed → THEN it rebuilds on the new `dev`, runs its checks again and lands on top.
- WHEN the owner pushes a batch to `dev` → THEN the pre-push hook and `dev` CI run once.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| One landing setting | `BuildPublish` / `buildPublish` / `invalidBuildPublish` (`.bkit/core/engine/shared/settings.ts`) | EXTEND | Replace with one `landing` value (`"pr"` \| `"local"`) that every workflow reads, and remove `build.publish`. |
| Settings conversion on upgrade | `migrateBkitLayout` and its neighbours, called by `seedCorePackageJsonScripts` (`.bkit/core/engine/install/modules/core.ts`) | EXTEND | Add one idempotent step in the same install / upgrade path. |
| Landing resolution (token, setting, runtime coercion) | `publishRoute` + `PUBLISH_TOKEN` (`.bkit/core/engine/commands/workflow/status.ts`) | EXTEND | `landingRoute` serves all five workflows; the coercion on a runtime that is not LOCAL covers cloud and Actions. |
| The saved mode | `runtime-resolved` row (`runtimeRow` in `.bkit/core/engine/commands/workflow/runtime.ts`) | EXTEND | Add `landing` and `landingSource`, and `savedLanding` to read them, so an edit of the settings in mid-run cannot flip the mode between start and close. |
| Start base per workflow | `devBase` / `worktreeBase` (`.bkit/core/engine/commands/workflow/worktrees.ts`) | EXTEND | Take the mode: local → `refs/heads/dev` always; published → today's choice. |
| Mode → ref mapping | `ORIGIN_DEV` in `.bkit/core/engine/commands/workflow/feature-base.ts` | EXTEND | `landingRef(mode)` sits beside `featureBase`, which stays as it is. |
| Unpushed-`dev` refusals | `inheritedDevCommits` / `inheritedDevRefusal` / `assertShipEligible` (`worktrees.ts`) | EXTEND | Skipped when the mode is local, because a squash onto local `dev` carries only the branch's own delta; kept in published mode, with both ways out in the message. |
| Landing loop | `pushToDev` (`.bkit/core/engine/commands/land.ts`) and its callers `landDirect`, `shipClose`, `landFailedRecord`, the roadmap mirror and `pushOwnCommits` | EXTEND | The issue forbids a second landing routine. Add `target: "remote" \| "local"`; `remote` stays today's code path. |
| Landing retries | `LAND_ATTEMPTS`, `LAND_BACKOFF_START_S`, `LAND_BACKOFF_CAP_S` (`.bkit/core/engine/shared/timeouts.ts`) and `landBackoffMs` | REUSE | The same ten tries and waits serve a moved `dev` and a busy index. |
| Pre-land checks | `checkLanding` (`land.ts`), `bkit tests changed --base= --fallback=` (`.bkit/core/engine/commands/workflow/tests-changed.ts`), `bkit:gate:changed` (`.bkit/workflows.md` § Local gate scripts) | REUSE | The landing runs the verb as it is, as a child process in the scratch checkout, and reads its exit code. |
| Concurrency | git's compare-and-swap on a ref (`git update-ref` with the old value), the per-FID workflow lock, the machine-wide `tests` lock | REUSE | Git already refuses when `dev` moved. No landing lock is added. |
| Advance local `dev` | `.bkit/core/engine/commands/workflow/local-dev.ts` (#849): the `occupied` reason, `changesInTheWay`, `editsInTheWay`, the frozen `install()`, the ahead / behind count | EXTEND | `advanceLocalDev` is a sibling export of `syncLocalDev`, which keeps its contract that it never changes the caller's exit code (`849-sync-local-dev-after-every-dev-push`). `LocalDevSync` gains `state: "unpushed"`. |
| Ship close commit | `shipClose` (`.bkit/core/engine/commands/workflow/workflows.ts`), `carryBook`, `AUTO_ROUTE_SUFFIX` (`issues.ts`) | EXTEND | The local target builds one commit: the squash of `feat/{FID}` plus the carried close book. |
| Guarded cleanup | `removeWorktree` with `notLanded` and `dirtyWork` (`worktrees.ts`) | EXTEND | `notLanded` already accepts work that is on local `dev`. `dirtyWork` compares with `origin/dev` only and takes `landingRef(mode)`. |
| `[skip ci]` tail refusal on batch push | `.bkit/templates/.husky/pre-push:235-250` and bkit's adopted `.husky/pre-push:292-307` (`bkit ci skip-token` + `bkit ci min-push` over `$PUSH_SHARED_SHAS`) | EXTEND | Already ships owner answer 6 and scopes the refusal to shared branches (`dev` / `main`), never feature branches (#841); propagate ` bkit [auto route]` in the suggested trigger-commit line in both copies when any commit in the pushed range carries it, and add batch-shape and feature-branch non-refusal tests. |
| Stale-copy warning | Preflight advisories in `.bkit/core/engine/checks/before/repo.ts:90-122` (beside `bkit-build-publish-remote` at `:103`) | EXTEND | New `PreflightFinding`s, while `workflows.landing` is `"local"`: one when the installed `.husky/pre-push` lacks the skip-token tail guard, one when the installed `.github/workflows/bkit-cloud.yml` lacks the range read (copy-and-own files are never rewritten). |
| Batch FID mapping | `bkit fids parse` (`--prompt-file`, `--marker`, `--branch`; `fids.ts:723-736`) and the `dev` arm of `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml:83-121, 536-622` (the two `dev` arms are identical on `c12808aa7`; only the template's `{{CLOUD_RUNNER}}` / `{{NODE_VERSION}}` placeholder lines differ) | EXTEND | Add `--range=A..B` emitting `{ fids, overCap }` aggregated per FID (`issueId`, `code`, `autoRoute`, latest code-carrying `sha`/`subject`, ordered oldest-first by each entry's representative commit), constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`; `.agents/rules.md` § Workflow bash blocks puts parsing in a `bkit` verb, not YAML bash. Admit failed `dev` runs through `concurrency.group` (`:87`) and `context.if` (`:119`) into `context`, check live `bkit_gate` on each `code && autoRoute` FID's `issueId`, keep the last live-gated `code && autoRoute` entry in `fids` as single primary `ARG` (`:682`), and forward all `code` FIDs in a separate guarded `batch_fids` output through all three router jobs (`run`, `opencode`, `codex`) into `/bkit-auto` → `/bkit-debug` (Answer 3; CI sign-off given in Answer 5). Land the YAML edit in both copies. |
| Tracker state after a local ship | `issue-update-merged` marker block; build's "built locally, not published" comment; #1139 | EXTEND | The same close as a published ship, plus the "landed on local dev, not pushed" comment and the links line. |
| No-push guarantee in tests | `ship-invariants.test.ts`, `skip-ci-subject-audit.test.ts`, `runtime-prose-audit.test.ts` (`.bkit/core/engine/audits/workflows/`) | EXTEND | Add local-mode cases: no `git push` / `prs` / `runs dispatch` reachable in local branches, and no skip token in ship's landing subject or body. |

## Architecture

**Shape:** local mode is a different delivery for the same five workflows, not a second implementation of any of them. One value, the run's saved landing mode, is resolved once and read by one engine seam. Published mode (the default) keeps today's landing code path.

**Components and boundaries:**

1. **Landing resolver** (`landingRoute` in `status.ts`, the setting in `shared/settings.ts`). Precedence: the run's saved mode; else a `landing=pr|local` token in the session prompt file; else the one `landing` setting, read through `readBkitConfig`; else `"pr"`. On a runtime that is not LOCAL, `"local"` resolves `"pr"` with a warning and the source `coerced`; a `coerced` mode does not count when the run resumes on the owner's computer. `/bkit-auto` passes a given token through to the workflow it delegates to. The token is read only from the session prompt file, never from issue, PR or comment text (`docs/security.md` § Untrusted Content & Prompt Injection). `bkit locks acquire` refuses a retired `publish=` token before it takes the lock and names its replacement (`936-retired-publish-token-stops-before-the-lock`).
2. **Saved mode** (`runtime-resolved` row). `bkit worktrees setup` resolves the mode and prints it, the row then holds `landing` and `landingSource`, and every later command reads that row (`936-landing-mode-resolved-once-in-worktree-setup`). On resume the saved value wins, with one warning that names both values when they differ.
3. **`landingRef(mode)`** returns `dev` for local and `origin/dev` for published. The start base, the `dirtyWork` cleanup check, the close verification gate (`steps gate --ref=`), the check whether a close already landed, and the later readers of the start point (`tests base`, `branches sync --merge-docs`, `branches anchor-read --against-dev-base`) use it. `featureBase` answers a different question, where a branch's own diff starts, and stays as it is (`936-landingref-beside-featurebase`).
4. **Start base** (`worktreeBase` / `devBase`). In local mode every workflow that creates a branch cuts it from `refs/heads/dev`, also after a split, and `setup` prints one line with the ahead and behind counts. Local mode skips the design / plan exit 7, `assertShipEligible`, and the "push `dev` before the feature PR" lines. In published mode, `setup` stops on a newer local design, and on a build or debug whose branch was last used in local mode and still carries unpushed `dev` commits.
5. **Landing seam** (`pushToDev` with `target`). Shared parts: `dropLandTree`, `withoutHooks`, the caller's `build(dir)` callback, `prepareLandInputs`, the "checkout unchanged" assertions, the attempt loop and its backoff. Only where the scratch checkout starts and how it finishes differ:
   - `target: "remote"`: today (fetch, base `origin/dev`, `bkit:gate:min` or `requiredPushGate`, `git push origin HEAD:dev`, retry on `moved`).
   - `target: "local"`: base `DEV_AT` = local `dev`, the affected checks on the combined result, then `advanceLocalDev(NEW, DEV_AT)` (Components / Flows, Local landing). No `push` argv is reachable, and it returns `LocalLand` (Data Model), never `DevPush`.
   - **Landing invariant in `land.ts`'s header, per target:** "On `target: 'remote'`, the main checkout's branch, index and edits are never touched. On `target: 'local'`, the only write to the main checkout is `advanceLocalDev`, done last: it moves `dev` from the checked base to the checked commit, and refuses when an edit is in the way."
   - **Why the advance runs inside `pushToDev`, unlike #849's sync:** a moved `dev` means the commit must be rebuilt and checked again, and that retry is the shared attempt loop. On the local target the advance is the landing itself, so a failed advance means nothing landed.
6. **`advanceLocalDev(NEW, DEV_AT)`** (`local-dev.ts`). The only write to the owner's `dev`, done inside `withoutHooks`:
   - `dev` checked out in another linked worktree (#849's `occupied` detection) → `blocked`, naming that worktree. The check is required, because `git update-ref` moves a `dev` checked out elsewhere without refusing.
   - `dev` not checked out anywhere → `git update-ref refs/heads/dev NEW DEV_AT`.
   - Main checkout on `dev` → **take the ref first, then the files:**
     1. Run #849's `changesInTheWay` and `editsInTheWay`. A hit → `blocked`, naming the paths.
     2. Open `git update-ref --stdin` and send `start`, `update refs/heads/dev NEW DEV_AT` and `prepare`. Git now holds the lock on `dev` and has verified that it is still at `DEV_AT`.
     3. Run `git read-tree -m -u DEV_AT NEW`, which updates the index and the files and refuses when a local change is in the way.
     4. Send `commit`. If step 3 failed, send `abort`.
   - **A refusal is classified from git state, never from git's text** (`849-blocked-reasons-from-git-state`): `dev` is off `DEV_AT` → `moved`; a file is in the way → `blocked`; else → `busy`, because another git process held the index or the ref for a moment.
   - **Why `git merge --ff-only` is not used here:** it writes the files before it checks the ref. In a probe with two landings at once, one landing always won, but 5 of 60 rounds left the loser's files staged in the main checkout. The ref-first order left 0 of 60 dirty (git 2.56.0).
   - **Why step 1 stays:** `read-tree` overwrites an ignored file on a path that `NEW` adds.
   - `advanced` with the main checkout on `dev` → #849's frozen install runs. An install failure keeps the landing and exit 0, and the `localDev` line names the command to re-run (`849-close-exit-0-on-install-failure`).
7. **No landing lock.** The compare-and-swap from `DEV_AT` is the only guard between landings:
   - `moved` → drop the scratch checkout, rebuild on the new `dev` and run the checks again.
   - `busy` → keep the scratch checkout, wait, and advance the same checked commit again. `dev` is still at `DEV_AT`, so the checks still hold.
   - Both count against `LAND_ATTEMPTS` with the existing backoff.
   - The machine-wide `tests` lock and `acquirePublicationLock` (`locks.ts`) stay as they are.
8. **Callers on the local target:** `landDirect` (design / plan close), `shipClose` (ship close), `landFailedRecord` (the record of a failed ship or a failed run in place) and the roadmap mirror. `pushOwnCommits` (debug in place on `dev`) is not called in local mode, because the run's commits are already on local `dev`. No caller opens a PR on a stop:
   - `landDirect` and `shipClose` → stop with a non-zero exit, worktree kept, and print the stop line. Exit `81` passes through, and the workflow runs the block again.
   - `landFailedRecord` and the roadmap mirror → print the stop line as a warning, leave the record in the run's worktree, and keep the caller's exit code.
   - Every local-target verb emits #849's `LocalDevSync` with `state: "unpushed"` and the line "Your work landed on local dev ({NEW}), not pushed. Local dev is {ahead} ahead of origin/dev; push dev to publish."
9. **Record of a failed or paused run:** a local design, plan, build or debug on a feature branch keeps its record in the worktree and pushes nothing. This covers the Stop answer of `/bkit-debug`, which hands over with `--push`. In published mode, a design or plan whose branch carries unpushed `dev` commits pushes nothing either.
10. **Workflow sources** (`.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md`). They branch on the landing mode only where delivery differs: the start line, the branch pushes, the close, and ship's PR / CI / merge steps. Every git decision stays in `bkit` verbs, so the sources carry flags, not git commands.
11. **Batch push support (P-4, postponed):** the existing pre-push `[skip ci]` tail guard scoped to `dev` / `main` only (never feature-branch pushes, #841), propagating ` bkit [auto route]` onto its suggested trigger-commit line whenever any commit in the pushed range carries it (in both `.bkit/templates/.husky/pre-push` and `.husky/pre-push`); `bkit check` advisories for a pre-push hook that lacks the guard and for a `bkit-cloud.yml` that lacks the range read; `bkit fids parse --range` emitting `{ fids, overCap }` aggregated per FID (`issueId`, `code`, `autoRoute`, latest code-carrying `sha`/`subject`, ordered oldest-first by representative commit) constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`; and the `dev` arm of `bkit-cloud.yml`, where `concurrency.group` (`:87`) and `context.if` (`:119`) admit failed `dev` runs (`head_branch == 'dev' && conclusion == 'failure'`) while keeping green `dev` and non-auto `feat/**` runs at zero runner minutes, `context` reads the range since the last green `dev` run, checks live `bkit_gate` on each `code && autoRoute` FID's `issueId`, keeps the last live-gated `code && autoRoute` entry in `fids` as the single primary `ARG` (`:682`), and forwards all `code` FIDs in a separate guarded `batch_fids` output through all three router jobs (`run`, `opencode`, `codex`) into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}`; owner CI sign-off given on 2026-11-14, Answer 5). A consumer's older copy falls back to the head-commit parse and does nothing after a trigger commit, which is why it gets the advisory.

**Integration points:** `package.json` `bkit.workflows.*` (or `.bkit/settings.json` `workflows.*` once #1133 lands), `status.jsonl` rows (saved mode, outcome), the main checkout's `dev` ref, index and files (advance), the tracker (labels, board lane `Done`, issue close, comments), the copy-and-own `.husky/pre-push`, and `bkit-cloud.yml`.

**Host parity:** the engine is host-independent, and the workflow sources render to every host's mirror through `bkit upgrade`, so Claude Code, Cursor, OpenCode, Codex and Antigravity get the same behaviour. No host-specific setting or hook is added.

**Non-goals:** pushing `dev` (the owner does it), a bkit batch-push command (`715-no-batch-publish-verb`, a deliberate non-goal), first-come-first-served order between landings, a tool that reconciles an existing split (`849-local-dev-recovery-tool`), and any change to how published mode lands.

**Plan split:**

- **P-1 (#936): Land every workflow on local `dev`.** One build in this order: the landing itself, then design and plan starting from local `dev` and closing there, then debug without a push, then ship. It waits on #1416, #981 and #1375.
- **P-4 (#939, #1389): Batch push.** Postponed to Future Releases (`924-batch-push-support-postponed`): the owner pushes `dev` by hand, and local mode is complete without P-4. Requires P-1.

## Data Model

No database. The data is configuration, run rows and git refs.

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
| `landing` | `"pr"` \| `"local"` | The saved mode of the run. |
| `landingSource` | `"token"` \| `"setting"` \| `"coerced"` | Where the mode came from. An unset setting counts as `"setting"`. |

A run with no `landing` field resolves the token and the setting live. If its prompt carries a `publish=` token, it stops and is resumed with the matching `landing=` token.

**`close-transport` row:** `shape` gains `unpushed` (landed on local `dev`, not pushed) beside `local` (direct push to `origin/dev`), `pr` and `push`. The new value cannot be `local`, because `local` already means "pushed directly" in every existing reader.

**`LocalDevSync` (`local-dev.ts`):** `state` gains `"unpushed"`, emitted by every local-target landing with the local `NEW` sha and the `ahead` count against `origin/dev`.

**`LocalLand`** (the local target's result):

<!-- prettier-ignore -->
| Kind | Reason | Covers | Run's response |
| --- | --- | --- | --- |
| `advanced` | none | `NEW`, `attempts` | Land; `close-transport` `shape: unpushed`; `localDev` `state: "unpushed"`. |
| `wait` | none | `bkit tests changed` exit `81`: the `tests` lock is held or the machine load is too high | Exit `81`; the workflow ends the turn and runs the block again. |
| `stopped` | `checks-red` | exit `1`, `verdict: FAIL` | Worktree kept; route to `/bkit-debug`. |
| `stopped` | `checks-not-run` | exit `3` (no gate declared) or `4` (the gate could not run, or the `tests` lock refused it or hit its hold limit) | Worktree kept; fix the named cause, then run again. No `/bkit-debug`, because no test failed. |
| `stopped` | `dev-blocked` | the worktree that has `dev` checked out, or the paths of the edits in the way | Worktree kept; the owner frees the worktree, or commits or moves the edits. |
| `stopped` | `dev-busy` | `LAND_ATTEMPTS` used up by a moved `dev` or a busy index, or the branch no longer merges onto `dev` (the paths are named) | Worktree kept; run the same workflow again. |

**`landing` log line** (local target, success): `FID`, `DEV_AT`, `NEW`, the gate script, its exit, the changed-file count and `attempts`. A wrong base shows as a file count far above the run's diff, and `DEV_AT` is the sha the owner reverts to by hand if a bad landing must be undone. `NEW` is the local sha; a `git pull --rebase origin dev` before the batch push changes it, so the FID in the subject finds the landing afterwards.

**Stop line** (local target, every stop): one stderr line with the owning verb's prefix (`[bkit-branches]` for `branches land`, `[bkit-workflows]` for ship's close, per `docs/observability.md`), carrying `FID`, `DEV_AT`, the reason and its detail.

**`outcome` row** (`.bkit/stats.jsonl`): `publish?` is written for all five workflows and keeps its meaning: `true` for `"pr"`, `false` for `"local"`. `ending` is `held` for a local build and `done` for a local design, plan, ship or debug. A stopped local landing adds `landingStop: { reason }`.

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
| ship close | 1 | `{type}({FID}): {title}` (plus ` bkit [auto route]` when the re-read issue labels hold `bkit:auto`, matching published `bkit prs merge --label`); no skip token in the subject, empty body |
| Failure Path record of ship, or of a run in place on `dev` | 1 | `chore({FID}): {phase} FAILED bkit [skip ci]` (as today) |
| debug in place on `dev` | the run's own commits | as today |
| build, and debug on a held branch | 0 | held on `feat/{FID}` |

**`docs/decisions.jsonl` row to record when WS-8 lands:** `924-local-runs-land-on-local-dev`, summary "Local runs may land on local `dev` without a PR or CI; the check moves to the owner's push". It partly reverses #715 for local runs and cites `docs/knowledge.jsonl` KN-11 and `.bkit/templates/.husky/pre-push` as evidence that GitHub reads a push's skip token from its head commit only.

## Components / Flows

**Local landing (one routine for every local close, inside `pushToDev`):**

1. Drop any stale `.worktrees/_land-{FID}` (`dropLandTree`). The per-FID workflow lock rules out another live run for this FID.
2. `DEV_AT` = local `dev`; add `.worktrees/_land-{FID}` detached at `DEV_AT`, hooks off.
3. The caller builds one commit (`NEW`) there. A squash that conflicts → `dev-busy` with the paths.
4. Check the combined result. The checkout must be clean and unchanged before and after:
   - Only bookkeeping paths changed (`minPushOutside`) → `bkit:gate:min`.
   - Else → run `bkit tests changed --base={DEV_AT} --fallback=bkit:gate:static-unit` in the scratch checkout. It takes and releases the machine-wide `tests` lock itself.
   - Files outside bookkeeping were only deleted → run `bkit:gate:static-unit` whole.
   - Map the exit: `0` → step 5; `1` → `checks-red`; `3` or `4` → `checks-not-run`; `81` → `wait`.
5. `advanceLocalDev(NEW, DEV_AT)`:
   - `advanced` → step 6.
   - `moved` → back off, then step 1.
   - `busy` → back off, then step 5 with the same commit.
   - `blocked` → `dev-blocked`.
   - The tries of `moved` and `busy` together reach `LAND_ATTEMPTS` → `dev-busy`.
6. If the main checkout is on `dev`, run #849's frozen install. Drop the scratch checkout, log the `landing` line, write `close-transport` `shape: unpushed` and emit `localDev` with `state: "unpushed"`.

Every stop prints its stop line and writes its reason on the `outcome` row.

**`/bkit-design` and `/bkit-plan` (local):** Step 2 cuts from local `dev`, prints the ahead / behind line and skips exit 7; the phase steps are unchanged; the summary step skips its branch push; the close runs `landDirect` on the local target. `buildClose` keeps its doc-only check, which stays valid because the base already holds every earlier local landing. The close gate reads `--ref=dev`, and the tracker comment adds the "landed on local dev, not pushed" line and the links line. A plan run reads a locally landed design because its worktree starts from local `dev`.

**`/bkit-build` (local):** the behaviour of `publish=false`: held on `feat/{FID}`, no push, no PR, `ending: held`. Only the base changes (local `dev` always), and the "push `dev` first" narration goes.

**`/bkit-debug` (local):**

- On a held `feat/{FID}`: the fix is committed on the branch; the pushes of Step 9, Step 10 and the close, the CI wait and the PR creation are skipped; the branch stays held for ship. Verification is the run's local tests step, also when the run started from a failed CI run.
- In place on local `dev`: the run's commits stay on `dev` without squashing; `pushOwnCommits` is not called; the close reports "committed on local dev, not pushed" with the local commit count and the ahead count.

**`/bkit-ship` (local, on a held build):**

- `Step 1 — Start Workflow` and `Step 2 — Verify PR`: setup cuts or resumes on local `dev` and skips `assertShipEligible`; the PR lookup, the PR creation and every branch push are skipped. Step 2 writes the landing title to `{SESSION_DIR}/pr-title.txt`, as it does when no PR exists.
- List and Defer Assumed Items: unchanged.
- `Step 3 — Base Check` and `Step 4 — Integrate`: against local `dev`; a code conflict goes to `@bkit-ship-conflict-resolve` as today.
- `Step 5 — Deferred Sweep`, `Step 6 — Update Docs & Summary`, `Step 7 — Prune Skills`: unchanged, in the worktree.
- `Step 8 — Commit + Push Bookkeeping`: the same `--scope=pr` commit on the branch, no push.
- `Step 9 — Re-validate` and `Step 10 — Merge Gate + Merge PR`: skipped, which leaves `Merge Question` unreachable. The checks in the landing replace CI for this run; a red check routes to `/bkit-debug` on the held branch.
- `Step 11 — Close Workflow`: re-read the issue's tracker labels (`--label`). `shipClose` on the local target calls the landing once. Its one commit is `git merge --squash feat/{FID}` (no `-X ours`) plus `carryBook` of the close rows, with the subject `{type}({FID}): {title}` and an empty body, so no `[skip ci]` from the branch's commits rides into the message. Guarded cleanup compares against local `dev`. The tracker sets `bkit:merged`, moves the board lane to `Done`, closes the issue as completed and posts the "landed on local dev, not pushed" comment plus the links line.

**`/bkit-auto` (local):** passes a `landing=` token through to the workflow it starts; with nothing pushed, the `bkit-cloud.yml` auto-route starts nothing until the owner pushes.

**Owner's batch push:** `git push origin dev` → `.husky/pre-push` runs the full gates once; a code-carrying push to `dev` (or `main`, never a feature branch, #841) whose last commit has a skip token is refused with the empty-trigger-commit line (appending ` bkit [auto route]` to the suggested `chore: trigger CI` subject when any commit in the pushed range carries `bkit [auto route]`); `dev` CI runs once. On green `dev` CI, `bkit-cloud.yml` routes to `skip-${{ github.run_id }}` (`:90`) and skips `context` at zero runner minutes (as today). On red `dev` CI (`head_branch == 'dev' && conclusion == 'failure'`), `bkit-cloud.yml` admits the run through `concurrency.group` (`:87`) and `context.if` (`:119`) without requiring `bkit [auto route]` on the single head commit alone; `context`'s `dev` arm (`PHASE=debug`) finds the `headSha` of the most recent green (`conclusion == "success"`) `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`, runs `bkit fids parse --range=$LAST_GREEN..$HEAD_SHA --json` (`{ fids, overCap }`, ordered oldest-first by each entry's representative commit), stops with a `::notice` if `overCap == true`, filters to `code == true`, checks `bkit_gate "$ISSUE"` (`:449-534`) on each `code && autoRoute` FID's resolved `issueId` to confirm at least one still carries `bkit:auto` (live kill switch — no-op exit if none passes), selects the last live-gated `code && autoRoute` entry in `fids` (the newest by latest code-carrying commit) as the single primary `ARG` (keeping `bkit-cloud.yml:682`, `bkit_dev_dispatch_guard` at `:375, 621`, `bkit-auto.md:123, 166`, and `runs.ts:2997` single-FID safe), and passes the full comma-separated list of all `code` FIDs in `$LAST_GREEN..$HEAD_SHA` via a separate guarded `batch_fids` output (validated by `^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) through all three router jobs (`run` `:749`, `opencode` `:829-833` via `env:`, `codex` `:916`) into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}` so `namedFid` at `fids.ts:446-447` still resolves primary `{FID}`) so **one `/bkit-debug` run covers every code-carrying feature landed since the last green `dev` run** (Answer 3; if too many fail for one turn budget, the run hits its turn limit and the owner either raises the limit or runs debug again). No previous green run, an unreachable base or `overCap == true` → no-op with a summary row and a `::notice` annotation saying no batch mapping ran and why, so the owner sees it on the run page.

**Docs in the same change:** `.bkit/workflows.md` § Common Workflow Anatomy (what each mode starts from), **Landing resolution** (renamed from **Publish resolution**, for every workflow), § `/bkit-ship` and § `/bkit-debug` (local routing) and § Retry / timeout / iteration constants (the landing tries also cover a busy index); `.bkit/cli.md` (flags); `docs/architecture.md` (landing topology); `docs/observability.md` (the log and stop lines); `docs/migrations.md` (the conversion). Workflow sentence edits go through `pnpm instructions:show` first.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| **One build for the whole of local mode (owner, 2027-01-01):** #936 covers the landing, the start from local `dev`, debug and ship | Three builds (#936, #937, #938) | Each part alone needed guards that only held back the unfinished rest, such as a stop for local debug and ship. Given up: reviewing the setting apart from the landing. |
| **No landing lock (owner, 2027-01-01):** git's compare-and-swap from `DEV_AT` refuses a moved `dev`, and the landing rebuilds, retests and retries within `LAND_ATTEMPTS` | A repo-wide landing lock with an arrival-order queue and a hold limit (overturned owner answer of 2026-11-14) | The compare-and-swap is needed in any case, because the owner's own `git commit` ignores a bkit lock. Given up: landings are not first come, first served. |
| A busy index or ref leads to a retry of the same checked commit | Stop with an error; rebuild and retest as for a moved `dev` | Git changes nothing when it finds `index.lock` held, and `dev` is still at `DEV_AT`, so the checks still hold. |
| With the main checkout on `dev`, `advanceLocalDev` prepares the ref update first, then updates index and files with `read-tree -m -u`, then commits the ref | `git merge --ff-only` after asserting `HEAD` = `DEV_AT`; `git fetch . NEW:refs/heads/dev` | `merge --ff-only` writes the files before it checks the ref, so without a lock the loser of two landings can leave its files staged in the owner's checkout (5 of 60 probe rounds, against 0 of 60). `fetch .` checks fast-forward against whatever `dev` is now, so it can land an untested combination (#842). |
| `advanceLocalDev` is a sibling export of `syncLocalDev` in `local-dev.ts` | Change `syncLocalDev`; a separate module | `syncLocalDev` must never change the caller's exit code (`849-sync-local-dev-after-every-dev-push`). A separate module would duplicate #849's `occupied` and in-the-way checks. |
| One landing loop with a `target` (`remote` \| `local`) inside `pushToDev` | Local `dev` as the push remote (`git push . HEAD:dev`); prompt-level git in each close; a private queue ref; a two-phase landing journal | The issue forbids a second landing routine, and #715's recorded reason for retiring lite workflows is drift between two implementations. |
| The local target returns its own `LocalLand` union, never `DevPush` | Reuse `DevPush` and test that `refused` never occurs | Every caller maps `DevPush`'s `refused` to a PR fallback; a separate union makes "no PR in local mode" a compile-time fact. |
| Four stop reasons, one per next action | One reason per cause | The detail on the stop line names the cause. A reader needs the reason only to choose what to do next. |
| Call `bkit tests changed` as it is, in the scratch checkout | Pull its gate selection out and run it in process; `requiredPushGate`; no checks | The verb already prints a verdict and separate exit codes for red, not run and wait. Basing on `DEV_AT` keeps the cost per landing flat as the batch grows. |
| Save the mode in the `runtime-resolved` row, resolved in `bkit worktrees setup` | `workflow-started` row; keep reading settings live | `publishRoute` reads the config on every call, so an edit in mid-run could start a worktree from local `dev` and then push the close to `origin/dev`. |
| **One `landing` setting for all five workflows (`924-one-landing-setting-replaces-publish`):** `workflows.landing` is `"pr"` or `"local"`, a `landing=` token overrides it for one run, and `build.publish` is removed | One `publish.local` / `publish.remote` pair per workflow; `publish: "remote" \| "local"` | Owner decision. `"pr"` and `"local"` name only the landing, one value rules out mixed defaults, and no key is left that accepts a single value. It reverses the rejection of `pr` / `local` in `715-build-publish-setting`. |
| Convert the old setting on install and upgrade, with `publish.local: false` → `"local"` | No conversion; `false` → `"pr"` | Owner-approved. Without it a repo that holds its builds would start pushing them. `"local"` fits because #715 recommends `false` for landing several small local builds together. |
| A retired `publish=` token stops the run at Step 1 | Read it as the matching `landing=` value; ignore it | The engine reads only the current shape (`.agents/rules.md` § bkit migrations), and ignoring `publish=false` would push work the owner asked to hold. |
| This repo keeps `"pr"` until P-1 has landed, and consumers get all of it in one release | Release a part | One setting switches all five workflows. |
| Local mode starts every created branch from local `dev`, prints one line with the counts, and skips the unpushed-`dev` refusals and narration (`936-local-mode-starts-from-local-dev`) | Keep the `origin/dev` fallback on a split; refuse on a split | Owner decision. A squash onto local `dev` carries only the branch's own delta, so the refusals guard nothing in local mode. |
| Published mode keeps the refusal of a branch that carries unpushed `dev` work, and stops on a newer local design (`936-published-mode-stops-on-a-newer-local-design`) | Drop the refusal; only warn | A published PR from such a branch would publish the batch's other features unreviewed, and a plan from the old design is wasted work. |
| No test that fails on each new mention of `origin/dev` (`936-origin-dev-mention-test-left-out`) | The test with a list of allowed files | Owner decision. Tests that run real branches in both modes cover the behaviour. |
| `dev` checked out in another linked worktree → stop and name it | Move the ref anyway | `update-ref` would move the ref under that worktree, which then shows the landing as reverted uncommitted edits. |
| **Ship's local close is one commit (owner, 2026-11-14):** squash of `feat/{FID}` plus the carried close book; no skip token, empty body | Keep a separate `docs({FID}): ship DONE bkit [skip ci]` commit | A batch that ends on a ship is pushable without a trigger commit. |
| **Debug in place on local `dev` keeps its own commits (owner, 2026-11-14)** | Squash them after the fact; route debug-on-`dev` through a scratch branch | Squashing commits already on `dev` requires a reset, which the constraints forbid. |
| **`LocalDevSync` `state: "unpushed"` (owner, 2026-11-14)** | A separate local-target report shape | One report shape (`localDev`) across every landing. |
| **A local ship closes as Done (`924-local-ship-closes-done-matching-1139`)** | Leave local-shipped issues open in `In review` until `dev` is pushed | Owner decision. `bkit:merged` and `Done` mean the same for local and published ships. |
| **Red batch debug (2026-11-14 Answer 3):** one `/bkit-debug` run covers every code-carrying feature landed since the last green `dev` run | One `/bkit-debug` per FID; newest code-carrying FID only (Option B); comment only | Owner Answer 3 chose one `/bkit-debug` over the full range since the last green `dev` run (not only the latest push and not only the newest FID). If too many features fail in one run, it hits its turn limit and the owner raises the limit or re-runs debug. |
| **Moved `origin/dev` runbook (2026-11-14 Answer 4):** document `git pull --rebase origin dev` plus ledger-conflict handling (#69) in `docs/deployments.md` | Document `--no-rebase`; document both with no default | Owner Answer 4 confirmed Option A. Keeps `dev` history linear; telemetry joins on worktree shas, not landing shas; #69 conflict guidance prevents ledger rebase traps. |
| **CI sign-off (2026-11-14 Answer 5):** P-4 may edit `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml` | Hold YAML edits for a later approval | Owner gave explicit `.agents/rules.md` § CI edits sign-off on 2026-11-14. |
| Pre-push batch-shape `[skip ci]` refusal applies only to pushes of `dev` (and `main`), never feature branches (#841) | Apply to all branches | Workflows routinely push `[skip ci]` code heads on `feat/*` branches mid-run (#841). |
| Batch push maps only code-carrying FIDs | Every `{type}({FID}):` commit in the range | Design and plan landings in the same range carry `[skip ci]` and no code, so they cannot have broken CI. |
| Stale-copy advisories in `bkit check` (`checks/before/repo.ts`, beside `bkit-landing-invalid`) when `workflows.landing` is `"local"` and `.husky/pre-push` lacks the skip-token tail guard, or `bkit-cloud.yml` lacks the range read | Rely on the files as shipped | bkit is public and both files are copy-and-own; without the advisory a consumer's older hook silently lets a batch skip CI, and an older `bkit-cloud.yml` silently maps nothing after a trigger commit. The advisory text carries the fix inline (`.agents/rules.md` § Advisories self-contained). |
| Batch FID mapping, `bkit [auto route]` gate, and single-FID `ARG` + `batch_fids` handoff: `bkit fids parse --range` emits `{ fids: [{ fid, issueId, sha, subject, code, autoRoute }], overCap }` (`ctx.emit`), constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`, aggregated per FID across `A..B` (`code = true` if any commit lacks `SKIP_CI_TOKEN`, `autoRoute = true` if any code commit carries `bkit [auto route]`, `sha`/`subject` from the latest code commit) and ordered oldest-first by each entry's representative commit; local ship appends ` bkit [auto route]` on `bkit:auto`; `.husky/pre-push` propagates ` bkit [auto route]` onto its suggested trigger commit when any commit in the pushed range carries it; `bkit-cloud.yml` admits failed `dev` runs (`:87`, `:119`), checks `bkit_gate` on each `code && autoRoute` FID's `issueId`, sets `ARG` to the last live-gated `code && autoRoute` entry in `fids` (keeping `:682`, `bkit_dev_dispatch_guard`, `bkit-auto.md` and `runs.ts:2997` single-FID safe), and forwards all `code` FIDs via a separate guarded `batch_fids` (`^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) output across `run`, `opencode` (`env:`) and `codex` into `/bkit-auto` → `/bkit-debug` (appended after primary `{FID} {REF}`); base = `headSha` of the most recent successful `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`; no base or `overCap == true` → no-op with summary row and `::notice` | First-wins or last-wins deduplication; first-appearance ordering; including `FID_PATTERNS.none` (`SLUG`) when `tracker === "none"`; passing multiple FIDs in `ARG` (weakening `:682`); requiring `bkit [auto route]` only on `head_commit.message` for failed `dev` runs; a `Bkit-Fids:` trailer; `.[0].headSha` | First-wins drops a FID when `design DONE [skip ci]` precedes `feat(FID): …` in the same batch, last-wins breaks on trailing `FAILED [skip ci]` or non-auto commits, and ordering by first appearance prevents YAML from picking the newest code-carrying FID without re-walking git. `FID_PATTERNS.none` (`fids.ts:51`) is the unrestricted slug regex that admits topics like `chore(deps):` or bare numbers like `fix(924):` (which misroute `runs.ts:2995` to PR lookup). Downstream single-FID guards (`bkit-cloud.yml:682`, `bkit_dev_dispatch_guard`, `bkit-auto.md:123, 166`, `runs.ts:2997`) reject multi-FID `ARG`, so a single primary `ARG` plus a separate guarded `batch_fids` output (appended after `{FID} {REF}` so `namedFid` at `fids.ts:446-447` keeps primary `{FID}` first) preserves every existing guard while giving `/bkit-debug` the full range since the last green `dev` run (Answer 3). |
| No `docs/deferrals.jsonl` row for the batch-push command | Re-append `715-no-batch-publish-verb` | That row is `CLOSED` with the owner's sign-off as a deliberate non-goal, not deferred work; re-appending it would misstate the owner's decision. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| One landing loop with a `target` (`remote` \| `local`), a saved mode, `landingRef`, and a compare-and-swap advance with rebuild and retest | KEPT | The selected approach. It reuses the loop, `checkLanding`, `buildClose`, `carryBook`, the runtime coercion and the existing retry limits. |
| The same with a repo-wide landing lock, queue and hold limit | REJECTED | The compare-and-swap already protects `dev`. The lock adds lock files, dead-holder recovery, two wait limits and two stop reasons, and buys only the order of landings. |
| Local `dev` as the push remote, `git push . HEAD:dev` | REJECTED | `updateInstead` refuses any dirty main checkout; without it a checked-out `dev` is refused with text the loop reads as a server refusal and routes to a PR. |
| Prompt-level local close in each workflow, engine untouched | REJECTED | A second landing routine in five copies, with the riskiest operation (moving the owner's `dev`) in the least testable place. |
| Private queue ref published on demand | REJECTED | A batch-push command in all but name, which #715 turned down; `git push origin dev` would push nothing until an extra step runs. |
| Two-phase landing with a durable journal and a FID trailer | REJECTED | A second state store beside `status.jsonl`, `.bkit/issues.jsonl` and git, and close to a second landing routine. |

## Trade-offs Accepted

- **One build over three.** Gain: no temporary guards, one plan, one review. Sacrifice: the setting is not reviewed apart from the landing, and the build is large.
- **No landing lock.** Gain: fewer moving parts, and nothing that can hang or need recovery. Sacrifice: landings are not first come, first served, and a run that loses repeatedly repeats its checks up to ten times.
- **One seam with a target over a separate local path.** Gain: one loop to test, no drift between two implementations. Sacrifice: the mode threads through the callers and every place that decides between `dev` and `origin/dev`.
- **Saved mode over live config.** Gain: start base and close always agree. Sacrifice: an owner who edits settings in mid-run must start a new run to change the mode.
- **Affected checks over the full push gate.** Gain: landings stay fast, so batching pays. Sacrifice: integration tiers wait for the owner's pre-push run; a red there surfaces at batch time, further from its cause.
- **One ship commit with no skip token and empty body.** Gain: a batch that ends on a ship never needs a trigger commit. Sacrifice: ship's per-step history is not on `dev`; the run log carries it inside the same commit.
- **Debug in place keeps its commits.** Gain: no reset on `dev`. Sacrifice: that one path lands several commits.
- **One `/bkit-debug` over the full range since the last green `dev` run (Answer 3).** Gain: one fixer session with full visibility of every candidate feature across one or more red pushes, no conflicting parallel debug runs. Sacrifice: a very large broken batch can exhaust the debug turn budget, requiring the owner to raise the turn limit or run debug again.
- **Uniform `Done` + closed issue on local ship.** Gain: the same tracker state for local and published ships. Sacrifice: the tracker shows the issue closed while its commit sits unpushed on one machine; mitigated by the "landed on local dev, not pushed" comment and the ahead count at every start.
- **Range read in CI over a trailer.** Gain: the copy-and-own hook stays out of the CI contract. Sacrifice: a first push, a force-push or a missing green run leaves no reliable base, and the follow-up then no-ops with a `::notice` for that batch.

## Risks & Open Questions

`Verdict` is `CONCERNS` for two reasons: the ref-first move is proven by throwaway probes only, and no design review has read the combined scope.

- **The ref-first move:** the plan turns the probes into tests: two landings at once, a held `index.lock`, a held ref lock, a staged change, an untracked and an ignored file in the way. A crash between `read-tree` and `commit` leaves `NEW`'s files staged while `dev` has not moved. The next landing then stops with `dev-blocked` and names the paths, and the owner discards them.
- **`git update-ref --stdin` transactions:** the verbs `start`, `prepare`, `commit` and `abort` need a recent git. The plan checks the lowest git version that bkit supports.
- **Protected files:** `936-sensitive-file-list-approved` covers only the files that the earlier plan of #936 lists. The plan lists the further files, such as `land.ts`, `local-dev.ts` and the parts of ship and debug, and the owner approves them before the build.
- **A stop after the close rows are written:** `shipClose` calls `closeWorkflow` before it lands, each call appends a new set of close rows, and a local landing can stop on red checks or exit `81`. Recommended: on the local target, write the close rows in the scratch checkout as part of `build`, so a stopped landing leaves no closed run in the worktree. The plan checks that `closeWorkflow` can run there.
- **A branch that already has an open PR, shipped with `landing=local`:** the run makes no PR call, so the PR and the remote branch stay open. The plan decides whether ship stops or names the PR in its comment.
- **Many `moved` retries:** with two or more test slots (#921), parallel landings routinely lose the compare-and-swap and check again. The mandatory test moves `dev` between green checks and the advance, and asserts that nothing lands and the checks run again.
- **Closed as `Done` before GitHub has the commit:** accepted by the owner's workflow choice.
- **Integration tiers move to batch time:** the landing runs affected checks only, so an integration break shows up at the owner's pre-push, after several more features landed on top.
- **The trigger commit carries no FID (and a mixed batch's head may lack `bkit [auto route]`):** the hook's suggested `chore: trigger CI` commit becomes the batch head, and today's head-only `bkit [auto route]` gate (`bkit-cloud.yml:87, 119`) and head-only FID parse then skip or no-op. Mitigated across three points: local ship appends ` bkit [auto route]` when the issue carries `bkit:auto` (WS-9); `.husky/pre-push` propagates ` bkit [auto route]` onto its suggested trigger-commit line when any commit in the pushed range carries it (WS-11); and `bkit-cloud.yml` admits failed `dev` runs into `context` and checks `autoRoute` across the `$LAST_GREEN..$HEAD_SHA` range before dispatching (WS-12).
- **Concurrency group and turn budget in `bkit-cloud.yml`:** per `.github/workflows/bkit-cloud.yml:84-101`, `cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}` queues in-flight `dev` runs in `bkit-auto-dev` rather than cancelling them, superseding only an older pending run when a newer one arrives (logged as `dev-dispatch-dropped` on stale check), and #973 routes non-matching and green-`dev` runs into `format('skip-{0}', github.run_id)` (`:90`) so they never occupy `bkit-auto-dev`. Answer 3 runs one `/bkit-debug` covering every code-carrying feature landed since the last green `dev` run; if a large red batch exceeds the turn limit, the owner raises the limit or re-runs debug.
- **Commit subjects are untrusted input in CI:** constrain every parsed scope to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (explicitly excluding `FID_PATTERNS.none`) or logged FIDs per `loggedNames`, rejecting non-FID topics and bare numbers, aggregate per FID, and cap the FIDs acted on per run via `overCap` (`docs/security.md` § Untrusted Content).
- **Build-order interactions:** #1133 decides only where the setting lives. #1139 and WS-9 set the same tracker close.

## Documentation Warnings

```jsonl
{"topic":"data-schema","gap":"docs/data-schema.md holds only the managed starter header; bkit has no database, so the design records its data model (settings, run rows, lock file) in the design itself","recommendedPath":"docs/data-schema.md","alternativeEvidence":".bkit/jsonl.md § Per-Kind Fields; .bkit/workflows.md § status.jsonl — workflow state SoT","action":"none — the doc does not apply to a repo with no database"}
{"topic":"landing-topology","gap":"docs/architecture.md does not describe how workflow closes land on dev (scratch checkout, push, local fast-forward); the contract lives only in .bkit/workflows.md and land.ts","recommendedPath":"docs/architecture.md","alternativeEvidence":".bkit/workflows.md § Common Workflow Anatomy; .bkit/core/engine/commands/land.ts pushToDev; #639","action":"add a short landing-topology pointer to docs/architecture.md in the build that adds the local target"}
```

## Suggested Workstreams

### WS-1: Landing mode resolution and saved mode

#### Scope

- Replace `BuildPublish` / `buildPublish` / `invalidBuildPublish` (`.bkit/core/engine/shared/settings.ts`) with one `landing` value, `"pr"` (default) or `"local"`, read by all five workflows.
- Remove `build.publish` with its two advisories (`bkit-build-publish-remote`, `bkit-build-publish-invalid`), and add `bkit-landing-invalid`.
- Conversion on install and upgrade (Data Model), beside the existing `package.json` moves in `.bkit/core/engine/install/modules/core.ts`: idempotent, tested on the old shape, one row in `docs/migrations.md`, one Upgrade Notes line. The new default is seeded with its `comments` text.
- `landingRoute` and `retiredPublishToken` in `.bkit/core/engine/commands/workflow/status.ts`; `bkit locks acquire` stops on a retired token before it takes the lock.
- `landing` and `landingSource` on the `runtime-resolved` row, and `savedLanding` to read them.
- `bkit workflows close` and `summary` read the saved mode, and their `--publish` flag goes away (`936-publish-field-comes-from-the-saved-landing-mode`).
- Every doc that names `publish=` or `build.publish`.

#### Requires

[]

#### Rationale

The saved landing mode is the input every caller reads. It has no git side effects and changes nothing for a run that sets nothing.

### WS-2: `landingRef` and the local start base

#### Scope

- `landingRef(mode)` in `feature-base.ts`; `branchTree` moves from `worktrees.ts` to `.bkit/core/engine/commands/lib.ts` to avoid an import cycle.
- `worktreeBase` / `devBase` take the mode; local cuts every created branch from `refs/heads/dev`, also in a worktree the host made. Without a local `dev`, setup exits 7 and creates nothing.
- One line with the ahead and behind counts, from #849's `rev-list --left-right --count`.
- Local mode skips the design / plan exit 7, `assertShipEligible` and the "push `dev` before the feature PR" lines.
- Published mode: stop on a newer local version of the feature's own design or its parent design; stop a build or debug on a branch that was last used in local mode and carries unpushed `dev` commits. Each message names both ways out.
- `tests base`, `branches sync --merge-docs` and `branches anchor-read --against-dev-base` follow the mode.

#### Requires

[WS-1]

#### Rationale

The mode → ref mapping and the start base are one engine seam: both read the saved mode and decide which copy of `dev` a run sees.

### WS-3: Start-phase workflow wiring and `/bkit-auto` pass-through

#### Scope

- Start steps of `.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md`: pass the prompt file to `locks acquire` and `worktrees setup`, hold the printed mode and write it into the `runtime-resolved` row.
- `/bkit-build` in local mode holds its branch, as `publish=false` does.
- `/bkit-auto` passes a given `landing=` token through; without one, the delegated workflow reads the setting.
- `runtime-prose-audit.test.ts` local-mode start cases.
- The five `manage` files: the worker brief says `landing=` where it says `publish=`.
- Shared-instruction check (`pnpm instructions:show`) before sentence edits, then the mirror render through `bkit upgrade`.

#### Requires

[WS-1, WS-2]

#### Rationale

The workflow-source half of the start: prose and flags only, every git decision staying in the verbs from WS-1 and WS-2.

### WS-5: Pre-land checks on the combined result

#### Scope

- `checkLanding` (`.bkit/core/engine/commands/land.ts`) on the local target: `bkit:gate:min` for a bookkeeping-only landing; else `bkit tests changed --base={DEV_AT} --fallback=bkit:gate:static-unit` as a child process in the scratch checkout; `bkit:gate:static-unit` whole for a deletion-only change.
- Map the exits `0`, `1`, `3`, `4` and `81` to go on, `checks-red`, `checks-not-run` and `wait` (Data Model).
- Keep the "checkout unchanged" assertions. `tests-changed.ts` is not changed.

#### Requires

[]

#### Rationale

The check is a small selection and an exit-code table, testable without moving any ref.

### WS-6: `advanceLocalDev` compare-and-swap advance

#### Scope

- `advanceLocalDev(NEW, DEV_AT)` in `.bkit/core/engine/commands/workflow/local-dev.ts`, beside `syncLocalDev`, which is not changed. The order of steps and the results `advanced`, `moved`, `busy` and `blocked` are in § Architecture, item 6.
- `LocalDevSync` gains `state: "unpushed"`, and #849's reachability test accepts it from local-target verbs.
- #849's frozen install after the advance, when the main checkout is on `dev`.
- Tests with real repos: two landings at once leave the main checkout clean; a held `index.lock` and a held ref lock change nothing and return `busy`; a hand commit returns `moved`; staged, unstaged, untracked and ignored files in the way return `blocked` and stay as they were; main checkout on another branch; `dev` in another worktree.

#### Requires

[]

#### Rationale

The only write to the owner's `dev`, so it is one function with its own tests.

### WS-7: Local landing target in `pushToDev`

#### Scope

- `pushToDev` gains `target: "remote" | "local"`; `remote` stays today's code path. The local flow is in § Components / Flows, Local landing.
- One attempt counter for `moved` (rebuild and retest) and `busy` (the same commit again), within `LAND_ATTEMPTS` and the existing backoff.
- Mandatory test (#842): move `dev` between green checks and the advance, and assert that nothing lands and the checks run again on the rebuilt commit.
- Test: hold `index.lock` for a moment, and assert that the same commit lands without a second check run.
- The `LocalLand` union, the `landing` log line, the stop lines, `landingStop` on the `outcome` row, `close-transport` `shape: unpushed` and the `localDev` line.
- `land.ts` header invariant per target; a `runGit` spy test asserts no `push` argv on the local target.
- The landing-topology pointer in `docs/architecture.md`.

#### Requires

[WS-5, WS-6]

#### Rationale

The seam that joins the checks and the advance into one landing inside the shared attempt loop. It is the one landing routine the issue asks for, and it comes first in the build.

### WS-8: Design / plan local close and the records of failed runs

#### Scope

- `landDirect`, `landFailedRecord` and the roadmap mirror on the local target, with the stop handling in § Architecture, item 8. The check whether a close already landed reads `landingRef(mode)`.
- `bkit-design.md` and `bkit-plan.md`: the summary step skips its branch push, the close gate reads `--ref=` from `landingRef`, exit `81` runs the block again, and the tracker comment adds the "landed on local dev, not pushed" line and the links line.
- The record of a failed or paused local run stays in the worktree and is not pushed, in the code that #1375 leaves for it. A published design or plan pushes nothing while its branch carries unpushed `dev` commits, and its close stops with the same reason.
- Record `924-local-runs-land-on-local-dev` in `docs/decisions.jsonl`.
- Dogfood: a local design or plan close with `origin` pointed at an unreachable URL.
- `.bkit/workflows.md` § `/bkit-design`, § `/bkit-plan` and § Failure Path.

#### Requires

[WS-1, WS-2, WS-3, WS-7]

#### Rationale

The first end-to-end use of the local target: these closes carry bookkeeping only, so they exercise the landing without ship's squash.

### WS-9: Ship in local mode

#### Scope

- `.bkit/core/workflows/bkit-ship.md` local routing, as in § Components / Flows. Ship calls the landing once, after its docs step.
- `shipClose` on the local target: one squash commit plus `carryBook`, with the subject and body from § Data Model. A stop exits non-zero with the worktree kept, and the next ship lands one close.
- `dirtyWork` in `worktrees.ts` takes `landingRef(mode)`, also for a direct `bkit worktrees remove`.
- Tracker: `bkit:merged`, board lane `Done`, issue closed as completed, the "landed on local dev, not pushed" comment plus the links line.
- Tests: `ship-invariants.test.ts` local cases; `skip-ci-subject-audit.test.ts` local ship subject and body, with its header premise rewritten; the ` bkit [auto route]` suffix; several held builds shipped in a row, with a resume between the merge and the push; a clean merge, a mechanical conflict, an unexpected ledger row and foreign uncommitted edits; the deferred sweep and the conflict resolver from a real worktree.
- The five `manage` files: `/bkit-ship` replaces the manager's landing by hand for local builds.
- `.bkit/workflows.md` § `/bkit-ship`.

#### Requires

[WS-1, WS-2, WS-3, WS-7, WS-8]

#### Rationale

Ship is the only local close that carries code, so it adds the squash, the skipped PR / CI / merge steps, the cleanup and the tracker close on top of the landing.

### WS-10: Debug in local mode

#### Scope

- `.bkit/core/workflows/bkit-debug.md`: on a held `feat/{FID}`, commit the fix on the branch and skip every push, the CI wait and the PR creation, the Stop handover included.
- In place on local `dev`: the run's commits stay on `dev`; `pushOwnCommits` is not called; the close reports the local commit count and the ahead count; `outcome` `ending: done`.
- A debug run that has to create its branch uses the WS-2 start base; adopt and resume are unchanged.
- The five `manage` files: delete the workaround **Debug under `Landing: local`**, and send every failed run with `next:debug` to `/bkit-debug`.
- `.bkit/workflows.md` § `/bkit-debug`.

#### Requires

[WS-1, WS-2, WS-3]

#### Rationale

Debug in local mode never calls the landing: it commits on a held branch, or keeps commits already on `dev`.

### WS-11: Batch push guard, advisories and FID range parse

#### Scope

- Pre-push (both `.bkit/templates/.husky/pre-push:235-250` and bkit's adopted `.husky/pre-push:292-307`): batch-shape test for the existing `bkit ci skip-token` + `bkit ci min-push` tail guard over `$PUSH_SHARED_SHAS` refusing a code-carrying push to `dev` that ends on a `[skip ci]` commit with the empty-trigger-commit line (success criterion 5, first half) — propagating ` bkit [auto route]` onto the suggested `chore: trigger CI` subject in both copies when any commit in the pushed range carries `bkit [auto route]` — plus a test confirming feature-branch pushes are never refused by the batch-shape guard (#841).
- `bkit check` advisories in `.bkit/core/engine/checks/before/repo.ts:90-122`, beside `bkit-landing-invalid`, while `workflows.landing` is `"local"`: installed `.husky/pre-push` lacks the tail guard; installed `.github/workflows/bkit-cloud.yml` lacks the range read. Fix text inline (`.agents/rules.md` § Advisories self-contained). Edge case: stale copy-and-own pre-push hook.
- `bkit fids parse --range=A..B --json` (`fids.ts`): emits `{ fids: [{ fid, issueId, sha, subject, code, autoRoute }], overCap: boolean }` (`ctx.emit`, `lib.ts:250-253`), aggregated per FID across `A..B` and ordered oldest-first by each entry's **representative commit** (latest code-carrying commit when `code == true`, else latest commit), with `overCap: true` when distinct FIDs exceed the fixed cap: extract only FIDs matching `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` (`fids.ts:47-53`, explicitly excluding `FID_PATTERNS.none` / `SLUG` at `:51, 61`) or logged FIDs per `loggedNames` (`fids.ts:434`) so non-FID topics (`chore(deps):`, `fix(ci):`) and bare numeric scopes (`fix(924):`) never slip in even when `bkit.tracker.default` is unset / `"none"`; resolve `issueId` per FID for `bkit_gate`; `code: true` if **any** commit for that FID lacks `SKIP_CI_TOKEN` (`lib.ts:1251`); `autoRoute: true` if **any** code-carrying commit for that FID carries `bkit [auto route]`; representative `sha`/`subject` from the latest code-carrying commit when `code == true` (else the latest commit for that FID). Untrusted-subject handling per `docs/security.md` § Untrusted Content.
- Owner runbook in `docs/deployments.md` (2026-11-14 Answer 4, #69): the batch push; `git pull --rebase origin dev` when `origin/dev` moved before the push, including how to resolve ledger conflicts during that rebase (#69); local landing shas change after a rebase and the FID finds a landing; reverting `dev` to a landing's `DEV_AT` by hand; a link to #813.
- Docs in the same change: `.bkit/cli.md` (`--range`); `.bkit/templates.md` § Git hooks (the batch shape and `dev`-only scope).

#### Requires

[WS-1]

#### Rationale

Everything the owner's batch push needs that does not edit a CI workflow file: pre-push tests, two advisories, one verb flag and the runbook. It reads the `landing` setting from WS-1 for the advisory condition, which is why it is not a root.

### WS-12: `bkit-cloud.yml` range read and batch dispatch

#### Scope

- Both `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml` (whose `dev` arms are identical on `c12808aa7`):
  - **Free-tier `bkit [auto route]` gate on failed `dev` batches (`:87`, `:119`):** keep `contains(github.event.workflow_run.head_commit.message, 'bkit [auto route]')` unchanged on `feat/**` runs and keep green `dev` runs routed to `format('skip-{0}', github.run_id)` (`:90`) at zero runner minutes. For failed `dev` runs only (`github.event.workflow_run.head_branch == 'dev' && github.event.workflow_run.conclusion == 'failure'`), admit the run through `concurrency.group` (`:87`) and `context.if` (`:119`) without requiring `bkit [auto route]` on the single head commit alone.
  - **Range read, live `bkit_gate`, and primary-FID + `batch_fids` handoff (`dev` arm, `PHASE=debug`, `:536-622`):** range base = `headSha` of the most recent successful (`conclusion == "success"`) `bkit-ci.yml` `dev` run whose `headSha` differs from `HEAD_SHA`; run `bkit fids parse --range=$LAST_GREEN..$HEAD_SHA --json` (`{ fids, overCap }`); stop as a no-op with summary row and `::notice` if `overCap == true`; filter to `code == true` (success criterion 5, second half). Run `bkit_gate "$ISSUE"` (`:449-534`) on each `code && autoRoute` FID's resolved `issueId` and admit the dispatch if at least one still carries `bkit:auto` (live kill switch — exit as a no-op if all opted-in features dropped `bkit:auto`).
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

### P-1: Land every workflow on local dev (#936)

#### Deliverable

With `landing: "local"`, design, plan and ship each bring one checked commit onto local `dev`, build and debug hold their branch, and nothing is pushed. One build, in this order: the landing itself (WS-5, WS-6, WS-7), the setting and the start from local `dev` with the design / plan close (WS-1, WS-2, WS-3, WS-8), debug (WS-10), then ship (WS-9). The old `build.publish` setting is converted on upgrade. Published mode and unset settings behave as today, apart from the two added stops. External prerequisites: #1416, #981 and #1375.

#### Covers

[WS-1, WS-2, WS-3, WS-5, WS-6, WS-7, WS-8, WS-9, WS-10]

#### Requires

[]

### P-4: Batch push support (#939)

#### Deliverable

The owner's single `git push origin dev` is safe and mapped: pre-push batch-shape and `dev`-only tests for both `.bkit/templates/.husky/pre-push` and `.husky/pre-push` (#841, propagating ` bkit [auto route]` on the suggested trigger commit when any commit in the batch carries it), the stale-copy advisories, `bkit fids parse --range` (emitting `{ fids, overCap }` aggregated per FID and ordered oldest-first by each entry's representative commit, with `issueId`, `code` via `SKIP_CI_TOKEN`, and `autoRoute`, constrained to `tracker !== "none" ? FID_PATTERNS[tracker] : FID_PATTERNS.any` — excluding `FID_PATTERNS.none` — or `loggedNames`), the `git pull --rebase origin dev` + ledger-conflict runbook (#69) in `docs/deployments.md`, and (under owner Answer 5 CI sign-off) the `bkit-cloud.yml` failed-`dev` gate admission, last-green-`dev` range read with live `bkit_gate` on each `code && autoRoute` FID's `issueId`, single primary `ARG` (last live-gated `code && autoRoute` entry in `fids`) + guarded `batch_fids` (`^[a-z0-9][a-z0-9-]*(,[a-z0-9][a-z0-9-]*)*$` when non-empty) forwarded across `run`, `opencode` (`env:`) and `codex` through `bkit-auto.md` (and `bkit-debug.md`, appended after primary `{FID} {REF}`) into one `/bkit-debug` run covering every code-carrying feature since the last green `dev` run in both the template and the adopted copy.

#### Covers

[WS-11, WS-12]

#### Requires

[P-1]
