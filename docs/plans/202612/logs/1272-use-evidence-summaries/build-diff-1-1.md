diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md
index 914ef60a3..9356f125f 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md
@@ -71,7 +71,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -80,7 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -95,10 +95,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -106,7 +107,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -183,27 +184,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index 23189ff94..41d59cea2 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -71,7 +71,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -80,7 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -95,10 +95,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -106,7 +107,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -183,27 +184,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index add77cfe8..2cac3d1d3 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -428,7 +428,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
-| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
+| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output ends with `Causes Checked`, one append-only `Cause {N}` block per cause (`Check`, `Evidence`, `Result`); refuted and inconclusive checks remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
 | `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
 | `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths and owner-Stop paths. |
diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index 84fda2dba..82a60dc50 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -7,7 +7,8 @@
 // copies. Refuses "get around / get past" wordings, and "forged" / "smuggled" in engine
 // sources. Each failure names `file:line`. It never reads `.bkit/instructions.md` as prose,
 // because its `retired` blocks keep the old wording on purpose; the register is read only
-// for the one retired rule id.
+// for the one retired rule id. It also refuses agent prompts that ask for a running record of
+// reasoning.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
@@ -281,6 +282,65 @@ function sectionText(lines: string[], start: RegExp): string {
   return (end < 0 ? rest : rest.slice(0, end)).join("\n");
 }
 
