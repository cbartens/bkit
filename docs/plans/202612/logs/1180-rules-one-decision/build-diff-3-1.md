diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index c9ca5b546..18e495f47 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -70,24 +70,25 @@ tools:
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -100,22 +101,22 @@ tools:
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index aaf12e6b0..a9d3ba35c 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -79,25 +79,25 @@ tools:
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
index 978ef1c12..7997fbd95 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
@@ -62,6 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 93e51d6e2..bdcc79bc8 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -381,8 +381,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
-| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Standard / Pivot / Final by attempt, Pivot and Final applied only to the failures of the Context's `Repeat tests`, which `Prior Attempts Reviewed` names. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
-| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl`. |
+| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Standard / Pivot / Final by attempt, Pivot and Final applied only to the failures of the Context's `Repeat tests`, which `Prior Attempts Reviewed` names. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
+| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
 | `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted across every debug run of the feature). Flat append-only `DONE`/`BLOCKED` log. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths. |
 
@@ -450,7 +450,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | --- | --- |
 | `bkit-utility-update-deferrals` | Fold `docs/deferrals.jsonl`, check every winning row not `CLOSED` against the codebase, append `CLOSED` rows with evidence. It lists the open tracker issues once (id, title, URL), matches entries on title, and reads an issue's body only to confirm a match. An entry an open tracker issue already covers gets a same-`key` `TRIAGED` row carrying that issue's id and URL in `references` — disposition known, not fixed (`.bkit/jsonl.md` § Updating a Row), so it still counts as open work. Only codebase evidence closes a row: the issue is a second home, never a second source of truth, and the tracker is optional per repo. Never creates a tracker issue. An unambiguous stale locator is folded into the same append; `status` unchanged. Also checks each remaining or changed row's `summary` against `.bkit/jsonl.md` § Summary vs Description and § Updating a Row, rewriting missing, vague, multi-sentence, overly long or stale summaries as one sentence without changing `status` on a summary-only fix. One append per `key` per run. Unresolved locators are reported, not guessed. Each appended `key` is looked up in the other three ledgers: a live row pointing at it (`references`, a `hard-blocked` blocker named in `description`, or the replaced locator) is reported under `Cross-Ledger Impact` as `blocker-cleared` / `evidence-superseded` / `shared-locator` for the caller to hand to that ledger's updater. Report only — `KIND_WRITERS` refuses a cross-ledger append, and a same-`key` correction leaves the pointer valid. Ends with a best-effort `bkit ledgers compact --ledger=deferrals`: superseded rows dropped, each winner stamped `firstTs` / `updates` (`.bkit/jsonl.md` § Compaction); a non-zero exit is ignored, and lines are never removed by hand. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-failures` | Same over `docs/failures.jsonl`, judged on whether the bug still reproduces from the code. A flaky row closes only on a landed determinism fix, never a green run. Same `TRIAGED` promotion on an open tracker issue; a `failure` carries no `reason` field, so its `TRIAGED` rows only ever mean issue-promotion, unlike `deferral` where `bkit-ship-deferred-sweep` also writes `TRIAGED` alongside `reason` = `unjustified`. Same locator and `summary` check / same-`key` repair. Same cross-ledger impact report. Same closing compact, on `failures`; a flaky row's flake count is its winner's `updates`, which survives the compaction. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
-| `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
+| `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS`, unresolved locators and every owner row (explicit or legacy accepted-by-owner), even if contradicted, are left with evidence; no correction rewrites an owner row. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
 | `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index 1875ad075..51d111fb9 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -382,3 +382,54 @@ describe("design and plan sources follow the Decision order", () => {
     }
   });
 });
+
+describe("debug readers and the ledger corrector respect owner decisions", () => {
+  const PR = `${CORE}/prompts`;
+  const read = (rel: string): string[] => readLines(rel);
+  /** Process and template lines: the carried `**Rules:**` bullets (`- **Label:**`) are left out. */
+  const own = (rel: string): string[] => read(rel).filter((l) => !l.startsWith("- **"));
+  const both = (l: string, ...p: RegExp[]): boolean => matchesAll(l, ...p);
+
+  it("the decisions corrector leaves owner rows to the owner", () => {
+    const lines = own(`${PR}/bkit-utility-update-decisions.md`);
+    expect(
+      lines.some((l) => both(l, /\bowner\b/i, /\bLeft\b/, /evidence/i)),
+      "a contradicted owner row goes under Left with its evidence",
+    ).toBe(true);
+    expect(
+      lines.some((l) => both(l, /legacy|accepted[- ]by[- ]owner/i, /\bowner\b/i)),
+      "a legacy owner rationale counts as an owner row",
+    ).toBe(true);
+    expect(
+      lines.some((l) =>
+        both(l, /\bowner\b/i, /never|no |not |leave|without/i, /rewrit|correct|append/i),
+      ),
+      "no status, summary or locator correction rewrites an owner row",
+    ).toBe(true);
+  });
+
+  it("debug diagnosis reads decisions and remediation names decision provenance", () => {
+    const diagnose = own(`${PR}/bkit-debug-failure-diagnose.md`);
+    expect(
+      diagnose.some((l) => both(l, /ledgers query --ledger=decisions/)),
+      "diagnosis queries the decisions ledger beside knowledge",
+    ).toBe(true);
+    expect(
+      diagnose.some((l) => both(l, /decision/i, /pointer/i)),
+      "decision rows are strong pointers",
+    ).toBe(true);
+    expect(
+      diagnose.some((l) => both(l, /decision/i, /depart|overturn|contradict/i, /evidence/i)),
+      "a departure from a decision row names its evidence",
+    ).toBe(true);
+    const remediate = own(`${PR}/bkit-debug-failure-remediate.md`);
+    expect(
+      remediate.some((l) => both(l, /docs\/decisions\.jsonl/, /--step/, /--goal/)),
+      "the decision append carries the deciding step and goal",
+    ).toBe(true);
+    expect(
+      remediate.some((l) => both(l, /\bowner\b/i, /depart/i, /open/i)),
+      "a departure from an owner decision stays open",
+    ).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index c6361312a..249f23e92 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -815,6 +815,42 @@ process.exit(1);
     );
   });
 
+  it("an agent decision row is attributed by the built CLI and listed in its own run summary", () => {
+    startRun("build");
+    const invocation = (
+      JSON.parse(
+        runLine(
+          `"{BKIT}" status invocation --workflow=build --step=build-plan-tests --file={STATUS} --agent=bkit-plan-generate --observed-model=m --host=claude --configured-model=sonnet --json`,
+        ),
+      ) as { invocation: string }
+    ).invocation;
+    const rows = path.join(tmpDir, "agent-rows.json");
+    fs.writeFileSync(
+      rows,
+      JSON.stringify([
+        { kind: "decision", key: "csv-over-json", summary: "csv-over-json was chosen" },
+      ]),
+    );
+    runLine(
+      `"{BKIT}" ledgers append --ledger=decisions --rows=${rows} --invocation=${invocation} --step=6 --goal="Fewer tokens"`,
+    );
+    const ledger = fs
+      .readFileSync(path.join(repo, "docs", "decisions.jsonl"), "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as { key: string; decided?: Record<string, unknown> });
+    expect(ledger.find((r) => r.key === "csv-over-json")?.decided).toEqual({
+      by: "agent",
+      step: 6,
+      goal: "Fewer tokens",
+    });
+
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" workflows summary'));
+    const section = sectionOf(summaryOf("build"));
+    expect(section).toMatch(/csv-over-json[^\n]*step 6\b/);
+    expect(section).toContain("Fewer tokens");
+  });
+
   it("a status file written before the change still produces a summary", () => {
     write(
       STATUS_REL,
diff --git a/.bkit/core/prompts/bkit-debug-failure-diagnose.md b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
index 0391fb7c3..7a7802dd4 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -72,24 +72,25 @@ autoCompactWindow: 300000
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -102,22 +103,22 @@ autoCompactWindow: 300000
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 5cb5550d5..da4d7b2b2 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -81,25 +81,25 @@ autoCompactWindow: 300000
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.bkit/core/prompts/bkit-utility-update-decisions.md b/.bkit/core/prompts/bkit-utility-update-decisions.md
index 2dcb569e5..5c495c250 100644
--- a/.bkit/core/prompts/bkit-utility-update-decisions.md
+++ b/.bkit/core/prompts/bkit-utility-update-decisions.md
@@ -64,6 +64,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a9107ce54..d2499d2ca 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11900,39 +11900,40 @@ Extract `Rot Signals` from the diagnose attempts, and aggregate them into the ha
 **Role:** Senior debug engineer specialising in CI / runtime failure root-cause analysis.
 When relevant, also check `docs/observability.md` and `docs/architecture.md`.
 `STANDARD` → run a targeted diagnosis.
-Answer explicitly: does this re-apply a prior commit SHA or debug log?
-**If** yes → state what new evidence makes it work this time.
-Take a different angle, and do not repeat an earlier attempt word for word.
+Answer: does this re-apply a prior commit SHA or debug log?
+**If** yes → state the new evidence that makes it work this time.
+Take a different angle; never repeat an earlier attempt.
 Read the historical gotchas:
-Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
 **If** any opened rows match → add them to `Prior Knowledge`.
-Read the scar tissue: search the reverted commits that touch the candidate files.
+Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+Read the scar tissue: search reverted commits touching the candidate files.
 **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 [existing-evidence-first] Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-**If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-**If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+**If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+**If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
 [command-output] Re-run narrower filters via Bash only when a hypothesis needs probing.
 [empty-is-inconclusive] Absent evidence is not proof. Cap your confidence on the classes you did not check.
-Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 External signal:
 **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
 Record every hypothesis in **Create**, dismissed ones included:
 **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 Rot-signal check:
-**If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+**If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
 [scope-discipline] Do not investigate beyond what the stack trace or root-cause analysis requires.
 Scope-split:
 **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
 [scope-discipline] **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 Blast-radius check:
-**If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+**If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
 `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-`CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+`CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
 `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 Escalation check: `Mode` defaults to `NORMAL`.
-**If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+**If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
 Set `Mode` = `SOAK` via `Edit`.
 Record a one-line reason in `Mode Reasoning`.
 ```
