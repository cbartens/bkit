diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 6a50b4f4a..135b48ca2 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1153,7 +1153,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
-Local landing follows ship's list-and-defer route: it lists every open assumed accept and defers it, without asking a question.
+Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 5b9813b08..d3b00da0f 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -1361,6 +1361,22 @@ describe("managed-run ask-point authority", () => {
     expect(ship).not.toMatch(/Confirm Assumed Items/);
   });
 
+  it("local landing claims a deferral only where a command writes it", () => {
+    const command = "decisions pending --defer --root=<worktree>";
+    for (const doc of [CORE_WORKFLOWS_DOC, "docs/observability.md"]) {
+      const claims = readRepo(doc)
+        .split("\n")
+        .filter((line) => /local landing.*defer/i.test(line));
+      expect(claims.length, `${doc}: no line says local landing defers`).toBeGreaterThan(0);
+      for (const line of claims) {
+        expect(
+          line,
+          `${doc}: local landing claims a deferral without naming \`${command}\``,
+        ).toContain(command);
+      }
+    }
+  });
+
   it("rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table", () => {
     const coreParsed = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
     const renderedParsed = parseAuthorityTable(
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index d0b99f6c3..5d9b170fc 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -764,6 +764,29 @@ process.exit(1);
     expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
   });
 
+  it("a failed deferral keeps every item listed for the retry", () => {
+    buildThenSessionShip(DECISION_MD, "build.challenge");
+    const step = assumedItemsStep();
+    const defer = step.lines.find((l) => l.endsWith("--defer"));
+    expect(defer, "no --defer line in the assumed-items step").toBeDefined();
+    const listing = defer!.replace(/\s+--defer$/, "");
+    const countOf = (out: string) => (JSON.parse(out) as { count: number }).count;
+
+    // The ledger cannot take the deferral, so the first --defer fails.
+    const ledger = path.join(repo, "docs", "deferrals.jsonl");
+    fs.mkdirSync(ledger, { recursive: true });
+    const failed = sh(fillLine(defer!));
+    expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
+    expect(statusRowsOf().filter((r) => "deferred" in r)).toEqual([]);
+
+    // The ledger is writable again: the retry still lists the item and defers it.
+    fs.rmSync(ledger, { recursive: true, force: true });
+    expect(countOf(runLine(listing))).toBe(1);
+    runLine(defer!);
+    expect(needsDecision()).toHaveLength(1);
+    expect(String(needsDecision()[0]!.key)).toMatch(/^412-export-csv-assumed-/);
+  });
+
   it("CLI decision provenance survives persistence and resume", () => {
     const rel = (name: string) => `${LOG_REL}/${name}`;
     const statusRows = () =>
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 281b187d5..b6504d88f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -2103,6 +2103,7 @@ export const decisionsCommand: CommandSpec = {
         );
         const items: Record<string, unknown>[] = [];
         const rows: Record<string, unknown>[] = [];
+        const answers: { abs: string; it: ReturnType<typeof decisionItems>[number] }[] = [];
         for (const abs of files) {
           const rel = path.relative(top, abs);
           const merged = decisionItems(readIf, abs);
@@ -2118,16 +2119,19 @@ export const decisionsCommand: CommandSpec = {
             });
             if (ctx.flags.defer === true) {
               rows.push(deferralRow(rel, it));
-              answerRow(abs, ctx.cwd, it.n, it.decision ?? "Accept (assumed)", "ship", {
-                workflow: "ship",
-                assumed: true,
-                rejected: it.rejected,
-                deferred: "needs-decision",
-              });
+              answers.push({ abs, it });
             }
           }
         }
         const deferred = rows.length > 0 ? appendLedgerRows(top, "deferrals", rows).keys : [];
+        for (const { abs, it } of answers) {
+          answerRow(abs, ctx.cwd, it.n, it.decision ?? "Accept (assumed)", "ship", {
+            workflow: "ship",
+            assumed: true,
+            rejected: it.rejected,
+            deferred: "needs-decision",
+          });
+        }
         ctx.emit({ items, count: items.length, deferred });
         return EXIT.OK;
       },
diff --git a/.bkit/version b/.bkit/version
index 3efbb3da1..77e3f394e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "d63d554846791876ac5819e3ae55716bc13bc5fa478329b5915171542c73d12f",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "048f029760d7f56afe6b0710cb2aa46fb0d7866b14218bb9c3e6996d2fedc285",
+    ".bkit/workflows.md": "72825cc93f6dede5973049d3e7549f501a073277b1046c4496b1fcd83e192147",
     ".bkit/README.md": "2d3b3020fa2d34a0cdbb52894df972b92ac9b39c15d499990bd703baa5694af6",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a02ce417b..ad3b53325 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1153,7 +1153,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
-Local landing follows ship's list-and-defer route: it lists every open assumed accept and defers it, without asking a question.
+Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index f9a642dae..1adc0794d 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -1717,6 +1717,7 @@ export const decisionsCommand = {
                 const suppressedPlan = suppressedPlanReviewFiles(readIf, path.join(logDir, "status.jsonl"), files);
                 const items = [];
                 const rows = [];
+                const answers = [];
                 for (const abs of files) {
                     const rel = path.relative(top, abs);
                     const merged = decisionItems(readIf, abs);
@@ -1734,16 +1735,19 @@ export const decisionsCommand = {
                         });
                         if (ctx.flags.defer === true) {
                             rows.push(deferralRow(rel, it));
-                            answerRow(abs, ctx.cwd, it.n, it.decision ?? "Accept (assumed)", "ship", {
-                                workflow: "ship",
-                                assumed: true,
-                                rejected: it.rejected,
-                                deferred: "needs-decision",
-                            });
+                            answers.push({ abs, it });
                         }
                     }
                 }
                 const deferred = rows.length > 0 ? appendLedgerRows(top, "deferrals", rows).keys : [];
+                for (const { abs, it } of answers) {
+                    answerRow(abs, ctx.cwd, it.n, it.decision ?? "Accept (assumed)", "ship", {
+                        workflow: "ship",
+                        assumed: true,
+                        rejected: it.rejected,
+                        deferred: "needs-decision",
+                    });
+                }
                 ctx.emit({ items, count: items.length, deferred });
                 return EXIT.OK;
             },
diff --git a/docs/observability.md b/docs/observability.md
index 58113d4e2..4e59d113d 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -39,7 +39,7 @@ flowchart LR

<!-- prettier-ignore -->
 | Signal | Producer | Where to read it |
 | --- | --- | --- |
 | Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
-| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral; neither waits for an answer. |
+| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral (local landing runs `decisions pending --defer --root=<worktree>` before it lands); neither waits for an answer. |
 | Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
 | Compaction close counts & mid-step flag | `bkit workflows close` and `bkit stats` | `outcome.context` (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) in `.bkit/stats.jsonl`, `### Compaction recommendations` and the `> 1/5` mid-step hook decision flag in `bkit stats`, and undelivered-advice warnings on stderr (`[bkit-workflows]`). |
 | Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