+/** Wording that asks an agent for a running record of its reasoning. */
+const REASONING_RECORD: RegExp[] = [
+  /\bReAct\b/,
+  /^#{1,6} Reason\s*$/,
+  /\b(record|keep|log)\b.*\b(every|each|all) hypothes[ie]s\b/i,
+  /\brunning record\b/i,
+];
+
+function reasoningRecordHits(sources: Source[]): string[] {
+  return REASONING_RECORD.flatMap((p) => findHits(sources, p));
+}
+
+describe("agent prompts ask for evidence, not reasoning", () => {
+  const PR = `${CORE}/prompts`;
+  const DIAGNOSE = `${PR}/bkit-debug-failure-diagnose.md`;
+
+  it("agent prompts ask for checks and evidence, not a running record of reasoning", () => {
+    const refused = [
+      "[Append-only ReAct blocks, one per hypothesis.]",
+      "#### Reason",
+      "11. Record every hypothesis in **Create**, dismissed ones included:",
+      "Keep a running record as you go.",
+    ];
+    expect(reasoningRecordHits([{ rel: "refused.md", lines: refused }])).toHaveLength(
+      refused.length,
+    );
+    const prompts = mdIn(PR).map((rel) => ({ rel, lines: readLines(rel) }));
+    expect(prompts.map((s) => s.rel)).toContain(DIAGNOSE);
+    expect(reasoningRecordHits(prompts)).toEqual([]);
+
+    const diagnose = readLines(DIAGNOSE);
+    expect(diagnose.filter((l) => /^## /.test(l)).at(-1)).toBe("## Causes Checked");
+    const report = sectionText(diagnose, /^## Causes Checked$/);
+    expect(report).toMatch(/^### Cause \{N\}/m);
+    for (const heading of ["Check", "Evidence", "Result"]) {
+      expect(report).toMatch(new RegExp(`^#### ${heading}$`, "m"));
+    }
+    const process = diagnose.slice(
+      diagnose.indexOf("**Process:**"),
+      diagnose.indexOf("**Output format:**"),
+    );
+    expect(process.join("\n")).toMatch(/inconclusive/i);
+    expect(diagnose.join("\n")).not.toContain("`Hypotheses`");
+  });
+
+  it("a short explanation of a verdict is allowed", () => {
+    const allowed = [
+      "## Mode Reasoning",
+      "## Verdict Reasoning",
+      "Record a one-line reason in `Mode Reasoning`.",
+      "Refuted hypotheses must remain. Do not delete them.",
+    ];
+    expect(reasoningRecordHits([{ rel: "allowed.md", lines: allowed }])).toEqual([]);
+    const diagnose = readLines(DIAGNOSE);
+    expect(diagnose).toContain("## Mode Reasoning");
+    expect(reasoningRecordHits([{ rel: DIAGNOSE, lines: diagnose }])).toEqual([]);
+  });
+});
+
 describe("design and plan sources follow the Decision order", () => {
   const WF = `${CORE}/workflows`;
   const PR = `${CORE}/prompts`;
diff --git a/.bkit/core/prompts/bkit-debug-failure-diagnose.md b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
index 308c6e841..cdb2ca9d1 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -72,7 +72,7 @@ maxTurns: 200
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -81,7 +81,7 @@ maxTurns: 200
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -96,10 +96,11 @@ maxTurns: 200
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -107,7 +108,7 @@ maxTurns: 200
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -184,27 +185,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d849641d3..f54bf890b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12574,12 +12574,12 @@ End **Create** with the caller's resume line and any `Next step:` line.
 ```text
 **Role:** Senior debug engineer specialising in CI / runtime failure root-cause analysis.
 When relevant, also check `docs/observability.md` and `docs/architecture.md`.
-Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
 **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
 Read the historical gotchas:
 Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
 **If** any opened rows match → add them to `Prior Knowledge`.
-Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 Read the scar tissue: search the reverted commits that touch the candidate files.
 **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 [existing-evidence-first] Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -12590,7 +12590,8 @@ Read the scar tissue: search the reverted commits that touch the candidate files
 Check dependency versions: **If** the investigation surfaces a version-shaped hypothesis (dep mismatch, recent bump, runtime drift) → check the tool's own `{TOOL} --version`, the OS package manager for system tools (e.g. `brew info`, `apt show`), and `pnpm bkit:deps:outdated`.
 External signal:
 **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-Record every hypothesis in **Create**, dismissed ones included:
+Record each cause checked in **Create**, dismissed ones included:
+Inconclusive checks remain too.
 **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 Rot-signal check:
 **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -12598,7 +12599,7 @@ Rot-signal check:
 Scope-split:
 **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
 [scope-discipline] **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 Blast-radius check:
 **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
 Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 55a0651f3..7ba7845e3 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -428,7 +428,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
-| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output uses append-only ReAct `Hypothesis {N}` blocks; refuted hypotheses must remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
+| `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output ends with `Causes Checked`, one append-only `Cause {N}` block per cause (`Check`, `Evidence`, `Result`); refuted and inconclusive checks remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
 | `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
 | `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths and owner-Stop paths. |
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..f17c2df76 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -23,7 +23,7 @@
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "c95e59bab51ac81605dc0764a919c14f9003e88c9034d704e31c6a3e4b77ad52",
     ".claude/agents/bkit-build-plan-verify.md": "be2099c4a11dfc4f2474889a52512f35ad4024382d992c36940990b287c5510a",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "80202fa0319f0bc51279a1744204a19af1616bd872c7904a80e81ebe26e85bac",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "226c9a1955adadbd04b7315a65cf46761706c7a591508316946a2f4a03929338",
     ".claude/agents/bkit-debug-failure-remediate.md": "f40b49ed3086dc6df2e3c485b61d582bc249ff5f73c8a5fdf0e20ee8e96f224c",
     ".claude/agents/bkit-debug-failure-soak.md": "3a889de210d8c8b89f934577fc7fcb265ab7557f97a7ad64124bad9915afe7cf",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "2fbfa458b334932ba2254e32b2fb35565af87eedc9be0738349f6381cae72460",
@@ -55,7 +55,7 @@
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ae176c87d8380edf8ce26b6a63ac2d1ad6f9a651547e42c75e00c0ceb8f8d853",
     ".cursor/agents/bkit-build-plan-verify.md": "8386327858401146c915efa64adc5366fd22af24916054c007a5d57f33d77cf8",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "950754bb906f194549ac4044509cbda0d815a668d62f5f22074a84a13345bdad",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "6a740063fb9a6596038f4f23e5bb3416184863d79a0445016c4f27c3aae459b5",
     ".cursor/agents/bkit-debug-failure-remediate.md": "64a3916b9a3578b5952068b5d1591b15cd4fe71db4d10a978778563114728058",
     ".cursor/agents/bkit-debug-failure-soak.md": "572bda54776c45eb35be9c484dcaabd311a51664091308e75eec9cf7aab1bbed",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "3c385e260f9f9f794d07615c07f2eae5a5c444e4330845bcaea6a29806e0555a",
@@ -81,7 +81,7 @@
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "be70eaf8a5fcd20def220bd8c0c62f71e01f11089e685563d39a038dff1c8209",
     ".opencode/agents/bkit-build-plan-verify.md": "3d9d75690574a413cb44100541cc9760ffad4fd6eee075e40e741482ec30158e",
     ".opencode/agents/bkit-debug-abort-handover.md": "935f2866546155718f9a4eb8c0342c023ba7863aef919c3b96e836f7637f7a97",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "c5d8e8eec32f4cecb8f5acc33bf51d364404e8b462faa5f47f988fd261213053",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "497def957f5492a4114c8020cc5eb524aa13703331973946bcc1178316f80713",
     ".opencode/agents/bkit-debug-failure-remediate.md": "306481abac2c72b57ed656fdb74697892ee3d2ef3cb06c872ed9ece6346b6211",
     ".opencode/agents/bkit-debug-failure-soak.md": "50f9b898d73f2871427a8c63d5e401847e802f443191d7b94c3fccb3d6dd24db",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "85d922342be01f8a224caee0f81f24b99ba4df3058e7b1068d646282c06ec5e8",
@@ -121,7 +121,7 @@
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fe1e5a4fe46905199159d48d5c6914f6ec8e358fc57862c2b89c619ba3d8bd24",
     ".codex/agents/bkit-build-plan-verify.toml": "95699519a2307359ba0ff4f62cd727ea56c2733791c17148d316d7fcad6fd7ca",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "840abaf2add905b1ccc8a585c1bbae65c961111f1ad9456213d15607c580540d",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "442fce188053ee3b5e049d8520f43a4b59ac8452da92972199509eb830bb51f0",
     ".codex/agents/bkit-debug-failure-remediate.toml": "e59c05da57f86e98cd68e81f6f16eb00e0f6752378133ee5e93a055e8103baa5",
     ".codex/agents/bkit-debug-failure-soak.toml": "7bd202a3640ecb8f082322bec7b42b531e13efa142108ca2cae5e466907af6ea",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "24106e5c8e6ef961d5bc611677d48fed56c10e6321b77903843e05222b2a25e6",
@@ -209,7 +209,7 @@
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
-    ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
+    ".bkit/prompts.md": "f6e3e860a854ddd069997a70031e7b3297015e52f808d3bf0abd87b7e65a0db3",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
@@ -267,13 +267,13 @@
     ".opencode/agents/bkit-build-test-proof.md": "0d10dfd433f8a9ca11d6f29a03fe308a15806b2eef47f04d9e4126823e7d5c81",
     ".codex/agents/bkit-build-test-proof.toml": "abe718d46fddb48da5b7d7b40a43a2cd48e1e52f04fbd95fedaac32be24ae4da",
     ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "636951d0061962ee297b196fef8e4cfa4f3a8e3f235041cc0a532e01c2a0f36c",
-    ".claude/agents/bkit-debug-failure-diagnose-raised.md": "713925dd94df4310923bfa0cc3ac7c8fb9229f4ecf16108c78c121fe824e3265",
+    ".claude/agents/bkit-debug-failure-diagnose-raised.md": "e8bc624aae3cc82c656363908c047d12098b5b5c429524cff0886fd2e09fa7f3",
     ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "083b2920153751f5cc3379b2d60678e343afbdea05a8ea5484d363c514fcc7a9",
-    ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "df396f680a4991072544d138e1e6070fb81d873289d669ac29e6d6e7498455b0",
+    ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "22aef3c5c54cc9976a34c7b6ac921785403f7107fb6eef0cc595bfbb36b2ae4a",
     ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "52bb916f3bef869660c6cd5adf7cf83dfb91ef6fa3d10ae95c2be416df36fcde",
-    ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "6703687b34293415113ef423ad4a319d2421bd16a0eaf4d3100785417b6fd6c4",
+    ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "b017b5375da28cd4452748f6806a5d806d228b6263262acc45849971f0b1e4cc",
     ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "0f19f22ac97b09d10ea843e0ea1db37cb840087525d0318c3777689eeaa2f18a",
-    ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "e7b61ed127cc2adf8edde39552eee5834afab78fa058b4dcd06573d9ecb3874c"
+    ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "a070c487f2562f08acc9e622e05e4d81d804f62f4f8c8eeff8f73b9bdd70437b"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/agents/bkit-debug-failure-diagnose-raised.md b/.claude/agents/bkit-debug-failure-diagnose-raised.md
index 4845a0319..c64bf4dc0 100644
--- a/.claude/agents/bkit-debug-failure-diagnose-raised.md
+++ b/.claude/agents/bkit-debug-failure-diagnose-raised.md
@@ -74,7 +74,7 @@ autoCompactWindow: 400000
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -83,7 +83,7 @@ autoCompactWindow: 400000
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -98,10 +98,11 @@ autoCompactWindow: 400000
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -109,7 +110,7 @@ autoCompactWindow: 400000
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -186,27 +187,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.claude/agents/bkit-debug-failure-diagnose.md b/.claude/agents/bkit-debug-failure-diagnose.md
index 2a5e67762..f8ff5ca59 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -74,7 +74,7 @@ autoCompactWindow: 400000
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -83,7 +83,7 @@ autoCompactWindow: 400000
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -98,10 +98,11 @@ autoCompactWindow: 400000
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -109,7 +110,7 @@ autoCompactWindow: 400000
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -186,27 +187,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.codex/agents/bkit-debug-failure-diagnose-raised.toml b/.codex/agents/bkit-debug-failure-diagnose-raised.toml
index d4d628abc..de7b441d7 100644
--- a/.codex/agents/bkit-debug-failure-diagnose-raised.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose-raised.toml
@@ -59,7 +59,7 @@ developer_instructions = """
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -68,7 +68,7 @@ developer_instructions = """
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -83,10 +83,11 @@ developer_instructions = """
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -94,7 +95,7 @@ developer_instructions = """
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -171,27 +172,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.codex/agents/bkit-debug-failure-diagnose.toml b/.codex/agents/bkit-debug-failure-diagnose.toml
index 7b907a798..c857689ed 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -59,7 +59,7 @@ developer_instructions = """
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -68,7 +68,7 @@ developer_instructions = """
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -83,10 +83,11 @@ developer_instructions = """
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -94,7 +95,7 @@ developer_instructions = """
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -171,27 +172,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.cursor/agents/bkit-debug-failure-diagnose-raised.md b/.cursor/agents/bkit-debug-failure-diagnose-raised.md
index dc35e4839..b87525726 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose-raised.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose-raised.md
@@ -71,7 +71,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -80,7 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -95,10 +95,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -106,7 +107,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -183,27 +184,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.cursor/agents/bkit-debug-failure-diagnose.md b/.cursor/agents/bkit-debug-failure-diagnose.md
index 7e36e3df1..c8145b320 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -71,7 +71,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -80,7 +80,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -95,10 +95,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -106,7 +107,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -183,27 +184,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.opencode/agents/bkit-debug-failure-diagnose-raised.md b/.opencode/agents/bkit-debug-failure-diagnose-raised.md
index 1c9a68f50..ba71c3b4e 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose-raised.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose-raised.md
@@ -72,7 +72,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -81,7 +81,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -96,10 +96,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -107,7 +108,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -184,27 +185,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/.opencode/agents/bkit-debug-failure-diagnose.md b/.opencode/agents/bkit-debug-failure-diagnose.md
index f71fd409e..3b1de0802 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -72,7 +72,7 @@ tools:
 5. Separate first attempts from retries:
    - For each failure in `Repeat tests` or attempted in a prior diagnosis log:
      - Identify why each earlier attempt failed in `Prior Attempts Reviewed` and try a different approach.
-     - Answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
+     - Answer in `Causes Checked` whether a candidate fix re-applies an earlier commit or debug log without new evidence.
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
@@ -81,7 +81,7 @@ tools:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
    - **If** any opened rows match → add them to `Prior Knowledge`.
-   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Hypotheses`.
+   - Also run `bkit ledgers query --ledger=decisions --status=ACTIVE --brief`, paging and matching the same way: a decision row is a pointer; a departure needs evidence in `Causes Checked`.
 7. Read the scar tissue: search the reverted commits that touch the candidate files.
    - **If** a match shows what was tried and why it was reverted → add it to `Prior Knowledge`.
 8. Investigate the inputs: CI logs, the diff against the last passing CI run, local and E2E test results, runtime logs and related issues.
@@ -96,10 +96,11 @@ tools:
       - Run at most 3 searches, with external terms only.
       - State the URL and a verbatim quote for every claim.
     - **If** neither is reachable → add `NOT CHECKED: web research unreachable — <why>` to `Prior Knowledge`, never `None`, for the caller to log as friction.
-11. Record every hypothesis in **Create**, dismissed ones included:
-    - For each hypothesis, append the entry at EOF with Bash `echo {log entry} >> {output}`.
+11. Record each cause checked in **Create**, dismissed ones included:
+    - For each cause, append the entry at EOF with Bash `echo {log entry} >> {output}`.
       - **If** the entry spans several lines → append it with a heredoc instead.
-    - Refuted hypotheses must remain. Do not delete them.
+    - Refuted causes must remain. Do not delete them.
+    - Inconclusive checks remain too.
     - **If** `Result` is unknown when you append → write `PENDING`, and set it later via `Edit`.
 12. Rot-signal check:
     - **If** the stack trace or root-cause analysis shows any rot pattern on the path (`architecture, hotpath, config, reliability, observability, debt, dead-code, deps, security, tests, docs-drift`) → list the applicable slugs under `Rot Signals`, with one line of evidence per match.
@@ -107,7 +108,7 @@ tools:
 13. Scope-split:
     - **If** the inputs name a file as a work target → it is in scope, so add it to `Recommended Remediation`.
     - **Else** → a file that appears only in failure logs or error traces is out of scope, so add it to `Out-of-Scope Recommendations` with a one-line rationale.
-14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Hypotheses` with new evidence.
+14. Anti-recurrence check: **If** any `Recommended Remediation` resembles a reverted attempt → pivot, or justify the retry in `Causes Checked` with new evidence.
 15. Blast-radius check:
     - **If** the effects of `Recommended Remediation` reach beyond the modified files (loaders, schemas, public contracts, shared utilities, config globals, middleware, routing — anything other code depends on):
       - Enumerate the affected surfaces under `Blast Radius`, each with its compatibility verdict.
@@ -184,27 +185,23 @@ Mode: NORMAL | SOAK [Default `NORMAL`.]
 
 [The commands the remediator should run to confirm the fix. Initially set to `PENDING`.]
 
-## Hypotheses
+## Causes Checked
 
-[Append-only ReAct blocks, one `Hypothesis {N}` per hypothesis. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[Append-only blocks, one `Cause {N}` per cause. Empty in the stub, filled by Bash `echo >>` as the work goes.]
 
-### Hypothesis {N}: [one-line claim]
+### Cause {N}: [one-line claim]
 
-#### Reason
+#### Check
 
-[Why this hypothesis, given the symptoms and prior knowledge]
+[The test, command, file read or diff inspection performed, or a dismissal without a test: `Dismissed a priori — see {key}`]
 
-#### Act
+#### Evidence
 
-[The test, command, file read or diff inspection performed, or an untested dismissal: `Dismissed a priori — see {key}`]
-
-#### Observe
-
-[Concrete log lines, command output or stack traces, quoted word for word from the logs or test outputs, secrets redacted. Do not paraphrase.]
+[Log lines, command output or stack traces, quoted word for word, secrets redacted, or the settling ledger row's `{key}`. Do not paraphrase.]
 
 #### Result
 
-CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification. Initially set to `PENDING`.]
+CONFIRMED | REFUTED | INCONCLUSIVE — [One-line justification; `INCONCLUSIVE` names the unknown. Initially set to `PENDING`.]
 ```
 
 > ⛔ **STOP** once `Verdict` and `Mode` are set. Do not apply fixes or change code.
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..13dd1c1ff 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -929,7 +929,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/vitest-timeout-budget.integration.test.ts` | Integration | A nested Vitest run with `CI=1` and `vitest.setup.ts`: a file-level `localLimit(60_000)` and `tierTimeouts(true)` read the CI values (60000, 30000), because the setup records `BKIT_LIMIT_FACTOR` before it clears `CI`. |
 | `.bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts` | Integration | A nested Vitest run with `vitest.setup.ts`: pins `COREPACK_HOME` from the host `XDG_CACHE_HOME` before redirecting `XDG_CACHE_HOME` to a temp worker folder, sets `COREPACK_ENABLE_NETWORK` and `COREPACK_DEFAULT_TO_LATEST` to `0`, and keeps an explicit `COREPACK_HOME` unchanged. |
 | `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts` | Unit | Guards tracked test files and scripts against symlinking a whole `node_modules` directory into a scratch folder outside the four read-only allowlisted sites (`check-dist.integration.test.ts`, `bkit-check-dist.mjs` and both `bkit-graphify.sh` copies), asserts none of those sites invokes a package manager (`pnpm`, `npm`, `yarn`, `bun`), and runs negative controls on JS and shell snippets. |
-| `.bkit/core/engine/audits/repo/agent-wording.test.ts` | Unit | Scans the agent-read markdown sources (the rules block, `.agents`, prompts, workflows, `.bkit` docs and doc templates, never `.bkit/instructions.md` except for the retired rule id), the hook `.js` and engine `.ts` sources, and the installed copies under `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/` and three `.bkit/*.md` files. Refuses wordings that describe an agent as getting around or past a check, faking subagent work, bypassing a gate, or faking, fabricating or tampering, and `forged` / `smuggled` in engine sources; each hit names `file:line`, and exemptions carry a reason. |
+| `.bkit/core/engine/audits/repo/agent-wording.test.ts` | Unit | Scans the agent-read markdown sources (the rules block, `.agents`, prompts, workflows, `.bkit` docs and doc templates, never `.bkit/instructions.md` except for the retired rule id), the hook `.js` and engine `.ts` sources, and the installed copies under `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/` and three `.bkit/*.md` files. Refuses wordings that describe an agent as getting around or past a check, faking subagent work, bypassing a gate, or faking, fabricating or tampering, and `forged` / `smuggled` in engine sources; each hit names `file:line`, and exemptions carry a reason. Also refuses agent prompts that ask for a running record of reasoning (the word `ReAct`, a `Reason` heading, recording every hypothesis or a running record). |
 | `.bkit/core/engine/audits/repo/vitest-test-lock.test.ts` | Unit | Raw Vitest heavy/light decisions, live nested owners, CI and watch; `testWorkers` reads the script's `slots` output (4 workers on 10 local cores, cores - 1 with `BKIT_TEST_SLOTS=1` or a cloud runtime, no limit under CI), an inherited `BKIT_TEST_WORKERS` wins, and a script that prints no worker count throws. |
 | `.bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts` | Integration | Real holder contention, readiness diagnostics, lock lifetime, teardown and nested setup; with slots unset on 10 cores, the global setup takes `tests.2.lock` beside a `tests.lock` holder, waits only while both slots are held, and a gate and a raw run started together both hold a slot with four workers each; `testWorkers` finds the lock script when the process starts in a subfolder; a raw run whose lock holder exits before teardown (here at the hold limit) fails at once naming the tests lock. |
 | `.bkit/core/engine/commands/install/doctor.integration.test.ts` | Integration | `bkit doctor` exit 0 and Phase 1 and Phase 3 advisory replay. |
