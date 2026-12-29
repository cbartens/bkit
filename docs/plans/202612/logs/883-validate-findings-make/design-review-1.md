Verdict: CONCERNS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

`docs/capabilities.md` § Register holds three rows, none for findings. A text search confirms that `challenge.ts` is the only owner of the finding contract today.

<!-- prettier-ignore -->
| Capability | What exists | Fit | Recommendation |
| --- | --- | --- | --- |
| Finding record, parser and merge (build) | `challenge.ts`: `Finding`, `parseFindings` (:192), `mergeFindings` (:258), `findingKey` (:639), `snapshotFindings` (:485). Landed through #1157 and #1177. Called from `steps.ts:1704-1725` and `summary-findings.ts`. Covered by `challenge.test.ts` and `challenge.integration.test.ts`. | Covers more than 80% for the build challenge. Gap: the `Confidence`, `Evidence` and `Prior` fields (more names in `META`, :114) and ids. Plan and design reports are not task blocks. | EXTEND-EXISTING, as the design says. Step 2: decision `958-audit-report-reader-in-leaf-module`. |
| Plan and design item reader | `steps.ts` `sectionLines`, `countedItems`, `LIST_ITEM`, `NONE_LINE` (:1428-1451) and `reportSection` (`challenge.ts:171`). They already count the top-level items under `## CRITICAL` for the `Failures` rule. | Item boundaries are solved. Gaps: no title rule and no per-item field line. Design reviews declare no count, so their items are unchecked today. Real items are one long bullet with a bold lead (`docs/plans/202612/logs/981-design-stop-between/plan-review-1.md`). | EXTEND-EXISTING: move these helpers into the leaf next to the build reader. The design names only "the header reader". |
| Confidence field | None. `git grep -il confidence` over the seven review prompts and `.bkit/core/engine/commands/workflow/*.ts` (tests excluded) returns nothing. #785 is open and has no code. | n/a | BUILD-CUSTOM as one more meta field (D3). |
| Accept at a Decision Pause | `acceptedLocations` (`challenge.ts:289`) feeds three readers that key on location: `mergeFindings` (:279), `inGoalCount` in `roundTrend` (:514) and `challengeResolution` (`summary-findings.ts:144-152`). Pause items are titled with a task number and location. Overflow items carry only a location (`bkit-build.md:221-224`). `decisions route` reads task numbers (`decisions.ts:1456-1465`). | Location matching exists. Gap: no decision item names a finding, so a match on `key` has nothing to read. | EXTEND-EXISTING. See CRITICAL item 3. |
| Carry-over across rounds, and findings that came back | The `challengeFindings` snapshot on `build-challenge` step rows. `steps finish` writes it, not the merge. `roundTrend` (:522) reads it. `mergedTasks` and the `**Round:**` stamps (:643-673) already reopen an open task with the same `key`, print it as `reopened`, and add a new task when the earlier fix did not hold. | The same-key reopen already signals a finding that came back, and the design does not mention it. `roundTrend` limits itself to the active run with `activeRunStart` + `runStatusRows`. The new ids need the same limit. | EXTEND-EXISTING. |
| Round-2 diff | `bkit context diff --base` (`context.ts:1506-1580`). Every `step-done` row carries `parentSha` (`steps.ts:880-893`). | Covers the diff of changed files. `--reset-log` still applies, because it resets the clamp log, so `--base` is added to it rather than replacing it. Widened files are a list of paths, not diff. | USE-AS-IS. |
| Reproduction run | `bkit:test:file` runs one test file. It is an optional consumer script (`.bkit/core/.bkit/workflows.md:1788`). `bkit tests run --gate` runs a whole declared gate (`tests.ts:2848`). `build-tests-red` rows carry `tests[].task` and `state` (`tests.ts:3635-3677`). Debug has the `bkit-debug-failure-reproduce` subagent with a `Reproduced:` header. | The runners cover the need. The debug reproducer is a subagent, which Q9 rules out. | USE-AS-IS for the runners. Name `bkit:test:file` for a single existing test. |
| Recording one check | `bkit status row --type` (`commands/workflow/status.ts:1079-1139`) checks only that the type is kebab-case and does not check fields per type. `ENGINE_ROW_TYPES` (`ledgers/status.ts:522`) refuses engine-written types and points to their verb. `decisions record` holds owner answers. | No candidate validates an id, a result set and the evidence. The existing pattern for a row that routes is its own verb plus an `ENGINE_ROW_TYPES` entry. | BUILD-CUSTOM verb, registered by extending `ENGINE_ROW_TYPES`. The design's reason for NEW is missing validation, a real gap and not a fresh-start reason, so no reuse caveat applies. |
| Open findings and the round-2 scope for three steps | The output of `challenge merge` (build only, this round only). `context brief --next` (task-group briefs). | Neither covers all three steps. | BUILD-CUSTOM `review open`, as designed. |
| Owner item after the safe checks, and the headless case | The `UNPROVEN` pause at Step 15 sub-step 1 (`bkit-build.md:1256-1262`). It is asked once, after Step 12 and before the summary. A headless run takes `Accept (assumed)`, and ship asks the owner to confirm. | Same timing and same headless shape as Q2 and Risks question 1 option B. | EXTEND-EXISTING. The design cites #1177's assumed decision and not this pause. |
| Rejected and unsettled lists the owner sees | `summary-findings.ts` `challengeResolution`. | Covers the need. | EXTEND-EXISTING. |
| Design `CRITICAL` items settled by running code | Design Step 7 Spike (`bkit-design.md:449-466`), routed by `Spike: true`. | Overlaps the orchestrator check for design items. | Name how the two relate (OPTIONAL). |

