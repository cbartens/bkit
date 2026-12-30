diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index d2583e888..991d5d52e 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3507,6 +3507,36 @@ describe("buildSummary", () => {
       repo.write(status, `${statusText}\n${line(restarted)}`);
       expect((await summaryOf(repo, "build")).markdown).toContain("git stash clear");
 
+      // None of these answers ends the check: not the owner's, a gate re-run, or one before the approval.
+      for (const [name, answer] of Object.entries({
+        "a worker's answer": {
+          at: "2026-12-30T00:00:10Z",
+          answer: "Accept (assumed) — the case is covered (headless, 2026-12-30)",
+          by: "worker",
+          assumed: true,
+        },
+        "an owner rerun row": {
+          at: "2026-12-30T00:00:20Z",
+          answer:
+            "Try again — the owner resumed the run, so the gate runs again first (2026-12-30)",
+          by: "owner",
+          why: "rerun",
+        },
+        "an owner answer older than the approval": {
+          at: "2026-12-29T00:01:30Z",
+          answer: "Stop — the owner's choice (owner, 2026-12-29)",
+          by: "owner",
+        },
+      })) {
+        fs.appendFileSync(
+          path.join(repo.root, status),
+          line({ type: "decision-answer", workflow: "build", file: DEC, q: 1, ...answer }),
+        );
+        const kept = await summaryOf(repo, "build");
+        expect(kept.markdown, name).toContain("git stash clear");
+        expect(kept.verdict, name).toBe("FAIL");
+      }
+
       fs.appendFileSync(
         path.join(repo.root, status),
         line({
@@ -3525,6 +3555,87 @@ describe("buildSummary", () => {
     }
   });
 
+  it("an earlier manager answer whose reason alone names a guard file does not fail the next summary", async () => {
+    const guard = ".claude/hooks/block.cjs";
+    const file = `${LOG}/debug-decision-1-1.md`;
+    // No must-block cases, so a summary that takes a row for a guard fix reads `FAIL`.
+    const repo = guardRepo({ "src/retry.ts": "// retry\n" });
+    const started = (at: string) => ({ type: "workflow-started", workflow: "debug", at });
+    const answered = {
+      type: "decision-answer",
+      workflow: "debug",
+      at: "2026-12-29T00:02:00Z",
+      by: "manager",
+      why: "managed-run",
+    };
+    /** A row of `decisions apply`: it names the decision file and the question number. */
+    const applied = (title: string, reason: string) => ({
+      ...answered,
+      point: "debug.verify-gaps",
+      file,
+      q: 1,
+      question: title,
+      chose: "B) Fix now",
+      answer: `Fix now — ${reason} (manager, 2026-12-29)`,
+      reason,
+    });
+    /** The next debug run's summary, after an earlier run that holds `row`. */
+    const nextSummary = (title: string, row: object) => {
+      repo.write(
+        file,
+        [
+          "Question: VERIFY_GAPS",
+          "From: verify",
+          "Group: 1",
+          "Verify attempt: 1",
+          "",
+          `**Q1 — ${title}:** The retry has no cap.`,
+          "A) Accept — the item is recorded as accepted",
+          "B) Fix now — a fix task is added to the plan",
+          "Recommended: none — only you can decide",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      repo.write(
+        `${LOG}/status.jsonl`,
+        [started("2026-12-29T00:00:00Z"), row, started("2026-12-30T00:00:00Z")]
+          .map((r) => `${JSON.stringify(r)}\n`)
+          .join(""),
+      );
+      return summaryOf(repo, "debug");
+    };
+    try {
+      repo.commit({ "src/retry.ts": "// retry, capped\n" });
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+
+      // `decisions record` checks the reason, so a row without a decision file keeps it.
+      const recorded = await nextSummary("Task 4", {
+        ...answered,
+        point: "debug.sensitive-file",
+        question: "Q1 — Sensitive file: src/retry.ts",
+        chose: "A) Approve",
+        reason: `the retry is capped in ${guard}`,
+      });
+      expect(recorded.markdown).toContain("no must-block cases");
+      expect(recorded.verdict).toBe("FAIL");
+
+      const title = `Task 4 [${guard}:3]`;
+      const asked = await nextSummary(title, applied(title, "fixes the retry"));
+      expect(asked.markdown).toContain("no must-block cases");
+      expect(asked.verdict).toBe("FAIL");
+
+      const mentioned = await nextSummary(
+        "Task 4",
+        applied("Task 4", `fixes the retry, leaves ${guard} alone`),
+      );
+      expect(mentioned.markdown).not.toContain("no must-block cases");
+      expect(mentioned.verdict).toBe("PASS");
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
   it("an owner answer to a different question with the same title keeps the guard check of an earlier run", async () => {
     const guard = ".bkit/core/hooks/guardrails-tiers.js";
     const status = `${LOG}/status.jsonl`;
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 4d0ba2889..df570ae18 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -605,7 +605,9 @@ function earlierGuardFix(
     if (!outside.has(r) || r.by !== "manager") return false;
     if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? "")) return false;
     const { item, place, title } = questionOf(r);
-    const texts = [r.question, r.chose, r.reason, r.artifact, item?.title, item?.text];
+    // A row with a place comes from `decisions apply`, which checks the question and not the reason.
+    const reason = place === undefined ? r.reason : undefined;
+    const texts = [r.question, r.chose, reason, r.artifact, item?.title, item?.text];
     if (!namesGuardFile(...texts)) return false;
     const approved = guardFilesIn(...texts);
     return !answers.slice(k + 1).some((o) => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d14b98133..fc737113b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -37,3 +37,5 @@
 {"schema":3,"ts":1798609834120,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":37,"lastConfirmed":1798609834120}
 {"schema":3,"ts":1798609979797,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":38,"lastConfirmed":1798609979797}
 {"schema":3,"ts":1798610881722,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":39,"lastConfirmed":1798610881722}
+{"schema":3,"ts":1798611125779,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":40,"lastConfirmed":1798611125779}
+{"schema":3,"ts":1798611313296,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":41,"lastConfirmed":1798611313296}
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 8491e54e6..b57613bfc 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -454,7 +454,9 @@ function earlierGuardFix(earlier, current, read) {
         if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? ""))
             return false;
         const { item, place, title } = questionOf(r);
-        const texts = [r.question, r.chose, r.reason, r.artifact, item?.title, item?.text];
+        // A row with a place comes from `decisions apply`, which checks the question and not the reason.
+        const reason = place === undefined ? r.reason : undefined;
+        const texts = [r.question, r.chose, reason, r.artifact, item?.title, item?.text];
         if (!namesGuardFile(...texts))
             return false;
         const approved = guardFilesIn(...texts);
