# Deployments

> [!CAUTION]
> **Purpose:** The rules for deployment, environment config and the CI/CD pipeline: secrets sync, branch protection and run-level tiers.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Pre-push runs the project's gate set locally (see "Pre-push checklist" below).
> - Never use `--no-verify`.
>
> **bkit practice:** The marked sections describe the CI scaffold available to adopting projects. Project slots describe the bkit package itself. Keep the practice headings stable for their callers.
>
> **Not here:** See `docs/architecture.md` for hosting and `docs/security.md` for credential ownership.
>
> **Update when:** A release trigger, protected branch, environment, credential route or rollback procedure changes.

## Environments

> **Project slot**

<!-- prettier-ignore -->
| Environment | Branch or version | Address | What puts code there |
| --- | --- | --- | --- |
| Producer checkout | Maintainer's checked-out branch | Local worktree | Git checkout and local build. |
| GitHub Actions | PR head, push to `dev` or `main`, manual dispatch, or release tag | [Workflow runs](https://github.com/cbartens/bkit/actions) | The corresponding workflow checks out the selected commit. Scheduled maintenance has its own triggers. |
| Cloud agent workspace | The authorized feature or integration branch | Workspace supplied by the configured host | Cloud dispatch and the host's bootstrap. |
| npm registry | Version tag on a commit reachable from `main` | [Published package](https://www.npmjs.com/package/@cbartens/bkit) | The release workflow publishes the version in the manifest. |
| Consumer checkout | Version selected by the project's dependency and lockfile | Local project directory | The project installs the package and runs the bkit installer or upgrader. |

## Release path

> **Project slot**

```mermaid
flowchart LR
    Local["Producer checkout"] --> Feature["Feature branch"]
    Cloud["Cloud agent workspace"] --> Feature
    Feature --> CI["GitHub Actions: checks"]
    CI --> Dev["Integration: dev"]
    Dev --> PR["Release PR and required check"]
    PR --> Main["main"]
    Main --> Tag["Version tag on a main commit"]
    Tag --> Release["GitHub Actions: verify dist and release notes"]
    Release --> NPM["npm registry"]
    NPM --> GH["GitHub Release and stable major tag"]
    NPM --> Consumer["Consumer checkout"]
```

## Secrets and env config

> **Project slot**

The credential inventory, readers and rotation procedures are in [Security](security.md#secrets). The routes below describe the configuration this checkout actually uses.

<!-- prettier-ignore -->
| Environment | Route | Verification |
| --- | --- | --- |
| Producer and consumer checkouts | direnv reads the local tooling keys from the gitignored `.bkit/.env`. Local `gh` can use its own login. Optional importer and external-store credentials come from the operator's environment. | See [Setup](setup.md#environment-variables) for presence checks. Diagnostic output must omit values. |
| Cloud agent workspace | The owner provisions the selected host's dashboard from the generated private cloud setup file. Session identifiers are injected at run time. | Inspect the host-specific checklist and run `bkit doctor`. |
| GitHub Actions | Sync uses the same local and GitHub names for `BKIT_GH_TOKEN` and `BKIT_ANTHROPIC_API_KEY`. The cloud router reads the prefixed tracker and provider names listed in Security. GitHub injects its job token. A Claude job can use federation variables and job OIDC. | Review the config against the workflow and preview `node scripts/secrets/bkit-secrets.mjs sync --dry-run`. Sync can delete unlisted, unprotected secrets. If one mapped key is empty and the other is populated, sync deletes the empty key’s GitHub secret if present. Resolve the unmapped names before applying a sync. |
| npm registry | GitHub issues a short-lived OIDC identity to `release.yml`. npm verifies its trusted-publisher binding. | Verify the published package's provenance as described in [Security](security.md#verify-a-published-version). |

## Branch protection

> **Project slot**

<!-- prettier-ignore -->
| Branch | Required checks | Other rules |
| --- | --- | --- |
| `main` | `bkit-tests-check`, on an up-to-date branch | A pull request and linear history are required. Protection applies to administrators. The deletion ruleset also applies. |
| `dev` | No required status check in the effective branch rules | A repository ruleset forbids deletion. Feature integration follows the project's review and CI procedures. |

## Production rollback runbook

> **Project slot**

The released artifact is an npm package. Moving a distribution tag affects subsequent resolution. Consumers with an installed or locked version need a dependency change.

1. Identify the affected version, the last good version and their provenance. Inspect `npm view @cbartens/bkit dist-tags --json` and the matching GitHub Releases. If compromise is suspected, use the security incident runbook below.
2. The owner withdraws the affected version using the **Withdraw the bad version** step in § Security incident runbook. Deprecation warns installers. Repoint `latest` and the sliding Git tag only if they identify the bad version. Preserve the immutable version tag.
3. For affected checkouts, restore the known-good dependency and lockfile. Review the installed files and any already-applied file migrations against version control before running the pinned CLI. Preserve project-owned sections and records.
4. Verify the npm tags and deprecation notice, GitHub Release status and package provenance. Install the good version in a fresh checkout and run `pnpm bkit check`. Publish the fix as a new version through the normal release path.

## Dev rollback runbook

> **Project slot**

1. Identify the first bad commit on `dev` using its Actions run and the last passing run. Save the failing test or other evidence.
2. Prepare a revert or corrective commit on a branch from current `dev`. Include the engine source and matching `dist/` when either changes. Restore affected managed sources and regenerate their mirrors together.
3. Run the reproducing check, the relevant gates and `pnpm bkit:check:dist`. Integrate through the normal review path and verify the `dev` push run at the landed commit.
4. Check whether a version containing the change was published. If so, use § Production rollback runbook too. A dev revert updates the source tree. Installed packages and consumer-owned files require their own recovery.

## Commit-message force tags

> **bkit practice**

bkit's `bkit-ci.yml` recognises the tags below. They are case-sensitive and use the literal `[...]` form. A tag may appear anywhere in its source string. Tags compose: several on the same commit or PR title each fire independently.

**Where to put the tag:**

- **Direct push to `dev` or `main`** (no PR): put the tag in the commit message (`github.event.head_commit.message`).
- **Feature branch with an open PR** (open, synchronize or edit): put the tag in the PR title (`github.event.pull_request.title`). The commit message is not read, because the workflow fires on `pull_request`, not `push`.
- **Both surfaces** are checked by `contains()` in the env block, and a marker in either one wins for its event. Pick the right one: `[verbose ci]` in a feature-branch commit message has no effect, because only the PR title is read. On a manual run the "Read Verbose Marker (Manual Run)" step reads the head commit for `[verbose ci]`.
- **`workflow_dispatch`**: neither field is filled, so the template reads the head commit (`git log -1 --pretty=%B "$GITHUB_SHA"`) and every marker acts on a manual run, and keeps acting on every manual run until a new commit lands. `[verbose ci]` is read by the "Read Verbose Marker (Manual Run)" step of the static and unit jobs. `NODE_OPTIONS` stays off on a manual run, because `$GITHUB_ENV` cannot set it. Steer a dispatch with inputs when the marker would have to change on a commit that already exists. Inputs are mandatory when the dispatch default is expensive, for example when a dispatch forces the metered native build lanes past their reuse gate and spends build quota on every run. Gate the lookup behind an input that defaults to `false`.

<!-- prettier-ignore -->
| Tag | Effect | Scope |
| --- | --- | --- |
| `[force cache]` | Busts the task-runner cache for the run — recompute instead of replaying cache hits (e.g. turbo: `TURBO_FORCE=1`). Use when investigating suspected ghost-greens. | Read by `Detect Direct Push` |
| `[force build]` | The lighter hammer. Exposes `should_force_build=true` + `run_level=full`. It does not bypass `web_affected`, so integration, e2e and @live run only when web is genuinely affected. Use it to rebuild without paying @live's side effects. Deploy steps act on it only when they gate on the output. | Read by `Detect Direct Push` |
| `[force full]` | The hammer. Sets `run_level=full` and bypasses `web_affected`, so integration, `bkit-tests-e2e-web`, and `bkit-tests-live-web` run on any commit, including docs-only. The E2E spec set does not change, because a PR already runs the full suite. `@live` stays push-only: a docs-only `[force full]` push reaches it through the effective `web_affected`, but a PR or a dispatch never does. | Read by `Detect Direct Push` step |
| `[verbose ci]` | Escalates log detail for one run. Shipped stub flips turbo / Node / Vercel / Supabase / Playwright knobs: `TURBO_LOG_LEVEL=full`, `NODE_OPTIONS=--trace-warnings --trace-deprecation` (a job-level `env:` key, never a `$GITHUB_ENV` write, which the runner rejects while still reporting success), `DEBUG=vercel:*,supabase:*`, plus Playwright `--trace=on` (when E2E stub enabled). Add your stack's equivalents to the same `env:`. Use when `bkit-debug` diagnose returns thin evidence; never for routine pushes (trace.zip files are MB-scale). See `testing.md` for the full knob list and the `--reporter=line` hostile gap. | Read by the job-level `env:` of `bkit-tests-static` (copy the same `env:` onto each lane) |
| `[skip ci]` / `[skip actions]` | Honoured natively by GitHub Actions: a push or pull request starts no run. A manual start (`workflow_dispatch`) still runs. Use sparingly: the suppressed run will not appear in `gh run list`, and downstream `workflow_run` triggers will not fire. | Native GitHub behaviour, not a bkit-level toggle |

**Two deploy-forcing markers only: `[force build]` and `[force full]`.** No granular `[force e2e]` or `[force live]` marker exists, because they would be silent no-ops gated behind `web_affected`. `[force full]` is the single gate bypass ("validate everything"): one effective `web_affected` drives integration, e2e and @live the same way.

- **Precedence: `[skip ci]` / `[skip actions]` vetoes any force marker.** Pushing a `[skip ci]` commit starts no run, because GitHub suppresses it natively before `bkit-ci.yml` runs, and no force marker undoes that. To validate the commit, drop `[skip ci]` before the push. **If** it is already on `dev` → start the workflow by hand.
- **`[force cache]` is a separate axis.** It busts task-runner replay (for example, turbo `TURBO_FORCE=1`), which is a different axis from which lanes run. It is never folded into `[force full]`. Combine `[force full] [force cache]` for "everything, fresh."
- **Marker parity (deploy-forcing set).** The e2e and @live lanes resolve a per-SHA deployment, so a marker that force-runs them must also force the host build. Otherwise the lane dies at "resolve deployment URL". The host build-cancel script (for example, Vercel `ignoreCommand`) must honor every marker in the deploy-forcing set: the shipped `[force build]` and `[force full]`, plus any consumer marker that widens a deploy-backed lane. Assert this in CI (`grep -qF` over the cancel script). `[force cache]`, `[verbose ci]` and `[skip ci]` act on the test plane only, and the cancel script does not honor them.
- **Match a signature, not a spelling.** A value-list marker (`[platform web ios]`) is invisible to a substring test for `[platform web]`. Match the opening token (`[platform `) on both sides. An assertion pinned to one spelling stays green while the cancel script kills the build the marker asked for.
- **A widening marker is an or term, never a condition.** A marker that adds a lane the affected graph missed must only widen. Used as a condition (`contains(plan.platforms, 'web')` in a lane `if:`), it also removes: `[platform ios]` on a web-touching commit silently drops the web lane, and the run goes green. Guard the direction with a check over the workflow text, and mutation-prove it both ways. Intent alone does not hold this shape.
- **Widen the job gate and the step gates together, or not at all.** A job-level `if:` alone starts the lane while every step inside it skips. The result is a green lane that ran nothing, which is the capstone's own failure mode, arriving where the capstone cannot see it. Step-level readers of a plan value can far outnumber its job-level readers, so count them before you widen a shared plan value.
- **Forcing a subset** (builds without their tests): do not widen the shared value. Derive a new boolean beside it (`build_forced` next to `web_affected`), and gate only the lanes it owns. This is valid only for a lane with no step-level reader of that value. Assert that directly, with an error message that names what breaks when someone adds one.
- **Invoke the marker parser unconditionally.** A substring pre-gate in front of a parser is a silent no-op. A pre-gate on the literal `[screenshots ` with a trailing space never matches a bare `[screenshots]`, so the step exits 0 with an empty plan, and the run goes green having captured nothing. Run the parser every time, and let it own every failure class (unknown value, invalid combination, arguments to a bare flag), loudly, in the planner, before any lane starts.

A direct push to `dev` (no merged PR ancestry) auto-busts the task-runner cache (for example, turbo `TURBO_FORCE=1`) regardless of tags. See the `bkit-debug` runbook for why the cache is busted.

## Autonomous phase-close prerequisites

> **bkit practice**

The design and plan Close Workflow lands docs on `dev` in one of two ways. Every runtime first builds the close commit off `origin/dev` and pushes it straight to `dev`. When that push goes through, no repo setting is required, and no PR is created. When GitHub refuses it (branch protection or a ruleset on `dev`), the close opens a PR and squash-merges it, which adds two repo prerequisites. Neither is pre-flighted, because no admin-scope token is required. Instead, a missing prerequisite shows itself when the close's own merge fails loudly.

- **Branch protection on `dev` permits the autonomous merge**, because no human review is required. The PR-path merge does not wait for checks: its merge subject carries `bkit [skip ci]`, so a docs-only close dispatches no run to wait for. A rule requiring status checks to pass will block it.
- **"Automatically delete head branches" is enabled** (repo Settings → General). The PR-path close deliberately does not pass `--delete-branch`, because `gh` would also delete the local branch. That fails when the branch is checked out in a worktree, and returns non-zero after a successful merge. Head-branch cleanup relies on the repo setting instead.

A refused ship FAILED flush (`bkit workflows handover --flush`) opens and merges a `ship-failed/{FID}` PR under the same two prerequisites; a `ship-failed/{FID}` branch already on origin is merged into the new record, and its open PR is reused.

Confirm both before running phase closes from a cloud agent session.

## Run-level decision matrix

> **bkit practice**

bkit ships a mostly flat, wide scaffold. `bkit-tests-scope` always runs. It reads the markers once, computes `run_level`, the optional `run_migration` and `tenant_target`, and emits the `bkit-test-plan` JSON. It fans out to every lane (`bkit-tests-static` / `-unit` / `-build-web` / `-build-ios` / `-build-android` / `-integration` / `-e2e-web` / `-e2e-ios` / `-e2e-android` / `-live-web` / `-migration` / `-reset` / `-cleanup`), and `bkit-tests-check` joins them. `bkit-tests-deploy` runs on a push to the default branch only, promotes the release before the E2E / `@live` lanes run, and is not required. Static/unit/integration/build wait only on the planner.

**Ordering edges:**

- **If** `bkit-tests-migration` owns the shared-remote migration apply → every lane that hits that database `needs:` it with `result != 'failure'`.
- On the default branch, migration also waits for static / unit / integration / build-web before it touches production's database.
- `bkit-tests-reset` sits after migration and before those lanes.
- On the default branch, every tenant lane `needs:` `bkit-tests-deploy`, and refuses unless production serves this run's build.
- Do not gate `bkit-tests-live-web` behind static/unit/integration/e2e.

Adopt only the lanes this repo has. Lane names and the adopt order are in `testing.md` § CI test tiers. Before you spend on CI speed, measure the job graph and find the pole (the lane that sets the wall-clock time). The jobs above the reference in `bkit-ci.yml` are the any-repo starter. The **full CI scaffold reference** names each target job's `needs`, `if`, and step order. When a starter stub disagrees with that reference, follow the reference.

<!-- prettier-ignore -->
| Run level | When | Runs | Defers |
| --- | --- | --- | --- |
| `none` | `[skip ci]` / `[skip actions]`; or release-PR mirror mode (the capstone copies the `dev` push run — § One CI run per dev commit). | Planner, then stop. | Every test lane. |
| `partial` | Push to `dev` that came from a merged PR, and no `[force build]` / `[force full]`. | Static, unit, integration when `web_affected`, build lanes, migration. `@live` (`bkit-tests-live-web`) still runs on this push when `web_affected`. | `bkit-tests-e2e-web`. Deploy (not the default branch). |
| `full` | Pull request; `workflow_dispatch`; push to `main`; direct push to `dev` (no merged PR); `[force build]` / `[force full]`. | Partial's lanes, plus `bkit-tests-e2e-web` when `web_affected`. Same spec set as a push (`testing.md` § E2E on PRs). | `@live` off a PR and off a dispatch. On a default-branch push, `bkit-tests-deploy` promotes before the E2E / `@live` lanes run. It is not required, and its own `concurrency:` group stops two releases overlapping. Health runs as `workflow_run` after CI. |

Device lanes follow `plan.run_native_*`, not `run_level`. The same rule holds on a PR, a push (including `partial`), and a dispatch.

## One run per branch or pull request

> **bkit practice**

```yaml
group: ci-${{ github.workflow }}-${{ github.event_name == 'pull_request' && format('pr-{0}', github.event.pull_request.number) || github.ref }}
cancel-in-progress: ${{ github.ref != 'refs/heads/main' }}
```

A newer run cancels the older one on every event except the default branch, which queues. That run promotes the deployment, so cancelling it mid-promote could strand production across two releases (§ Promote before the lanes). A pull request keys on its number, and a push or dispatch keys on the ref, so a PR and a `dev` push still overlap. A `workflow_run` observer sees the latest run on that ref only.

A push diffs against the head of the last successful CI run on that branch, not `github.event.before`. Fall back to `github.event.before` only when there is no such run, or when that run's head is no longer an ancestor. A `workflow_dispatch` has no base commit, so short-circuit the affected step to fully affected. `HEAD~1` is only for the delta gates on a dispatch. Markers act on a dispatch through the head commit, and inputs steer it without a new commit (§ Commit-message force tags). The planner parses markers once, and every lane reads `plan.markers_present`. The only re-read of the commit or PR text is the workflow-level task-runner cache bust (for example, `TURBO_FORCE`). Validate the plan JSON with `has()` / `!= null`, because jq `//` treats `false` as absent and drops a real `run_live: false`.

Migration-immutability and slop-delta run on every event against that same base. The starter's copies of those steps are still `pull_request`-only, and that `if:` is the shape from before the planner existed. Point them at the planner base once `bkit-tests-scope` exists. Pre-push on a `dev` push resolves the same base (`bkit-resolve-push-base.mjs --local`, `.bkit/templates.md` § Git hooks) and exports it as `SLOP_BASE_REF`. A repo-owned migration-immutability pre-push check reads that variable too.

Composition guidance:

- `steps.detect.outputs.should_force_build` / `should_run_full` escalate the run into `full`.
- A `dev` push with no merged PR (which auto-busts the cache, for example `TURBO_FORCE=1`) is a recovery signal: partial CI with the cache busted.
- Health (or smoke, when the probe is a script rather than a health URL) is a separate workflow that runs as `workflow_run` after CI succeeds. It is not a required check. Use one of the two, unless the probes differ (§ Smoke trigger plumbing).
- The capstone `bkit-tests-check` is the sole branch-protection required check. `bkit setup protect-main` applies it, reading the check name from `bkit.testing.ciCapstone` and the workflow from `bkit.testing.ciWorkflow`. Green means the expected tiers ran and passed (`green == validated`), not merely that the tests job did not fail. A `partial` or cache-skipped green is not a `full` validation.

### Parallel test lanes (one lane per tier)

Each tier gets its own parallel lane (job): `bkit-tests-static` / `-unit` / `-integration` / `-e2e-web` (+ `-migration` / `-live-web`, and optional `-build-ios` / `-e2e-ios` / `-build-android` / `-e2e-android`). Do not run the tiers as steps of one monolithic `bkit-tests` job. bkit CI and consumer repos run separate lanes, which has proven out. Wall-clock time is `max(lane)`, not the sum of serial steps. Each tier gets honest coverage, an executed count and job-level permissions, and a slow tier cannot serialise the fast ones.

The cost is duplicated per-lane setup (checkout, install, and shared infra such as a local DB). Reduce it with a remote task-runner cache (for example, turbo) and a DB service container. The capstone `needs:` all lanes, and each lane emits its executed count so the capstone can assert it was not hollow (`testing.md` § Validated means executed). Start with `-static` + `-unit`, and add a lane per tier. In a tiny repo you can collapse the tiers into steps of one lane, but the capstone must then assert each tier's count through step outputs. E2E full-suite parity and local-vs-preview DB routing are in `testing.md` § "E2E on PRs".

**Shared resource: reset first, clean up last** (optional). Use this when 2+ lanes use one long-lived resource. `bkit-tests-reset` runs after scope + migration, takes a lease, and puts the resource in its known state before any of those lanes start. `bkit-tests-cleanup` runs last, `if: always()`, and releases the lease. The lease is what serialises an overlapping PR and `dev` push. The planner names at most one target; an empty target skips both jobs. Capstone reds if a planned reset skipped or either job failed. Drop both when the resource is provisioned fresh per run (`testing.md` § Provision backing services fresh — the preferred answer).

**Runner size is a per-lane lever, and only for the pole.** In a flat graph, one lane defines the wall-clock time (commonly E2E). A larger runner (more vCPU / RAM) raises internal parallelism (more workers, concurrent E2E projects), which can cut a long lane substantially. Scope it with `runs-on: <your-larger-runner-label>` to one lane, and keep the default runner everywhere else. Three caveats:

1. **A higher per-minute rate.** Confirm the rate before you adopt a larger runner, because it may not show until the first invoice. [Depot](https://depot.dev/docs/github-actions/runner-types) labels (for example, `depot-ubuntu-24.04-8`) are ~30% cheaper than GitHub-hosted runners. `bkit-ci.yml`, `bkit-cloud.yml` and `bkit-renovate.yml` are templates you own, so set `runs-on` in your copy.
2. **Zero wall-clock gain when it is aimed at a lane that is not the pole.** The pole is the slowest lane, and it sets the run's wall-clock time. A bigger runner on any other lane saves no time, and it pays off only once its own lane is the pole. Measure first, and re-measure afterwards, because the pole moves.
3. **A label that does not exist does not fail, so the job queues.** A typo'd or retired label raises no error anywhere: the job stays queued indefinitely, and the run neither reds nor completes. Set the label in exactly one place, derive every `runs-on:` from it, and make the planner fail closed when there is no label.

**Cut per-request cost before peak concurrency.** Fan-out multiplies every per-request call to a shared external service. For example, a per-navigation auth call under a wide fan-out turns into thousands of `GET /auth/v1/user` requests in minutes. That stalls the provider and reddens lanes on other machines that share it. Audit those calls before you widen the fan-out. Verify locally first (JWKS), and call the service only when the local check cannot decide. This is cheaper than either lever below.

**Phase-split before a bigger runner.** When fanned-out lanes fail together, find the contended resource before you spend. The tell-tale is that adding lanes raises the failure count and a lane on a separate machine reddens too. That second fact is the diagnosis. A lane on its own runner cannot be starved by this runner's CPU or memory, so the contention is a shared remote resource (for example, the DB), and a bigger runner buys nothing. Lower the peak concurrency, not the total:

- Order the groups into phases: wait on group 1's PIDs, then launch group 2.
- Leave the concurrency inside each group untouched.
- Feed both groups' exit codes into one failure counter, so a red in either group still reds the step.

### turbo `//` over-triggers `web_affected` on docs-only diffs (turbo monorepos)

Capture turbo stdout and stderr separately. Merging them with `2>&1` puts the banner in the JSON, so jq falls back to `[]` and the lane ghost-greens. On an error, a missing base, or non-JSON output, set `web_affected=true`.

The `bkit-tests-scope` affected graph (monorepo) forces `web_affected=true` on a real global dependency change. Turbo attributes any changed root-level path outside a workspace or an undeclared `globalDependency` (`docs/**`, `README`, `LICENSE`, …) to the root `//` (`FileChanged`). A fallback that keys on any `//` `FileChanged` cannot tell a global-dep bump from a docs-only diff, so it over-triggers: e2e is scheduled, the ignore command cancels the docs-only preview, and `Await Deployment` reds e2e on every docs-only push.

Fix it at the source: force on a global dep only when a real global dep changed.

- Intersect the changed root files with `turbo.json` `globalDependencies` / `globalEnv` (plus the root lockfile and `package.json`), and force `web_affected` only on a match.
- Turbo-pinned `//` paths (docs, metadata, root dirs that trigger nothing) must not force it.
- A narrow `docs/**`-only guard is the same idea, but incomplete, because a `README`-only diff still over-triggers. Prefer the `globalDependencies` intersection.

The fix goes in the consumer's `bkit-ci.yml` (adopted template, `bkit-stub:affected-graph`). Port it to each monorepo. It is separate from `[force full]`, which deliberately bypasses `web_affected`.

### Promotion-lag warning (`Check Default Branch Lags Dev`)

CI on `dev` proves the code is good, but nothing checks that the good code reached the default branch. The gap matters, because some surfaces read live from the default branch, not from `dev` or the validated tip:

- **Renovate** resolves its config only from the default branch (see § Dependency updaters). A `renovate.json5` edit on `dev` is inert until promoted. `useBaseBranchConfig: "merge"` softens this for the config file, but that setting is itself read from the default branch.
- **Scheduled / default-branch-triggered Actions** run the default-branch copy of each workflow, so a `.github/workflows/` fix on `dev` does not take effect on those runs until promoted.
- **The published package / production deploy** are cut from the default branch, so unpromoted `dev` work is invisible to consumers.

`Check Default Branch Lags Dev` (`bkit-tests-static` lane) closes this blind spot. On every `dev` push it diffs `renovate.json5`, `renovate.json` and `.github/workflows/**` against the default branch. **If** they are stale → it writes a `::warning::` and a `$GITHUB_STEP_SUMMARY` note. It is a non-blocking nudge, and it checks only the surfaces that are consumed from the default branch. To clear it, open a `dev` → default-branch PR.

It ships in the `bkit-ci.yml` template as the `Check Default Branch Lags Dev` step, and `bkit upgrade` lists `bkit-ci.yml` when it changes. It is safe even without default-branch-behind-`dev` gating: it runs on `dev` pushes only, and skips itself when the default branch is `dev` or unset.

### One CI run per dev commit (release PR mirrors the `dev` push run)

This is optional. A same-repo promotion PR into the default branch (head `dev`, or a `release/*` branch cut at the `dev` tip) has the same head that the `dev` push run already tests, so a full PR run repeats the slowest run in the repo. Mirror mode runs it once.

- **Planner** (`Decide Release Mirror`, `bkit-tests-scope`): **if** the event is `pull_request` **and** head repo == this repo **and** base == default branch **and** `head_ref` is a promotion branch (`dev`, or `release/*`) → `mirror_push_run=true`, `run_level=none`, `run_e2e` / `run_live` / `run_migration` / `web_affected=false`. Every lane skips. The field is required in the plan (`false` otherwise). Fork PRs and every other head / base pair keep the normal plan.
- **Capstone** (`Mirror Push Run`, `bkit-tests-check`, before `Assert Test Plan Followed`): `bkit runs mirror --head <PR head sha> --branch dev --max-minutes 170`. It waits for the `dev` push run at that SHA (each poll is `bkit runs gate --event push`), and passes only when that run's capstone passed. The step runs bkit, so the job needs a checkout and installed dependencies, both ungated. Neither step sets `continue-on-error`.
- **Never skip the PR's required check instead.** A skipped required check can read as passed on the PR while the push run is red.
- **`release/*` resolves the push run by SHA.** A `release/*` head with no green `dev` push run (extra commits past the `dev` tip) fails the mirror red (exit `3`). That failure is safe, not silent.

<!-- prettier-ignore -->
| Push run at PR head | PR `bkit-tests-check` | `bkit runs mirror` exit |
| --- | --- | --- |
| Capstone `success` | Green | `0` |
| In progress | Waits (`--max-minutes 170`, job `timeout-minutes` 180 in this mode only) | `4` at the limit |
| Failed / cancelled / capstone absent or skipped | Red | `1` |
| None within 10 min (`[skip ci]` at the `dev` tip dispatches none) | Red — push a commit without it to `dev`, re-run the check | `3` |
| GitHub API error 3x in a row | Red | `20` |

**Preconditions.** Mirroring copies whatever the push run validated, so these must hold:

1. **A `dev` push resolves `run_level=full`.** Drop the merged-PR → `partial` arm from `Decide Run Level`. A `partial` push run skips E2E, and the release PR inherits that.
2. **A push run diffs against the last green push run's head**, not `github.event.before`. Otherwise a red run N followed by an unrelated commit N+1 plans a green N+1 that never re-tests what N broke, and the mirror copies that green.
3. **Promotion hangs off the push to `main`** (`bkit-tests-deploy`; § Promote before the lanes), never off the PR check. The mirror is the merge gate, and the default-branch push run is the release gate.

**Operating it:**

- **If** you open the release PR after `dev` is green → the check passes within a minute.
- **If** you open it earlier → the check waits for the push run.
- A red push run that is re-run to green does not update the PR. Re-run the PR's `bkit-tests-check` afterwards.
- A new `dev` push moves the PR head. `pull_request` concurrency cancels the old mirror and starts one for the new SHA.
- The release PR gives up PR-only output (coverage comments, PR-only coverage measurement). None of it blocks a merge.
- Feature → `dev` PRs are unaffected. `pull_request => run_level=full` (§ Consumer CI contract) still holds there, and `/bkit-ship`'s gate relies on that.

## Workflow-file limits GitHub does not enforce visibly

> **bkit practice**

**The 21,000-character expression cap.** GitHub compiles every block scalar containing a `${{ … }}` expression as one expression and refuses to compile the workflow past 21,000 characters:

```
failed to parse workflow: (Line: 2112, Col: 14): Exceeded max expression length 21000
```

The cap is undocumented and invisible to the toolchain, because the file stays valid YAML, passes `actionlint`, and passes GitHub's own `@actions/workflow-parser`. GitHub refuses to compile it, almost silently. `pull_request` runs are never created, so the PR sits with no checks and no API error. A push to a branch that the `on:` filters exclude mints a zero-job run named after the file path. A step already close to the 21,000 cap crosses it with a few kilobytes of added prose, and CI then stops running on that branch with nothing to read.

- **A comment inside a `run: |` body is part of the expression.** A `#` comment above the step is free. Keep that comment to the rule plus a pointer at this section. The essay stays here. Pasting it into `run:` is what trips the cap.
- **Guard below the cap, not at it.** 20,999 leaves the next edit no room, and it fails unreadably. In the static lane, scan `.github/workflows/*.{yml,yaml}`, measure every block scalar containing `${{`, and fail with a margin (for example, at 20,000).
- **A long `run:` body is the symptom.** The fix is rarely compression. Move the logic into a script the step calls (`node scripts/ci/…`), which also makes it unit-testable.

## Post-merge dev CI auto-routing

> **bkit practice**

`bkit-cloud.yml`'s `workflow_run` trigger fires when CI completes on `feat/**` and `dev`, never on `main`. The per-branch success / failure matrix lives in `.bkit/cloud.md` § Branch-aware routing. The post-merge surfaces add the following on top of it:

- **Trigger scope.** Dispatch jobs gate on `workflow_run.head_repository` being this repo, so a fork PR's CI completion never boots one. On `dev`, the same gate excludes `conclusion == 'success'` outright, so a green post-merge run costs zero runner minutes. The merge already happened, so that run only confirms the regression check passed.
- **FID recovery on `dev`.** No open PR exists, so `{FID}` comes from the squash-merge commit scope (`feat({FID}): …`) first. The fallback is the `bkit:fid` marker in the body of the merged same-repo PR for that SHA. **If** neither resolves → it does nothing and dispatches nothing.
- **Loop bound.** A `dev` CI failure dispatches `/bkit-debug` until the `{FID}` has `bkit.workflows.debug.fix.maxAttempts` + `bkit.workflows.debug.soak.maxAttempts` distinct failed CI SHAs (3 + 3 by default). `/bkit-debug` creates no branch of its own, so on this surface it remediates on `dev` itself, and its push re-triggers this same router. The cap is what ends that loop. `feat/**` is not capped here. `/bkit-debug` bounds it with the same two limits, counted across every debug run of the feature.

**Auto-route contract:** whenever the issue carries `bkit:auto`, `/bkit-ship` adds the `bkit [auto route]` free-tier gate marker to the squash-merge `--subject` (not just the sync-merge commit). That marker is what lets `dev`-triggered runs through the existing `bkit-cloud.yml` gate, and there is no second gate path. The `[skip ci]` ship-DONE close commit that follows the squash merge never carries the marker and never triggers CI, so it cannot interact with this trigger. The trust surface, the kill switch and the cap's tamper caveat are in `docs/security.md` § CI Auto-Route Trust.

**Docs-only-diff precondition:** the `dev`-trigger path routes every post-merge CI failure to `/bkit-debug`. That is correct for docs-only diffs only when the consumer's `bkit-ci.yml` deploy-await step treats a host-cancelled build as a skip, not a red (skip e2e and stay green; for example, Vercel `CANCELED`). **If** a consumer reds on a host-cancelled build → every docs-only squash-merge to `dev` falsely dispatches `/bkit-debug` and burns loop-cap budget. Verify this for each consumer before you rely on the `dev` trigger.

**Consumer-repo acceptance note:** the full happy-path loop (squash-merge → post-merge CI → `workflow_run` → `/bkit-debug` dispatch → fix PR → re-merge) can only be exercised on consumer repos that have `bkit-cloud.yml` installed and its dispatch secrets wired (see the cloud-agent auth surfaces in `docs/security.md`). A consumer without `bkit-cloud.yml` installed, or without CI running on `push: branches: [dev]`, never emits the `workflow_run` event this trigger depends on. The feature then becomes a silent no-op, not a failure.

## Ship gate + bookkeeping

> **bkit practice**

`/bkit-ship` first reconciles the feature branch with `origin/{branch}` (`bkit branches sync --reconcile-feature`): it fast-forwards a behind branch, merges a diverged one (never a rebase or force-push) and plain-pushes unpublished code with a CI-running head. Setup and every reconciled candidate refuse inherited unpublished `dev` commits, naming them. It is then keyed on `bkit branches sync --head=<PR head>`, which reports whether `origin/dev` is an ancestor of the PR head (`basePath`). A merged PR is reused only when the branch holds no work past its recorded head; otherwise ship opens a new PR.

- **Path A** (`dev` has not moved) resumes read-only: no merge, no bookkeeping commits, no push. Then it merges.
- **Path B** (`dev` moved) merges `origin/dev` into the feature branch locally with `bkit branches sync --merge`, pushes it plain, and re-validates the merged head. The block commits the run's uncommitted work first, unions the append-only ledgers, takes a conflicted lockfile from `dev` before regenerating it, takes a conflicted generated register (`docs/capabilities.md`) from `dev` before rebuilding it, with `dev`'s copy of the generated block in a doc the register's script copies that block into, and merges a conflicted install record (`.bkit/version`) entry by entry, with `dev`'s value where both sides changed an entry; a conflict outside those goes to `@bkit-ship-conflict-resolve`, which hand-resolves it and re-runs the block. A server-side update-branch is never used, because GitHub ignores `merge=union` and reports a ledger-only divergence as a conflict.

Both paths end at the same gate: `bkit runs gate --head=<current> --fresh-base` exits 0 (capstone concluded `success`) at the current PR head. `--fresh-base` also requires a freshly fetched `dev` to be an ancestor of the validated code head, before any override or bookkeeping carry-forward. Stale `dev` exits 19 and returns to the Step 4 integration; missing or mismatched base evidence exits 20. Merge refusals are classified by `bkit prs merge --ship-retry` from an independent reread: a moved head returns to validation, a new conflict with `dev` returns to integration, and any other refusal stops with its reason. All of these consume the same `bkit.workflows.ship.merge.maxAttempts` allowance. The merge API does not pin the base SHA, so a `dev` update between the final read and the merge remains a residual race; the post-merge capstone check reports it. Exit codes: `docs/observability.md` § `[bkit-runs]` prefix — ship merge gate.

### Consumer CI contract — `pull_request` resolves to `run_level=full`

The merge gate (`bkit runs gate`) asserts the capstone job's `conclusion=success` at the head being merged. That assertion only means something while `pull_request => run_level=full` holds: the capstone is green because every expected tier ran and passed, not because the lanes were skipped (see `## Run-level decision matrix` above). A consumer that narrows CI on `pull_request` has, by doing so, opted out of the merge-gate guarantee:

- **`paths-ignore` / `paths` filters** that skip `pull_request` on some changes mean the capstone may not run at all. With no workflow run at the head, the gate refuses with code 10.
- **A docs-only short-circuit** in the host's build-cancel (Vercel `ignoreCommand` / Netlify) that cancels the run mid-flight means the capstone may land `cancelled` (gate code 15) or never complete (code 11).
- **A `[skip ci]` token** in a feature-branch commit subject when the PR opens makes GitHub suppress the `pull_request` run entirely. The PR's `statusCheckRollup` is then vacuously empty, so there is no run at the head (gate code 10).

`bkit runs gate` covers the common violation shapes. It reports a skipped non-capstone lane but does not refuse it, because the judgement of planned versus vacuous belongs to the capstone, which takes every lane result as an input and already asserts it per lane. The gate cannot make that judgement itself, because the jobs API reports no reason for a skip: a job skipped by a job-level `if:` never reaches a runner, so it carries an empty `steps` array.

**Code 16 is opt-in, and must stay that way.** It fires only for lanes named in `bkit.testing.ciRequired` (a package.json array), and the default empty list never refuses. A blanket refuse-on-any-skip can never be satisfied with the CI shape bkit ships. A lane whose `if:` is event-scoped cannot run pre-merge at any head: `bkit-tests-live-web` runs on a push to `dev` or the default branch only. A pre-merge gate that demands such a lane refuses every PR forever. Device lanes (`-ios` / `-android`) use the same rule on a pull request and a push, so do not treat them as post-merge canaries. Name a lane in `bkit.testing.ciRequired` only when your capstone does not assert it and the lane genuinely can run pre-merge. `BKIT_SHIP_GATE_OVERRIDE` remains the audited per-head escape hatch.

**Code 12 on generated files gets one fix round (`bkit.testing.ciGenerated`).** When CI fails at the head, the gate reads the run's jobs and prints each failed step outside the capstone as `{job}/{step}` (`failedSteps`). A job that failed, timed out or was cancelled with no failed step prints as `{job}/`, which matches no entry. `regenerable` = true when every failed step is on the list: the fixed floor `CI_GENERATED_FLOOR` (`bkit-tests-static/Check Capability Register`, `bkit-tests-static/Run bkit Check`, the two template steps a stale `bkit:generate` output fails) plus the repo's `bkit.testing.ciGenerated`. Ship Step 10 then runs `bkit branches regenerate`, commits only what `bkit:generate` changed, pushes and lets CI re-check, within `bkit.workflows.ship.merge.maxAttempts`. One failed step off the list sends the whole refusal to the Failure Path, because fixing half of it still leaves CI red.

- **Add** a step to `bkit.testing.ciGenerated` (a package.json array of `{job}/{step}`, the job id and the step's `name:` in your CI workflow) only when `bkit:generate` writes what that step checks. bkit's own repo lists `bkit-tests-static/Assert Dist Freshness`, because `bkit:generate` rebuilds `dist/`.
- **A missing, malformed or empty list** leaves the floor alone. The key adds to the floor and cannot remove from it.
- **A repo without a `bkit:generate` script** → `regenerate` reports `undeclared` and ship goes to the Failure Path.

Codes 10-15 still carry the guarantee that a green result is not vacuous: a run exists, at this head, completed, not cancelled, with the capstone present and green. Code 14 (green at a superseded head) requires `--branch`. The head-keyed run query is filtered server-side, so a moved head returns the same empty list as a head that never ran, and only a second branch-scoped query separates them.

A run that is present and degraded but not skipped (for example, a required lane ran a reduced test set because of a consumer config the gate cannot see) is a residual risk. It is named here, and not claimed as covered. The capstone is green because bkit's own `run_level` planner computed `full`, and a consumer narrowing inside a lane bkit does not own is invisible to the gate. Keep the capstone (`bkit-tests-check`) as the sole branch-protection required check, so `green == validated` survives a docs-only push. Do not add per-lane required checks, because a hollow lane then green-bars the capstone.

**No duplicate dispatch on an already-triggered head (ship Step 9):** a branch push fires `pull_request` at the new SHA on its own, unless its HEAD carries `[skip ci]`. Ship's Step 4 merge push carries no skip token, so it fires a run there. The scaffold keys a pull request on `pr-{number}` and a `workflow_dispatch` on `github.ref`. The two are separate groups, so a redundant dispatch is never cancelled and burns a full duplicate run. Ship probes the head whose CI the gate will check (`VALIDATED_HEAD`) with `bkit runs wait --head=<VALIDATED_HEAD> --branch=<branch> --until=present --dispatch-if-absent`, which dispatches only when no run appears. The probe is not a pass condition. The completion wait (`bkit runs wait --head=<VALIDATED_HEAD> --until=completed`) reads only runs at that exact head, so a completed run from a superseded head never answers it. Gate codes 10 / 11 / 14 re-enter that probe-and-poll only, never the deferred sweep. Codes 17 and 19 (and revalidation code 21) return to Step 3 or Step 4 instead, and imported feature code invalidates the covered sweep and docs work. `bkit.workflows.ship.merge.maxAttempts` bounds the retries, and it counts gate refusals and failed merges together.

**No CI run for ship's own docs commit (validated-head carry-forward):** ship's pre-merge `[skip ci]` bookkeeping commit (docs, summaries, ledgers, skill removals) runs no CI.

- **If** every path between the last CI-tested commit and the PR head is on the bookkeeping allow-list (`bkit ledgers only-bookkeeping`) → `bkit runs gate --validated=<sha>` checks CI at the tested commit.
- **Else** → the gate refuses with code 17 and ship returns to Step 3 to reconcile the new feature code.

The merge still pins the exact head (`--match-head-commit`). A green PR costs zero extra runs. The bookkeeping commit merges untested, and post-merge `dev` CI (the `ship-merge-ci` row) is the backstop. **If** `dev` requires status checks (classic branch protection or a ruleset) → GitHub refuses a head with no run, so ship runs CI at the PR head.

### Consumer rollback path

To unwind a bad ship surface (the gate command, managed config, or a rewritten `bkit-ship.md`) without downgrading unrelated fixes:

1. **Pin the previous `@cbartens/bkit`** in `package.json`. The sliding `@v{N}` tag receives patches automatically, so a regression lands through the tag. Pin to the last known-good immutable `v{N}.x.y` or `@<sha>` (see § Sliding major-version tag). Re-install, and confirm that `bkit check` reports no drift.
2. **Hold `bkit upgrade` for `.bkit/core/workflows/bkit-ship.md`** until the regression is fixed upstream. The gate (`bkit runs gate`) and ship's waits ship inside the `@cbartens/bkit` package (`dist/`), not as files in your repo, so the version pin in step 1 is what rolls them back. Other bkit upgrades are independent.
3. **Audit any `BKIT_SHIP_GATE_OVERRIDE` rows** written in the meantime in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. Each `type:"ship-gate-override"` row is a sanctioned escape that turned a refusal into a merge. Treat every row as a PR whose capstone was not green at the merged head, and re-verify it against the pinned-good gate (`bkit runs gate --head=<sha>`). `[bkit-runs] override honoured for head …` is the matching `docs/observability.md` grep key.
4. **No per-workflow pin or revert exists.** The package pin plus the selective `bkit upgrade` hold is the recovery path. Document any incident in `docs/failures.jsonl`.
5. **Review findings rollback:** Pin the previous `@cbartens/bkit` version and revert `bkit-build.md`, `bkit-plan.md` and `bkit-design.md` together so `challenge merge` and `review open` / `review check` stay aligned with their workflow handlers. Older versions ignore `finding-check` status rows and extra `challengeFindings` or `reviewFindings` snapshot keys.

Ship's docs sync, summaries, `SHIPPED` roadmap row and skill removals ride the PR as one `[skip ci]` commit on the feature branch before the merge. The other pre-merge pushes are opening a missing PR, the Path B merge push, a `bkit:generate` commit (Path A, and the regenerate round after a red CI run). Status rows (`status.jsonl`) go to the feature worktree's tree on every runtime (`BOOK_ROOT` = `{WORKTREE_PATH}`), and ship never checks out `dev`. See `.bkit/workflows.md` § `status.jsonl` — workflow state SoT. The post-merge tail is one `[skip ci]` close commit, built in a throwaway checkout of `origin/dev`, that carries the book:

- Ship pushes it to `dev`.
- **If** `dev` moved → ship rebuilds the commit and pushes again.
- **If** the push is refused → ship opens a `ship-close/{FID}` PR, or reuses the open one; a `ship-close/{FID}` branch already on origin is merged into the new record first.

## Smoke trigger plumbing

> **bkit practice**

Smoke runs after the deploy, in its own workflow, off the merge gate (what it actually probes is in `testing.md` § Smoke). When `bkit-tests-deploy` promotes inside CI, that probe is `bkit-health.yml` (`.bkit/templates.md` § Health check): one workflow, not a second smoke file. Pick the trigger by where the deploy happens, not by habit:

- **If** the deploy happens inside CI → key smoke to `workflow_run` (the CI workflow `completed`, any conclusion), and probe only when production serves that run's commit. The deploy promotes before the tenant lanes, so a red run can still have put a release live. Fail, rather than skip, when production's commit cannot be read. Mind the 3-level `workflow_run` chain cap, because a fourth chained workflow will not fire.
- **If** an external platform deploys after the merge (Vercel / Netlify-style Git integration) → key smoke to a post-deploy signal: `deployment_status` (`state == 'success'`) or the platform's `repository_dispatch` event. Smoke then fires when the deploy is actually live, not merely when CI finished. `workflow_run` in this case smokes a deployment that is not serving yet, or is about to be replaced.
- Either way, make smoke a separate, non-blocking workflow (never a required check), and wait for the target to be serving before probing, because ready != serving (`testing.md` § Deploy-reachability).
- Do not wire smoke into branch protection, because it gates observability, not merges.
- Do not key smoke to `workflow_run` for an externally deployed app, because it then probes the old build.

## Applying migrations at deploy time

> **bkit practice**

The deploy-time apply and the test-time replay gate are different guarantees. Keep both, preferably in the same always-on lane (`bkit-tests-migration`):

- **Apply (deploy path):** push only the new migrations onto the already-migrated remote. The apply is idempotent: it applies what is not yet in the ledger, so it is safe to retry. It never replays from empty and never runs the seed.
  - Its home is `bkit-tests-migration` on every push to `dev`/`main` (a remote apply of the new migrations, for example `supabase db push --linked --include-all`).
  - Do not put it inside `bkit-tests-e2e-web`. Leaving it in e2e while live runs in parallel is the schema-cache race.
  - It is not gated by `run_migration`, so it repairs a remote that was left behind.
  - It runs after the replay steps, so a from-empty failure never reaches the shared remote.
- **Replay (test path):** the fresh-DB gate proves from-empty replay and seed load (`testing.md` § Migration-replay + seed). Passing one is not passing the other.
- **Immutability:** once a migration is merged, never edit it. Ship a new corrective migration instead. Flag any change to an already-merged migration file in review.
- **Multiple chains:** apply every migration system (for example, a SQL chain and an ORM / CMS chain), each one idempotent and retried on its own.
- **Transient-pooler hardening:** remote applies over a connection pooler can blip (for example, an IPv4 session pooler's `i/o timeout`). Wrap the link and the apply in a bounded retry, because idempotency makes a re-attempt after a mid-apply drop safe.
- The order of the apply and the deploy's build is a separate hazard (§ Build-vs-migration race).
- Do not assume the deploy-time apply also validates a clean from-scratch install or the seed, because it does neither.
- Do not put the remote push inside e2e while live is not gated on e2e.

### This project

> **Project slot**

The release workflow publishes a package. It applies no production database migrations. The installer and upgrader run file migrations when the adopting project invokes them. See [Data schema](data-schema.md) and the [file migration register](migrations.md).

## Build-vs-migration race

> **bkit practice**

When your host auto-deploys on push (Vercel / Netlify Git integration) while CI applies migrations as a separate, unordered step, the deploy's build and the migration race. A build-time DB read that lands before the migration creates its object makes the first deploy that ships it fail with a hard error. Build-time reads come from any statically rendered or build-generated route. Examples in Next.js: `sitemap.ts` / `robots.ts`, `generateStaticParams` / `generateMetadata`, an OG-image route, a static (non-dynamic) page's server read, or marking a DB route `force-static` / ISR. The missing-object error signatures in Postgres, for example, are `42P01` (relation), `42703` (column), `42704` (type) and `3F000` (schema).

**Fingerprint:** prod keeps serving the prior deployment, and a redeploy of the same SHA clears the error. A genuinely bad migration would not clear itself on a redeploy.

**Fix, strongest first:**

1. **Serialise migrate → deploy.** Disable host auto-deploy for the production branch, and keep preview auto-deploys. Have CI trigger the prod deploy after the migration step succeeds. The schema then always exists before the build.
2. **Belt-and-braces.** Narrowly catch those missing-object codes in build-time queries, and return empty so the route repairs itself on the first request (for example, Next.js `dynamicParams` / ISR). Keep request-time reads strict, because a missing object at request time is a real incident, not a race.

The race stays hidden until the first build-time DB read lands, so flag it in review when one is added. `bkit-tests-migration` proves that migrations replay from empty, and on push it owns the remote apply. It still does nothing for the order of build and deploy on the host, because this race is separate from that gate. Serialise migrate → deploy at the host.

## Promote before the lanes (`bkit-tests-deploy`)

> **bkit practice**

With `bkit-tests-deploy` adopted, the host does not auto-build the default branch. `bkit-tests-build-web` creates this SHA's deployment, polls it until it is ready, and publishes `deployment_url` + `deployment_id`. The production alias still serves the previous release. `bkit-tests-deploy` `needs: [bkit-tests-migration, bkit-tests-build-web]`, runs on a push to the default branch only, and is not a required check. It promotes the exact `deployment_id` the build lane published, without looking the deployment up again by SHA. A `409` counts as success only when the body says this id is already current production. On `main` it runs before the E2E / `@live` lanes. Each of those lanes `needs:` it and starts by proving, by deployment id, that production serves this run's build. A re-run after a rollback therefore refuses, instead of testing the old build and going green. A red deploy job means the release did not happen, and production still serves the previous deployment.

Before it promotes, the job refuses and moves nothing in either of these cases:

- The deployment id equals the repo variable `ROLLED_BACK_DEPLOYMENT_ID` (§ Production rollback runbook step 2).
- This commit is neither the commit production serves nor a descendant of it (for example, GitHub's compare API `<production-sha>...<this-sha>` returns a status other than `ahead` / `identical`).

A re-run of an old run then cannot move production back to an older release.

- **If** production is unreadable, or its deployment records no commit → refuse.
- **If** it is the same commit → promote, because the re-run is idempotent.

Two guards keep a release honest. The deploy job carries its own `concurrency:` group (`cancel-in-progress: false`), so two releases never overlap. The workflow-level block queues on `main` (§ One run per branch or pull request), so a newer push waits instead of cancelling a switch in flight. `bkit-tests-migration` waits for static / unit / integration / `build-web` before it touches production's database.

Do not add a host-side "hold promotion until a named check passes" setting (for example, Vercel Deployment Checks). That list stays empty, because this job is the promotion. On Vercel, for example, `git.deploymentEnabled` is false for the default branch, and auto-assign of production domains is off.

The capstone `needs:` `bkit-tests-deploy`, so on a default-branch push a skipped or failed deploy reds it. Health (optional, `.github/workflows/bkit-health.yml`) runs on `workflow_run` after every finished CI run on the default branch, and probes production when it serves that run's commit. Not a required check.

## Disable GitHub Code Quality billing

> **bkit practice**

GitHub Code Quality (coverage-on-PR plus the `Code Quality: CodeQL` runs) bills per active committer, plus Actions minutes, plus AI credits. It is opt-out: a repo with default setup enabled is billed silently until it is turned off.

- **If** your repo has Code Quality default setup enabled → either disable it in repo → **Settings → Code security → Code Quality** (turn off default setup), or accept the per-committer charge.
- **The bkit coverage stub replaces the coverage-on-PR value only.** `bkit-stub:coverage` gives a free, in-Actions coverage comment with no third-party service (the shipped stub targets Vitest; `testing.md` § Coverage on PRs). It does not replace CodeQL security scanning. If you rely on that scanning, keep it or re-enable it separately, because it is a distinct product and a distinct decision.

## GitHub Actions pinning

> **bkit practice**

**Pin every third-party dependency to an immutable digest, and pair each pin with an updater.** A floating ref (a `@v{N}` tag, a `ubuntu:26.04` image, an unversioned `curl … | bash`) is mutable, because a compromised maintainer can re-point it, on their next push, to malicious code that runs with your runner token. It is one exposure class across three surfaces:

- **Actions:** pin every `uses:` to a 40-character commit SHA, never `@v{N}`. Resolve it with `git ls-remote https://github.com/<owner>/<repo>.git 'refs/tags/vX.Y.Z'`, and append a `# vX.Y.Z` comment so the version stays human-readable:

  ```yaml
  - uses: actions/checkout@a1b2c3d4e5f60718293a4b5c6d7e8f9a0b1c2d3e # v4.2.1
  ```

- **Container images:** pin `FROM` to a `sha256:` digest, and keep the tag inline so an updater can still track it (`FROM ubuntu:26.04@sha256:…`). Do not use a bare `ubuntu:26.04`, or a digest with the tag in a trailing comment. Resolve the digest with `docker pull <image>:<tag>`, which prints `Digest:`.
- **Downloaded installers / binaries:** a `curl … | bash` or a release-tarball fetch must either pin its source to an immutable ref (a commit SHA in a `raw.githubusercontent.com` URL, not a mutable git tag) or verify a pinned `sha256sum` before it executes or extracts anything. Also pin the tool version explicitly instead of resolving "latest".

This matters most in elevated-permission workflows (`packages: write`, `id-token: write`, `contents: write`, or deploy credentials), because a re-pointed ref there runs with those credentials. The practice still applies to all third-party refs, not only elevated ones.

### Dependency updaters

**Pair with an updater.** A pin that nothing bumps stays on a vulnerable digest. All templates are listed in `.bkit/templates.md`. Copy one updater example and own it:

<!-- prettier-ignore -->
| Updater | Copy | When |
| --- | --- | --- |
| Renovate (rules) | `.bkit/templates/.github/renovate.json5` → `.github/renovate.json5` | Default. Grouped PRs, lockfile maintenance, `osvVulnerabilityAlerts`. |
| Renovate (self-hosted runner) | `.bkit/templates/.github/workflows/bkit-renovate.yml` → `.github/workflows/bkit-renovate.yml` | Mend's 3 GB runner OOMs (`kernel-out-of-memory`) on a large pnpm dependency graph. `ubuntu-latest` is ~16 GB. Edit `runs-on` in the copy. |
| Dependabot | `.bkit/templates/.github/dependabot.yml` → `.github/dependabot.yml` | First-party GitHub. No App. One PR per package. No lockfile-maintenance job. |

Use one, because both open PRs for the same packages. Record your choice in `bkit.dependencies.updater`: `"renovate"`, `"dependabot"`, or `"none"` to run no updater. `bkit install` / `bkit upgrade` fill an empty value from the one config present. `bkit check` blocks when the value and the configs disagree: a config the value does not name (`dep-updater-unset`, `dep-updater-mismatch`), or a named updater with no config (`dep-updater-mismatch`). Renovate config is found at every location Renovate reads (`renovate.json*`, `.github/` and `.gitlab/` `renovate.json*`, `.renovaterc*`, a `package.json` `renovate` block). Dependabot config is found at `.github/dependabot.yml` / `.yaml`.

**Gate on known advisories.** Updater PRs never fail CI on a vulnerable version that is already in the lockfile. Copy `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`, its `.test.mjs` and `bkit-accepted-advisories.json` → `scripts/ci/`. The `Check Dependency Audit` step (`bkit-tests-static`) skips itself until then. The `.husky/pre-push` template runs the same gate above the gates, so a known advisory fails at the push instead of in a remote run. The gate runs `pnpm audit --json`, and fails on a blocking advisory (default high / critical) that has no acceptance:

<!-- prettier-ignore -->
| Fails on | Fix |
| --- | --- |
| Blocking advisory, no row | Upgrade: `pnpm update -r <pkg>` moves a transitive within its declared range. When there is no patched release, or a parent pins it, add a row |
| Row past its `expires` day | Upgrade, or re-review and renew |
| `expires` further out than the severity's `blocking` days (default critical 7, high 30) | Shorten it |
| Row whose advisory the audit no longer reports | Delete the row |
| Row without `advisory`, `reason` or a `YYYY-MM-DD` `expires`, or listed twice | Fix the row |
| Audit prints no report after 3 tries, or the registry is unreachable | Fails closed; rerun. A refused or unresolved registry fails in under a second — `--unreachable=warn` relaxes only that case |

`blocking` maps each severity to the maximum days an acceptance may last. It is the repo's fix-time policy, and it is held only there. Do not use `auditConfig.ignoreGhsas`, because it ignores forever and records no reason. When a new advisory reds an unrelated push, upgrade or accept it in the next push. In a non-pnpm repo, adapt `blockingFindings()`, or let the Trivy scan own the lockfile.

**Scan beyond the pnpm lockfile.** `.bkit/templates/.github/workflows/bkit-trivy.yml` → `.github/workflows/bkit-trivy.yml` fails on HIGH / CRITICAL findings in any lockfile, in Dockerfile / IaC settings and in committed secrets. It runs on push, on pull request and daily. With `bkit-check-dependency-audit.mjs` adopted, it skips `pnpm-lock.yaml`, so each pnpm advisory is accepted in one file only. Acceptances, pinning and traps are in `.bkit/templates.md` § Trivy.

**Hands off bkit-owned trees.** In Renovate, ignore `.bkit/templates/**` and `.agents/skills/**`. bkit rewrites them, so scanning them is noise. A packageRule `enabled: false` does not stop the scan, and `pinDigests` still rewrites the file, so use `ignorePaths`. Workflows you copied from `.bkit/templates/` (`bkit-ci.yml`, `bkit-cloud.yml`, `bkit-renovate.yml`, `bkit-trivy.yml`) are yours. Leave them out of that list so their pins refresh.

**Renovate example settings.** The example extends `config:best-practices`: `config:recommended` plus Docker and GitHub Actions digest pinning, exact devDependency pins, config-migration PRs, and an abandoned-packages section on the dashboard. That preset gates npm packages at 3 days, and the example's first `packageRules` entry restores `7 days`. Other settings:

<!-- prettier-ignore -->
| Setting | Effect |
| --- | --- |
| `dependencyDashboardApproval: true` | Holds every routine update (and `lockFileMaintenance`) behind a checkbox on the Dependency Dashboard issue — no branch, PR or CI run before approval. Security PRs (`osvVulnerabilityAlerts: true`) bypass approval via Renovate's `vulnerabilityAlerts` default. |
| `automerge: false` | Every approved PR merges manually after review and required checks. |
| `rebaseWhen: "never"` | Renovate never rebases or updates an open PR by itself, so each update runs CI once. A PR that conflicts with `dev` waits until you tick its rebase checkbox. Otherwise each merge makes the other `pnpm-lock.yaml` PRs conflict, rebase and re-run the full CI. The Dependabot example sets `rebase-strategy: disabled` for the same reason. |
| `schedule` / `lockFileMaintenance.schedule` | `["at any time"]`, so an approved dashboard checkbox opens on the next daily wake (or manual workflow dispatch) instead of waiting for a weekly or monthly window, and overrides any older default-branch schedule under `useBaseBranchConfig: "merge"`. |
| `lockFileMaintenance` `minimumReleaseAge: null` | Lock file maintenance has no release timestamp, so the age check would keep its `renovate/stability-days` check pending forever. pnpm's `minimumReleaseAge` in `pnpm-workspace.yaml` ages the packages it locks; at `0` (the Mend memory workaround below) nothing ages them. |
| `ignorePaths` | Replaces the `:ignoreModulesAndTests` default, so the example repeats its entries (`node_modules`, `bower_components`, `vendor`, `examples`, `__tests__`, `test`, `tests`, `__fixtures__`) and adds `docs/plans/**` plus the bkit-owned trees. |
| Non-major group `matchDepTypes` | `devDependencies` and `packageManager`: a pnpm bump joins the group instead of opening alone. |
| `customManagers` | One regex manager for pins that sit in no package file (below). |
| `custom.regex` group rules | Every pin that manager finds opens in one reviewed `pinned tools` PR; the Dockerfile `PNPM_VERSION` joins the non-major group with `packageManager`. |

**Pins outside package files.** The `customManagers` entry scans `Dockerfile`, `.claude/bkit-cloud.md` and `.github/workflows/*.yml` for a comment line directly above the pin: `# renovate: datasource=<datasource> depName=<name>` (optional `packageName=`, `versioning=`, `extractVersion=`). The next line is read as `[ARG|export] <NAME>_VERSION=<v>` or `<NAME>_VERSION: "<v>"`, `<NAME>_SPEC: "<pkg>==<v>"`, `npm install -g <pkg>@<v>`, or `bash "<installer>" <v>`. Renovate bumps the version only. A pin paired with a checksum (Vale, gh, jq, Node, actionlint) needs its sha256 updated by hand in the same PR, or the install fails closed. The `Check Pinned Checksums` step in `bkit-ci.yml` (`bkit ci pins --file=<path>`) downloads every `*_VERSION` + `*_SHA256` pair in `.cursor/Dockerfile` and fails the PR, naming the tool, until they agree. A pin in a workflow fails in its own install step.

**One source per tool.** When a version already lives in a file (an exact pin in a package manifest, or a build service's CLI pin such as `eas.json` `cli.version`), CI reads it from that file and never types it into the workflow: `npm i -g "turbo@$(node -p "require('./package.json').devDependencies.turbo")"`. A typed copy drifts, and Renovate bumps only one of the two. A tool with no such file gets one `<NAME>_VERSION` per workflow with the comment above, used by every call. A bare `npx <tool>` downloads the newest release on every run and skips the release-age wait, so pin it the same way.

**Land config on the default branch before the bot runs.** GitHub Apps and Dependabot read config from the default branch. The example sets `baseBranchPatterns: ["dev"]` (PRs land on `dev`) and `useBaseBranchConfig: "merge"` (edits on `dev` apply to dev-targeted runs). `useBaseBranchConfig` itself is read from the default branch, so it needs one merge there before dev-side edits take effect. The merge appends list options (`customManagers`, `packageRules`) to the default branch's instead of replacing them: each custom manager runs twice (the dashboard lists its files twice, the run logs "Cannot find replaceString" on the second pass), PRs still open once, and a rule deleted on `dev` keeps applying until the default branch drops it.

**Renovate, Mend.** Install the App at https://github.com/apps/renovate only after `renovate.json5` is on the default branch. No `gh api` equivalent. Within a few minutes the App opens an onboarding PR; merge it.

**Renovate, self-hosted.** Copy the workflow example; it pins `renovate-version` to an exact Renovate release. A `# renovate:` annotation on that line reads GitHub releases (dated, so `minimumReleaseAge` holds) and the example disables the native lookup of the same line, which uses ghcr.io image tags that carry no publish date and would hold every update as pending. Suspend the Mend App for this repo (Settings → Applications → Renovate → Configure → remove this repo) or both open `renovate/*` PRs. The cron wakes the bot daily to refresh the Dependency Dashboard, open `osvVulnerabilityAlerts` PRs, and create PRs for ticked dashboard checkboxes. Do not narrow the cron to weekly, because `osvVulnerabilityAlerts` PRs and dashboard ticks need the daily wake (or a manual `workflow_dispatch`).

Platform auth is a repo secret `BKIT_GH_TOKEN`, never `GITHUB_TOKEN`, because PRs opened with `GITHUB_TOKEN` do not trigger CI, so required checks never run.

- **If** this repo is the only owner scope bkit touches → use a fine-grained PAT.
- **If** the same token must cover more than one owner → use a classic PAT, because fine-grained PATs cannot span organizations.

Fine-grained permissions for this repo:

<!-- prettier-ignore -->
| Repository permission | Access |
| --- | --- |
| Contents | Read and write |
| Pull requests | Read and write |
| Workflows | Read and write |
| Commit statuses | Read and write |
| Issues | Read and write |
| Dependabot alerts | Read |
| Metadata | Read-only |

`Commit statuses: Read and write` is what opens the PR. Without it Renovate creates the branch and 403s on commit status. A fine-grained PAT has no separate Checks permission. Classic equivalent: scopes `repo`, `workflow`, `security_events` (plus `user:email` for commit authorship). Org-owned tokens cannot read the owner email; set the Actions variable `RENOVATE_GIT_AUTHOR` (for example `Renovate Bot <renovate@your-domain>`).

**pnpm 11 on Mend's runner.** A large graph can OOM during `pnpm update --lockfile-only`. The example sets `minimumReleaseAge: "7 days"` and caps `PNPM_WORKERS`. To clear the per-install gate, set `minimumReleaseAge: 0` in `pnpm-workspace.yaml`. Deleting the key does not: pnpm 11 defaults it to 1440. Self-hosted on `ubuntu-latest` has the memory; the freshness setting is still yours to keep or drop.

**Fence a `pnpm.overrides` pin.** Renovate's lockfile regen does not honor `pnpm.overrides`. An eligible bump rewrites the lock while the override stays, and `pnpm install --frozen-lockfile` fails. Add a `packageRules` entry `{ matchPackageNames: ["<pkg>"], enabled: false }` in `renovate.json5`.

**Dependabot repo settings** (Settings → Advanced Security), when Dependabot is the updater:

<!-- prettier-ignore -->
| Setting | Set to |
| --- | --- |
| Dependency graph | Enabled |
| Dependabot alerts | Enabled |
| Dependabot security updates | Enabled |
| Dependabot version updates | Enabled (`open-pull-requests-limit: 0` holds routine version PRs off by default; raise the limit to opt in) |

When Renovate is the updater, leave alerts on and turn security updates and version updates off so Dependabot does not open competing PRs.

**Runner labels for bkit workflows.** `bkit-ci.yml`, `bkit-cloud.yml`, `bkit-renovate.yml` and `bkit-trivy.yml` are templates you copy and own; edit `runs-on` in your copy. The `bkit-cloud.yml` template ships the `{{CLOUD_RUNNER}}` placeholder in all four jobs (`context`, `claude`, `opencode`, `codex`): replace it with a label (e.g. `ubuntu-latest`).

### Manual CVE handling (when an alert fires)

Renovate's `osvVulnerabilityAlerts: true` opens CVE-driven PRs against `dev` immediately. If you also keep GitHub's Dependabot alerts on (Settings → Code security → Dependabot alerts), the Security tab keeps surfacing advisories. That is useful as a parallel signal, but not required. Handle each alert against `dev`:

1. Read the alert, and note `vulnerable_version_range` and `first_patched_version`. Trace the import chain with the package manager's why / explain command (for example, `pnpm why <pkg>`) to see whether it is direct or transitive, and whether it is in dev or prod scope.
2. **Direct dep:** bump it in the dependency manifest (for example, `package.json`), reinstall (for example, `pnpm install`), and run the deepest declared `bkit:gate:*` script (for example, `pnpm bkit:gate:static-unit`).
3. **Transitive dep:** bump the parent that pins it (for example, bump `vitest` to pull in a CVE-fixed `vite`).
   - **If** the parent itself cannot upgrade → override the transitive to a fixed version (for example, a `pnpm.overrides` entry; with Renovate, fence it, see **Fence a `pnpm.overrides` pin**), or add the transitive as a direct dev dependency (for example, in `devDependencies`) to force the resolution.
4. Open a PR against `dev` titled `fix(security): bump <pkg> >=<fixed-version> (CVE-XXXX-YYYY)`. After the merge to `dev → main`, the alert closes automatically once GitHub re-scans the default branch.
5. **If** a CVE has no impact on your usage pattern (for example, a dev-server-only vuln in a build tool that you never run as a server) → dismiss it in the GitHub UI with the "Vulnerable code is not actually used" reason and a one-line justification. Do not dismiss an alert without documenting why.

## Project

> **Project slot**

### Pre-push checklist

The full pre-push gate checks the same static, unit and integration tiers as CI. `.husky/pre-push` runs `bkit check` first, then calls `bkit ci push-gate` with `bkit:gate:static-unit-integration`, which chains `bkit:gate:static-unit`. Build Step 12 runs the same deepest gate through `bkit tests run` and records the same receipt, so the first push of a build branch skips this gate when only bookkeeping commits follow the Step 12 commit; any code change after it runs the full gate. `BKIT_PUSH_FAST=1 git push origin <branch>` runs the same gate on the whole machine, ahead of every waiting test run (`.bkit/templates.md` § Machine lock). Revert and minimum-gate selection are described below. The table groups checks by purpose; it is not their execution order.

<!-- prettier-ignore -->
| # | Gate | Command | Hook block | Failure mode |
| --- | --- | --- | --- | --- |
| 1 | Typecheck | `pnpm typecheck` | template, via `bkit:gate:static-unit` | TS error → fix source. In this repo `typecheck` also runs `bkit:typecheck:tests` (`tsconfig.test.json`: the engine's `*.test.ts` under Vitest's bundler resolution), so a test-file type error fails the gate and the CI static lane. |
| 2 | Lint | `pnpm lint` | template, via `bkit:gate:static-unit` | Lint finding → fix source. Mirrors CI step "Run Lint"; `audits/templates/template-ci-yml.test.ts` fails when `bkit:gate:static` and the template's `bkit-tests-static` steps diverge. |
| 3 | Unit, shell and integration tests | `pnpm bkit:test:rules` (quick repo-rule tests, last in `bkit:gate:static`), `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, then `pnpm test:integration` | unit / shell: `bkit:gate:static-unit`; integration: `bkit:gate:static-unit-integration` | Test failure → fix code, never delete the test. Each suite runs once, except the quick repo-rule tests, which the unit run repeats. The unit run carries the 80% branch-coverage floor (`vitest.unit.config.ts`). These integration tests need no network, database or deployed URL. |
| 4 | Prettier format check | `pnpm format:check` | template, via `bkit:gate:static-unit` | Unformatted file → run `pnpm exec prettier --write <path>` (or `pnpm format`) and re-stage. Mirrors CI step "Run Prettier"; without this gate, formatting failures only surface in CI after push. |
| 5 | Prose lint | `pnpm bkit:lint:prose` | template, via `bkit:gate:static-unit` | Vale warning → fix the prose. `bkit ci prose` (what `pnpm bkit:lint:prose` runs) fails when vale is absent (install vale locally), restores a missing write-good from the main worktree else `vale sync`, and fails when both fail; CI installs vale. |
| 6 | Slop delta | `pnpm bkit:slop:delta` | template, via `bkit:gate:static-unit` | A finding this push adds or worsens the repo on net → fix it (the pre-existing baseline is never yours to fix on the way out). `bkit ci slop` (what `pnpm bkit:slop:delta [base-sha]` runs) materialises the base ref as a worktree and gates on slop-scan's **net** delta (`netFindingCount` / `netRepoScore`), not raw `--fail-on added`: a pure line-shift of an existing finding (slop-scan 0.3.0's position-keyed delta reports it as resolved+added at net zero) must not fail the gate. A failure logs each net-new / worsened finding as `path:line  rule  message`. Note `lint:slop` (`slop-scan scan`) is report-only and is not a gate. |
| 7 | bkit self-check | `pnpm bkit check` | template (`.bkit/templates/.husky/pre-push` — the consumer copies and owns it) | Drift detected (writes > 0) → run `pnpm bkit install` and commit the result. Advisories alone don't fail; only writes do. |
| 8 | Dist freshness | `pnpm bkit:check:dist` | source-repo only (appended directly to the source-repo copy; not in the consumer template) | dist drift → run `pnpm build` and commit `dist/`. Consumers do not have this gate. |
| 9 | Workflow lint | `pnpm bkit:lint:workflows` | source-repo only (appended directly; not in the consumer template) | actionlint finding in `.github/workflows/*` → fix the workflow. Guard-skips when actionlint is absent locally; CI installs it so it always enforces there. A YAML parse is not enough, because actionlint catches valid-YAML-but-invalid-GHA. |

**direnv load (pre-push, before every gate):** when the repo has an `.envrc`, `direnv` is on `PATH` and `CI` is unset, the logged inner run goes through `direnv exec .`, so the gate sees `.envrc`'s variables whatever shell pushed. An untrusted `.envrc` → blocked before `bkit check`, with the `direnv allow .` fix. Every path then unsets the bkit tooling keys (`docs/security.md` § `.bkit/.env` scope). Contract: `.bkit/templates.md` § Git hooks — Husky.

**Audit check on `main` (pre-push, with the CI-suppressor guard):** the audit allowance covers `dev` only. A push to `main` whose last commit carries a skip-CI token also runs `bkit ci min-push --target=main`, which diffs the pushed commit against its merge-base with `origin/main`. It refuses a `docs/audits/**` file or an audit template's project-section change, names the file, and gives the trigger-commit fix. When `origin/main` does not resolve, the push is not proven a min push and is blocked.

**Delete-only push (pre-push, first):** every stdin ref carries an all-zero local SHA (`git push origin --delete <branch>`) → exit 0, no gates. Any ref with a non-zero local SHA, empty stdin, or stdin a terminal (hook run by hand) → all gates run.

**CI-suppressor HEAD guard (pre-push, before gates):** it applies on a branch other than `dev` / `main` whose HEAD carries a skip-CI token (`[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]`, `[actions skip]`), which `bkit ci skip-token` reports with exit 0. The hook then probes `gh pr list --head <branch> --state open`. First match wins:

- **If** a PR is open **and** `bkit ci bookkeeping-push --from=<remote head>` exits 0 → allowed. `<remote head>` is the SHA git hands the hook on stdin. Exit 0 means every file changed since that head is on ship's `--scope=pr` allow-list (§ No CI run for ship's own docs commit), so the PR's checks at the remote head still cover the code.
- **If** a PR is open → blocked, because the PR's checks would stay green without testing the pushed code. This covers any other file, a rewritten head and no remote head. Add a clean trigger commit and push it with `bkit branches push`.
- **If** no PR is open → allowed. Workflows push `[skip ci]` heads for mid-loop status and the abort handover.
- **If** `gh` is unavailable → warn and allow. This is the manual-push backstop, and the workflows' CI-Dispatch Gate covers the close push.
- **If** the lookup returned a full page (1000 open PRs share the head branch name, none from this repo) → blocked, because an open PR cannot be ruled out.

The guard reads the PR number from the shared open-PR lookup that also feeds the PR conflict check below: one `gh pr list --head <branch> --state open` per push of any branch but `dev` / `main`. It keeps same-repo PRs and a cross-repository PR whose head repository is the push target; a fork PR with the same head branch name is ignored.

**PR conflict check (pre-push, before `bkit check` and the gates):** a feature branch whose open PR does not merge into its base never starts CI, so the hook stops it in seconds. Contract: `.bkit/templates.md` § Git hooks — Husky.

- **If** the branch has an open PR and the push carries a commit → the hook fetches the base with an explicit refspec (`+refs/heads/<base>:refs/remotes/origin/<base>`), then runs `git merge-tree --write-tree --name-only` of `origin/<base>` against the pushed commit, ignoring the work tree's `.gitattributes` as GitHub does, so a `merge=union` ledger conflict blocks. Exit 1 with a tree OID on the first line → blocked, naming the files and the fix. This holds for a min push too.
- **If** `gh` is missing or fails, the lookup returned a full page, the clone is shallow, the base fetch fails, or `git merge-tree` fails for another reason → warn that the check was skipped and go on. CI reports the conflict itself.
- **If** no PR is open, or the branch is `dev` / `main` → no fetch and no message.
- `BKIT_PR_CONFLICT_CHECK=false` skips the check with one stderr line. `/bkit-ship` and `/bkit-debug` set it on their pushes: the conflict is what ship's Step 4 merges away, and a `dev` that moves after Step 4 is left to `bkit runs gate --fresh-base`; debug's fix commits must always reach `origin`. A repo whose hook copy lacks the check gets the `pre-push-pr-conflict` tip from `bkit tips`.

**Revert-branch bypass:** `revert-*` branch or HEAD subject `Revert "` → run `pnpm bkit:gate:static` instead of the full gate, dropping the test suites. Gates 5-9 still run unless the push qualifies for the minimum gate. Rollback trees can be temporarily inconsistent, and surviving tests may reference deleted files.

**Min push:** every changed file is one bkit writes (`.bkit/templates.md` § Git hooks — Husky) or one `bkit.testing.minPushPaths` adds (bkit's own `package.json`: `docs/**`) → `bkit:gate:min` only (format, tables, prose, bkit:slop:delta, ledger-integrity, and the installed audit-template tests `templates.test.ts` and `template-no-userpath.test.ts`, which read text below `<!-- bkit:end -->`); `bkit:check:dist` + actionlint skipped. The hook classifies every outgoing old/new pair, including bookkeeping increments over a locally checked ancestor and a new branch whose only commits after a receipted ancestor (such as build's Step 12 run) are bookkeeping. `bkit ci push-gate` executes the chosen script and records successful full checks; the receipt and fallback contract lives in `.bkit/templates.md` § Git hooks. Files and evidence decide, never a commit subject. The `dev` / `main` skip-CI guard remains based on the complete branch diff, independently of the local minimum-gate decision.

Pre-commit: `pnpm bkit:gate:format` — the staged check, then lint-staged over staged files (`.lintstagedrc.json`), seconds. The check, `node scripts/gate/bkit-check-staged.mjs`, copies the index into `tmp/check-staged-*`, so it judges the content of the commit and leaves the checkout and the index alone. There it lints staged `.bkit/core/engine/**/*.ts` with `pnpm bkit:lint:file` (the rules in `.oxlintrc.json` apply to `*.test.ts` only) and runs `prettier --check` on staged `.bkit/core/hooks/*.js`, `.bkit/core/.opencode/plugin/*.js` and `.bkit/core/.agents/plugins/bkit/hooks/*.cjs`. **If** a hook source is refused → format it, run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, then stage the source and its mirrors. lint-staged then formats every staged file except those hook sources. Prose is not here: `bkit:lint:prose` scans a fixed whole-repo file set, so it gates at pre-push inside `bkit:gate:static`. Enforcing slop gate: pre-push `pnpm bkit:slop:delta` via the same gate (Gate 6); `pnpm lint:slop` is report-only and sits in no lane. CI re-runs bkit:lint:prose + bkit:slop:delta in `bkit-tests-static`.

Gate fails locally → fix + re-stage; do not `--no-verify` or amend over failed hook (skip-ci must not be HEAD when PR created). Genuinely broken gate (flaky external) → STOP, document blocker; do not push.

### `dist/` commit policy

Source-repo only. Any `.bkit/core/engine/**/*.ts` change MUST include `pnpm build && git add dist/` in same commit.

- `pnpm bkit:check:dist` runs `node scripts/gate/bkit-check-dist.mjs`. It compiles the staged tree (the index), or with `--ref=<commit>` that commit's tree, in a scratch folder under `tmp/`, compares each output's mode and content with the `dist/` of the same tree, and fails when they differ or when the compile writes no file under `dist/`. It leaves the working tree's `dist/` alone.
- A build code step's `bkit steps finish` runs the repo's `bkit:generate` (which runs `pnpm cli:sync`, formats `.bkit/core`, `.bkit/shared`, `.bkit/templates` and `.bkit/instructions.md`, and runs `pnpm build` before `pnpm bkit upgrade`) before the commit, so the pre-commit `pnpm bkit:check:dist` finds `dist/` current; a generation that fails, runs past 30 minutes or leaves `package.json` unparseable makes finish exit 1 before the commit, and a build-plan-tests step whose edits change code runs a declared `bkit:graph:refresh --worktree` when Graphify is installed, which may change `docs/capabilities.md` and `DETAILS.md` only, and a refresh that fails or changes another file also makes finish exit 1 before the commit; a hand `pnpm build && git add dist/` is for every other commit.
- Hooks run `typecheck` + the unit and integration tiers, not `pnpm build`, and never commit a freshened `dist/`; run `pnpm build && git add dist/` by hand.
- Source-repo pre-commit runs `pnpm bkit:check:dist` when the commit adds, changes, deletes or renames a non-test `.bkit/core/engine/**/*.ts` file. Source-repo pre-push runs it on every push except a min push, with `--ref` of the commit pushed to `dev`, else of the checked-out branch's pushed commit; with neither it reads the index.
- CI `bkit-tests-static` "Assert Dist Freshness" runs `pnpm bkit:check:dist` — `.github/workflows/bkit-ci.yml` only.
- Consumer template `.bkit/templates/.github/workflows/bkit-ci.yml` omits freshness (tarball install, no recompile). Do not add there.

### `.husky/pre-push` bkit check gate

**Template** — bkit never writes it; the consumer copies `.bkit/templates/.husky/pre-push` and owns it. Consumer template ships `pnpm bkit check < /dev/null`. Source repo appends `pnpm bkit:check:dist`, `pnpm bkit:lint:workflows` below it — stale `dist/`, actionlint.

- Repo-only lines at bottom; not in consumer template.
- On failure: `pnpm bkit install` (drift), `pnpm build && git add dist/` (dist), fix workflow (actionlint); commit; push. `--no-verify` PROHIBITED.

### Renovate — fencing bkit's own footprint

This repo's `.github/renovate.json5` is its copy of the template plus one bkit-repo block (vite and pnpm majors held back).

- `ignorePaths`: the preset defaults the example repeats, plus `docs/plans/**`, `.bkit/templates/**`, `.agents/skills/**`.
- A packageRule disables `@cbartens/bkit`. Bump it with `pnpm bkit upgrade --latest` (or `--to=<version>`).

Template workflow pins under `.bkit/templates/.github/workflows/` sit on an ignored path, so Renovate does not bump them. This repo's `.github/workflows/*.yml` stays in scope. Refresh template pins by hand when revising CI.

`.bkit/templates/.github/workflows/*.yml` and this repo's `.github/workflows/*.yml` stay byte-equal where they overlap. When a Renovate PR bumps a pin in `.github/workflows/`:

1. Before the merge, apply the same SHA bump to the matching `.bkit/templates/.github/workflows/*.yml`.
2. Run `pnpm test`. `.bkit/core/engine/audits/templates/template-action-pins.test.ts` fails when a template pin drifts from this repo's.
3. Push the template change to the Renovate PR's branch. If that branch is read-only, commit the change on `dev` instead.

### CI trigger on final workflow push

GitHub Actions suppresses `pull_request` + `push` when HEAD has `[skip ci]` or `[skip actions]`. PR branch → empty `statusCheckRollup` → vacuously green PR.

**Rule:** last push to CI-validated ref → HEAD without CI-suppressor + confirmed CI run for pushed HEAD. **CI-Dispatch Gate** (`.bkit/workflows.md` § "CI-Dispatch Gate"): (1) pre-push HEAD-message deny-list — `bkit branches push --require-ci` exits 6 on a CI-suppressing token anywhere in the HEAD message; (2) post-push `bkit runs dispatch` → run in `statusCheckRollup`, self-heal once via clean `re-trigger`, verdict `dispatched`/`self-healed`/`no-ci`/`unresolved`. A `[skip ci]` HEAD leaves an empty rollup.

**Poll anchors the check namespace, not a lane name**: the capstone `bkit.testing.ciCapstone` minus its last `-segment` (`bkit-tests-check` → any check containing `bkit-tests`). Single-job anchor PROHIBITED. Alignment: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`; legacy scaffolds: `ci-legacy-scaffold-job-names` advisory.

**Gate sites (2):** build Step 16; debug Step 11 sub-step 7 (PR-mode and LOCAL-mode). Ship out — Step 11 waits for the squash commit's CI run with `bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`, then reads its capstone with `bkit runs gate --squash-of=<PR> --capstone-only`; CI-Dispatch there masks "essential tests skipped".

**Open-PR pre-flight (build Step 16):** `bkit prs probe --base=dev` first; open PR → Failure Path (`feat/{FID} already has open PR #N to dev`). `bkit prs open` probes `--head` again before creating: exit 3 on an existing open PR (`--existing=fail`, the default), exit 5 on a `gh` error, never a blind create.

**Abort-push guard (design / plan / build / debug Failure Path + `.bkit/workflows.md` § Failure Path step 4):** feature branch → the `[skip ci]` abort commit goes out via `bkit branches push --mode=abort`. Open PR → exit 7, no push. `gh` cannot answer → exit 80, no push; look up the PR via MCP, re-run with `--open-pr=<n>|none`. No PR → push. `dev` / `main` → nothing pushed from the checkout; only logs + ledgers land on `dev` via the throwaway `origin/dev` checkout.

**Commit-tag taxonomy:**

<!-- prettier-ignore -->
| Tag | Suppressor? | Effect |
| --- | --- | --- |
| `[skip ci]` / `[ci skip]` / `[no ci]` / `[skip actions]` / `[actions skip]` | Yes — CI suppressor | GitHub Actions skips the workflow; `statusCheckRollup` empty. |
| `bkit [skip ci]` | Yes (substring match on `[skip ci]`) | bkit bookkeeping commits — build `worktree-setup`, `summary` (design / plan), ship bookkeeping, status pushes to `dev`. Intentionally silent; never on CI-triggering HEAD. |
| `bkit [force build]` | No (not a suppressor) | Forces full CI and Vercel build even on docs-only paths. Escape hatch for migrations / etc. No `bkit [skip build]` build-cancel tag exists — docs-only commits self-cancel via the host's affected-detection build-cancel; `bkit branches push --require-ci` does not check it (stack-agnostic — it enforces only platform-native CI suppressors). |
| `bkit [auto route]` | No (not a suppressor) | Loud routing marker on close-workflow and debug re-trigger commits. Free-tier gate for `bkit-cloud.yml` CI auto-route. Present on opted-in close-workflow HEAD; `bkit branches push --require-ci` passes it. |
| `bkit [verbose ci]` | No (not a suppressor) | Escalates CI log detail for one run (debug path). |

<!-- prettier-ignore -->
| Surface | Mechanic |
| --- | --- |
| build / debug PR push (final close-workflow) | `chore({FID}): close-workflow` — no skip tags; loud. Opted-in builds additionally append `bkit [auto route]` (conditional on issue `bkit:auto` at close time). Pushed with `bkit branches push --require-ci`, which on an unshared feature branch first merges `origin/dev`'s `docs/` and ledger commits. Debug PR-mode: the push fires `pull_request` synchronize. Build: the push lands before the PR exists; `bkit prs open` then creates the PR, which fires `pull_request`. |
| build `worktree-setup` commit | `chore({FID}): worktree-setup bkit [skip ci]` — bookkeeping; no CI trigger. |
| debug LOCAL-mode `create-pr` commit | `chore({FID}): create-pr` — loud; the CI-triggering HEAD in LOCAL mode, pushed with `bkit branches push --require-ci`. Build has no `create-pr` commit. |
| ship squash merge | `gh pr merge --squash --body ""` — empty body strips PR-body `bkit [skip ci]` from the squash subject so `dev`'s merge HEAD is clean. Step 11 then waits for that commit's CI run to finish (`bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`), runs `bkit runs gate --squash-of=<PR> --capstone-only` (the capstone job's result alone; deploy and other jobs never fail the close) and records its run in the `ship-merge-ci` row, which is written only once the run has a final verdict. |

All other docs-only intermediates (start-workflow, summary, install-skills, update-docs, archive, worktree-cleanup) keep `bkit [skip ci]`. Only trailing `close-workflow` (build / debug; debug LOCAL mode: `create-pr`) + squash-merge subject (ship) are loud.

**Full tag table:** `.bkit/workflows.md` § "CI / Vercel commit tags".

### Manual CI trigger on feat branches (`workflow_dispatch`)

`bkit-ci.yml` has `workflow_dispatch:` (no inputs). Auto-fire only on push to `main`/`dev` or PR targeting them — feat branch without open PR → no run.

```bash
gh workflow run bkit-ci.yml --ref feat/{FID}
gh run list --branch feat/{FID} --limit 3
```

Or Actions tab → CI → Run workflow → select branch. Same pattern as consumer repos.

### `bkit install` three-phase contract

1. **Phase 1 — Preflight (read-only).** Blockers + advisories; blockers exit 1 before writes. No hooks-config-overwrite gate — deep-containment preserves consumer keys.
2. **Phase 2 — Install (direct writes).** Modules write straight to destinations; not atomic across modules. `.bkit-staging/<module>/` = per-run scratch for derived files, removed by `discardAllStaging` after every dispatch. Mid-dispatch error → earlier modules' files stay written, `.bkit/version` not re-pinned → re-run `bkit install` (idempotent).
3. **Phase 3 — Post-install.** Re-detect token/ci/vale/devDeps. Cross-phase dedupe: Phase 3 wins. `bkit check`: Phase 3 read-only. **Phase 3 blockers exit 1** + recovery line; `--auto-revert` → `runUninstall` in-process.

`pnpm bkit install` — all three phases. `pnpm bkit check` / `pnpm bkit doctor` — Phase 1 + 3; write only `.bkit/advisories.md`. `check` exits 1 on Tier-1 / Tier-2 drift. `pnpm bkit upgrade` — diff vs `canonicalHashes`; conflicts stderr (`--auto-apply` non-zero). Offline re-render at installed version; `--latest`/`--to=<version>` bump + re-exec atomically. Also re-renders output outside `.bkit/templates/` — host agents / commands + `.bkit/*.md` (`runBkitDocs`) per installed host (by `agents/` dir). Force-overwritten; `.bkit/prompts.md` markered — consumer overrides below `bkit:end` block-merge-preserved.

### `bkit-cloud.yml` — cloud-agent lane (one agent per run)

The `bkit-cloud.yml` template (`bkit install --auto=…` points at it; copy it to `.github/workflows/bkit-cloud.yml`) carries one dispatch job per router agent (claude, OpenCode, codex). A `context` job reads `bkit.cloud.agent` and starts only that agent's job, on any wired tracker (GitHub, Linear or Jira):

<!-- prettier-ignore -->
| Job | Dispatch | Gated on | LLM credential |
| --- | --- | --- | --- |
| `claude` | `claude-code-action` (OIDC via Claude GitHub App) | agent is `claude` and `Select agent job` sets `claude=true`: `BKIT_ANTHROPIC_API_KEY` is non-empty or both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` vars are; absent / one var alone → `::notice::… no-op` | `BKIT_ANTHROPIC_API_KEY` secret, or workload identity federation (vars → OIDC exchange for a short-lived token; set key wins) |
| `opencode` | `opencode run` CLI (installed in-job, after the repo's dependencies) | agent is `opencode` and a key counts (`.bkit/cloud.md` § bkit-cloud.yml — required GitHub repo credentials); absent → no-op | the provider's `BKIT_` secret |
| `codex` | `openai/codex-action` (`sandbox: danger-full-access`, workspace trusted through codex-home) | agent is `codex` and `BKIT_OPENAI_API_KEY` is non-empty; absent → no-op | `BKIT_OPENAI_API_KEY` secret |

**Rules:**

- **Credential-gated, never branch-gated.** Missing credential → no-op (not fail). Only the recorded agent's job starts; a credential set for another agent is ignored and named in the log. Serialise via `concurrency.group` (`bkit-auto-${{ inputs.issue || …head_branch }}`, `-codex` suffix on the codex job).
- **The `context` job installs bkit from the consumer's lockfile.** The gate reads the issue id with `bkit fids parse` and the `bkit:auto` label with `bkit issues fetch`; an unreadable label starts no agent and the log + job summary name the reason.
- **An open question stops the lane.** See `.bkit/cloud.md` § Branch-aware routing.
- **Tracker keys** (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) are set at step scope, never job-wide.
- **Every router secret carries its `BKIT_` name.** The OpenCode job passes each provider key under its own name to the committed `opencode.json` `envVar`; no `BKIT_ANTHROPIC_API_KEY` in the OpenCode job. GHA-injection hardened, with `PHASE` / `ARG` via `env:`; `ARG` validated `^[0-9A-Za-z.*/-]+$`.
- **The `codex` job runs `drop-sudo`** (irreversible on a reused self-hosted runner): use an ephemeral runner.
- **SHA pins** follow § GitHub Actions pinning; your updater refreshes them in your copy. **`bkit [auto route]` gate** — commit-tag taxonomy.
- **Disabled in bkit's own repo.** `.github/workflows/bkit-cloud.yml` (the dogfood copy of the template) is disabled in repo settings (`gh workflow list --all` shows `disabled_manually`); no `BKIT_ANTHROPIC_API_KEY` / provider `BKIT_` / `BKIT_OPENAI_API_KEY` secret or federation variable is set. Re-enable with `gh workflow enable bkit-cloud.yml` after setting a credential.

### Release test runs

Code pushes to `dev` run the full local gate. An eligible bookkeeping push runs the minimum gate (§ Pre-push checklist). CI runs the full suite on non-skipped pushes to `dev` and `main`. `utility-pre-release-check` and `utility-new-release` each run the local full gate and require a successful `dev` push run at the candidate commit.

<!-- prettier-ignore -->
| Release step | Suite | Reuses |
| --- | --- | --- |
| Push to `dev` (version bump, backmerge) | selected local gate — full for code, minimum for eligible bookkeeping | local full-gate evidence only when the minimum-gate contract permits it |
| CI on a non-skipped `dev` push | full | — |
| `utility-pre-release-check` step 6, `utility-new-release` step 5 | local — `pnpm bkit:gate:static-unit-integration` | `bkit-ci` push run on `dev` at `HEAD`; waits up to 30 min while it runs, STOP / `CRITICAL` when absent, timed out or red |
| `release/X` push | none — the bkit-only `.husky/pre-push` block skips a non-`dev` / `main` branch whose tree equals the tree of `origin/dev` or `origin/main` | the `dev` push gates |
| Release PR CI | none — mirror mode | `dev` push run at the PR head (§ One CI run per dev commit) |
| CI on a non-skipped push to `main` | full | — |
| Tag push | none — the same pre-push block skips tags on commits a remote branch holds | — |
| Release workflow | no tests — asserts tag on `main`, `dist/` fresh, `CHANGELOG.md` block present | the protected PR merge; it does not read or wait for the `main` push run |

- **A push to `dev` or `main` runs its selected local gate.** A tested-tree shortcut never bypasses both gates on those branches. Minimum-gate selection and CI skip-token validation are separate decisions (§ Pre-push checklist).
- **The agents run the local gate, then read the `dev` push run.** A red local gate, or a red or missing `dev` push run, is fixed on `dev` and pushed again.
- **This repo's CI runs mirror mode** (§ One CI run per dev commit). `Decide Release Mirror` accepts `dev` and `release/*`. `Decide Run Level` resolves every `dev` push to `full`, and only a push to another branch resolves `light`, so precondition 1 holds. The capstone's `Mirror Push Run` runs `bkit runs mirror --head="$PR_HEAD_SHA" --branch=dev --max-minutes=170`.

### GitHub Release

`.github/workflows/release.yml` creates one per tag: notes = tag's `## [X.Y.Z]` block in `CHANGELOG.md` + npmjs version link.

- Step "Require the tagged commit on main" runs first: tagged commit not an ancestor of `origin/main` → run fails, nothing publishes. `main` takes only PR merges that passed `bkit-tests-check` (`bkit setup protect-main`) → every publish went through a PR + the required check. Tag ONLY a commit already on `main`.
- Step "Extract release notes" runs before `npm publish`; missing / empty block → run fails.
- Step "Create GitHub Release" runs after `npm publish`. Prerelease tags (containing `-`) → marked prerelease, never "Latest".
- Only "Create GitHub Release" failed → never re-run the workflow; run `gh release create vX.Y.Z --verify-tag --title vX.Y.Z --notes-file <notes>`.
- Default `GITHUB_TOKEN` (`permissions: contents: write`); no PAT.

### Sliding major-version tag

`.github/workflows/release.yml` re-points the `v{N}` tag (e.g. `v1`) at the freshly-published `v{N}.x.y` immutable tag on every successful release. Matches the GitHub Actions community convention used by `actions/checkout@v4`, `actions/setup-node@v4`, etc. Reference: [actions / toolkit § action-versioning](https://github.com/actions/toolkit/blob/main/docs/action-versioning.md).

**Consumer contract:**

<!-- prettier-ignore -->
| Pin form | Behaviour | Use when |
| --- | --- | --- |
| `@v1` (sliding) | Receives every `v1.x.y` release automatically, including one with a change marked `BREAKING` | Default — every consumer should use this |
| `@v1.0.2` (immutable) | Frozen on a specific patch | Reproducibility-critical pipelines, or temporary unblock if `v1` is broken |
| `@<sha>` | Frozen on a specific commit | High-security supply-chain contexts only |

A new MAJOR version such as `v2.0.0` gets its own sliding tag, `v2`, so `v1` consumers stay on `v1.x.y` until they opt in. A breaking change can ship in any release, so read the changelog for `BREAKING`. What the version numbers mean: `.bkit/install.md` § What the version number means.

**Mechanics:**

- Workflow step "Update sliding major-version tag" runs after `npm publish` succeeds, so a failed publish never advances `v{N}`.
- Major number extracted from `github.ref_name` via `sed -E 's/^v([0-9]+)\..*/\1/'`, so `v1.0.3` → `v1`, `v2.4.0` → `v2`. No hard-coded major.
- Prerelease tags (any tag containing `-`, e.g. `v1.0.3-rc.1`) are skipped — sliding tags only advance on stable releases.
- Requires `permissions: contents: write` at the workflow level (set in `release.yml`); the default `GITHUB_TOKEN` is sufficient — no PAT needed.
- Bootstrap: the first `v{N}.x.y` release creates `v{N}` automatically. No manual `git tag -a v1` step required.

### Security incident runbook

Owner runs every step by hand; agents propose, never execute. Triggers: compromised or wrongly published npm version, provenance check fails (`docs/security.md` § Verify a published version), leaked token or key, private vulnerability report confirmed. Run only the steps that apply, in this order.

1. **Stop publishing.** npmjs.com → `@cbartens/bkit` → Settings → Trusted publishing → remove the `release.yml` publisher. Check Publishing access is still "Require two-factor authentication and disallow tokens"; `npm owner ls @cbartens/bkit` lists the owner only; `npm token list` → `npm token revoke <id>` for every token.
2. **Revoke leaked credentials.** Revoke the affected credential at its issuer. Follow `docs/security.md` § Credential surfaces to replace it, then reconcile each enabled destination through § Secrets and env config.
3. **Withdraw the bad version.**
   - `npm deprecate @cbartens/bkit@<bad> "<reason>; upgrade to <fixed or last-good>"`.
   - `latest` points at it → `npm dist-tag add @cbartens/bkit@<last-good> latest`.
   - Sliding tag points at it → `git tag -f v<N> v<last-good> && git push origin v<N> --force`.
   - `gh release edit v<bad> --prerelease --notes "Withdrawn: <reason>. Use v<last-good>."` drops it from "Latest".
   - `npm unpublish @cbartens/bkit@<bad>` ONLY when it ships malicious code or a secret and npm's unpublish policy still allows it (72 hours, no dependents); the version number can never be reused.
4. **Fix in the open.** Fix it through a normal issue, branch and PR, with full details (`docs/security.md` § Public repo content). Security → Advisories → New draft advisory (ecosystem npm, package `@cbartens/bkit`, affected and patched versions), ready for step 6.
5. **Supersede.** Re-add the trusted publisher (npmjs.com → Trusted publishing → GitHub Actions, `cbartens/bkit`, workflow `release.yml`) → merge the fix to `main` → tag → release per § GitHub Release → verify the new version per `docs/security.md` § Verify a published version.
6. **Tell consumers.** Publish the advisory (request a CVE in the draft). GitHub reviews it into the Advisory Database → `pnpm audit` / `npm audit` and Dependabot / Renovate alerts flag affected versions in consumer repos.
7. **Record.** Append a `docs/failures.jsonl` row with `bkit ledgers append` after the advisory is public: key, root cause, references (advisory URL, fixed version).

## Open questions

> **Project slot**

Which cloud credentials should the maintainer add to the sync configuration or explicitly protect there? The current mappings and workflow readers differ as described in § Secrets and env config.