**Ecosystem:**

- **Findings across runs:** SARIF 2.1.0 (OASIS) gives a result's `baselineState` one of "new", "unchanged", "updated" and "absent". It gives a suppression's `status` one of "accepted", "underReview" and "rejected", plus a `justification`. That is the same split as the design's `match` and its `confirmed`, `rejected` and `accepted` with a reason. Recommendation: ADAPT the vocabulary at most. Do not adopt the JSON format: reports stay Markdown, and no consumer step reads SARIF.
- **Validation practice:** Refute-or-Promote (arXiv 2604.19049, April 2026) says a false finding "was killed only by a single empirical test, motivating the mandatory empirical gate". That supports reproducing a finding first (D10). Sifting the Noise (arXiv 2601.22952) warns that "aggressive FP reduction can come at the cost of suppressing true vulnerabilities". That supports still building unsettled High and Critical findings (D10).
- **Parsing:** A search found no built-in Markdown parser in Node.js core. Adding markdown-it or micromark would make one of them the second runtime dependency, next to `cross-spawn`. The in-repo line readers are enough.

## Stack Feasibility

The design can be built on the approved stack: Node.js >=24 (`package.json` `engines`, `.nvmrc` 24), TypeScript and Vitest, with no new dependency. `dependencies` holds only `cross-spawn`. Every engine piece maps onto an existing primitive: status-row appends (`appendLine`), `git diff --name-only` through `git` / `runGit` in `lib.ts`, `parentSha` on step rows, `activeRunStart` / `runStatusRows` and `parsePlanBlocks`. It works under these constraints:

