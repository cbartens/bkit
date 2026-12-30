diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 10632aa26..28ecdb275 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1167,12 +1167,12 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
-| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, host permission and hook registration files) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:plan.check-harm` | `.bkit/core/workflows/bkit-plan.md` § Step 6 — Apply Review | Harmful-check approval pause before running a potentially harmful plan review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:design.check-harm` | `.bkit/core/workflows/bkit-design.md` § Step 8 — Apply Review | Harmful-check approval pause before running a potentially harmful design review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
-| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, host permission and hook registration files) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 707c3641d..eb3ac7a75 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -1459,6 +1459,18 @@ describe("managed-run ask-point authority", () => {
     }
   });
 
+  it("the sensitive-file rows name host permission and hook registration files", () => {
+    for (const doc of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
+      const { rows } = parseAuthorityTable(readRepo(doc), doc);
+      const byPoint = new Map(rows.map((r) => [r.point, r]));
+      for (const point of ["workflow:build.sensitive-file", "workflow:debug.sensitive-file"]) {
+        expect
+          .soft(byPoint.get(point)?.why, `${doc}: ${point}`)
+          .toContain("host permission and hook registration files");
+      }
+    }
+  });
+
   it("plan review is owner-only only when saved ask is enabled", () => {
     const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
     const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 24942a953..e459495c4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -10763,6 +10763,34 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     expect(answerRows(status)).toHaveLength(1);
   });
 
+  it("record --by=manager names host permission and hook registration files in its refusal", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    bindManagedRun(root);
+    const named = "host permission and hook registration files";
+
+    const denied = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=debug",
+        "--by=manager",
+        "--question=Q1 — Sensitive file: .claude/settings.json",
+        "--chose=A) Approve",
+        "--step=5",
+        "--reason=the edit is inside the approved issue",
+      ],
+      root,
+    );
+    expect(denied.code, denied.err).toBe(EXIT_OWNER_ONLY);
+    expect.soft(denied.err).toContain(named);
+
+    const help = await runAsGiven(["decisions", "record", "--help"], root);
+    expect(help.code, help.err).toBe(0);
+    expect.soft(help.json.exitCodes[String(EXIT_OWNER_ONLY)]).toContain(named);
+  });
+
   it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
     const words = "Split is right";
     const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 4139967df..fc397a8c7 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1779,7 +1779,7 @@ export const decisionsCommand: CommandSpec = {
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
         [EXIT_OWNER_ONLY]:
-          "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
+          "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, host permission and hook registration files, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
       },
       run: (ctx) => {
         const f = ctx.flags;
@@ -1850,7 +1850,7 @@ export const decisionsCommand: CommandSpec = {
           ) {
             ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
             ctx.log(
-              "only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file (workflow:debug.sensitive-file)",
+              "only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, or host permission and hook registration files (workflow:debug.sensitive-file)",
             );
             return EXIT_OWNER_ONLY;
           }
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index e2cdaf6ec..2eecc1fbb 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1893,6 +1893,58 @@ describe("whoMayAnswer", () => {
     }
   });
 