@@ -11948,18 +11949,18 @@ Record a one-line reason in `Mode Reasoning`.
 `PIVOT` → apply the alternative-angle diagnosis as written.
 `FINAL` → apply the re-diagnosed fix as written.
 Implement the remediations in `priority` order. For each remediation:
-Apply the remediation steps from the diagnosis by editing or creating source.
+Apply the diagnosis's remediation steps by editing or creating source.
 [scope-discipline] Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
 [no-downgrades; fix-code-not-gates] **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-Implement any missing tests that the diagnosis suggests.
+Implement the tests the diagnosis suggests.
 Append the log line, then take the next remediation.
 [destructive-git-prohibited] **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-Task-runner / build config → merge both sides' task definitions.
-Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
-**If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-**If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
-`PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+Dependency lockfile → take the rebase target's copy, then regenerate it.
+Task-runner / build config → merge both sides' tasks.
+Ordered migrations → resequence so new files sort after upstream ones.
+**If** any declared live tests were failing → done only when those same live tests pass.
+**If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
+`PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
 ```
 
 #### bkit-debug-failure-reproduce
@@ -12588,7 +12589,7 @@ Report to the caller, never into the file: the original vs new line / word count
 - source: `.bkit/core/prompts/bkit-utility-update-decisions.md`
 
 ```text
