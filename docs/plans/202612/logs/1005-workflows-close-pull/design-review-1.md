Verdict: CONCERNS
Spike: false

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

`docs/capabilities.md` lists 3 capabilities (Cursor API access, managed-version marker, tracker block substitution). None covers close routing; a text search of the register for `prs probe`, `runs gate`, `status invocation`, `plan-check`, `owner answers` and `route` confirmed the empty result. Every candidate below is in-repo and outranks an ecosystem one.

- **Debug and build close route.** Exists: the `probe` verb of `prsCommand` (`.bkit/core/engine/commands/workflow/prs.ts:1145`), `probePr` (`prs.ts:96`, not `:416` as the design says) and its `--ship-entry` / `--facts-file` mode. Both close steps call it today (`bkit-debug.md:776`, `bkit-build.md:1411`). Fit: the debug mode is a clean extension. The build mode also needs two inputs the probe does not have. The migration scan sits in the non-exported `scanDiffVerb` (`branches.ts:1783`), and `publish` is not on disk: `publishRoute` (`status.ts:482-501`) needs the session prompt text plus the `runtime-resolved` row. Recommendation: `EXTEND-EXISTING` for `--close=debug` and for build's `held` / `publish` / `refuse`. Leave the migration scan in `branches` (see CRITICAL 3). An `ADAPT` option is to move the scan into `branches force-build`, which already owns `FORCE_BUILD`. The diff from `origin/dev` is the same after the feature push.
- **Wait for and judge a CI run at a head.** Exists: `runs gate --wait` (`runs.ts:2392-2393` limits it to `--squash-of`; wait body `:2552-2568`; flag `:3443-3448`) and `waitFor` (`runs.ts:1983-2045`, not exported). Fit: the wait path never checks the waited run's `conclusion`, and under `--capstone-only` the gate ignores the run conclusion by contract (`runs.ts:3440`). A wait that runs out reaches the gate as exit 11 (`GATE.IN_PROGRESS`, `runs.ts:1257`). Ecosystem: `gh pr checks --watch` ("Watch checks until they finish", `--interval` "Refresh interval in seconds in watch mode", "8: Checks pending") has no overall budget, so the engine's budgeted `waitLoop` with host hand-back stays the right base. Recommendation: `EXTEND-EXISTING`, only with the gaps in CRITICAL 2 closed.
- **Ship entry: find or open the pull request, then judge its CI.** Exists: the ship-entry probe; `openPrFor` (`prs.ts:366`, exported; `prs open --file --workflow` already reuses a PR this run opened); `pushBranch` (`branches.ts:1037`, exported, `mode: "plain"`); `pushPlain` (`branches.ts:1181`, not exported); `status meta --opened-pr` (`status.ts:535`, `:1154`, written but read by nothing today); `waitFor` (not exported); `checksFor` (`prs.ts:870`, exported). Fit: no single candidate covers more than 80% of the sequence. The design's reason for `NEW` is a contract reason (`probe` is a reader; `openPrFor` has an engine caller at `branches.ts:3395`). It is not a cleaner-start or close-but-different reason, so no reuse caveat applies. Recommendation: `ADAPT`, a thin composition over the exported functions. The design's "calls the existing exported functions" is not yet true for `waitFor` or `pushPlain`, and the composition's module has an import-cycle constraint (CRITICAL 3).
- **Refuse an answers round when the run log is missing.** Exists: `status invocation` (`status.ts:788-1010`). Fit: a missing file is supported on purpose, not by oversight. `:916-930` walks up missing parent directories, and `:975` appends the `invocation` row only when the file exists. Both arrived in `7ae1a3e8b` (#860) with no recorded rationale. All 13 workflow and prompt files that call it do so mid-run or `--standalone`. Recommendation: `EXTEND-EXISTING`. An opt-in flag (for example `--require-log`) would remove both `test -f` guards without changing the other callers.
- **Owner-answers round (append, check, count rounds, comment, commit).** Exists: `checkPlanText` / `planExistence` (`tests.ts:1646`, `:1932`), `postCommentOnce` (`tracker.ts:1666`), `commitBookkeeping` (`ledgers.ts:1342`), `counters rows` / `counters route` (`counters.ts:1058`, `:792`). Close but different: `decisions apply` / `decisions record` / `decisions answers` (`decisions.ts:981`, `:867`, `:1314`) settle a pause's decision file, not a summary's `## Open Questions`. Recommendation: a thin `BUILD-CUSTOM` composition is justified, because no candidate covers the round. Reuse the `counters` internals for D9's count.
- **Closed route list per command.** Exists: `DECISION_ROUTES` (`step-table.ts:218`), `route` outputs in `locks acquire` (`locks.ts:472-499`), `workflows` (`workflows.ts:1519`, `:3300`) and `prs merge --ship-retry`. Recommendation: `EXTEND-EXISTING`.
- **Per-step condition-line ceiling.** Exists: `conditionLines` (`workflow-shape.test.ts:3776-3777`, counts `**If**` / `**Else**` only) and the Decision Pause ceiling test (`:3807`). Recommendation: `EXTEND-EXISTING`. Its counts on this base: debug 11 = 56, ship 2 = 27, plan 8 = 18, design 12 = 14, build 16 = 37 (not 40 as the design says).

## Stack Feasibility

The design can be built on the approved stack: TypeScript on Node ESM, with commands in `.bkit/core/engine/commands/workflow/`, Vitest unit tests, and `dist/` rebuilt by `pnpm build`. It needs no new dependency. Constraints:

- **Import graph.** `branches.ts` and `runs.ts` import `prs.ts`. `branchesCommand` reads `FORCE_BUILD` at module scope (`branches.ts:4119`, `:4154`). Any new code in `prs.ts` that statically imports `branches.ts` or `runs.ts` forms a cycle that throws at load (CRITICAL 3). No cycle checker exists in the repo.
- **Prose shape is engine input.** `checks/status-holes.ts` derives each workflow's required-call contract from the shipped markdown. `workflows close` writes a `completeness` row from it at every close (`workflows.ts:1661-1698`), and the next start warns on a holey run (`:1704-1725`). The route-line notation is therefore an engine contract (CRITICAL 1).
- **Wait semantics.** Folding the waits keeps the 1800 s budget (`shared/timeouts.ts:8`) and the exit-81 hand-back, so host-timeout exposure is unchanged from today. The fold does change which checks run (CRITICAL 2).
- **New verbs register cleanly.** `commands/conventions.test.ts:156-212` requires each source to export a registered command or be listed in `HELPER_SOURCES`. `tests-changed.ts` is the precedent for a verb defined outside its noun's file.
- **Build steps that need an attended terminal or an end-of-session task.** The owner runs the word-ceiling update (TTY plus typed `UPDATE`). `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors once at the end. The five render snapshots `render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt` change with the prose.

## Library / API Evaluation

The design adds no third-party library, so bundle size and licence do not change. Typing: the exported route lists are readonly records, like `DECISION_ROUTES`. Internal APIs the design composes:

<!-- prettier-ignore -->
| API | Where | Exported | Fit |
| --- | --- | --- | --- |
| `probePr` | `prs.ts:96` | yes | Fits debug and ship. |
| `openPrFor` | `prs.ts:366` | yes | Fits; reuse on re-run via `--file` already exists. |
| `checksFor` | `prs.ts:870` | yes | Fits. |
| `pushBranch` (`mode: "plain"`) | `branches.ts:1037` | yes | Fits, but importing it from `prs.ts` creates a cycle. |
| `pushPlain` | `branches.ts:1181` | no | Use `pushBranch` instead. |
| `scanDiffVerb` (`--paths`) | `branches.ts:1783` | no | The core must be extracted, or the scan left in `branches`. |
| `waitFor` | `runs.ts:1983` | no | Must be exported; importing it from `prs.ts` creates a cycle. |
| `runGate` `--wait` | `runs.ts:2392`, `:2552` | n/a | Has no conclusion check and reports a timeout as 11 (CRITICAL 2). |
| `publishRoute` | `status.ts:482` | yes | Needs the prompt text; `publish` is not in `status.jsonl`. |
| `checkPlanText`, `planExistence` | `tests.ts:1646`, `:1932` | yes | Fits; `tests.ts` does not import `workflows.ts`, so no cycle. |
| `postCommentOnce` | `tracker.ts:1666` | yes | Fits; the tracker-fallback state must surface in the output. |
| `commitBookkeeping` | `ledgers.ts:1342` | yes | Not checked: whether it commits only the named paths when another agent has staged files in the shared index. |
| `ENGINE_ROW_TYPES` | `ledgers/status.ts:575` | yes | The right registry for the new engine-written row (not `CORE_ROW_KEYS`). |

External: the `gh` CLI. `gh pr checks --watch` has no overall budget, so it does not replace the engine's wait loop (cited in Prior Art Search).

## Integration Risk

Systems touched:

- Five workflow sources and their mirrors.
- The engine files `prs.ts`, `runs.ts`, `status.ts` and `workflows.ts`, plus `checks/status-holes.ts`, which the design does not list but must change (CRITICAL 1).
- The workflow audits.
- The `.bkit/cli.md` and `.bkit/workflows.md` sources, shared clauses, `dist/`, the render snapshots and the word-ceiling record.

The repo is a single package (`docs/technology.md` § Not used), so monorepo fit does not apply.

Blast radius:

- Every close path of debug, build, plan and design, plus ship entry, changes in one pull request.
- The `completeness` row and the next run's "previous run was incomplete" warning depend on how the new prose is parsed.
- `status invocation` changes for every caller.
- A test search on a narrow set of rewritten identifiers (`PR_OPEN`, `TRIGGER_PR`, `SHIP_OPENED_PR`, `PUSH_MODE`, `Held close`, `Publish close`, `second exit 1`, `ship-entry-facts`, `conclusion` != `success`) found 45 pinned lines in 9 files. That agrees with the design's "about 60 in 9". The red-run pin `ci-dispatch-gate-alignment.test.ts:395-400` guards the check D15 would drop.

In-flight overlap, measured with `git diff --stat dev...<branch>` on the files this design touches:

- `feat/1137-orchestrators-settle-open`: `workflow-shape.test.ts` +164, `workflows.ts` 2, `bkit-design.md` 22, `bkit-plan.md` 32.
- `feat/1188-engine-enforce-manager`: `workflows.ts` 184, `status.ts` 9, every workflow file, `workflow-shape.test.ts` 51.
- `feat/1153-may-answer-each`: `status.ts` 65.
- `feat/1156-update-step-engine`: none.

Its plan's ask-point table gives `workflow:post-summary.open-questions` to the owner only (`1153-may-answer-each-plan.md:362`), which is consistent with `workflows answers`. The design's recommended build order (after #1137, #1000, #983 and #1003) keeps these conflicts to one rebase.

## PoC Approach

On a scratch branch, prove the three risky joins and nothing else:

1. Extend `runs gate` so `--wait` accepts `--head` with `--branch`. Add two unit tests with a stubbed `gh`. In the first, the waited run's conclusion is `failure` while its capstone is `success`; under `--capstone-only` it must exit non-zero. In the second, the wait runs out; it must print a value distinct from the six-turn-poll exit 11.
2. Add `prs probe --close=build` in the chosen module layout. Run `prs.test.ts` on its own, so `prs.ts` loads first and any import-cycle load error shows. Then run `pnpm build` and `node dist/cli.js prs probe --help`.
3. Rewrite only build Step 16's Held / Publish split in the chosen route-line notation. Run `deriveContract` on it and assert that every call in **Held close** and **Publish close** is `branch: true`, and that `conditionLines` drops.

No push, no pull request and no tracker write. Each proof is one unit test.

## Unknowns & Blockers

Each item below can be settled by reading code or by the build's ordinary test-first tests. None needs a spike.

- **Route-line notation.** Which notation both drops the `**If**` / `**Else**` count and is recognised by `branchLines` in `checks/status-holes.ts:249-282`. The design must decide it (CRITICAL 1).
- **Callers of `status invocation` on a missing log.** Whether any engine test or engine path issues a run-scope `status invocation` for a log that does not exist yet. All workflow and prompt callers were checked; the engine tests that issue invocations (8 files) were not enumerated.
- **Commit scope in the shared checkout.** Whether `commitBookkeeping` / `commitOnePath` commit only the named paths when the shared main checkout's index already holds another agent's staged files. Not read.
- **Comment re-run safety.** Whether `issues comment --post --file` already posts at most once per round on a re-run, as decision `1008-owner-answers-comment-names-run-status-file` implies. Not verified.
- **Condition-line drops.** The expected drops are estimates; the plan recounts on the rebased base.

Review gaps: no code was run, and the #1000, #1013, #983 and #1003 plans were not read in depth.

## Verdict Reasoning

`CONCERNS`. The design can be built on the current stack, with no new dependency and an in-repo base for every part, so no `FAIL` condition holds. Three caveats it can address are listed under CRITICAL. One drops a red-run check the owner's Q6 keeps (decided at `Decision order` step 1). Two are repo facts the design missed: the prose-parsing coupling in `status-holes.ts` and the module cycle (decided at step 3, sources cited).

The reuse verdicts hold. Neither `NEW` rests on a cleaner-start or close-but-different reason, and no candidate covers either capability. Every design part serves a Success Criteria row or is a safeguard, test or observability part, so no necessity caveat applies. The PoC fits in 200 words, so no size caveat applies.

## CRITICAL

1. **The route-line notation is read by engine code the design does not name.** `checks/status-holes.ts` `branchLines` (`:249-282`) marks a `"{BKIT}"` call as conditional (R1) only when one of these holds:
   - it sits under a `- **If**` / `- **Else**` or `N. **If**` line;
   - it sits in a sub-step such a line names;
   - it sits in a `**Name:**` block that an `**If**` line routes to.

   `workflows close` derives a `completeness` row from this at every close (`workflows.ts:1661-1698`), and the next start warns on a holey run (`:1704-1725`). If the new route lines drop `**If**` / `**Else**`, which is the change the ceiling measures, the calls in **Held close** / **Publish close** and in debug's open-pr and push sub-steps become "required". Every run then records false evidence holes. Fix: name the route-line notation in the design. Extend R1 to recognise it in the same change, with a `deriveContract` unit test on each rewritten step. Add `checks/status-holes.ts` to Architecture.
2. **D15's wait fold drops one safety check and changes one route (Q6).** The debug `dev` push gate uses `--capstone-only`, which by contract ignores the run's conclusion (`runs.ts:3440`). The `--wait` path never checks the waited run's conclusion (`runs.ts:2552-2568`). Today `conclusion` != `success` → **Failure Path** (`bkit-debug.md:915`, pinned by `ci-dispatch-gate-alignment.test.ts:395-400`). In the selected-CI path, a configured-workflow wait that runs out goes to **Failure Path** today ("Require `result: found`", `:935`). The folded gate reports a still-running run as exit 11, which `:941` sends to the six-turn poll. Fix (pick one):
   - Make `runs gate --wait` fail on a non-success waited conclusion even under `--capstone-only`, and print a distinct value for a wait that ran out, each with a unit test.
   - Keep `runs wait` for these two calls.
3. **The `prs.ts` placement forms an import cycle that throws at load.** `prs ensure --ship-entry` needs `pushBranch` (`branches.ts:1037`) and `waitFor` (`runs.ts:1983`, not exported). `prs probe --close=build` needs the scan inside the non-exported `scanDiffVerb` (`branches.ts:1783`). `branches.ts` (`:70-79`) and `runs.ts` (`:80-88`, which also imports `branches.ts`) import `prs.ts`, and `branchesCommand` reads `FORCE_BUILD` at module scope (`branches.ts:4119`, `:4154`). When `prs.ts` loads first, as `prs.test.ts` loads it, `branches.ts` evaluates before `FORCE_BUILD` is initialised. MDN: the error "occurs when a lexical variable was accessed before it was initialized". The design's "calls the existing exported functions" is therefore not yet true. Fix: state the module layout (pick one):
   - Move `FORCE_BUILD` and the other module-scope shared constants to a leaf module, and export `waitFor`.
   - Put the composition in a helper that `prs.ts` loads only when the verb runs.
   - Leave the migration scan in `branches`, for example inside `branches force-build`.

## OPTIONAL

- **`prs probe --close` with `--mcp-pr` writes a transport row.** That contradicts "Pure readers write nothing" and `probe`'s `use: "by-hand"` (`lib.ts:292-296`). Either keep the `prs transport-row` call in prose, or class the mode as acting and give it the re-run test.
- **`prs probe --close=build` cannot read `publish` from `status.jsonl`.** `publishRoute` (`status.ts:482-501`) needs the session prompt. Add `--prompt-file`, or pass the held `--publish`, and fix the Data Model "Read" list.
- **Register the new answers-round row in the right place.** Use `ENGINE_ROW_TYPES` (`ledgers/status.ts:575`) with an owner entry in `status row` (`status.ts:1255-1261`), and give it its own `.bkit/jsonl.md` section, as `finding-check` has. `CORE_ROW_KEYS` (`steps.ts:651`) is the `steps done` extras-clash set, and § Directed status rows is for hand-written owner and manager rows.
- **D9 counting.** Reuse the `counters rows` / `counters route` internals (`counters.ts:1058`, `:792`), keyed on the round's invocation, so a later round starts at zero.
- **`status invocation` refusal.** Consider an opt-in flag that keeps today's deliberate missing-log support (`status.ts:916-930`, `:975`) for other callers.
- **`workflows answers` output.** Add a tracker-fallback state (with the comment file) next to `posted` / `skipped`. Assert that the branch is `dev`. Commit only the named paths even when the shared index already holds staged files.
- **Name the ship resume change.** Reading `openedPr` (no reader today, `status.ts:535`) makes a resumed ship wait for CI where the memory-only `SHIP_OPENED_PR` may be lost. Name this in Decisions as a deliberate change under Q6, and scope it to the active run.
- **Verb name.** `decisions answers` already exists (`decisions.ts:1314`); pick a verb name that cannot be confused with it.
- **Count and line references.** Build Step 16 has 37 condition lines under `conditionLines`, not 40. `probePr` is at `prs.ts:96`. Add the five render snapshots to the docs and indexes bullet.

## OUT OF SCOPE

- **Import-cycle checker.** `commands/workflow/` has several cross-module imports and no cycle check (no madge or equivalent in the repo). A gate that fails on a new cycle belongs in its own issue.
