# Brief: group 1 — Count every owner wait

Plan: Count every owner wait as owner wait, not idle Implementation Plan

## Why and what

### Context

Issue [#1334](https://github.com/cbartens/bkit/issues/1334): owner wait is measured only from `owner-pause` to `owner-answer`, so a wait answered through `bkit decisions apply` (a `decision-answer` row), or a question the manager relays with no `owner-pause` row, is counted as idle.
`ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts` is the one place that opens and closes a wait.

### Narrative

Time a build spends waiting on the owner is counted as idle instead of as owner wait whenever the wait does not end in a hand-written `owner-answer` row. This issue closes the wait on the answer rows the engine already writes, and has the manager record a wait when it puts a worker's question to the owner.

### Success Criteria

- An open `owner-pause` ends at the first later `decision-answer` with `by: owner`, or at an `owner-answer`, whichever comes first.
- The two unclosed waits of the #985 build measure 106.3 min and 664.1 min.
- When the manager puts a question to the owner that holds a worker, the worker's `status.jsonl` has an `owner-pause` row before the question is asked.
- A run whose pauses are answered only by `owner-answer` rows measures the same as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A `decision-answer` and then an `owner-answer` follow one pause | The first of them closes it. In the #985 log this ends the 19 Dec wait about 20 seconds earlier than today |
| Several `decision-answer` rows answer one pause | The first one closes it; the rest change nothing |
| The manager answers the pause (`by: manager`) | The wait ends there, as an `owner-answer` with `by: manager` already does |
| A `decision-answer` with `by: worker` | Does not close the pause: nobody answered it |
| A `decision-answer` with `why: rerun` | Does not close the pause: the engine writes it for an automatic re-run, `by: owner` included |
| A `decision-answer` with no pause open | Ignored |
| The worker already wrote `owner-pause` for the relayed question | The manager writes no second row. A repeated `owner-pause` joins the open wait anyway |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| An owner `decision-answer` closes an open pause, and later ones change nothing | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 1 |
| A manager `decision-answer` closes the pause; a worker row and a `why: rerun` row do not | unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 1 |
| The harvest reports the closed wait in the run's owner stops | unit | `scripts/harvest/bkit-harvest.test.mjs` | 1 |

### Out of Scope

- The wait on the host's Allow prompt, which #1358 removes.
- Recomputing past runs.

## Where it fits

- Group 1: Count every owner wait — this group
  - TASK 1: Close an owner wait on the answer row the engine writes — open
  - TASK 2: Have the manager record the wait when it relays a worker's question: in the step **Ask in rounds**, before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause` — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Close an owner wait on the answer row the engine writes
  - **UPDATE:** `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts`: an open pause also ends at a `decision-answer` with `by` `owner` or `manager` and `why` other than `rerun`; its doc comment names both ways a stop ends
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: the two planned unit tests
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: cover a run whose pause ends in a `decision-answer`
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: only the wording of the `owner` lines in the header comment (`:96-97`), the `ownerBlock` comment (`:1457-1461`) and the report's `Owner stops` note (`:3613`), so that they name both ways a wait ends
  - **UPDATE:** `scripts/harvest/fixtures/five-hosts-stats.md`: the expected report follows the new `Owner stops` note, and nothing else in it changes
  - **UPDATE:** `docs/observability.md`: only the `Owner waits` sentence (`:435`): a stop runs from an `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the line on `owner-pause` and `owner-answer` (`:440`) names the second way a wait ends
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `owner-pause` and `owner-answer` rows say the same
  - **UPDATE:** `.bkit/jsonl.md`: installed copy, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/workflows.md`: installed copy, re-rendered by the same command
  - **UPDATE:** `dist/commands/workflow/time-split.js`: rebuilt by `pnpm build`, never hand-edited
  - **READ:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: the `by` field of an answer row
  - **READ:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: the `by` and `why` fields of a recorded choice
  - **READ:** `docs/testing.md`: § Where tests live and § Test first
  - **READ:** `docs/architecture.md`: § Package boundaries and § File placement
  - **READ:** `docs/technology.md`: § Build & Output
  - **DONE WHEN:** the planned tests and the existing owner-wait tests pass; `ownerStops` on `docs/plans/202611/logs/985-install-settings-merge/status.jsonl` returns stops of 106.3 min and 664.1 min for the pauses at `2026-12-20T08:00:20Z` and `2026-12-20T11:19:15Z`. The first planned test also shows that a later `decision-answer` or `owner-answer` changes nothing and that a `decision-answer` with no open pause adds no stop; the second shows that a `by: worker` row and a `by: owner` row with `why: rerun` leave the stop open. `time-split.ts` still has no imports, no row type or field is added or renamed, and the installed copies and `dist/` match their sources.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `closes an owner pause on the first owner decision-answer` fails on the stop staying open
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `closes an owner pause on a manager decision-answer, not on a worker or rerun row` fails on the manager answer leaving the stop open
    - `scripts/harvest/bkit-harvest.test.mjs` `an owner stop ends at the decision-answer row` fails on the stop having no end

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Have the manager record the wait when it relays a worker's question: in the step **Ask in rounds**, before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`
  - **UPDATE:** `.claude/commands/manage.md`: add the instruction
  - **UPDATE:** `.cursor/commands/manage.md`: the same instruction
  - **UPDATE:** `.opencode/commands/manage.md`: the same instruction
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same instruction
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same instruction
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all five files carry the same instruction, word for word as listed under `Sensitive-file changes`, and it is the only change in each (every other line stays, including the one #1367 removes). A scratch run with a relayed question, on a throwaway `status.jsonl` under `tmp/` and never a real run's log, shows the wait in its owner stops: the row written with that command and then a `decision-answer` with `by: owner` give one closed stop.
  - **TEST FIRST:** n/a — wording only an agent reads

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| End an owner wait on the answer row the engine writes | `.bkit/core/engine/commands/workflow/time-split.ts` | `grep -rn "ownerStops\|ownerWaitSpans" .bkit/core/engine scripts`, `grep -rn "\"decision-answer\"" .bkit/core/engine`, `grep -rn "isAutomaticStop" .bkit/core/engine`, `docs/capabilities.md` (`time-split`); built-in: none for JSONL row pairing; current practice: close the interval at the first closing event | `ownerStops` — pairs the rows, closes only on `owner-answer`; `ownerWaitSpans`, `run-facts.ts` and `bkit-harvest.mjs` all go through it; `isAutomaticStop` in `open-decision.ts` — matches only a worker's `Stop` row, which the `by` filter already leaves out | EXTEND | `ownerStops` also closes on a `decision-answer` by the owner or manager whose `why` is not `rerun`. |
| Record the wait when the manager relays a worker's question | `.claude/commands/manage.md` | `git grep -l "Ask in rounds" -- ':!docs'`, `grep -rn "owner-pause" .bkit/core`; built-in: the `bkit status row` verb (`.bkit/core/.bkit/cli.md`); current practice: workflows write `owner-pause` with that verb before asking | `bkit status row --type=owner-pause` — writes the row; step **Ask in rounds** in the five `manage` files — asks the owner and records no wait; no source for these files under `.bkit/core` | EXTEND | The same one instruction in step **Ask in rounds** of all five `manage` files. |

## Deviations

Run instructions from the manager, copied word for word:

Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

Limits:

- No row type and no field is added or renamed, and rows already in `.bkit/stats.jsonl` stay as they are.
- In the five `manage` prompts add only the one instruction of TASK 2, the same text in all five. #1367 removes a different line from the same files on another branch: leave that line alone.
- The scratch run of TASK 2 uses a throwaway `status.jsonl` under `tmp/`, never the log of a real run.

Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason. A higher word limit (`pnpm bkit:text:ceiling`) is not approved: stop and report the exact old and new counts.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399).

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`.

- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.

Later messages from the manager:

Your finding on `scripts/harvest/bkit-harvest.mjs`: decided by the manager, fix it in this build. Change only the wording of the two comments (lines 96-97 and 1457-1461) and of the `Owner stops` note (line 3613), so that they name both ways a wait ends. No other change in that file. If a test asserts the old note, the test may follow it.

Your suggestion for `docs/observability.md` line 435 is approved by the manager (rule `Keep current`: docs change together with the code they describe). Change only that sentence: a stop runs from an `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first.
