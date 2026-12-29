Verdict: FAIL

<!-- verdict:end -->

# Design Spike

## Claims

Ordered by blast radius. Claims 1 and 2 come from the review's first unknown (PoC steps 1 and 2), split because one held and one did not.

1. **Title-only key keeps every distinct plan and design finding.** A key built from the item's title (Location optional, so title-only in practice) separates every distinct item under `## CRITICAL` and `## OPTIONAL` in the reports reviewers write, so the merge keeps them all. Rests on it: Data Model `**Location:**` row ("Plan and design: title-only identity"), `key` (`findingKey`), D7, D1, Success Criterion 2, and the review's title rule ("the bold lead, else the first sentence"). `DISPROVEN`.
2. **The leaf reader adds no refusal and keeps today's counts.** One item reader (plan and design) and the build reader with `Confidence`, `Evidence` and `Prior` added read every committed report that passes today with no new refusal. They keep the `Failures` item count unchanged, and read the new fields from an indented sub-line (plan and design) or the meta line (build). Rests on it: `review-findings.ts` (both readers), D4, the `steps finish` and `challenge merge` refusal paths, and the Stack Feasibility point that `countedItems` skips indented lines. `SETTLED`.
3. **Ids and check rows scoped to the active run.** Ids derived from the active build run's snapshot, with check rows read only from the active run (`activeRunStart` plus `runStatusRows`), give the same ids on resume and never match an earlier run's `finding-check` row. Stale evidence found through `git diff --name-only {sha}..HEAD` widens a finding whose evidence file changed. Rests on it: `id`, the check row, "one check per finding per round", stale evidence, and D15. `SETTLED`.
4. **A pause item can name a finding id.** Decision Pause items, the overflow item included, can name a finding id and still pass `decisions counts`, `decisions check`, `decisions apply --by=headless`, `decisions route`, `decisions pending` and ship's `decisions apply --by=owner --confirm`. An accept keyed on the id keeps a second finding at the same line in the merge and the trend. Rests on it: D8, Components / Flows build round 1 step 4, the owner item after round 2, and Success Criterion 2. `SETTLED`, on one condition: the id must come after `Task {N}` in the title.
5. **The workflow edits fit without a ceiling raise.** The edits to `bkit-build.md`, `bkit-plan.md` and `bkit-design.md` land without an owner-approved raise of the workflows word ceiling. Rests on it: the three-workflow component row and Success Criteria 3 to 5 (the `validate` route, the round-2 scope, the owner item). `BLOCKED`.
6. **Reviewers write the new fields.** Current models write `**Confidence:**`, `**Evidence:**` and `**Prior:**` where the reader looks. Rests on it: D3, D4, D7 (only `cited` counts as came back) and the new / came-back split for #1192. `BLOCKED`.
7. **Consumer reproduction.** The orchestrator's check can reproduce a finding in a consumer repo, through `bkit:test:file` or a read-only command. Rests on it: D10, Success Criterion 3 and the Stack-agnostic risk line. `BLOCKED`.

## Method

All probes live in `docs/plans/202612/logs/883-validate-findings-make/spike/` and run from the worktree root (`/Users/christian/Documents/GitHub/bkit/.worktrees/883-validate-findings-make`) on Node v24.22.0. Probes 3 and 4 write only to fresh scratch git repos under `os.tmpdir()`, which they delete. They run the committed `dist/cli.js` and import engine sources through `tsx`. Each probe imports `.bkit/core/engine/commands/registry.ts` first, as the engine's tests do. Entering at `challenge.ts` directly failed with `ReferenceError: Cannot access 'WORKFLOW_FLAG' before initialization` at `.bkit/core/engine/commands/workflow/runtime.ts:240`, which is the existing import cycle D21 cites.

