Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `/bkit-auto` Step 1 failure whose engine label read fails (for example a 403 from an expired Linear API key while the MCP works) makes the auto fallback replace every label on the issue with `bkit:failed` alone, wiping the phase, type, `bkit:auto` and waiting `next:*` labels
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:88` · **Goal:** in
  - **DONE WHEN:** The `/bkit-auto` Failure Path step 2 (`.bkit/core/workflows/bkit-auto.md:88`-`101`) handles a printed `labels: null` the way the `workflow-labels-transition` clause does: one read of the issue's labels through the tracker MCP, then the GitHub `issue_write` / Linear `save_issue` / Jira `editJiraIssue` fallback writes the labels read plus `add` minus `remove`, never `[{LABELS}]` from the null `labels` and never `add` on its own. The call passes no `--label`, so the engine computes `add` = `["bkit:failed"]` against an empty set (`.bkit/core/engine/commands/workflow/issues.ts:434`-`440`) and every one of those writes replaces the whole label set. The diff changed this line to "(null `labels`: apply `add`/`remove`)", which names no base set, and auto does not carry the **Labels fallback** clause, so this is the replace-from-empty-set wipe that `docs/failures.jsonl` key `1135-label-fallback-replacement-after-failed-read` (HIGH, CLOSED) records as fixed. Mirrors regenerated.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `auto failure label fallback reads labels before applying the delta` fails on the `/bkit-auto` Failure Path step 2 text in `.bkit/core/workflows/bkit-auto.md` lacking a one-read-through-the-tracker-MCP instruction and a "labels read plus `add` minus `remove`" write (today it says only "null `labels`: apply `add`/`remove`" and its three fallbacks write `labels: [{LABELS}]`)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent that follows `.bkit/workflows.md` § Tracker Integration (the home `.bkit/trackers.md:66` names for "unavailable-label fallback") skips the label write after a failed engine read, so a merged issue keeps `bkit:ship` + `next:ship` and never gets `bkit:merged`, and a failed run never gets `bkit:failed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:1453` · **Goal:** in
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md:1453` (and its installed copy `.bkit/workflows.md:1453`) states the Task 10 behaviour: `issues labels --write` and `workflows fail --post` print `labels: null` with `add` / `remove` after any failed engine read, whether or not `--label` was passed, and the fallback makes one MCP read and writes the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. The text added by this diff ("has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case") is gone, because it contradicts both the engine (`.bkit/core/engine/commands/workflow/issues.ts:438`-`440` prints null even with `--label`) and the **Labels fallback** header bullet. A same-key row in `docs/knowledge.jsonl` corrects ACTIVE key `tracker-fallback-replacement-needs-authoritative-labels`, whose remediation still reads "omit fallback label writes".
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `Tracker Integration label fallback matches the workflow-labels-transition clause` fails on `.bkit/core/.bkit/workflows.md` § Tracker Integration still containing "Omit fallback label writes" and "has no supplied `--label` snapshot", and lacking the one-MCP-read plus delta write

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After the phase-start label read fails, the workflow holds the printed `labels: null` as `LABELS` (`.bkit/core/workflows/bkit-build.md:512`; same at design `:178`, plan `:189`, debug `:316`, ship `:228`), so a later Failure Path passes no `--label`; if its fallback MCP read then also fails, the **Labels fallback** writes the empty "Step 1 `--label` snapshot" plus `add`, replacing every label on the issue with `bkit:failed` (and `next:debug`) alone
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:113` · **Goal:** in
  - **DONE WHEN:** The owner decides what the fallback does when its one MCP read fails and the `--label` snapshot is empty or was overwritten by a null `labels` hold. Agents cannot settle this alone because it amends the Task 10 owner direction (decision `label-read-failure-applies-rule-delta`, "write the Step 1 `--label` snapshot plus `add` minus `remove`"). The options are: (a) skip the label write and still apply state and board, which loses `bkit:failed` on an issue that truly has no labels; or (b) keep writing `add` alone, which wipes the phase, type, `bkit:auto` and foreign labels whenever the snapshot was only unknown. That second outcome is the replace-from-empty-set wipe that `docs/failures.jsonl` key `1135-label-fallback-replacement-after-failed-read` closed. Whichever is chosen, the phase-start writes keep the `--label` snapshot in `LABELS` when the printed `labels` is null, so later Failure Paths still pass it. The `workflow-labels-transition` clause names the empty-snapshot branch.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `workflow-labels-transition fallback never writes add alone from an empty snapshot` fails on the clause in `.bkit/instructions.md` having no branch for a failed MCP read with an empty or null `--label` snapshot (today it writes "the Step 1 `--label` snapshot plus `add` minus `remove`" unconditionally)
    - `.bkit/core/engine/tools/instructions.test.ts` `phase-start label write keeps the snapshot when labels is null` fails on `.bkit/core/workflows/bkit-build.md` Step 1 sub-step 8 holding `labels` as `LABELS` with no rule for a printed `labels: null`

<!-- bkit:task 3 end -->

