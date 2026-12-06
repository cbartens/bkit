Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 7 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v1-draft.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/related-deferrals.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/related-failures.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-related-issues.md` |
| plan-review | CONCERNS | 13 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-2.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v2-reviewed.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v1-draft.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/related-deferrals.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/related-failures.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-2.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/plan-v2-reviewed.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

bkit's guards exist to stop accidents: an agent or a person doing the ordinary wrong thing by habit, a crash, a lost response. They are not there to stop an agent that is deliberately trying to get around them.

### Success Criteria

- A proxy, certificate, `GIT_*` or `NPM_CONFIG_*` key in `.bkit/.env` reaches the program that `bkit cursor`, `bkit opencode` or `bkit antigravity` starts, and `BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN` and `BKIT_ANTIGRAVITY_BIN` set in that file choose the program again.
- `bkit tips` and `bkit check` read a config file that is a symbolic link, or sits under a linked folder, exactly as they read a regular file.
- `bkit tests run` and `bkit tests base` accept a `--log`, `--artifact`, `--out` or `--file` path under a linked folder inside the checkout, and still refuse a folder where a file is expected, a file used as a folder and the checkout root.
- A complete local gate capture is read as recorded, with no hash, resolved-path, extra-file or executable-bit refusal; a capture cut short by a crash is still read as `unknown`.
- Every row under `Tasks` is removed or trimmed as written, the tests that only exercised removed code are deleted with it, and every check listed under "Keep" still passes its tests. `docs/decisions.jsonl` holds one row for the principle, and `CHANGELOG.md` and the docs named under `Tasks` describe the new behaviour.

### Process Sketch

- **WHEN** a consumer keeps `HTTPS_PROXY` and `BKIT_CURSOR_BIN` in `.bkit/.env` and runs `bkit cursor` **→ THEN** the program that key names starts with the proxy key in its environment, and a value the shell sets still wins.
- **WHEN** the consumer's report folder is a link to another disk and the build runs `bkit tests run --log=...` under it **→ THEN** the gate runs and writes its log there; **IF** the path is the checkout root, an existing folder or runs through a file **→ THEN** it is still refused.
- **WHEN** a later `tests base` or debug step reads a complete local gate capture **→ THEN** it reports the recorded verdict; **IF** a captured file is shorter than its manifest says **→ THEN** the verdict is `unknown`.
- **WHEN** ship's conflict resolver or `bkit branches sync` must leave the `.rebase-failed` marker inside the repository **→ THEN** it creates the folder and writes the file; **IF** the path resolves outside the repository **→ THEN** it is refused, and **IF** the write fails **→ THEN** the output reports the failure instead of `sentinel: null` alone.
- **WHEN** a build resumes a run started before 1 December 2026 that carries a `changedTests` record **→ THEN** the record counts as unapproved, the step stops with exit 11 and plans a takeover task.
- **WHEN** an agent runs `cd <main checkout> && git reset --hard` or `git commit -m $'don\'t' && git push --force` **→ THEN** the shell guard still refuses it; **IF** the command only exports `GIT_DIR` first **→ THEN** the guard judges the folder the command starts in.

### Concrete Example

**Setup:** A consumer's developer keeps test reports on a second disk: `reports/` in the checkout is a link to `/Volumes/scratch/reports`. Their company network needs `HTTPS_PROXY` and `NODE_EXTRA_CA_CERTS`, which they keep in the gitignored `.bkit/.env` together with `BKIT_CURSOR_BIN=/Applications/Cursor Nightly.app/Contents/MacOS/Cursor`.

**Steps:**

1. The developer runs `bkit cursor` → bkit starts Cursor Nightly, the program `BKIT_CURSOR_BIN` names, and the editor's agent reaches the network through the proxy.
2. A build runs `bkit tests run --log=reports/build-tests-1.md --artifact=reports/junit` → the gate runs, writes the log and the JUnit reports under the linked folder and records the result in `status.jsonl`.
3. The debug workflow later runs `bkit tests base --diagnose` on the same capture → it reads the capture as recorded and reports the real pass or fail, not `unknown`.
4. `bkit tips` runs while `.mcp.json` is a link into the developer's dotfiles → the Serena tip stays quiet because the linked file lists Serena.

**Outcome:** The developer sees every command work on their linked setup with no refusal and no silent drop. Each accident the guards were built for (the checkout root as a log path, a force push hidden after an ANSI-C quoted message, `cd` into the main checkout before `git reset --hard`) is still refused.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `.bkit/.env` sets a key that the shell also sets | The shell value wins, as before. |
| A tips-check config file is a link whose target is missing | Treated as absent, with no crash. |
| A report folder holds a dangling link | The `lstat` skip stays, so the reader skips it and does not crash. |
| `--log` points at the checkout root or at an existing folder | Still refused. |
| `git commit -m $'don\'t' && git push --force` | The shell guard still sees the push: `$'...'` is read as one quoted word. |
| `bash -c "git push --force origin $BRANCH"` | Still refused (kept check). |
| `cd /path/to/main && git reset --hard`, or the same with `pushd` or `git -C` | Still judged by the checkout the command acts on (kept). |
| `rm -rf .claude/hooks` or `truncate -s 0 docs/decisions.jsonl` from the repo root | Still denied as a write to a live hook file or a ledger (kept). |
| `export GIT_DIR=<repo>/.git; git reset --hard` | No longer followed: the step is judged by the folder the command starts in. |
| A run started before 1 December 2026 carries a `changedTests` record | The record counts as unapproved: the run stops with exit 11 and plans a takeover task. |
| A marker path for `.rebase-failed` resolves outside the repo, through a linked folder or a leaf link included | Still refused with usage exit 2: the check compares the real path of the nearest existing ancestor, with a leaf link followed. Inside the repo it is a plain `mkdir -p` and write. |
| A file sits where a folder of the `.rebase-failed` marker path should be, or the leaf is not a regular file | Still refused with usage exit 2 (kept accident guard). |
| A gate capture file is shorter than its manifest says | Still read as `unknown`. |
| The shell sets a key to an empty string that `.bkit/.env` also sets | The file value applies, as `loadBkitEnv` does today for an empty shell value. |
| `.bkit/.env` sets `BKIT_CURSOR_BIN` to a path that does not exist | The launcher fails with its existing "binary not found" message, naming the path. |
| The `.rebase-failed` marker cannot be written (its parent folder is read-only) | The command keeps its refusal exit code, logs one line naming the path and the error, and emits `sentinelError` (Q3). |
| `bkit steps finish --step=build-plan-tests --plan=<typo>` names a missing file | Still refused with `--plan (...) does not exist` (Q2). |
| `bkit steps done --step=build-plan-verify` inside a managed build run | Still refused: verify is recorded through `bkit steps finish` (Q1). |
| A `changedTests` field that is not a list (written with `--field changedTests=x`) | Read as no recorded change: the lock neither crashes nor treats it as approved. |
| MCP CI facts name another `head_sha`, another workflow, or jobs from another run | Still refused with `scoped gate CI provenance is missing or mismatched`. |
| A gate capture's files carry the executable bit (a file system that marks every file executable) | Read as recorded. |
| `bkit status invocation --file` names a `status.jsonl` that is a link to a file inside the checkout | An invocation is issued, and it resolves. |
| `bkit status invocation --file` names the status file through a linked alias of the checkout (`/tmp` and `/private/tmp` on macOS) | Still accepted. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — When an orchestrator records the build's verify step the wrong way during a managed build, is it still stopped?** The issue cuts "the verify refusal" of `bkit steps done`. That refusal has two halves. One refuses a verify row whose `Loosened` field is filled, which only matters to the forged-row defence being cut. The other refuses `steps done` for verify whenever a managed build run is active, which is the same ordinary slip as the 6-line refusal the issue keeps for the tests and code steps (an orchestrator using `steps done` where `steps finish` belongs). → The owner decides at Gate 1.
  - A) Cut the whole refusal, as the issue words it — fewer lines, but an orchestrator that records verify with `steps done` in a managed run goes unnoticed, while the same slip on the tests and code steps is refused.
  - B) Keep the half that stops the slip during a managed run (the `managedActiveWorkflowRows(...) !== null` test in the `build-plan-verify` branch of `steps done` in `.bkit/core/engine/commands/workflow/steps.ts`) and cut the `Loosened` half with `verifyRowLoosened` — about 4 lines stay, and the three build steps that must go through `steps finish` are refused alike.
  - Recommended: B) — it is an honest-mistake guard by the issue's own test, and it keeps the three refusals consistent.
  - Default if unanswered: the plan assumes B. If the owner wanted A, about 4 lines stay that should have gone; Task 5 removes them on request.
- **Q2 — When a step is given a plan path with a typo, is it still stopped?** The issue cuts `requireCanonicalPlanPath` in `bkit steps finish` whole. Its first lines refuse a `--plan` that does not exist or is not a file, which catches a typo. Without them a mistyped plan path reads as "no plan", and the tests step's and code steps' plan checks quietly check nothing. The rest of the function (resolved-path comparisons, "not inside the logs folder", "not a step artifact", "must match the run's plan") only defends against a crafted plan file. → The owner decides at Gate 1.
  - A) Cut the whole function — fewest lines; a typo in `--plan` goes through silently.
  - B) Keep a 6-line "does not exist / must be a file" check on `--plan` in `steps finish` and cut the resolved-path, logs-folder, artifact and run-plan comparisons with `canonicalPath` and `realpathNative`.
  - Recommended: B) — a mistyped path is the honest mistake the `Agents mean well` goal asks guards for.
  - Default if unanswered: the plan assumes B. If the owner wanted A, Task 5 drops the 6 lines and its test's "does not exist" half.
- **Q3 — When the handover marker for a failed rebase cannot be written, how does the run say so?** Today `writeSentinel` returns `false` and the command prints `sentinel: null` with no `.rebase-failed` file, which reads like "no marker needed" (#1077 review item R12). The marker is written only on paths that already exit non-zero (a refused or conflicted rebase or merge), so the run already takes its failure path; what is missing is the reason the handover file is absent. → The owner decides at Gate 1.
  - A) Keep each path's exit code, and add the reason to the output and the log: emit `sentinelError: "<path>: <error>"` next to `sentinel: null` and log one line naming the path and the error — no workflow routing changes, and the failure is visible in the step's output and log.
  - B) Exit with a new code when the marker write fails — the failure becomes a route, but `bkit-ship.md`, `bkit-build.md`, `bkit-plan.md`, `bkit-design.md`, `bkit-debug.md` and the conflict-resolve prompt all need a new route for a failure that already leads to their failure path.
  - Recommended: A) — the run already fails; the missing marker needs a reason on record, not a new route.
  - Default if unanswered: the plan assumes A. If B is wanted, Task 4 grows by the routes in five workflows.
- **Assumption — launcher:** the owner's decision ("`BKIT_*_BIN` works from `.bkit/.env` again and the silent dropping is fixed") means removing the whole filter, including `NODE_OPTIONS`, `DYLD_*`, `LD_*`, `BASH_ENV` and `ENV`. → If part of the filter must stay, it must print one line per ignored key, and Task 1 changes shape.
- **Assumption — legacy records:** in this repository one finished run holds a `changedTests` record (#1042) and no open run does; other installs were not checked. A consumer with an open run started before 1 December 2026 gets exit 11 and a takeover task. Nothing in the takeover asks a person, and it carries the earlier failing result over even when that result was `vacuous` or `missing` (#1077 review item R11). → If a consumer has such an open run, its build stops once more than it would have.
- **Assumption — wave 6 sizing:** the line counts and the keep list come from the #1012 audit. This plan re-read `verifyBoundCapture`, `readPriorDiagOutputs`, `recordDiagOutputReceipt`, `verifyProvenanceOutput`, `helperSnapshot` and the debug CI re-read in `steps.ts`. The issue's "artifact re-read in the `tests run` handler" was not found: the CI round handler in `tests.ts` only writes, and the only re-read is the 11-line `CI evidence artifact identity mismatch` block in `steps.ts`. → If a second re-read exists, Task 9's removed-string search finds it and Task 9 cuts it too.
- **Assumption — #1052 link walk size:** the issue's "about 43 places" was not reproduced. Sized from the code: two pairs of near-copies (`publishTargetProblem` / `assertSafeWriteTarget`, `checkoutRelativeForContainment` / `checkoutRelativeForOutContainment`), each with an in-checkout linked-ancestor walk of about 20 lines. → If more callers depend on the walk, the `rg` in Task 3's `DONE WHEN` finds them.
- **Assumption — the leaf check stays:** the write-target check keeps its existing leaf test "refusing to overwrite symlink or non-regular file", because the same `lstat` test is what refuses a folder where a file is expected. Only the linked-ancestor walk goes. → If the owner also wants a linked leaf file accepted, Task 3 splits the leaf test into a folder test and drops the link half.
- **Assumption — #842 payload shape:** whether the tracker MCP returns `repository`, `head_repository`, `html_url` and `run_url` in full was not checked. After Task 8 the gate no longer reads them, so the answer stops mattering. The fork check on the `gh` path (`runs.ts`, "Leave alone" row for #830 task 14) is untouched. → If the MCP payload also lacks a field the gate still reads (`id`, `head_sha`, `head_branch`, workflow path or id, job `run_id`), the MCP ship path still fails with "scoped gate CI provenance is missing or mismatched", as it does today.
- **Assumption — wave 5 line mapping:** which lines of each squash commit belong to which challenge task was matched from each task's `DONE WHEN` text, not from a per-task diff. Each cut is found by symbol name. → A line that belongs to a kept task could be cut; the kept checks' tests catch that.
- **Assumption — `loosened` row field stays:** `steps finish` keeps writing `loosened` on the verify row. It is a recorded fact, not a check, and `bkit-build.md` reads the verify output's `fields.Loosened`. Only its reader `verifyRowLoosened` goes. → If the field stopped being written, `bkit-build.md`'s read of `fields.Loosened` would go empty and the build would lose the record of a loosened verify.
- **Assumption — Success Criteria cap:** the issue has six criteria and the plan template allows five, so the issue's fifth and sixth criteria are joined word for word into the fifth bullet. → If the join were read as one criterion, the `CHANGELOG.md` and docs half could pass unchecked; Gate 3's `Docs updated` box checks it separately.
- **Assumption — word ceiling record:** Tasks 4 and 8 shrink `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md`, so `scripts/gate/bkit-text-ceiling.mjs check` fails below the ceiling until `scripts/gate/bkit-text-ceiling.json` is lowered. `pnpm bkit:text:ceiling lower` counts only staged text, and a build code step does not run `git add`, so the code step writes the record by `Edit`: each changed folder's `ceiling` becomes the on-disk total that `pnpm bkit:text:ceiling check` names in its "is below the ceiling" line, and `reason` stays as it is. That is the record `lower` writes once the same edits are staged. → If a hand-written record is not acceptable, the build orchestrator must stage the text edits and run `pnpm bkit:text:ceiling lower` before each group gate, which no build workflow step does today.
- **Assumption — review rounds:** the `Threat model` project rule (`d437ec4c5`) rates these cuts `LOW` in this build's challenge, and the build waits for #1177 to land. Not proven yet: no review has run with the rule. → If review rounds still file the cuts as `HIGH` or `MEDIUM`, that belongs on #883, and the manager's watch rule on #260 applies.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1169
```

Or, to address the reasons first: `/bkit-plan #1169`