1. **Claim 1:** `probe-1-reader.ts` (Part A1b). Over every report that passes today's items rule, three title rules were tried: bold lead else first sentence; bold lead plus the next sentence; the whole top-level line. For each rule, the probe counts keys that repeat within one report (each repeat is an item the merge would collapse). Part A lists reports that pass today and hold `###`-headed findings. A follow-up shell count compared `###` lines and top-level list items under `## CRITICAL` / `## OPTIONAL` in those reports. Commands: `pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-1-reader.ts > docs/plans/202612/logs/883-validate-findings-make/spike/probe-1.out 2>&1` (exit 0), then the `awk` count loop shown under Evidence.
2. **Claim 2:** `probe-1-reader.ts`, same run.
   - **Part A:** the copied `steps.ts` helpers `reviewSectionText`, `sectionLines`, `countedItems`, `LIST_ITEM` and `NONE_LINE` give today's items rule (a `Failures` header has to equal the items under `## CRITICAL`, and no odd line; design reviews declare no count). A proposed item reader (top-level items, indented field sub-lines `**Confidence|Evidence|Location|Prior:**`, refusal on an out-of-set confidence or a malformed `Prior`) then runs over all 213 committed `plan-review*`, `plan-scope-check*` and `design-review*` reports.
   - **Part A2:** field sub-lines, an inline variant and an out-of-set value are written into a real report (`docs/plans/202612/logs/981-design-stop-between/plan-review-1.md`).
   - **Part B:** the real `parseFindings` runs over all 202 `build-challenge-N.md` reports, next to a copy of `metaFields` with `Confidence|Prior` added to `META`.
   - **Part B2:** a real parsing report gets `· **Confidence:** possible · **Prior:** C1-2` on its meta line and an `**Evidence:**` line under it, and is then run through the real `parsePlanBlocks` and `parseFindings`.
3. **Claim 3:** `probe-2-run-scope.ts`, against a scratch repo, with the real CLI throughout.
   - `workflows start`, then `steps finish --step=build-challenge --commit=none` on a task-block report.
   - A `finding-check` row written through `status row --type=finding-check --workflow=build` (the existing writer the design names).
   - `workflows fail --token`, a second `workflows start` (run 2), a resume with `--lock-held`, a re-run of round 1's `steps finish` with the same findings in another order, then `git diff --name-only {sha}..HEAD` before an edit, with the edit uncommitted, and after the commit.
   - Ids and statuses are derived with the real `activeRunStart`, `runStatusRows`, `readStatusEvents` and `snapshotFindings`, once scoped to the active run and once over the whole file.
   - Command: `pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-2-run-scope.ts > docs/plans/202612/logs/883-validate-findings-make/spike/probe-2.out 2>&1` (exit 0).
4. **Claim 4:** `probe-3-accept-by-id.ts`, with one scratch repo per case.
   - Fixture: a build run, a plan with tasks 14 and 15 (both `HIGH` at `src/a.ts:10`, `**Round:** 1`), and `build-decision-1-1.md` (`From: challenge`) in the item format `bkit-build.md` Decision Pause prescribes.
   - The real CLI runs `decisions counts`, `check`, `apply --by=headless --point=build.challenge`, `route` and `pending`.
   - Cases: A0 = today's titles; A / A2 = id after `Task {N}`; B2 = id before `Task {N}`; C = overflow item `C1-3 [src/a.ts:10]` with no task number; A3 = ship's `apply --by=owner --confirm --q=1 --reason-file`.
   - Readers: the real `acceptedLocations`, `mergeFindings` and `challengeResolution`, and an id-keyed accept filter.
   - Command: `pnpm exec tsx docs/plans/202612/logs/883-validate-findings-make/spike/probe-3-accept-by-id.ts > docs/plans/202612/logs/883-validate-findings-make/spike/probe-3.out 2>&1` (exit 0).
5. **Claim 5:** `node scripts/gate/bkit-text-ceiling.mjs check`. Then `probe-4-draft.md` drafts the smallest additions the design names: build Step 11 `validate` route, round-2 open list and scope, the owner item and its trigger, plan Step 5 check and round-2 `Read:`, and the design review check. No cut was drafted. `probe-4-count.mjs` counts them with the ceiling script's own `countWords` rule. Command: `node docs/plans/202612/logs/883-validate-findings-make/spike/probe-4-count.mjs`.
6. **Claim 6:** No probe ran. It needs a live review run of the edited review prompts on a host.
7. **Claim 7:** No probe ran. It needs consumer checkouts, with and without `bkit:test:file`.

