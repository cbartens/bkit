diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index f828a4c6e..b6bf761cb 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1079,7 +1079,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
 
 - **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
-- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree>`).
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`).
 - **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
 - **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
 
@@ -1153,7 +1153,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
-Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question.
+Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question. A non-zero exit stops the landing: the build does not land with its deferrals unwritten.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index d5abb8feb..0d5bc4a10 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -787,6 +787,32 @@ process.exit(1);
     expect(String(needsDecision()[0]!.key)).toMatch(/^412-export-csv-assumed-/);
   });
 
+  it("the local landing deferral command runs as documented", () => {
+    buildThenSessionShip(DECISION_MD, "build.challenge");
+    const doc = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", ".bkit", "workflows.md"),
+      "utf-8",
+    );
+    const sentence = doc.split("\n").find((l) => l.startsWith("Local landing follows"));
+    expect(sentence, "workflows.md has no local-landing line").toBeDefined();
+    const span = [...sentence!.matchAll(/`([^`]+)`/g)]
+      .map((m) => m[1]!)
+      .find((s) => s.startsWith("bkit decisions pending --defer"));
+    expect(span, "the local-landing line names no deferral command").toBeDefined();
+
+    const command = span!
+      .replace(/^bkit /, `"${bkitBin}" `)
+      .replaceAll("<worktree>", repo)
+      .replaceAll("<FID>", WF_FID)
+      .replaceAll("<YYYYMM>", WF_MONTH);
+    expect(command).not.toMatch(/<[A-Za-z]+>/);
+    const res = sh(command);
+    expect(res.status, `${command}\n${res.stdout}\n${res.stderr}`).toBe(0);
+    const deferred = needsDecision();
+    expect(deferred).toHaveLength(1);
+    expect(String(deferred[0]!.key)).toMatch(/^412-export-csv-assumed-/);
+  });
+
   it("CLI decision provenance survives persistence and resume", () => {
     const rel = (name: string) => `${LOG_REL}/${name}`;
     const statusRows = () =>
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b227c2bc6..a80ad2bbf 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2338,10 +2338,6 @@ Clause section lines:
 ```
 
 ```retired
-**Owner-only questions:** A choice another rule reserves (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner; hold only the affected work. NEVER answer one yourself.
-**Owner-only questions:** A choice another rule reserves for the human (protected-file approval, test exception, word-limit raise), a harmful check, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner; hold only the affected work. NEVER answer one yourself.
-**Owner-only questions:** A choice another rule reserves for the human (a protected-file approval, test exception or word-limit raise), a check that could cause harm, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, or accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
-**Owner-only questions:** A choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, an item with no recommended option or left open by `Decision order`, an owner-decision departure or scope change, an unclassifiable question, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 **Owner-only questions:** These are owner-only: a choice another rule reserves for the human, a check that could cause harm, a higher escalation cap, a plan review whose `ask` is `true`, an item with no recommended option, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding. Ask the owner, and hold only the affected work. NEVER answer one yourself.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index a63028d4d..02061c532 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "d63d554846791876ac5819e3ae55716bc13bc5fa478329b5915171542c73d12f",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "8d6155b702e3b080effebf5b43f57915d3d82c6ee30c4ecad1d33066b447f4f4",
+    ".bkit/workflows.md": "224a838460aa776b08fac7b46349fc51e6e47519c196bf85aaad12d057107f28",
     ".bkit/README.md": "2d3b3020fa2d34a0cdbb52894df972b92ac9b39c15d499990bd703baa5694af6",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 685128f6c..4fbc727f1 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1079,7 +1079,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
 
 - **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
-- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree>`).
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words. A verdict built on a manager answer reads CONCERNS, never PASS, and ship and local landing report and defer every such assumption (local landing runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`).
 - **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
 - **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
 
@@ -1153,7 +1153,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
-Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question.
+Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question. A non-zero exit stops the landing: the build does not land with its deferrals unwritten.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 4e2621bf0..07e026fec 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -923,3 +923,4 @@
 {"schema":3,"ts":1798281111961,"firstTs":1798259571951,"updates":2,"kind":"deferral","key":"1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1335-plan-review-ignores","TASK 13: fixed, path replaced with a consumer checkout in the committed logs"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path","description":"Out-of-goal MEDIUM build challenge finding at docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10: Landing this branch publishes another consumer's repository name, feature worktree and absolute checkout path in the public repo, because the committed holistic-gate log keeps a machine-lock wait line that names the lock holder by its path. Done when: Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.. Tests: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line, written while a second caller waits, holding the first holder's absolute checkout path","remediation":"Before the branch lands, `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md` and every other committed file of this run name no consumer repository, feature worktree or checkout path outside this repo (the holder is named by its run label and feature id only, or the path is redacted); the fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.","source":"docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md:10","status":"CLOSED"}
 {"schema":3,"ts":1798297641302,"firstTs":1798297641302,"updates":1,"kind":"deferral","key":"1335-plan-review-ignores-challenge-low-bkit-core-engine-commands-workflow-summary-ts-822-84407f45","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1335-plan-review-ignores"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A managed debug run whose loop question the manager answers still closes with a PASS summary, though Success Criterion 6 and the new Group 2 sentence say every verdict built on a manager answer reads CONCERNS","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:822: A managed debug run whose loop question the manager answers still closes with a PASS summary, though Success Criterion 6 and the new Group 2 sentence say every verdict built on a manager answer reads CONCERNS. Done when: The owner decides between two routes. (a) This build narrows the Group 2 sentence at `.bkit/core/.bkit/workflows.md:1082` to build decision answers, matching Task 12. (b) The CONCERNS rule for debug and ship answers moves to #1300, which adds manager attribution, and that issue gets a line saying so. No agent can pick: decision `manager-answers-ask-true-points-escalates-only-when-unsure` states the rule for every verdict, while the plan's Out of Scope gives \"how a manager's answer is recorded\" to #1300, and debug has no field that can carry the answer's author today.","source":".bkit/core/engine/commands/workflow/summary.ts:822","status":"OPEN"}
 {"schema":3,"ts":1798297641305,"firstTs":1798297641305,"updates":1,"kind":"deferral","key":"1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-3-md-5-9b478540","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1335-plan-review-ignores"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Landing this branch still publishes another consumer's absolute checkout path and one of its feature ids in the public repo, because the holistic-gate attempt committed after Task 13's redaction wrote seven new machine-lock wait lines that name the lock holders by path","description":"Out-of-goal MEDIUM build challenge finding at docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-3.md:5: Landing this branch still publishes another consumer's absolute checkout path and one of its feature ids in the public repo, because the holistic-gate attempt committed after Task 13's redaction wrote seven new machine-lock wait lines that name the lock holders by path. Done when: Before the branch lands, no file in `git diff --name-only dev...HEAD` holds another consumer's checkout path, repository name or feature id. Each holder in `build-holistic-gate-1-3.md` lines 5-11 reads `a consumer checkout`, and each consumer feature id is redacted, the same way Task 13 fixed `build-holistic-gate-1-1.md:10`. The same check runs again over every gate log committed after this fix and before landing. The fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.. Tests: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line, written while a second caller waits, holding the first holder's absolute checkout path","remediation":"Before the branch lands, no file in `git diff --name-only dev...HEAD` holds another consumer's checkout path, repository name or feature id. Each holder in `build-holistic-gate-1-3.md` lines 5-11 reads `a consumer checkout`, and each consumer feature id is redacted, the same way Task 13 fixed `build-holistic-gate-1-1.md:10`. The same check runs again over every gate log committed after this fix and before landing. The fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.","source":"docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-3.md:5","status":"OPEN"}
+{"schema":3,"ts":1798324734041,"firstTs":1798297641305,"updates":2,"kind":"deferral","key":"1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-3-md-5-9b478540","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1335-plan-review-ignores","TASK 17: fixed, paths and feature ids replaced with a consumer checkout in the committed logs"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Landing this branch still publishes another consumer's absolute checkout path and one of its feature ids in the public repo, because the holistic-gate attempt committed after Task 13's redaction wrote seven new machine-lock wait lines that name the lock holders by path","description":"Out-of-goal MEDIUM build challenge finding at docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-3.md:5: Landing this branch still publishes another consumer's absolute checkout path and one of its feature ids in the public repo, because the holistic-gate attempt committed after Task 13's redaction wrote seven new machine-lock wait lines that name the lock holders by path. Done when: Before the branch lands, no file in `git diff --name-only dev...HEAD` holds another consumer's checkout path, repository name or feature id. Each holder in `build-holistic-gate-1-3.md` lines 5-11 reads `a consumer checkout`, and each consumer feature id is redacted, the same way Task 13 fixed `build-holistic-gate-1-1.md:10`. The same check runs again over every gate log committed after this fix and before landing. The fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.. Tests: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line, written while a second caller waits, holding the first holder's absolute checkout path","remediation":"Before the branch lands, no file in `git diff --name-only dev...HEAD` holds another consumer's checkout path, repository name or feature id. Each holder in `build-holistic-gate-1-3.md` lines 5-11 reads `a consumer checkout`, and each consumer feature id is redacted, the same way Task 13 fixed `build-holistic-gate-1-1.md:10`. The same check runs again over every gate log committed after this fix and before landing. The fix to the wait, busy and timeout lines in `scripts/ci/bkit-machine-lock.sh` and `.bkit/templates/scripts/ci/bkit-machine-lock.sh` stays with the deferral above.","source":"docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-3.md:5","status":"CLOSED"}
diff --git a/docs/observability.md b/docs/observability.md
index 446609eb4..dfe5d9e7a 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -39,7 +39,7 @@ flowchart LR
 | Signal | Producer | Where to read it |
 | --- | --- | --- |
 | Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
-| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral (local landing runs `decisions pending --defer --root=<worktree>` before it lands); neither waits for an answer. |
+| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral (local landing runs `decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>` before it lands; a non-zero exit stops the landing); neither waits for an answer. |
 | Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
 | Compaction close counts & mid-step flag | `bkit workflows close` and `bkit stats` | `outcome.context` (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) in `.bkit/stats.jsonl`, `### Compaction recommendations` and the `> 1/5` mid-step hook decision flag in `bkit stats`, and undelivered-advice warnings on stderr (`[bkit-workflows]`). |
 | Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