-
+An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 ```
 
 #### bkit-utility-update-deferrals
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 32275644a..32f2ccbf6 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -381,8 +381,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
-| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Standard / Pivot / Final by attempt, Pivot and Final applied only to the failures of the Context's `Repeat tests`, which `Prior Attempts Reviewed` names. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
-| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl`. |
+| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Standard / Pivot / Final by attempt, Pivot and Final applied only to the failures of the Context's `Repeat tests`, which `Prior Attempts Reviewed` names. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
+| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
 | `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted across every debug run of the feature). Flat append-only `DONE`/`BLOCKED` log. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths. |
 
@@ -450,7 +450,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | --- | --- |
 | `bkit-utility-update-deferrals` | Fold `docs/deferrals.jsonl`, check every winning row not `CLOSED` against the codebase, append `CLOSED` rows with evidence. It lists the open tracker issues once (id, title, URL), matches entries on title, and reads an issue's body only to confirm a match. An entry an open tracker issue already covers gets a same-`key` `TRIAGED` row carrying that issue's id and URL in `references` — disposition known, not fixed (`.bkit/jsonl.md` § Updating a Row), so it still counts as open work. Only codebase evidence closes a row: the issue is a second home, never a second source of truth, and the tracker is optional per repo. Never creates a tracker issue. An unambiguous stale locator is folded into the same append; `status` unchanged. Also checks each remaining or changed row's `summary` against `.bkit/jsonl.md` § Summary vs Description and § Updating a Row, rewriting missing, vague, multi-sentence, overly long or stale summaries as one sentence without changing `status` on a summary-only fix. One append per `key` per run. Unresolved locators are reported, not guessed. Each appended `key` is looked up in the other three ledgers: a live row pointing at it (`references`, a `hard-blocked` blocker named in `description`, or the replaced locator) is reported under `Cross-Ledger Impact` as `blocker-cleared` / `evidence-superseded` / `shared-locator` for the caller to hand to that ledger's updater. Report only — `KIND_WRITERS` refuses a cross-ledger append, and a same-`key` correction leaves the pointer valid. Ends with a best-effort `bkit ledgers compact --ledger=deferrals`: superseded rows dropped, each winner stamped `firstTs` / `updates` (`.bkit/jsonl.md` § Compaction); a non-zero exit is ignored, and lines are never removed by hand. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-failures` | Same over `docs/failures.jsonl`, judged on whether the bug still reproduces from the code. A flaky row closes only on a landed determinism fix, never a green run. Same `TRIAGED` promotion on an open tracker issue; a `failure` carries no `reason` field, so its `TRIAGED` rows only ever mean issue-promotion, unlike `deferral` where `bkit-ship-deferred-sweep` also writes `TRIAGED` alongside `reason` = `unjustified`. Same locator and `summary` check / same-`key` repair. Same cross-ledger impact report. Same closing compact, on `failures`; a flaky row's flake count is its winner's `updates`, which survives the compaction. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