## Evidence

**Claim 1:**

`probe-1.out`, Part A1b:

```
== Part A1b: title rules on reports that pass today (duplicate keys = collapsed items)
{
  "boldLeadElseFirstSentence": {
    "dupKeys": 22,
    "reports": 7,
    "p95Len": 200
  },
  "boldLeadPlusNextSentence": {
    "dupKeys": 2,
    "reports": 1,
    "p95Len": 464
  },
  "wholeTopLine": {
    "dupKeys": 2,
    "reports": 1,
    "p95Len": 1273
  }
}
```

`probe-1.out`, Part A:

```
  "passingTodayWithH3HeadedFindings": [
    "docs/plans/202611/logs/254-add-pi-dev/design-review-1.md",
    "docs/plans/202611/logs/787-show-authoring-rules/design-review-2.md",
    "docs/plans/202611/logs/836-record-host-model/design-review-1.md",
    "docs/plans/202611/logs/836-record-host-model/design-review-2.md"
  ],
  "passingTodayWithDuplicateKeys": [
    "docs/plans/202611/logs/787-show-authoring-rules/design-review-2.md",
    "docs/plans/202611/logs/895-one-question-format/plan-scope-check.md",
    "docs/plans/202611/logs/911-ship-failed-merge/plan-review-2.md",
    "docs/plans/202611/logs/916-tests-lock-waiting/plan-scope-check.md",
    "docs/plans/202611/logs/918-ad-hoc-agent/plan-review-2.md",
    "docs/plans/202611/logs/918-ad-hoc-agent/plan-scope-check.md",
    "docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-2.md"
  ],
  "duplicateKeysInPassingReports": 22,
```

The collapsing bold leads in those reports, from `awk '/^## CRITICAL/,/^## OUT OF SCOPE/' $f | grep -E '^([-*+]|[0-9]+[.)]) ' | cut -c1-110`:

```
== docs/plans/202611/logs/895-one-question-format/plan-scope-check.md
Verdict: CONCERNS
Failures: 5
Redesign: false
1. **(plan edit)** `## 👤 ⚠️ Acceptance Scenario` § Narrative and § Success Criteria — the source do
2. **(plan edit)** `### Derived Test Matrix` — the Edge Cases row `An option's own text contains ` / ` or ` 
3. **(plan edit)** Missing build task: four `.bkit/core/.bkit/prompts.md` index rows. Rows at lines 309, 321, 
4. **(plan edit)** Missing build task: `.bkit/core/docs/templates/bkit-audit-models.md:119`. That line tells t
5. **(plan edit)** `Out of Scope` row 3 is a `Blocking` deferral, not an `Exempt` one. The row covers "Step 1'
```

```
== docs/plans/202612/logs/1169-cut-hardening-stops/plan-review-2.md
...
- **Task 2:** dropping `0x2028-0x202e` in `isUnsafeTipCodePoint` (`catalogue.ts:155`) also drops U+2028 and U+
- **Task 4:** the Breaking Changes row (plan line 170) and the Data I/O line (plan line 331) say `bkit branche
- **Task 9:** the plan says `readPriorDiagOutputs` loses "the executable-bit test". That function has `realpat
- **Task 9:** check whether the `artifactMutated` and `captureMutated` cases of "invalidates passing observati
```

`###`-headed findings against the list items a list-item reader reads, from `awk '/^## (CRITICAL|OPTIONAL)/{s=1;next} /^## /{s=0} s && /^### /' $f | wc -l` and the same with `/^([-*+]|[0-9]+[.)]) /`; total design reviews from `git ls-files 'docs/plans/**' | grep -cE '/design-review[^/]*\.md$'`:

```
docs/plans/202611/logs/254-add-pi-dev/design-review-1.md h3=       4 topItems=       4
docs/plans/202611/logs/787-show-authoring-rules/design-review-2.md h3=       3 topItems=      12
docs/plans/202611/logs/836-record-host-model/design-review-1.md h3=       3 topItems=       2
docs/plans/202611/logs/836-record-host-model/design-review-2.md h3=       4 topItems=       0
30
```