- **Word ceilings:** `scripts/gate/bkit-text-ceiling.json` sets one ceiling per folder: prompts 83543, workflows 56288. `node scripts/gate/bkit-text-ceiling.mjs check` prints both folders at their ceiling today, so there is no slack. Only the owner can raise a ceiling, at a terminal. Agents are hard-denied (`.bkit/core/hooks/guardrails-deny.js:62-68`). The unit tier and `bkit:gate:changed` run the check (`docs/testing.md:726`). The design keeps the prompts word-neutral but says nothing about the three workflows it grows (CRITICAL item 1).
- **Import cycles:** Cycles exist already: `steps.ts` → `challenge.ts` → `tests.ts` / `context.ts` / `workflows.ts` → `steps.ts`. The leaf removes two edges into `challenge.ts`. The leaf also needs `plan-blocks.ts` (`parsePlanBlocks`, `TASK_HEAD`, `nextFence`), which imports only `node:path`. That is safe, but the design's boundary lists only `lib`, `shared/text` and Node. `decisionItems` (`open-decision.ts`) pulls in `ledgers/status` and `runtime`, so accept reading should stay outside the leaf.
- **Snapshot writer:** `steps finish` writes `challengeFindings` (`steps.ts:1704-1725`) before `challenge merge` runs. It catches parse errors and stores `null`. The merge has no `--file` flag and writes no status row (CRITICAL item 2).
- **Plan and design items:** Today each item is one long bullet. A `**Confidence:**` or `**Evidence:**` line has to be an indented sub-line. `countedItems` skips indented lines, so the `Failures` counts stay correct.
- **New route:** `validate` is a new `MERGE_ROUTE` value. Step 11 sub-step 6 (`bkit-build.md:1114-1121`) sends any unknown route to the Failure Path, so the engine change and the workflow change must ship in the same release. `bkit-build.md` is the only consumer.
- **Plan round 2:** A `FAIL` in round 2 goes to the Failure Path in Step 5 sub-step 4 (`bkit-plan.md:387-390`), before any check placed "before the update step" can run.
- **Hosts and repo shape:** The change is engine code plus Markdown and uses no host-specific feature. bkit is a single package (`docs/technology.md` § Not used), so monorepo fit does not apply.

## Library / API Evaluation

<!-- prettier-ignore -->
| Library or API | Maturity | Footprint | Types | License | Verdict |
| --- | --- | --- | --- | --- | --- |
| Node.js built-ins (`node:fs`, `node:path`, `node:crypto`; git through `lib.ts` `git` / `runGit`) | Pinned at 24 by `.nvmrc`; `engines` `>=24` | Nothing added | Node type definitions, already in use | Node runtime, unchanged | USE-AS-IS |
| bkit engine modules (`challenge.ts`, `steps.ts`, `plan-blocks.ts`, `context.ts`, `ledgers/status.ts`, `summary-findings.ts`) | In production, covered by unit and integration tests | One leaf module and one command module added; `dist/` grows with them | Strict TypeScript | MIT (`package.json`) | EXTEND |
| `cross-spawn` 7.1.2 (the only runtime dependency) | Unchanged | Unchanged | n/a | Not re-checked; untouched | Not touched |
| SARIF 2.1.0 (OASIS) | Standard; GitHub code scanning reads it | None: words only | JSON schema | OASIS standard | ADAPT the vocabulary at most |
| markdown-it, micromark | Widely used npm parsers | Would become the second runtime dependency | n/a | Not checked: not recommended | Not needed: the in-repo line readers cover the format |

## Integration Risk

**Systems touched:**

- **Engine:** `challenge.ts`, `steps.ts`, `summary-findings.ts`, the new leaf and the `review` command, `commands/registry.ts`, `ledgers/status.ts` (`ENGINE_ROW_TYPES`). `decisions.ts` / `open-decision.ts` change too, if decision items gain finding ids. `pnpm build` and `dist/` go in the same commit.
- **Prompts and workflows:** Seven review prompts, two update prompts and three workflows, plus shared clauses through `.bkit/instructions.md` and `pnpm instructions:sync`.
- **Docs that already describe this contract:** `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md` and `docs/data-schema.md` (each names `challengeFindings` or the challenge rows), plus `.bkit/core/.bkit/prompts.md` (`Index updates`). `docs/capabilities.md` needs `pnpm bkit:graph:refresh` for the new modules. `CHANGELOG.md` gets an entry, and the host mirrors are refreshed with `bkit upgrade`.

**Blast radius:** Every consumer's build challenge, plan review and design review, which are the three most-run review steps. These are the ways it fails:

- **Parser refusals:** A stricter reader that refuses reports which pass today sends `steps finish` into its re-ask and report-repair path, or `challenge merge` to exit 22, then the Failure Path.
- **Route before workflow:** A `validate` route from the engine before the workflow knows it sends the run to the Failure Path (Step 11 sub-step 6).
- **Half-done accept by key:** If accepts key on `key` in the merge only, the summary and the trend still drop every finding at an accepted location (CRITICAL item 3).
- **Id collisions across runs:** Ids and check rows that are not limited to the active run collide when a feature has a second build run. A second check is then refused, or an old check settles a new finding (CRITICAL item 4).
- **Word ceiling:** The text ceiling fails in the build's gate (CRITICAL item 1).

**In-flight runs:** `snapshotFindings` ignores unknown keys and rejects only a bad `severity` or `goal`, so old entries read without a migration (`bkit migrations`). A run whose round 1 ran before the upgrade has no ids, so its round 2 can match only by text. That is acceptable.

**Necessity:** Every design part serves a Success Criteria row (SC1 to SC5) or is a safeguard (D18 and the refusals of out-of-set values). No part guards an unreachable case, so no necessity caveat applies.

**Repo shape:** bkit is a single package and not a monorepo.

## PoC Approach

Throwaway code under the spike folder, run against copies of real files:

1. Copy `parseFindings`, `mergeFindings`, `findingKey`, `sectionLines` and `countedItems` into one leaf file. Add `Confidence`, `Evidence` and `Prior` to `META`. Add an item reader for `## CRITICAL` and `## OPTIONAL` (title = the bold lead; field lines indented). Assign ids before the accept filter.
2. Run the item reader over every committed plan-review, scope-check and design-review report, and the build reader over every `build-challenge-*.md`. Count refusals, empty titles and duplicate keys. Pass = no refusal on a report that passes `steps finish` today.
3. In a temp git repo, write a status file holding two build runs' `build-challenge` rows, one `finding-check` row and one `build-tests-red` row. Derive each finding's status for the active run only, and the stale-evidence widening through `git diff --name-only`.
4. Give a key-based accept reader a decision file with an overflow item and a task item. Confirm that a second finding at the same line survives in the merge, the trend and the summary.
5. Draft the three workflow edits and count their words against the ceiling record.

## Unknowns & Blockers

- **Reader against the existing reports (needs code run):** Whether one item reader extracts a stable title and the field lines from the committed plan-review, scope-check and design-review reports without refusing any that pass today. Their items are free-text bullets, with a bold lead in most of them. PoC step 2.
- **Run scope of ids and check rows (needs code run):** Whether ids and check rows limited to the active build run (the `roundTrend` helpers) give the same ids on resume, and never match an earlier run's `finding-check` row. PoC step 3.
- **Accept by finding (needs code run):** Whether decision items can name a finding id, the overflow items included, and keep working with `decisions route` / `decisions check` and with the `Accept (assumed)` confirmation in ship. PoC step 4.
- **Workflow word budget (needs a draft and a count):** Whether the edits to `bkit-build.md`, `bkit-plan.md` and `bkit-design.md` fit through cuts in the same folder, or need an owner-approved raise. PoC step 5.
- **Reviewer compliance (needs a live review run):** Whether the current models write `**Confidence:**`, `**Evidence:**` and `**Prior:**` where the reader looks. D4 limits the harm of a missing confidence. Nothing limits a missing `Prior`, so the came-back count undercounts.
- **Consumer reproduction (varies per consumer):** `bkit:test:file` is optional and not seeded. Where it is undeclared, the orchestrator's check falls back to a read-only command, and a finding reachable only through a test stays unsettled.

## Verdict Reasoning

`CONCERNS`. The design can be built on the approved stack with no new dependency, and its reuse is strong: the finding contract, the round snapshot, the diff base, the runners and the summary all exist and are extended, not copied. Its two NEW parts (the `review check` and `review open` verbs) fill real gaps that no candidate covers. The PoC fits in under 200 words, and every part serves a Success Criteria row.