-| `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
+| `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS`, unresolved locators and every owner row (explicit or legacy accepted-by-owner), even if contradicted, are left with evidence; no correction rewrites an owner row. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
 | `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
diff --git a/.bkit/version b/.bkit/version
index 38c39be71..64ebc03e2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -23,8 +23,8 @@
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "2068aeebe6484b73ed19aa0b80117aeb4643a8697cadad5337848c6bc71e7d10",
     ".claude/agents/bkit-build-plan-verify.md": "ce451f7bc06c3de052c8495e2f55904c16a7eaa271f8d601f7ed30daa5bafeca",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "99724a98a9d4ff9ed9b278414cf11f9ab1114679d04efa339c07c08d7a0876d9",
-    ".claude/agents/bkit-debug-failure-remediate.md": "d23a990eabaf8fef7046220d7320239b0ccf151a91489367c31ead29cbbe8dda",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "21acf108c507c9044b2d67d8e1fd77c74bbbd84e14d9da20655da46e87ec6350",
+    ".claude/agents/bkit-debug-failure-remediate.md": "4f7b6702fae296fac303ec9ba956ecf1ee288b06eaaced9273bbac5f8b05d4fd",
     ".claude/agents/bkit-debug-failure-soak.md": "5d5d23bf8719e2a3157ba17ab549df892ec4eab72e7f53e5fee76a9b0b19f8b1",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "386539e53fbc9119094068f3620e01a4a658f165419245910f1e2f153a5a015b",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "3addf4ee6dde008f1aeac2e93ab599e6b64dec0c749281dd28e8e9acf3d9e19c",