+  it("code expressions such as ctx.env and row.key do not send a question to the owner", () => {
+    for (const expression of [
+      "Deno.env.get",
+      "Bun.env",
+      "ctx.env",
+      "options.env",
+      "event.key",
+      "row.key",
+      "x.key ===",
+    ]) {
+      const sentence = `Should the handler still read ${expression} before the call returns?`;
+      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(expression), expression).toBe(false);
+      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(sentence), sentence).toBe(false);
+      const d = whoPause({
+        question: "VERIFY_GAPS",
+        from: "verify",
+        items: [
+          protectedItem(2, "scripts/gate/bkit-text-ceiling.mjs").replace(
+            "something to decide. Accept it?",
+            sentence,
+          ),
+        ],
+      });
+      expect.soft(d.item(2).text, expression).toContain(sentence);
+      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, sentence).toBe("manager");
+    }
+
+    expectOwnerOnly([
+      // Environment and key files, on both slash styles where they have a folder.
+      "config/prod.env",
+      "config\\prod.env",
+      "prod.env",
+      "master.key",
+      "server.key",
+      "certs/x.key",
+      "certs\\x.key",
+      "*.key",
+      "*.pem",
+      // One backslash path for each folder pattern.
+      ".aws\\credentials",
+      ".claude\\settings.json",
+      ".cursor\\hooks.json",
+      ".codex\\hooks.json",
+      ".opencode\\opencode.json",
+      ".agents\\plugins\\bkit\\hooks.json",
+      ".buildkite\\pipeline.yml",
+      "bin\\deploy",
+      "charts\\app\\values.yaml",
+      "config\\deploy.yml",
+    ]);
+  });
+
   it("an unknown pause question is the owner's and reads unclassified", () => {
     const d = whoPause({
       question: "SOMETHING_NEW",
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 42740842f..f678dc4a6 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1418,7 +1418,8 @@ export interface WhoMayAnswer {
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 /**
  * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
- * releases, deployment, infrastructure, repository access and branch protection.
+ * releases, deployment, infrastructure, repository access, branch protection, and host
+ * permission and hook registration files.
  */
 export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
   [
@@ -1432,14 +1433,15 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
     String.raw`(?:^|[^A-Za-z0-9_-])(?:\.gitlab-ci[\w.-]*\.ya?ml|\.circleci(?![A-Za-z0-9_-])|Jenkinsfile(?![A-Za-z0-9_-])|azure-pipelines[\w.-]*\.ya?ml)`,
     // Secrets. `guard-tiers/secret.json` is a file of guard test cases.
     String.raw`(?:^|[^A-Za-z0-9_-])(?:(?:secrets|(?<!guard-tiers[/\\])secret|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
-    // Named environment files, such as `prod.env`, apart from the `process.env` and `import.meta.env` expressions.
-    String.raw`[\w*-](?<!\bprocess)(?<!\bimport\.meta)\.env(?![A-Za-z0-9_-])`,
+    // Named environment files, such as `prod.env`, apart from expressions such as `process.env` and `ctx.env`.
+    // A name after a folder or a glob is a file.
+    String.raw`[\w*-](?<!(?<![/\\*-])\bprocess)(?<!(?<![/\\*-])\bimport\.meta)(?<!(?<![\w$*./\\-])(?:Deno|Bun|ctx|options))\.env(?![A-Za-z0-9_-])`,
     String.raw`(?<![A-Za-z0-9_$])\.secrets(?![A-Za-z0-9_-])`,
     String.raw`\.aws[/\\]+(?:\.[/\\]+)*credentials(?![A-Za-z0-9_-])`,
     String.raw`(?<![A-Za-z0-9_-])service-account[\w.-]*\.json\b`,
     String.raw`\.sops\.ya?ml\b`,
-    // Key files.
-    String.raw`[\w*-]\.(?:pem|key)(?![A-Za-z0-9_(\[])`,
+    // Key files, apart from the `event.key`, `row.key` and `x.key` expressions.
+    String.raw`[\w*-](?:\.pem|(?<!(?<![\w$*./\\-])(?:event|row|x))\.key)(?![A-Za-z0-9_(\[])`,
     String.raw`(?<![A-Za-z0-9])id_(?:rsa|ed25519)(?![A-Za-z0-9])`,
     // Host permission and hook registration files.
     String.raw`(?<![A-Za-z0-9$])\.claude[/\\]+(?:\.[/\\]+)*settings(?:\.local)?\.json\b`,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fb7d7832b..120be366e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -33,3 +33,5 @@
 {"schema":3,"ts":1798608319376,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":33,"lastConfirmed":1798608319376}
 {"schema":3,"ts":1798608544957,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":34,"lastConfirmed":1798608544957}
 {"schema":3,"ts":1798608980103,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":35,"lastConfirmed":1798608980103}
+{"schema":3,"ts":1798609187473,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":36,"lastConfirmed":1798609187473}
+{"schema":3,"ts":1798609834120,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":37,"lastConfirmed":1798609834120}
diff --git a/.bkit/version b/.bkit/version
index d8d5eca20..3129b2721 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "efd065b432bfac66c876a4ad0f1b1ca5b523d9fb92bb13bd32517a8e03012c2a",
+    ".bkit/workflows.md": "37764881b15891d290cc1ec03d7ca7e734f91c8d04299190cf7cd0161f4e02fb",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 05073099a..c9e3c8e5b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1167,12 +1167,12 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
-| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, host permission and hook registration files) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:plan.check-harm` | `.bkit/core/workflows/bkit-plan.md` § Step 6 — Apply Review | Harmful-check approval pause before running a potentially harmful plan review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:design.check-harm` | `.bkit/core/workflows/bkit-design.md` § Step 8 — Apply Review | Harmful-check approval pause before running a potentially harmful design review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
-| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, host permission and hook registration files) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 8575c899b..fbac4203f 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -1422,7 +1422,7 @@ export const decisionsCommand = {
             output: { recorded: "the number of rows appended" },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
-                [EXIT_OWNER_ONLY]: "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
+                [EXIT_OWNER_ONLY]: "a manager approval only the owner may give: a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, host permission and hook registration files, a choice that overturns a decision, or a guard file whose must-block cases changed, went or cannot be compared; nothing written",
             },
             run: (ctx) => {
                 const f = ctx.flags;
@@ -1473,7 +1473,7 @@ export const decisionsCommand = {
                         OWNER_ONLY_PROTECTED_PATH.test(reason) ||
                         (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))) {
                         ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
-                        ctx.log("only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file (workflow:debug.sensitive-file)");
+                        ctx.log("only the owner may approve a CI, secrets, environment, release, deployment, infrastructure, repository-access or branch-protection file, or host permission and hook registration files (workflow:debug.sensitive-file)");
                         return EXIT_OWNER_ONLY;
                     }
                     if (bareName(chose.trim()) !== "Approve")
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index d55deb205..832ce7976 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1212,7 +1212,8 @@ export const BARE_COUNT_QUESTIONS = [
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 /**
  * Paths only the owner may approve a change to: CI workflows, secrets, environment files,
- * releases, deployment, infrastructure, repository access and branch protection.
+ * releases, deployment, infrastructure, repository access, branch protection, and host
+ * permission and hook registration files.
  */
 export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `\.github[/\\]+(?:\.[/\\]+)*(?:workflows|actions|rulesets)(?=$|[^A-Za-z0-9_-])`,
@@ -1225,14 +1226,15 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `(?:^|[^A-Za-z0-9_-])(?:\.gitlab-ci[\w.-]*\.ya?ml|\.circleci(?![A-Za-z0-9_-])|Jenkinsfile(?![A-Za-z0-9_-])|azure-pipelines[\w.-]*\.ya?ml)`,
     // Secrets. `guard-tiers/secret.json` is a file of guard test cases.
     String.raw `(?:^|[^A-Za-z0-9_-])(?:(?:secrets|(?<!guard-tiers[/\\])secret|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
-    // Named environment files, such as `prod.env`, apart from the `process.env` and `import.meta.env` expressions.
-    String.raw `[\w*-](?<!\bprocess)(?<!\bimport\.meta)\.env(?![A-Za-z0-9_-])`,
+    // Named environment files, such as `prod.env`, apart from expressions such as `process.env` and `ctx.env`.
+    // A name after a folder or a glob is a file.
+    String.raw `[\w*-](?<!(?<![/\\*-])\bprocess)(?<!(?<![/\\*-])\bimport\.meta)(?<!(?<![\w$*./\\-])(?:Deno|Bun|ctx|options))\.env(?![A-Za-z0-9_-])`,
     String.raw `(?<![A-Za-z0-9_$])\.secrets(?![A-Za-z0-9_-])`,
     String.raw `\.aws[/\\]+(?:\.[/\\]+)*credentials(?![A-Za-z0-9_-])`,
     String.raw `(?<![A-Za-z0-9_-])service-account[\w.-]*\.json\b`,
     String.raw `\.sops\.ya?ml\b`,
-    // Key files.
-    String.raw `[\w*-]\.(?:pem|key)(?![A-Za-z0-9_(\[])`,
+    // Key files, apart from the `event.key`, `row.key` and `x.key` expressions.
+    String.raw `[\w*-](?:\.pem|(?<!(?<![\w$*./\\-])(?:event|row|x))\.key)(?![A-Za-z0-9_(\[])`,
     String.raw `(?<![A-Za-z0-9])id_(?:rsa|ed25519)(?![A-Za-z0-9])`,
     // Host permission and hook registration files.
     String.raw `(?<![A-Za-z0-9$])\.claude[/\\]+(?:\.[/\\]+)*settings(?:\.local)?\.json\b`,
