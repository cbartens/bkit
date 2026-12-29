Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

Searched: the two workflow copies, `.bkit/core/engine/commands/workflow/` (language server symbol overviews of `runs.ts`, `prs.ts`, `fids.ts`), `checks/after/github.ts`, the template tests, `git grep` for `displayTitle`, `bkit auto `, `actionlint`, `.dev.lock`, and `docs/capabilities.md` (three register rows, none for cloud routing or concurrency; confirmed with text search). Ecosystem: GitHub's workflow syntax and concurrency pages, the 2026-05-07 changelog, actionlint v1.7.12 `docs/config.md`, `gh run list --help` (gh 2.102.0).

<!-- prettier-ignore -->
| Capability | What exists | Fit | Recommendation |
| --- | --- | --- | --- |
| Repo-wide ship line | GitHub built-in: workflow-level `concurrency` with `queue: max`. Changelog 2026-05-07: "with support for up to 100 queued jobs or workflow runs per concurrency group"; docs: "processed in first-in-first-out (FIFO) order according to the time each one started waiting on the concurrency group", "When the queue is full, any additional jobs or workflow runs are canceled." In repo: the workflow-level block `bkit-cloud.yml:70-101` (same lines in the template), whose arm repeats the `context` `if:` (`:114-121`). | Covers more than 80%: waiting costs no runner, FIFO, no drop below 100. Gap: actionlint 1.7.12 rejects `queue`; GHES 3.21 docs do not mention `queue`. | `EXTEND-EXISTING`: the block already splits routes from no-ops with the same four conditions. |
| Same-issue lane | GitHub built-in: job-level `concurrency` with `needs` among its allowed contexts. In repo: the codex block `bkit-cloud.yml:852-857`; its comment says the `-codex` suffix "keeps it apart from the workflow-level lane". | Covers the exclusion across payload shapes. Gaps: the job-level per-run fallback reuses the workflow-level per-run name, and skipped sibling jobs render the same lane (CRITICAL 1, 2). | `EXTEND-EXISTING`. |
| Issue id for the lane | `fids.ts` `issueIdOf` (`:602`), `fromMarker` (`:635`), `fromBranch` (`:678`); ctx step `IN_ISSUE` (`:312`, `:345`) and `ISSUE` (`:583`, `:645`). | Covers a bare id, a full FID and a `feat/` branch. The ctx step's CI `ISSUE` is marker-first, ship-title resolution is branch-only; they agree while a FID starts with its issue id (`mintFid`, `fids.ts:220`). | `USE-AS-IS`. |
| Ship-in-flight probe | `gh run list`: `--workflow`, `--status in_progress`, `--json databaseId,displayTitle`, `-L, --limit int ... (default 20)`. A read-only call on this repo returned `displayTitle` as the run name, multi-line commit bodies included. `runs.ts` `runGh` plumbing. No classifier exists (`git grep displayTitle` outside plans: no hits). The `--json` field list has no concurrency-group field. | Nothing built in exposes a run's group or lets a running job protect itself, so a probe is needed. Gaps: the 20-row default page; dependence on the run-name format. | `BUILD-CUSTOM` inside the existing `bkit runs` noun: the noun and `gh` plumbing are reused, the decision logic is new. |
| Issue-to-PR lookup (dispatch-ship no-op) | `prs.ts` `probePr` (`:95-170`: `gh pr list --head … --state open`, cross-repo filter); `fids.ts` `loggedOnDev` (`:250`, issue to FIDs on `origin/dev`); #983's planned `runs context --issue` (decision `983-runs-context-issue-flag-and-ci-edit-approved`). | `probePr` plus `fromBranch` / `fromMarker` cover more than 80%: list open PRs into `dev`, keep the one whose branch or marker names the issue. Gap: `loggedOnDev` sees only features already on `dev`, so it cannot be the only issue-to-branch source. The design does not name `probePr`. | `EXTEND-EXISTING`: compose `probePr` and the parsers. |
| actionlint accepting `queue` on one file | actionlint's own config, v1.7.12 `docs/config.md`: `paths:` globs, "It is matched to the relative path from the repository root.", with `ignore:`, "an array of regular expressions". No actionlint config is tracked in the repo. Upstream: latest release v1.7.12 (2026-03-30); PR #654 ("concurrency: Add support for `queue` key") open, updated 2026-12-07. | Exact fit: one file, one message. The design's `NEW` verdict is right: there is no in-repo candidate. | `USE-AS-IS` (the tool's built-in feature). |
| Advisory for an outdated consumer copy | `buildCloudSetupAdvisory` (`checks/after/github.ts:406-499`): returns the first matching finding, uses text `includes` checks, holds the re-copy command in `recopy` (`:412-413`). | Fits. Constraint: the shipped engine's only runtime dependency is `cross-spawn`; `yaml` 2.9.1 is dev-only, so checks stay text and indent based. | `EXTEND-EXISTING`. |
| Tests of the grouping | `workflow-templates.integration.test.ts` (T3.1 `:229-275`, do-nothing suite `:308-350`, actionlint on the filled copy `:694-703`); `cloud-ctx-step.integration.test.ts` (real bkit, `gh` stub that fails on "unhandled invocation" at `:92`); `runs.test.ts`; `github.test.ts:365+`; `dogfood-templates.test.ts:960` ("every template has an entry, and every entry is a template"). | Fits. The `:694` actionlint test and the dogfood registry are missing from the design's list (OPTIONAL). | `EXTEND-EXISTING`. |

## Stack Feasibility

Buildable with the approved stack (GitHub Actions, the TypeScript engine, `gh`, actionlint), under these constraints:

- **`queue: max` is a github.com feature.** The changelog (2026-05-07) adds it "when `cancel-in-progress` is `false` or not set". The GHES 3.21 concurrency page does not mention `queue`.
- **The documented conflict matches the design.** The workflow syntax page says "The combination of `queue: max` and `cancel-in-progress: true` is not allowed and will result in a workflow validation error." The design keeps workflow-level cancel constant `false` and puts no `queue` key on the job level.
- **actionlint 1.7.12 predates the feature** (release 2026-03-30) and rejects the key. The documented `paths:` / `ignore:` config handles it per file. The ignore covers every `concurrency` section in that one file, which is what the design needs.
- **Group names are case-insensitive.** The concurrency page says "The concurrency group name is case insensitive." So lower-casing the lane is not needed for GitHub. The verb still needs it for its own string comparison.
- **The engine verb fits the `runs` noun's `CommandSpec`.** It needs `pnpm cli:sync` (the `.bkit/cli.md` region is generated from the specs) and `pnpm build` for `dist/`.
- **The shipped engine has no YAML parser.** Its only runtime dependency is `cross-spawn`, so the advisory has to detect text.
- **Version skew.** The copy-and-own workflow runs the consumer's lockfile bkit. A re-copied workflow paired with an older bkit hits an unknown verb, so the ctx step needs a guarded call and a safe fallback (CRITICAL 1).
- **Proof is shape-only (Q4).** The GitHub runtime semantics in `Unknowns & Blockers` stay unverified by the build.

## Library / API Evaluation

<!-- prettier-ignore -->
| Library / API | Maturity | Footprint | Types | License | Notes |
| --- | --- | --- | --- | --- | --- |
| GitHub Actions `concurrency` with `queue` | Documented on github.com; changelog 2026-05-07 | None (platform) | n/a | n/a (service) | Pending cap of 100, FIFO, overflow cancelled; validation error next to `cancel-in-progress: true`; absent from GHES 3.21 docs; which run's `cancel-in-progress` applies is not documented (Unknown 1). |
| actionlint 1.7.12 (`rhysd/actionlint`) | Latest upstream release (2026-03-30); pinned at `bkit-ci.yml:506` and in the consumer CI template; 1.7.12 installed locally | No new binary; adds one config file | n/a (Go binary) | MIT | `queue` unknown; `paths:` / `ignore:` documented in the v1.7.12 config doc. |
| `kjanat/actionlint` fork | Rejected by the design | — | — | Not checked | Agree: Decision order step 1, pinning a third-party build loosens trust. |
| `gh` CLI | 2.102.0 checked locally | Already used by the ctx step | n/a | MIT | `--limit` defaults to 20 (CRITICAL 3); `displayTitle` verified on a live read. |
| `yaml` 2.9.1 (eemeli) | Present as devDependency | Dev only | Bundled TS types | ISC | Fine for tests; do not import it in the shipped advisory unless it moves to `dependencies`. |
| New lane verb | Engine TypeScript under `CommandSpec` | No new dependency | Strict TS | Repo license | JSON stdout and exit codes per decision `467-bkit-noun-verb-commands-json-stdout-exit-codes`. |

## Integration Risk

**Systems touched**

- **Both workflow copies.** `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml` are 959 lines each, and `diff` shows they differ only in the `{{CLOUD_RUNNER}}` and `{{NODE_VERSION}}` placeholders. The change touches the run name, the workflow-level block, the end of the ctx step, the `context` outputs and three job-level blocks.
- **The new actionlint config.** It brings `.github/actionlint.yaml` and its template copy, a `.bkit/core/.bkit/templates.md` row and a `dogfood-templates.test.ts` entry.
- **The engine.** The verb goes in `runs.ts` (3657 lines) or a sibling module. Then the `.bkit/cli.md` region via `pnpm cli:sync`, and `dist/`.
- **The advisory.** `checks/after/github.ts` and `github.test.ts`.
- **Docs and ledgers.** `.bkit/core/.bkit/cloud.md:652-653` (and its rendered copy), `docs/deployments.md:718`, `docs/decisions.jsonl`, and deferral `397-ship-lane-reconciler-for-depth-1-queue-eviction`.

**Blast radius**

- **This repo.** The cloud workflow is switched off here (`6bdafabc5` body: "The cloud workflow is switched off in this repo"), so it has no runtime effect here. The live path is the static lane's actionlint (`bkit-ci.yml:510`, run from the repository root, so it reads `.github/actionlint.yaml`), and the ignore covers one file and one message.
- **Consumers.** The workflow is copy-and-own (`bkit-cloud.yml:1-2`), so nothing changes until a consumer re-copies. A re-copy then needs three things:
  - a lockfile bkit that has the lane verb;
  - `.github/actionlint.yaml` copied or merged, because their CI template runs actionlint at `.bkit/templates/.github/workflows/bkit-ci.yml:251`;
  - github.com, not GHES.
- **A half-updated consumer** gets a red actionlint check, or a failed or degraded ctx step without CRITICAL 1's fallback.
- **The worst runtime case is outside what the build can check.** If Unknown 1 goes the other way, running ships are cancelled between merge and bookkeeping. Q4 keeps live runs out of the build.

**Overlaps**

- **#983** edits both workflow copies, the `context` outputs and `runs context --issue`, and plans the same issue-to-PR lookup. Whichever lands second rebases.
- **#939** builds on the arm names. With CRITICAL 1's rename, the job-level fallback name becomes part of that contract too.

**Monorepo fit**

Not a monorepo: one package (`docs/technology.md` § Not used), so there is nothing to fit.

## PoC Approach

The proof has two parts, and neither is built here.

1. **Local, no GitHub.**
   - Put the filled template in a scratch repository as `.github/workflows/bkit-cloud.yml` beside `.github/actionlint.yaml`. Run actionlint 1.7.12 and expect exit 0.
   - Copy the same `queue: max` block into a second workflow and expect `unexpected key "queue" for "concurrency" section`.
   - Write the lane decision as a pure function of phase, issue, in-progress run list and probe error. Table-test it, including ships decided first and a full `--limit` page.
2. **GitHub-hosted, run by the owner (Q4).** Use a throwaway repository with one `workflow_dispatch` workflow shaped like the router:
   - a workflow-level group taken from an input, with `cancel-in-progress: false` and `queue: max`;
   - a `context` job that emits `lane` and `cancel`;
   - three jobs that run `sleep 120`, two of them skipped by `if:`.

   Then run these dispatches:
   - A (`cancel=true`), then B (`cancel=false`) on the same lane: A keeps running.
   - C (`cancel=true`): B's job is cancelled.
   - Five runs into one workflow-level group: all five run, in order.
   - One run whose job group equals its own workflow group: watch for a deadlock cancel.

   Read the results from the Actions UI and `gh run view`.

## Unknowns & Blockers

1. **Which `cancel-in-progress` value GitHub applies** when the arriving job's value and the running job's value differ in one group.
   - The fetched concurrency page does not say.
   - Q6 safety assumes the arriving job's value, and the design's unproven-facts list omits it (CRITICAL 4).
   - Only a GitHub-hosted run settles it.
2. **Whether a job skipped by `if:` evaluates or joins its job-level group.**
   - The docs say nothing about it.
   - It stops mattering if CRITICAL 2's per-job keying is adopted. Otherwise only a GitHub-hosted run settles it.
3. **Whether a job whose group equals its own run's workflow-level group is cancelled as a deadlock.**
   - A secondary source describes a deadlock-cancel annotation. The repo's `-codex` comment (`bkit-cloud.yml:852`) treats the collision as real.
   - It stops mattering after CRITICAL 1's rename.
4. **Whether a run reads `in_progress` from the start of its `context` job until its agent job ends.** The design's race argument depends on it. A read-only `gh run list` during a live run settles it.
5. **Settled by docs, so remove them from the design's unproven list.**
   - Group names are case-insensitive.
   - `queue: max` keeps up to 100 pending runs in FIFO order and cancels the overflow.
6. **Locally runnable.** The design reports the actionlint ignore probe as already done. Re-run it with the test's temp-directory layout (OPTIONAL, `:694`).

Items 1, 2 and 4 need running code on GitHub. Under Q4 that run is the owner's separate live check, not a build task. A local spike can settle item 6 and the lane decision table.

## Verdict Reasoning

The verdict is `CONCERNS`. Decided at Decision order step 3: the repo and the official docs settle each point below.

- **Feasible as designed.** No `FAIL` condition holds:
  - GitHub documents `queue: max` and its conflict rule.
  - actionlint 1.7.12 documents the per-file `ignore` the design needs.
  - `needs` is an allowed context for job-level concurrency.
  - The lane verb fits the existing `bkit runs` noun and `gh` plumbing.
- **`CRITICAL` lists five addressable caveats.** Each is a naming, ordering or documentation change inside the current scope, and none needs a new stack or the owner's scope call:
  - a group-name collision;
  - skipped sibling jobs sharing the lane;
  - two decision-table holes;
  - a load-bearing runtime fact left off the unproven list;
  - stale context after a job-level wait.
- **No reuse, size or necessity caveat applies.**
  - The one `NEW` row (the actionlint config) has no in-repo candidate.
  - The proof fits in 200 words.
  - Every part serves a Success Criteria row or is a safeguard or test.

## CRITICAL

1. **The job-level fallback reuses the workflow-level per-run name.**
   - The design names the workflow-level arm `bkit-run-{run_id}` for dispatched design, plan, build and debug and for red `feat/**` runs. It gives the job-level fallback the same name (Components 2, lane-verb rows 1-2, Data Model).
   - A dispatched non-ship run whose lane falls back puts its agent job in the group its own run already holds. A lane falls back when there is no issue id, when an older lockfile bkit lacks `bkit runs lane`, when the verb exits non-zero, or when the output is empty.
   - The repo already guards this collision: the codex block's comment at `bkit-cloud.yml:852` says the `-codex` suffix "keeps it apart from the workflow-level lane".
   - Fix: give the job-level fallback its own prefix (for example `bkit-job-{run_id}`). State the ctx step's behaviour when the verb is missing or fails: a guarded call, the fallback lane and `cancel=false`.
2. **Skipped sibling agent jobs render the same lane.**
   - `run`, `opencode` and `codex` carry one identical block, and only the recorded agent's job runs. The other two are skipped by `if:`, but their group still renders as `bkit-issue-{id}`.
   - The design says "the `|| bkit-run-{run_id}` fallback makes either answer safe". The fallback applies only to an empty `lane`, and a routed run's lane is never empty.
   - If GitHub evaluates a skipped job's group (Unknown 2), a skipped sibling can take the single pending slot from the selected job, or cancel it.
   - Fix: key each job on its own selection, for example `${{ needs.context.outputs.claude == 'true' && needs.context.outputs.lane || format('bkit-job-{0}-claude', github.run_id) }}`. The test then asserts the shared part instead of byte identity.
3. **Two lane-verb paths contradict the design's own safety rules.**
   - **A ship whose probe fails can be dropped.** The table is "checked in this order", with the `gh` failure row (`cancel=false`) above "Otherwise (ships included) → `true`". A ship whose probe fails waits in the lane's single pending slot while it holds `bkit-ship-global`. The next non-ship run for that issue sees the ship as `in_progress`, gets `cancel=false`, and displaces it: the dropped ship D8 rejects. `bkit-ship-global` already rules out a second ship, so decide phase `ship` first: `cancel=true`, no probe.
   - **A long-running ship can fall off the probe's page.** `gh run list` returns 20 rows by default (`-L, --limit int ... (default 20)`, gh 2.102.0), newest first. With more than 20 `bkit-cloud.yml` runs in progress, a long-running ship drops off the page. The verb then answers `cancel=true`, which is the Q6 hazard, on a path that "fail closed covers every error" does not reach. Set an explicit `--limit` and treat a full page as "cannot tell" (`cancel=false`).
4. **The most load-bearing runtime fact is missing from the unproven list.**
   - Q6 safety depends on GitHub applying the arriving job's `cancel-in-progress`, not the running job's. The design states this under "Facts not visible in the YAML", but its "unproven by a live run" list names only three other facts, and the fetched concurrency page does not say which value applies.
   - If GitHub used the running job's value, the next run for the issue would cancel every running ship, since D8 gives ships `cancel=true`.
   - Add the fact to the unproven list and to the owner's separate live check (Q4). Say whether the build waits for that check.
5. **A run that waited on the issue lane starts its agent on context computed before the wait.**
   - The lane sits after the `context` job, so the open-PR, label and build-owns-branch checks (`bkit-cloud.yml:624-671`) are stale when the agent job starts.
   - Example: someone dispatches a run by hand while the issue's ship runs. The ship merges and closes the issue, and the waiting agent then starts on merged work. In CI mode `bkit runs context` exits 7 (`EXIT_PR_NOT_OPEN`, `runs.ts:2956`). `bkit-auto.md:36` sends a non-zero exit with no route to the Failure Path.
   - So criterion 4 ("no `bkit:failed` label comes from a run that only waited") holds only for waits at workflow level, where D15 covers dispatched ships.
   - Fix: add a re-check at the start of the agent job, or record this as a residual in `Risks & Open Questions` and narrow criterion 4 with the owner.

## OPTIONAL

- **`.dev.lock` no longer exists.** `install/modules/core.ts:508-511` deletes it as retired ("Nothing reads it now"). `bkit-ship.md` no longer mentions it, and `.gitignore:61` is `.rebase-failed`. Correct the "Backstops stay" bullet, and keep the D17 doc rewrites from naming it. Only the per-feature `.lock` (`.gitignore:54`) remains.
- **Case sensitivity is settled.** The docs state "The concurrency group name is case insensitive." Drop it from the unproven facts, and keep lower-casing only for the verb's own comparison.
- **Issue-to-PR lookup.** Name `probePr` (`prs.ts:95`) with `fromBranch` / `fromMarker` as its building blocks. `loggedOnDev` alone misses features not yet on `dev`.
- **Tests the design does not list.**
  - `workflow-templates.integration.test.ts:694-703` lints the filled template alone in a temp directory, so `queue: max` fails it. The test must lay out `.github/workflows/` plus `.github/actionlint.yaml` under a repository root (actionlint matches `paths:` "to the relative path from the repository root") or pass `-config-file`.
  - `dogfood-templates.test.ts:960` needs an entry for the new template.
  - The `gh` stub in `cloud-ctx-step.integration.test.ts:92` needs an answer for `run list --workflow bkit-cloud.yml`.
  - `pnpm cli:sync` must add the verb's catalog row.
- **Advisory.**
  - Keep detection text-based, because the shipped engine has only `cross-spawn`.
  - The second finding (`queue: max` beside a non-`false` workflow-level `cancel-in-progress`) repeats GitHub's own validation error, so consider dropping it.
  - The `recopy` text (`github.ts:412-413`) must also tell consumers to copy `.github/actionlint.yaml`.
  - The merge instruction should name both file names actionlint reads, `actionlint.yaml` and `actionlint.yml`.
- **Lane key source.** CI `ISSUE` is marker-first (`bkit-cloud.yml:642-645`), while ship-title resolution is branch-only. Key both on one source, or record the invariant that a FID starts with its issue id (`fids.ts:220`).
- **Module placement.** `runs.ts` is 3657 lines. Put the lane decision in its own module under the `runs` noun, so its unit matrix needs no `gh` mocking.

## OUT OF SCOPE

- **GitHub Enterprise Server.** The GHES 3.21 concurrency page does not mention `queue`, and behaviour there is unverified. A note in the cloud support matrix belongs to a later change.
- **Cursor.** Cursor's native triggers (`.bkit/core/.bkit/cloud.md:525`) bypass `bkit-cloud.yml`, so the repo-wide ship line does not cover Cursor consumers.
- **Already deferred by the design.** Removing the actionlint ignore once upstream PR #654 ships, the router and executor split, and a cross-runner lock.