An example `###`-headed finding (`docs/plans/202611/logs/787-show-authoring-rules/design-review-2.md`, cut at 120 characters):

```
### O1 — Define safe diagnostic signatures and local recovery

- **Severity:** `MEDIUM`.
- **Evidence:** `Data Model` defines safe analysis reason codes, and `Advisory and state flow` specifies a state-write f
```

**Claim 2:**

`probe-1.out`, Part A:

```
== Part A: plan-review / scope-check / design-review reports
{
  "reports": 213,
  "passItemsRuleToday": 187,
  "failItemsRuleToday": 26,
  "newReaderRefusedOnPassingReport": 0,
  "newReaderRefusedOnFailingReport": 0,
  "itemsRead": 2099,
  "emptyTitles": 0,
  "boldLeadTitles": 1702,
  "firstSentenceTitles": 397,
  "titleLengthChars": {
    "min": 1,
    "p50": 64,
    "p95": 200,
    "max": 1174
  },
  "itemCountDiffersFromCountedItems": 0,
  "nondeterministicReads": 0,
  "oldItemsWithAFieldSubLine": 3,
  "oldItemsWithInlineConfidenceEvidencePrior": 10,
  "duplicateKeysWithinOneReport": 41,
  "reportsWithDuplicateKeys": 10
}
refusal examples: []
```

The three old items with a field sub-line are all in this feature's own `design-review-2.md` (lines 80, 88, 92, `**Evidence:**` sub-lines).

`probe-1.out`, Part A2:

```
  "subLineFields": {
    "Confidence": "possible",
    "Evidence": "`.bkit/core/engine/commands/land.ts:40`",
    "Location": "`.bkit/core/engine/commands/land.ts:40`"
  },
  "subLineTitle": "(plan edit) Exhaustive `pushToDev` callers missing from TASK 2 (`DevPush` union extension breaks compilation)",
  "countedItemsBefore": 6,
  "countedItemsAfterSubLines": 6,
  "countedItemsOddAfterSubLines": null,
  "inlineFields": {},
  "inlineFlagged": true,
  "outOfSetConfidence": "refused: out-of-set variant:13: Confidence \"high\" is not proven|likely|possible"
```

`probe-1.out`, Parts B and B2:

```
== Part B: build-challenge-N.md reports
{
  "reports": 202,
  "parseFindingsOkToday": 200,
  "parseFindingsRefusedToday": 2,
  "findingsToday": 370,
  "newRefusalsOnReportsThatParseToday": 0,
  "oldBlocksWithConfidence": 0,
  "oldBlocksWithEvidenceLine": 0,
  "oldBlocksWithPrior": 0,
  "locationValueChangedByWiderMeta": 0
}
today's refusal kinds: {
  'verdict CONCERNS but no task block under ## Findings Log — the report is not in task-block': 2
}
== Part B2: new fields in docs/plans/202610/logs/699-engine-run-completeness/build-challenge-1.md meta line 16
{
  "planBlockErrors": [],
  "parseFindingsSameAsBefore": true,
  ...
  "widerMetaFields": {
    "Severity": "MEDIUM",
    "Class": "mechanical",
    "Fixable": "true",
    "Location": "`.bkit/core/engine/checks/status-holes.ts:592`",
    "Confidence": "possible",
    "Prior": "C1-2"
  },
  "evidenceOwnLine": "`src/a.ts:10` quoted line"
}
```

(`...` stands for the `firstFindingAfter` object, which is the unchanged first finding of that report.)

**Claim 3:**

`probe-2.out`, with long lines cut at 330 characters by `cut -c1-330`:

