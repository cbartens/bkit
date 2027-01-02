# Count every owner wait as owner wait, not idle Implementation Plan

## Context

Issue [#1334](https://github.com/cbartens/bkit/issues/1334): owner wait is measured only from `owner-pause` to `owner-answer`, so a wait answered through `bkit decisions apply` (a `decision-answer` row), or a question the manager relays with no `owner-pause` row, is counted as idle.
`ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts` is the one place that opens and closes a wait.

## Narrative

Time a build spends waiting on the owner is counted as idle instead of as owner wait whenever the wait does not end in a hand-written `owner-answer` row. This issue closes the wait on the answer rows the engine already writes, and has the manager record a wait when it puts a worker's question to the owner.

## Success Criteria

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
| counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| each manage file that opens an owner wait names the row that ends it | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |
| a manager answer to one question keeps the stop open until the owner answers the rest of the same file | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 5 |
| a repeated escalate grant does not tell the agent to ask the owner again | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 6 |
| a headless escalate grant refusal names no rows to record | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 6 |
| counters escalate and a refused escalate grant name the stop route beside the grant | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 7 |

## Out of Scope

- The wait on the host's Allow prompt, which #1358 removes.
- Recomputing past runs.

## Breaking Changes & Naming Review

None. No row type or field is added or renamed.

**Sensitive-file changes:**

- `.claude/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.cursor/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.opencode/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.agents/skills/manage/SKILL.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.agents/plugins/bkit/skills/manage/SKILL.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Assumed [check this first]: the manager writes the row for a relayed question, with the existing `bkit status row` command** (`Decision order` step 5, fewest moving parts). The `Engine over agents` goal would favour the engine writing it, but no `bkit` command runs when the manager asks the owner in chat, so the engine has nothing to act on. A new command only for this would add a part without removing the instruction.
- **Assumed: rows already in `.bkit/stats.jsonl` stay as recorded.** Only later runs are measured the new way.
- If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) lands first, TASK 2 edits the source file that issue creates instead of the five files.
- **Limit:** the manager cannot write into the log of a build that runs in the cloud. There, only the pause row that the build writes itself counts.

## Alternative Approaches & Recommendations

- **Smallest approach (not taken):** the count alone, without the manager instruction. It leaves out the manager's row, and gives up the wait on a relayed question with no pause row (the #688 case), which stays counted as idle. The plan takes both pieces of work, because the third `Success Criteria` row needs the instruction.
  - How it was found (suggestion, verbatim): "The idle-gap first pass for #1332 on 2026-12-21: the long idle gaps of #985 and #688 coincided with the manager telling the owner the builds were waiting on him, yet their rows recorded almost no owner wait."
  - Owner choice (suggestion, verbatim): "Answered: A) Accept both tasks, by owner, 2026-12-29 23:05 UTC"
  - The option chosen (suggestion, verbatim): "A) Accept both tasks, with the one added instruction in the five `manage` files. If the plan that the build writes goes beyond this, I ask you again."
- **A new `bkit` command that writes the pause row (rejected):** it would add a part without removing the instruction. Deciding step: `Decision order` 5.
- **Added after the plan review:** the manager decided on 2026-12-29 that this build also corrects the wording of two comments and one report note in `scripts/harvest/bkit-harvest.mjs`, which name only `owner-answer` as the end of a stop. TASK 1 holds that change. The manager also approved the same correction of one sentence in `docs/observability.md` (`:435`), under the rule `Keep current`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None |
| Security | `docs/security.md` | no — no authentication, input, secret, PII or untrusted-content change; the approval rule for the `manage` files is `.agents/rules.md` § Sensitive files | `docs/security.md` § Untrusted Content & Prompt Injection | covered | None |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Test first | covered | None |
| Earlier decisions | `docs/decisions.jsonl` | yes | key `952-shared-time-split-leaf-and-test-span-row` | covered | `time-split.ts` stays a leaf with no imports. |
| Lessons | `docs/knowledge.jsonl` | yes | key `mark-rows-copies-must-stay-in-parity` | covered | `decision-answer` is already in `MARK_ROWS`, so no change to it. |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — no logging change | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Noise | `docs/noise.md` | no — no signal change | none | none | None |
| Setup | `docs/setup.md` | no — no local setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| End an owner wait on the answer row the engine writes | `.bkit/core/engine/commands/workflow/time-split.ts` | `grep -rn "ownerStops\|ownerWaitSpans" .bkit/core/engine scripts`, `grep -rn "\"decision-answer\"" .bkit/core/engine`, `grep -rn "isAutomaticStop" .bkit/core/engine`, `docs/capabilities.md` (`time-split`); built-in: none for JSONL row pairing; current practice: close the interval at the first closing event | `ownerStops` — pairs the rows, closes only on `owner-answer`; `ownerWaitSpans`, `run-facts.ts` and `bkit-harvest.mjs` all go through it; `isAutomaticStop` in `open-decision.ts` — matches only a worker's `Stop` row, which the `by` filter already leaves out | EXTEND | `ownerStops` also closes on a `decision-answer` by the owner or manager whose `why` is not `rerun`. |
| Record the wait when the manager relays a worker's question | `.claude/commands/manage.md` | `git grep -l "Ask in rounds" -- ':!docs'`, `grep -rn "owner-pause" .bkit/core`; built-in: the `bkit status row` verb (`.bkit/core/.bkit/cli.md`); current practice: workflows write `owner-pause` with that verb before asking | `bkit status row --type=owner-pause` — writes the row; step **Ask in rounds** in the five `manage` files — asks the owner and records no wait; no source for these files under `.bkit/core` | EXTEND | The same one instruction in step **Ask in rounds** of all five `manage` files. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Count every owner wait

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Close an owner wait on the answer row the engine writes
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

- [x] **TASK 2:** Have the manager record the wait when it relays a worker's question: in the step **Ask in rounds**, before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`
  - **UPDATE:** `.claude/commands/manage.md`: add the instruction
  - **UPDATE:** `.cursor/commands/manage.md`: the same instruction
  - **UPDATE:** `.opencode/commands/manage.md`: the same instruction
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same instruction
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same instruction
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all five files carry the same instruction, word for word as listed under `Sensitive-file changes`, and it is the only change in each (every other line stays, including the one #1367 removes). A scratch run with a relayed question, on a throwaway `status.jsonl` under `tmp/` and never a real run's log, shows the wait in its owner stops: the row written with that command and then a `decision-answer` with `by: owner` give one closed stop.
  - **TEST FIRST:** n/a — wording only an agent reads

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** The owner allows another unstick attempt, and the engine refuses the grant because the manager recorded the wait with `reason=decision`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1511` · **Round:** 1
  - **DONE WHEN:** at the cap with `route: ask-owner`, `bkit counters escalate` tells the manager to record `owner-pause` with `reason=escalate` before asking and `owner-answer` with `by=owner` after the reply, as the `workflows fail` message at `workflows.ts:859` does. A grant refused with `owner-answer-required` names the same two rows. The owner-only check in `continuedByOwnerEscalate` stays as strict as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs` fails on output that names neither row

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** The manager opens a wait for a relayed question that has no decision file, nothing closes it, and the wait stays idle or swallows the hours of work that follow
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.claude/commands/manage.md:212` · **Round:** 1
  - **DONE WHEN:** a relayed question with no decision file gives one closed stop that ends at the owner's reply. Each of the five `manage` files (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`) gains exactly one more line, word for word the same in all five, directly below the `owner-pause` line of step **Ask in rounds**: "As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`." The owner approved these five edits (`build-decision-1-3.md` Q2). The two lines are the only changes of this branch in each file. A scratch run on a throwaway `status.jsonl` under `tmp/`, with the row of each line written by that command, gives one closed stop.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `each manage file that opens an owner wait names the row that ends it` fails on five files with `--type=owner-pause` and no `owner-answer`

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** A pause holds three questions, the manager answers the first after 24 seconds, and the owner's 52 minutes on the other two are counted as idle — accepted by owner
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/time-split.ts:179` · **Round:** 1
  - **DONE WHEN:** a manager answer to one question does not end the wait while the owner still owes an answer in the same decision file, and a pause that the manager answers in full still ends at the manager's answer. No agent can settle this, because the recorded owner decision `1334-owner-wait-count-plan-approved` says that a wait ends at the first saved answer of the owner or the manager. The owner decides whether that also holds for a pause with several questions.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `a manager answer to one question keeps the stop open until the owner answers the rest of the same file` fails on the stop ending at the manager's row
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `a manager answer to one question keeps the stop open until the owner answers the rest of the same file` — TEST EXCEPTION: the test checks behaviour I decided against with Q53 A (owner, 2026-12-30)

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** The owner has already allowed another unstick attempt, the grant command runs a second time, and the engine now tells the agent to ask the owner the same question again
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1460` · **Round:** 2
  - **DONE WHEN:** the refused grant names the two rows only when recording them can unlock it: the counter is at its limit and the run is not headless. A repeat of a grant that already succeeded says that the allowance is in place and asks for nothing. The planned test of TASK 3 still passes, and the owner-only check in `continuedByOwnerEscalate` stays as strict as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a repeated escalate grant does not tell the agent to ask the owner again` fails on the second run's output naming `owner-pause`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a headless escalate grant refusal names no rows to record` fails on output naming `owner-pause` although both rows are in the log

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** The owner answers "Stop" to the unstick question, the new `counters escalate` message still says to run the grant after the reply, and the engine gives another allowance the owner refused
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1522` · **Round:** 2
  - **DONE WHEN:** both messages say to run the grant only when the owner allows another attempt, and to re-run `bkit workflows fail` with `--escalate-declined` when the owner stops. They still name `owner-pause` with `reason=escalate` and `owner-answer` with `by=owner`. The check in `continuedByOwnerEscalate` is not loosened, and `dist/commands/workflow/counters.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate and a refused escalate grant name the stop route beside the grant` fails on both outputs lacking `--escalate-declined`

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->
