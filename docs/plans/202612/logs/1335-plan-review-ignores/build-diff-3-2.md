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
index d0b99f6c3..d5abb8feb 100644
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
+    const listing = `${defer!.replace(/\s+--defer$/, "")} --json`;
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
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index af43e8526..c1fab641d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -417,3 +417,4 @@
 {"schema":3,"ts":1798259607382,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":35,"lastConfirmed":1798259607382}
 {"schema":3,"ts":1798211695879,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":6,"lastConfirmed":1798211695879}
 {"schema":3,"ts":1798211750998,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":5,"lastConfirmed":1798211750998}
+{"schema":3,"ts":1798276526284,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798276526284}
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
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 2f5daa3f1..18c773024 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -395,3 +395,4 @@
 {"schema":3,"ts":1798154584929,"firstTs":1798154584929,"updates":1,"kind":"failure","key":"oneline-cap-splits-surrogate-pair","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-review"},"references":["https://github.com/cbartens/bkit/issues/1354",".bkit/core/engine/shared/text.ts:44"],"summary":"oneLine's length cap cuts by UTF-16 code units, so it can leave a lone high surrogate before the ellipsis","description":"Found by the #1354 landing review on 24 Dec 2026: oneLine (.bkit/core/engine/shared/text.ts:44) caps with folded.length and folded.slice(0, max - 1), which count UTF-16 code units. Input: 198 x 'a' + U+1F600 + 'zzz' with max 200 yields a lone high surrogate before '…'. The output renders as a broken character in .bkit/advisories.md and other oneLine callers; it cannot forge advisory structure.","rootCause":"The cap counts and slices UTF-16 code units instead of code points, while the fold above already iterates code points with Array.from.","severity":"LOW","status":"OPEN"}
 {"schema":3,"ts":1798178104357,"firstTs":1798178104357,"updates":1,"kind":"failure","key":"shared-checkout-worktrees-integration-git-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":["#1289",".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts",".bkit/core/engine/commands/workflow/worktrees.integration.test.ts","docs/plans/202612/logs/1289-cursor-ignores-bkit/manager-diagnose-1.md","docs/plans/202612/logs/1300-manager-s-answer/build-group-gate-2-1.md"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Git-driving integration tests time out under machine load and pass on rerun","description":"In the 1300-manager-s-answer group 2 gate, six tests in shared-checkout.integration.test.ts and one in worktrees.integration.test.ts failed with git spawnSync ETIMEDOUT while other builds loaded the machine; bkit tests base found all seven passing on base d9257a726, and the same gate passed on its third run with no code change. In the 1289-cursor-ignores-bkit holistic gate, five cases across the same two files failed the same way at load 20-36: each test spent its own time limit so the last git call got 1-5 ms, both files passed when a later stage of the same run ran them again, and the one case also red on base 078cab0f8 failed there with the same ETIMEDOUT (manager-diagnose-1.md)."}
 {"schema":3,"ts":1798217530416,"firstTs":1798217530416,"updates":1,"kind":"failure","key":"design-summary-spike-fail-needs-apply-review-pass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-summary"},"references":["#1305",".bkit/core/engine/commands/workflow/summary.ts",".bkit/core/engine/commands/workflow/summary.test.ts",".bkit/core/.bkit/workflows.md",".bkit/core/engine/commands/workflow/step-table.ts","docs/plans/202612/logs/1305-compaction-re-read/manager-diagnose-1.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"The design summary keeps a spike FAIL as a failure whenever apply-review returns CONCERNS, even when the design absorbed every spike result.","description":"In the 1305-compaction-re-read design run, bkit workflows summary printed FAIL (failures 1) only because the spike step was FAIL and apply-review was CONCERNS. summary.ts:716-746 counts a spike FAIL as answered only when the later design-apply-review verdict is exactly PASS (line 741: r.verdict === \"PASS\" || (review && r.verdict === \"CONCERNS\"), where the CONCERNS allowance covers review rows only), and adds the unanswered spike FAIL as a failure at :785-791. Apply-review returns CONCERNS whenever one optional review item is skipped (bkit-design-update.md step 13), which says nothing about the spike, while design-v3-organised.md D4, D10, D11, D23 and D27 had adopted every spike result. The workflow docs disagree with the code and with each other: .bkit/core/.bkit/workflows.md:800 says a spike FAIL is not a Failure Path, :950 says a spike FAIL answered by apply-review is a CONCERNS reason, and only :538 (a passing design update) matches the code. summary.test.ts has no case for an apply-review CONCERNS after a spike FAIL; every apply-review row in its spike tests (near :349) is PASS. Resume is also unsafe after a FAIL summary: step-table.ts:53 gives design-summary no rule for a FAIL verdict, so resumePoint (step-table.ts:409-476) moves on to Step 11 past the failed gate. The run stopped at a manager hand-off, and the owner is asked whether to accept the design past the FAIL, as in decision 397-owner-accepts-reviewed-v3-design-over-spike-fail.","rootCause":"summary.ts:741 treats a spike FAIL as answered only by an apply-review PASS, although apply-review's CONCERNS verdict reflects skipped optional review items, not unapplied spike results.","remediation":"In summary.ts:716-746, accept an apply-review CONCERNS with no failures as answering a spike FAIL, keeping the existing concern for claims the spike left blocked or unsettled; add the missing summary.test.ts case; make workflows.md:538, :800 and :950 state the one rule the fix picks; decide whether step-table.ts:53 should stop resume on a FAIL summary instead of moving on to Step 11."}
+{"schema":3,"ts":1798278428777,"firstTs":1798278428777,"updates":1,"kind":"failure","key":"install-index-integration-cursor-brew-install-ask-intermittent","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["#1335",".bkit/core/engine/install/modules/index.integration.test.ts"],"category":"test","severity":"LOW","status":"OPEN","summary":"Two cases in .bkit/core/engine/install/modules/index.integration.test.ts failed once and then passed: a Cursor `brew install jq` command was allowed where the test expects ask, and the allowlist hook did not block as expected.","description":"Seen once by the group 3 code step of the 1335-plan-review-ignores build during `bkit tests changed`, while other worktrees held the tests lock. A later `pnpm bkit:test:file` of the same file passed 241/241 on dev (7c82a5c34) and on feat/1335-plan-review-ignores (98e39fd1a). Cause unknown; likely load or environment dependent."}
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
