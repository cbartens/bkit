## Session Prompt — this run's, newer than everything below

#936

Requirements the manager's brief adds for this plan:

- **Settled by the owner, do not reopen:** one setting `bkit.workflows.landing`, `"pr"` or `"local"`, for all five workflows, and the conversion of the old `build.publish` on install and upgrade (row `924-one-landing-setting-replaces-publish`); published mode stops when local `dev` holds a newer version of the feature's own design (row `936-published-mode-stops-on-a-newer-local-design`, his answer Q59 A). Read both rows in full in `docs/decisions.jsonl`, and `924-batch-push-support-postponed` too.
- The design is from November. Check each workstream against today's code, and correct or drop what no longer fits, with the reason. A task that serves no success criterion goes out (`Smallest change`).
- **Use what #849 has built** (landed on local `dev` as 36ca7addb, merged into this worktree): the ahead / behind count and the `Local dev:` line come from `.bkit/core/engine/commands/workflow/local-dev.ts`. Extend that module instead of adding a second count.
- **One name for the start base:** a comment of 16 November asks that `landingRef` replaces one of `featureBase` and `cleanBase` instead of standing beside both. #960, #962 and #965 have landed since: say what today's code has, and settle it in the plan.
- **The manager prompts change in the same build:** the comment of 26 December lists five places in five `manage` files. #1073 is still open, so plan for the five files. A running managed run passes `publish=false` to its workers: say what happens to a run that is under way when the token is retired.
- **Every reader of the old setting:** search all five hosts, templates, docs, tests, scripts and the cloud setup for `build.publish`, `publish=` and `Publish resolution`, and name each place.
- **Not in this plan:** #937 (local landing target, close of design and plan) and #938 (ship and debug in local mode). All three reach consumers in one release, and this repo keeps `"pr"` until #938 has landed. Name what this plan must leave ready for them, and nothing more.
- **Other builds land first** and change the same files: #1374, #1316, #1435, #1282, #1015, #1401 and #1375 here, and #1003, #1013 and #981 in a separate manager run (`workflows.ts`, `worktrees.ts`, `status.ts`, the workflow files, `.bkit/instructions.md`, the five `manage` files). So name functions, headings and step names in the tasks, not line numbers. Touch none of their worktrees.
- **`Sensitive-file changes`:** list every file that controls a check, a guard, the word limits or a build, `package.json` included, each with its exact change, marked `NOT YET APPROVED`. The owner decides on the end result, because the issue is size L. Write three plain sentences on the end state at the top of the plan's narrative for that.
- **Open questions:** keep a question that only the owner can answer open in the plan, with options, a recommendation and its deciding step.
- Name no bkit consumer in any file; write `a consumer` instead.

## Issue description — oldest

### Narrative

**Parent design:** [924-every-workflow-land-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/924-every-workflow-land-design.md)
**Workstreams:** WS-1, WS-2, WS-3

### Success Criteria

#### Deliverable

Every workflow (design, plan, build, debug, ship) resolves a landing mode once and freezes it for the run. The mode comes from a `landing=pr|local` token in the session prompt, else the one `bkit.workflows.landing` setting, else `"pr"`. Cloud and Actions runs always use `"pr"`. Install and upgrade convert the old `build.publish` setting and remove it. In local mode, every workflow cuts its branch from local `dev`, prints one line with how far local `dev` is ahead of or behind `origin/dev`, skips the unpushed-`dev` refusals, and drops the "publish `dev` first" narration. `/bkit-auto` passes a given token through to the workflow it delegates to. Published mode (`"pr"`), and a repo that sets nothing, behave exactly as today, with one exception: a run stops at its worktree setup when local `dev` holds a version of the feature's own design that `origin/dev` lacks. The message names the file and says to push `dev` or use `landing=local`.

### Tasks

#### Workstreams covered

The spec is in the parent design, § Suggested Workstreams.

- **WS-1: Landing mode resolution and frozen mode.** Replace `build.publish` with one `landing` setting that all five workflows read, and convert the old setting on install and upgrade. Resolve the mode token, then setting, then default. Stop at Step 1 on a retired `publish=` token and name its replacement. Write `landing` and `landingSource` into the `runtime-resolved` row, so every later read uses the frozen value.
- **WS-2: `landingRef` and the local start base.** One function maps the mode to `dev` or `origin/dev`. Local mode starts every new branch from `refs/heads/dev`, prints the ahead / behind line, and skips `assertShipEligible` and design / plan Step 2 exit 7. A Tier-2 audit catches a new `origin/dev` literal in the workflow engine. In published mode, `worktreeBase` (`.bkit/core/engine/commands/workflow/worktrees.ts`) compares the feature's own design on local `dev` with `origin/dev` and stops when local `dev` is newer. Today the branch is cut from `origin/dev` and the plan is written from the old design.
- **WS-3: Start-phase workflow wiring and `/bkit-auto` pass-through.** Start steps in `.bkit/core/workflows/bkit-{design,plan,build,debug,ship,auto}.md`, then the mirror re-render for host parity.

### Owner decisions since the design

