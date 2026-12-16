# Brief: group 9 — Planned tests the build took over (tests)

Plan: Engine Enforcement of Manager Unstick Limits (`maxEscalate`) Implementation Plan

## Why and what

### Context

In a managed run (`/bkit-manage`), workers run at `medium` effort and the manager unsticks stuck workers by raising effort (`high`, then `xhigh`, then owner; model never switched), directing a freehand fix recorded as a `directed-fix` (`by: manager`) status row, and re-entering the workflow at the stopped check. Today, nothing in the engine backs that unstick workflow: the per-issue cap lives only as prose in the manager prompt's journal, nothing prevents a stuck worker from tearing down its lock and session via the Failure Path while unstick episodes remain, and neither `bkit stats` nor `bkit workflows summary` counts unstick episodes or reports effort/model transitions. Issue [#1193](https://github.com/cbartens/bkit/issues/1193) already landed the `directed-fix` status row contract (`DIRECTED_ROW_TYPES` and `directedRowProblems` in `.bkit/core/engine/ledgers/status.ts`, commit `b49b9400d`). This plan adds engine-side enforcement for the `maxEscalate` cap, the managed-run Failure Path hand-off, owner-only allowance grants at the cap, and episode accounting in run summaries, outcome telemetry, and `bkit stats`.

**Related Issues:**

- #1188 — Engine enforcement of manager unstick limits (`maxEscalate`) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (closed) — https://github.com/cbartens/bkit/issues/1193
- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (open) — https://github.com/cbartens/bkit/issues/260
- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1153 — Who may answer each ask-the-human rule in a managed run (open) — https://github.com/cbartens/bkit/issues/1153
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (closed) — https://github.com/cbartens/bkit/issues/1136

---

### Narrative

In a managed run, a manager checks a stuck worker's unstick budget through a `bkit` command before starting each episode, and any workflow about to enter the Failure Path stops first and hands the worker to the manager while episodes remain. Once the configured `maxEscalate` cap for that workflow run is reached, the engine refuses further manager episodes and routes to the owner with a ready allowance-grant command (or enters the Failure Path when `ask` is `false` or the manager declines), while run summaries and `bkit stats` report every unstick episode with its before-and-after effort and model.

### Success Criteria

