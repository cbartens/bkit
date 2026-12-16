# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

Grounding facts (checked in this worktree, `feat/397-bkit-cloud-concurrency` @ `8157a88ae`):

- `.github/workflows/bkit-cloud.yml:1-2` and `.bkit/templates/.github/workflows/bkit-cloud.yml` are a copy-and-own template. `bkit install` never rewrites a consumer's copy, so a fix reaches a consumer only when they copy it again (advisory at `.bkit/core/engine/checks/after/github.ts:407-413`).
- The workflow-level group is at `:83-90` and `cancel-in-progress` at `:101`. Only the `codex` job has a job-level group (`:855-857`); `run` (`:698`) and `opencode` (`:773`) have none. No agent job sets `timeout-minutes`, so GitHub's default of 360 minutes applies.
- On the dispatch path, `FID="$IN_ISSUE"` (`:345`). The guard at `:679-685` accepts a bare id or a full FID such as `245-opencode-provider-host`. On the CI path, `ISSUE` comes from `bkit fids parse` (`:583`, `:645`). The `context` job emits `phase` and `arg`, but no issue key (`:129-138`).
- GitHub decides `cancel-in-progress` from the incoming run's setting. A run that is already in progress cannot protect itself. This is the main mechanical fact behind Q6.
- Decision `cloud-concurrency-keys-per-trigger-surface` (related-decisions.md:283-298) still says the stale-run guard plus the lock handle the dispatch-vs-CI race. The grill fact check shows that is false in the cloud. Decision `363-dev-concurrency-queue-not-cancel` (:34-50) records the single-pending-slot drop on `bkit-auto-dev`.
- Existing tests: `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts:229-350` (T3.1 plus the "do-nothing run" suite, which asserts the `codex` job's latest-wins flag) and `cloud-ctx-step.integration.test.ts`.

## Approach A — Fail-closed issue lane: the engine decides who may cancel ⭐ Recommended

**Summary.** One file. The workflow level becomes a pure queue: `cancel-in-progress: false` and `queue: max`, with the group set to `bkit-ship-global` for ship runs, `bkit-auto-dev` for dev debug runs and `bkit-run-{run_id}` for every other run (no-op runs included). All three agent jobs get one identical job-level issue lane, `bkit-issue-${{ needs.context.outputs.lane }}`, with `cancel-in-progress: ${{ needs.context.outputs.cancel == 'true' }}`. A `bkit <noun> <verb>` engine command in the `context` job works out `lane` and `cancel`. `lane` is the issue id, parsed with the engine in both arms and lower-cased. `cancel` is `true` only when the run is not a ship and no ship for that issue is in flight. Any probe error gives `cancel=false`, so the run waits.

Decided at `Decision order` step 1: it is the only shape here that meets every settled answer (Q1 both gaps at the GitHub Actions level, Q6 a running ship is never cancelled, Q7 latest wins outside ship) and every grill assumption. B departs from Q7 and C adds a second owned file. Goals: **Runs finish unattended**, because no run boots and then fails on a lock. **Engine over agents**, because the cancel decision lives in a tested command instead of a YAML expression.

Why the levels split this way: `queue` is a key on the whole concurrency block, and `queue: max` is invalid together with `cancel-in-progress: true` (design-input C5). Latest wins therefore cannot live at workflow level next to `max`. It moves to the job-level issue lane, which keeps the default single slot.

### Premortems

**10x scale (about 50 green PRs an hour, many issues):**
- *What breaks:*
  - **Head-of-line blocking.** A ship holds `bkit-ship-global` from its first job. If its issue lane is busy (for example a dispatched `/bkit-debug` for the same issue), every other ship in the repo waits behind it. With no `timeout-minutes`, that wait can last up to 360 minutes.
  - **Skip runs hold the line.** A CI success that the `context` job later skips (build still owns the branch, `bkit:auto` removed, stale head) still holds the global line for one `context` job, which includes a `fetch-depth: 0` checkout of `dev`.
  - **Queue cap.** More than 100 waiting ships go past the `queue: max` limit.
  - **API load.** The probe lists in-flight runs of `bkit-cloud.yml`, plus jobs for each one. That is one or more extra `actions: read` calls per run against the `GITHUB_TOKEN` hourly limit.
- *Observability:* waiting runs show as "Pending" with the group name in the Actions UI. The holder of the line is not shown anywhere. You have to run `gh run list --workflow bkit-cloud.yml --status in_progress` and work out which run it is.
- *Recovery:* cancel the holder, but only after checking it is not a ship part-way through its post-merge bookkeeping (see the 3am section).

**6 months later:**
- *What breaks:*
  - **Copied-in drift.** A consumer copies only part of the new template. For example, they keep `queue: max` but have no actionlint ignore, so their CI goes red. Or they keep their old `cancel-in-progress: true` at workflow level next to `queue: max`, which is invalid.
  - **Agent jobs drift apart.** One of the three agent jobs (`run`, `opencode`, `codex`) ends up with a different lane, and the gaps reopen for that agent only.
  - **Stale actionlint ignore.** Upstream actionlint (PR #654) ships `queue` support, the per-file ignore becomes dead weight, and nothing reports it.
  - **Probe goes blind.** A later change to `run-name` or the agent job `name:` breaks how the probe recognises a ship. The probe then reports no ship in flight and returns `cancel=true`, which is exactly the Q6 hazard.
- *Observability:* T3.1 and the do-nothing suite catch shape drift in bkit's own copies only, not in a consumer's.
- *Recovery:* re-copy the template, guided by the advisory.

**On-call at 3am ("ships stopped landing" or "an issue is stuck"):**
- *Page shape:* N runs are pending on `bkit-ship-global`, or one issue has a run pending on `bkit-issue-363`.
- *Diagnosability:* only as good as the `::notice::` lines the probe writes, for example "issue 363: ship run 123 in flight; waiting, not replacing", and the readable group names.
- *Recovery path:* a hung holder needs `gh run cancel`. If the holder is a ship that has already merged, the cancel leaves a merged PR, an open issue and a stale `bkit:ship` label (the Q6 reason). Someone then has to finish the bookkeeping by hand.
- *Silent loss:* a ship waiting in the issue lane is replaced by a newer non-ship run for the same issue, because the single pending slot always gives way to the newer arrival. The ship then shows as cancelled with GitHub's "higher priority waiting request" message. That is correct under latest wins, but it surprises whoever expected the ship.

**Author leaves:** five facts carry the design and none of them is visible in the YAML.
1. GitHub decides `cancel-in-progress` from the incoming run.
2. Ship-global serialises ships, so a ship's issue lane can never meet another running ship.
3. A newer pending run displaces an older one in a single-slot group, whatever the cancel setting.
4. `queue: max` and `cancel-in-progress: true` cannot share a block.
5. An empty `lane` would put every issue into one shared group.

Owner rule 2026-10-10 keeps reasons out of yml comments, so these facts live only in `docs/decisions.jsonl` and in tests.

### Risk-mitigation guidance (layer onto A)

1. **Fail closed in one place.** The engine command returns `cancel=false` on any API error, unknown run shape or unparsable issue. It never returns `true` by default. Unit-test the matrix: ship or non-ship, ship in flight or not, API error, empty issue.
2. **Never send an empty lane.** If no issue key can be derived, return `lane=run-{run_id}` and write a `::warning::`. Add a test asserting the group cannot render as `bkit-issue-`.
3. **Recognise ships by a field bkit controls.** The probe matches ships on the agent job `name:` (for example `bkit-cloud-claude (ship:363)` from `needs.context.outputs`), not on the commit-message `run-name`. Add a test that ties the probe's pattern to the job `name:` expression.
4. **Make the three agent jobs provably identical.** A test asserts that `run`, `opencode` and `codex` carry byte-identical `concurrency` blocks. It replaces the `codex`-only assertion at `workflow-templates.integration.test.ts:348`.
5. **A ship never cancels.** For a ship, `cancel=false` always. It waits for an in-flight debug or build for its issue instead of killing it part-way through a push (the same partial-write hazard behind Q6). Add `timeout-minutes` on the agent jobs to bound how long a ship can block the line.
6. **Stale-ship no-op.** In the `context` job, a CI-triggered ship whose `workflow_run.head_sha` is no longer the PR head exits `skip=true` with a notice. It does not reach the ship gate's stale-head refusal, so it never earns `bkit:failed`.
7. **Consumer drift advisory.** Add a parsed-semantics check in `.bkit/core/engine/checks/after/github.ts` with the fix inline. It fires when the adopted `bkit-cloud.yml` lacks `bkit-ship-global`, mixes `queue: max` with a non-false workflow-level `cancel-in-progress`, or has `queue:` with no matching actionlint ignore.
8. **Decisions rows.** Supersede `cloud-concurrency-keys-per-trigger-surface`, whose false lock claim is still in the YAML comment at `:79-82`. Update `363-dev-concurrency-queue-not-cancel`, because `queue: max` ends the dev drop path. Record the five facts above.

## Approach B — Wait-only issue lane: nothing on the issue lane ever cancels

**Summary.** The workflow level is the same as in A. The job-level issue lane is the same, except that `cancel-in-progress: false` is a literal. No probe and no API calls. A newer run for the same issue never kills the running one: it waits, and among runs that are waiting, the newest still wins through the single pending slot.

It departs from settled Q7 success criterion 2 ("Outside ship, the newer one replaces the older one") and from assumed Q3 (#973's latest wins). Under `Decision order` step 1 that goes to the human. On risk alone it is the strongest shape: the cancel race is gone, and so is the probe that can go blind.

### Premortems

**10x scale:**
- *What breaks:* a superseded run for an issue keeps running to the end (for example a debug on an old head) before the newest one starts. That wastes runner minutes and pushes commits on top of a stale base. Ship-global head-of-line blocking is the same as in A.
- *Observability:* the Actions UI shows the newer run as pending.
- *Recovery:* cancel the older run by hand.

**6 months later:**
- *What breaks:* fewer moving parts, so less drift. The main risk is someone "restoring" latest wins by flipping the literal to `true`. That reopens Q6 silently, because a newer debug would then cancel a running ship.
- *Observability:* a test asserting the literal `false` and pointing to its decision row catches it.
- *Recovery:* revert.

**On-call at 3am:**
- *Page shape:* "issue 363 took twice as long": two runs in a row where there used to be one.
- *Diagnosability:* trivial, because every wait is visible with its group name and no run is ever cancelled by the router.
- *Recovery:* there is no hazardous cancel path left to undo.

**Author leaves:** two facts to carry: GitHub's incoming-run cancel rule, and why the literal must stay `false`. Low concentration.

### Risk-mitigation guidance (layer onto B)

1. The stale-ship no-op from A (mitigation 6). It also lets an older non-ship run that waited exit early, by checking the head SHA in the `context` job.
2. Mitigations 2, 4, 5 and 7 from A apply unchanged.
3. If the owner wants B only as a fallback: build A with the probe behind the fail-closed default. B is then exactly A's degraded mode (the probe always returns `false`), so falling back costs one constant and no redesign.

## Approach C — Separate ship workflow file: ship lane and latest-wins lane live in different files

**Summary.** Split ships into a second copy-and-own file, `bkit-cloud-ship.yml`. It is triggered by `workflow_run` success on `feat/**` and by a dispatch with no phase input. Its block is `bkit-ship-global`, `queue: max`, `cancel-in-progress: false`. `bkit-cloud.yml` keeps today's per-surface latest-wins block for debug, design, plan and build, so the `queue` key and the actionlint ignore apply to one file only. Both files' agent jobs join `bkit-issue-{ISSUE}` at job level. The main file still needs A's probe, or B's literal `false`, to avoid cancelling a running ship: splitting the files does not change GitHub's incoming-run cancel rule.

### Premortems

**10x scale:**
- *What breaks:* the same ship-line behaviour as A. Every ship-candidate also boots a second copy of the `context` job.
- *Observability:* two workflows in the Actions list, so the queue has to be read across both.
- *Recovery:* the same as A.

**6 months later:**
- *What breaks:*
  - **Two context jobs drift.** Two copies of a roughly 580-line `context` job can drift. #467 collapsed exactly this kind of copy, in `f7879e34`.
  - **Composite-action path.** Pulling it into a reusable workflow or composite action adds a third owned file.
  - **Half-copied consumers.** A consumer copies one file and not the other.
  - **Dispatch UX.** A dispatch for `ship` must go to a different workflow, so old runbooks and muscle memory break.
- *Observability:* only a test that compares both files.
- *Recovery:* re-copy both files.

**On-call at 3am:**
- *Page shape:* "ship never ran". The most likely cause is that the consumer never adopted the second file.
- *Diagnosability:* poor, because nothing ran at all.
- *Recovery:* adopt the missing file.

**Author leaves:** the file split itself becomes tribal knowledge: which file owns which phase, and why ships are not in the router. Highest concentration of the three.

### Risk-mitigation guidance (layer onto C)

1. One `context` implementation shared through a reusable workflow, with a parity test.
2. An advisory when one of the two files is present and the other is missing.
3. Everything in A's list, because C still needs either A's probe or B's literal.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: workflow-level queue (`queue: max`, no cancel) plus a job-level issue lane whose cancel flag comes from an engine command and fails closed | B wait-only lane; C separate ship file | Step 1: only A meets settled Q1, Q6 and Q7 together. B departs from Q7 criterion 2. C reaches the same mechanics with a second owned file (step 5: more moving parts). |
| Latest wins lives at the job-level issue lane, not at workflow level | Keep today's latest-wins workflow block next to ship-global | Step 3: `queue: max` is invalid with `cancel-in-progress: true` in one block (design-input C5), and `queue` belongs to the whole block. Unverified: whether `queue` accepts an expression. If it does, a single workflow-level block could choose `max` for ships only. Check GitHub's docs at build start. |
| Workflow-level non-ship, non-dev runs get a run-unique `bkit-run-{run_id}` group | Keep `bkit-auto-{issue or branch}` at workflow level | With `cancel-in-progress: false` and `queue: max` at workflow level, a shared per-surface group would queue a newer same-surface run behind the older one. It would then never overlap it at job level, so latest wins would be lost. |
| Issue key comes from engine parsing in both arms, lower-cased; an empty key gets its own run-unique lane plus a warning | Use raw `inputs.issue`; use the FID slug | Step 3: `:679-685` lets a full FID through the dispatch input, and the FID differs between arms (design-input 2026-10-07 finding 1). An empty key would put every run into one group. |
| A ship never cancels and is never cancelled; it waits on its issue lane | Ship cancels an in-flight non-ship run (latest wins) | Q6 settles never cancelling a ship. The reverse (a ship cancelling a debug part-way through a push) is the same partial-write hazard. Arrival order in the issue lane is not intent order after a global wait. Open for owner confirmation: criterion 2 does not say whether a newer ship replaces a running debug. |
| The probe recognises a ship by the agent job `name:` that bkit renders from `needs.context.outputs` | Recognise it by `run-name` (commit message on CI runs) or by the API's concurrency group field | `run-name` on CI runs carries no phase (`:65-68`), and the runs API exposes no concurrency group. Job names are bkit-controlled and testable. |
| Supersede `cloud-concurrency-keys-per-trigger-surface`; update `363-dev-concurrency-queue-not-cancel` | Leave both | Step 2 overturned by step 3. The lock is local-only (grill fact check, `.gitignore:54`). `queue: max` ends the dev single-slot drop (Q2, assumed). |

## Cross-Approach Risks

1. **`queue` semantics unverified at the level used.** Three things are unconfirmed against GitHub's docs: whether `queue` accepts an expression, its behaviour past 100 waiting runs, and whether `queue: max` with an expression-valued `cancel-in-progress` that evaluates `false` is accepted at run time. Q4 rules out live runs, so a mistake here shows up only in consumers. Check these at build start against the fetched docs page.
2. **Copy-and-own reach.** Every existing consumer keeps the old, broken concurrency until they copy the template again. Without a parsed-semantics advisory, the fix reaches nobody already installed.
3. **Actionlint ignore lifecycle.** The per-file, per-rule ignore (Q2, assumed, owner to confirm) changes the "no suppress config" invariant noted at `.github/workflows/bkit-ci.yml:121`. It can collide with a consumer's existing `.github/actionlint.yaml`, and it goes stale silently once upstream PR #654 lands. It needs a deferral row with that PR as its trigger.
4. **Head-of-line blocking of all ships** by one issue's in-flight run. This applies to A, B and C alike. With no `timeout-minutes` on the agent jobs, the bound is 360 minutes.
5. **Proof is shape-only.** Q4 settles that verification is actionlint plus template tests. Tests can prove the YAML shape and the engine command's matrix, but not GitHub's runtime queue and cancel behaviour. The design should say which success criteria are proven by tests and which only by the owner's separate live check.
6. **Recovering a ship cancelled by hand** (merged PR, open issue, stale label) has no runbook or engine command. Every approach adds a manual cancel path for a hung holder. Proposing a recovery command is outside this issue's scope; record it for the owner.
7. **Stale docs and code paths.** `queue: max` on `bkit-auto-dev` makes the `dev-dispatch-dropped` path stale. That path appears in `bkit-cloud.yml` (template and dogfood copy), `.bkit/core/.bkit/cloud.md`, `cloud-ctx-step.integration.test.ts`, the v6.0.0 fixture and `docs/decisions.jsonl`. It must change in the same change.
8. **#939 depends on the block shape chosen here.** Whichever approach wins, the workflow-level key names (`bkit-ship-global`, `bkit-auto-dev`, `bkit-run-{run_id}`) and the job-level `bkit-issue-{lane}` become the contract that #939's batch `/bkit-debug` must fit. A batch debug covering several issues has no single issue lane, which is an open question for #939.