```
run1 start row: {"type":"workflow-started","workflow":"build","at":"2026-12-13T08:59:28Z","parentSha":"eb326910558d3de84fd03f2eca0d70c6aff1bb47","decisionLayout":"rows","limits":{"build.verify":{"ask":true,"max":2},"build.holistic":{"ask":true,"max":2},"build.challenge":{"ask":true,"max":2},"build.tests":{"ask":true,"max":2}}}
run1 steps finish exit: 0
run1 check row: 0
run1 derive active-run: [{"id":"C1-1","title":"Run 1 finding: token logged","checks":1,"status":"rejected"}]
run1 workflows fail exit: 0
run1 workflows fail out: {"row":{"type":"workflow-failed","workflow":"build","at":"2026-12-13T08:59:28Z"},"rebaseAborted":false,"lock":{"path":"/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-spike-883-p2-sRuW5Y/docs/plans/202612/logs/9-x/.lock","existed":true,"released":true,"heldBy":null},"sentinels":[],"handover
run1 workflows fail err: 
run2 start: {"resumed":false,"run":2,"at":"2026-12-13T08:59:30Z"}
run2 steps finish exit: 0
run2 derive whole-file (unscoped): [{"id":"C1-1","title":"Run 2 finding: path not validated","checks":1,"status":"rejected"},{"id":"C1-2","title":"Run 2 finding: missing auth check","checks":0,"status":"needs-validation"}]
run2 derive active-run: [{"id":"C1-1","title":"Run 2 finding: path not validated","checks":0,"status":"needs-validation"},{"id":"C1-2","title":"Run 2 finding: missing auth check","checks":0,"status":"needs-validation"}]
run2 resume start refused: {"code":8,"err":"[bkit-workflows] workflow already running for 9-x (workflow=build, idle 0s)"}
run2 resume with --lock-held exit: 0
run2 resume: {"resumed":true,"row":null}
run2 ids identical after resume: true
run2 check C1-1: 0
run2 derive after check: [{"id":"C1-1","title":"Run 2 finding: path not validated","checks":1,"status":"rejected"},{"id":"C1-2","title":"Run 2 finding: missing auth check","checks":0,"status":"needs-validation"}]
run2 re-run steps finish exit: 0
run2 derive after report re-run (same findings, other order): [{"id":"C1-1","title":"Run 2 finding: missing auth check","checks":1,"status":"rejected"},{"id":"C1-2","title":"Run 2 finding: path not validated","checks":0,"status":"needs-validation"}]
check sha: eb326910558d
changed before any edit: []
changed with an uncommitted edit to src/b.ts: []
changed after committing src/b.ts: ["src/b.ts"]
stale (evidence.files as written): true
stale (evidence.files written ./src/b.ts): false
stale (evidence.files written src/b.ts:7): false
```

**Claim 4:**

`probe-3.out`, with long lines cut at 420 characters by `cut -c1-420`:

```
A verbs: {"counts":0,"check":{"code":0,"problem":null},"apply":{"code":0,"out":{"status":"ASSUMED","applied":[1,2],"hardBlockers":[],"loop":null,"fixNow":[2],"recorded":2},"err":""},"route":{"code":0,"route":"fix","ticked":[],"problem":null},"pending":{"code":0,"items":[{"file":"docs/plans/202612/logs/9-x/build-decision-1-1.md","q":1,"title":"Task 14 C1-1 [src/a.ts:10]","reason":"probe","state":"pending"}]},"folded":
C verbs: {"counts":0,"check":{"code":0,"problem":null},"apply":{"code":0,"out":{"status":"ASSUMED","applied":[1],"hardBlockers":[],"loop":null,"fixNow":[],"recorded":1},"err":""},"route":{"code":0,"route":"tests","ticked":[],"problem":null},"pending":{"code":0,"items":[{"file":"docs/plans/202612/logs/9-x/build-decision-1-1.md","q":1,"title":"C1-3 [src/a.ts:10]","reason":"probe","state":"pending"}]},"folded":[{"q":1,"
A0 verbs (today's titles, all Accept): {"counts":0,"check":{"code":0,"problem":null},"apply":{"code":0,"out":{"status":"ASSUMED","applied":[1,2],"hardBlockers":[],"loop":null,"fixNow":[],"recorded":2},"err":""},"route":{"code":0,"route":"tests","ticked":[],"problem":null},"pending":{"code":0,"items":[{"file":"docs/plans/202612/logs/9-x/build-decision-1-1.md","q":1,"title":"Task 14 [src/a.ts:10]","reason":"probe","sta
A2 verbs (id after task number, all Accept): {"counts":0,"check":{"code":0,"problem":null},"apply":{"code":0,"out":{"status":"ASSUMED","applied":[1,2],"hardBlockers":[],"loop":null,"fixNow":[],"recorded":2},"err":""},"route":{"code":0,"route":"tests","ticked":[],"problem":null},"pending":{"code":0,"items":[{"file":"docs/plans/202612/logs/9-x/build-decision-1-1.md","q":1,"title":"Task 14 C1-1 [src/a.ts:10]","reason":"
B2 verbs (id before task number, all Accept): {"counts":0,"check":{"code":0,"problem":null},"apply":{"code":0,"out":{"status":"ASSUMED","applied":[1,2],"hardBlockers":[],"loop":null,"fixNow":[],"recorded":2},"err":""},"route":{"code":0,"route":"fix","ticked":[],"problem":null},"pending":{"code":0,"items":[{"file":"docs/plans/202612/logs/9-x/build-decision-1-1.md","q":1,"title":"C1-1 Task 14 [src/a.ts:10]","reason":"p
A3 owner confirm: {"code":0,"out":"{\"status\":\"DECIDED\",\"decisionKey\":\"9-x-accepted-task-14-c1-1-src-a-ts-10\"}","err":""}
A3 pending after confirm: {"items":[],"count":0,"deferred":[]}
today acceptedLocations: ["src/a.ts:10"]
today merge kept: {"kept":[],"dropped":2}
id-keyed accepted ids: ["C1-1"]
id-keyed merge kept: ["Retry has no cap"]
trend in-goal count, location-keyed (today): 0
trend in-goal count, id-keyed: 1
today summary challengeResolution: {"resolved":[],"failures":[],"concerns":["build-challenge round 1: HIGH src/a.ts:10, accepted limitation","build-challenge round 1: HIGH src/a.ts:10, accepted limitation"]}
```

**Claim 5:**

```
[bkit:text:ceiling] ok — prompts 83543, workflows 56288
```

(exit 0)

`probe-4.out`:

```
{
  "workflowsTotalNow": 56288,
  "workflowsCeiling": 56288,
  "slack": 0,
  "draftWordsByPart": {
    "build-step11-validate": 81,
    "build-step11-round2": 50,
    "build-owner-item": 70,
    "plan-step5": 60,
    "design-review": 46
  },
  "draftWordsAdded": 307,
  "totalWithDraft": 56595,
  "overCeilingBy": 307
}
```

**Claim 6:** None captured. No probe ran.

**Claim 7:** None captured. No probe ran.

## Design Impact