@@ -55,8 +55,8 @@
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "dc6a14e128749f570fbcf054ed9cc2b0f00517b64a9af1498945de728e503066",
     ".cursor/agents/bkit-build-plan-verify.md": "ca5db7a338b8ae7c18ba9e6a514cefbe4884498c89620d84c8c4e61e0ed78c61",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "e36ec03f52f7e73ee22ca4185144500c18f25a030feee9feb7bda66813c2a803",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "0b45314764b7ebca7ae2af296086626603aaa3864b37bdd144fddc18a6dd597c",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "adc7f415826b9963bbc3eb6271e9a4e8e4360c861a39f1d375d8055ee7b6c9f5",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "e2b703a528b56840b9280b1a6e53765bbd391521ff41e21ebbf6f5915e2816c7",
     ".cursor/agents/bkit-debug-failure-soak.md": "7b65e222ac2776071c2f74ab88e476aeed0c0245d9fa01919a7739241131b180",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "a71c05bf03272314a7b1bea481726648a49abb7971263a0e60685efa49804d32",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "07852b48a20e926f393484cdf8dce52990dda29e053e668549ba33c0290b81ed",
@@ -81,8 +81,8 @@
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "866b3ce0e330d58c1945a311e587b3c2b3ad6833c8acfe9594e563dad7948bb9",
     ".opencode/agents/bkit-build-plan-verify.md": "8fc34baf1908c08a22f5030d16446fd66656be4b3b4bc8a14a1dc9302cce2828",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "7e1758695e359344bfe57eddad1a6f6d8a17ea5f9167a17988938b2de2e0e026",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "910a85d7f988f1efac53b370d7dfcea5ce5e3bee43e44241191f39238b8c19e3",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "46483057bb44a1978b795dcf23f1f5e6311609676041bd77489bdd94aa0632cf",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "9d915c4a91de981f7bb1ce91f328e6ad6be8538bb2c4da24e09d88307d8019ed",
     ".opencode/agents/bkit-debug-failure-soak.md": "7c6fe2ca7d83e4cb563a5a2f8e8c96d2fbc7955d543e1eeb160020b242bcbadd",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "6185c6a7c62e67f277996b82949d3371c19aa93fb1d7f4d92ae9134e032cfc9d",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "d4bb044c42d4a741bbd42c96960c23225a510d961510dcce4959563642d8bd1d",
@@ -121,8 +121,8 @@
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "ab593ee2773a84533d6ee39087197ee274b2ecb5a1a71d535787be8db0abed59",
     ".codex/agents/bkit-build-plan-verify.toml": "ae55f1cede71ad42a02abf42b7639e0a9dd7180f5c2165fa85e4d17138584324",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "5f962f3c3c44775eca94cbb5d10837781a0a6b8d0cb2a97da326c2fdb47f748c",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "5433e41a7d8503170d5378c33d5a2e39bfe9b0ed53705492a19072abbcaedb1a",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "4fa9212662fbefe2140df3a2ec7fcbccad8ccfd0d500bd78496571782ea253aa",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "d503643a7a9840c1510a5add513d9cade283c679e6bd2670f3bff6cdeb13d010",
     ".codex/agents/bkit-debug-failure-soak.toml": "452de4dcf80eaede20cb74bc7d6e650d668fa0cf938ca7696be5aec1ababa992",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "4f744c98d5e6d4774e4a5fe465e4d2ec578ce90a5034ead7f87fb602f6aa4886",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "75fd5299e47ae8aff99b7cbfdf38e2447c3d22ca47c37c6141992a8f9c54a379",
@@ -143,16 +143,16 @@
     ".codex/agents/bkit-utility-compress-markdown.toml": "a739e73e2a3adc56459a7cccfbd33e8a99ae95bc68a88f9c94c6fa285b43c3b5",
     ".codex/agents/bkit-utility-update-documentation.toml": "c0c6dc243db4d22f7879d1a66db3a037b9e609f6dbdefbf20e075ffb4f1921db",
     ".codex/hooks.json": "91cec42cdf47514eebf2ba7c48de319c12b2fdb8f58270cd28bd2b659362cae1",