Four addressable caveats remain, and none is a FAIL condition:

- **Word ceiling:** The workflows folder has no word room. Decided by `Decision order` step 3, with the goal `Runs finish unattended` weighing it.
- **Snapshot writer:** The design names the wrong writer for the snapshot and stores a status that goes stale. Decided by step 3.
- **Accept by key:** The change misses two of the three readers that match on location, and decision items carry no finding identity. Decided by step 1, because SC2 would fail.
- **Run scope:** Ids and check rows are not limited to the active run. Decided by step 1.

`Spike` is true, because the reader-against-reports, run-scope and accept-by-finding unknowns can be settled only by running code.

## CRITICAL

- **The workflows folder has no word room, and the design plans none.** `pnpm bkit:text:ceiling check` prints workflows 56288 against a ceiling of 56288, and prompts 83543 against 83543. Only the owner can raise a ceiling, at a terminal, and agents are hard-denied (`.bkit/core/hooks/guardrails-deny.js:62-68`, `docs/testing.md:726`). The design keeps the seven review prompts word-neutral, but adds a `validate` route, a round-2 brief and scope, an owner item, and check steps to `bkit-build.md`, `bkit-plan.md` and `bkit-design.md` with no matching cut. The build's changed-file gate then fails and the run stops for the owner (`Runs finish unattended`). Fix: state that the workflow edits are word-neutral within `.bkit/core/workflows/` and where the words are cut, or add an owner question to raise the workflows ceiling. Decided by `Decision order` step 3 (`scripts/gate/bkit-text-ceiling.json`).
- **`steps finish` writes the snapshot, not the merge, and a stored `status` goes stale.** Components / Flows step 1 says `bkit challenge merge` "writes the snapshot". In fact `steps finish` writes `challengeFindings` (`steps.ts:1704-1725`) before the merge runs, and stores `null` when a report fails to parse. `challenge merge` has no `--file` flag and writes no status row (`challenge.ts:759-988`). The snapshot entry also carries `status`, which the next `finding-check` row, a red `build-tests-red` entry or an `Accept` answer changes. Fix: put id assignment and the snapshot in `steps finish`. Have the merge derive the same ids from the same reports before the accept filter. Derive `status` on read from the snapshot plus those rows, never store it (decision `58-workflow-attempt-counters-derived-from-status-jsonl-not-stored`). Decided by step 3.
- **Accepting by `key` (D8) needs more than the merge's accept set.** Three readers match on location: `mergeFindings` (`challenge.ts:279`), `inGoalCount` in `roundTrend` (`challenge.ts:514`) and `challengeResolution` (`summary-findings.ts:144-152`). A decision item names a task number and a location, and an overflow item names only a location (`bkit-build.md:221-224`). Nothing in the decision file names a key. `decisions route` reads task numbers (`decisions.ts:1456-1465`). Changing only `acceptedLocations` leaves the summary reporting the other finding at that line as an "accepted limitation" and the trend dropping it, so Success Criterion 2 fails. Fix: define how a pause item names its finding (the id in the item title, overflow items included), and list all three readers plus the item-writing text in Step 11 and the Decision Pause as components. Decided by step 1 (incorrect against SC2).
- **Ids and check rows need the active run as their scope.** `{S}{round}-{n}` restarts at `C1-1` in every build run, and a run with the same feature id appends to the same `status.jsonl` (for example after `/bkit-debug`). "One check per finding per round" then refuses the new run's check, or an earlier run's `rejected` row settles a new finding and leaves it out of the build. Fix: read snapshots, check rows and `build-tests-red` rows only from the active run, as `roundTrend` does with `activeRunStart` and `runStatusRows` (`challenge.ts:531-542`). Decided by step 1 (a lost finding breaks SC2; a refused check stops the run).

## OPTIONAL