1. In a managed run, a workflow that would enter the Failure Path stops before failing, releasing its lock, or deleting its session folder, and hands the worker to the manager while unstick episodes remain; it enters the Failure Path only when the manager declines, or when the cap is used up and `ask` is `false` (or headless).
2. At the `maxEscalate` cap, `bkit counters escalate` refuses a further episode (exit 1), counts distinct `episode` values among `directed-fix` (`by: manager`) rows in the active workflow run (excluding `by: owner` rows and resetting on a new workflow or new run), and emits an owner question with a ready `bkit counters grant` command when `ask` is `true` — where only an `owner-answer` from the owner (never `by: manager`) can grant another allowance.
3. The cap is read from `package.json` (`bkit.workflows.<workflow>.escalate`, frozen into `workflow-started.limits` when present) with no hidden fallback default in runtime code, and a missing or invalid setting fails loudly.
4. Each run's `bkit workflows summary`, close `outcome` telemetry row, and `bkit stats` report count distinct manager unstick episodes alongside the effort and model before and after (and files changed / why in the run summary).
5. Unmanaged runs (no active manage marker) keep existing Failure Path and owner routes unchanged, and all five phase workflows (`design`, `plan`, `build`, `debug`, `ship`) share the same hand-off contract across every host.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Updating the `#260` manager prompt to drop prompt-journal unstick counting, call `bkit counters escalate`, and remove its `#1188` § Known gaps entry | `Exempt` — the manager prompt currently lives in a GitHub issue comment on `#260`, not in this repository tree; excluded by the plan session prompt (`docs/deferrals.jsonl` key `1188-manager-prompt-update-on-260`). | Post-landing manual follow-up comment on `#260` |
| Internal fix-loop subagent model/effort raising on `stuck` or `worse` trends (`build.verify`, `build.holistic`, `build.tests`, `debug.fix`) | `Exempt` — separate AWX-style feature explicitly split out of `#1188` § How this differs from the AWX paper and the plan session prompt (`docs/deferrals.jsonl` key `1188-fix-loop-tier-raising-1192`). | Separate issue [#1192](https://github.com/cbartens/bkit/issues/1192) |
| Hard-denying `bkit status row --type=owner-answer --field=by=owner` in managed-run guardrails hooks (`.bkit/core/hooks/guardrails-tiers.js`) | `Exempt` — `#1188` enforces `by !== "manager"` in `counters grant` under `Agents mean well`; mirroring `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run` on `status row --type=owner-answer --field=by=owner` belongs with `#1153`'s managed-run answer-authority matrix (`docs/deferrals.jsonl` key `1188-guardrails-hard-deny-owner-answer-in-managed-run`). | Separate issue [#1153](https://github.com/cbartens/bkit/issues/1153) |
| Adding `unsticks` fields to harvest `run` rows (`scripts/harvest/bkit-harvest.mjs`) | `Exempt` — `harvest/stats.md` already invokes `renderStatsMarkdown` over `outcome` rows carrying `outcome.unsticks`, so duplicating unstick parsing inside `bkit-harvest.mjs`'s raw `run` scanner is unnecessary for `#1188` (`docs/deferrals.jsonl` key `1188-harvest-run-row-unsticks-fields`). | Future harvest query enhancement if per-run scanner needs it |

## Where it fits

- Group 1: Escalation settings, preflight, episode counter, cap check, and Failure Path hand-off — done
  - TASK 1: Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding — done
  - TASK 2: Add `detectInvalidEscalateSettings` preflight advisory and wire it into `runPreflight` — done
  - TASK 3: Add manager unstick episode extractor, `bkit counters escalate`, owner-only `counters grant`, and start-time limit freezing — done
  - TASK 4: Enforce managed-run Failure Path hand-off inside `bkit workflows fail` and sync CLI docs — done
  - TASK 5: Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests — done
- Group 2: Run summary, outcome telemetry, `bkit stats`, docs, and generated mirrors — done
  - TASK 6: Render `## Manager Unsticks` in `bkit workflows summary` — done
  - TASK 7: Add `outcome.unsticks` schema/validation and persist it in `bkit workflows close` — done
  - TASK 8: Aggregate and render manager unstick episodes and before/after transitions in `bkit stats` — done
  - TASK 9: Update canonical docs and regenerate `package.json`, `dist/`, mirrors, and capability register — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Build directly raised committed `workflows.ceiling` gate config from `56717` to `57224` (+507 words) without owner approval or interactive `pnpm bkit:text:ceiling update` — accepted by owner — done
  - TASK 11: `continuedByOwnerEscalate` authorizes escalate allowance grants from unrelated non-escalate `owner-pause`/`owner-answer` rows and ignores `merge=union` timestamp order — done
  - TASK 12: Numeric `episode` or all-digit `commit` values written via `bkit status row` crash `counters escalate` / managed `workflows fail` with undeclared exit 3 and drop episodes or commit counts — done
  - TASK 13: Subsequent non-escalate `owner-pause` + `owner-answer` rows authorize an unauthorized `bkit counters grant --point=<workflow>.escalate` allowance after any prior `reason: "escalate"` pause in the active run — done
  - TASK 14: Unquoted `--file` path interpolated into `grantCommand` and `question` enables shell command injection and prompt breakout when workflows execute `grantCommand` — done
- Group 4: Challenge round 1 findings — done
  - TASK 15: Path traversal in unvalidated `--fid` escapes `.worktrees/` and the repository root to load `bkit.workflows.<workflow>.escalate` from an out-of-repo `package.json` — done
  - TASK 16: `closeWorkflow` and `summaryVerb` compare `at >= startAt` lexicographically (dropping same-second `.sssZ` rows and leaking positive-offset rows), omit chronological sorting/dedup under `merge=union`, and disagree on `workflow`-less rows — done
  - TASK 17: `isManagedRun` throws unhandled filesystem errors on unreadable entries or concurrent `manage/` removal and skips symlinked parent directories instead of matching `guardManaged` — done
  - TASK 18: `computeUnstickStats` crashes `bkit stats` and `runAnalysis` with unhandled `TypeError` or `NaN` poisoning on null or malformed `outcome.unsticks` rows — done
  - TASK 19: `invalidEscalateSettings` and `detectInvalidEscalateSettings` silently accept partial `escalate` objects (`{ maxEscalate: 2 }`, `{ ask: true }`, `{}`) that `readEscalateSetting` rejects loudly — done
- Group 5: Challenge round 1 findings — done
  - TASK 20: `checkEscalateCap` emits unquoted `--file=${o.file}` in `grantCommand`, breaking checkouts whose path contains spaces and exposing shell metacharacters — done
  - TASK 21: Failure Path `handoff = owner` reply line omits `STOP`/manager hand-back after `grantCommand` on allow, and `workflows fail` leaves `EXIT_NO_STATUS` (3) undeclared so `bkit-ship.md` falls through to `Lock removal failed` and `dev` flush — done
  - TASK 22: Absolute local filesystem paths (including OS username and checkout directory name) leak into emitted `grantCommand` and owner `question` text — done
  - TASK 23: `isManagedRun` fails open on symlinked manage directories and throws unhandled filesystem errors on unreadable or concurrently removed manage entries instead of failing closed like `guardManaged` — done
  - TASK 24: Malformed `outcome.unsticks` row in `.bkit/stats.jsonl` or harvested consumer ledgers throws an unhandled `TypeError` and aborts `bkit stats` / `runAnalysis` — done
- Group 6: Challenge round 2 findings — done
  - TASK 25: Managed `/bkit-ship` Failure Path invoked from the main checkout ignores `.worktrees/{FID}/.../status.jsonl`, silently bypassing the `maxEscalate` hand-off gate and tearing down the lock, session folder, and worktree — done
  - TASK 26: `grantCommand` emitted by `workflows fail` in worktree runs (and `counters escalate` from subdirectories) formats `--file` relative to `checkoutRoot(tree)` instead of the caller's `ctx.cwd`, causing `bkit counters grant` to fail (`EXIT_NO_STATUS`) or target the wrong `status.jsonl` — done
  - TASK 27: Managed-run `workflows fail` skips `scrubFailureFiles` on exit 8, 17, and 3, leaving unscrubbed credentials and local paths in tracked `{workflow}-error.md` and `{workflow}-stderr.md` files that are committed and pushed under `[skip ci]` after unstick and close — done
  - TASK 28: `bkit status row` accepts `--type=allowance-granted`, allowing any caller (or a prompt-injected or mistaken agent, even in headless CI) to append `allowance-granted` rows directly and bypass `bkit counters grant`'s owner-only `maxEscalate` authorization — done
  - TASK 29: Non-transitive sort comparators in `activeRunStatusRows`, `managerUnstickEpisodes`, and `tsCompare` leave out-of-order `merge=union` rows unsorted whenever any row lacks `at` or carries an unparseable timestamp, bypassing `continuedByOwnerEscalate` and inverting unstick transitions — done
- Group 7: Challenge round 2 findings — done
  - TASK 30: Same-second prior-run rows leak across `workflow-started` boundaries in `activeRunStatusRows`, and `closeWorkflow` / `summaryVerb` still choose `workflow-started` via lexicographic `lastOfType`, leaking prior-run unsticks into Run 2 — done
  - TASK 31: `continuedByOwnerEscalate` slices `run` at `lastOwnerAnswer`, ignoring any subsequent non-escalate `owner-pause` (unanswered or answered by `by: "manager"`) so a stale ungranted escalate answer still authorizes `counters grant` — done
  - TASK 32: `grantCommandFilePath` and `workflows fail` leak full absolute local checkout paths (OS username and checkout directory name) into `grantCommand` and owner `question` across linked worktrees or when `.worktrees/{fid}` exists while `status.jsonl` lives in the main checkout — done
  - TASK 33: `continuedByOwnerEscalate` authorizes escalate allowance grants from stale `owner-answer` rows after the owner chose Stop (`workflow-failed`) or after a later non-escalate `owner-pause` superseded the escalate wait — done
- Group 8: Planned tests the build took over — open
  - TASK 34: Take over `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation` from TASK 4 — open
- Group 9: Planned tests the build took over — this group
  - TASK 35: Take over `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` from TASK 30 — open

## The work

<!-- bkit:task 35 start -->

- [ ] **TASK 35:** Take over `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` from TASK 30
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 7 changed the recorded planned test from TASK 30 at blob 6547caf510642cec8ccbddf5b56dab5da483f794

<!-- bkit:task 35 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit workflows start` freezes valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits["<workflow>.escalate"]` and omits it when absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "manager"`) in a managed run while episodes remain, while keeping unmanaged runs and pre-lock managed failures unchanged | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` stops before Failure Path (exit 8, `handoff: "owner"`, question + `grantCommand`) at cap when `ask` is true | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` enters normal Failure Path when `--escalate-declined` is passed or when cap is used up with `ask: false` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows fail` exits 17 loudly in a managed run when `escalate` setting is missing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `bkit workflows close` writes sanitized `outcome.unsticks` with distinct episodes and effort/model transitions from `status.jsonl`, omits it when none exist, and preserves it across `restateOutcome` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| workflows fail rejects path-traversal --fid before resolving worktree or escalate settings | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 25 |
| workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 26 |
| workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 30 |
| workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 32 |
| Take over workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds from TASK 30 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 35 |

### Planned tests taken over from earlier tasks

- TASK 35 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` — taken over from TASK 30; rewrite that test case so it fails until this task's code exists