The owner answers on 2026-11-14 ([comment on #924 — Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924#issuecomment-6868621643)) change nothing in this plan's workstreams.

On 2026-12-26 the owner chose one `landing` setting for all five workflows, and approved the conversion (`924-one-landing-setting-replaces-publish`):

<!-- prettier-ignore -->
| Old setting | New setting |
| --- | --- |
| `build.publish.local: false` | `landing: "local"` |
| Any other or missing value | `landing: "pr"` |

- The conversion is idempotent, is tested on the old shape and has a row in `docs/migrations.md`. In this repo it rewrites one file, `package.json`.
- The Upgrade Notes say that `/bkit-ship` in a converted `"local"` repo stops opening PRs.
- This plan, #937 and #938 reach consumers in one release, because one setting switches all five workflows. This repo keeps `"pr"` until #938 lands.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-2)

- #924 — Let every workflow land on local dev without pushing — https://github.com/cbartens/bkit/issues/924
- #849 — Keep local dev synchronized after workflow close — https://github.com/cbartens/bkit/issues/849. External prerequisite: WS-2's ahead / behind count uses #849's `local-dev.ts`.
- #288 — Remove Step 1 local dev sync gate from phase workflows — https://github.com/cbartens/bkit/issues/288. A past removal of a refusal on local `dev` being ahead.
- #715 — Retire lite workflows; add build publish true/false — https://github.com/cbartens/bkit/issues/715. Build's existing publish setting, which WS-1 replaces.
- #843 — Friction triage — https://github.com/cbartens/bkit/issues/843

###### bkit:blocked-by start
- #849
###### bkit:blocked-by end

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Each workflow resolves the `landing=` token first, then the setting, then `"pr"` | unit | `.bkit/core/engine/commands/workflow/status.test.ts` |
| `"local"` on a cloud or CI run resolves `"pr"` with a warning | unit | `.bkit/core/engine/commands/workflow/status.test.ts` |
| A `publish=true` or `publish=false` token stops the run before any write and names the `landing=` token to use | unit | `.bkit/core/engine/commands/workflow/status.test.ts` |
| Upgrade converts each old `build.publish` shape, removes it, keeps an existing `landing` value, and writes nothing on a second run | integration | `.bkit/core/engine/install/modules/core.integration.test.ts` |
| An invalid `landing` value resolves `"pr"` and `bkit check` reports `bkit-landing-invalid` | unit | `.bkit/core/engine/checks/before/repo.test.ts` |
| Published mode stops when local `dev` holds a newer version of the feature's own design, and starts when only other files differ | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |

## Issue comment — posted 2026-11-15T06:58:35.000Z

Related bug: #960 — Build diffs count unpushed local dev commits as the feature's — https://github.com/cbartens/bkit/issues/960

WS-2 moves the start base onto local `dev`, but the build's diff reads still measure from `origin/dev`: the challenge diff, the challenge size gate, the verify test run and the migration scan. When a branch starts from local `dev`, every unpushed `dev` commit is then reviewed and tested as part of the feature. This already happens in published mode when local `dev` is ahead. In local mode it will happen on every run, and once the two copies of `dev` split it brings in every unpushed feature of the batch.

#960 fixes the diff base on its own. It does not depend on this issue. When planning WS-2, check that the diff reads follow the branch's start base and do not name `origin/dev` again. The "no new `origin/dev` literal" audit does not catch `DIFF_BASE`, because that constant already exists.

## Issue comment — posted 2026-11-16T02:05:13.000Z

**Cross-check against the review in [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964), 2026-11-16.** Finding ids (B2, E9 …) are that issue's. Nothing in this issue was changed.

**A blocker that is not listed.** [#960 — Build diffs count unpushed local dev commits as the feature's](https://github.com/cbartens/bkit/issues/960) is not in this issue's blocked-by list, and the parent design (`docs/plans/202611/924-every-workflow-land-design.md`) names neither it nor its helper `featureBase`.

- Today that bug only shows when local `dev` happens to be ahead of `origin/dev`.
- In local mode local `dev` is ahead by design. So every build and debug run would review, count and test other features' commits as its own.
- Its build failed and its worktree still holds two finished doc fixes that are uncommitted (finding B2).

**Other places that measure from `origin/dev`,** for WS-2's audit that catches an `origin/dev` literal:

- **E9:** `status.ts:205-213` hard-codes `origin/dev` for `cleanBase`; `bkit-build.md:902` is its only reader.
- **D5:** `notOnDev` is judged against `origin/dev`, which moves during a run.
- **B6:** [#962 — Build: a doc-only fix round re-tests the whole group or feature](https://github.com/cbartens/bkit/issues/962), as written, falls back to `origin/dev`.
- **O6:** `fids design` reads only the main checkout's working tree (`fids.ts:1005`, `1017`). That is wrong in published mode when local `dev` is behind, and right in local mode. The rule needs to follow the frozen mode.
- **N14:** `.bkit/workflows.md:916` already says the design branch starts from local `dev` when it is ahead. The code always uses `origin/dev` (`worktrees.ts:214-231`). This issue makes that sentence true for local mode only.

**Three names for "where this feature started".** After this issue there would be `featureBase` (from the build-diffs issue), `cleanBase` (the changed-only gate) and `landingRef` (here). [#965 — Build fix loop: one engine-decided rule for resume, skip and re-test](https://github.com/cbartens/bkit/issues/965) proposes one rule for the build side. Worth settling the three together, so the third name replaces one and is not added beside the other two.

## Issue comment — posted 2026-11-24T07:41:59.000Z

2026-11-24 · Tracker organisation

Filed [#936 — Publish mode and local start base](https://github.com/cbartens/bkit/issues/936) as a **Task** under [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:14.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-21T02:01:28.000Z

Board size changed S → L (owner-approved size review, 21 Dec). Three workstreams across all five workflows plus `/bkit-auto`, the engine, a new audit and the host mirrors; the size scale puts several surfaces of that spread at L.

## Issue comment — posted 2026-12-26T00:25:18.000Z

## Plan revised: one `landing` setting · 26 December 2026

The owner chose one `workflows.landing` setting, `"pr"` or `"local"`, for all five workflows ([decision on #924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924)).

**Changed here**
- Title: was "Publish mode and local start base".
- WS-1 replaces `build.publish` instead of copying it to every workflow. It also converts the old setting on install and upgrade.
- A prompt with a retired `publish=` token stops at Step 1 and names the `landing=` token to use.
- The test matrix has five tests. It had none before.

No workstream was renumbered.

### Dropped

- One publish setting per workflow, because a single setting now covers all five.

## Issue comment — posted 2026-12-26T03:45:36.000Z

## Update the manager prompts in the same change · 26 December 2026

The manager prompts now call their run setting `Landing: local|pr`, the same words as the `landing` setting planned here (commit `7730a4c53`, local `dev`, not pushed). Only the manager's own setting was renamed. The prompts still pass `publish=false` or `publish=true` to the workflows, and still refer to `build.publish`, because that is what the workflows read today.

**Why it matters here:** this issue makes a `publish=` token stop a run at Step 1. Every worker a manager starts would stop there until the prompts change too.

**To change when this lands:**

1. § Scope: `Landing: local` runs workflows with `landing=local`, and `Landing: pr` with `landing=pr`.
2. § Contract, **Workflow settings**: name `workflows.landing` instead of `build.publish`.
3. § Set up the run, step 9: point to the section that replaces `Publish resolution`.
4. § Route and start workers, step 10: `#{N} landing={local|pr}` in the brief, and `landing=local` in the line that starts "Under `publish=false`".
5. The worker line that starts "Under `publish=false`, NEVER push": `landing=local`.

**Where:** in `/bkit-manage` if [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has landed, because it deletes the hand-added files. Otherwise in these five:

- `.claude/commands/manage.md`
- `.agents/skills/manage/SKILL.md`
- `.agents/plugins/bkit/skills/manage/SKILL.md`
- `.opencode/commands/manage.md`
- `.cursor/commands/manage.md`

**Two different defaults:** a managed run defaults to `local`, while `workflows.landing` defaults to `"pr"`. They do not clash, because the manager passes the token in every brief, and the token wins over the setting.

Background: [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-8083754905).

## Issue comment — posted 2026-12-29T23:26:35.000Z

**Scope added from the December friction audit: a start from an outdated design**

`friction-2` (`HIGH`, recorded 3 times): in published mode, a run starts from `origin/dev`. When local `dev` holds a newer version of the feature's own design that is not pushed yet, the run works from the old one and nobody notices.

Changed in the issue text:

- **Published mode:** one exception to "stays as it is". The run stops when local `dev` has a newer version of the feature's own design.
- **WS-2:** `worktreeBase` in `worktrees.ts` makes that comparison.
- **Test matrix:** one new integration test, which also checks that other changed files do not stop the run.
- **References:** the friction report and [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843).

### Dropped

Nothing.

Please review the exception to published mode.

## Issue comment — posted 2026-12-30T07:11:28.000Z

Answered: A Stop and name the file, by owner, 30 December 2026, 07:17 UTC

## Q59 — Should a run stop when your computer holds a newer design than GitHub?

**Background.** In published mode a run starts from `origin/dev`, the state on GitHub. If local `dev` holds a newer version of the same feature's design that is not pushed yet, the run works from the old design and nobody notices. The December friction audit recorded this three times. [The comment of 30 December](https://github.com/cbartens/bkit/issues/936#issuecomment-8203318556) added a stop for this case and asks for your review. I found no answer from you.

**Why you decide.** You had decided that published mode stays as it is. This would be the one exception.

**A) Stop and name the file.** The run says which design is newer and that it has to be pushed first. Other changed files on local `dev` do not stop it.

**B) Warn and carry on** with the old design. No run stops, but the result can be built on an outdated design.

**C) Start from local `dev` instead.** The pull request would then also contain every other commit that is not pushed yet.

**I recommend A** (`Decision order` step 4, goal "Quality code out"). It costs a stop now and then, which works against the goal "Runs finish unattended", the next one in the order.

**Meanwhile:** nothing waits today. The plan for this issue starts once [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849) has landed, and it needs this answer.

Reply in the manager's chat: `Q59 A`

## Design — docs/plans/202611/924-every-workflow-land-design.md — last committed 2026-12-29T08:38:41.000Z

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

## Audit Report — docs/audits/202612/friction.md — last committed 2026-12-29T13:28:51.000Z

<!-- bkit:anchor
baseSha: 1c91693647792f7ffe5550dc6ea5f85c65d60d6f
baseRef: dev
bkitVersion: 6.4.0
bkitLatest: 6.3.0
-->
<!-- Note: Report at `docs/audits/202612/friction.md`. Template = GitHub issue #843 body (no `docs/templates/bkit-audit-friction.md` exists). `@bkit-audit-generate` procedure mirrored. Never overwrite. -->

# Friction Triage

> [!CAUTION]
> **Purpose:** Verdict on harvested friction — already fixed, still open, superseded, or the same row twice.
>
> **Rules:**
>
> - Read-only. Do not edit code, config, ledgers, or `harvest/`. Do not run harvest. Do not delete a friction row.
> - Correction and close text live in `Expected` only.
> - Canonical sources are `.bkit/core/` (`prompts`, `workflows`, `engine`). A hit only under `.claude/`, `.cursor/`, or `.opencode/` is a mirror, not the source.
> - Use dense phrasing. Every claim cites `file:line` or a command. Empty search is not absence.
> - Read this issue once at the start.
> - Ledger rules: `.bkit/jsonl.md` § Friction Is a Drained Queue, § Severity, § Categories `friction`.

## Instructions

### Context & Goals

Consumers append `.bkit/friction.jsonl`. `pnpm harvest` moves those rows into `harvest/` and prunes the consumer. Nothing in that path decides whether the friction is still true. Target failure: **an open friction the code already fixed, or two distinct frictions collapsed into one key**.

A dated fix list is not this procedure. Re-verify against the tree at `HEAD`. Paths in old comments (`.agents/prompts`, `.agents/workflows`) are historical; the source tree is `.bkit/core/prompts` and `.bkit/core/workflows`.

**Applies when:** `harvest/friction.jsonl` exists, or any checkout still has `.bkit/friction.jsonl`. Neither → one `N/A` row and stop. Harvest first (#343) when the consumer queues are the input and have not been harvested.

**Cadence:** after a harvest, and at least monthly. Extra pass after a workflow or prompt rewrite that would obsolete a cluster.

**Anchor standards:** record the revision read.

- `.bkit/jsonl.md` § Severity and the `friction` category enum, at the installed version.

### Scope

- Rows in `harvest/friction.jsonl`, plus any `.bkit/friction.jsonl` not yet harvested. Say which file each row came from.
- Cluster by `category` and by the same workflow, prompt, or path.
- One verdict per cluster verified this pass.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Running harvest or committing `harvest/` | Different audit | #343 |
| Implementing the fix | Audit reports only | A plan from this report |
| Deferrals and failures | Other ledgers | `bkit-audit-deferrals`, `bkit-audit-failures` |
| Rows only in a mirror directory | Generated | The `.bkit/` source |

### Verdicts

One per verified cluster.

- **FIXED:** the behaviour is gone at `HEAD`. Cite `file:line`. `Expected` = no code change.
- **OPEN:** still true. `Expected` = the change, the file, and the severity.
- **SUPERSEDED:** the surface moved or was removed, so the row no longer applies. Cite what replaced it.
- **DUPLICATE:** same behaviour as another row, including two texts that share one truncated `key`. Name both.
- **NEEDS HARVEST:** still only on a consumer `.bkit/friction.jsonl`. `Expected` = run #343. Do not harvest here.
- **OTHER:** say what it is and where it goes.

**FIXED is the verdict most likely to be wrong.** A closed issue or a commit message is not evidence. Read the source.

### 🚨 Pre-Flight / Dependencies 🚨

#### Core

- [x] **Ledger spec:** `.bkit/jsonl.md` § Friction Is a Drained Queue and § Severity. Fallback: stop.
- [x] **Store:** `harvest/friction.jsonl`. Missing → consumer files only, and say so.
- [x] **Prior report:** newest `docs/audits/**/friction*.md`. None → baseline.

#### Conditional

- [x] **Unharvested:** each consumer `.bkit/friction.jsonl` listed from `harvest/consumers.md` when that file exists, the bkit repo's own `.bkit/friction.jsonl`, and any recovery snapshot a harvest report names — each with its own source label. Fallback: unharvested set `Not Checked`.
- [x] **Source tree:** `.bkit/core/prompts`, `.bkit/core/workflows`, `.bkit/core/engine`. Fallback: verdicts that need them stay unverified.

### 🔒 Gate 1: Prerequisites Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all applicable boxes above. **DO NOT stop for user permission.** Once saved, immediately proceed to `Probe Steps`.

- [x] **Gaps named:** every missing item names its fallback and `Not Checked` entry.
- [x] **Gate 1 - Verified:** All Core items checked. All applicable Conditional items checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** Record `git rev-parse HEAD`. Read the newest prior report. Findings still open after 2 runs → re-raise with age. **Done when:** closure rate in `Previous Run`, or run marked baseline.
- [x] **Step 2 — Fold:** Parse `harvest/friction.jsonl` and any unharvested consumer friction files. Group by `key`. A collision is one `key` whose rows differ in `step`, `subagent`, or defect class; same-key status rewrites and recurrences are updates, not collisions. Open = any `status` other than `CLOSED`; list non-enum `status` values (e.g. `RESOLVED`) separately. Order: `CRITICAL`, then `HIGH`, then oldest `ts`. Missing `severity` → assign one with the verdict. Record count, age, missing `severity`, missing `category`, and rows verified / rows seen. A large set may be a partial pass. **Done when:** `Trend` holds those numbers, or `N/A` and stop.
- [x] **Step 3 — Source:** No verdict before this step. For each cluster verified this pass, open the `.bkit/core/` file the row names. If the path is a retired `.agents/` or pre-`core` `.bkit/` path, search the same basename under `.bkit/core/`. Mirror copies do not count. Re-run an empty search before calling the row fixed. **Done when:** every verified cluster has `file:line` or a named search that was re-run.
- [x] **Step 4 — Classify:** One verdict per cluster. Collisions are DUPLICATE plus a finding that the `key` is lossy. A row whose workaround is the only remaining trace is still OPEN if the behaviour remains. Do not edit the ledger. **Done when:** every verified cluster has one verdict.
- [x] **Step 5 — Clusters:** Three or more OPEN rows on the same workflow, prompt, or path → one change in `Expected`, not one per row. **Done when:** `Clusters` lists those groups, or `none`.
- [x] **Step 6 — Anything Else:** (a) Commits since the previous report touching `.bkit/core/prompts`, `.bkit/core/workflows`, harvest, or friction writers → one-line verdict each. (b) Bounded ~30 min: a friction shape no step asks about. Class seen on 2 runs → propose a step. **Done when:** `Beyond the Steps` holds both passes, or `none`.

### 🔒 Gate 2: Probes Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, immediately proceed to `Findings`.

- [x] **Steps complete:** every step `[x]`, or an explicit skip with evidence.
- [x] **Evidence:** every FIXED and SUPERSEDED cites `file:line` or a re-run search, not a closed-issue title.
- [x] **Read-only:** no ledger line, `harvest/` file, or product file changed.
- [x] **Gate 2 - Verified:** Every checkbox above independently verified and checked off.

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | Friction is data loss, a security hole, or a broken workflow with no workaround |
| `HIGH` | Still-open behaviour with a workaround. A truncated `key` hiding a second event |
| `MEDIUM` | Repeated cost. A cluster of three or more on one surface |
| `LOW` | Cosmetic, or a row whose surface is gone |

Scale per `.bkit/jsonl.md` § Severity. Carry the row's severity when it is already set and still accurate. Number `friction-{n}`.

<!-- prettier-ignore -->
| ID | Severity | Verdict | Location | Evidence | Expected |
| --- | --- | --- | --- | --- | --- |
| friction-1 | HIGH | OPEN | `.bkit/core/engine/checks/after/host-permissions.ts:281`, `.bkit/core/engine/install/modules/codex.ts:94` | The manager could read worker chats and GitHub but could not send build briefs or update its status comment under the never approval policy.. Recorded 6 times. .bkit/core/engine/checks/after/host-permissions.ts:281 still advises setting Codex approval_policy to "never" or "on-failure", and `never` is the setting that refused the manager's messages and tracker writes. bkit also writes no .codex/config.toml (.bkit/core/engine/install/modules/codex.ts:94). | In host-permissions.ts stop recommending `never` / `on-failure`, and have install / upgrade merge `approval_policy = "on-request"` and the four codex_app tool approvals into the project .codex/config.toml (both in #1282). Tracked: [#1282](https://github.com/cbartens/bkit/issues/1282). |
| friction-2 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:514` | worktrees setup branches off origin/dev, so an owner design revision committed on local dev but not pushed is absent; plan-input embedded the pre-revision design. Recorded 3 times. .bkit/core/engine/commands/workflow/worktrees.ts:514 - worktreeBase always returns origin/dev for design and plan and only logs that local dev is ahead, so an unpushed design revision is still missing from the plan's worktree. The base is deliberate (#639); the missing input is not handled. | worktrees.ts worktreeBase: implement #936's local start base for design / plan, or refuse when the feature's own design differs on local dev. Tracked: [#936](https://github.com/cbartens/bkit/issues/936). |
| friction-3 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2374` | Host worktree isolation blocks subagent writes to the minted build worktree. Recorded 2 times. .bkit/core/engine/commands/workflow/worktrees.ts:2374 and 2402 - only a clean detached host worktree is adopted. A desktop app worktree on its own named branch still gets a second worktree in the main checkout, where the host refuses subagent writes. | worktrees.ts setup: adopt the session's own linked worktree for a build, whatever its branch is called. Tracked: [#1258](https://github.com/cbartens/bkit/issues/1258). |
| friction-4 | HIGH | OPEN | `.bkit/core/prompts/bkit-debug-failure-diagnose.md:99-104`, `.bkit/core/workflows/bkit-build.md:49` | The bkit-debug-failure-diagnose subagent is also stopped by the model provider safeguards in the build workflow, three times in a row on 850-unit-integration-tests.. Recorded 2 times. .bkit/core/prompts/bkit-debug-failure-diagnose.md:99-104 and :187-195 still ask for a running record of every hypothesis with a `Reason` entry, the likely (unproven) trigger of [reasoning_extraction]. The workflows also have no route for an agent the provider stops: **Interrupted review** (.bkit/core/workflows/bkit-build.md:49) covers only turn limits and report repair. | Reword the diagnosis prompt to causes checked, evidence and result (#1272), and add one recovery route for a provider-stopped agent in bkit-build.md and bkit-debug.md, which #1272 does not cover. Tracked: [#1272](https://github.com/cbartens/bkit/issues/1272). |
| friction-5 | HIGH | OPEN | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:104` | A group gate can fail on reused planned tests owned by a later group. Recorded 1 times. A code step still may not edit any planned test (.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:104), and a gate re-run looks for pending takeovers in the current group only. A red caused by a later group's reused test still has no route. | Let the gate re-run in .bkit/core/engine/commands/workflow/decisions.ts see pending takeovers in later groups for the tests that keep the gate red. Tracked: `docs/failures.jsonl` `later-group-takeover-invisible-to-gate-rerun`. |
| friction-6 | HIGH | OPEN | `.bkit/core/workflows/bkit-build.md:885`, `.bkit/core/workflows/bkit-build.md:1042`, `.bkit/core/engine/commands/workflow/steps.ts:2850` | a verify subagent overwrote a live test file with vitest list JSON, and steps finish committed it. Recorded 1 times. .bkit/core/workflows/bkit-build.md:885 and .bkit/core/workflows/bkit-build.md:1042 finish the verify steps without `--docs-only`, the flag .bkit/core/engine/commands/workflow/steps.ts:2850 uses to refuse files outside the logs. A verifier that overwrites a source file still gets it committed. | Pass `--docs-only` on both verify finishes in .bkit/core/workflows/bkit-build.md (already in #1025's plan). Tracked: [#1025](https://github.com/cbartens/bkit/issues/1025). |
| friction-7 | HIGH | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:632`, `.bkit/templates/scripts/ci/bkit-test-awake.mjs:359` | Gate scripts called by absolute path through a symlinked folder do nothing and exit 0, so the gate reads as passed. Recorded 1 times. .bkit/templates/scripts/ci/bkit-gate-changed.mjs:632 and .bkit/templates/scripts/ci/bkit-test-awake.mjs:359 start only when the script path equals its resolved path. Tried with a two-line copy: called by absolute path through a symlinked folder, both conditions are false, so the script does nothing and exits 0. Relative calls work. | Compare real paths (`fs.realpathSync(process.argv[1])`), as .bkit/templates/scripts/secrets/bkit-secrets.mjs:896 does, in every template with this guard. Tracked: `docs/failures.jsonl` `symlink-entrypoint-noop`. |
| friction-8 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tracker.ts:1762`, `.bkit/core/engine/commands/workflow/locks.ts:179`, `.bkit/core/engine/ledgers/journal.ts:289` | A tracker comment that still lands by its fallback writes a friction row each time, without the real reason. Recorded 728 times. .bkit/core/engine/commands/workflow/tracker.ts:1762 writes a friction row through commentDiagnostic (tracker.ts:1604-1660) every time a step comment cannot take the publication lock, although a standalone comment is then posted. .bkit/core/engine/commands/workflow/locks.ts:179 returns no lock at once when `ps` or the git directory cannot be read, and locks.ts:212-215 does the same when the lock file cannot be written. Repeats for two reasons: (1) nothing limits it to once per run; (2) recurrence() (.bkit/core/engine/ledgers/journal.ts:289, {...prior, ts, ...}) copies the previous row, so version, workflow and reference stay frozen at the first occurrence. Every lock row falls on a day of Codex-run workflows, where .git is read-only (.bkit/core/.bkit/providers.md:64); that cause is likely, not proven, because the row drops the reason. #1145 moves the lock out of .git but keeps the row. | In .bkit/core/engine/commands/workflow/tracker.ts commentDiagnostic: write no friction row when the comment still lands by the fallback (log line only), at most one row per run and stage otherwise, and put the real reason in the description. Return the reason from acquirePublicationLock in .bkit/core/engine/commands/workflow/locks.ts. #1145 then removes the likely cause. Tracked: `docs/failures.jsonl` `tracker-comment-nonfatal-friction`. |
| friction-9 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/status.ts:1440`, `.bkit/core/engine/ledgers/journal.ts:181-203`, `scripts/harvest/bkit-harvest.mjs:1457` | build paused for the owner at build.decision. Recorded 547 times. .bkit/core/engine/commands/workflow/status.ts:1440 still calls recordPause on every owner-pause row, and .bkit/core/engine/ledgers/journal.ts:181-203 (pauseFrictionRow) writes a LOW human-confirm friction row. The pause itself is intended (#802 asked for this logging), but the row only copies what status.jsonl already holds: owner-pause / owner-answer rows that the harvest times per stop (scripts/harvest/bkit-harvest.mjs:1457). It names no feature and no question, so nobody can act on it. | Drop the recordPause call in .bkit/core/engine/commands/workflow/status.ts (and pauseFrictionRow in ledgers/journal.ts, the human-confirm writer text in .bkit/core/.bkit/jsonl.md:319 and the Friction lines), leaving owner waits to status.jsonl and the stats. This reverses #802, so the owner decides; #1012 finding E6 names the duplication, and #1034 deliberately left it alone. Tracked: [#1012](https://github.com/cbartens/bkit/issues/1012). |
| friction-10 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2581-2611`, `.bkit/core/engine/commands/workflow/steps.ts:313-331` | bkit:generate failed at a code step's finish. Recorded 238 times. The stale-output half is fixed: .bkit/core/engine/commands/workflow/steps.ts:2581-2611 now refuses the step (d953e79b6, #1197). `bkit:generate` still fails often at finish (18 rows on 28 December after that commit), and .bkit/core/engine/commands/workflow/steps.ts:313-331 records only the exit status, never the failing line, so the rows cannot show the cause. bkit's own repo only. | Put the first error line of `bkit:generate` in the friction row (recordGenerateFriction, .bkit/core/engine/commands/workflow/steps.ts:313); then fix the top cause, an off-pin graphify in the build logs read. Tracked: `docs/failures.jsonl` `steps-finish-bkit-generate-exit-1-flaky`. |
| friction-11 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:114-115`, `.bkit/core/workflows/bkit-build.md:829` | a code step edited a planned test case. Recorded 127 times. The lock works, but agents still trip it: .bkit/core/prompts/bkit-build-plan-tasks.md:114-115 says not to edit planned tests, and the agent learns which one it touched only from the exit 11 refusal at .bkit/core/workflows/bkit-build.md:829, which costs a full extra agent call. Six entries, 127 recorded times, the latest on 2026-12-28. | Have the check the agents already run before handing back (bkit tests changed, .bkit/core/engine/commands/workflow/tests-changed.ts) name any locked planned test they changed, so they restore it in the same turn. #1316 covers the case where the planned test itself is wrong. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-12 | MEDIUM | OPEN | `.bkit/core/engine/commands/lib.ts:705`, `.bkit/core/engine/ledgers/status.ts:1284` | bkit status invocation threw an unhandled error. Recorded 41 times. .bkit/core/engine/commands/lib.ts:705 calls privateDir, which runs mkdir and chmod with no error handling (.bkit/core/engine/ledgers/status.ts:1284). The local Codex session logs show the cause: EPERM on .git/bkit-outbox, because Codex's sandbox keeps .git read-only. The permission profile that prevents it is documented (providers.md) but has to be added by hand; no such error in the local logs after 2026-12-17. | Have install and upgrade write the Codex permission profile (#1282), and turn the privateDir failure in .bkit/core/engine/ledgers/status.ts into a CommandError that names it. Separately, keep the error's first line in the row in .bkit/core/engine/ledgers/journal.ts:153 (#1034). Tracked: [#1282](https://github.com/cbartens/bkit/issues/1282). |
| friction-13 | MEDIUM | OPEN | `.claude/commands/manage.md:478`, `.bkit/core/engine/commands/workflow/tests.ts:2607`, `.bkit/core/workflows/bkit-build.md:141` | Group 4 gaps-fix subagent overran its 20-minute fallback timer twice while machine load was 36-41. Recorded 10 times. .claude/commands/manage.md:478 (v6.4.0) still gives every helper a flat 20-minute timer. .bkit/core/engine/commands/workflow/tests.ts:2607 credits back only waits for the tests lock, and .bkit/core/workflows/bkit-build.md:141 says running time uses up the budget, so a helper slowed by machine load or by its own long test run is still stopped mid-work. #1052 fixed only the lock-wait part. | Let the timer extend while the helper shows progress (new log lines, changed files or a running test), and credit load waits as well as lock waits, in tests progress (.bkit/core/engine/commands/workflow/tests.ts). Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-14 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tracker.ts:213-216` | A rejected BKIT_GH_TOKEN stops every tracker read, because the GitHub MCP fallback uses the same token. Recorded 10 times. .bkit/core/engine/commands/workflow/tracker.ts:213-216 (ghEnv) always replaces gh's own sign-in with BKIT_GH_TOKEN when it is set. A stale token gives HTTP 401 and exit 80, and the written fallback, the GitHub MCP, uses the same token and fails too. Two searches (keyring, GH_TOKEN) found no retry without the token. The stale token itself is the user's setup; the dead end is bkit's. | In .bkit/core/engine/commands/workflow/tracker.ts, on a 401 with BKIT_GH_TOKEN set, retry once with gh's own sign-in, or print "BKIT_GH_TOKEN was rejected: rotate it and restart the host" with the exact command. Tracked: `docs/failures.jsonl` `github-token-rejected-no-fallback`. |
| friction-15 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2680` | A new worktree has no built workspace packages, so its first typecheck or gate fails without a source change. Recorded 9 times. .bkit/core/engine/commands/workflow/worktrees.ts:2680 - setup only installs dependencies. Nothing builds the workspace packages or runs a consumer script, so the first typecheck or test fails on missing packages/*/dist. | worktrees.ts setup: after the install, run a declared consumer script (for example a new bkit:worktree:setup in package.json) and fail setup if it fails. Tracked: `docs/failures.jsonl` `fresh-worktree-packages-not-built`. |
| friction-16 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2665` | a hand commit to a planned test leaves the engine's fingerprint stale, so every later tests step is refused with exit 11 and blames itself. Recorded 6 times. .bkit/core/engine/commands/workflow/steps.ts:2665 compares an earlier task's test with its recorded lines, not with the step's start commit. A hand commit or a dev merge that changed the test is still blamed on the tests step (exit 11). | In .bkit/core/engine/commands/workflow/steps.ts:2665 ignore planned-test changes already committed before the step started, or add a verb that records them. Tracked: `docs/failures.jsonl` `planned-test-lock-treats-dev-merge-edit-as-tests-step-edit`. |
| friction-17 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:907-909`, `.bkit/core/engine/commands/workflow/loops.ts:247-256`, `.bkit/core/.bkit/workflows.md:1374` | Holistic gate went red on two tests outside the branch while another build ran database tests on the shared database without the lock. Recorded 5 times. .bkit/core/workflows/bkit-build.md:907-909 and .bkit/core/engine/commands/workflow/loops.ts:247-256 know only pass or fail: a first red from the environment or a known flake still records FAIL and starts a fix round. A re-run without spending a round exists only after an owner pause (#1038). Also .bkit/core/.bkit/workflows.md:1374 keeps per-file runs out of the tests lock. | Add one bounded, recorded 'environment, run again' outcome for a red gate in .bkit/core/engine/commands/workflow/loops.ts and .bkit/core/workflows/bkit-build.md:907. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-18 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:129` | code helper started a full bkit tests changed gate run in the background although its brief forbade gate-level runs, and handed back with it still holding the shared tests lock. Recorded 4 times. .bkit/core/prompts/bkit-build-plan-tasks.md:129 still tells the code helper to run `bkit tests changed --fallback=bkit:gate:static`, the changed-files gate, which overrides a narrower brief and repeats the group gate. | Replace step 10 in .bkit/core/prompts/bkit-build-plan-tasks.md:129 with the tasks' own test files plus lint and types on changed files, and forbid handing back while its own run is alive. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-19 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-plan-review-2.md:14`, `.bkit/core/workflows/bkit-plan.md:48` | plan-review-2 produced no report on two runs. Recorded 4 times. .bkit/core/prompts/bkit-plan-review-2.md:14 still sets maxTurns 100. .bkit/core/workflows/bkit-plan.md:48 now resumes each interrupted reviewer once (703fcf9c6), which covers one stop. A second stop of the same reviewer, as in this row, goes to the Failure Path. | Raise maxTurns for bkit-plan-review-2 in .bkit/core/prompts/bkit-plan-review-2.md to 200, or have it write each finding to its report as it goes. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-20 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:374-391`, `.bkit/core/engine/commands/workflow/prs.ts:641` | Ship Step 2 waits for CI on a newly opened PR that conflicts with dev, so no run ever starts. Recorded 3 times. .bkit/core/workflows/bkit-ship.md:374-391 (Step 2 sub-step 5) waits 120 s for CI on the PR it just opened. GitHub starts no pull_request run while the PR conflicts, and the no-run exit goes to the Failure Path. Nothing in Step 2 reads `mergeable`; only the merge step does (.bkit/core/engine/commands/workflow/prs.ts:641). #1005 reworks this step but does not mention conflicts. | In .bkit/core/workflows/bkit-ship.md Step 2 sub-step 5: when the new PR is CONFLICTING, skip the CI wait and go to Step 4 (Integrate). Could be added to #1005. Tracked: `docs/failures.jsonl` `ship-entry-ci-on-conflicting-pr`. |
| friction-21 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/step-table.ts:66` | a resume that re-runs Step 3 moves the resume point back to Step 4. Recorded 3 times. .bkit/core/engine/commands/workflow/step-table.ts:66 - build-branch-sync is not marked setup, so a second Step 3 row on resume moves the resume point back to Step 4. bkit-build.md:50 says only Steps 1-2 run again, but that text was already there when this happened. | step-table.ts: mark build-branch-sync setup: true, so a repeated row never moves the resume point. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-22 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts` | Gates started from an agent shell do not go through direnv, so tests that check env values fail before testing anything. Recorded 3 times. .bkit/core/engine/commands/workflow/tests.ts and junit.ts hold no direnv call (grep for "direnv" and "direnv exec" across the engine finds only worktrees.ts:1721), so a gate started from an agent shell without the env files still fails its env-checked tests. | tests.ts and ci/push-gate.ts: when .envrc exists and direnv is installed, start the gate through "direnv exec .", as the pre-push hook does. Tracked: `docs/failures.jsonl` `gate-started-without-direnv`. |
| friction-23 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/journal.ts:153` | bkit tests run threw an unhandled error. Recorded 3 times. .bkit/core/engine/ledgers/journal.ts:153 writes only 'threw an unhandled error' with no error text, so neither cause can be found from the row. | Add the scrubbed first line of the error to `frictionRow` in .bkit/core/engine/ledgers/journal.ts:148. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-24 | MEDIUM | OPEN | `.bkit/core/engine/render/hosts.ts:639`, `.agents/plugins/bkit/skills/manage/SKILL.md:85` | On Antigravity nothing checks that a helper's pinned model is still offered before the start, so a withdrawn model stops the run. Recorded 2 times. .bkit/core/engine/render/hosts.ts:639 starts a helper with its pinned <model>-<effort> through swarm and, when that cannot start, says to report it and leave the role pending. Nothing checks the pin against swarm(action="models") for helpers; only the manage prompt does that, for workers (.agents/plugins/bkit/skills/manage/SKILL.md:85). The model outage itself is Google's. | In ANTIGRAVITY_SUBAGENT_PROTOCOL (.bkit/core/engine/render/hosts.ts), check the pin against the live model list before the spawn and name one allowed fallback, recorded in the step. The no-silent-fallback rule is deliberate, so the owner picks the fallback. Tracked: `docs/failures.jsonl` `antigravity-model-unavailable`. |
| friction-25 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:546`, `.bkit/core/engine/commands/workflow/ledgers.ts` | Pre-worktree bookkeeping scope would commit an unrelated dirty ledger. Recorded 2 times. .bkit/core/workflows/bkit-build.md:546 commits with --scope=core, and .bkit/core/engine/commands/workflow/ledgers.ts bookPathspecs includes docs/*.jsonl, so another task's uncommitted ledger rows in the main checkout are still swept into this run's commit. | ledgers.ts: limit the pre-worktree commit to the run's own rows and log folder. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-26 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3735-3765` | Planned tests were not type-checked until the holistic gate, and no code step may correct them. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:3735-3765 only lints planned test files at the red step (`bkit:lint:file`, when declared). Nothing type-checks them until a later gate. | Type-check the tests step's files at `tests red` (.bkit/core/engine/commands/workflow/tests.ts:3735), so a type error returns to the tests step. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-27 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:359-363` | the build-failure-remediate finish does not run the planned-test check, so a fix step can rewrite a ticked task's planned test with no exit 11, no takeover task and no build-takeover row. Recorded 2 times. .bkit/core/engine/commands/workflow/steps.ts:359-363 lists the code steps that run the planned-test lock, and `build-failure-remediate` is not in it. That step can still rewrite a planned test with no refusal and no record. | Add `build-failure-remediate` to `CODE_STEPS` in .bkit/core/engine/commands/workflow/steps.ts:359 and pass `--plan` on its finish in .bkit/core/workflows/bkit-build.md:1271. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-28 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md` | build has no way to end a run on a decision before its first Decision Pause. Recorded 2 times. .bkit/core/workflows/bkit-build.md's only stop on a decision is inside the Decision Pause (:209-440), which opens on a used-up limit or a gap. A decision changed before that can end the run only through the Failure Path, which marks the issue as failed. #1375 plans a pause command but does not name this case. | Let the planned bkit workflows pause (#1375) end a build at any step when the plan has to change, and route to it from bkit-build.md. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-29 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:252` | the holistic gate's "since the newest passing run" measures from a commit that a resume rebase removed from history. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:252 - newestPass accepts any passing snapshot that still exists, with no check that the branch was rebased since, so the gate still lists dev's own files as changed. | tests.ts newestPass: skip a pass recorded before the latest rebase row and fall back to --changed-since. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-30 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:600` | Ship Step 6.2 mandates appending a SHIPPED feature/roadmap row before the summary verdict routes; a FAIL verdict then goes to the Failure Path, leaving the ledger and docs/roadmap.md recording SHIPPED for an unmerged feature, and re-running the block after a finish reask duplicates the row. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:600 still runs `roadmap feature --workflow=ship --strict` (writes SHIPPED) before the summary verdict is read at :606 and routed to the Failure Path in sub-step 6. No later step corrects the row. #1277 (retire the roadmap) names this call. | Move the `roadmap feature` call in .bkit/core/workflows/bkit-ship.md Step 6 below the PASS/CONCERNS route, or remove it with #1277. Tracked: [#1277](https://github.com/cbartens/bkit/issues/1277). |
| friction-31 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-design.md:472` | A design-review FAIL verdict terminates the run with no path to Apply Review, so a draft with fixable CRITICALs forces a full re-run. Recorded 1 times. .bkit/core/workflows/bkit-design.md:472 sends any design-review FAIL straight to the Failure Path. The plan workflow applies a fixable FAIL and reviews once more; design has no such route, and nothing checks a FAIL whose CRITICALs all have a stated fix. | Give .bkit/core/workflows/bkit-design.md Step 6 the plan workflow's route: a FAIL that a design edit fixes goes to Apply Review and gets one re-review. Tracked: `docs/failures.jsonl` `design-review-fail-no-repair`. |
| friction-32 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:1465`, `.bkit/issues.js`, `docs/roadmap.md` | build Step 15's roadmap mirror commits the roadmap row to dev while the run's PR is still open, so the PR reports CONFLICTING against dev. Recorded 1 times. .bkit/core/workflows/bkit-build.md:1465 still runs roadmap mirror (the phase row lands on dev) before the run's PR is opened. .gitattributes:21-22 sets merge=union for .bkit/issues.jsonl and docs/roadmap.md, but that only helps local merges; GitHub's own merge check does not use it, so the PR can still show a conflict. | Remove the roadmap mirror call from .bkit/core/workflows/bkit-build.md when docs/roadmap.md and .bkit/issues.jsonl are retired (#1277). Tracked: [#1277](https://github.com/cbartens/bkit/issues/1277). |
| friction-33 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/ledgers.ts:166`, `.bkit/core/workflows/bkit-ship.md` | Ship's docs sync edits .bkit doc files that ship's bookkeeping commit does not include, so they stay uncommitted. Recorded 1 times. .bkit/core/engine/commands/workflow/ledgers.ts:166 stages only docs/*.md plus the repo's ciSkipPaths for --scope=pr; bkit's own ciSkipPaths holds CHANGELOG.md and README.md, so .bkit/* doc edits by the docs sync stay uncommitted. .bkit/core/workflows/bkit-ship.md Step 8 (:663-680) has no check for left-over edits. | In .bkit/core/workflows/bkit-ship.md Step 8, commit the paths the docs-sync step reported (or stop on left-over edits) instead of relying on the fixed list in .bkit/core/engine/commands/workflow/ledgers.ts. Tracked: `docs/failures.jsonl` `ship-docs-sync-commit-scope`. |
| friction-34 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:3046` | ship Step 13 `branches sync-dev` silently skipped because the main checkout was left bare. Recorded 1 times. .bkit/core/engine/commands/workflow/branches.ts:3046 - sync-dev still exits 0 with devLocal "skipped" and only logs it, so ship reports success with local dev left behind. | branches.ts syncDevVerb: return a distinct result that ship shows in its summary. Tracked: [#849](https://github.com/cbartens/bkit/issues/849). |
| friction-35 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:661-680`, `.bkit/core/prompts/bkit-ship-update-docs.md` | ship docs sync edits a docs table row with padding, so the Step 8 bookkeeping push is refused by format:tables:check. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:661-680 (Step 8): any refused push other than exit 81 goes to the Failure Path. No step formats the docs that .bkit/core/prompts/bkit-ship-update-docs.md edited, so a padded table row can still end the run. | Run the repo's table formatter on the edited docs before the commit in .bkit/core/workflows/bkit-ship.md Step 8. Tracked: `docs/failures.jsonl` `ship-bookkeeping-push-refused`. |
| friction-36 | MEDIUM | OPEN | `.agents/rules.md:110`, `.bkit/core/hooks/guardrails-tiers.js:221` | No rule or guard stops a helper from deleting a local git tag, which every worktree of the clone shares. Recorded 1 times. Nothing stops it. .agents/rules.md:110 (Destructive git) does not name tags; searches for "git tag" and "tag -d" found nothing in the rules, prompts or .bkit/core/.bkit docs, and .bkit/core/hooks/guardrails-tiers.js:221 covers only pushing a release tag. | Name local tag and branch deletion in the Destructive git rule (.bkit/core/.agents/rules.md): test a tagless clone in a scratch clone. Tracked: `docs/failures.jsonl` `shared-git-tag-delete`. |
| friction-37 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/fids.ts:1033` | plan-stale-main-omits-current-design. Recorded 1 times. .bkit/core/engine/commands/workflow/fids.ts:1033 - "fids design" looks only in the current working tree, so a design landed on origin/dev is reported as absent when local dev is behind, and bkit-plan.md:197 then plans without it. | fids.ts design verb: also read origin/dev after a fetch, or stop when the design exists only there. Tracked: [#1009](https://github.com/cbartens/bkit/issues/1009). |
| friction-38 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:4067-4119`, `.bkit/core/workflows/bkit-build.md:325-327` | tests green lists the TEST FIRST tests of an accepted, unfixable challenge task as unproven, so each such task asks the owner twice. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:4067-4119 audits every TEST FIRST test and never checks whether the task was accepted; .bkit/core/workflows/bkit-build.md:325-327 only ticks an accepted challenge task and writes no TEST EXCEPTION. The owner is still asked again at Step 15. #1299 fixed only the follow-up gap after a TEST EXCEPTION. | In `tests green` (.bkit/core/engine/commands/workflow/tests.ts:4067) skip the tests of tasks a decision file records as accepted. Tracked: `docs/failures.jsonl` `accepted-task-still-audited`. |
| friction-39 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/challenge.ts:754`, `.bkit/core/workflows/bkit-build.md`, `.claude/commands/manage.md` | a review finding from outside the build's own reviewers has no route into the build workflow. Recorded 1 times. Only the two challenge reports enter .bkit/core/engine/commands/workflow/challenge.ts:754, and Decision Pause fix tasks come only from the build's own questions. Neither .bkit/core/workflows/bkit-build.md nor .claude/commands/manage.md has a step that turns a finding from the orchestrator, manager or an outside reviewer into a fix task; it still has to be slipped into a reviewer's context by hand. | Let challenge merge take an extra findings file (for example --extra) in .bkit/core/engine/commands/workflow/challenge.ts, and name it in bkit-build.md Step 11. Tracked: `docs/failures.jsonl` `outside-finding-no-route`. |
| friction-40 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tasks.ts:1008-1016` | bkit tasks currency prints a shared file's full diff again under every task, which can stall the plan-current helper. Recorded 1 times. .bkit/core/engine/commands/workflow/tasks.ts:1008-1016 still prints the full diff of every matched path under each task, so a file shared by many tasks is repeated for each one. | Print each changed file's diff once in .bkit/core/engine/commands/workflow/tasks.ts and have the tasks refer to it by path. Tracked: `docs/failures.jsonl` `currency-duplicate-hunks`. |
| friction-41 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-plan-review-1.md:90`, `.bkit/core/engine/commands/workflow/tests.ts:1421`, `.bkit/core/workflows/bkit-build.md:916-925` | A build has no route for a red test that only a later task group can clear. Recorded 1 times. The plan reviewer is told to flag this (.bkit/core/prompts/bkit-plan-review-1.md:90, since 1 November, before this row), but it was missed. `tests plan-check` (.bkit/core/engine/commands/workflow/tests.ts:1421) has no such check, and .bkit/core/workflows/bkit-build.md:916-925 has no route for a red that only a later group clears. | Give a red gate whose failing test a later group's task names a recorded route in .bkit/core/workflows/bkit-build.md:916, instead of a fix round. Tracked: `docs/failures.jsonl` `cross-group-test-dependency`. |
| friction-42 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-build.md:421-426` | the Stop route ends at step 8 and skips the step 9 lock release, so a resume in the same session is locked out for 30 minutes. Recorded 1 times. .bkit/core/workflows/bkit-build.md:421-426 says every Stop ends by releasing the lock, but v6.2.0 already said so in near-identical words and the agent still skipped it. The release remains a separate prose step. | Release the lock inside the engine call that ends a paused run (#1375). Tracked: [#1375](https://github.com/cbartens/bkit/issues/1375). |
| friction-43 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/test-identity.ts:461` | planned test names 'A › B' read as missing when written as nested describe/it. Recorded 1 times. .bkit/core/engine/commands/workflow/test-identity.ts:461 matches a planned name exactly or as a suffix, so `A › B` never matches a reported `A > B`, and `tests plan-check` accepts the wrong separator. | Refuse `›` in TEST FIRST names in `checkPlanText` (.bkit/core/engine/commands/workflow/tests.ts:1421), as proposed on #1162. Tracked: `docs/failures.jsonl` `plan-check-accepts-unmatchable-suite-separator`. |
| friction-44 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-install-skills.md`, `.bkit/core/workflows/bkit-build.md:732` | The build's install-skills step can install a skill from an unverified personal repo, and nothing checks it. Recorded 1 times. The bar is prompt text only: .bkit/core/prompts/bkit-build-install-skills.md step 6 says never to accept an unverified personal repo, and the agent ignored it. The finish step (.bkit/core/workflows/bkit-build.md:732) checks the report file, not skills-lock.json, and there is no route to undo a bad install. | Have `steps finish` for build-install-skills compare skills-lock.json with the step's start: refuse a new source outside the approved list and any change to existing entries. Tracked: `docs/failures.jsonl` `skill-install-bar-unchecked`. |
| friction-45 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:2718-2730`, `.bkit/core/workflows/bkit-build.md` | A plan task with an owner-approved bkit.workflows edit in package.json cannot be committed by the build: steps finish exits 13 (EXIT_WORKFLOWS_CHANGED) and the workflow has no route for it. Recorded 1 times. .bkit/core/engine/commands/workflow/steps.ts:2718-2730 refuses any step commit that changes bkit.workflows in package.json (exit 13), with no exception for an owner-approved plan task. .bkit/core/workflows/bkit-build.md never mentions exit 13, and tests plan-check does not warn about such a task, so the build finds out only at commit time. | Have tests plan-check (.bkit/core/engine/commands/workflow/tests.ts) refuse a task that edits bkit.workflows, naming the way to make that edit, and route exit 13 in bkit-build.md. Tracked: `docs/failures.jsonl` `approved-settings-edit-blocked`. |
| friction-46 | MEDIUM | OPEN | `.bkit/core/.bkit/workflows.md:1166`, `.claude/commands/manage.md:194` | Two texts disagree on who answers a build plan review with `ask: true` in a managed run: .bkit/workflows.md says the manager, the manage prompt says only the owner. Recorded 1 times. .bkit/core/.bkit/workflows.md:1166 gives `ask:build.plan` to the manager, while .claude/commands/manage.md:194 (v6.4.0) says to ask the owner and never answer it as the manager. The other four manage prompts match the Claude one. | Align § Decisions and worker pauses step 4 of the five manage prompts with the authority table; #1376 already names this contradiction and the owner decision behind it. Tracked: [#1376](https://github.com/cbartens/bkit/issues/1376). |
| friction-47 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/telemetry.ts:936` | A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it. Recorded 1 times. .bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it. | Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied. Tracked: `docs/failures.jsonl` `agent-decision-recorded-as-owner`. |
| friction-48 | MEDIUM | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:527-541`, `scripts/gate/bkit-gate-changed.mjs:723-733` | The changed-file gate runs every test file twice that both imports and names a changed file, because its `named` stage does not leave out what its `related` stage has just run. Recorded 1 times. .bkit/templates/scripts/ci/bkit-gate-changed.mjs:527-541 builds the `named` list without leaving out files the `related` run just ran; scripts/gate/bkit-gate-changed.mjs:723-733 does the same. | Take files a passing `related` run reported out of the `named` batch, in both copies. This changes a check, so the owner must approve it. Tracked: `docs/failures.jsonl` `gate-runs-tests-twice`. |
| friction-49 | MEDIUM | OPEN | `.bkit/core/engine/ledgers/journal.ts:153`, `.bkit/core/engine/commands/lib.ts:887` | An unhandled engine error writes a friction row without the error text, so its cause cannot be found. Recorded 1 times. The original error cannot be recovered: .bkit/core/engine/ledgers/journal.ts:153 writes only "threw an unhandled error", and .bkit/core/engine/commands/lib.ts:887 passes no message to frictionRow. Open part is the missing reason; whether the underlying `bkit tests run` crash still exists is unknown. | Pass the redacted first line of the error to frictionRow in .bkit/core/engine/commands/lib.ts and put it in the description (.bkit/core/engine/ledgers/journal.ts). Tracked: `docs/failures.jsonl` `engine-friction-row-drops-reason`. |
| friction-50 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md:320`, `.bkit/core/engine/commands/workflow/branches.ts:2745` | Ship Step 2 push is blocked by the capability-register check once the branch has an open PR, before Step 4 can regenerate the register. Recorded 1 times. .bkit/core/workflows/bkit-ship.md:320 - Step 2 pushes the reconciled branch, but the merge of dev and bkit:generate run only in Step 4. .bkit/core/engine/commands/workflow/branches.ts:2745 regenerates only when the remote feature branch had to be merged, so a stale register is still refused by the hook. | branches.ts reconcileFeature: run bkit:generate and commit its output before returning, even when no merge was needed. Tracked: `docs/failures.jsonl` `ship-push-before-generate`. |
| friction-51 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/engine/commands/workflow/runs.ts:1581-1595` | Ship Step 12 sends a squash-commit CI run that a job time limit cancelled to the Failure Path, with no route to re-run it. Recorded 1 times. .bkit/core/workflows/bkit-ship.md Step 12 sub-step 1 (:938-952) sends exit 12 to the Failure Path with /bkit-debug and every other code to the plain Failure Path. .bkit/core/engine/commands/workflow/runs.ts:1581-1595 only tells a cancelled capstone from a failed one, so a run whose job was cancelled by a time limit looks like red code. No re-run route. | Have `runs gate` (.bkit/core/engine/commands/workflow/runs.ts) report cancelled or timed-out jobs separately, and add one re-run of the failed jobs in .bkit/core/workflows/bkit-ship.md Step 12. Tracked: `docs/failures.jsonl` `ship-close-cancelled-squash-ci`. |
| friction-52 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:107`, `.agents/rules.md:140` | The build's code prompt logs BLOCKED for a missing secret without naming the direnv probe, so a set secret can read as missing. Recorded 1 times. .bkit/core/prompts/bkit-build-plan-tasks.md:107 tells the agent to log BLOCKED for a missing secret without naming the direnv probe. The probe is in .agents/rules.md:140, but the prompt sends the agent only to the part of that file after bkit:end. | bkit-build-plan-tasks.md: add the "Check secrets first" clause that bkit-design-spike.md:54 already carries. Tracked: `docs/failures.jsonl` `code-prompt-blocked-without-direnv-probe`. |
| friction-53 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/runs.ts:2680-2696`, `.bkit/core/workflows/bkit-ship.md:305-322` | A ship run whose pull request the owner squash-merged by hand while the run waited at the merge gate has no route to Step 11: the gate answers stale base (exit 19) and routes to Step 3, whose push would recreate the deleted feature branch.. Recorded 1 times. .bkit/core/engine/commands/workflow/runs.ts:2680-2696: the ship gate checks the base before anything else and answers stale base; two searches (MERGED, mergeStateStatus) find no merged-PR check in runs.ts. The route returns to Step 3. On resume, .bkit/core/workflows/bkit-ship.md:305-322 pushes the branch before it looks for a merged PR, which would recreate a deleted branch. | In .bkit/core/engine/commands/workflow/runs.ts gate, return an "already merged" result when the PR state is MERGED and route it to Step 11 in .bkit/core/workflows/bkit-ship.md; in Step 2 look for a merged PR before the push. Tracked: `docs/failures.jsonl` `ship-pr-merged-by-hand`. |
| friction-54 | MEDIUM | OPEN | `.bkit/core/prompts/bkit-design-spike.md:34`, `.bkit/templates/slop-scan.config.js` | A design spike's probe code under docs/plans/**/spike/ is read by the slop and dead-code gates, which refuse the push. Recorded 1 times. .bkit/core/prompts/bkit-design-spike.md:34 keeps probe code under the tracked logs folder, and .bkit/templates/slop-scan.config.json:2 does not ignore it. Design no longer pushes its branch, but the code still lands on dev, where dead-code and slop gates read it. | slop-scan.config.json template: ignore docs/plans/**/spike/**, and say in templates.md to add the same to knip. Tracked: `docs/failures.jsonl` `spike-code-reds-gates`. |
| friction-55 | MEDIUM | OPEN | `.bkit/core/engine/commands/land.ts:224` | bkit branches land always runs git push origin dev, so a land the owner wanted kept local had to be run with the push URL pointed at a nonexistent path. Recorded 1 times. .bkit/core/engine/commands/land.ts:224 - a landing always ends in a push to dev. Other sessions' commits no longer ride along, but there is still no way to keep a landing local. | branches.ts land: the local landing target described in #937. Tracked: [#937](https://github.com/cbartens/bkit/issues/937). |
| friction-56 | MEDIUM | OPEN | `.bkit/core/workflows/bkit-debug.md:213`, `.bkit/core/workflows/bkit-debug.md:122` | bkit workflows has no stop or pause verb, so an owner stopping a run mid-step goes through workflows fail: a workflow-failed row, the bkit:failed label and a Workflow Failure comment. Recorded 1 times. Fixed for the fix-loop question: .bkit/core/workflows/bkit-debug.md:213 keeps the run IN_PROGRESS on an owner Stop. Still open for a stop in the middle of any other step: the only written ending is `workflows fail` (.bkit/core/workflows/bkit-debug.md:122), and there is no pause command. | Add `bkit workflows pause` as #1375 plans. Tracked: [#1375](https://github.com/cbartens/bkit/issues/1375). |
| friction-57 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/plan-versions.ts:12`, `.bkit/core/engine/commands/workflow/workflows.ts:3309`, `.bkit/core/engine/commands/workflow/workflows.ts:2473` | Promote picks the highest-numbered plan draft in the folder, even when an older run left it. Recorded 1 times. .bkit/core/engine/commands/workflow/plan-versions.ts:12 picks the highest version number in the folder, whichever run wrote it, and .bkit/core/engine/commands/workflow/workflows.ts:3309 uses that for promote. Current plan runs write only v1 and v2, so it bites when an older bkit left a v3 or v4 plan draft. Only build runs move earlier files away (.bkit/core/engine/commands/workflow/workflows.ts:2473). | Move an earlier run's plan and design drafts aside when a new run starts, in .bkit/core/engine/commands/workflow/workflows.ts, as it does for build files. Tracked: `docs/failures.jsonl` `promote-picks-stale-draft`. |
| friction-58 | MEDIUM | OPEN | `.bkit/core/docs/templates/bkit-plan.md:93`, `.bkit/core/prompts/bkit-build-plan-tasks.md:83` | A plan task that writes to production reaches the build without the owner being asked. Recorded 1 times. A task that writes to production still reaches the build without the owner being asked. The plan template has a line only for sensitive files (.bkit/core/docs/templates/bkit-plan.md:93), and .bkit/core/prompts/bkit-build-plan-tasks.md:83 forbids a production data write without approval but gives it no `BLOCKED` route like the one for sensitive files at :106. | Have bkit-plan-generate list each production write next to `Sensitive-file changes` in the plan template, so the owner approves it at the plan review. Tracked: `docs/failures.jsonl` `production-write-task-not-routed`. |
| friction-59 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/plan-blocks.ts:149` | plan-check splits Reuse Inventory cells on an escaped \| and misreads the Decision column. Recorded 1 times. .bkit/core/engine/commands/workflow/plan-blocks.ts:149 still splits a table row on every "\|", including an escaped one, so the columns shift. | Split only on unescaped pipes in tableCells (.bkit/core/engine/commands/workflow/plan-blocks.ts), as audit-report.ts:223 does. Tracked: `docs/deferrals.jsonl` `1178-plans-carry-issue-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-138`. |
| friction-60 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3800`, `.bkit/core/engine/commands/workflow/test-identity.ts:78` | a taken-over test whose code is already in HEAD can never be proven red. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:3800 still records such a test as `taken-over`, not proven failing. It is not forced to the owner, though: .bkit/core/engine/commands/workflow/test-identity.ts:78 counts that state as proven, as v6.3.0 did, so today nobody is asked at all. | Run the automatic pre-fix replay (`tests replay`) for `taken-over` tests too; #927 covers proof on older code. Tracked: `docs/failures.jsonl` `takeover-test-never-required-red`. |
| friction-61 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/summary-findings.ts:35-41` | summary-findings.js ignores build-decision Fix task mappings on challenge overflow and ignores passing holistic verify after group takeover. Recorded 1 times. .bkit/core/engine/commands/workflow/summary-findings.ts:35-41 (taskVerified) accepts only a passing verify of the task's own group and ignores a later whole-plan verify. Overflow findings still need a plan task with exactly matching title, severity and location (:455). Fixed findings are then reported as unresolved. | Accept a later passing build-plan-verify-holistic in taskVerified, and use the decision file's Fix task mapping, in .bkit/core/engine/commands/workflow/summary-findings.ts. Tracked: `docs/failures.jsonl` `summary-finding-unresolved`. |
| friction-62 | LOW | OPEN | `.bkit/core/engine/ledgers/journal.ts:289` | A repeated friction row keeps the first occurrence's test name, bkit version and commit, so repeats cannot be told apart. Recorded 47 times. The exit 11 refusal is intended. The logger is wrong: .bkit/core/engine/ledgers/journal.ts:289 copies the first row on every repeat, so all repeats show the first occurrence's test name, bkit version and commit. | In `recurrence()` (.bkit/core/engine/ledgers/journal.ts:272) take `description`, `bkit` and `run` from the new row. #1144 rewrites the same function's counts but does not cover this. Tracked: `docs/failures.jsonl` `recurrence-row-keeps-first-text`. |
| friction-63 | LOW | OPEN | `.bkit/core/engine/commands/ci/ci.ts:1057`, `.bkit/core/engine/commands/lib.ts:1031` | bkit ci push-gate exited 75. Recorded 11 times. .bkit/core/engine/commands/ci/ci.ts:1057 - push-gate declares no exitCodes although its summary says 75, 73 and 124 can mean the lock wrapper gave up, so .bkit/core/engine/commands/lib.ts:1031 logs each lock wait (75) or killed run (143) as a tool failure. | ci.ts push-gate: declare 73, 75, 124 and 143 in exitCodes so they are not written as friction. Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-64 | LOW | OPEN | `.bkit/core/engine/ledgers/status.ts:879`, `.bkit/core/.bkit/workflows.md:315` | design paused for the owner at design.Q3 clashes with decision 1276-add-your-mobile-task-stays-and-depends-on-sms-255 (found after the brainstorm). Recorded 10 times. The pause reason is free text: .bkit/core/engine/ledgers/status.ts:879 returns no problems for any owner-pause row, so a run put a whole question in `reason` and it became its own friction key (journal.ts:191-195). The allowed reasons are only listed in prose at .bkit/core/.bkit/workflows.md:315. | In .bkit/core/engine/ledgers/status.ts, refuse an owner-pause `reason` outside the documented list with a usage error naming the allowed values (already planned in #1034, entries 8-10). Tracked: [#1034](https://github.com/cbartens/bkit/issues/1034). |
| friction-65 | LOW | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:58` | A build subagent edited engine source with a Python string-replace script instead of the edit tool. Recorded 3 times. The rule is in the prompt (.bkit/core/prompts/bkit-build-plan-tasks.md:58, Edit tools) but nothing stops a scripted source edit: the hook only prints an advisory. Seen again on 6.3.0. | Measure the rate, then turn the advisory into a check (#1326; ledger row 958-agents-edit-source-files-through-the-shell). Tracked: [#1326](https://github.com/cbartens/bkit/issues/1326). |
| friction-66 | LOW | OPEN | `.bkit/core/engine/commands/workflow/decisions.ts:790` | decisions apply --by=rerun always credits the owner. Recorded 3 times. .bkit/core/engine/commands/workflow/decisions.ts:790 - the re-run answer always reads "the owner resumed the run", even when the next line records it as the manager's. | decisions.ts answerRerun: name the owner or the manager from the same check that sets who answered. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-67 | LOW | OPEN | `.bkit/core/workflows/bkit-build.md:139`, `.agents/plugins/bkit/skills/manage/SKILL.md:100`, `.bkit/core/engine/render/hosts.ts:639` | Nothing tells an Antigravity helper not to wait on the swarm while its own command runs in the background. Recorded 2 times. Lock waits no longer use up the helper's time (tests progress, .bkit/core/workflows/bkit-build.md:139). Still open: nothing tells an Antigravity helper not to call swarm_wait while its own command runs in the background. That rule exists only for the manager (.agents/plugins/bkit/skills/manage/SKILL.md:100), and .bkit/core/engine/render/hosts.ts:639 lacks it. | Add the manager's rule (end the turn when a command goes to the background) to ANTIGRAVITY_SUBAGENT_PROTOCOL in .bkit/core/engine/render/hosts.ts. Tracked: `docs/failures.jsonl` `antigravity-swarm-wait-parks-helper`. |
| friction-68 | LOW | OPEN | `.bkit/core/engine/commands/workflow/context.ts:2015-2018` | The footer of a shortened test log does not name the kept original, so the real cause can be missed. Recorded 2 times. The engine now keeps the whole log and records its path as `raw`, but the cut file does not say so: the footer in .bkit/core/engine/commands/workflow/context.ts:2015-2018 only says to re-run the source, and the diagnosis prompt never mentions the kept original. The native detail that lived only in the consumer's own tmp logs is the consumer's. | Name the kept original's path in the TRUNCATED footer written by clampFile in .bkit/core/engine/commands/workflow/context.ts. Tracked: `docs/failures.jsonl` `clamped-log-hides-original`. |
| friction-69 | LOW | OPEN | `.bkit/core/workflows/bkit-debug.md:573` | mcp search_issues returned 0 hits twice for a one-sentence failure description, so context-related was None. Recorded 2 times. .bkit/core/workflows/bkit-debug.md:573, bkit-plan.md:344 and bkit-design.md:386 still demand one natural-language sentence, "never a keyword list", with no second try when it returns nothing. #1380 (context research agent) tries new terms after a weak result. | Until #1380 lands: on zero hits, search once more with 2-4 keywords in those three workflow steps. Tracked: [#1380](https://github.com/cbartens/bkit/issues/1380). |
| friction-70 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:2026`, `.bkit/core/engine/commands/workflow/tasks.ts:728` | tests green's delete-still-referenced check floods on a generic file name, and the task it gaps can never tick. Recorded 2 times. The flood is fixed (.bkit/core/engine/commands/workflow/tests.ts:2026 searches by import path, 0421eb169, #1223). What remains: .bkit/core/engine/commands/workflow/tasks.ts:728 skips every task the report lists as gapped, so a gap that verify has cleared still leaves its task unticked. | Let the verify finish tick a task whose gap the verifier cleared (.bkit/core/engine/commands/workflow/tasks.ts, preparePlanTick). Tracked: `docs/failures.jsonl` `verify-finish-green-skips-task-verify-cleared`. |
| friction-71 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:1930-2060` | tests green flags delete-still-referenced when a plan DELETE line removes a block inside a function, so the task stays unticked. Recorded 2 times. .bkit/core/engine/commands/workflow/tests.ts:1930-2060 `deleteGaps` searches for the bare symbol a DELETE line names and cannot tell a block removed inside a kept function from the function itself. | In `deleteGaps` (.bkit/core/engine/commands/workflow/tests.ts:1930) skip the reference check when the line names a block or line range inside the symbol. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-72 | LOW | OPEN | `.bkit/core/engine/commands/workflow/step-table.ts:297` | a holistic fix that only touches a planned test loops on Try again; rerun records an owner resume that did not happen. Recorded 2 times. .bkit/core/engine/commands/workflow/step-table.ts:297 - an open takeover redirects only the holistic and continue routes. "Try again" at a holistic pause still goes to the gaps fix, which may not edit a planned test. The wrong owner credit is `decisions-apply-rerun-says-owner-resumed/build-decision`. | step-table.ts resolveDecisionTarget: send retry to build-plan-tasks when a takeover is open. Tracked: [#1196](https://github.com/cbartens/bkit/issues/1196). |
| friction-73 | LOW | OPEN | `.bkit/core/engine/commands/workflow/status.ts:132` | The ship close gate exits 3 when the main checkout is bare. Recorded 1 times. .bkit/core/engine/commands/workflow/status.ts:132 - readStatusRowsAt needs a work tree (rev-parse --show-toplevel), and bkit-ship.md:978 still points the close gate at the main checkout, so it exits 3 there when that checkout is bare. | status.ts readStatusRowsAt: fall back to the git dir when there is no work tree, since it reads from --ref. Tracked: `docs/failures.jsonl` `close-gate-in-bare-checkout`. |
| friction-74 | LOW | OPEN | `.bkit/core/prompts/bkit-design-spike.md` | A design spike's probe code under docs/plans/**/spike/ is read by the slop and dead-code gates, which refuse the push. Recorded 1 times. slop-scan.config.json:2 lists the ignored paths and docs/plans/**/spike/ is not among them (the shipped template is the same). .bkit/core/prompts/bkit-design-spike.md says nothing about catch blocks. | Add docs/plans/**/spike/** to ignores in slop-scan.config.json and .bkit/templates/slop-scan.config.json. Tracked: `docs/failures.jsonl` `spike-code-reds-gates`. |
| friction-75 | LOW | OPEN | `.bkit/core/workflows/bkit-design.md:32` | A design run ends when the one retry of a read-only helper script fails, even when the document is fine. Recorded 1 times. .bkit/core/workflows/bkit-design.md:32 still ends the run when the one retry of a read-only helper script fails. Here two slips in the agent's own check script lost a design run whose document was fine. | Allow two corrected retries for a read-only helper in .bkit/core/workflows/bkit-design.md, matching Bounded correction, or let the engine check the Requires sections. Tracked: `docs/failures.jsonl` `readonly-helper-one-retry`. |
| friction-76 | LOW | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:2469` | branches sync --merge fails the ship when bkit:generate waits 60s on another worktree machine lock. Recorded 1 times. package.json:67 now passes the host's lock wait to the render tests, which is 1200 s on Claude, but other hosts keep the 60 s default. .bkit/core/engine/commands/workflow/branches.ts:2469 still turns a lock wait that ran out into exit 25, which ship sends to its Failure Path. | branches.ts regenerate: return 81 (run again) when bkit:generate stopped on the lock. Tracked: `docs/failures.jsonl` `generate-lock-timeout`. |
| friction-77 | LOW | OPEN | `.bkit/core/engine/commands/workflow/locks.test.ts:100` | Holistic gate 6 went red on two load-sensitive tests in files this branch does not touch; re-run after a load wait passed. Recorded 1 times. .bkit/core/engine/commands/workflow/locks.test.ts:100 still uses `timeoutMs: 30`. The load wait before test starts (#1225) makes the failure rarer but does not remove it. | Raise or remove the 30 ms margin in .bkit/core/engine/commands/workflow/locks.test.ts:100. Tracked: `docs/deferrals.jsonl` `1225-load-sensitive-tests-assert-behaviour`. |
| friction-78 | LOW | OPEN | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts` | Holistic gate went red on the pnpm pack leg of the published-tarball test while other builds were testing; it passed alone. Recorded 1 times. The flake is still recorded as unsettled: the test runs `pnpm pack` through Corepack and hides its error output (.bkit/core/engine/audits/repo/release-workflow.integration.test.ts). Not re-run here. | Show the command's error output in that test and stop it depending on a Corepack download (#1328). Tracked: `docs/failures.jsonl` `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts published tarball excludes test sources (pnpm pack)`. |
| friction-79 | LOW | OPEN | `.bkit/core/engine/commands/workflow/plans.ts:705`, `.bkit/core/workflows/bkit-design.md:656` | Step 11 plan-list comment needs the GitHub MCP, which failed to connect (401); posted the printed commentFile byte for byte with keyring gh instead. Recorded 1 times. .bkit/core/engine/commands/workflow/plans.ts:705 still describes the comment as "posted via MCP by the workflow", and .bkit/core/workflows/bkit-design.md:656 prints a file for the agent to post. It is the one design comment without --post. #1007 item N11 records it. | Add --post to `bkit plans comment` in .bkit/core/engine/commands/workflow/plans.ts and use it in .bkit/core/workflows/bkit-design.md Step 11. Tracked: [#1007](https://github.com/cbartens/bkit/issues/1007). |
| friction-80 | LOW | OPEN | `.bkit/core/prompts/bkit-ship-conflict-resolve.md:65`, `.bkit/core/.bkit/workflows.md:886`, `.claude/commands/manage.md:454` | The manage prompt sends build workers to ship's conflict resolver, whose inputs exist only in a ship run. Recorded 1 times. .bkit/core/prompts/bkit-ship-conflict-resolve.md:65 still commits the merge itself and needs the ship run's status.jsonl and report path. Leaving it out of /bkit-build is deliberate (.bkit/core/.bkit/workflows.md:886), but .claude/commands/manage.md:454 tells build workers to use it in a build worktree, where those inputs do not exist. | Say in .claude/commands/manage.md § Review and land which inputs to pass, or give the resolver a mode that stops before the commit. Tracked: `docs/failures.jsonl` `conflict-resolver-ship-only`. |
| friction-81 | LOW | OPEN | `.bkit/core/workflows/bkit-debug.md:894`, `.claude/commands/manage.md:462` | The manager prompt's worker line forbids modifying dev under publish=false, but /bkit-debug adopts dev in place and commits its run there; its Step 11 close on dev also pushes. Recorded 1 times. .bkit/core/workflows/bkit-debug.md:894 still pushes dev at close and the workflow has no publish=false route. The manage prompt now avoids the clash by never starting /bkit-debug under `Landing: local` (.claude/commands/manage.md:462 in v6.4.0), so local runs have no debug workflow. | Give .bkit/core/workflows/bkit-debug.md a publish=false close that commits on dev without `branches push`, then drop the manage workaround (#938). Tracked: [#938](https://github.com/cbartens/bkit/issues/938). |
| friction-82 | LOW | OPEN | `.bkit/core/workflows/bkit-build.md:390`, `.bkit/core/engine/commands/workflow/steps.ts:2410` | A decision row's route field is passed by hand, and most wrong values are written without a check. Recorded 1 times. .bkit/core/workflows/bkit-build.md:390 passes --field=route by hand, and .bkit/core/engine/commands/workflow/steps.ts:2410 checks it only when it says continue. Any other wrong value is written to the append-only log. | Have steps finish work out the route from the decision file itself in .bkit/core/engine/commands/workflow/steps.ts, instead of taking --field=route. Tracked: `docs/failures.jsonl` `decision-route-hand-set`. |
| friction-83 | LOW | OPEN | `.bkit/core/engine/checks/status-holes.ts:237` | The build completeness check reports missing evidence with an empty command name, because it reads the quoted --bkit argument of `loops next` as a command of its own. Recorded 1 times. .bkit/core/engine/checks/status-holes.ts:237 (requiredCalls) splits on every quoted {BKIT}, so --bkit="{BKIT}" at the end of the loops next calls counts as a second call with no name. 12 of the 42 missing calls in one run were such empties. | Ignore a {BKIT} token that is a flag's value in requiredCalls (.bkit/core/engine/checks/status-holes.ts). Tracked: [#1015](https://github.com/cbartens/bkit/issues/1015). |
| friction-84 | LOW | OPEN | `.bkit/core/engine/commands/workflow/summary.ts:226` | The Steps table of build-summary.md lists each build challenge round as a row with the same name and `Attempts` 1, so a challenge that ran twice looks like a duplicated row. Recorded 1 times. .bkit/core/engine/commands/workflow/summary.ts:226 (stepGroups) keeps challenge rounds apart in its key but leaves the round out of the label, so the Steps table shows identical rows. | Add the round to the row label in stepGroups (.bkit/core/engine/commands/workflow/summary.ts). Tracked: `docs/failures.jsonl` `summary-round-label`. |
| friction-85 | LOW | OPEN | `.bkit/core/engine/checks/status-holes.ts:323-324`, `.bkit/core/workflows/bkit-debug.md` | Completeness audit misses the real post-finalise context gate. Recorded 1 times. .bkit/core/engine/checks/status-holes.ts:323-324 (isFinish) still counts only `steps finish` and `steps done` as the end of a step. .bkit/core/workflows/bkit-debug.md Step 4 ends with `context finalise` and then runs its gate (:602), so the gate is credited to the next step and reported missing. #1015 covers false flags in general but does not name this case. | Count `context finalise --record` as a finish in isFinish and stepWrites (.bkit/core/engine/checks/status-holes.ts). Tracked: [#1015](https://github.com/cbartens/bkit/issues/1015). |
| friction-86 | LOW | OPEN | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:594` | The lint example in bkit-gate-changed.mjs fails the gate when a changed file is on the linter's ignore list. Recorded 1 times. bkit's own starter shows the same mistake: the lint example in .bkit/templates/scripts/ci/bkit-gate-changed.mjs:594 passes changed files to ESLint with `--max-warnings=0` and nothing that silences the ignored-file warning, so a changed generated file fails the gate. The consumer's script is its own copy. | Add `--no-warn-ignored` to the ESLint arguments in .bkit/templates/scripts/ci/bkit-gate-changed.mjs. Tracked: `docs/failures.jsonl` `changed-gate-fails-on-ignored-file`. |
| friction-87 | LOW | OPEN | `.bkit/core/.agents/rules.md:52` | subagents edited files with shell redirects instead of the edit tools. Recorded 1 times. Agents still edit files through the shell. .bkit/core/.agents/rules.md:52 forbids it, and the guard only prints advice and allows the command (.bkit/core/.cursor/hooks/bkit-guardrails.cjs:120-123, the same tier on every host). | Decide in #1326 whether shell edits stay advisory or get a check. Tracked: [#1326](https://github.com/cbartens/bkit/issues/1326). |
| friction-88 | LOW | OPEN | `.bkit/core/engine/commands/workflow/steps.ts:1317-1322`, `.bkit/core/workflows/bkit-debug.md:723` | steps finish names the fix commit after the log's first DONE line, even when that line is a read-only check. Recorded 1 times. .bkit/core/engine/commands/workflow/steps.ts:1317-1322 (doneDescription) still takes the first line starting with DONE, and .bkit/core/workflows/bkit-debug.md:723 uses it as the commit subject. A read-only check logged first still names the commit. | In .bkit/core/engine/commands/workflow/steps.ts doneDescription, prefer the first DONE line that names a changed file. Tracked: `docs/failures.jsonl` `fix-commit-subject`. |
| friction-89 | LOW | OPEN | `.bkit/core/prompts/bkit-build-plan-tasks.md:92` | The build's code prompt does not say to check an old BLOCKED cause again, so a cleared block can be repeated. Recorded 1 times. .bkit/core/prompts/bkit-build-plan-tasks.md:92 keeps every old log line on a rerun and :102 only says to skip tasks marked DONE. Nothing tells the agent to check an old BLOCKED cause again, so it can repeat a block the owner has already cleared. | Add one line beside the DONE skip in .bkit/core/prompts/bkit-build-plan-tasks.md: re-check the cause of each earlier BLOCKED line live before repeating it. Tracked: `docs/failures.jsonl` `stale-blocked-line`. |
| friction-90 | LOW | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:4184-4186` | tests green keeps only the named tests' verdicts and drops the per-file runner output, so a green check cannot show the file's other tests passed. Recorded 1 times. .bkit/core/engine/commands/workflow/tests.ts:4184-4186 keeps the runner output only for a file with a named test that is not green, so a green report cannot show whether the file's other tests passed. | Write each file's total and failed case counts into the green report in .bkit/core/engine/commands/workflow/tests.ts:4184. Tracked: `docs/failures.jsonl` `green-report-drops-output`. |
| friction-91 | LOW | OPEN | `.agents/skills/manage/SKILL.md:82` | The manage prompt sends every owner answer to decisions apply, which cannot record answers to the manager's own questions. Recorded 1 times. .agents/skills/manage/SKILL.md:82 tells the manager to run `decisions apply --by=owner` for every owner answer, but that command needs a workflow's status.jsonl beside the decision file, which the manager's own questions do not have. The working route (`status invocation --standalone=utility` plus `ledgers append`) sits only at line 156, for durable answers, and that is what the run used. | In the **Owner answers** line of the five manage prompts, limit `decisions apply` to a worker's decision file and point the manager's own questions to the standalone ledger route. Tracked: `docs/failures.jsonl` `manage-own-question-answers`. |
| friction-92 | LOW | OPEN | `.bkit/core/engine/checks/tips/catalogue.ts:99-100` | The installed tips command does not recognise manage.. Recorded 1 times. .bkit/core/engine/checks/tips/catalogue.ts:99-100 lists design, plan, build, debug, ship, audit and utility; `manage` is not a context, yet the manage prompt runs `bkit tips --workflow=manage` "when available". | Add the `manage` context to `bkit tips` (.bkit/core/engine/checks/tips/catalogue.ts), as planned in #1279. Tracked: [#1279](https://github.com/cbartens/bkit/issues/1279). |
| friction-93 | LOW | FIXED | `.bkit/core/engine/commands/workflow/tests.ts:3946`, `.bkit/core/workflows/bkit-build.md:1286`, `.bkit/core/workflows/bkit-build.md:332` | gaps-remediate PIVOT cleared no-red gaps by swapping pre-feature source back in to record reds after the fact; verify rejected it. .bkit/core/engine/commands/workflow/tests.ts:3946 lists a planned test with no proven red as `unproven`, never a gap, so it no longer starts a fix round; .bkit/core/workflows/bkit-build.md:1286 asks once at Step 15 and .bkit/core/workflows/bkit-build.md:332 forbids undoing code to force a red. The PIVOT strategy that did the swap is gone from .bkit/core/prompts/bkit-build-plan-gaps-remediate.md. Fix: 9a459e06a #907 (PIVOT removed) | No code change |
| friction-94 | LOW | FIXED | `.bkit/core/engine/commands/workflow/junit.ts:106`, `.bkit/core/engine/commands/workflow/branches.ts:1010` | Four of six feature pushes in debug run 1 were refused by the pre-push gate on load-only timeouts (runs.test.ts, ci-scripts.test.ts, land.test.ts, setup.test.ts, repo.test.ts) at load average 12-26 on 10 cores; each passed once load dropped below 10.. .bkit/core/engine/commands/workflow/junit.ts:106 - test commands and the pre-push gate wait until the 1-minute load is below the limit; .bkit/core/engine/commands/workflow/branches.ts:1010 turns a wait that ran out into exit 81 (run again). Fix: 8ba43ce44 / #1225 | No code change |
| friction-95 | LOW | FIXED | `.bkit/core/engine/commands/workflow/review-findings.ts:775` | challenge merge dedupes findings by path:line, so two different findings at one line collapse into one. .bkit/core/engine/commands/workflow/review-findings.ts:775 - findings merge only when location, severity and title all match, so two different findings on one line stay separate. Fix: 620a97b7f / #1237 | No code change |
| friction-96 | LOW | SUPERSEDED | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | diagnose agent put Strategy in its result judgments in both diagnose rounds. The Strategy field no longer exists. Searches for "strategy" in the debug prompts and workflows, and "nextStrategy\|--strategy" in the commit that removed them, show the labels and their flag gone; .bkit/core/prompts/bkit-debug-failure-diagnose.md declares only Verdict and Mode. Fix: 9a459e06a (#907) | No code change |
| friction-97 | LOW | FIXED | `.bkit/core/workflows/bkit-build.md:830-836` | Step 7 HANDOVER with every task logged DONE re-briefs the next group, skipping Step 8 for the handed-over group. .bkit/core/workflows/bkit-build.md:830-836 routes on the engine's count of open tasks (tasks open), not on the agent's HANDOVER word. With every task logged DONE there is nothing open, so the run goes to Step 8 for that group. Fix: 4c078bb9a (2026-12-15, #1159) | No code change |
| friction-98 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2131-2175` | a manager has no way to answer a loop pause against the recommendation, and the only route stamps its answer as the owner's. .bkit/core/engine/commands/workflow/decisions.ts:2131-2175 accepts `--by=manager` with its own `--answer=Q{n}={letter}`, step and reason inside an active managed run, so a manager can pick against the recommendation and the row names the manager, not the owner. Fix: 16f72336d #1300 | No code change |
| friction-99 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2089-2090`, `.bkit/core/workflows/bkit-build.md:335` | recording a Fix now task on a headless decision needs --by=owner. .bkit/core/engine/commands/workflow/decisions.ts:2089-2090 and :2117-2121 accept --fix-task alone with no --by, keeping whoever answered, and .bkit/core/workflows/bkit-build.md:335 leaves the answer flags empty when the answer is already recorded. Fix: a61c513d7 (2026-12-14, #1214) | No code change |
| friction-100 | LOW | FIXED | `.bkit/core/prompts/bkit-build-challenge-1.md:120` | all build-challenge findings omitted Confidence. Both reviewer templates now ask for the field on every finding (.bkit/core/prompts/bkit-build-challenge-1.md:120 and bkit-build-challenge-2.md:125). The v6.3.0 template did not have it. All seven rows are from the day of the change, and every report first written after 17 December that has findings carries the field. Fix: 620a97b7f (2026-12-16, #1237) | No code change |
| friction-101 | LOW | FIXED | `.agents/skills/manage/SKILL.md:90` | Codex limits each worker wait to two minutes. .agents/skills/manage/SKILL.md:90 now tells the Codex manager to wait with at most 8 chats and 120 seconds per call. Fix: 0ee2342bb #260 | No code change |
| friction-102 | LOW | FIXED | `.bkit/core/engine/commands/workflow/worktrees.ts:99-115`, `.bkit/core/workflows/bkit-plan.md:262` | Serena ignored the managed worktree during plan generation and review.. .bkit/core/engine/commands/workflow/worktrees.ts:99-115 (serena-check) decides whether a chat may switch Serena to the worktree and otherwise names the folder to search as text; the workflows run it after setup (.bkit/core/workflows/bkit-plan.md:262) and subagents are told to use text search there. Fix: f9269821c #1308 | No code change |
| friction-103 | LOW | FIXED | `.claude/commands/manage.md:85` | CLI manager prompt names a bkit-worker agent type that is not installed. .claude/commands/manage.md:85 (v6.4.0) starts CLI workers with Agent `name: "issue-{N}"` and `effort: "medium"` and no model; the bkit-worker agent type is no longer named. Fix: 949513905 #260 | No code change |
| friction-104 | LOW | FIXED | `.claude/commands/manage.md:483` | On the Claude CLI, a subagent a teammate resumes reports its completion to the team lead, not to the teammate. .claude/commands/manage.md:483 (v6.4.0) puts a line in every worker brief: after resuming an agent, check for its report file instead of waiting for its finish notice. The misdirected notice itself is Claude's. Fix: ae6295328 #260 | No code change |
| friction-105 | LOW | FIXED | `.claude/commands/manage.md:484` | The manager prompt's worker line 'Rebase onto dev only after a passing group gate and before build-group-start' collides with /bkit-build's resume route, whose Step 2 worktrees setup always rebases a resumed branch. .claude/commands/manage.md:484 (v6.4.0) now says that the rebase the workflow itself runs on resume is allowed. Fix: 971f56450 #260 | No code change |
| friction-106 | LOW | FIXED | `.bkit/core/engine/commands/workflow/worktrees.ts:2371-2402` | Host-created worktree requires a bkit resume-path link. .bkit/core/engine/commands/workflow/worktrees.ts:2371-2402 adopts a clean detached-HEAD worktree that the host made outside .worktrees and switches it to the feature branch, and a session already on the branch is adopted instead of adding a second worktree. The wider cleanup of hardcoded .worktrees paths stays open in #1258. Fix: 028a97089 #1257 (after 921307602 #919) | No code change |
| friction-107 | LOW | FIXED | `.bkit/core/engine/commands/workflow/review-findings.ts:775-785` | challenge merge appended 1 of 4 in-goal MEDIUM findings, printing dropped 0 and reopened empty. .bkit/core/engine/commands/workflow/review-findings.ts:775-785 now merges findings by location, severity and title together, so several findings on one line all survive. v6.3.0 merged by location alone. Fix: a06477fd1 (2026-12-09, #1157), rewritten in 620a97b7f (2026-12-16, #1237) | No code change |
| friction-108 | LOW | FIXED | `.bkit/core/workflows/bkit-ship.md:421` | ship paused for the owner at ship.assumed. .bkit/core/workflows/bkit-ship.md:421 now reports every assumed item, asks nothing and waits for nothing, so ship no longer pauses at `ship.assumed`; no `reason=assumed` is left in the workflows. Fix: 8c5051e09 #1335 | No code change |
| friction-109 | LOW | FIXED | `.bkit/core/prompts/bkit-build-plan-verify.md:109` | the coding agent could not make the approved CI workflow edits. .bkit/core/prompts/bkit-build-plan-verify.md:109 now accepts a recorded owner approval of a sensitive file (the plan review's approvedSensitive list or a `Fix now`), so verify no longer asks again. The app's own refusal of the agent's edit is the host's. Fix: 051e0ad3a #1155 | No code change |
| friction-110 | LOW | FIXED | `.bkit/core/prompts/bkit-build-plan-tasks.md:77`, `.bkit/core/hooks/guardrails-tiers.js:301` | code agent killed a waiting gate with pkill -f, possibly another session's too. .bkit/core/prompts/bkit-build-plan-tasks.md:77 forbids stopping processes by name pattern, and .bkit/core/hooks/guardrails-tiers.js:301 refuses `pkill` / `killall` once. An identical retry still runs. Fix: 2cb0691d6 #1304 (rule); 09736d04d #1143 (guard, earlier) | No code change |
| friction-111 | LOW | FIXED | `.bkit/core/engine/commands/land.ts:204` | branches land refused a docs-only plan landing: the landing gate changed the throwaway checkout. .bkit/core/engine/commands/land.ts:204 - the landing gate runs with the engine journal off, so its own log rows no longer dirty the throwaway checkout. The row's cause was unconfirmed, and the message at line 211 still names no path. Fix: 104801b4d / #1259 | No code change |
| friction-112 | LOW | FIXED | `.bkit/core/engine/commands/workflow/open-decision.ts:1078` | after a mid-build rebase, group start commits on record point at pre-rebase shas. .bkit/core/engine/commands/workflow/open-decision.ts:1078 - resolveGroupStartSha maps a group start commit that is no longer an ancestor onto its rebased twin; status route (status.ts:365), tests and loops all use it. Fix: 4a43313e9 / #1230 | No code change |
| friction-113 | LOW | FIXED | `.bkit/core/engine/commands/workflow/decisions.ts:2115` | decision 8 answers were written by hand for the manager, not typed by the owner. .bkit/core/engine/commands/workflow/decisions.ts:2115 accepts --by=manager and :1721 records the answer as the manager's, so nobody has to edit the decision file by hand. Fix: 16f72336d (2026-12-27, #1300) | No code change |
| friction-114 | LOW | FIXED | `.bkit/core/engine/commands/workflow/challenge.ts:422-423` | challenge merge keeps one of two LOW findings that share a source line. .bkit/core/engine/commands/workflow/challenge.ts:422-423 adds the finding's title to the deferral key, so two LOW findings on one line get two rows. Fix: a06477fd1 (2026-12-09, #1157) | No code change |
| friction-115 | LOW | FIXED | `.bkit/core/engine/commands/workflow/summary.ts:756` | A spike FAIL ends the design run as FAIL unless apply-review is PASS, but Steps 7-9 never route on it. .bkit/core/engine/commands/workflow/summary.ts:756 now accepts a CONCERNS apply-review as the answer to a failed spike, and the lines after it record unsettled claims as a concern instead of a failure. Fix: a230316bf (#1364) | No code change |
| friction-116 | LOW | FIXED | `.bkit/core/engine/commands/workflow/loops.ts:248-257` | build Step 8 sub-step 11 sends a CONCERNS verify at the round limit straight to the Failure Path, with no owner pause, even when ask=true. .bkit/core/engine/commands/workflow/loops.ts:248-257 sends any verify that is not clean, CONCERNS included, to an owner pause once the rounds are used up. The workflow follows that answer instead of its own list. Fix: 85f238021 (2026-12-28, #1000) | No code change |
| friction-117 | LOW | FIXED | `.agents/skills/manage/SKILL.md:270-273` | A batch checkout script advanced a plan branch before bkit adopted it.. .agents/skills/manage/SKILL.md:270-273 starts each worker in the main checkout, lets the workflow create the worktree, and merges dev only once the worktree exists, so the branch is no longer advanced before setup. The exit 7 refusal in worktrees.ts was correct. Fix: 0ee2342bb #260 | No code change |
| friction-118 | LOW | FIXED | `.agents/skills/manage/SKILL.md:93` | The Codex usage tool stopped returning rate limits during a managed run.. .agents/skills/manage/SKILL.md:93 names the fallback when the usage tool fails: the latest local rate-limit record, meter fields and timestamps only. The tool failure itself is Codex's. Fix: 0ee2342bb #260 | No code change |
| friction-119 | LOW | FIXED | `.agents/skills/manage/SKILL.md:90` | Codex wait_threads rejected nine local chat targets in one call.. .agents/skills/manage/SKILL.md:90 now caps a wait at 8 chats per call, so nine targets are no longer sent. Fix: 0ee2342bb #260 | No code change |
| friction-120 | LOW | FIXED | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1440-1466`, `.bkit/core/hooks/guardrails-tiers.js` | Antigravity guardrail blocks manager from applying owner decision. .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1440-1466 asserts that `decisions apply --by=owner` gets no refusal on any host or mode, and .bkit/core/hooks/guardrails-tiers.js no longer has the decisions-apply-owner rule. The manage prompt and the guard now agree. Fix: a07940de5 #1358 | No code change |
| friction-121 | HIGH | OPEN | `.bkit/core/engine/commands/workflow/tests.ts:3182`, `.bkit/core/workflows/bkit-debug.md:487` | October `friction-4`. .bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home. | Tracked: failures:debug-pass-with-no-tests-run. |
| friction-122 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:281-293`, `.bkit/core/workflows/bkit-design.md:239`, `.bkit/core/.bkit/workflows.md:886` | October `friction-5`. .bkit/core/engine/commands/workflow/branches.ts:281-293 (classifyConflict) returns "refuse" for code, config and ordinary docs, so a design, plan, build or debug rebase conflict there goes to the Failure Path (e.g. .bkit/core/workflows/bkit-design.md:239). Narrower than in October: registers, embedded docs, lockfiles, ledgers and the feature's own plan files resolve automatically. Keeping the conflict resolver in ship only is a documented choice (.bkit/core/.bkit/workflows.md:886). Related: `build-merge-conflict-resolver-requires-ship-inputs`. | Tracked: none; a documented choice. |
| friction-123 | MEDIUM | OPEN | `.bkit/core/engine/commands/workflow/worktrees.ts:2553-2559` | October `friction-13`. .bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev. | Tracked: failures:no-worktree-run-refuses-to-start-on-dev. |
| friction-124 | LOW | OPEN | `.bkit/core/engine/commands/workflow/branches.ts:1095-1104`, `.bkit/core/engine/commands/workflow/runs.ts:740-751`, `docs/knowledge.js` | October `friction-15`. .bkit/core/engine/commands/workflow/branches.ts:1095-1104 (--require-ci) reads only the last commit's message, so a skip token in an earlier pushed commit is not reported. The effect is caught afterwards: .bkit/core/engine/commands/workflow/runs.ts:740-751 polls for the CI run, re-triggers once, then returns ci-declared-no-run. Lowered from MEDIUM for that reason. The stated cause is unproven: docs/knowledge.jsonl KN-11 says GitHub reads the last commit's message. | Tracked: none; caught afterwards, and the stated cause is unproven. |
| friction-125 | LOW | OPEN | `.bkit/core/engine/commands/workflow/workflows.ts:1464-1466`, `.bkit/core/workflows/bkit-ship.md:133-142` | October `friction-21`. .bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it. | Tracked: failures:ship-handover-posted-with-pending-text. |

Empty and clean → one row `None`.

## Report

### Summary

- **Open:** 92 root causes from 103 open entries: `CRITICAL` 0, `HIGH` 7, `MEDIUM` 54, `LOW` 31. Five more are open from October with no entry in the store: `HIGH` 1, `MEDIUM` 2, `LOW` 2.
- **Verdicts for the 464 entries that were open:** FIXED 104, SUPERSEDED 8, OPEN 103, DUPLICATE 174 (52 of them only because one repo is stored under two spellings), OTHER 71 (55 not bkit's, 16 intended), unsettled 4.
- **Shipped in v6.4:** 28 entries. **Shipped earlier but never closed:** 84.
- **Where the volume is:** the engine's own logging. Owner pauses (547 rows) and tracker comments (728 rows) are 58% of the 2,186 rows behind the 412 entries.
- **Ledger updates:** the audit changed nothing. After the verdicts, on the owner's order, the caller closed 357 entries in the store, marked 103 as TRIAGED with the place that tracks them, and added 45 rows for untracked root causes to `docs/failures.jsonl`.

### Previous Run

- **Audited commit:** `1c9169364`; verdicts read at tag `v6.4.0`. The two differ in small settings files only.
- **Newest prior report:** `docs/audits/202610/friction.md`. 12 of its 19 open findings are gone.

<!-- prettier-ignore -->
| October finding | Now | Evidence |
| --- | --- | --- |
| `friction-1` | FIXED (earlier) | .bkit/core/engine/commands/workflow/branches.ts:3197-3204 stops with "nothing landed" and keeps the branch and worktree when the squash fails; :3225-3232 refuses when the squash did not stage the branch's copy of the document. The close is built in a throwaway checkout of origin/dev, so a dirty main checkout cannot break it. |
| `friction-2` | FIXED (earlier) | .bkit/core/engine/commands/workflow/steps.ts:588-616 (unfinishedBody, called at :2090) refuses an agent report with a missing, empty or PENDING section and asks the agent again; :1211-1222 refuses PENDING left in any other step artifact (build-test-proof is exempt there). .bkit/core/workflows/bkit-plan.md:48 resumes an interrupted reviewer once. Same result as `diagnose-report-cut-off-mid-write/build-failure-diagnose`: a report cut off inside its last section can still pass. |
| `friction-3` | OPEN | Build part fixed in v6.4: .bkit/core/engine/commands/workflow/workflows.ts:3945-3950 moves an earlier build run's files aside (archiveBuildRun, :2476). Still open for design and plan: fixed names such as plan-v1-draft.md (.bkit/core/workflows/bkit-plan.md:329) and plan-review-1.md (:422) stay in the folder, and the finish step checks presence and content, not which run wrote them. Only the prose in .bkit/core/workflows/bkit-plan.md:48 asks for a current-run result. Same root cause as `plan-promote-resolve-picks-an-earlier-runs-higher-draft`. Tracked: failures:promote-picks-stale-draft. |
| `friction-4` | OPEN | .bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home. Tracked: failures:debug-pass-with-no-tests-run. |
| `friction-5` | OPEN | .bkit/core/engine/commands/workflow/branches.ts:281-293 (classifyConflict) returns "refuse" for code, config and ordinary docs, so a design, plan, build or debug rebase conflict there goes to the Failure Path (e.g. .bkit/core/workflows/bkit-design.md:239). Narrower than in October: registers, embedded docs, lockfiles, ledgers and the feature's own plan files resolve automatically. Keeping the conflict resolver in ship only is a documented choice (.bkit/core/.bkit/workflows.md:886). Related: `build-merge-conflict-resolver-requires-ship-inputs`. Tracked: none; a documented choice. |
| `friction-7` | FIXED (earlier) | .bkit/core/workflows/bkit-design.md:408 and .bkit/core/workflows/bkit-build.md:1312 tell agents without a shell "Your working directory is {WORKTREE_PATH}: resolve every path against it"; .bkit/core/workflows/bkit-build.md:1119 tells agents with a shell to cd there and check with pwd. .bkit/core/engine/commands/workflow/steps.ts:1906-1919 refuses a step whose report is missing from the worktree. |
| `friction-8` | FIXED (earlier) | .bkit/core/engine/commands/workflow/branches.ts:3039-3052 (syncDevVerb) only fast-forwards local dev; :3483-3493 skips it and prints the unpushed commits when it cannot, instead of failing. Same result as `ship-step9-dev-ahead-unpushed` and `ship-step9-dev-ahead-slop-blocked-push`. |
| `friction-9` | FIXED (earlier) | .bkit/core/engine/commands/workflow/feature-base.ts:58-66 (defaultRange) compares from the merge base (origin/dev...HEAD) or the feature's own base commit, and .bkit/core/engine/commands/workflow/context.ts:3228 uses it for the run's diff, so newer dev commits no longer appear as the feature's changes. |
| `friction-10` | FIXED (earlier) | .bkit/core/engine/commands/workflow/worktrees.ts:1622 (copyListed) copies the entries the project lists in bkit.workflows.worktrees.copy; the default at .bkit/core/engine/shared/settings.ts:271 is only the two root env files, with no app path hard-coded. |
| `friction-11` | OPEN | .bkit/core/prompts/bkit-build-install-skills.md:53-55 now says to name one skill, never a bare repo, and to install at most 10. Nothing checks it: the finish at .bkit/core/workflows/bkit-build.md:732 takes only the report file and never compares skills-lock.json. Same gap as `install-skills-unverified-repo/build-install-skills`. Tracked: failures:skill-install-bar-unchecked. |
| `friction-12` | SUPERSEDED (earlier) | The shell counter helper is gone (`ship-step6-counter-current-called-before-own-row-written` ran two searches over the source). .bkit/core/workflows/bkit-ship.md:808 writes the merge row with steps finish --attempt=next, so the engine numbers it. |
| `friction-13` | OPEN | .bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev. Tracked: failures:no-worktree-run-refuses-to-start-on-dev. |
| `friction-14` | FIXED (earlier) | .bkit/core/engine/commands/workflow/issues.ts:828-829 and :893-895 write "Search inconclusive ... does not prove that no related issue exists" for an empty result, never "None". Same result as `design-step-3-related-issues-search-silently-empty-on-private-repo`; the search wording itself is `related-issues-search-returned-zero-for-a-sentence-query` (#1380). |
| `friction-15` | OPEN | .bkit/core/engine/commands/workflow/branches.ts:1095-1104 (--require-ci) reads only the last commit's message, so a skip token in an earlier pushed commit is not reported. The effect is caught afterwards: .bkit/core/engine/commands/workflow/runs.ts:740-751 polls for the CI run, re-triggers once, then returns ci-declared-no-run. Lowered from MEDIUM for that reason. The stated cause is unproven: docs/knowledge.jsonl KN-11 says GitHub reads the last commit's message. Tracked: none; caught afterwards, and the stated cause is unproven. |
| `friction-16` | FIXED (earlier) | .bkit/core/engine/commands/workflow/ledgers.ts:1959 refuses a row that carries its own ts, and :1977 mints it when the row is appended. Same result as `subagent-fabricates-ledger-ts-instead-of-now`. |
| `friction-17` | FIXED (earlier) | .bkit/core/engine/commands/workflow/worktrees.ts:347-357 (fetchBranch) fetches with an explicit refspec and stops on failure; :667 calls it for dev before the worktree is added. Same result as `friction-worktree-add-uses-stale-origin-dev-ref`. |
| `friction-18` | SUPERSEDED (earlier) | Sub-plans are gone: two searches of the workflows ("sub-plan\|subplan" and "-plan-*") found nothing, and a feature has one {FID}-plan.md (.bkit/core/workflows/bkit-build.md:78). Order between plans is now a blocker check: .bkit/core/workflows/bkit-build.md:484 stops while blocking issues are open. |
| `friction-19` | FIXED (earlier) | .bkit/core/engine/commands/workflow/workflows.ts:1296-1352 (landFailedRecord) lands ship's failure record from a throwaway checkout with git hooks off (.bkit/core/engine/commands/land.ts:103), and through a separate pull request when dev refuses the push. |
| `friction-21` | OPEN | .bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it. Tracked: failures:ship-handover-posted-with-pending-text. |

### Trend

<!-- prettier-ignore -->
| Measure | 2026-10-10 | 2026-12-29 |
| --- | --- | --- |
| Rows seen | 278 | 2,386 |
| Entries (one per `repo` and `key`) | 255 | 565 |
| Closed | 89 | 101 |
| Open | 166 | 464 |
| Open root causes after verification | 19 | 92 |
| Open entries by row severity | `HIGH` 11, `MEDIUM` 120, `LOW` 13 | `HIGH` 44, `MEDIUM` 247, `LOW` 172 |
| Missing `severity` / `category` (open) | 21 / not counted | 1 / 0 |
| Verified / seen | all | 464 / 464 |

- Oldest open entry: first recorded 2026-07-14.
- The engine started to write friction rows itself in November 2026 (`99baaa0b3`, `60f83024a`), which explains most of the growth in rows.
- **Non-enum `status`:** 18 open entries had none; none carried another value.
- **Key collisions:** none found. 56 keys hold rows from different steps, and each is one friction.

### Clusters

Compared with what shipped, per area. The open column shows `HIGH` / `MEDIUM` / `LOW`.

<!-- prettier-ignore -->
| Area | Entries | Fixed in v6.4 | Fixed earlier | Open | Duplicate | Not bkit's or intended | Unsettled |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Worktrees, branches, landing | 87 | 4 | 31 | 19 (2 / 11 / 6) | 26 | 5 | 2 |
| Design and plan | 48 | 1 | 8 | 10 (0 / 6 / 4) | 25 | 4 | 0 |
| Tests and gates | 73 | 2 | 16 | 22 (3 / 13 / 6) | 18 | 14 | 1 |
| Build flow | 58 | 7 | 13 | 14 (0 / 8 / 6) | 12 | 11 | 1 |
| Ship, debug, tracker | 50 | 1 | 14 | 19 (0 / 12 / 7) | 12 | 4 | 0 |
| Hosts, managed runs, consumer setup | 96 | 13 | 2 | 19 (2 / 7 / 10) | 29 | 33 | 0 |

Root causes with several entries or three or more rows:

<!-- prettier-ignore -->
| Finding | Severity | Entries | Rows | Tracked in |
| --- | --- | --- | --- | --- |
| `friction-1` codex-approval-settings | HIGH | 4 | 6 | [#1282](https://github.com/cbartens/bkit/issues/1282) |
| `friction-2` plan-design-base-ignores-local-dev | HIGH | 1 | 3 | [#936](https://github.com/cbartens/bkit/issues/936) |
| `friction-3` host-worktree-not-adopted | HIGH | 2 | 2 | [#1258](https://github.com/cbartens/bkit/issues/1258) |
| `friction-8` tracker-comment-nonfatal-friction | MEDIUM | 4 | 728 | `docs/failures.jsonl` `tracker-comment-nonfatal-friction` |
| `friction-9` owner-pause-logged-as-friction | MEDIUM | 1 | 547 | [#1012](https://github.com/cbartens/bkit/issues/1012) |
| `friction-10` steps-finish-generate | MEDIUM | 1 | 238 | `docs/failures.jsonl` `steps-finish-bkit-generate-exit-1-flaky` |
| `friction-11` planned-test-edited-by-code-step | MEDIUM | 1 | 127 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-12` codex-outbox-eperm | MEDIUM | 3 | 41 | [#1282](https://github.com/cbartens/bkit/issues/1282) |
| `friction-13` helper-fixed-timer | MEDIUM | 3 | 10 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-14` github-token-rejected-no-fallback | MEDIUM | 1 | 10 | `docs/failures.jsonl` `github-token-rejected-no-fallback` |
| `friction-15` fresh-worktree-packages-not-built | MEDIUM | 1 | 9 | `docs/failures.jsonl` `fresh-worktree-packages-not-built` |
| `friction-16` planned-test-changed-outside-steps | MEDIUM | 1 | 6 | `docs/failures.jsonl` `planned-test-lock-treats-dev-merge-edit-as-tests-step-edit` |
| `friction-17` gate-no-environment-outcome | MEDIUM | 1 | 5 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-18` code-helper-runs-gate | MEDIUM | 1 | 4 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-19` plan-review-turn-limit | MEDIUM | 1 | 4 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-20` ship-entry-ci-on-conflicting-pr | MEDIUM | 1 | 3 | `docs/failures.jsonl` `ship-entry-ci-on-conflicting-pr` |
| `friction-21` resume-reruns-branch-sync | MEDIUM | 1 | 3 | [#1196](https://github.com/cbartens/bkit/issues/1196) |
| `friction-22` gate-without-direnv | MEDIUM | 1 | 3 | `docs/failures.jsonl` `gate-started-without-direnv` |
| `friction-23` unhandled-error-text-missing | MEDIUM | 1 | 3 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-62` recurrence-row-keeps-first-text | LOW | 1 | 47 | `docs/failures.jsonl` `recurrence-row-keeps-first-text` |
| `friction-63` push-gate-logged-as-friction | LOW | 1 | 11 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-64` owner-pause-free-text-reason | LOW | 1 | 10 | [#1034](https://github.com/cbartens/bkit/issues/1034) |
| `friction-65` scripted-source-edit | LOW | 1 | 3 | [#1326](https://github.com/cbartens/bkit/issues/1326) |
| `friction-66` rerun-credits-owner | LOW | 1 | 3 | [#1196](https://github.com/cbartens/bkit/issues/1196) |

- **Biggest home:** [#1196](https://github.com/cbartens/bkit/issues/1196) lists 15 of the open entries. It and [#1034](https://github.com/cbartens/bkit/issues/1034) are reports, not planned fixes, so those entries still need a plan.

### Checked

- All 464 open entries. The 52 stored under the bare repo name were matched to their twin; the other 412 were read against source, in six groups.
- Every FIXED and SUPERSEDED entry: the cited file and line exist at `v6.4.0`, the fix commit is on `dev`, and its date and release fit the last time the entry was recorded.
- By a second reader: the cited code of 16 entries, all `HIGH` ones or v6.4 fixes. None was overturned.
- Two groups disagreed on the Codex sandbox cause. It is kept OPEN, because install does not write the permission profile yet.

<details>
<summary>Fixed before v6.4 (84)</summary>

- `bkit-challenge-remediate-fails-on-owner-accepted-findings`: `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/challenge.ts:754-756`
- `ship-summary-header-failures-field-not-integer`: `.bkit/core/prompts/bkit-ship-summary.md`, `.bkit/core/workflows/bkit-ship.md:606`
- `debug-step2-cannot-resume-a-worktree-a-failed-ship-run-left-dirty`: `.bkit/core/engine/commands/workflow/worktrees.ts:2608`
- `dev-advance-after-branch-sync-leaves-friction-ledger-conflict-so-pr-ci-never-dispatches`: `.bkit/core/engine/commands/workflow/branches.ts:1108`
- `design-step-3-related-issues-search-silently-empty-on-private-repo`: `.bkit/core/engine/commands/workflow/issues.ts:828-829`
- `design-summary-subagent-writes-to-main-checkout-not-worktree`: `.bkit/core/workflows/bkit-design.md:620`
- `ship-step9-dev-ahead-unpushed`: `.bkit/core/engine/commands/workflow/branches.ts:3046`
- `ship-step9-dev-ahead-slop-blocked-push`: `.bkit/core/engine/commands/land.ts:224`
- `friction-worktree-add-uses-stale-origin-dev-ref`: `.bkit/core/engine/commands/workflow/worktrees.ts:667`
- `debug-step2-rebase-conflict-aborts-run-before-any-diagnosis`: `.bkit/core/engine/commands/workflow/worktrees.ts:2608`
- `subagent-fabricates-ledger-ts-instead-of-now`: `.bkit/core/engine/commands/workflow/ledgers.ts:1959`, `.bkit/core/.bkit/jsonl.md:63`
- `ship-step6-counter-current-called-before-own-row-written`: `.bkit/core/workflows/bkit-ship.md:808`
- `design-summary-comment-not-posted`: `.bkit/core/workflows/bkit-design.md:626`, `.bkit/core/engine/commands/workflow/tracker.ts:617-621`
- `resumed-worktree-dirty-blocks-rebase-exit-9`: `.bkit/core/engine/commands/workflow/worktrees.ts:2614`
- `subagent-turn-budget-exhausted-before-final-report`: `.bkit/core/prompts/bkit-build-plan-tasks.md:93`, `.bkit/core/workflows/bkit-build.md:834-836`, `.bkit/core/prompts/bkit-plan-generate.md:15`
- `boundary-gate-fails-on-own-log`: `.bkit/core/workflows/bkit-build.md:905`
- `worktree-copy-gitignored-file-commit-failure`: `.bkit/core/engine/commands/workflow/worktrees.ts:744`
- `bkit-test-file-empty-junit-outputfile-overwrites-first-path`: `scripts/ci/bkit-test-file.mjs:80`
- `ship-artifacts-fail-prettier-format-check`: see evidence
- `ship-bookkeeping-skip-ci-push-blocked-by-open-pr-guard`: see evidence
- `build-subagents-ignored-the-run-worktree-cd`: `.bkit/core/workflows/bkit-build.md:1119`, `.bkit/core/engine/commands/workflow/steps.ts:3270`
- `build-subagent-ran-the-suite-in-the-main-checkout`: see evidence
- `build-701-summary-verdict-cannot-be-answered`: `.bkit/core/engine/commands/workflow/summary.ts:107`
- `ship-rerun-blocked-by-failed-run-worktree-leftovers`: `.bkit/core/engine/commands/workflow/branches.ts:2714`, `.bkit/core/engine/commands/workflow/branches.ts:2421`
- `ship-update-docs-changelog-outside-pr-scope`: `.bkit/core/engine/commands/workflow/ledgers.ts:166`
- `ship-worktree-setup-adopts-when-run-inside-feature-worktree`: `.bkit/core/engine/commands/workflow/worktrees.ts:2470`
- `build-decision/challenge-fix-now-direction-unseen`: `.bkit/core/workflows/bkit-build.md:340`, `.bkit/core/workflows/bkit-build.md:794`
- `machine-lock/no-fair-queue`: `.bkit/templates/scripts/ci/bkit-machine-lock.sh:72`
- `tasks-tick/green-already-landed-as-gap`: `.bkit/core/engine/commands/workflow/tasks.ts:171`
- `branches-land/remote-not-landed-false-positive`: `.bkit/core/workflows/bkit-plan.md`
- `ledgers-append/plan-generate-deferrals`: `.bkit/core/workflows/bkit-plan.md:309`, `.bkit/core/engine/ledgers/telemetry.ts:391`
- `ledgers-check/plan-summary-unbackticked`: `.bkit/core/engine/commands/workflow/ledgers.ts:2574`, `.bkit/core/workflows/bkit-plan.md:502`
- `build-fix-now-contradicts-earlier-planned-test`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `verify-pass-incomplete-evidence/build-plan-verify-holistic`: `.bkit/core/engine/commands/workflow/steps.ts:3737`
- `1028-tasks-open-counts-accepted-challenge-tasks`: `.bkit/core/engine/commands/workflow/tasks.ts:851`
- `1028-resume-carries-refused-test-edits`: `.bkit/core/engine/commands/workflow/worktrees.ts:1534`
- `steps-stub-judgment-field-not-in-agent-header`: `.bkit/core/engine/commands/workflow/steps.ts:3737`
- `decision-compose-trend-counts-skipped-group-gate-as-zero`: `.bkit/core/engine/commands/workflow/counters.ts:836-839`
- `gaps-fix-exit-11-blocked-choice-cannot-keep-a-ticked-tasks-test`: `.bkit/core/engine/commands/workflow/tasks.ts:375`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:106`
- `steps-finish-takeover-group-over-the-task-cap`: `.bkit/core/engine/commands/workflow/tasks.ts:559-572`
- `steps-finish-dist-stale-after-lint-staged-reformat`: `.bkit/core/engine/commands/workflow/steps.ts:2539`
- `985-install-settings-merge-exit-11-two-stage-reask`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `diagnose-report-cut-off-mid-write/build-failure-diagnose`: `.bkit/core/engine/commands/workflow/steps.ts:588-616`
- `1019-plan-test-names-with-escaped-backticks-read-as-missing`: `.bkit/core/engine/commands/workflow/plan-blocks.ts:378`
- `plan-context-upstream-pending`: `.bkit/core/engine/commands/workflow/steps.ts:1216`, `.bkit/core/workflows/bkit-plan.md:366`
- `debug-adopt-native-worktree-resolves-main-checkout`: `.bkit/core/engine/commands/workflow/worktrees.ts:2327`
- `ship-adopt-existing-worktree-resolves-main-checkout`: `.bkit/core/engine/commands/workflow/worktrees.ts:2470`
- `717-debug-unknown-count-progress`: `.bkit/core/engine/commands/workflow/counters.ts:682`
- `666-debug-setup-copy-and-evidence-parser`: `.bkit/core/engine/commands/workflow/worktrees.ts:1628`, `.bkit/core/engine/commands/workflow/runs.ts:146`
- `build-holistic-try-again-loops-on-env-only-gate-fix`: `.bkit/core/workflows/bkit-build.md:394-395`, `.bkit/core/engine/commands/workflow/loops.ts:247`
- `plan-task-heads-off-template-shape-pass-every-review-and-break-test-first-parser`: `.bkit/core/engine/commands/workflow/plan-blocks.ts:343`, `.bkit/core/workflows/bkit-plan.md:319`
- `bkit-branches-push-killed-by-spawnsync-1mb-maxbuffer-on-verbose-pre-push-hook`: `.bkit/core/engine/commands/lib.ts:1062`
- `worktree-setup-skips-vale-styles-so-first-step-commit-fails-lint-prose`: `.bkit/core/engine/commands/ci/ci.ts:546`
- `plan-update-exhausts-turn-budget-on-a-large-plan`: `.bkit/core/prompts/bkit-plan-update.md:14`
- `bkit-branches-push-truncates-hook-output`: `.bkit/core/engine/commands/workflow/branches.ts:1142`
- `worktree-setup-omits-bkit-core-shared-payload-links-so-pre-push-bkit-check-drifts`: `.bkit/core/engine/install/payload-links.ts:53`, `.bkit/core/engine/commands/install/check.ts:56`
- `gh-graphql-rate-limit-exhausted-step-comments-fall-back-to-rest`: `.bkit/core/engine/commands/workflow/tracker.ts:605-618`
- `land-squash-with-x-ours-drops-the-feature-branch-ledger-appends`: `.bkit/core/engine/commands/workflow/branches.ts:3153`
- `worktree-cut-from-origin-dev-misses-unpushed-local-dev-plan-revisions`: `.bkit/core/engine/commands/workflow/worktrees.ts:485`
- `plan-generate-hits-turn-limit-on-two-issue-plan`: `.bkit/core/prompts/bkit-plan-generate.md:15`, `.bkit/core/workflows/bkit-plan.md:316`
- `tests-green-silently-unenforced-when-task-bullets-use-em-dash-titles`: `.bkit/core/engine/commands/workflow/tests.ts:3970`, `.bkit/core/engine/commands/workflow/tests.ts:4202-4206`
- `pre-push-integration-tier-collides-with-concurrent-session-on-shared-local-supabase`: `.bkit/core/engine/commands/workflow/worktrees.ts:1721`
- `plan-generate-has-no-shell-to-mint-ledger-ts`: `.bkit/core/prompts/bkit-plan-generate.md:13`
- `plan-summary-comment-too-large-for-inline-mcp-body`: `.bkit/core/workflows/bkit-plan.md:572`, `.bkit/core/engine/commands/workflow/tracker.ts:617-621`, `.bkit/core/engine/commands/workflow/steps.ts:3140`
- `plan-generate-exhausts-turn-limit-on-research`: `.bkit/core/prompts/bkit-plan-generate.md:15`
- `branches-rebase-dirties-its-own-tracked-log-file-so-continue-refuses`: `.bkit/core/engine/commands/workflow/branches.ts:883`, `.bkit/core/engine/commands/workflow/worktrees.ts:712`
- `related-issue-text-with-malformed-table-blocks-fetch-context-commit`: `.bkit/templates/scripts/prettier/bkit-insert-ignore.mjs:33-35`
- `vercel-context-block-passes-removed-no-branch-flag`: `.bkit/templates/context/bkit-vercel.md:54`
- `bkit-61-consumer-template-regressions`: `.bkit/templates/scripts/ci/bkit-test-awake.mjs:99-130`, `.bkit/core/engine/commands/ci/ci.ts:500-512`, `.bkit/core/engine/install/modules/core.ts:1129-1165`
- `pre-push/hook-runs-without-direnv-env`: see evidence
- `build-tests-machine-lock-starved-by-concurrent-worktrees`: `.bkit/templates/scripts/ci/bkit-machine-lock.sh:72`
- `tasks-tick/accepted-passing-test-withholds-task`: `.bkit/core/engine/commands/workflow/tasks.ts:171-181`
- `tasks-tick/tasks-with-green-ticks-nothing`: `.bkit/core/engine/commands/workflow/tasks.ts:190-196`
- `worktrees-setup/resume-copies-linked-env-onto-itself`: `.bkit/core/engine/commands/workflow/worktrees.ts:1628`
- `challenge-merge/matrix-row-cell-count`: `.bkit/core/engine/commands/workflow/tests.ts:1509-1514`, `.bkit/core/workflows/bkit-build.md:635`, `.bkit/core/engine/commands/workflow/challenge.ts:188`
- `build-summary/unproven-accept-leaves-task-unticked`: `.bkit/core/engine/commands/workflow/tasks.ts:171-190`
- `build-summary/group-fail-resolved-in-later-group`: `.bkit/core/engine/commands/workflow/summary.ts:104-111`
- `build-summary/failure-remediate-fail-not-cleared-by-green-rerun`: `.bkit/core/engine/commands/workflow/summary.ts:111`
- `tests-run/workflow-artifacts-trigger-global-changed-gate`: `.bkit/core/engine/commands/workflow/tests-changed.ts:87`
- `build-plan-tasks/code-agent-ran-git-reset`: `.bkit/core/hooks/guardrails-tiers.js:169-175`, `.bkit/core/prompts/bkit-build-plan-tasks.md:68`
- `hand-commit/planned-test-unticked-task`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `tasks-takeover/pending-after-group-renumber`: `.bkit/core/engine/commands/workflow/open-decision.ts:1130-1144`
- `build-gaps/planned-test-data-fix-blocked`: `.bkit/core/engine/commands/workflow/steps.ts:2815`
- `design-review/review-1-pass-verdict-with-findings`: `.bkit/core/prompts/bkit-design-review-1.md:88`, `.bkit/core/engine/commands/workflow/steps.ts:1694`

</details>

### Not Checked

- **Unsettled (4):** `1028-resume-rebase-stopped-on-local-changes`, `fallback-sleep-timer-killed-by-signal/build-holistic-gate`, `worktree-node-modules-pruned-during-code-step/build-plan-tasks`, `repo-info/repo-info`. They stay `OPEN`; the rows hold no error text or no cause.
- **Not run:** no test, gate or build. Fixes that rest on a prompt instruction (higher turn limits, "write as you go") lower a risk and do not remove it.
- **Closed entries:** the 101 already closed were not read again.
- **Unharvested files:** none; both repos' queues were drained before this audit. A repo left out at the owner's request was not read.

### Beyond the Steps

- **(a) Commits since the previous report:** 293 touch prompts or workflows, too many for a verdict each. They were read only where an entry led to them. Six touch the friction writer `.bkit/core/engine/ledgers/journal.ts`: `99baaa0b3` and `60f83024a` add the engine's own rows, `a11b80d1d` stops rows during a paused rebase, `7ae1a3e8b`, `694ec795b` and `09736d04d` change their fields and counts.
- **(b) Friction that hides friction:** an unhandled engine error writes a row without its error text, and a repeated row keeps the first occurrence's text, version and commit. 4 entries and most of the 222 comment-delivery rows cannot be diagnosed for that reason.

### Process Improvements

- **Universal:** none.
- **Template:** add a step that closes, in the store, what the audit found fixed. The October report's fixed entries stayed open, so this run verified them again.
- **Template:** compare each fix with the bkit version that recorded the entry, not with the date alone. A consumer on an old version records friction that is already fixed.

### 🔒 Gate 3: Report Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, STOP.

- [x] **No placeholders:** Findings table and every `Report` section have no `PENDING`.
- [x] **Summary:** names count per severity and count per verdict.
- [x] **Series:** row count and open-cluster count beside the previous report, or marked baseline.
- [x] **Writes:** only this report. `harvest/` and ledgers unchanged.
- [x] **Process Improvements:** proposed step changes only. `none` if empty.
- [x] **Gate 3 - Verified:** Every checkbox above independently verified and checked off.