- **Name the `UNPROVEN` pause as the template for the owner item after round 2.** Step 15 sub-step 1 (`bkit-build.md:1256-1262`) already asks once, after Step 12's checks and before the summary. Headless, it takes `Accept (assumed)`, and ship asks the owner to confirm. Q2's timing and Risks question 1 option B match this existing pause (`Decision order` step 2), so the design can reuse its shape instead of a new kind.
- **Give `review open` an `--artifact` flag.** Reviewers read files and get no command output, so the open list and the widened file paths need a file, the way `context diff --artifact` writes one. Otherwise the orchestrator copies printed JSON into a file by hand (`Engine over agents`).
- **Reuse the existing item helpers in the leaf.** Move `sectionLines`, `countedItems`, `LIST_ITEM` and `NONE_LINE` (`steps.ts:1428-1451`) beside `reportSection`. State the title rule (the bold lead, else the first sentence). State that field lines are indented sub-lines, so the `Failures` counts stay unchanged.
- **Correct the leaf's import list.** It must import `plan-blocks.ts`, which imports only `node:path`. Keep reading decision files (`decisionItems`, `open-decision.ts`) in `challenge.ts`, because that module pulls in `ledgers/status` and `runtime`.
- **Make D19 agree with the key.** `findingKey` includes severity, so a `CRITICAL` and a `HIGH` with the same location and title stay two findings. No merge "keeps the worse severity" as D19 and its Key Edge Case say. Nothing is lost, but the text describes a merge the key does not do.
- **Use the existing same-key signal for came back.** `mergedTasks` already reopens an open task with the same `key` and prints it as `reopened`, and it adds a new task when the earlier task is done ("the fix did not hold", `challenge.ts:874-894`). An exact-key match is stronger evidence than `matchedByText`. Say how `match` treats it.
- **Name `bkit:test:file` for reproducing with one existing test.** `bkit tests run` runs a whole declared gate (`tests.ts:2848-2850`). Where `bkit:test:file` is undeclared, fall back to a read-only command.
- **Keep `challenge gate` sizing the whole run's diff in round 2.** If round 2 runs a different reviewer set, `roundTrend` returns `unknown` (`challenge.ts:551-554`).
- **Keep `--reset-log` on the round-2 `context diff`.** Add `--base` next to it; D15's "instead of `--reset-log`" wording would skip the clamp-log reset.
- **Route a duplicate `review check` as already recorded.** A resume after a lost reply re-runs the check. A refusal that the workflow sends to the Failure Path stops an honest run.
- **Register `finding-check` in `ENGINE_ROW_TYPES`.** Then `status row --type=finding-check` is refused with a pointer to the verb (`commands/workflow/status.ts:1114-1118`), the existing pattern for rows that route.
- **Place the plan check before Step 5's route, or say it cannot lift a FAIL.** In round 2 a `FAIL` goes to the Failure Path (`bkit-plan.md:389`) before a check "before the update step" runs. A disproved `CRITICAL` item then cannot change the outcome.
- **Relate the design check to the Spike step.** A `possible` design `CRITICAL` item that needs code to settle is what `Spike: true` and `@bkit-design-spike` already handle (`bkit-design.md:449-466`). Say which one runs, so design does not get two mechanisms.
- **Use SARIF's words where they fit.** SARIF 2.1.0 uses `new` / `unchanged` / `updated` / `absent` for a result against a baseline, and `accepted` / `underReview` / `rejected` plus a `justification` for a suppression. Using these words where they fit costs nothing. Adopting the format is not recommended.

## OUT OF SCOPE

- **A new runtime dependency or a SARIF writer:** Consumers who want SARIF output for #956 (Semgrep) or #882 (visual audit) can build it later on the shared reader.
- **Seeding or advising `bkit:test:file` in consumer repos:** Existing advisories handle it (`test-file-script-missing`). It is not part of this design.
- **Merging the two near-identical location matchers in `summary-findings.ts` and `challenge.ts` beyond what accepting by key needs:** A clean-up for a later change.