- **Claim 1 invalidates the title-only identity for plan and design findings** (Data Model `**Location:**` "Absent: title-only identity", `key`, D7 as applied to plan and design, and the review's "the bold lead, else the first sentence" title rule). It also breaks Success Criterion 2 ("No distinct finding is lost when reports are merged") for those steps.
  - **Bold-lead rule:** it collapses 22 items in 7 reports that pass today. Reviewers use the bold lead as a tag (`**(plan edit)**`, `**Task 9:**`), so five distinct `CRITICAL` items in `895-one-question-format/plan-scope-check.md` share one key.
  - **What the evidence supports instead (list items):** title the item by its whole top-level line, or by the bold lead plus the next sentence. Either leaves no collapsed item in list-item reports; the 2 remaining repeats are field bullets of one `###`-headed report.
  - **`###`-headed findings:** 4 of the 30 committed design reviews pass today and write findings as `###` headings with field bullets. No list-item reader reads those as findings. `836-record-host-model/design-review-2.md` has 4 headings and 0 top-level items, so the reader returns no finding from it. `787-show-authoring-rules/design-review-2.md` yields 12 field bullets ("Severity", "Evidence") as items. Design reviews declare no count, so nothing refuses these today.
  - **What the evidence supports instead (headings):** the shared reader refuses a `###` line under `## CRITICAL` / `## OPTIONAL` through the existing report-repair path, or the design review prompts gain the same items-count rule the plan reviews have. One of the two is needed before design-review findings can carry ids, statuses or a check.

## Unsettled

- **Claim 5, workflow word budget.**
  - **Needs:** the cut list drafted across `bkit-build.md`, `bkit-plan.md` and `bkit-design.md` (or elsewhere in `.bkit/core/workflows/`) and counted, which is more than a single-file probe; or an owner decision to raise the workflows ceiling at a terminal.
  - **Measured:** slack is 0 (56288 of 56288). The smallest drafted additions come to 307 words. `check` also fails below the ceiling, so cuts must be followed by `lower`.
  - **Risk:** the build's changed-file gate fails on the text ceiling and the run stops for the owner (`Runs finish unattended`).
- **Claim 6, reviewer compliance.**
  - **Needs:** the seven review prompts edited to ask for the fields, then a live review run per host and model.
  - **Seen in the probe:** an inline `**Confidence:** possible` on the item's top line is not read by the sub-line reader (`"inlineFields": {}`), and D4 then reads it as `likely` with no refusal.
  - **Risk:** a missing or misplaced `Confidence` skips the check on a `possible` High or Critical finding. A missing `Prior` undercounts came-back findings for #1192.
- **Claim 7, consumer reproduction.**
  - **Needs:** consumer checkouts with and without `bkit:test:file` declared, and a real High finding to reproduce in each.
  - **Risk:** where `bkit:test:file` is undeclared, a finding that only a test can show stays `unsettled`, and it is then built and paused for the owner after round 2. The pause rate is unmeasured.

## Verdict Reasoning

`FAIL`, because claim 1 is `DISPROVEN`. Three title rules were tried over the 187 committed plan and design reports that pass today. The rule the review proposes collapses 22 distinct items. No list-item rule reads the `###`-headed findings in 4 of 30 design reviews, and one of those reports yields no finding at all. The design's plan and design identity needs a different title rule and a shape check before it can keep every finding.

The other probed claims held:

- **Claim 2:** 0 new refusals in 187 passing plan and design reports and 200 parsing build reports. `Failures` counts are unchanged with field sub-lines. `parsePlanBlocks` and `parseFindings` are unchanged with the new build fields.
- **Claim 3:** active-run scoping kept run 1's `rejected` row off run 2's `C1-1`, which the unscoped read wrongly settled. A resume appended no row and gave identical ids. Stale evidence widened on a committed change to a repo-relative path.
- **Claim 4:** every decision verb passed with an id after `Task {N}`, the overflow item and ship's confirm included. Routes matched today's titles. An id-keyed accept kept the second finding at the accepted line, which today's location-keyed merge, trend and summary all drop.

Claims 5 to 7 are `BLOCKED` and would make the verdict `CONCERNS` on their own.

Probe observations outside the named claims, with their evidence above:

- **Position ids shift when a round's reports are written again in the same run.** On the exit 22 / 23 path of `bkit-build.md` Step 11 sub-step 5, the reports are rewritten and `steps finish --attempt=next` runs again. With the same two findings in the other order, the existing `C1-1 rejected` row moved onto "missing auth check", a finding that was never checked. A real High finding would then be left out of the build.
- **Stale evidence misses some changes.** `git diff --name-only {sha}..HEAD` does not see uncommitted edits. It also fails to match `evidence.files` written as `./src/b.ts` or `src/b.ts:7`, so the files need normalising to repo-relative paths.
- **Title shape matters to the route.** An id placed before `Task {N}` in a pause title changed `decisions route` from `tests` to `fix` (case B2). The item-title rule must put the id after the task number.
- **The import cycle is live.** Loading `challenge.ts` as the entry module fails with a TDZ `ReferenceError`. That supports D21's leaf module.

Probe code and outputs stay in `spike/`. No dependency was installed and no build output was written. The scratch repos under the system temp folder were deleted.