-    ".opencode/agents/bkit-utility-update-decisions.md": "4eecc2858b104988236486cad8a079756605d0bd68f1bc7ca07e66bc1dc24174",
+    ".opencode/agents/bkit-utility-update-decisions.md": "66aaff045108d5e9c847e4e3e2ac42cecae60c159a0fd2c7c4fff798a030c505",
     ".opencode/agents/bkit-utility-update-deferrals.md": "66a43d3f26c35dcacc1e8681d3ff8fea526568ffc57c9e1268b33fe3ca1ef726",
     ".opencode/agents/bkit-utility-update-failures.md": "f345188b7f5b89c24c4ea7ca26eff6da3b133704a549abd011d48ea01d06e534",
     ".opencode/agents/bkit-utility-update-knowledge.md": "aa19f45d23d4acb865c9f6a861502de7745660165c57912750b51f1f3a657b3f",
-    ".codex/agents/bkit-utility-update-decisions.toml": "eecc49cd309200296308405aed6bd9db058058a1622e07862773992311c19599",
+    ".codex/agents/bkit-utility-update-decisions.toml": "521001f7d8d6e8374b19903ed9e191f3e6f26df5e75a2ed6a665e6cc3c437645",
     ".codex/agents/bkit-utility-update-deferrals.toml": "80b90a99dbe677fff4d279ff1bfd1abb59b1e9c70031c188c61ae716090a3512",
     ".codex/agents/bkit-utility-update-failures.toml": "030ccb62a8df51ea47da219665e9778773e53babd0a199d1d73278520e80e6cf",
     ".codex/agents/bkit-utility-update-knowledge.toml": "86c9003a0a21671b7f47303996dce90d46bfa45458711fe263b3a31dc8f927b0",
-    ".claude/agents/bkit-utility-update-decisions.md": "5d244260797609d44cbf9b2a5e54dada44a2475d587d86f0e4fc68a233fe1a41",
-    ".cursor/agents/bkit-utility-update-decisions.md": "1c9b3c11fd39dbd87ee1107d7caa20d41473c0716d72a745447c735ec4c1405c",
+    ".claude/agents/bkit-utility-update-decisions.md": "1df28e2b6d187fc17f4d084c649807525d241abfd71a6be1bdea7db7e5e67bc7",
+    ".cursor/agents/bkit-utility-update-decisions.md": "0ad595b6e8f67170b148a45bcad39ddda5b4d933b737190245e89809c95e16c4",
     ".claude/agents/bkit-utility-update-deferrals.md": "ec582b0b254b5bc8e892514e4cec614ef02b5c90d5347d1bbffcd83d4807a8ce",
     ".cursor/agents/bkit-utility-update-deferrals.md": "2f73b3793cbb5c4c1ab9e739d631a846ce054f9d1e488afd297e4b1300d5fef3",
     ".claude/agents/bkit-utility-update-failures.md": "aba210c2db920d39082ef4b1d3774388db12efde0613de2d47680d55c8650a87",
@@ -209,7 +209,7 @@
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "add15b1e78582e450e890d514820ba060cc6075de33580fbaf48154b131e4400",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
-    ".bkit/prompts.md": "f2f909ae16e308d98fe8029651f88bf49f0902f23ce76532c5226076040a136e",
+    ".bkit/prompts.md": "b3d2225fd1b36916a278be0cadb64a2d037b0ab5491754d7508fc1655e4704d2",
     ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
     ".bkit/workflows.md": "f7067ad8b96da07725af1382c7ca85648233213592748a0e6d719c42b943e690",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
