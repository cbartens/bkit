diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index 80d80669c..5cd1455e5 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -1141,8 +1141,11 @@ describe("bkit-text-ceiling on the rules file", () => {
         ) + "\n",
       );
       expect(git("commit", "-q", "-am", "old shrink").status).toBe(0);
-      const op =
-        mode === "merge" ? git("merge", "-q", "--no-edit", "main") : git("rebase", "-q", "main");
+      const opArgs = {
+        merge: ["merge", "-q", "--no-edit", "main"],
+        rebase: ["rebase", "-q", "main"],
+      } as const;
+      const op = git(...opArgs[mode]);
       expect(op.status).not.toBe(0);
       expect(git("diff", "--name-only", "--diff-filter=U").out.trim()).toBe(RECORD);
       const r = run(["lower"], fx);
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index 5cc199907..84799aedf 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -1177,7 +1177,7 @@ describe("multi-host Serena and harness ignore templates", () => {
         excluded_tools: string[];
       };
       const isolated = [true, false, false, false, true][index]!;
-      expect(selectedPolicy.single_project).toBe(!isolated);
+      expect(selectedPolicy.single_project).toBe(false);
       expect(selectedPolicy.excluded_tools).toEqual(
         expect.arrayContaining([
           ...project.excluded_tools,
diff --git a/.bkit/core/engine/audits/workflows/language-server-switch.test.ts b/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
index 084ea5530..c0bbdd831 100644
--- a/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
+++ b/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
@@ -75,5 +75,10 @@ describe("workflow language-server routing", () => {
       .split("### 🔒 Gate — Merge Question")[0]!;
     const shipStep3 = mergeQuestion.split("\n3. ")[1]!;
     expect(shipStep3, "bkit-ship Merge Question step 3").toContain(restoreClause);
+
+    for (const name of workflows) {
+      const failurePath = read(name).split("## 🤖 Failure Path")[1]!.split("\n## ")[0]!;
+      expect(failurePath, `${name} Failure Path`).toContain(restoreClause);
+    }
   });
 });
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 0681d2f54..db4067fe8 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -360,6 +360,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index c8ce5a5c3..85118002d 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -185,6 +185,7 @@ _No tracker connected, skip step._
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -351,7 +352,7 @@ _No tracker connected, skip step._
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 410e4c8c8..745384bf8 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -817,6 +817,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/DETAILS.md b/DETAILS.md
index 764390e31..846b5c12e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 8ffcb9515..6b6f690ac 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -319,7 +319,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>125 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>95 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>96 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 106b79902..30274cad0 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
-    "ceiling": 59325,
-    "reason": "1308: verified host isolation, scoped subagent search and safe Serena restoration"
+    "ceiling": 59357,
+    "reason": "1308: add language-server restoration to workflow handover and stop exits"
   }
 }
