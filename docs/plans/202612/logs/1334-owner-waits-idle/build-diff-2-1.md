diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index a4abfa320..802d1fad9 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -224,6 +224,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
    - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
+   - As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index ed328f48d..1a70098f3 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -228,6 +228,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
    - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
+   - As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index 1a28352e6..773a68006 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -109,6 +109,39 @@ describe("the debug sensitive-file wait", () => {
   });
 });
 
+describe("an owner wait the manager opens", () => {
+  const MANAGE_FILES = [
+    ".claude/commands/manage.md",
+    ".cursor/commands/manage.md",
+    ".opencode/commands/manage.md",
+    ".agents/skills/manage/SKILL.md",
+    ".agents/plugins/bkit/skills/manage/SKILL.md",
+  ];
+  const ENDING =
+    "As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.";
+
+  /** How `rel` breaks the one-pause-line, one-ending-line-below-it shape; empty when it holds. */
+  const violations = (rel: string) => {
+    const lines = fs
+      .readFileSync(path.join(REPO_ROOT, rel), "utf-8")
+      .split("\n")
+      .map((l) => l.trim().replace(/^- /, ""));
+    const pauseAt = lines.findIndex((l) => l.includes("--type=owner-pause"));
+    if (pauseAt < 0) return [`${rel}: no owner-pause line`];
+    const endings = lines.filter((l) => l === ENDING).length;
+    return [
+      ...(endings === 1 ? [] : [`${rel}: ${endings} owner-answer lines, not 1`]),
+      ...(lines[pauseAt + 1] === ENDING
+        ? []
+        : [`${rel}: no owner-answer line directly below the owner-pause line`]),
+    ];
+  };
+
+  it("each manage file that opens an owner wait names the row that ends it", () => {
+    expect(MANAGE_FILES.flatMap(violations)).toEqual([]);
+  });
+});
+
 describe("a wait before the run's status file exists", () => {
   it("a pre-status wait sits before workflows start and names no owner-pause row", () => {
     const lines = workflows.find((w) => w.name === "bkit-debug.md")!.content.split("\n");
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 509c7754a..4ad919587 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -3595,6 +3595,44 @@ describe("bkit counters escalate and escalate grant", () => {
     expect(r.err).toContain("bkit.workflows.build.escalate");
   });
 
+  it("counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+    ]);
+    const atCap = await escalate(file, "build", cwd);
+    expect(atCap.json).toMatchObject({ allowed: false, route: "ask-owner" });
+
+    // The manager recorded the wait with another reason, so the grant is refused.
+    fs.appendFileSync(
+      file,
+      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "decision" })}\n` +
+        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:03:00Z", by: "owner" })}\n`,
+    );
+    const refused = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${file}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(refused.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    for (const told of [atCap.out + atCap.err, refused.out + refused.err]) {
+      expect(told).toMatch(/owner-pause\b/);
+      expect(told).toMatch(/reason=escalate\b/);
+      // `owner-answer-required` is the refusal code, not the row's name.
+      expect(told).toMatch(/owner-answer(?!-required)/);
+      expect(told).toMatch(/by=owner\b/);
+    }
+  });
+
   it("counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1", async () => {
     const cwd = pkgDir({
       workflows: {
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index b6059d469..0a5073891 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -1457,6 +1457,11 @@ export const countersCommand: CommandSpec = {
         });
         if (!result.granted) {
           ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+          if (result.reason === "owner-answer-required") {
+            ctx.log(
+              "record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply, then run this grant again.",
+            );
+          }
           ctx.emit({
             granted: false,
             reason: result.reason,
@@ -1512,6 +1517,11 @@ export const countersCommand: CommandSpec = {
             `escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`,
           );
         }
+        if (res.route === "ask-owner") {
+          ctx.log(
+            "record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply, then run grantCommand.",
+          );
+        }
         ctx.emit({ ...res });
         return res.allowed ? EXIT.OK : EXIT.NO;
       },
diff --git a/.bkit/version b/.bkit/version
index 18cc86a28..7bd9df1f4 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
-    ".bkit/jsonl.md": "8513402dc7a9ffc377648c4cdabef93015fafe9858077a24a666d377d2d7d87a",
+    ".bkit/jsonl.md": "7a0d2dafc55386b0a82dbcbc68e0789333caacf6d72d73663f5c565fffba1d92",
     ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "c86c0e5b8c71fe4e00df4132e27ead59e6828e4ac1a48866dcc33221bc2f73e4",
+    ".bkit/workflows.md": "fef88fa43c2910caecd4c112ba8328d2db8cfd5f4b92e4362fb8a0e6e75f8964",
     ".bkit/README.md": "c7643294cdd10e6e5ccbab039fd2b9055a6912847f180e9b24a6711b1f2fd171",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index 10dde5b13..ec1e739ca 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -238,6 +238,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
    - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
+   - As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index daa9cd672..702873dc9 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -216,6 +216,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
    - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
+   - As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index e50ec9d95..4bd8441bc 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -212,6 +212,7 @@ $ARGUMENTS
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
    - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
+   - As soon as the owner replies to a question that has no decision file, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-answer --field=by=owner --field=via=manager`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/DETAILS.md b/DETAILS.md
index 50ce0eba0..efa125be0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index e3de7f24e..f4cdbfce0 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -1119,6 +1119,9 @@ export const countersCommand = {
                 });
                 if (!result.granted) {
                     ctx.log(`counter ${String(ctx.flags.name)}: no allowance granted (${result.reason})`);
+                    if (result.reason === "owner-answer-required") {
+                        ctx.log("record owner-pause (reason=escalate) before asking the owner and owner-answer (by=owner) after the reply, then run this grant again.");
+                    }
                     ctx.emit({
                         granted: false,
                         reason: result.reason,
@@ -1167,6 +1170,9 @@ export const countersCommand = {
                 if (!res.allowed) {
                     ctx.log(`escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`);
                 }
+                if (res.route === "ask-owner") {
+                    ctx.log("record owner-pause (reason=escalate) before asking the owner the printed question and owner-answer (by=owner) after the reply, then run grantCommand.");
+                }
                 ctx.emit({ ...res });
                 return res.allowed ? EXIT.OK : EXIT.NO;
             },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 539d4bea3..a4a54de96 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -321,7 +321,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