diff --git a/.claude/agents/bkit-debug-failure-diagnose.md b/.claude/agents/bkit-debug-failure-diagnose.md
index b94f82449..c0dbf5b35 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -73,24 +73,25 @@ autoCompactWindow: 300000
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -103,22 +104,22 @@ autoCompactWindow: 300000
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index 5a4e29e05..d7869b865 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -82,25 +82,25 @@ autoCompactWindow: 300000
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.claude/agents/bkit-utility-update-decisions.md b/.claude/agents/bkit-utility-update-decisions.md
index 51b62e0e4..f0ae99418 100644
--- a/.claude/agents/bkit-utility-update-decisions.md
+++ b/.claude/agents/bkit-utility-update-decisions.md
@@ -65,6 +65,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.codex/agents/bkit-debug-failure-diagnose.toml b/.codex/agents/bkit-debug-failure-diagnose.toml
index 520b80d76..b1fe050d8 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -58,24 +58,25 @@ developer_instructions = """
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -88,22 +89,22 @@ developer_instructions = """
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index 136e2da09..cc124b250 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -69,25 +69,25 @@ developer_instructions = """
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.codex/agents/bkit-utility-update-decisions.toml b/.codex/agents/bkit-utility-update-decisions.toml
index 0009a3268..3b5bb79ca 100644
--- a/.codex/agents/bkit-utility-update-decisions.toml
+++ b/.codex/agents/bkit-utility-update-decisions.toml
@@ -52,6 +52,7 @@ developer_instructions = """
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.cursor/agents/bkit-debug-failure-diagnose.md b/.cursor/agents/bkit-debug-failure-diagnose.md
index 2d7e93671..ac5e2348f 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -70,24 +70,25 @@ tools:
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -100,22 +101,22 @@ tools:
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index a92a00a25..7fd46a851 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -79,25 +79,25 @@ tools:
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.cursor/agents/bkit-utility-update-decisions.md b/.cursor/agents/bkit-utility-update-decisions.md
index 255f6529e..fb9af7384 100644
--- a/.cursor/agents/bkit-utility-update-decisions.md
+++ b/.cursor/agents/bkit-utility-update-decisions.md
@@ -62,6 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.opencode/agents/bkit-debug-failure-diagnose.md b/.opencode/agents/bkit-debug-failure-diagnose.md
index 34719e392..75245b8e2 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -71,24 +71,25 @@ tools:
 5. Read `Strategy` from the input Context. **If** it is missing → set `Verdict` = `FAIL` in **Create**, change no other file, and stop. Apply the matching strategy:
    - `STANDARD` → run a targeted diagnosis.
    - `PIVOT` → identify why each earlier attempt failed.
-     - Answer explicitly: does this re-apply a prior commit SHA or debug log?
-     - **If** yes → state what new evidence makes it work this time.
-     - Take a different angle, and do not repeat an earlier attempt word for word.
+     - Answer: does this re-apply a prior commit SHA or debug log?
+     - **If** yes → state the new evidence that makes it work this time.
+     - Take a different angle; never repeat an earlier attempt.
    - `FINAL` → Diagnose again: check that this is the right problem, whether the plan is flawed and whether the root cause lies upstream, and compare the result with each earlier attempt.
    - **If** Context names `Repeat tests` → apply `PIVOT` or `FINAL` only to the failures of the tests it names, and give every other failure the `STANDARD` treatment.
    - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
-   - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
+   - Match rows from `summary` by symptom, error class or workflow step, then open each in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-7. Read the scar tissue: search the reverted commits that touch the candidate files.
+   - Also run `bkit ledgers query --ledger=decisions`: a decision row is a pointer; a departure needs evidence.
+7. Read the scar tissue: search reverted commits touching the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
-   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth, and do not theorise past it.
-   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → treat it as an environment problem, never as broken features.
+   - **If** live tests failed on a functional assertion → anchor the diagnosis on that real-boundary ground truth; do not theorise past it.
+   - **If** live tests could not reach their boundaries (auth, credential, connection, missing env) → it is an environment problem, never broken features.
    - Re-run narrower filters via Bash only when a hypothesis needs probing.
    - Absent evidence is not proof. Cap your confidence on the classes you did not check.
-9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
+9. Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 10. External signal:
     - **If** the failures look like external issues (third-party issues, dep-version regressions, vendor API or toolchain quirks) → read `context-web-*.md` first.
     - **If** `context-web-*.md` is absent, skipped, or stale against symptoms this pass surfaced → fall back to native web search tools:
@@ -101,22 +102,22 @@ tools:
     - Refuted hypotheses must remain. Do not delete them.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
