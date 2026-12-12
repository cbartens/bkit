diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index c9ca5b546..0855d9e21 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -80,6 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index aaf12e6b0..4e9871002 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -93,7 +93,7 @@ tools:
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
index c6361312a..e75aeb397 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -815,6 +815,46 @@ process.exit(1);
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
+    const queried = runLine(`"{BKIT}" ledgers query --ledger=decisions --key=csv-over-json`);
+    expect(queried).toContain("csv-over-json");
+    expect(queried).toMatch(/decided:\s*\n\s*by: agent\s*\n\s*step: 6\s*\n\s*goal: Fewer tokens/);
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
index 0391fb7c3..e03dfc971 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -82,6 +82,7 @@ autoCompactWindow: 300000
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 5cb5550d5..c182370d4 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -95,7 +95,7 @@ autoCompactWindow: 300000
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
index a9107ce54..f1bf300ee 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11906,6 +11906,7 @@ Take a different angle, and do not repeat an earlier attempt word for word.
 Read the historical gotchas:
 Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
 **If** any opened rows match → add them to `Prior Knowledge`.
+Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 Read the scar tissue: search the reverted commits that touch the candidate files.
 **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 [existing-evidence-first] Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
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
index 38c39be71..b4d416be5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -23,8 +23,8 @@
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "2068aeebe6484b73ed19aa0b80117aeb4643a8697cadad5337848c6bc71e7d10",
     ".claude/agents/bkit-build-plan-verify.md": "ce451f7bc06c3de052c8495e2f55904c16a7eaa271f8d601f7ed30daa5bafeca",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "99724a98a9d4ff9ed9b278414cf11f9ab1114679d04efa339c07c08d7a0876d9",
-    ".claude/agents/bkit-debug-failure-remediate.md": "d23a990eabaf8fef7046220d7320239b0ccf151a91489367c31ead29cbbe8dda",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "955892d4001efb3d87dacd2608b1165398a4a1955147e33a5dd64dc120f51905",
+    ".claude/agents/bkit-debug-failure-remediate.md": "80f73d10b179cd9f1fded71f37e022c9eb19a484857a2326e551955ec8716a3a",
     ".claude/agents/bkit-debug-failure-soak.md": "5d5d23bf8719e2a3157ba17ab549df892ec4eab72e7f53e5fee76a9b0b19f8b1",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "386539e53fbc9119094068f3620e01a4a658f165419245910f1e2f153a5a015b",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "3addf4ee6dde008f1aeac2e93ab599e6b64dec0c749281dd28e8e9acf3d9e19c",
@@ -55,8 +55,8 @@
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "dc6a14e128749f570fbcf054ed9cc2b0f00517b64a9af1498945de728e503066",
     ".cursor/agents/bkit-build-plan-verify.md": "ca5db7a338b8ae7c18ba9e6a514cefbe4884498c89620d84c8c4e61e0ed78c61",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "e36ec03f52f7e73ee22ca4185144500c18f25a030feee9feb7bda66813c2a803",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "0b45314764b7ebca7ae2af296086626603aaa3864b37bdd144fddc18a6dd597c",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "c70f2a67eac53ea99395757f0affb5f0faed547551f89507c89371c66f10549a",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "222aa757a4e14f2dfdbde3e10afd597564f2e8bbfc0429b3a8aa0ff6149ece45",
     ".cursor/agents/bkit-debug-failure-soak.md": "7b65e222ac2776071c2f74ab88e476aeed0c0245d9fa01919a7739241131b180",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "a71c05bf03272314a7b1bea481726648a49abb7971263a0e60685efa49804d32",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "07852b48a20e926f393484cdf8dce52990dda29e053e668549ba33c0290b81ed",
@@ -81,8 +81,8 @@
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "866b3ce0e330d58c1945a311e587b3c2b3ad6833c8acfe9594e563dad7948bb9",
     ".opencode/agents/bkit-build-plan-verify.md": "8fc34baf1908c08a22f5030d16446fd66656be4b3b4bc8a14a1dc9302cce2828",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "7e1758695e359344bfe57eddad1a6f6d8a17ea5f9167a17988938b2de2e0e026",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "910a85d7f988f1efac53b370d7dfcea5ce5e3bee43e44241191f39238b8c19e3",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "fa979ae076a1e0318d1e74cc6b79912c30157a6a772f8ce0b8df52f0f6679c46",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "c169ab61a26e79356415f85ab05c93a5686612fd586ae05617e67cc2b745707a",
     ".opencode/agents/bkit-debug-failure-soak.md": "7c6fe2ca7d83e4cb563a5a2f8e8c96d2fbc7955d543e1eeb160020b242bcbadd",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "6185c6a7c62e67f277996b82949d3371c19aa93fb1d7f4d92ae9134e032cfc9d",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "d4bb044c42d4a741bbd42c96960c23225a510d961510dcce4959563642d8bd1d",
@@ -121,8 +121,8 @@
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "ab593ee2773a84533d6ee39087197ee274b2ecb5a1a71d535787be8db0abed59",
     ".codex/agents/bkit-build-plan-verify.toml": "ae55f1cede71ad42a02abf42b7639e0a9dd7180f5c2165fa85e4d17138584324",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "5f962f3c3c44775eca94cbb5d10837781a0a6b8d0cb2a97da326c2fdb47f748c",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "5433e41a7d8503170d5378c33d5a2e39bfe9b0ed53705492a19072abbcaedb1a",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "652a3a341286b185594f5f08f466f83e760da7d7401688e34198cc5afd17add6",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "600859fdcd8768919aee96a1334c868d85f65fff43782a992536d4d8dcc58598",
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
index b94f82449..3b0ed7743 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -83,6 +83,7 @@ autoCompactWindow: 300000
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index 5a4e29e05..d1dcb86f0 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -96,7 +96,7 @@ autoCompactWindow: 300000
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
index 520b80d76..eb01ea091 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -68,6 +68,7 @@ developer_instructions = """
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index 136e2da09..90f62ae3d 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -83,7 +83,7 @@ developer_instructions = """
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
index 2d7e93671..42ca79245 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -80,6 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index a92a00a25..c7aca06a3 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -93,7 +93,7 @@ tools:
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
index 34719e392..8d5f866ee 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -81,6 +81,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index c61f7a94c..491d2e4a9 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -94,7 +94,7 @@ tools:
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
+11. **If** the remediations are verified (the tests pass) **and** the work forced architecture or technology decisions → append one row per decision to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Pass `--step` and `--goal`; an owner departure stays open.
 12. Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. The caller records the header's `Strategy` on the step's row, and refuses the row without one.
 13. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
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
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 79f65e92e..1457040cf 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,7 +1,7 @@
 {
   "prompts": {
-    "ceiling": 83455,
-    "reason": "1180 group 2: design and plan prompts name the deciding Decision order step and goal (107 words the planned tests check)"
+    "ceiling": 83518,
+    "reason": "1180 group 3: debug prompts read active decisions and the corrector leaves owner rows (Task 11 lines)"
   },
   "workflows": {
     "ceiling": 56688,