-    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
+    - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the slugs under `Rot Signals`, one evidence line each.
     - Do not investigate beyond what the stack trace or root-cause analysis requires.
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with evidence.
 15. Blast-radius check:
-    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
-      - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
+    - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing, other shared code):
+      - Enumerate affected surfaces under `Blast Radius`, each with its compatibility verdict.
     - **If** a break is unhandled → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 16. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = the root cause is identified, the fix is concrete, the blast radius is handled, and `Rot Signals` is `None`.
-    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists at least one slug.
+    - `CONCERNS` = no `FAIL` condition holds, and at least one of these holds: the root cause is ambiguous but the fix is plausible, **or** the fix is not concrete, **or** `Rot Signals` lists a slug.
     - `FAIL` = `Strategy` is missing, **or** you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface.
 17. Escalation check: `Mode` defaults to `NORMAL`.
-    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary will crack it:
+    - **If** `Verdict` != `PASS` **and** the root cause cannot be localised from the evidence (no stack-trace or failing-assertion pinpoint) **and** only iterative instrument-fix-reverify against the real boundary cracks it:
       - Set `Mode` = `SOAK` via `Edit`.
       - Record a one-line reason in `Mode Reasoning`.
 
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index c61f7a94c..1831f92ab 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -80,25 +80,25 @@ tools:
    - `PIVOT` → apply the alternative-angle diagnosis as written.
    - `FINAL` → apply the re-diagnosed fix as written.
 6. Implement the remediations in `priority` order. For each remediation:
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - Apply the diagnosis's remediation steps by editing or creating source.
    - Apply them as written, without reinterpreting them, because the diagnosis already encodes the strategy's framing.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement the tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 7. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
-   - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
-   - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Dependency lockfile → take the rebase target's copy, then regenerate it.
+   - Task-runner / build config → merge both sides' tasks.
+   - Ordered migrations → resequence so new files sort after upstream ones.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
-9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
+   - **If** any declared live tests were failing → done only when those same live tests pass.
+9. **If** the last local test run has failures → document the errors and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs follow-up.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any step ends `BLOCKED` with no later `DONE`, **or** the last local test run fails. A flake that still fails on its last run counts here.
 
diff --git a/.opencode/agents/bkit-utility-update-decisions.md b/.opencode/agents/bkit-utility-update-decisions.md
index 3e74f6b21..71362765d 100644
--- a/.opencode/agents/bkit-utility-update-decisions.md
+++ b/.opencode/agents/bkit-utility-update-decisions.md
@@ -63,6 +63,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
+   - An owner row (`decided.by` `owner`, or a legacy row accepted by owner) is never rewritten, corrected or appended: record a contradicted one under `Left` with evidence.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/docs/testing.md b/docs/testing.md
index 6526a9979..878072a85 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1031,7 +1031,7 @@ Live provider probes are opt-in and use disposable issues or tickets under an ex

<!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers) | Ledger projection under `tracker: none`; deterministic / idempotent regenerate; status projection incl. `ABANDONED` hidden; fail-open exit 0 (malformed line skips only its row; absent ledger bootstraps; unwritable board left as-is); consumer text byte-unchanged; duplicate-line collapse; `## Shipped` capped at 10; marker repair; no tracker block rendered. |
-| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. Choices taken without the owner, headless through `dist/cli.js` (`BKIT_RUNTIME=GITHUB_ACTION`): the build apply, debug record and design `--from-grill` lines end in summaries listing every choice, the comment body and the final message carry the same section, ship rolls up a design grill assumption and a build assumed accept, and a pre-change status file still summarises. |
+| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. Choices taken without the owner, headless through `dist/cli.js` (`BKIT_RUNTIME=GITHUB_ACTION`): the build apply, debug record and design `--from-grill` lines end in summaries listing every choice, the comment body and the final message carry the same section, ship rolls up a design grill assumption and a build assumed accept, an agent decision row is appended with `--invocation`, gets `decided.by` `agent` with its step and goal in `docs/decisions.jsonl`, and is listed in its own run summary, and a pre-change status file still summarises. |
 
 ### Compliance grader test coverage
 
