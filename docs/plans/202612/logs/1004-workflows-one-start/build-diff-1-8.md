# partial diff coverage: 484b6f27891190a73063a3c00a878880d827ea8b...HEAD has 20517 diff lines across 126 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-design/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-design/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .bkit/cli.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/pipeline.md, .bkit/core/.bkit/providers.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/trackers.md, .bkit/core/.bkit/workflows.md, .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts, .bkit/core/engine/audits/workflows/catalog-parity.test.ts, .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts, .bkit/core/engine/audits/workflows/close-squash.integration.test.ts, .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts, .bkit/core/engine/audits/workflows/language-server-switch.test.ts, .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts, .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts, .bkit/core/engine/audits/workflows/sensitive-files.test.ts, .bkit/core/engine/audits/workflows/ship-invariants.test.ts, .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts, .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts, .bkit/core/engine/audits/workflows/text-omit-audit.test.ts, .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts, .bkit/core/engine/audits/workflows/workflow-shape.test.ts, .bkit/core/engine/checks/status-holes.test.ts, .bkit/core/engine/checks/status-holes.ts, .bkit/core/engine/commands/comply.ts, .bkit/core/engine/commands/workflow/branches.ts, .bkit/core/engine/commands/workflow/completeness.test.ts, .bkit/core/engine/commands/workflow/issues.ts, .bkit/core/engine/commands/workflow/ledgers.ts, .bkit/core/engine/commands/workflow/locks.ts, .bkit/core/engine/commands/workflow/progress.integration.test.ts, .bkit/core/engine/commands/workflow/repo.ts, .bkit/core/engine/commands/workflow/runtime.ts, .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts, .bkit/core/engine/commands/workflow/status.test.ts, .bkit/core/engine/commands/workflow/status.ts, .bkit/core/engine/commands/workflow/step-table.test.ts, .bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/steps.ts, .bkit/core/engine/commands/workflow/summary.test.ts, .bkit/core/engine/commands/workflow/tests.test.ts, .bkit/core/engine/commands/workflow/tracker.integration.test.ts, .bkit/core/engine/commands/workflow/tracker.ts, .bkit/core/engine/commands/workflow/workflows-close.test.ts, .bkit/core/engine/commands/workflow/workflows.test.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/worktrees.test.ts, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/engine/render/hosts.test.ts, .bkit/core/engine/render/hosts.ts, .bkit/core/engine/render/trackers.test.ts, .bkit/core/engine/tools/instructions.test.ts, .bkit/core/workflows/bkit-design.md, .bkit/friction.jsonl, .bkit/instructions.md, .bkit/pipeline.md, .bkit/providers.md, .bkit/README.md, .bkit/trackers.md, .bkit/version, .bkit/workflows.md, .claude/commands/bkit-build.md, .claude/commands/bkit-design.md, .claude/commands/bkit-plan.md, .claude/commands/bkit-ship.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-design.md, .cursor/commands/bkit-plan.md, .cursor/commands/bkit-ship.md, .opencode/commands/bkit-build.md, .opencode/commands/bkit-design.md, .opencode/commands/bkit-plan.md, .opencode/commands/bkit-ship.md, DETAILS.md, dist/checks/status-holes.js, dist/commands/comply.js, dist/commands/workflow/branches.js, dist/commands/workflow/issues.js, dist/commands/workflow/ledgers.js, dist/commands/workflow/locks.js, dist/commands/workflow/repo.js, dist/commands/workflow/runtime.js, dist/commands/workflow/status.js, dist/commands/workflow/step-table.js, dist/commands/workflow/steps.js, dist/commands/workflow/tracker.js, dist/commands/workflow/workflows.js, dist/commands/workflow/worktrees.js, dist/render/hosts.js, docs/capabilities.md, docs/decisions.jsonl, docs/deployments.md, docs/failures.jsonl, docs/observability.md, docs/testing.md, scripts/gate/bkit-text-ceiling.json, tests/fixtures/status-holes/status.jsonl, vitest.workflows-fixture.ts

 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |  161 +--
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |  179 +--
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |  137 +--
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |  149 +--
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |  146 +--
 .agents/skills/bkit-build/SKILL.md                 |  161 +--
 .agents/skills/bkit-debug/SKILL.md                 |  179 +--
 .agents/skills/bkit-design/SKILL.md                |  137 +--
 .agents/skills/bkit-plan/SKILL.md                  |  149 +--
 .agents/skills/bkit-ship/SKILL.md                  |  149 +--
 .bkit/README.md                                    |    7 +-
 .bkit/cli.md                                       |   15 +-
 .bkit/core/.bkit/README.md                         |    7 +-
 .bkit/core/.bkit/cli.md                            |   15 +-
 .bkit/core/.bkit/pipeline.md                       |    2 +-
 .bkit/core/.bkit/providers.md                      |    4 +-
 .bkit/core/.bkit/trackers.md                       |   12 +-
 .bkit/core/.bkit/workflows.md                      |  141 ++-
 .../templates/cloud-ctx-step.integration.test.ts   |   23 +-
 .../engine/audits/workflows/catalog-parity.test.ts |   31 +-
 .../workflows/ci-dispatch-gate-alignment.test.ts   |    2 +-
 .../workflows/close-squash.integration.test.ts     |   21 +-
 .../audits/workflows/counter-prose-audit.test.ts   |   17 +-
 .../workflows/language-server-switch.test.ts       |   16 +-
 .../audits/workflows/owner-wait-rows.test.ts       |   25 +-
 .../workflows/question-option-format.test.ts       |  162 ++-
 .../audits/workflows/runtime-prose-audit.test.ts   |   21 +-
 .../audits/workflows/sensitive-files.test.ts       |   16 +-
 .../audits/workflows/ship-invariants.test.ts       |   90 +-
 .../workflows/ship-verdict.integration.test.ts     |    3 +-
 .../audits/workflows/skip-ci-subject-audit.test.ts |   24 +-
 .../audits/workflows/text-omit-audit.test.ts       |    1 -
 .../audits/workflows/workflow-book-paths.test.ts   |    9 +-
 .../workflow-lock-snippet.integration.test.ts      |  220 +++-
 .../engine/audits/workflows/workflow-shape.test.ts |  400 ++++---
 .bkit/core/engine/checks/status-holes.test.ts      |  101 +-
 .bkit/core/engine/checks/status-holes.ts           |   39 +-
 .bkit/core/engine/commands/comply.ts               |    6 +-
 .bkit/core/engine/commands/workflow/branches.ts    |  109 +-
 .../engine/commands/workflow/completeness.test.ts  |    4 +-
 .bkit/core/engine/commands/workflow/fids.ts        |  218 ++--
 .bkit/core/engine/commands/workflow/issues.ts      |  135 ++-
 .bkit/core/engine/commands/workflow/ledgers.ts     |   17 +
 .bkit/core/engine/commands/workflow/locks.ts       |    9 +-
 .../commands/workflow/progress.integration.test.ts |   13 +-
 .bkit/core/engine/commands/workflow/repo.ts        |   13 +-
 .bkit/core/engine/commands/workflow/runtime.ts     |  126 ++-
 .../workflow/shared-checkout.integration.test.ts   |   13 +-
 .bkit/core/engine/commands/workflow/status.test.ts |   12 +-
 .bkit/core/engine/commands/workflow/status.ts      |   39 +-
 .../engine/commands/workflow/step-table.test.ts    |    6 +-
 .bkit/core/engine/commands/workflow/step-table.ts  |   18 +-
 .bkit/core/engine/commands/workflow/steps.ts       |    3 +-
 .../core/engine/commands/workflow/summary.test.ts  |   15 +-
 .bkit/core/engine/commands/workflow/tests.test.ts  |    4 +-
 .../commands/workflow/tracker.integration.test.ts  |   35 +-
 .bkit/core/engine/commands/workflow/tracker.ts     |    7 +
 .../commands/workflow/workflows-close.test.ts      |   41 +-
 .../workflow/workflows.integration.test.ts         |  275 +++--
 .../engine/commands/workflow/workflows.test.ts     | 1191 +++++++++++++++++---
 .bkit/core/engine/commands/workflow/workflows.ts   | 1118 +++++++++++++++---
 .../engine/commands/workflow/worktrees.test.ts     |   52 +-
 .bkit/core/engine/commands/workflow/worktrees.ts   |   41 +-
 .../render/__snapshots__/bkit-build.none.txt       |  119 +-
 .../render/__snapshots__/bkit-debug.none.txt       |  146 +--
 .../render/__snapshots__/bkit-design.none.txt      |  104 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |  114 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |  113 +-
 .bkit/core/engine/render/hosts.test.ts             |   90 +-
 .bkit/core/engine/render/hosts.ts                  |   17 +-
 .bkit/core/engine/render/trackers.test.ts          |   13 +-
 .bkit/core/engine/tools/instructions.test.ts       |   89 +-
 .bkit/core/workflows/bkit-build.md                 |  172 +--
 .bkit/core/workflows/bkit-debug.md                 |  191 +---
 .bkit/core/workflows/bkit-design.md                |  149 +--
 .bkit/core/workflows/bkit-plan.md                  |  163 +--
 .bkit/core/workflows/bkit-ship.md                  |  163 +--
 .bkit/friction.jsonl                               |   10 +
 .bkit/instructions.md                              |  456 ++++----
 .bkit/pipeline.md                                  |    2 +-
 .bkit/providers.md                                 |    4 +-
 .bkit/trackers.md                                  |   12 +-
 .bkit/version                                      |   42 +-
 .bkit/workflows.md                                 |  141 ++-
 .claude/commands/bkit-build.md                     |  161 +--
 .claude/commands/bkit-debug.md                     |  179 +--
 .claude/commands/bkit-design.md                    |  137 +--
 .claude/commands/bkit-plan.md                      |  149 +--
 .claude/commands/bkit-ship.md                      |  149 +--
 .cursor/commands/bkit-build.md                     |  161 +--
 .cursor/commands/bkit-debug.md                     |  179 +--
 .cursor/commands/bkit-design.md                    |  137 +--
 .cursor/commands/bkit-plan.md                      |  149 +--
 .cursor/commands/bkit-ship.md                      |  149 +--
 .opencode/commands/bkit-build.md                   |  161 +--
 .opencode/commands/bkit-debug.md                   |  179 +--
 .opencode/commands/bkit-design.md                  |  137 +--
 .opencode/commands/bkit-plan.md                    |  149 +--
 .opencode/commands/bkit-ship.md                    |  149 +--
 DETAILS.md                                         |    6 +-
 dist/checks/status-holes.js                        |   37 +-
 dist/commands/comply.js                            |    6 +-
 dist/commands/workflow/branches.js                 |   95 +-
 dist/commands/workflow/fids.js                     |  187 +--
 dist/commands/workflow/issues.js                   |  102 +-
 dist/commands/workflow/ledgers.js                  |   10 +
 dist/commands/workflow/locks.js                    |    7 +-
 dist/commands/workflow/repo.js                     |   13 +-
 dist/commands/workflow/runtime.js                  |   99 +-
 dist/commands/workflow/status.js                   |   29 +-
 dist/commands/workflow/step-table.js               |   18 +-
 dist/commands/workflow/steps.js                    |    3 +-
 dist/commands/workflow/tracker.js                  |    7 +
 dist/commands/workflow/workflows.js                |  973 +++++++++++++---
 dist/commands/workflow/worktrees.js                |   35 +-
 dist/render/hosts.js                               |    8 +-
 docs/capabilities.md                               |  112 +-
 docs/decisions.jsonl                               |    3 +
 docs/deployments.md                                |    4 +-
 docs/failures.jsonl                                |    9 +
 docs/observability.md                              |    4 +-
 docs/testing.md                                    |   12 +-
 scripts/gate/bkit-text-ceiling.json                |    2 +-
 tests/fixtures/status-holes/status.jsonl           |    2 +-
 vitest.workflows-fixture.ts                        |   31 +-
 vitest.workflows-start-fixture.ts                  |  203 ++++
 126 files changed, 7138 insertions(+), 6005 deletions(-)

### .bkit/core/engine/commands/workflow/workflows.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3432a6efd..00e36799e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -11,12 +11,15 @@ import { isManagedRun, runCommand } from "../lib";
 import { countersCommand } from "./counters";
 import { tipsText } from "../tips";
 import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
-import { EXIT_LOCK_BUSY } from "./locks";
 import { chatFingerprint } from "./run-facts";
 import { stepsCommand } from "./steps";
 import { testsCommand } from "./tests";
 import { sessionPublication } from "./tracker";
-import { artifactLinks } from "./workflows";
+import { artifactLinks, workflowsCommand } from "./workflows";
+import { acquireWorkflowLock } from "./locks";
+import { statusCommand } from "./status";
+import { parseText } from "../../shared/text";
+import { blockedBy, startRepo, thisMonth } from "../../../../../vitest.workflows-start-fixture";
 import {
   dirs,
   FID,
@@ -27,6 +30,7 @@ import {
   write,
   jsonl,
   rows,
+  rebaseInProgress,
   statusOf,
   restoreEnvironment,
   outsideCopy,
@@ -40,6 +44,7 @@ import {
   DEV_ONLY_HOOK,
   withGhOnPath,
   ghScript,
+  openStart,
 } from "../../../../../vitest.workflows-fixture";
 
 useGateRunner();
@@ -92,7 +97,7 @@ describe("bkit workflows start", () => {
   it("warns when the previous run for this fid was holey", async () => {
     const cwd = repo();
     write(cwd, `${REL}/status.jsonl`, jsonl(holeyBuild));
-    const r = await run(cwd, wf("start", "design"));
+    const r = openStart(cwd, "design");
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: false, run: 1 });
     const lines = warnings(r.err);
@@ -107,10 +112,10 @@ describe("bkit workflows start", () => {
     // Positive control: the same fixture warns while the checker works.
     const control = repo();
     write(control, `${REL}/status.jsonl`, jsonl(holeyBuild));
-    expect(warnings((await run(control, wf("start", "design"))).err)).toHaveLength(1);
+    expect(warnings(openStart(control, "design").err)).toHaveLength(1);
 
     // Absent: the first run of a feature has no previous run.
-    const first = await run(repo(), wf("start", "design"));
+    const first = openStart(repo(), "design");
     expect(first.code).toBe(0);
     expect(warnings(first.err)).toHaveLength(0);
 
@@ -125,7 +130,7 @@ describe("bkit workflows start", () => {
         holeyBuild[2]!,
       ]),
     );
-    const c = await run(clean, wf("start", "design"));
+    const c = openStart(clean, "design");
     expect(c.code).toBe(0);
     expect(warnings(c.err)).toHaveLength(0);
 
@@ -133,7 +138,7 @@ describe("bkit workflows start", () => {
     holes.throwRead = true;
     const broken = repo();
     write(broken, `${REL}/status.jsonl`, jsonl(holeyBuild));
-    const b = await run(broken, wf("start", "design"));
+    const b = openStart(broken, "design");
     expect(b.code).toBe(0);
     expect(b.err).not.toMatch(/forced checker failure|error/i);
     expect(warnings(b.err)).toHaveLength(0);
@@ -142,7 +147,7 @@ describe("bkit workflows start", () => {
 
   it("takes the lock and opens run 1 with a workflow-started row carrying HEAD", async () => {
     const cwd = repo();
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: false, run: 1 });
     expect(r.json.lock.month).toBe(M);
@@ -166,14 +171,14 @@ describe("bkit workflows start", () => {
   });
 
   it("workflow-started freezes ask false defaults for build and debug runs", async () => {
-    expect((await run(repo(), wf("start", "build"))).json.row.limits).toEqual({
+    expect(openStart(repo(), "build").json.row.limits).toEqual({
       "build.verify": { ask: false, max: 3 },
       "build.holistic": { ask: false, max: 3 },
       "build.challenge": { ask: false, max: 3 },
       "build.tests": { ask: false, max: 3 },
       "build.plan": { ask: true },
     });
-    expect((await run(repo(), wf("start", "debug"))).json.row.limits).toEqual({
+    expect(openStart(repo(), "debug").json.row.limits).toEqual({
       "debug.fix": { ask: false, max: 3 },
       "debug.soak": { ask: false, max: 3 },
     });
@@ -186,7 +191,7 @@ describe("bkit workflows start", () => {
       "package.json",
       JSON.stringify({ bkit: { workflows: { debug: { fix: { ask: true, maxAttempts: 4 } } } } }),
     );
-    expect((await run(cwd, wf("start", "debug"))).json.row.limits).toEqual({
+    expect(openStart(cwd, "debug").json.row.limits).toEqual({
       "debug.fix": { ask: true, max: 4 },
       "debug.soak": { ask: false, max: 3 },
     });
@@ -194,7 +199,7 @@ describe("bkit workflows start", () => {
 
   it("writes no limits for a workflow with no ask point", async () => {
     const cwd = repo();
-    expect((await run(cwd, wf("start", "plan"))).json.row).not.toHaveProperty("limits");
+    expect(openStart(cwd, "plan").json.row).not.toHaveProperty("limits");
   });
 
   it("does not open a new run when resuming the same workflow's IN_PROGRESS run", async () => {
@@ -204,14 +209,7 @@ describe("bkit workflows start", () => {
       `${REL}/status.jsonl`,
       jsonl([{ type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" }]),
     );
-    const lock = await run(cwd, [
-      "locks",
-      "acquire",
-      "--kind=workflow",
-      "--workflow=build",
-      `--fid=${FID}`,
-    ]);
-    const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
     expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(1);
@@ -228,14 +226,7 @@ describe("bkit workflows start", () => {
         { type: "workflow-done", workflow: "debug", at: "2026-07-02T01:00:00Z" },
       ]),
     );
-    const lock = await run(cwd, [
-      "locks",
-      "acquire",
-      "--kind=workflow",
-      "--workflow=build",
-      `--fid=${FID}`,
-    ]);
-    const r = await run(cwd, wf("start", "build", "--lock-held", `--token=${lock.json.token}`));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({ resumed: true, row: null, run: 1 });
     expect(rows(statusOf(cwd)).filter((x) => x.type !== "session")).toHaveLength(3);
@@ -254,13 +245,13 @@ describe("bkit workflows start", () => {
       const cwd = repo();
       launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
-      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
-      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      openStart(cwd, "build");
+      expect(openStart(cwd, "build").json.resumed).toBe(true);
       expect(sessions(cwd)).toEqual([
         expect.objectContaining({ workflow: "build", platform: "claude-code", session: fp(A) }),
       ]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", B);
-      expect((await run(cwd, wf("start", "build", "--lock-held", token))).code).toBe(0);
+      expect(openStart(cwd, "build").code).toBe(0);
       expect(sessions(cwd).map((x) => x.session)).toEqual([fp(A), fp(B)]);
       expect(JSON.stringify(rows(statusOf(cwd)))).not.toContain(A);
     });
@@ -278,14 +269,14 @@ describe("bkit workflows start", () => {
       );
       launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
-      await run(cwd, wf("start", "build"));
+      openStart(cwd, "build");
       expect(sessions(cwd)).toHaveLength(2);
     });
 
     it("names the host with no session field when the host sets no chat-id variable", async () => {
       const cwd = repo();
       launchedBy(["/bin/zsh", "/usr/local/bin/claude"]);
-      await run(cwd, wf("start", "build"));
+      openStart(cwd, "build");
       const written = sessions(cwd);
       expect(written).toEqual([
         expect.objectContaining({ workflow: "build", platform: "claude-code" }),
@@ -297,8 +288,8 @@ describe("bkit workflows start", () => {
       const cwd = repo();
       launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
       vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", A);
-      const token = `--token=${(await run(cwd, wf("start", "build"))).json.lock.token}`;
-      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      openStart(cwd, "build");
+      expect(openStart(cwd, "build").json.resumed).toBe(true);
       expect(sessions(cwd)).toEqual([
         expect.objectContaining({
           workflow: "build",
@@ -312,7 +303,7 @@ describe("bkit workflows start", () => {
     it("workflows start writes a session row with platform unknown when no host is found", async () => {
       const cwd = repo();
       launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
-      const start = await run(cwd, wf("start", "build"));
+      const start = openStart(cwd, "build");
       expect(start.code).toBe(0);
       const written = sessions(cwd);
       expect(written).toEqual([
@@ -320,8 +311,7 @@ describe("bkit workflows start", () => {
       ]);
       expect(written[0]).not.toHaveProperty("session");
       // A resume that still finds no host adds no second row.
-      const token = `--token=${start.json.lock.token}`;
-      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(openStart(cwd, "build").json.resumed).toBe(true);
       expect(sessions(cwd)).toHaveLength(1);
     });
 
@@ -330,7 +320,7 @@ describe("bkit workflows start", () => {
       const CX = "019a0b0c-1111-7222-8333-444455556666";
       launchedBy(["/bin/zsh", "/Applications/Claude.app/Contents/MacOS/claude"]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
-      const start = await run(cwd, wf("start", "build"));
+      const start = openStart(cwd, "build");
       expect(start.code).toBe(0);
       // Codex opened from a shell of that Claude Code chat: it inherits CLAUDE_CODE_SESSION_ID.
       launchedBy([
@@ -341,8 +331,7 @@ describe("bkit workflows start", () => {
       ]);
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", A);
       vi.stubEnv("CODEX_THREAD_ID", CX);
-      const token = `--token=${start.json.lock.token}`;
-      expect((await run(cwd, wf("start", "build", "--lock-held", token))).json.resumed).toBe(true);
+      expect(openStart(cwd, "build").json.resumed).toBe(true);
       expect(sessions(cwd)).toEqual([
         expect.objectContaining({ workflow: "build", platform: "claude-code", session: fp(A) }),
         expect.objectContaining({
@@ -366,7 +355,7 @@ describe("bkit workflows start", () => {
         { type: "workflow-started", workflow: "debug", at: "2026-07-02T00:00:00Z" },
       ]),
     );
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.json).toMatchObject({ resumed: false, run: 2 });
   });
 
@@ -374,7 +363,7 @@ describe("bkit workflows start", () => {
     const cwd = repo();
     const wt = path.join(cwd, ".worktrees", FID);
     git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
-    const r = await run(wt, wf("start", "ship"));
+    const r = openStart(wt, "ship");
     expect(r.code).toBe(0);
     expect(r.json.file).toBe(statusOf(wt));
     expect(r.json.lock.path).toBe(path.join(cwd, REL, ".lock"));
@@ -393,58 +382,76 @@ describe("bkit workflows start", () => {
     const cwd = repo();
     const wt = path.join(cwd, ".worktrees", FID);
     git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
-    const r = await run(wt, wf("start", "design"));
+    const r = openStart(wt, "design");
     expect(r.json.file).toBe(statusOf(wt));
     expect(r.json.lock.path).toBe(path.join(cwd, REL, ".lock"));
   });
 
+  /** A finished step on `file`, which makes the run's lock a live holder's. */
+  const stepped = (file: string) =>
+    fs.appendFileSync(
+      file,
+      jsonl([
+        {
+          type: "step-done",
+          workflow: "design",
+          step: "design-context",
+          status: "DONE",
+          // Whole seconds, as the engine writes them, so the row sorts after the run's start row.
+          at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
+        },
+      ]),
+    );
+
   it("refuses when the lock is live, writing no row", async () => {
-    const cwd = repo();
-    const at = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-    const log = jsonl([
-      { type: "workflow-started", workflow: "design", at },
-      { type: "step-done", workflow: "design", step: "design-context", status: "DONE", at },
-    ]);
-    write(cwd, `${REL}/status.jsonl`, log);
-    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design\n");
-    const r = await run(cwd, wf("start", "build"));
-    expect(r.code).toBe(EXIT_LOCK_BUSY);
-    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(log);
+    const t = startRepo();
+    const held = await t.session("design", "/bkit-design #101").start();
+    expect(held.code, held.err).toBe(0);
+    stepped(held.json.file);
+    const log = fs.readFileSync(held.json.file, "utf-8");
+    const r = await t.session("build", "/bkit-build #101").start();
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ route: "stop", lockToken: null });
+    expect(r.json.heldBy).toBeTruthy();
+    expect(fs.readFileSync(held.json.file, "utf-8")).toBe(log);
   });
 
-  it("--lock-held checks the lock is ours", async () => {
-    const cwd = repo();
-    expect((await run(cwd, wf("start", "build", "--lock-held"))).code).toBe(6);
-    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design x abc\n");
-    expect((await run(cwd, wf("start", "build", "--lock-held"))).code).toBe(6);
-    expect((await run(cwd, wf("start", "design", "--lock-held", "--token=zzz"))).code).toBe(6);
-    expect((await run(cwd, wf("start", "design", "--lock-held", "--token=abc"))).code).toBe(0);
-    expect((await run(cwd, wf("start", "design", "--token=abc"))).code).toBe(2);
+  it("the same session gets its own lock back; --lock-held and --token are refused", async () => {
+    const t = startRepo();
+    const own = t.session("design", "/bkit-design #101");
+    const first = await own.start();
+    expect(first.code, first.err).toBe(0);
+    stepped(first.json.file);
+    const other = await t.session("design", "/bkit-design #101").start();
+    expect(other.json).toMatchObject({ route: "stop", lockToken: null });
+    const again = await own.start();
+    expect(again.json).toMatchObject({ route: "go", lockToken: first.json.lockToken });
+    expect((await own.start("--lock-held")).code).toBe(2);
+    expect((await own.start(`--token=${first.json.lockToken}`)).code).toBe(2);
   });
 
   it("rejects an unknown workflow", async () => {
-    expect((await run(repo(), wf("start", "deploy"))).code).toBe(2);
+    expect((await startRepo().session("deploy", "/bkit-deploy #101").start()).code).toBe(2);
   });
 
-  it("--branch refuses a checkout on another branch (exit 15), writing no row and taking no lock", async () => {
-    const cwd = repo();
-    const r = await run(cwd, wf("start", "ship", "--branch=feat/other"));
-    expect(r.code).toBe(15);
-    expect(r.err).toContain("not on feat/other");
-    expect(fs.existsSync(statusOf(cwd))).toBe(false);
-    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
-    expect((await run(cwd, wf("start", "ship", "--branch=dev"))).code).toBe(0);
+  it("--branch is refused as an unknown flag (exit 2), taking no lock and making no worktree", async () => {
+    const t = startRepo();
+    const r = await t.session("ship", "/bkit-ship #101").start("--branch=feat/other");
+    expect(r.code).toBe(2);
+    expect(r.err).toContain("--branch");
+    expect(t.locks()).toEqual([]);
+    expect(git(t.cwd, "worktree", "list", "--porcelain")).not.toContain(".worktrees");
   });
 
   it("ship clears stale sentinels beside status.jsonl; other workflows leave them", async () => {
     const cwd = repo();
     write(cwd, `${REL}/.rebase-failed`, "");
     write(cwd, `${REL}/.deferred-blocked`, "");
-    const build = await run(cwd, wf("start", "build"));
+    const build = openStart(cwd, "build");
     expect(build.code).toBe(0);
     expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(true);
     await run(cwd, ["locks", "release", "--kind=workflow", "--workflow=build", `--fid=${FID}`]);
-    const ship = await run(cwd, wf("start", "ship"));
+    const ship = openStart(cwd, "ship");
     expect(ship.code).toBe(0);
     expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(false);
     expect(fs.existsSync(path.join(cwd, REL, ".deferred-blocked"))).toBe(false);
@@ -467,7 +474,7 @@ describe("bkit workflows start — resume facts", () => {
     write(cwd, `${REL}/build-decision-${run}-${n}.md`, `${header.join("\n")}\n\n**Q1 — x:** y\n`);
 
   it("a new run has no last step and no open decision", async () => {
-    const r = await run(repo(), wf("start", "build"));
+    const r = openStart(repo(), "build");
     expect(r.json).toMatchObject({ lastDoneStep: null, openDecision: null });
   });
 
@@ -479,7 +486,7 @@ describe("bkit workflows start — resume facts", () => {
       jsonl([
         started("2026-07-01T00:00:00Z"),
         done("build-start-workflow", "2026-07-01T00:01:00Z"),
-        done("build-worktree-setup", "2026-07-01T00:02:00Z"),
+        done("build-prepare-input", "2026-07-01T00:02:00Z"),
         { ...done("build-plan-tasks", "2026-07-01T00:03:00Z"), status: "FAILED" },
         done("build-decision", "2026-07-01T00:04:00Z", {
           route: "verify",
@@ -488,7 +495,7 @@ describe("bkit workflows start — resume facts", () => {
       ]),
     );
     writeDecision(cwd, 1, 1, ["Status: DECIDED", "Question: CHALLENGE", "From: challenge"]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.json).toMatchObject({
       resumed: true,
       lastDoneStep: "build-decision",
@@ -509,7 +516,7 @@ describe("bkit workflows start — resume facts", () => {
       ]),
     );
     writeDecision(cwd, 1, 1, ["Status: OPEN", "Question: CHALLENGE", "From: challenge"]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.json).toMatchObject({ resumed: true, run: 2, openDecision: null });
   });
 
@@ -534,7 +541,7 @@ describe("bkit workflows start — resume facts", () => {
       "Verify attempt: 3",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.lastDoneStep).toBe("build-plan-verify");
     expect(r.json.openDecision).toEqual({
@@ -568,7 +575,7 @@ describe("bkit workflows start — resume facts", () => {
       "Gate: FAIL",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).toMatchObject({ decision: 1, gate: "FAIL" });
   });
@@ -584,7 +591,7 @@ describe("bkit workflows start — resume facts", () => {
       "Source changed: false",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).toMatchObject({ decision: 1, sourceChanged: "false" });
   });
@@ -603,7 +610,7 @@ describe("bkit workflows start — resume facts", () => {
       "Pause step: 11",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).toMatchObject({
       file: `${REL}/build-decision-1-1.md`,
@@ -630,7 +637,7 @@ describe("bkit workflows start — resume facts", () => {
       "Gate: FAIL",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const decided = await run(cwd, wf("start", "build"));
+    const decided = openStart(cwd, "build");
     expect(decided.code).toBe(0);
     expect(decided.json.openDecision).toMatchObject({ decision: 1, status: "DECIDED" });
 
@@ -645,7 +652,7 @@ describe("bkit workflows start — resume facts", () => {
       "Gate: FAIL",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(open, wf("start", "build"));
+    const r = openStart(open, "build");
     expect(r.json.openDecision).toMatchObject({ decision: 1, status: "OPEN" });
   });
 
@@ -670,7 +677,7 @@ describe("bkit workflows start — resume facts", () => {
       "Pause step: 11",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).toBeNull();
   });
@@ -686,7 +693,7 @@ describe("bkit workflows start — resume facts", () => {
       "Group: 1",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).not.toBeNull();
     expect(r.json.openDecision.gate).toBeNull();
@@ -708,7 +715,7 @@ describe("bkit workflows start — resume facts", () => {
         "",
       ].join("\n"),
     );
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.code).toBe(0);
     expect(r.json.openDecision).not.toBeNull();
     expect(r.json.openDecision.gate).toBeNull();
@@ -725,7 +732,7 @@ describe("bkit workflows start — resume facts", () => {
       "Test attempt: 4",
       `Plan: docs/plans/${M}/${FID}-plan.md`,
     ]);
-    const r = await run(cwd, wf("start", "build"));
+    const r = openStart(cwd, "build");
     expect(r.json.openDecision).toMatchObject({
       decision: 1,
       from: "tests",
@@ -808,7 +815,7 @@ function waitingTracker(initial = ["customer", "bkit:build"]) {
 async function questionHandoverFixture() {
   const cwd = repo();
   write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
-  const started = await run(cwd, wf("start", "build", `--month=${M}`));
+  const started = openStart(cwd, "build", { month: M });
   expect(started.code, started.err).toBe(0);
   write(
     cwd,
@@ -929,13 +936,7 @@ describe("waiting question handovers", () => {
     git(cwd, "checkout", "-q", "-b", `feat/${linearFid}`);
# 1191 more lines of .bkit/core/engine/commands/workflow/workflows.test.ts not shown

### .bkit/core/engine/commands/workflow/workflows.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 50f23fa39..c8c2cd6c9 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1,9 +1,10 @@
 // bkit workflows start|fail|handover|close|promote|links|summary — a phase workflow's
 // lifecycle state.
 //
-// start     takes the feature lock (or checks the one Step 1 took) and opens a run
-//           with a `workflow-started` row, unless this is a resume of the same
-//           workflow's IN_PROGRESS run.
+// start     Step 1 in one call: resolves the issue and FID from the session prompt,
+//           takes the feature lock, prepares the worktree and opens a run with a
+//           `workflow-started` row, unless this is a resume of the same workflow's
+//           IN_PROGRESS run. Answers route go, ask or stop.
 // fail      the Failure Path's state and payloads: `workflow-failed` row, abort an
 //           in-progress rebase, release the lock, clear the sentinels, say whether
 //           a handover is due, and print the `bkit:failed` label set and the
@@ -26,6 +27,7 @@ import * as path from "node:path";
 
 import {
   activeRunStatusRows,
+  actionHash,
   appendLine,
   DECISION_LEDGER_APPEND_ROW,
   fold,
@@ -67,8 +69,10 @@ import {
   ESCALATE_WORKFLOWS,
   readBkitConfig,
   readEscalateSetting,
+  trackerScope,
   type EscalateWorkflow,
 } from "../../shared/settings.js";
+import { bkitVersionStatus } from "../../shared/bkit-latest.js";
 import { gradeCompliance } from "../comply.js";
 import { minPushOutside, minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
@@ -81,7 +85,9 @@ import {
   git,
   isManagedRun,
   isSharedBranch,
+  MAIN,
   managedRunFor,
+  outboxRoot,
   parseJson,
   repoRoot,
   runGh,
@@ -94,10 +100,20 @@ import {
   type RunContext,
 } from "../lib.js";
 import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
-import { classifyAt } from "./runtime.js";
+import { assertRuntime, classifyAt, detect, writeRuntimeRow } from "./runtime.js";
+import {
+  actionsPermissionsReadable,
+  behindDev,
+  newSessionDir,
+  resolveBkitBinary,
+  resolveOwnerRepo,
+  splitSlug,
+} from "./repo.js";
 import {
   anchorBkitStatus,
+  finishRebase,
   maybePruneDisk,
+  parsePromptBranches,
   pushBranch,
   readAnchor,
   restoreBranchRows,
@@ -107,8 +123,13 @@ import {
   AUTO_LABEL,
   AUTO_ROUTE_SUFFIX,
   buildComment,
+  fetchIssueForSession,
   issueParts,
   parseComments,
+  postStartWorkflowComment,
+  readIssueBlockersForSession,
+  writeStartLabels,
+  type SessionIssue,
   sortOldestFirst,
   trackerState,
   transitionLabels,
@@ -123,6 +144,7 @@ import {
   changedOutside,
   appendRunCommits,
   commitBookkeeping,
+  commitDirtyCoreLedgers,
   gitRaw,
   nulList,
   ownPathCommit,
@@ -133,7 +155,17 @@ import {
   unionLedgers,
   writeParkedCommits,
 } from "./ledgers.js";
-import { fidProblem, issueIdOf, logged, namedFid, readIssueTracker } from "./fids.js";
+import {
+  fidProblem,
+  issueIdOf,
+  logged,
+  namedFid,
+  parsePromptIssues,
+  readIssueTracker,
+  recoverBranchFid,
+  resolvePlanInputs,
+  resolveWorkflowFid,
+} from "./fids.js";
 import {
   agentContextBlock,
   buildBlock,
@@ -157,12 +189,12 @@ import {
 import { buildSummary, refOf, SUMMARY_WORKFLOWS, type SummaryWorkflow } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import {
-  EXIT_LOCK_BUSY,
   EXIT_REMOVE_FAILED,
   EXIT_SPLIT_BUCKET,
-  acquireWorkflowLock,
+  busyMessage,
+  heldMessage,
   monthBuckets,
-  owns,
+  tryAcquireWorkflowLock,
   readHolder,
   readRunsLenient,
   releaseLock,
@@ -189,14 +221,18 @@ import {
   readStatusEvents,
   readStatusRows,
   readStatusRowsAt,
+  readResumeState,
+  resolveDebugStartRoute,
+  resolvePublish,
   str,
 } from "./status.js";
-import { WORKFLOW_STEPS } from "./step-table.js";
+import { isResumable, WORKFLOW_STEPS } from "./step-table.js";
 import {
   COMMENT_FILE_OUTPUT,
   POST_FLAG,
   TRACKER_OUTPUT,
   attempt,
+  classifyFailure,
   commentFileOf,
   postForVerb,
   commentDiagnostic,
@@ -219,16 +255,26 @@ import {
 } from "./counters.js";
 import {
   addAllButCopied,
+  EXIT_REBASE_CONFLICT,
+  EXIT_REFUSED as EXIT_SETUP_REFUSED,
   removeWorktree,
   resolveFeatureWorktree,
+  serenaWorktreeCheck,
+  setupWorktreeForWorkflow,
   type RemoveResult,
 } from "./worktrees.js";
 
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"] as const;
 
-/** Exit code (start --lock-held): the lock is missing or belongs to another owner. */
-export const EXIT_LOCK_NOT_HELD = 6;
+/** Exit code (start): anything else failed: the repo, branch, FID, issue files, PR probe, worktree, run or runtime. */
+export const EXIT_START_SETUP = 3;
+/** Exit code (start): more than one FID is logged for the issue. */
+export const EXIT_SEVERAL = 4;
+/** Exit code (start): no free FID is left for the run. */
+export const EXIT_NO_FREE = 5;
+/** Exit code (start): the issue has open blockers. */
+export const EXIT_BLOCKED_BY = 14;
 /** Exit code (fail): managed run hand-off to manager or owner; nothing written or released. */
 export const EXIT_ESCALATE_HANDOFF = 8;
 /** Exit code (handover --push): the branch has an open PR, so nothing was pushed. */
@@ -241,8 +287,6 @@ export const EXIT_FLUSH_FAILED = 11;
 export const EXIT_NO_VERSION = 12;
 /** Exit code (input): a named input file is missing or not in the expected shape. */
 export const EXIT_NO_INPUT = 13;
-/** Exit code (start --branch): the checkout is not on the named branch. */
-export const EXIT_WRONG_BRANCH = 15;
 /** Exit code (summary): the status file has no run of the workflow. */
 export const EXIT_NO_RUN = 16;
 /** Exit code (fail): managed run missing or invalid bkit.workflows.<workflow>.escalate setting. */
@@ -269,7 +313,7 @@ function workflowName(workflow: string): string {
   return workflow;
 }
 
-/** start and close work in the current tree, the root `git rev-parse --show-toplevel` reports. */
+/** Where a run lives in the tree at `cwd`: `start` passes the prepared worktree, close its own checkout. */
 function whereInTree(
   cwd: string,
   o: { workflow: string; fid: string; month?: string; file?: string },
@@ -326,11 +370,766 @@ const list = (v: FlagValue) => (v as string[] | undefined) ?? [];
 // start
 // ---------------------------------------------------------------------------
 
-function checkHeldLock(file: string, who: { workflow: string; fid: string; token?: string }) {
-  const holder = readHolder(file);
-  if (holder === undefined) throw new CommandError(EXIT_LOCK_NOT_HELD, `no lock at ${file}`);
-  if (!owns(holder, who))
-    throw new CommandError(EXIT_LOCK_NOT_HELD, `${file} is held by another owner: ${holder.line}`);
+/**
+ * Open the run of `workflow` in the tree at `cwd`, or resume its latest one when that is
+ * still IN_PROGRESS. The caller holds the feature's lock.
+ */
+export function openRun(o: {
+  cwd: string;
+  workflow: string;
+  fid: string;
+  month?: string;
+  file?: string;
+  sessionDir?: string;
+  env?: NodeJS.ProcessEnv;
+  log: (m: string) => void;
+}) {
+  const { workflow } = o;
+  const where = whereInTree(o.cwd, o);
+  const file = where.status;
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  if (!fs.existsSync(file)) fs.writeFileSync(file, "");
+  // A ship decides its handover afresh: a sentinel an earlier run left is stale.
+  if (workflow === "ship") {
+    for (const name of SENTINELS) {
+      const p = path.join(path.dirname(file), name);
+      if (!fs.existsSync(p)) continue;
+      fs.rmSync(p, { force: true });
+      o.log(`cleared stale ${name}`);
+    }
+  }
+
+  const resumed = lastRun(fold(readStatusEvents(file)), workflow)?.status === "IN_PROGRESS";
+  const holeyWarning = previousRunWarning(file, resumed);
+  if (holeyWarning !== null) o.log(holeyWarning);
+  let row: Record<string, unknown> | null = null;
+  if (!resumed) {
+    if (workflow === "build") {
+      const earlier = fold(readStatusEvents(file)).filter((r) => r.workflow === "build").length;
+      if (earlier > 0) archiveBuildRun(path.dirname(file), earlier, o.log);
+    }
+    // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
+    const asks = readBkitConfig(where.tree).asks;
+    const limits: Record<string, unknown> = Object.fromEntries(
+      ASK_POINTS.filter((p) => p.startsWith(`${workflow}.`)).map((p) => [p, asks[p]]),
+    );
+    if ((ESCALATE_WORKFLOWS as readonly string[]).includes(workflow)) {
+      const esc = readEscalateSetting(where.tree, workflow as EscalateWorkflow);
+      if (esc.ok) {
+        limits[`${workflow}.escalate`] = { ask: esc.ask, maxEscalate: esc.maxEscalate };
+      }
+    }
+    let progress: string | undefined;
+    try {
+      progress = sessionPublication(o.cwd, o.sessionDir, workflow)?.invocation;
+    } catch {
+      commentDiagnostic(
+        { cwd: o.cwd, workflow, log: (line) => o.log(line) },
+        "[bkit-tracker] invocation association unavailable; progress may start fresh",
+        [],
+      );
+    }
+    row = {
+      type: "workflow-started",
+      workflow,
+      at: statusTimestamp(),
+      parentSha: headSha(path.dirname(file)),
+      // Marks a build run whose pause answers are rows: its decision files are never old.
+      ...(workflow === "build" ? { decisionLayout: DECISION_LAYOUT } : {}),
+      ...(progress === undefined ? {} : { progress }),
+      ...(Object.keys(limits).length === 0 ? {} : { limits }),
+    };
+    fs.appendFileSync(file, appendLine(row as StatusEvent));
+  }
+  recordChat(file, workflow, o.env ?? process.env, o.log);
+  const runs = fold(readStatusEvents(file));
+  const run = runNumber(runs, workflow);
+  const current = resumed ? lastRun(runs, workflow) : undefined;
+  return {
+    file,
+    resumed,
+    row,
+    run,
+    lastDoneStep: current?.steps.filter((s) => s.status === "DONE").at(-1)?.step ?? null,
+    openDecision: resumed
+      ? openDecision(
+          path.dirname(file),
+          where.tree,
+          workflow,
+          run,
+          (current?.steps ?? [])
+            .filter((s) => s.step === `${workflow}-decision`)
+            .flatMap((s) => s.artifacts),
+        )
+      : null,
+  };
+}
+
+/** What `start` keeps in `{session-dir}/start-state.json` between its calls in one session. */
+interface StartState {
+  fetched?: boolean;
+  pendingAsk?: { kind: string; options: string[] };
+  issue?: string;
+  branch?: string;
+  lockToken?: string;
+  lockFid?: string;
+  issueFiles?: string;
+  opened?: boolean;
+  /** The Step 1 comment this session delivered: its body hash and outcome. */
+  comment?: { hash: string; outcome: TrackerOutcome };
+}
+
+function readStartState(file: string, log: (m: string) => void): StartState {
+  if (!fs.existsSync(file)) return {};
+  const parsed = parseJson(fs.readFileSync(file, "utf-8"));
+  const value = parsed.ok ? parsed.value : null;
+  if (typeof value === "object" && value !== null && !Array.isArray(value))
+    return value as StartState;
+  log(`${file}: start-state is not a JSON object; starting over`);
+  return {};
+}
+
+/** Every key `start` prints, whatever the workflow and the route. */
+const startOutput = (): Record<string, unknown> => ({
+  route: "go",
+  askKind: null,
+  question: null,
+  message: null,
+  advisories: [],
+  bkit: null,
+  ownerRepo: null,
+  owner: null,
+  repo: null,
+  branch: null,
+  behindDev: null,
+  divergedAgo: null,
+  repoRoot: null,
+  outboxRoot: null,
+  outbox: null,
+  sessionDir: null,
+  bkitAdvisory: null,
+  fid: null,
+  month: null,
+  lockToken: null,
+  heldBy: null,
+  fids: [],
+  trackerKind: null,
+  trackerTeam: null,
+  trackerProject: null,
+  trackerSite: null,
+  issueId: null,
+  ref: null,
+  state: null,
+  labels: [],
+  add: [],
+  title: null,
+  url: null,
+  noIssueWarning: null,
+  trackerState: null,
+  board: null,
+  boardSkipped: null,
+  labelsWrite: null,
+  boardWrite: null,
+  commentFile: null,
+  tracker: null,
+  mcpStep: null,
+  reason: null,
+  tasks: null,
+  worktreePath: null,
+  mode: null,
+  branchWarning: null,
+  logDir: null,
+  bookRoot: null,
+  file: null,
+  run: null,
+  resumed: null,
+  openDecision: null,
+  baseSha: null,
+  startSha: null,
+  runtime: null,
+  runtimeHeadless: null,
+  runtimeWorktrees: null,
+  languageServer: null,
+  resume: null,
+  parentFid: null,
+  parentMonth: null,
+  parentPath: null,
+  parentPromoted: null,
+  auditPaths: [],
+  workstreams: [],
+  blockers: [],
+  publish: null,
+  publishSource: null,
+  namedBranch: null,
+  pushMode: null,
+  prNumber: null,
+  debugAttempt: null,
+  debugMode: null,
+  repro: null,
+  gates: null,
+  shipBranch: null,
+});
+
+/** One `Q1` question: lettered options with their effects, no recommendation. */
+function startQuestion(
+  title: string,
+  question: string,
+  options: Array<[option: string, effect: string]>,
+  meant: string,
+): string {
+  return [
+    `**Q1 — ${title}:** ${question}`,
+    ...[...options, ["Stop", "nothing changes; the run can be started again"]].map(
+      ([option, effect], i) => `${String.fromCharCode(65 + i)}) ${option} — ${effect}`,
+    ),
+    `Recommended: none — only you know which ${meant} you meant`,
+    "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+    'Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.',
+  ].join("\n");
+}
+
+/** The `ask` option that stands for "name another branch". */
+const ANOTHER_BRANCH = "another";
+
+interface StartRun {
+  ctx: RunContext;
+  workflow: string;
+  promptText: string;
+  out: Record<string, unknown>;
+  /** The lock this call holds: released on a stop or a failure before the run is open, kept on exit 80. */
+  lock?: { file: string; fid: string; token: string };
+  opened: boolean;
+  log: (m: string) => void;
+}
+
+function releaseStartLock(run: StartRun): void {
+  if (run.lock === undefined || run.opened) return;
+  releaseLock(run.lock.file, { workflow: run.workflow, ...run.lock });
+  run.out.lockToken = null;
+}
+
+/** `start` end to end: fills `run.out` and returns the exit code. */
+async function startFromPrompt(run: StartRun): Promise<number> {
+  const { ctx, workflow, promptText, out, log } = run;
+  if (git(ctx.cwd, ["rev-parse", "--git-dir"]) === null)
+    throw new CommandError(EXIT_START_SETUP, `${ctx.cwd} is not a git repository`);
+  const root = repoRoot(ctx.cwd);
+  const outboxDir = outboxRoot(ctx.cwd) ?? path.join(root, ".git", "bkit-outbox");
+  const given = str(ctx.flags.sessionDir);
+  const sessionDir = given === undefined ? newSessionDir(outboxDir) : path.resolve(ctx.cwd, given);
+  fs.mkdirSync(sessionDir, { recursive: true });
+  const stateFile = path.join(sessionDir, "start-state.json");
+  const state = readStartState(stateFile, log);
+  const save = () => fs.writeFileSync(stateFile, `${JSON.stringify(state)}\n`);
+  run.opened = state.opened === true;
+  const advisories: string[] = [];
+  const advise = (line: string) => {
+    advisories.push(line);
+    log(line);
+  };
+  Object.assign(out, {
+    advisories,
+    repoRoot: root,
+    outboxRoot: outboxDir,
+    sessionDir,
+    bkit: resolveBkitBinary(root),
+  });
+
+  if (ctx.flags.noFetch !== true && state.fetched !== true) {
+    const res = runGit(ctx.cwd, ["fetch", "origin", DEV]);
+    if (!res.ok) log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+    state.fetched = true;
+    save();
+  }
+  const resolved = resolveOwnerRepo(ctx.cwd);
+  if (resolved === null)
+    throw new CommandError(
+      EXIT_START_SETUP,
+      "could not resolve owner/repo: gh repo view failed and the origin remote is missing or unparseable",
+    );
+  const branch = git(ctx.cwd, ["branch", "--show-current"]) || null;
+  const behind = behindDev(ctx.cwd);
+  Object.assign(out, resolved, splitSlug(resolved.ownerRepo), behind, { branch });
+  delete out.source;
+  if (branch === null)
+    throw new CommandError(EXIT_START_SETUP, "HEAD is detached: no current branch");
+  const latest = bkitVersionStatus(
+    root,
+    git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]),
+  );
+  out.bkitAdvisory = latest.advisory;
+  if (latest.advisory !== null) advise(`[bkit-${workflow}] ${latest.advisory}`);
+  const config = readBkitConfig(root);
+  const tracker = readIssueTracker(ctx.cwd);
+  const { trackerTeam, trackerProject, trackerSite } = trackerScope(config);
+  Object.assign(out, { trackerKind: tracker, trackerTeam, trackerProject, trackerSite });
+  if (workflow === "plan" || workflow === "build") out.tasks = config.tasks;
+  if (workflow === "build" && behind.behindDev !== null && behind.behindDev > 0) {
+    const ago = behind.divergedAgo === null ? "" : ` / ${behind.divergedAgo} since divergence`;
+    advise(`[bkit-build] feature branch is ${behind.behindDev} commits behind dev${ago}`);
+  }
# 800 more lines of .bkit/core/engine/commands/workflow/workflows.ts not shown

### dist/commands/workflow/workflows.js
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 1f0d698de..58a0ea406 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1,9 +1,10 @@
 // bkit workflows start|fail|handover|close|promote|links|summary — a phase workflow's
 // lifecycle state.
 //
-// start     takes the feature lock (or checks the one Step 1 took) and opens a run
-//           with a `workflow-started` row, unless this is a resume of the same
-//           workflow's IN_PROGRESS run.
+// start     Step 1 in one call: resolves the issue and FID from the session prompt,
+//           takes the feature lock, prepares the worktree and opens a run with a
+//           `workflow-started` row, unless this is a resume of the same workflow's
+//           IN_PROGRESS run. Answers route go, ask or stop.
 // fail      the Failure Path's state and payloads: `workflow-failed` row, abort an
 //           in-progress rebase, release the lock, clear the sentinels, say whether
 //           a handover is due, and print the `bkit:failed` label set and the
@@ -22,47 +23,55 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { activeRunStatusRows, appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, tsCompare, withTargetLock, } from "../../ledgers/status.js";
+import { activeRunStatusRows, actionHash, appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, tsCompare, withTargetLock, } from "../../ledgers/status.js";
 import { compareTs, FAILURE_CAUSES, FAILURE_CAUSES_LIST, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
 import { check as checkCompleteness, deriveContract, parseRows, readCompleteness, } from "../../checks/status-holes.js";
 import { isDecisionStep } from "../../shared/decision-order.js";
 import { getWorkflowsRoot } from "../../shared/package-roots.js";
-import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
+import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, trackerScope, } from "../../shared/settings.js";
+import { bkitVersionStatus } from "../../shared/bkit-latest.js";
 import { gradeCompliance } from "../comply.js";
 import { minPushOutside, minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
-import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, managedRunFor, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
+import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, MAIN, managedRunFor, outboxRoot, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
 import { syncLocalDev } from "./local-dev.js";
-import { classifyAt } from "./runtime.js";
-import { anchorBkitStatus, maybePruneDisk, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
-import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
+import { assertRuntime, classifyAt, detect, writeRuntimeRow } from "./runtime.js";
+import { actionsPermissionsReadable, behindDev, newSessionDir, resolveBkitBinary, resolveOwnerRepo, splitSlug, } from "./repo.js";
+import { anchorBkitStatus, finishRebase, maybePruneDisk, parsePromptBranches, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
+import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, fetchIssueForSession, issueParts, parseComments, postStartWorkflowComment, readIssueBlockersForSession, writeStartLabels, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
-import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
-import { fidProblem, issueIdOf, logged, namedFid, readIssueTracker } from "./fids.js";
+import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, commitDirtyCoreLedgers, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
+import { fidProblem, issueIdOf, logged, namedFid, parsePromptIssues, readIssueTracker, recoverBranchFid, resolvePlanInputs, resolveWorkflowFid, } from "./fids.js";
 import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
-import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, monthBuckets, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
+import { EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, busyMessage, heldMessage, monthBuckets, tryAcquireWorkflowLock, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
 import { DECISION_LAYOUT, decisionItems, hasOwnerPlanReview, openDecision, optionAnswer, rowCommit, whoMayAnswer, } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
 import { FEATURE_STATUS } from "./roadmap.js";
-import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents, readStatusRows, readStatusRowsAt, str, } from "./status.js";
-import { WORKFLOW_STEPS } from "./step-table.js";
-import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
+import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents, readStatusRows, readStatusRowsAt, readResumeState, resolveDebugStartRoute, resolvePublish, str, } from "./status.js";
+import { isResumable, WORKFLOW_STEPS } from "./step-table.js";
+import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, classifyFailure, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
 import { checkEscalateCap, EXIT_MISSING_ESCALATE_SETTING as EXIT_COUNTERS_MISSING_ESCALATE, } from "./counters.js";
-import { addAllButCopied, removeWorktree, resolveFeatureWorktree, } from "./worktrees.js";
+import { addAllButCopied, EXIT_REBASE_CONFLICT, EXIT_REFUSED as EXIT_SETUP_REFUSED, removeWorktree, resolveFeatureWorktree, serenaWorktreeCheck, setupWorktreeForWorkflow, } from "./worktrees.js";
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"];
-/** Exit code (start --lock-held): the lock is missing or belongs to another owner. */
-export const EXIT_LOCK_NOT_HELD = 6;
+/** Exit code (start): anything else failed: the repo, branch, FID, issue files, PR probe, worktree, run or runtime. */
+export const EXIT_START_SETUP = 3;
+/** Exit code (start): more than one FID is logged for the issue. */
+export const EXIT_SEVERAL = 4;
+/** Exit code (start): no free FID is left for the run. */
+export const EXIT_NO_FREE = 5;
+/** Exit code (start): the issue has open blockers. */
+export const EXIT_BLOCKED_BY = 14;
 /** Exit code (fail): managed run hand-off to manager or owner; nothing written or released. */
 export const EXIT_ESCALATE_HANDOFF = 8;
 /** Exit code (handover --push): the branch has an open PR, so nothing was pushed. */
@@ -75,8 +84,6 @@ export const EXIT_FLUSH_FAILED = 11;
 export const EXIT_NO_VERSION = 12;
 /** Exit code (input): a named input file is missing or not in the expected shape. */
 export const EXIT_NO_INPUT = 13;
-/** Exit code (start --branch): the checkout is not on the named branch. */
-export const EXIT_WRONG_BRANCH = 15;
 /** Exit code (summary): the status file has no run of the workflow. */
 export const EXIT_NO_RUN = 16;
 /** Exit code (fail): managed run missing or invalid bkit.workflows.<workflow>.escalate setting. */
@@ -86,7 +93,7 @@ function workflowName(workflow) {
         throw new CommandError(EXIT.USAGE, `--workflow must be ${Object.keys(FEATURE_STATUS).join(", ")}`);
     return workflow;
 }
-/** start and close work in the current tree, the root `git rev-parse --show-toplevel` reports. */
+/** Where a run lives in the tree at `cwd`: `start` passes the prepared worktree, close its own checkout. */
 function whereInTree(cwd, o) {
     const root = repoRoot(cwd);
     const month = resolveMonth(root, o.fid, o.month);
@@ -128,12 +135,658 @@ const list = (v) => v ?? [];
 // ---------------------------------------------------------------------------
 // start
 // ---------------------------------------------------------------------------
-function checkHeldLock(file, who) {
-    const holder = readHolder(file);
-    if (holder === undefined)
-        throw new CommandError(EXIT_LOCK_NOT_HELD, `no lock at ${file}`);
-    if (!owns(holder, who))
-        throw new CommandError(EXIT_LOCK_NOT_HELD, `${file} is held by another owner: ${holder.line}`);
+/**
+ * Open the run of `workflow` in the tree at `cwd`, or resume its latest one when that is
+ * still IN_PROGRESS. The caller holds the feature's lock.
+ */
+export function openRun(o) {
+    const { workflow } = o;
+    const where = whereInTree(o.cwd, o);
+    const file = where.status;
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    if (!fs.existsSync(file))
+        fs.writeFileSync(file, "");
+    // A ship decides its handover afresh: a sentinel an earlier run left is stale.
+    if (workflow === "ship") {
+        for (const name of SENTINELS) {
+            const p = path.join(path.dirname(file), name);
+            if (!fs.existsSync(p))
+                continue;
+            fs.rmSync(p, { force: true });
+            o.log(`cleared stale ${name}`);
+        }
+    }
+    const resumed = lastRun(fold(readStatusEvents(file)), workflow)?.status === "IN_PROGRESS";
+    const holeyWarning = previousRunWarning(file, resumed);
+    if (holeyWarning !== null)
+        o.log(holeyWarning);
+    let row = null;
+    if (!resumed) {
+        if (workflow === "build") {
+            const earlier = fold(readStatusEvents(file)).filter((r) => r.workflow === "build").length;
+            if (earlier > 0)
+                archiveBuildRun(path.dirname(file), earlier, o.log);
+        }
+        // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
+        const asks = readBkitConfig(where.tree).asks;
+        const limits = Object.fromEntries(ASK_POINTS.filter((p) => p.startsWith(`${workflow}.`)).map((p) => [p, asks[p]]));
+        if (ESCALATE_WORKFLOWS.includes(workflow)) {
+            const esc = readEscalateSetting(where.tree, workflow);
+            if (esc.ok) {
+                limits[`${workflow}.escalate`] = { ask: esc.ask, maxEscalate: esc.maxEscalate };
+            }
+        }
+        let progress;
+        try {
+            progress = sessionPublication(o.cwd, o.sessionDir, workflow)?.invocation;
+        }
+        catch {
+            commentDiagnostic({ cwd: o.cwd, workflow, log: (line) => o.log(line) }, "[bkit-tracker] invocation association unavailable; progress may start fresh", []);
+        }
+        row = {
+            type: "workflow-started",
+            workflow,
+            at: statusTimestamp(),
+            parentSha: headSha(path.dirname(file)),
+            // Marks a build run whose pause answers are rows: its decision files are never old.
+            ...(workflow === "build" ? { decisionLayout: DECISION_LAYOUT } : {}),
+            ...(progress === undefined ? {} : { progress }),
+            ...(Object.keys(limits).length === 0 ? {} : { limits }),
+        };
+        fs.appendFileSync(file, appendLine(row));
+    }
+    recordChat(file, workflow, o.env ?? process.env, o.log);
+    const runs = fold(readStatusEvents(file));
+    const run = runNumber(runs, workflow);
+    const current = resumed ? lastRun(runs, workflow) : undefined;
+    return {
+        file,
+        resumed,
+        row,
+        run,
+        lastDoneStep: current?.steps.filter((s) => s.status === "DONE").at(-1)?.step ?? null,
+        openDecision: resumed
+            ? openDecision(path.dirname(file), where.tree, workflow, run, (current?.steps ?? [])
+                .filter((s) => s.step === `${workflow}-decision`)
+                .flatMap((s) => s.artifacts))
+            : null,
+    };
+}
+function readStartState(file, log) {
+    if (!fs.existsSync(file))
+        return {};
+    const parsed = parseJson(fs.readFileSync(file, "utf-8"));
+    const value = parsed.ok ? parsed.value : null;
+    if (typeof value === "object" && value !== null && !Array.isArray(value))
+        return value;
+    log(`${file}: start-state is not a JSON object; starting over`);
+    return {};
+}
+/** Every key `start` prints, whatever the workflow and the route. */
+const startOutput = () => ({
+    route: "go",
+    askKind: null,
+    question: null,
+    message: null,
+    advisories: [],
+    bkit: null,
+    ownerRepo: null,
+    owner: null,
+    repo: null,
+    branch: null,
+    behindDev: null,
+    divergedAgo: null,
+    repoRoot: null,
+    outboxRoot: null,
+    outbox: null,
+    sessionDir: null,
+    bkitAdvisory: null,
+    fid: null,
+    month: null,
+    lockToken: null,
+    heldBy: null,
+    fids: [],
+    trackerKind: null,
+    trackerTeam: null,
+    trackerProject: null,
+    trackerSite: null,
+    issueId: null,
+    ref: null,
+    state: null,
+    labels: [],
+    add: [],
+    title: null,
+    url: null,
+    noIssueWarning: null,
+    trackerState: null,
+    board: null,
+    boardSkipped: null,
+    labelsWrite: null,
+    boardWrite: null,
+    commentFile: null,
+    tracker: null,
+    mcpStep: null,
+    reason: null,
+    tasks: null,
+    worktreePath: null,
+    mode: null,
+    branchWarning: null,
+    logDir: null,
+    bookRoot: null,
+    file: null,
+    run: null,
+    resumed: null,
+    openDecision: null,
+    baseSha: null,
+    startSha: null,
+    runtime: null,
+    runtimeHeadless: null,
+    runtimeWorktrees: null,
+    languageServer: null,
+    resume: null,
+    parentFid: null,
+    parentMonth: null,
+    parentPath: null,
+    parentPromoted: null,
+    auditPaths: [],
+    workstreams: [],
+    blockers: [],
+    publish: null,
+    publishSource: null,
+    namedBranch: null,
+    pushMode: null,
+    prNumber: null,
+    debugAttempt: null,
+    debugMode: null,
+    repro: null,
+    gates: null,
+    shipBranch: null,
+});
+/** One `Q1` question: lettered options with their effects, no recommendation. */
+function startQuestion(title, question, options, meant) {
+    return [
+        `**Q1 — ${title}:** ${question}`,
+        ...[...options, ["Stop", "nothing changes; the run can be started again"]].map(([option, effect], i) => `${String.fromCharCode(65 + i)}) ${option} — ${effect}`),
+        `Recommended: none — only you know which ${meant} you meant`,
+        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
+        'Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.',
+    ].join("\n");
+}
+/** The `ask` option that stands for "name another branch". */
+const ANOTHER_BRANCH = "another";
+function releaseStartLock(run) {
+    if (run.lock === undefined || run.opened)
+        return;
+    releaseLock(run.lock.file, { workflow: run.workflow, ...run.lock });
+    run.out.lockToken = null;
+}
+/** `start` end to end: fills `run.out` and returns the exit code. */
+async function startFromPrompt(run) {
+    const { ctx, workflow, promptText, out, log } = run;
+    if (git(ctx.cwd, ["rev-parse", "--git-dir"]) === null)
+        throw new CommandError(EXIT_START_SETUP, `${ctx.cwd} is not a git repository`);
+    const root = repoRoot(ctx.cwd);
+    const outboxDir = outboxRoot(ctx.cwd) ?? path.join(root, ".git", "bkit-outbox");
+    const given = str(ctx.flags.sessionDir);
+    const sessionDir = given === undefined ? newSessionDir(outboxDir) : path.resolve(ctx.cwd, given);
+    fs.mkdirSync(sessionDir, { recursive: true });
+    const stateFile = path.join(sessionDir, "start-state.json");
+    const state = readStartState(stateFile, log);
+    const save = () => fs.writeFileSync(stateFile, `${JSON.stringify(state)}\n`);
+    run.opened = state.opened === true;
+    const advisories = [];
+    const advise = (line) => {
+        advisories.push(line);
+        log(line);
+    };
+    Object.assign(out, {
+        advisories,
+        repoRoot: root,
+        outboxRoot: outboxDir,
+        sessionDir,
+        bkit: resolveBkitBinary(root),
+    });
+    if (ctx.flags.noFetch !== true && state.fetched !== true) {
+        const res = runGit(ctx.cwd, ["fetch", "origin", DEV]);
+        if (!res.ok)
+            log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+        state.fetched = true;
+        save();
+    }
+    const resolved = resolveOwnerRepo(ctx.cwd);
+    if (resolved === null)
+        throw new CommandError(EXIT_START_SETUP, "could not resolve owner/repo: gh repo view failed and the origin remote is missing or unparseable");
+    const branch = git(ctx.cwd, ["branch", "--show-current"]) || null;
+    const behind = behindDev(ctx.cwd);
+    Object.assign(out, resolved, splitSlug(resolved.ownerRepo), behind, { branch });
+    delete out.source;
+    if (branch === null)
+        throw new CommandError(EXIT_START_SETUP, "HEAD is detached: no current branch");
+    const latest = bkitVersionStatus(root, git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]));
+    out.bkitAdvisory = latest.advisory;
+    if (latest.advisory !== null)
+        advise(`[bkit-${workflow}] ${latest.advisory}`);
+    const config = readBkitConfig(root);
+    const tracker = readIssueTracker(ctx.cwd);
+    const { trackerTeam, trackerProject, trackerSite } = trackerScope(config);
+    Object.assign(out, { trackerKind: tracker, trackerTeam, trackerProject, trackerSite });
+    if (workflow === "plan" || workflow === "build")
+        out.tasks = config.tasks;
+    if (workflow === "build" && behind.behindDev !== null && behind.behindDev > 0) {
+        const ago = behind.divergedAgo === null ? "" : ` / ${behind.divergedAgo} since divergence`;
+        advise(`[bkit-build] feature branch is ${behind.behindDev} commits behind dev${ago}`);
+    }
+    const stop = (message) => {
+        releaseStartLock(run);
+        delete state.pendingAsk;
+        save();
+        Object.assign(out, { route: "stop", message });
+        return EXIT.OK;
+    };
+    const ask = (kind, question, options = []) => {
+        if (classifyAt(ctx.cwd) === "GITHUB_ACTION")
+            return stop(`nobody can be asked in this run, so it stops:\n${question}`);
+        state.pendingAsk = { kind, options };
+        save();
+        Object.assign(out, { route: "ask", askKind: kind, question });
+        return EXIT.OK;
+    };
+    const unread = (step, err) => {
+        out.mcpStep = step;
+        out.reason = classifyFailure(err);
+        log(`${step}: the tracker read is unavailable (${String(out.reason)})`);
+        return EXIT.USE_MCP;
+    };
+    const askBranch = (problem, candidates) => ask("branch-select", startQuestion("Branch", `${problem}. Which existing branch did you mean?`, [
+        ...candidates.map((b) => [
+            `Use branch ${b}`,
+            workflow === "ship" ? `ship ships ${b}` : `debug adopts ${b} and runs its tests there`,
+        ]),
+        ["Name another branch", "reply with its name"],
+    ], "branch"), [...candidates, ANOTHER_BRANCH, "stop"]);
+    const answerFile = str(ctx.flags.answerFile);
+    if (answerFile !== undefined) {
+        const abs = path.resolve(ctx.cwd, answerFile);
+        if (!fs.existsSync(abs))
+            throw new CommandError(EXIT_NO_INPUT, `--answer-file ${abs} does not exist`);
+        const pending = state.pendingAsk;
+        if (pending !== undefined) {
+            const reply = fs.readFileSync(abs, "utf-8").trim();
+            const letter = /^([A-Za-z])(?:\)|$)/.exec(reply)?.[1]?.toUpperCase();
+            const picked = letter === undefined ? undefined : pending.options[letter.charCodeAt(0) - 65];
+            if (picked === "stop" || /^"?stop"?\.?$/i.test(reply))
+                return stop("");
+            if (pending.kind === "branch-select") {
+                const name = (picked ?? reply).replace(/^branch=/, "").trim();
+                if (name !== ANOTHER_BRANCH && name !== "")
+                    state.branch = name;
+            }
+            else {
+                const id = picked ??
+                    parsePromptIssues(ctx.cwd, reply, tracker === "none" ? "github" : tracker)
+                        .candidates[0] ??
+                    /^#?([0-9]+)$/.exec(reply)?.[1];
+                if (id !== undefined)
+                    state.issue = id;
+            }
+            delete state.pendingAsk;
+            save();
+        }
+    }
+    let issue = "";
+    if (tracker === "none") {
+        log("Tracker not wired — proceeding without issue ID.");
+    }
+    else {
+        issue = state.issue ?? "";
+        if (issue === "") {
+            const { candidates } = parsePromptIssues(ctx.cwd, promptText, tracker);
+            if (candidates.length > 1) {
+                const refs = candidates.map((id) => issueRef(id, tracker));
+                return ask("issue-ambiguous", startQuestion("Issue", "the prompt names more than one issue. Which one did you mean?", refs.map((ref) => [`Use ${ref}`, `the run works on ${ref}`]), "issue"), [...candidates, "stop"]);
+            }
+            issue = candidates[0] ?? "";
+        }
+        if (issue === "") {
+            const named = namedFid(promptText, [
+                ...new Set([git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, root]),
+            ]);
+            if (named !== null || branch.startsWith("feat/")) {
+                const recovered = recoverBranchFid(ctx.cwd, named === null ? branch : `feat/${named}`, tracker);
+                if (recovered.ok)
+                    issue = recovered.parsed.issueId ?? "";
+                else if (named === null)
+                    return ask("branch-rename", `**Action needed — Branch name:** rename ${branch} to feat/{lowercase-slug}, or name an issue. Then say "continue".`);
+            }
+        }
+    }
+    let namedBranch = null;
+    if (workflow === "debug" || workflow === "ship") {
+        const parsed = parsePromptBranches(ctx.cwd, state.branch === undefined ? promptText : `branch=${state.branch}`);
+        if (parsed.status === "ambiguous")
+            return askBranch(`the prompt names more than one branch (${parsed.candidates.join(", ")})`, parsed.candidates);
+        if (parsed.status === "missing") {
+            if (workflow === "ship")
+                throw new CommandError(EXIT_START_SETUP, `branch ${parsed.branch} does not exist`);
+            return askBranch(`branch ${parsed.branch} does not exist`, []);
+        }
+        if (parsed.status === "ok")
+            namedBranch = parsed.branch;
+        out.namedBranch = namedBranch;
+    }
+    let facts = null;
+    const reuse = state.issueFiles === undefined || state.issueFiles === issue;
+    const unreadable = (err) => {
+        if (err instanceof CommandError && err.code !== EXIT.USE_MCP)
+            throw err;
+        return err;
+    };
+    if (issue !== "") {
+        try {
+            facts = await fetchIssueForSession(ctx.cwd, sessionDir, issue, reuse);
+        }
+        catch (err) {
+            return unread("issue-fetch", unreadable(err));
+        }
+        state.issueFiles = issue;
+        save();
+        Object.assign(out, {
+            title: facts.title,
+            url: facts.url,
+            state: facts.state,
+            labels: facts.labels,
+        });
+    }
+    Object.assign(out, { issueId: issue, ref: issueRef(issue, tracker) });
+    if (issue !== "" && workflow === "build") {
+        let blockers;
+        try {
+            blockers = await readIssueBlockersForSession(ctx.cwd, sessionDir, issue, reuse);
+        }
+        catch (err) {
+            return unread("blocked-by", unreadable(err));
+        }
+        const open = blockers.filter((b) => b.open);
+        out.blockers = (open.length > 0 ? open : blockers).map(({ id, state: s }) => ({
+            id,
+            state: s,
+        }));
+        if (open.length > 0) {
+            log(`${issueRef(issue, tracker)} is blocked by ${open.map((b) => b.id).join(", ")}`);
+            return EXIT_BLOCKED_BY;
+        }
+    }
+    const found = resolveWorkflowFid({
+        cwd: ctx.cwd,
# 592 more lines of dist/commands/workflow/workflows.js not shown

### .bkit/instructions.md
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 06b057647..9ea931bf6 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1041,7 +1041,7 @@ Clause section lines:
 - refs:
   - `.bkit/trackers.md` § Issue shapes
 - workflow:
-  - specialised: all except `bkit-ship`
+  - specialised: all except `bkit-build`, `bkit-debug`, `bkit-plan`, `bkit-ship`
 - prompt:
   - specialised: `bkit-audit-generate`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
   - applies: `bkit-utility-update-roadmap`, `bkit-utility-update-tracker`
@@ -1278,13 +1278,6 @@ Clause section lines:
 ### commit-only-your-files
 
 - rule: Universal Rules › Git, CI & Merges
-- drift:
-  - `bkit-build:546`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:229`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:243`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
-    - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
 
 ```text
 **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may triage parallel-worker overlaps for a child FID bound to that run and escalates foreign human edits to the owner.
@@ -1425,8 +1418,6 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - carry: `bkit-build-challenge-*`, `bkit-build-plan-*`, `bkit-debug-failure-*`, `bkit-design-review-*`, `bkit-utility-update-*`, `bkit-audit-generate`, `bkit-build-install-skills`, `bkit-debug-abort-handover`, `bkit-design-generate`, `bkit-design-organise`, `bkit-design-spike`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs`, `bkit-build-plan-convert`
-- workflow:
-  - specialised: `bkit-build`, `bkit-plan`
 - prompt:
   - specialised: `bkit-audit-generate`, `bkit-utility-update-tracker`
 - audit:
@@ -1490,7 +1481,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:691`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:610`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1734,7 +1725,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:691`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:610`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -2316,8 +2307,6 @@ Clause section lines:
 ### branches
 
 - rule: Orchestrator Rules › Git, CI & Merges
-- workflow:
-  - specialised: all except `bkit-auto`, `bkit-design`
 
 ```text
 **Branches:** `feat/{FID}` is preferred when minting new branches; resolve `FID` from tracker markers or, with no tracker wired, from a `feat/{FID}` branch. When an adopted `claude/…` / `cursor/…` branch cannot be renamed, use it as it is, with no `{FID}` in its name.
@@ -3004,10 +2993,11 @@ Apply **Interrupted review** recovery, then finish
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**Resume:** After Step 2, {{when?}}`"{BKIT}" status resume --workflow={{workflow}} --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+**Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, {{when?}}continue at Step `resume.number`.
 ```
 
 ```retired
+**Resume:** After Step 2, {{when?}}`"{BKIT}" status resume --workflow={{workflow}} --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 **Resume:** After Step 2, {{when?}}`"{BKIT}" status resume --workflow={{workflow}} --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 ALWAYS run again and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 **Resume:** After Step 2, {{when?}}`"{BKIT}" status resume --workflow={{workflow}} --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 always run again and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 **Resume:** On start, fold {{log}} — pick up after last `DONE` step in active `IN_PROGRESS` workflow.
@@ -3040,23 +3030,20 @@ Apply **Interrupted review** recovery, then finish
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**Locks:** Step 1 takes {{lock}} with `bkit locks acquire --kind=workflow` (hold `token`); {{release}}. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+**Locks:** Step 1 takes {{lock}} in `bkit workflows start`; {{release}}. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 ```
 
 ```retired
+**Locks:** Step 1 takes {{lock}} with `bkit locks acquire --kind=workflow` (hold `token`); {{release}}. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 **Locks:** Step 1 takes {{lock}} with `bkit locks acquire --kind=workflow` (hold `token`); {{release}}. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 ```
 
 ### workflow-lock-busy
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-```
+- retired: yes
 
 ```retired
+Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
 **If** exit 8 → another run of this feature is still working, so tell the owner that `heldBy.workflow` has held `{FID}` since `heldBy.since` and last stepped at `heldBy.lastStepAt`, that nothing changed, and that this run can start again once that run ends or has been idle 30 minutes → **STOP**. Run no **Failure Path**, and write no label, comment or status row, because the other run is healthy and keeps its lock.
 ```
 
@@ -5999,7 +5986,7 @@ Record the reply before anything else:
 - carriers: workflow all except `bkit-auto`
 
 ```text
-`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 ```
 
 ```retired
@@ -6038,14 +6025,10 @@ Null `labels`: omit label writes; apply state and board.
 
 ### workflow-phase-start-labels-null
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-Null → hold `--label` snapshot as `LABELS`.
-```
+- retired: yes
 
 ```retired
+Null → hold `--label` snapshot as `LABELS`.
 Null → keep `--label`.
 Null → keep the `--label` snapshot.
 Printed `labels: null` → keep the passed-in `--label` snapshot as `LABELS`.
@@ -6618,61 +6601,206 @@ A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that l
 **If** `{{command}}` exits non-zero → **Failure Path**.
 ```
 
+### workflow-input-written
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`, `bkit-ship`
+
+```text
+Input file written (`workflows input`)
+```
+
 ### workflow-session-prompt
 
 - workflow: where-used
 - carriers: workflow all except `bkit-auto`
 
 ```text
+Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+```
+
+```retired
 Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
 ```
 
-### workflow-tests-lock-wait
+### workflow-start-resolve
 
-- workflow: repeatable
-- carriers: workflow `bkit-debug`, `bkit-ship`
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
 
 ```text
-**If** exit 81 → end turn, re-run this block.
+Resolve the binary and the session folder:
 ```
 
-### workflow-fid-named-held
+### workflow-start-held-bkit
 
 - workflow: where-used
 - carriers: workflow all except `bkit-auto`
 
 ```text
-Hold `fidNamed` as `FID_NAMED`.
+Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
 ```
 
-```retired
-Hold `fidNamed` as `{FID_NAMED}`.
+### workflow-start-flags
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+A re-run below appends its flags to this command and keeps those added before it.
 ```
 
-### workflow-issue-id-parsed
+### workflow-start-issue-fetch
 
 - workflow: where-used
 - carriers: workflow all except `bkit-auto`
 
 ```text
-Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
+**If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
 ```
 
-```retired
-Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
-**Else** → hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
+### workflow-start-held
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
 ```
 
-### workflow-issue-id-missing
+### workflow-start-advisories
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Emit each `advisories` line.
+```
+
+### workflow-start-labels-held
 
 - workflow: repeatable
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
+Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+```
+
+### workflow-start-route-go
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** `route` = `go` → next sub-step.
+```
+
+### workflow-start-route-ask
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
 ```
 
+### workflow-start-route-stop
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+```
+
+### workflow-start-route-else
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+```
+
+### workflow-start-fallback
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+```
+
+### workflow-start-enter
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Enter the worktree and check `pwd`:
+```
+
+### workflow-start-record
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Record the step:
+```
+
+### workflow-base-sha-held
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+Hold `baseSha` as `BASE_SHA` (empty when null).
+```
+
+### workflow-task-caps-held
+
+- workflow: where-used
+- carriers: workflow `bkit-build`, `bkit-plan`
+
+```text
+Hold `tasks.maxPerGroup` as `MAX_TASKS_PER_GROUP`, `tasks.maxTestsPerGroup` as `MAX_TESTS_PER_GROUP`, `tasks.maxTestsPerTask` as `MAX_TESTS_PER_TASK`, `tasks.maxTestFilesPerTask` as `MAX_TEST_FILES_PER_TASK`.
+```
+
+### workflow-tests-lock-wait
+
+- workflow: repeatable
+- carriers: workflow `bkit-debug`, `bkit-ship`
+
+```text
+**If** exit 81 → end turn, re-run this block.
+```
+
+### workflow-fid-named-held
+
+- retired: yes
+
+```retired
+Hold `fidNamed` as `FID_NAMED`.
+Hold `fidNamed` as `{FID_NAMED}`.
+```
+
+### workflow-issue-id-parsed
+
+- retired: yes
+
 ```retired
+Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
+Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
+**Else** → hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
+```
+
+### workflow-issue-id-missing
+
+- retired: yes
+
+```retired
+**If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
 **If** no `ID` found → recover `ISSUE_ID` from the branch; no `FID` in the session prompt and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
 **If** no `ID` found → recover the issue from the branch, which needs a `FID` named in the session prompt or `BRANCH` = `feat/{FID}` (neither → as exit 0 with `issueId` null):
 **If** no `ID` found → with a `FID` named in the session prompt or `BRANCH` = `feat/{FID}`, run `"{BKIT}" fids parse --branch="feat/{FID}"` → hold a non-null `issueId` as `ISSUE_ID`. **Else** → set `ISSUE_ID=""`, emit the no-issue warning once `FID` is held, continue; never create a tracker issue.
@@ -6682,24 +6810,19 @@ Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
 
 ### workflow-issue-id-parse-hit
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
+- retired: yes
 
-```text
+```retired
 **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
 ```
 
 ### workflow-issue-id-parse-none
 
-- workflow: where-used
+- retired: yes
 - tags: tracker-issue-creation
-- carriers: workflow all except `bkit-auto`
-
-```text
-**Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-```
 
 ```retired
+**Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
 **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; NEVER create a tracker issue.
 **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held → continue; never create a tracker issue.
 **If** exit 0 and `issueId` null → set `ISSUE_ID=""`, emit the no-issue warning once `FID` is held, continue; never create a tracker issue.
@@ -6707,14 +6830,10 @@ Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
 
 ### workflow-issue-id-parse-slug
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-**If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-```
+- retired: yes
 
 ```retired
+**If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
 **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
 **If** exit 3 → **STOP**; tell the user to rename `BRANCH` to `feat/{lowercase-slug}` or name an issue; never the **Failure Path**.
 **If** exit 3 → **STOP**, telling the user `BRANCH` is not a lowercase slug: rename it to `feat/{lowercase-slug}` or name an issue in the session prompt; nothing started, never the Failure Path.
@@ -6722,14 +6841,10 @@ Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
 
 ### workflow-issue-id-parse-ambiguous
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-**If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-```
+- retired: yes
 
 ```retired
+**If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
 **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
 **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
 **If** exit 8 → ask the owner in this session, plain text, not through a host question tool, in one message with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option line per issue `fids parse` printed under `ambiguous` (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then the line `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row (none exists yet); end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
@@ -6738,46 +6853,36 @@ Hold `issue` as `{ISSUE_ID}`, `ref` as `{REF}`.
 
 ### workflow-issue-id-none
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-Log `Tracker not wired — proceeding without issue ID.`
-```
+- retired: yes
 
 ```retired
+Log `Tracker not wired — proceeding without issue ID.`
 Scan session prompt for `<id>{ID}</id>` or `ISSUE-{ID}` → first match → `ISSUE_ID`. **If** no `ID` found → set `ISSUE_ID=""`, log `Tracker not wired — proceeding without issue ID.`, continue with FID derived from branch name.
 Scan session prompt for `<id>{ID}</id>` or `ISSUE-{ID}` → first match → `ISSUE_ID`. **If** no `ID` found → set `ISSUE_ID=""` and log `Tracker not wired — proceeding without issue ID.` Workflow continues with FID derived from branch name.
 ```
 
 ### workflow-issue-fetch
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
+- retired: yes
 
-```text
+```retired
 Read the issue into `{SESSION_DIR}`:
 ```
 
 ### workflow-issue-fetch-hold
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
-
-```text
-Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`.
-```
+- retired: yes
 
 ```retired
+Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`.
 Hold `state` as `{STATE}`, `labels` as `{LABELS}`, `title` as `{TITLE}`, `url` as `{URL}`.
 ```
 
 ### workflow-issue-fetch-fallback
 
-- workflow: where-used
-- carriers: workflow all except `bkit-auto`
+- retired: yes
 
-```text
+```retired
 **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
 ```
 
@@ -6805,28 +6910,19 @@ Hold `state` as `{STATE}`, `labels` as `{LABELS}`.
 
 ### workflow-issue-read-none
 
-- workflow: repeatable
-- carriers: workflow all except `bkit-auto`, `bkit-build`
-
-```text
-{{reason}} → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
-```
+- retired: yes
 
 ```retired
+{{reason}} → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
 No tracker wired — set `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; the input artifact is built from the session prompt alone.
 ```
 
 ### workflow-repo-held
 
-- workflow: where-used
-- anchored: yes
-- carriers: workflow all except `bkit-auto`
-
-```text
-Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as {{branch}}, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`
-```
+- retired: yes
 
 ```retired
+Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as {{branch}}, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`
# 460 more lines of .bkit/instructions.md not shown

### .bkit/core/engine/audits/workflows/workflow-shape.test.ts
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 0ee52baf2..b7db0b86a 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -16,6 +16,7 @@ import { DECISION_ROUTES, WORKFLOW_STEPS } from "../../commands/workflow/step-ta
 import { applyCodexSkill } from "../../install/modules/codex";
 import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
 import * as trackersMod from "../../render/trackers";
+import { compileText, parseClauses } from "../../tools/instructions";
 
 const { substituteWorkflow } = trackersMod;
 
@@ -785,12 +786,19 @@ describe("gate logs", () => {
   );
 });
 
+const engine = () =>
+  fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/engine/commands/workflow/workflows.ts"),
+    "utf-8",
+  );
+
 describe("debug Step 1 start decisions", () => {
   const step1 = () => section(workflow("debug"), /Step 1 — Start Workflow/);
 
-  it("decides attempt, mode, repro and gates with one `status route --prompt-file`", () => {
-    const [line, ...more] = commandLines(step1(), "status route");
-    expect(more).toEqual([]);
+  it("decides attempt, mode, repro and gates with one `workflows start --prompt-file`", () => {
+    // `workflows start` runs that route on the prompt file; Step 1 holds what it prints.
+    expect(commandLines(step1(), "status route")).toEqual([]);
+    const [line] = commandLines(step1(), "workflows start");
     expect(line).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
     for (const held of [
       "`debugAttempt` as `DEBUG_ATTEMPT`",
@@ -799,6 +807,7 @@ describe("debug Step 1 start decisions", () => {
       "`gates` as `GATES`",
     ])
       expect(step1()).toContain(held);
+    expect(engine()).toContain("resolveDebugStartRoute(ctx.cwd, { fid, month, promptText })");
   });
 
   it("reconstructs nothing in shell or prose", () => {
@@ -817,22 +826,21 @@ describe("debug Step 1 start decisions", () => {
 
 describe("Step 1 FID check", () => {
   it.each(PHASES)(
-    "%s resolves the FID at Step 1 with `fids resolve`, outside every tracker block",
+    "%s resolves the FID at Step 1 with `workflows start`, outside every tracker block",
     (name) => {
+      // `workflows start` resolves it, as `fids resolve` does.
       const step1 = section(workflow(name), /Step 1 — Start Workflow/);
-      const at = step1.indexOf(`"{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"`);
-      expect(at, `${name}: no fids resolve in Step 1`).toBeGreaterThanOrEqual(0);
+      const at = step1.indexOf(`"{BKIT}" workflows start --workflow=${name}`);
+      expect(at, `${name}: no workflows start in Step 1`).toBeGreaterThanOrEqual(0);
       // Not inside a tracker block: the last block marker before it closes one (or there is none).
       expect(
         unclosedTrackerMarker(step1.slice(0, at)),
-        `${name}: fids resolve sits inside a tracker block`,
+        `${name}: workflows start sits inside a tracker block`,
       ).toBeUndefined();
-      const [line] = commandLines(step1, "fids resolve");
-      expect(line).toContain(`--workflow=${name}`);
-      expect(step1).toContain("**If** exit 0 → hold `fid` as `FID`");
-      expect(step1).toContain("**If** exit 4 → **Failure Path** listing `fids`");
+      expect(step1).toContain("`fid` as `FID`");
+      expect(step1).toContain("naming `fids` on exit 4");
       // The chain, the suffixing and the format check all live in the engine.
-      for (const gone of ["fids find", "fids free", '"{BKIT}" fids check']) {
+      for (const gone of ["fids resolve", "fids find", "fids free", '"{BKIT}" fids check']) {
         expect(step1, `${name}: ${gone}`).not.toContain(gone);
       }
       // Gate 1 re-checks the FID shape and the lock mechanically.
@@ -844,14 +852,14 @@ describe("Step 1 FID check", () => {
   );
 
   it.each(PHASES)(
-    "%s writes the session prompt to a file and reads it with `fids parse`",
+    "%s writes the session prompt to a file and passes it to `workflows start`",
     (name) => {
       const step1 = section(workflow(name), /Step 1 — Start Workflow/);
       expect(step1).toContain("`sessionDir` as `SESSION_DIR`");
       expect(step1).toContain("Write the session prompt verbatim to `{SESSION_DIR}/prompt.md`");
-      expect(step1).toContain('"{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"');
-      expect(step1).toContain("Hold `fidNamed` as `FID_NAMED`");
+      expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
       expect(step1).not.toContain("tr '[:upper:]' '[:lower:]'");
+      expect(engine()).toContain("parsePromptIssues(ctx.cwd, promptText, tracker)");
     },
   );
 });
@@ -859,9 +867,7 @@ describe("Step 1 FID check", () => {
 describe("resume facts", () => {
   it("build resumes an open decision from `openDecision`, not a file scan", () => {
     const text = workflow("build");
-    expect(text).toContain(
-      '**If** Step 2\'s `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null',
-    );
+    expect(text).toContain("**If** Step 1's `workflows start` printed `openDecision` != null");
     expect(text).not.toContain("holds `Status: OPEN` → resume");
     for (const field of [
       "decision",
@@ -1053,7 +1059,8 @@ describe("resume facts", () => {
 
   it("the Resume rule reads gateRerun and rerunFrom from status resume", () => {
     const line = bulletBlock(workflow("build"), "Resume");
-    expect(line).toContain('"{BKIT}" status resume --workflow=build --file="{STATUS}"');
+    // `workflows start` prints the `status resume` object as `resume`.
+    expect(line).toContain("Step 1's `workflows start` prints `resume`");
     expect(line).toContain("`gateRerun`");
     expect(line).toContain("`verificationRecovery`");
     // The Gate rerun steps ask the engine for the target and share the pause's jumps.
@@ -1063,13 +1070,17 @@ describe("resume facts", () => {
 });
 
 describe("pre-worktree commit", () => {
-  it.each(["design", "plan", "build"])("%s passes the repo root explicitly", (name) => {
-    const lines = commandLines(workflow(name), "ledgers commit").filter((l) =>
-      l.includes("pre-worktree"),
-    );
-    expect(lines.length, name).toBe(1);
-    expect(lines[0]).toContain('--root="{REPO_ROOT}"');
-  });
+  it.each(["design", "plan", "build"])(
+    "%s leaves the commit to `workflows start`, which passes the repo root",
+    (name) => {
+      // `workflows start` commits the dirty core ledgers at the repo root.
+      const lines = commandLines(workflow(name), "ledgers commit").filter((l) =>
+        l.includes("pre-worktree"),
+      );
+      expect(lines, name).toEqual([]);
+      expect(engine()).toContain("commitDirtyCoreLedgers({ root, month, fid }, log)");
+    },
+  );
 });
 
 describe("Failure Path", () => {
@@ -1656,7 +1667,7 @@ describe("build", () => {
   it("issue comments newer than a valid plan send the build through convert once", () => {
     // `workflows input` counts the comments posted after the plan's last commit; convert
     // writes them into the plan before any code, so every later agent works from it.
-    expect(section(build, /Step 2 — Worktree Setup/)).toContain(
+    expect(section(build, /Step 2 — Prepare Input/)).toContain(
       "Hold `newerThanPlan` as `NEWER_COMMENTS`.",
     );
     const step4 = section(build, /Step 4 — Plan Convert/);
@@ -2065,7 +2076,7 @@ describe("build", () => {
   });
 
   it("build writes one input file with every input in Step 2, before any plan check", () => {
-    const step2 = section(build, /Step 2 — Worktree Setup/);
+    const step2 = section(build, /Step 2 — Prepare Input/);
     const input = commandLines(step2, "workflows input").find((l) =>
       l.includes("--workflow=build"),
     );
@@ -2119,11 +2130,13 @@ describe("live docs", () => {
 });
 
 describe("resume", () => {
-  it.each(PHASES)("%s: the Resume line calls `status resume`", (name) => {
+  it.each(PHASES)("%s: the Resume line reads `resume` from `workflows start`", (name) => {
+    // `workflows start` makes that call and prints its result as `resume`.
     const line = workflow(name)
       .split("\n")
       .find((l) => l.startsWith("- **Resume:**"));
-    expect(line, name).toContain(`"{BKIT}" status resume --workflow=${name} --file="{STATUS}"`);
+    expect(line, name).toContain("Step 1's `workflows start` prints `resume`");
+    expect(line, name).toContain("continue at Step `resume.number`");
   });
 
   it.each(PHASES)(
@@ -2905,14 +2918,6 @@ function guardedPost(lines: string[], blocks: TrackerBlock[], i: number): boolea
 const blocksWithin = (lines: string[], from: number, to: number): TrackerBlock[] =>
   trackerBlocks(lines).filter((b) => b.start >= from && b.end <= to);
 
-/** The wired-tracker blocks of Step 1 that read blockers. */
-const blockerBlocks = (step1: string[]): TrackerBlock[] =>
-  trackerBlocks(step1).filter(
-    (b) =>
-      ["github", "linear", "jira", "true"].includes(b.kind) &&
-      /blocked|blockers/.test(step1.slice(b.start, b.end + 1).join("\n")),
-  );
-
 /** Line indexes of `branches push` fences. */
 const pushFences = (lines: string[]): number[] =>
   lines.flatMap((l, i) =>
@@ -2938,7 +2943,7 @@ describe("issue-less runs", () => {
       const blocks = trackerBlocks(lines);
       const fences = boardFences(lines);
       expect(fences.length, `${name}: no issues labels --board fence found`).toBeGreaterThanOrEqual(
-        2,
+        1,
       );
       for (const i of fences) {
         const block = innermostBlock(blocks, i);
@@ -2969,24 +2974,27 @@ describe("issue-less runs", () => {
     }
   });
 
-  it.each(PHASES)("%s: fids resolve and steps gate carry --issue in every workflow", (name) => {
-    // The flag sits in a tracker block (a `none` run has no issue), so read the wired render.
-    const text = substituteWorkflow(workflow(name), "github").output;
-    const step1 = section(text, /Step 1 — Start Workflow/);
-    expect(commandLines(step1, "fids resolve"), name).toEqual([
-      expect.stringContaining('--issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"'),
-    ]);
-    const gate = commandLines(step1, "steps gate");
-    expect(gate, name).toHaveLength(1);
-    expect(gate[0]).toContain('--issue="{ISSUE_ID}"');
-    expect(text).not.toMatch(/--placeholder[ =]ISSUE_ID/);
-    // An empty ISSUE_ID must reach the engine as an empty value, never a bare flag.
-    for (const verb of ["prs open", "branches land"]) {
-      for (const line of commandLines(text, verb).filter((l) => l.includes("--issue"))) {
-        expect(line, `${name}: ${verb}`).toContain('--issue="{ISSUE_ID}"');
+  it.each(PHASES)(
+    "%s: steps gate carries --issue, and `workflows start` resolves the FID",
+    (name) => {
+      // The flag sits in a tracker block (a `none` run has no issue), so read the wired render.
+      const text = substituteWorkflow(workflow(name), "github").output;
+      const step1 = section(text, /Step 1 — Start Workflow/);
+      // `workflows start` resolves the FID from the issue it read.
+      expect(commandLines(step1, "workflows start"), name).toHaveLength(1);
+      expect(engine()).toContain('title: facts?.title ?? ""');
+      const gate = commandLines(step1, "steps gate");
+      expect(gate, name).toHaveLength(1);
+      expect(gate[0]).toContain('--issue="{ISSUE_ID}"');
+      expect(text).not.toMatch(/--placeholder[ =]ISSUE_ID/);
+      // An empty ISSUE_ID must reach the engine as an empty value, never a bare flag.
+      for (const verb of ["prs open", "branches land"]) {
+        for (const line of commandLines(text, verb).filter((l) => l.includes("--issue"))) {
+          expect(line, `${name}: ${verb}`).toContain('--issue="{ISSUE_ID}"');
+        }
       }
-    }
-  });
+    },
+  );
 
   it.each(PHASES)("%s: the No issue bullet sits in a tracker true block", (name) => {
     const text = workflow(name);
@@ -3032,27 +3040,17 @@ describe("issue-less runs", () => {
   });
 
   it.each(PHASES)(
-    "%s: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit",
+    "%s: `workflows start` recovers ISSUE_ID from the branch, with a line for every route",
     (name) => {
-      const step1 = section(workflow(name), /Step 1 — Start Workflow/).split("\n");
-      const recover = trackerBlocks(step1)
-        .filter((b) => b.kind === "true")
-        .map((b) => step1.slice(b.start, b.end + 1).join("\n"))
-        .filter((t) => t.includes("fids parse --branch"));
-      expect(recover, name).toHaveLength(1);
-      const t = recover[0]!;
-      expect(t).toContain('"{BKIT}" fids parse --branch="feat/{FID}"');
-      expect(t).toContain("**If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`");
-      expect(t).toContain('**If** exit 0 and `issueId` null → set `ISSUE_ID=""`');
-      expect(t).toContain("→ as exit 0 with `issueId` null");
-      expect(t).toContain("- **Issue-less:** ");
-      expect(t.indexOf("fids parse")).toBeLessThan(t.indexOf("no-issue warning"));
-      // A branch suffix that is not a slug asks the owner to rename it before anything starts.
-      const stop = t.split("\n").find((l) => l.includes("**If** exit 3"));
-      expect(stop, name).toContain("**Action needed — Branch name:**");
-      expect(stop).toContain("rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue");
-      // The route ends in a Failure Path for any other exit.
-      expect(t).toContain("**Else** → **Failure Path**");
+      // `workflows start` recovers it; a suffix that is not a slug asks for a rename.
+      const step1 = section(workflow(name), /Step 1 — Start Workflow/);
+      expect(step1).not.toContain("fids parse");
+      expect(step1).toContain("`issueId` as `ISSUE_ID`");
+      for (const route of ["go", "ask", "stop"])
+        expect(step1).toContain(`**If** \`route\` = \`${route}\``);
+      expect(step1).toContain("**Else** (non-zero exit)");
+      expect(engine()).toContain("recoverBranchFid(");
+      expect(engine()).toContain("to feat/{lowercase-slug}, or name an issue");
     },
   );
 
@@ -3065,18 +3063,18 @@ describe("issue-less runs", () => {
     }
   });
 
-  it("plan reads the parent design and audit reports from `fids design`", () => {
+  it("plan reads the parent design and audit reports from `workflows start`", () => {
     const plan = workflow("plan");
     const step1 = section(plan, /Step 1 — Start Workflow/);
-    const step2 = section(plan, /Step 2 — Worktree Setup/);
+    const step2 = section(plan, /Step 2 — Prepare Input/);
     expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
-    expect(step1).toContain('--description-file="{SESSION_DIR}/issue-description.md"');
-    expect(step1).toContain("Hold `auditPaths` as `AUDIT_PATHS`");
+    expect(step1).toContain("`auditPaths` as `AUDIT_PATHS`");
     expect(step1).toContain(
-      "hold `parentFid` as `PARENT_FID`, `parentMonth` as `PARENT_YYYYMM`, `parentPath` as `PARENT_PATH`, `parentPromoted` as `PARENT_PROMOTED`",
+      "Hold `parentFid` as `PARENT_FID`, `parentMonth` as `PARENT_YYYYMM`, `parentPath` as `PARENT_PATH`, `parentPromoted` as `PARENT_PROMOTED`",
     );
-    expect(step1).toContain("blob/dev/{PARENT_PATH}");
-    expect(step1).toContain("(unpromoted draft)");
+    // The Step 1 comment links the parent design and marks a draft.
+    expect(engine()).toContain("/blob/${DEV}/");
+    expect(engine()).toContain("(unpromoted draft)");
     expect(step2).toContain('--design="{PARENT_PATH}"');
   });
 
@@ -3211,13 +3209,11 @@ describe("issue-less runs", () => {
   });
 
   it("build Step 1 blocker check skips when ISSUE_ID is empty", () => {
-    const step1 = section(workflow("build"), /Step 1 — Start Workflow/).split("\n");
-    const blockers = blockerBlocks(step1);
-    expect(blockers).toHaveLength(1);
-    expect(step1.join("\n")).toContain('"{BKIT}" issues blocked-by --issue="{ISSUE_ID}"');
-    for (const b of blockers) {
-      expect(step1.slice(b.start, b.end + 1).join("\n")).toContain(SKIP_NO_ISSUE);
-    }
+    // `workflows start` checks blockers, only when it has an issue.
+    const step1 = section(workflow("build"), /Step 1 — Start Workflow/);
+    expect(step1).not.toContain("issues blocked-by");
+    expect(step1).toContain("`mcpStep` = `blocked-by`");
+    expect(engine()).toContain('if (issue !== "" && workflow === "build") {');
   });
 
   it("design Step 11 requires an issue", () => {
@@ -3239,12 +3235,9 @@ describe("issue-less runs", () => {
   });
 
   it("debug Step 1 never probes for a PR on dev or main", () => {
-    const step1 = section(workflow("debug"), /Step 1 — Start Workflow/).split("\n");
-    const at = step1.findIndex((l) => l.includes('"{BKIT}" prs probe'));
-    expect(at, "no prs probe fence in Step 1").toBeGreaterThan(0);
-    const intro = step1.slice(Math.max(0, at - 3), at).join("\n");
-    expect(intro).toContain("`BRANCH` = `dev` **or** `main`");
-    expect(intro).toContain("`PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR");
+    const step1 = section(workflow("debug"), /Step 1 — Start Workflow/);
+    expect(step1).not.toContain('"{BKIT}" prs probe');
+    expect(engine()).toContain("if (branch !== DEV && branch !== MAIN) {");
   });
 });
 
@@ -3309,9 +3302,9 @@ describe("debug on dev", () => {
       (l) => !l.includes('--marker="[DEBUG-OBSERVE]"'),
     ))
       expect(line).toContain("{BASE_FLAG}");
-    const step2 = section(debug, /Step 2 — Worktree Setup/);
-    expect(step2).toContain("`{BASE_FLAG}` = `--base={startSha}` when `startSha` is present");
-    expect(step2).not.toContain("`origin/dev` when null");
+    const step1 = section(debug, /Step 1 — Start Workflow/);
+    expect(step1).toContain("`{BASE_FLAG}` = `--base={startSha}` when `startSha` is present");
+    expect(step1).not.toContain("`origin/dev` when null");
   });
 
   it("build migration scan and debug off-dev no-leak scan pass --base=origin/dev", () => {
@@ -3474,12 +3467,12 @@ describe("fix loops ask only when the last round made no progress", () => {
 });
 
 // ---------------------------------------------------------------------------
-// Build's ending: `publish` resolved once in Step 2, the held close in Step 16.
+// Build's ending: `publish` resolved once in Step 1, the held close in Step 16.
 // ---------------------------------------------------------------------------
 
 describe("build publish ending", () => {
   const build = workflow("build");
-  const step2 = () => section(build, /Step 2 — Worktree Setup/);
+  const step1 = () => section(build, /Step 1 — Start Workflow/);
   const step15 = () => section(build, /Step 15 — Summary/);
   const step16 = () => section(build, /Step 16 — Close Workflow/);
   /** The held fence and the publish path of Step 16, split at the two path labels. */
@@ -3499,38 +3492,33 @@ describe("build publish ending", () => {
     };
   };
 
-  it("resolves publish through status route", () => {
-    const text = step2();
-    const route = commandLines(text, "status route");
-    expect(route).toHaveLength(1);
-    expect(route[0]).toContain("--workflow=build");
-    expect(route[0]).toContain('--file="{STATUS}"');
-    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
+  it("resolves publish through workflows start", () => {
+    // `workflows start` asserts the runtime, then resolves publish from the run and the prompt.
+    const text = step1();
+    expect(commandLines(text, "status route")).toEqual([]);
     expect(text).toContain("`publish` as `PUBLISH`");
     expect(text).toContain("`publishSource` as `PUBLISH_SOURCE`");
-    const assert = commandLines(text, "runtime assert");
-    expect(assert).toHaveLength(1);
-    expect(assert[0]).not.toContain("/dev/null");
+    expect(engine()).toContain("resolvePublish(worktree, file, promptText)");
   });
 
   it("re-derives publish on resume", () => {
-    // Steps 1-2 run again on every resume, so the only place `PUBLISH` is set is Step 2,
-    // after `runtime row`, and nothing reads it before except the Failure Path and Decision
-    // Pause, which treat an unset value as publish true.
+    // Steps 1-2 run again on every resume, so the only place `PUBLISH` is set is Step 1, and
+    // nothing reads it before except the Failure Path and Decision Pause, which treat an unset
+    // value as publish true.
     const reads = build
       .replace(section(build, /Failure Path/), "")
       .replace(section(build, /Decision Pause/), "");
     const first = reads.search(/`\{?PUBLISH\}?`|=\{PUBLISH\}/);
-    expect(first).toBeGreaterThan(reads.indexOf("## 🤖 Step 2 — Worktree Setup"));
-    const text = step2();
-    expect(text.indexOf("status route --workflow=build")).toBeGreaterThan(
-      text.indexOf("runtime row"),
+    expect(first).toBeGreaterThan(reads.indexOf("## 🤖 Step 1 — Start Workflow"));
+    const source = engine();
+    expect(source.indexOf("resolvePublish(worktree")).toBeGreaterThan(
+      source.indexOf("writeRuntimeRow("),
     );
     expect(build).toMatch(/Steps 1-2 run again on every resume/);
   });
 
   it("warns when a non-LOCAL run resolves publish false", () => {
-    const text = step2();
+    const text = step1();
     expect(text).toContain("`PUBLISH_SOURCE` = coerced");
     expect(text).toMatch(/Warning: publish=false[^\n]*publishes/);
   });
@@ -4787,7 +4775,7 @@ describe("owner Stop writes full handover", () => {
     expect(loop).toContain("--no-comment");
     expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
 
-    const step2 = stepBody(workflow("debug"), /Step 2 — Worktree Setup/);
+    const step2 = stepBody(workflow("debug"), /Step 2 — Prepare Input/);
     const exit8Start = step2.indexOf("exit 8 or 82");
     expect(exit8Start).toBeGreaterThan(-1);
     const locateAsk = sliceUntil(step2, exit8Start, "\n   - **Else**");
@@ -5431,16 +5419,14 @@ describe("plan and design shared findings prompts and workflows", () => {
     }
   });
 
-  it("bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6", () => {
+  it("bkit-plan.md binds RUNTIME_HEADLESS in Step 1, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6", () => {
     const source = workflow("plan");
 
-    const step2 = stepBody(source, /Step 2 — Worktree Setup/);
-    const runtimeAssertLines = commandLines(step2, "runtime assert");
-    expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
-    expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
-      ">/dev/null",
-    );
-    expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
+    // Step 1's `workflows start` asserts the runtime and prints the flag.
+    const step1 = stepBody(source, /Step 1 — Start Workflow/);
+    const [start] = commandLines(step1, "workflows start");
+    expect(start, "Step 1 start must not silence stdout").not.toContain(">/dev/null");
+    expect(step1, "Step 1 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
       /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
     );
 
@@ -5510,16 +5496,14 @@ describe("plan and design shared findings prompts and workflows", () => {
     expect(commandLines(step7, "status route").length).toBeGreaterThanOrEqual(1);
   });
 
-  it("bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings", () => {
+  it("bkit-design.md binds RUNTIME_HEADLESS in Step 1 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings", () => {
     const source = workflow("design");
 
-    const step2 = stepBody(source, /Step 2 — Worktree Setup/);
-    const runtimeAssertLines = commandLines(step2, "runtime assert");
-    expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
-    expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
-      ">/dev/null",
-    );
-    expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
+    // Step 1's `workflows start` asserts the runtime and prints the flag.
+    const step1 = stepBody(source, /Step 1 — Start Workflow/);
+    const [start] = commandLines(step1, "workflows start");
+    expect(start, "Step 1 start must not silence stdout").not.toContain(">/dev/null");
+    expect(step1, "Step 1 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
       /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
     );
 
@@ -6081,7 +6065,7 @@ describe("accepted conditions at Plan Convert", () => {
 
   it("Step 4 compares an earlier conversion with its input on a resume", () => {
     const build = workflow("build");
-    const step2 = section(build, /Step 2 — Worktree Setup/);
+    const step2 = section(build, /Step 2 — Prepare Input/);
     const input = step2.indexOf("workflows input");
     expect(input, "Step 2 builds no input").toBeGreaterThan(-1);
     // A later session holds `CONVERTED` only from what `workflows input` prints.
@@ -6094,3 +6078,145 @@ describe("accepted conditions at Plan Convert", () => {
     ).toHaveLength(1);
   });
 });
+
+describe("Step 1 runs one workflows start", () => {
+  const STEP_2 = {
+    design: "Prepare Input",
+    plan: "Prepare Input",
+    build: "Prepare Input",
+    debug: "Prepare Input",
+    ship: "Verify PR",
+  } as const;
+  /** Step 2 condition lines at `99c66d2ae`; ship has no baseline. */
+  const STEP_2_CONDITIONS = { design: 5, plan: 7, build: 6, debug: 16 } as const;
+  /** The commands `workflows start` runs itself. */
# 130 more lines of .bkit/core/engine/audits/workflows/workflow-shape.test.ts not shown

### .bkit/core/engine/commands/workflow/workflows.integration.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index ae9236c69..cef824dbd 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -3,9 +3,13 @@ import { spawnSync } from "node:child_process";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { startRepo } from "../../../../../vitest.workflows-start-fixture";
+import { git, openStart } from "../../../../../vitest.workflows-fixture";
+import { openRun } from "./workflows";
+import { acquireWorkflowLock } from "./locks";
 import { runCommand } from "../lib";
 import { detectInvalidAskSettings } from "../../checks/before/repo";
 import { COMMANDS } from "../registry";
@@ -90,13 +94,7 @@ it("real failure command queues debug only for a debug next step and rejects aut
     ["/bkit-build 864", []],
     ["/bkit-debug 864", ["next:debug"]],
   ] as const) {
-    const started = await invoke([
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${FID}`,
-      `--month=${MONTH}`,
-    ]);
+    const started = openStart(cwd, "build", { fid: FID, month: MONTH });
     expect(started.code, started.err).toBe(0);
     const lock = started.json?.lock as { token: string; path: string };
     const result = await invoke([
@@ -285,16 +283,13 @@ describe("workflows summary documentation warnings", () => {
     fs.mkdirSync(sessionDir8, { recursive: true });
     fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");
 
-    const start8 = invokeCli(cwd8, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${FID}`,
-      `--month=${MONTH}`,
-      `--session-dir=${sessionDir8}`,
-    ]);
+    const start8 = openStart(cwd8, "build", {
+      fid: FID,
+      month: MONTH,
+      sessionDir: sessionDir8,
+    });
     expect(start8.code, start8.err).toBe(0);
-    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };
+    const lock8 = start8.json.lock as { token: string; path: string };
 
     const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-1", "active");
     fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
@@ -362,16 +357,13 @@ describe("workflows summary documentation warnings", () => {
     fs.mkdirSync(sessionDir17, { recursive: true });
     fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");
 
-    const start17 = invokeCli(cwd17, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${FID}`,
-      `--month=${MONTH}`,
-      `--session-dir=${sessionDir17}`,
-    ]);
+    const start17 = openStart(cwd17, "build", {
+      fid: FID,
+      month: MONTH,
+      sessionDir: sessionDir17,
+    });
     expect(start17.code, start17.err).toBe(0);
-    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };
+    const lock17 = start17.json.lock as { token: string; path: string };
 
     const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-2", "active");
     fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
@@ -452,16 +444,13 @@ describe("workflows summary documentation warnings", () => {
     fs.mkdirSync(sessionDir8, { recursive: true });
     fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");
 
-    const start8 = invokeCli(cwd8, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${FID}`,
-      `--month=${MONTH}`,
-      `--session-dir=${sessionDir8}`,
-    ]);
+    const start8 = openStart(cwd8, "build", {
+      fid: FID,
+      month: MONTH,
+      sessionDir: sessionDir8,
+    });
     expect(start8.code, start8.err).toBe(0);
-    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };
+    const lock8 = start8.json.lock as { token: string; path: string };
 
     const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-scrub-1", "active");
     fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
@@ -531,16 +520,13 @@ describe("workflows summary documentation warnings", () => {
     fs.mkdirSync(sessionDir17, { recursive: true });
     fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");
 
-    const start17 = invokeCli(cwd17, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${FID}`,
-      `--month=${MONTH}`,
-      `--session-dir=${sessionDir17}`,
-    ]);
+    const start17 = openStart(cwd17, "build", {
+      fid: FID,
+      month: MONTH,
+      sessionDir: sessionDir17,
+    });
     expect(start17.code, start17.err).toBe(0);
-    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };
+    const lock17 = start17.json.lock as { token: string; path: string };
 
     const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-scrub-2", "active");
     fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
@@ -1042,14 +1028,10 @@ describe("workflows close real-CLI context block", () => {
     const statusFile = `docs/plans/${month}/logs/${fid}/status.jsonl`;
     const env = codexShell(home, codexHome, privateTmp, thread);
 
-    const started = runCliIn(cwd, env, [
-      "workflows",
-      "start",
-      "--workflow=design",
-      `--fid=${fid}`,
-      `--month=${month}`,
-    ]);
-    expect(started.code, started.stderr).toBe(0);
+    // `openRun` reads the host record from this process's TMPDIR and the chat id from its env.
+    for (const name of ["CODEX_THREAD_ID", "TMPDIR"]) vi.stubEnv(name, env[name]);
+    openRun({ cwd, workflow: "design", fid, month, env, log: () => undefined });
+    vi.unstubAllEnvs();
     const rows = jsonRows(read(cwd, statusFile));
     // The start recorded this chat as a Codex one.
     expect(rows.find((r) => r.type === "session")).toMatchObject({ platform: "codex" });
@@ -1110,14 +1092,8 @@ describe("workflows start", () => {
     { type: "workflow-done", workflow: "build", at: `2026-12-${day}T01:00:00Z` },
   ];
 
-  const startBuild = (cwd: string, home: string) => {
-    const res = runCliJson(cwd, home, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${fid}`,
-      `--month=${month}`,
-    ]);
+  const startBuild = (cwd: string) => {
+    const res = openStart(cwd, "build", { fid, month });
     // Free the lock so the next start in the same test can take it.
     const lock = res.json?.lock as { path?: string } | undefined;
     fs.rmSync(String(lock?.path), { force: true });
@@ -1143,15 +1119,15 @@ describe("workflows start", () => {
   ];
 
   it("a new build run moves the earlier run's build files into build-run-1", () => {
-    const { cwd, home } = gitRepo("bkit-start-move-");
+    const { cwd } = gitRepo("bkit-start-move-");
     write(cwd, statusFile, jsonl(closedBuildRun("01")));
     write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");
     write(cwd, `${logDir}/build-brief-1-1.md`, "brief\n");
     write(cwd, `${logDir}/plan-summary.md`, "plan\n");
 
-    const res = startBuild(cwd, home);
+    const res = startBuild(cwd);
 
-    expect(res.code, res.stderr).toBe(0);
+    expect(res.code, res.err).toBe(0);
     expect(res.json).toMatchObject({ resumed: false, run: 2 });
     expect(topLevelBuildFiles(cwd)).toEqual([]);
     expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1")).sort()).toEqual([
@@ -1162,25 +1138,25 @@ describe("workflows start", () => {
     expect(read(cwd, `${logDir}/build-run-1/build-brief-1-1.md`)).toBe("brief\n");
     expect(read(cwd, `${logDir}/plan-summary.md`)).toBe("plan\n");
     expect(fs.existsSync(path.join(cwd, statusFile))).toBe(true);
-    const moveLines = res.stderr.split("\n").filter((l) => /build-run-1.*\b2\b/.test(l));
+    const moveLines = res.err.split("\n").filter((l) => /build-run-1.*\b2\b/.test(l));
     expect(moveLines).toHaveLength(1);
   });
 
   it("a resumed build run moves nothing", () => {
-    const { cwd, home } = gitRepo("bkit-start-resume-");
+    const { cwd } = gitRepo("bkit-start-resume-");
     write(cwd, statusFile, jsonl(closedBuildRun("01")));
     write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");
 
-    const second = startBuild(cwd, home);
-    expect(second.code, second.stderr).toBe(0);
+    const second = startBuild(cwd);
+    expect(second.code, second.err).toBe(0);
     expect(second.json).toMatchObject({ resumed: false, run: 2 });
     expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("DONE — TASK 1\n");
 
     // The second run is open and writes its own files.
     write(cwd, `${logDir}/build-brief-1-1.md`, "run 2 brief\n");
-    const resumed = startBuild(cwd, home);
+    const resumed = startBuild(cwd);
 
-    expect(resumed.code, resumed.stderr).toBe(0);
+    expect(resumed.code, resumed.err).toBe(0);
     expect(resumed.json).toMatchObject({ resumed: true, run: 2 });
     expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md"]);
     expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual([
@@ -1190,15 +1166,15 @@ describe("workflows start", () => {
   });
 
   it("a third run moves run 2's files into build-run-2", () => {
-    const { cwd, home } = gitRepo("bkit-start-third-");
+    const { cwd } = gitRepo("bkit-start-third-");
     write(cwd, statusFile, jsonl([...closedBuildRun("01"), ...closedBuildRun("10")]));
     write(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`, "run 1 log\n");
     write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "run 2 log\n");
     write(cwd, `${logDir}/build-summary.md`, "run 2 summary\n");
 
-    const res = startBuild(cwd, home);
+    const res = startBuild(cwd);
 
-    expect(res.code, res.stderr).toBe(0);
+    expect(res.code, res.err).toBe(0);
     expect(res.json).toMatchObject({ resumed: false, run: 3 });
     expect(topLevelBuildFiles(cwd)).toEqual([]);
     expect(fs.readdirSync(path.join(cwd, logDir, "build-run-2")).sort()).toEqual([
@@ -1213,14 +1189,14 @@ describe("workflows start", () => {
   });
 
   it("a name clash in build-run-n fails the start and moves nothing", () => {
-    const { cwd, home } = gitRepo("bkit-start-clash-");
+    const { cwd } = gitRepo("bkit-start-clash-");
     const before = jsonl(closedBuildRun("01"));
     write(cwd, statusFile, before);
     write(cwd, `${logDir}/build-brief-1-1.md`, "top level\n");
     write(cwd, `${logDir}/build-summary.md`, "summary\n");
     write(cwd, `${logDir}/build-run-1/build-brief-1-1.md`, "already archived\n");
 
-    const res = startBuild(cwd, home);
+    const res = startBuild(cwd);
 
     expect(res.code).not.toBe(0);
     expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md", "build-summary.md"]);
@@ -1254,8 +1230,8 @@ describe("workflows start", () => {
     // The earlier run's log reuses the new plan's task numbers.
     write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\nDONE — TASK 2\n");
 
-    const started = startBuild(cwd, home);
-    expect(started.code, started.stderr).toBe(0);
+    const started = startBuild(cwd);
+    expect(started.code, started.err).toBe(0);
 
     const brief = runCliJson(cwd, home, [
       "context",
@@ -1455,14 +1431,8 @@ describe("plan ask settings real-CLI integration", () => {
     // A run started now keeps its ask after the package changes.
     setPackage(cwd, { plan: { ask: false } });
     write(cwd, statusPath, "");
-    const start = cli(cwd, home, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${fid}`,
-      `--month=${month}`,
-    ]);
-    expect(start.code, start.stderr).toBe(0);
+    const start = openStart(cwd, "build", { fid, month });
+    expect(start.code, start.err).toBe(0);
     fs.rmSync(String((start.json?.lock as { path?: string } | undefined)?.path), { force: true });
     setPackage(cwd, { plan: { ask: true } });
     const frozen = maxOf(cwd, home);
@@ -1478,13 +1448,7 @@ describe("plan ask settings real-CLI integration", () => {
   it("new and resumed plan runs freeze ask independently of package edits and headless override", () => {
     const { cwd, home } = gitRepo("bkit-plan-ask-resume-");
     const start = () => {
-      const res = cli(cwd, home, [
-        "workflows",
-        "start",
-        "--workflow=build",
-        `--fid=${fid}`,
-        `--month=${month}`,
-      ]);
+      const res = openStart(cwd, "build", { fid, month });
       fs.rmSync(String((res.json?.lock as { path?: string } | undefined)?.path), { force: true });
       return res;
     };
@@ -1498,7 +1462,7 @@ describe("plan ask settings real-CLI integration", () => {
     setPackage(cwd, { plan: { ask: false, maxAttempts: 5 } });
     write(cwd, statusPath, "");
     const first = start();
-    expect(first.code, first.stderr).toBe(0);
+    expect(first.code, first.err).toBe(0);
     expect(first.json).toMatchObject({ resumed: false });
     const begun = rows().find((r) => r.type === "workflow-started");
     expect(begun?.limits?.["build.plan"]).toEqual({ ask: false });
@@ -1576,14 +1540,8 @@ describe("plan ask settings real-CLI integration", () => {
       ].join("\n"),
     );
 
-    const started = runCliJson(cwd, home, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${runFid}`,
-      `--month=${runMonth}`,
-    ]);
-    expect(started.code, started.stderr).toBe(0);
+    const started = openStart(cwd, "build", { fid: runFid, month: runMonth });
+    expect(started.code, started.err).toBe(0);
     fs.rmSync(String((started.json?.lock as { path?: string } | undefined)?.path), { force: true });
 
     // Step 4: plans summary surfaces unticked Sensitive-file changes.
@@ -1650,14 +1608,8 @@ describe("plan ask settings real-CLI integration", () => {
     expect(answers.json?.approvedSensitive).not.toContain(".github/workflows/release.yml");
 
     // Resume preserves owner PLAN_REVIEW approval without mutating the unticked checkbox.
-    const resumed = runCliJson(cwd, home, [
-      "workflows",
-      "start",
-      "--workflow=build",
-      `--fid=${runFid}`,
-      `--month=${runMonth}`,
-    ]);
-    expect(resumed.code, resumed.stderr).toBe(0);
+    const resumed = openStart(cwd, "build", { fid: runFid, month: runMonth });
+    expect(resumed.code, resumed.err).toBe(0);
     expect(resumed.json?.resumed).toBe(true);
     fs.rmSync(String((resumed.json?.lock as { path?: string } | undefined)?.path), { force: true });
 
@@ -1720,3 +1672,110 @@ describe("plan ask settings real-CLI integration", () => {
     expect(tickedSummary.json?.sensitiveChanges).toContain(".github/workflows/ci.yml");
   });
 });
+
+describe("bkit workflows start through the built CLI", () => {
+  const BUILT = path.resolve(__dirname, "../../../../../dist/cli.js");
+  const CSV_FID = "101-export-csv-report";
+
+  /** One built-CLI call; the env carries the `gh` stub `startRepo` put on PATH. */
+  function built(cwd: string, argv: string[]) {
+    const res = spawnSync("node", [BUILT, ...argv, "--json"], { cwd, encoding: "utf-8" });
+    return {
+      code: res.status,
+      err: res.stderr,
+      json: res.stdout.trim() ? JSON.parse(res.stdout) : undefined,
+    };
+  }
+
+  /** Everything a refused start must leave as it was. */
+  const gitState = (cwd: string) => ({
+    head: git(cwd, "rev-parse", "HEAD"),
+    branch: git(cwd, "branch", "--show-current"),
+    refs: git(cwd, "for-each-ref", "--format=%(refname) %(objectname)", "refs/heads"),
+    worktrees: git(cwd, "worktree", "list", "--porcelain"),
+    status: git(cwd, "status", "--porcelain"),
+  });
+
+  const openedRows = (file: string) =>
+    fs
+      .readFileSync(file, "utf-8")
+      .split("\n")
+      .filter((line) => line.includes('"workflow-started"'));
+
+  it("workflows start drives an ask-then-go start opens the run and resumes it in a real git repo", () => {
+    const t = startRepo();
+    const s = t.session("design", "/bkit-design #101 #102");
+
+    const ask = built(t.cwd, s.argv());
+    expect(ask.code, ask.err).toBe(0);
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-ambiguous" });
+    expect(ask.json.question).toContain("**Q1 — Issue:**");
+    expect(t.locks()).toEqual([]);
+
+    s.write("owner-answer.md", "A\n");
+    const answered = s.argv(`--answer-file=${path.join(s.dir, "owner-answer.md")}`);
+    const go = built(t.cwd, answered);
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({ route: "go", issueId: "101", fid: CSV_FID });
+    expect(git(t.cwd, "worktree", "list")).toContain(go.json.worktreePath);
+    expect(go.json.worktreePath).not.toBe(t.cwd);
+    expect(openedRows(go.json.file)).toHaveLength(1);
+    expect(t.locks()).toHaveLength(1);
+    expect(fs.readFileSync(s.promptFile, "utf-8")).toBe("/bkit-design #101 #102\n");
+
+    const resumed = built(t.cwd, answered);
+    expect(resumed.code, resumed.err).toBe(0);
+    expect(resumed.json).toMatchObject({
+      route: "go",
+      resumed: true,
+      fid: CSV_FID,
+      lockToken: go.json.lockToken,
+    });
+    expect(openedRows(go.json.file)).toHaveLength(1);
+  }, 120_000);
+
+  it("workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held", () => {
+    const onDev = startRepo();
+    const shipping = onDev.session("ship", "/bkit-ship #101 branch=dev");
+    const beforeShip = gitState(onDev.cwd);
+    const refused = built(onDev.cwd, shipping.argv());
+    expect(refused.code, refused.err).toBe(0);
+    expect(refused.json.route).toBe("stop");
+    expect(refused.json.message).toBeTruthy();
+    expect(onDev.locks()).toEqual([]);
+    expect(gitState(onDev.cwd)).toEqual(beforeShip);
+
+    const busy = startRepo();
+    const holder = acquireWorkflowLock({
+      cwd: busy.cwd,
+      workflow: "build",
+      fid: CSV_FID,
+      log: () => undefined,
+    });
+    // A run row and a recent step row make the holder live: without a run it counts as abandoned.
+    const heldAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
+    fs.writeFileSync(
+      path.join(path.dirname(holder.path), "status.jsonl"),
+      jsonl([
+        { type: "workflow-started", workflow: "build", at: heldAt },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-start-workflow",
+          status: "DONE",
+          at: heldAt,
+        },
+      ]),
+    );
+    const designing = busy.session("design", "/bkit-design #101");
+    const beforeBusy = gitState(busy.cwd);
+    const lock = fs.readFileSync(holder.path, "utf-8");
+    const held = built(busy.cwd, designing.argv());
+    expect(held.code, held.err).toBe(0);
+    expect(held.json.route).toBe("stop");
+    expect(held.json.message).toBeTruthy();
+    expect(busy.locks()).toHaveLength(1);
+    expect(fs.readFileSync(holder.path, "utf-8")).toBe(lock);
+    expect(gitState(busy.cwd)).toEqual(beforeBusy);
+  }, 120_000);
+});

### .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts
diff --git a/.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts b/.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts
index c5c887eab..d5b9c26ee 100644
--- a/.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts
@@ -1,7 +1,7 @@
-// audits/workflows/workflow-lock-snippet.integration.test.ts — the Resolve FID line in the
-// phase workflows' Step 1 (`bkit fids resolve`), plus the guard that every phase
-// takes its lock through `bkit locks acquire`. Spawns real bash to execute the extracted
-// resolve line against the repo's built dist/.
+// audits/workflows/workflow-lock-snippet.integration.test.ts — the FID lookup
+// `workflows start` runs (the `bkit fids resolve` form), the guard that no phase workflow
+// takes its lock itself, and each phase's Step 1 `workflows start` line. Spawns real bash
+// to execute the lines against the repo's built dist/.
 //
 // The month-bucket derivation and the refusal of a feature split across two
 // buckets live in `bkit locks acquire --kind=workflow`; their cases live in
@@ -12,6 +12,9 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { execFileSync, spawnSync } from "node:child_process";
 import { afterAll, beforeAll, describe, expect, it } from "vitest";
+import { gatePackage } from "../../../../../vitest.gate-fixture";
+import { startRepo } from "../../../../../vitest.workflows-start-fixture";
+import { substituteWorkflow } from "../../render/trackers";
 import { getWorkflowsRoot } from "../../shared/package-roots";
 import { parseText } from "../../shared/text";
 
@@ -70,16 +73,13 @@ const workflowFiles = fs
 // Resolve FID: with an issue ID and nothing named, every phase reuses the feature
 // already logged for THAT issue, never the newest leftover `.lock` or newest bucket.
 const PHASES = ["bkit-build.md", "bkit-debug.md", "bkit-design.md", "bkit-plan.md", "bkit-ship.md"];
-const issueLookups = workflowFiles
-  .map((file) => ({
-    file: path.basename(file),
-    line: fs
-      .readFileSync(file, "utf-8")
-      .split("\n")
-      .map((l) => l.trim())
-      .find((l) => l.startsWith('"{BKIT}" fids resolve --prompt-file=')),
-  }))
-  .filter((x): x is { file: string; line: string } => x.line !== undefined);
+/** The FID lookup `workflows start` runs for an issue, as a command line per phase. */
+const issueLookups = PHASES.map((file) => ({
+  file,
+  line: `"{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=${file.replace(/^bkit-|\.md$/g, "")}`,
+}));
+
+const readPhase = (file: string) => fs.readFileSync(path.join(WORKFLOWS_DIR, file), "utf-8");
 
 const HAS_ZSH = spawnSync("zsh", ["-c", "true"]).status === 0;
 
@@ -116,8 +116,11 @@ function runLookup(
 }
 
 describe("Resolve FID — issue lookup reuses only that issue's feature", () => {
-  it("every phase workflow carries the lookup", () => {
-    expect(issueLookups.map((l) => l.file).sort()).toEqual(PHASES);
+  it("every phase workflow starts through workflows start, which runs the lookup", () => {
+    for (const file of PHASES) {
+      const phase = file.replace(/^bkit-|\.md$/g, "");
+      expect(readPhase(file), file).toContain(`"{BKIT}" workflows start --workflow=${phase}`);
+    }
   });
 
   it.each(issueLookups)("$file: names issue 68's feature, not 680's or a locked one", (lookup) => {
@@ -163,30 +166,26 @@ describe("Resolve FID — issue lookup reuses only that issue's feature", () =>
   });
 });
 
-describe("every phase takes its feature lock through bkit locks acquire", () => {
-  // The command owns the month bucket and the split-bucket refusal.
+describe("every phase takes its feature lock through workflows start", () => {
+  // `workflows start` takes it, and owns the month bucket and the split-bucket refusal.
   it.each(PHASES)("%s", (file) => {
-    const phase = file.replace(/^bkit-|\.md$/g, "");
-    const content = fs.readFileSync(path.join(WORKFLOWS_DIR, file), "utf-8");
-    expect(content).toMatch(
-      new RegExp(`"\\{BKIT\\}" locks acquire --kind=workflow --workflow=${phase} --fid=`),
-    );
+    const content = readPhase(file);
+    expect(content).toContain("`lockToken` as `LOCK_TOKEN`");
+    expect(content).not.toContain("locks acquire --kind=workflow");
   });
 });
 
 describe("a start refused by a live lock stops without the Failure Path", () => {
-  // `locks acquire` prints the route: `go` for a taken lock, `stop` for a live holder (the other
-  // run is healthy, so this start writes no failed run, label or comment). An error prints none.
+  // `workflows start` prints the route: `stop` for a live holder (the other run is healthy, so this
+  // start writes no failed run, label or comment).
   it.each(PHASES)("%s", (file) => {
-    const lines = fs.readFileSync(path.join(WORKFLOWS_DIR, file), "utf-8").split("\n");
-    const at = lines.findIndex((l) => l.includes('"{BKIT}" locks acquire --kind=workflow'));
-    expect(at).toBeGreaterThan(-1);
-    const after = lines.slice(at + 1, at + 4).map((l) => l.trim());
-    const route = after.find((l) => l.startsWith("Route:"));
-    expect(route).toBe(
-      "Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.",
+    const lines = readPhase(file)
+      .split("\n")
+      .map((l) => l.trim());
+    expect(lines).toContain(
+      "- **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.",
     );
-    expect(after.join("\n")).not.toMatch(/\*\*If\*\* exit [08] →/);
+    expect(lines.join("\n")).not.toMatch(/\*\*If\*\* exit [08] → hold `token`/);
   });
 });
 
@@ -197,3 +196,158 @@ describe("no workflow guesses FID from a leftover lock or the newest bucket", ()
     expect(content).not.toMatch(/logs\/\*\/\.lock/);
   });
 });
+
+describe("Step 1 workflows start, run as each workflow writes it", () => {
+  const PHASE_NAMES = ["build", "debug", "design", "plan", "ship"] as const;
+  type Phase = (typeof PHASE_NAMES)[number];
+  type Repo = ReturnType<typeof startRepo>;
+
+  /** The phase's Step 1 `workflows start` line as a wired consumer renders it; "" when it has none. */
+  function startLine(phase: Phase): string {
+    const source = fs.readFileSync(path.join(WORKFLOWS_DIR, `bkit-${phase}.md`), "utf-8");
+    const line = substituteWorkflow(source, "github")
+      .output.replace(/\\\n\s*/g, " ")
+      .split("\n")
+      .map((l) => l.trim())
+      .find(
+        (l) =>
+          l.startsWith(`"{BKIT}" workflows start --workflow=${phase} `) &&
+          l.includes("--prompt-file="),
+      );
+    return line ?? "";
+  }
+
+  /** A ship adopts an existing branch, so only its repo gets one. */
+  function seedBranch(t: Repo, phase: Phase, fid: string) {
+    if (phase === "ship") t.branch(`feat/${fid}`);
+  }
+
+  /** Runs the extracted line in bash for a new session holding `prompt`. */
+  function start(t: Repo, phase: Phase, prompt: string, sessionFiles: Record<string, string> = {}) {
+    const session = t.session(phase, prompt);
+    for (const [name, body] of Object.entries(sessionFiles)) session.write(name, body);
+    const script = `${startLine(phase)
+      .replaceAll("{BKIT}", BKIT_BIN)
+      .replaceAll("{SESSION_DIR}", session.dir)} --json`;
+    const res = spawnSync("bash", ["-c", script], { cwd: t.cwd, encoding: "utf-8" });
+    return {
+      code: res.status,
+      err: res.stderr,
+      json: res.stdout.trim() ? JSON.parse(res.stdout) : undefined,
+    };
+  }
+
+  /** The step each workflow records straight after its start, which keeps its lock live. */
+  function recordStartStep(phase: Phase, worktree: string, file: string) {
+    const res = spawnSync(
+      "node",
+      [
+        BKIT_BIN,
+        "steps",
+        "done",
+        `--workflow=${phase}`,
+        `--step=${phase}-start-workflow`,
+        `--file=${file}`,
+        "--commit=none",
+      ],
+      { cwd: worktree, encoding: "utf-8" },
+    );
+    expect(res.status, `${phase}: ${res.stderr}`).toBe(0);
+  }
+
+  /** A jira key is read from a prompt only when it carries the configured project. */
+  const jiraPackage = JSON.stringify({
+    ...gatePackage,
+    bkit: {
+      tracker: { default: "jira", jira: { project: "AB1" } },
+      workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+    },
+  });
+
+  const logFile = (month: string, fid: string) => `docs/plans/${month}/logs/${fid}/note.md`;
+
+  /** The facts an MCP read leaves in the session folder for a keyed tracker. */
+  const keyedFacts = (key: string) => ({
+    "issue-description.md": "Digital agent.\n",
+    "issue-comments.json": "[]\n",
+    "issue-blockers.json": "[]\n",
+    "issue-facts.json": JSON.stringify({
+      title: "Digital agent MVP",
+      url: `https://tracker.example/issue/${key}`,
+      state: "Todo",
+      labels: [],
+      terminal: false,
+    }),
+  });
+
+  /** Every Step 1 case for one phase's line. */
+  function check(phase: Phase) {
+    const issue = { title: "Digital agent MVP" };
+
+    const logged = startRepo({
+      issues: { "68": issue },
+      files: {
+        [logFile(MONTH, FID)]: "68\n",
+        [logFile(OTHER_MONTH, "680-longer-issue")]: "680\n",
+        [`docs/plans/${OTHER_MONTH}/logs/70-some-other-feature/.lock`]:
+          "2026-08-01T00:00:00Z design\n",
+      },
+    });
+    seedBranch(logged, phase, FID);
+    const first = start(logged, phase, `/bkit-${phase} #68`);
+    expect(first.code, `${phase}: ${first.err}`).toBe(0);
+    expect(first.json, phase).toMatchObject({ route: "go", fid: FID });
+    const lock = path.join(logged.cwd, `docs/plans/${MONTH}/logs/${FID}/.lock`);
+    expect(logged.locks(), phase).toContain(lock);
+    const held = fs.readFileSync(lock, "utf-8");
+    expect(held, phase).toContain(first.json.lockToken);
+
+    recordStartStep(phase, first.json.worktreePath, first.json.file);
+
+    const second = start(logged, phase, `/bkit-${phase} #68`);
+    expect(second.code, `${phase}: ${second.err}`).toBe(0);
+    expect(second.json.route, phase).toBe("stop");
+    expect(second.json.message, phase).toBeTruthy();
+    expect(fs.readFileSync(lock, "utf-8"), phase).toBe(held);
+
+    const several = startRepo({
+      issues: { "68": issue },
+      files: {
+        [logFile(MONTH, "68-first-try")]: "one\n",
+        [logFile(MONTH, "68-second-try")]: "two\n",
+      },
+    });
+    const many = start(several, phase, `/bkit-${phase} #68`);
+    expect(many.code, `${phase}: ${many.err}`).toBe(4);
+    expect(many.json.fids, phase).toEqual(["68-first-try", "68-second-try"]);
+    expect(several.locks(), phase).toEqual([]);
+
+    const fresh = startRepo({ issues: { "999": issue } });
+    seedBranch(fresh, phase, "999-digital-agent-mvp");
+    const minted = start(fresh, phase, `/bkit-${phase} #999`);
+    expect(minted.code, `${phase}: ${minted.err}`).toBe(0);
+    expect(minted.json, phase).toMatchObject({ route: "go", fid: "999-digital-agent-mvp" });
+
+    for (const { tracker, key, fid } of [
+      { tracker: "linear", key: "ENG-12", fid: "eng-12-linear-feature" },
+      { tracker: "jira", key: "AB1-12", fid: "ab1-12-jira-feature" },
+    ] as const) {
+      const keyed = startRepo({
+        tracker,
+        files: {
+          [logFile(MONTH, fid)]: `${key}\n`,
+          ...(tracker === "jira" ? { "package.json": jiraPackage } : {}),
+        },
+      });
+      seedBranch(keyed, phase, fid);
+      const found = start(keyed, phase, `/bkit-${phase} ${key}`, keyedFacts(key));
+      expect(found.code, `${phase}/${tracker}: ${found.err}`).toBe(0);
+      expect(found.json, `${phase}/${tracker}`).toMatchObject({ route: "go", fid });
+    }
+  }
+
+  it("extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders", () => {
+    expect(PHASE_NAMES.filter((phase) => startLine(phase) === "")).toEqual([]);
+    for (const phase of PHASE_NAMES) check(phase);
+  }, 300_000);
+});

### .bkit/core/engine/commands/workflow/fids.ts
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 92c9674b6..d79d54d5d 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -695,6 +695,125 @@ export function fromBranch(
   return { ok: true, parsed: { fid, issueId, source: "branch" } };
 }
 
+/** The issues a session prompt names for the wired tracker, with what the caller's hints need. */
+export function parsePromptIssues(cwd: string, text: string, tracker: IssueTracker) {
+  const scope = issueScope(cwd, tracker);
+  const refs = issueRefs(text, tracker, scope);
+  return { refs, candidates: issueCandidates(refs), key: scope.key ?? null };
+}
+
+/** The FID and issue a `feat/{fid}` branch name carries, checked against the repo's feature rows. */
+export function recoverBranchFid(cwd: string, branch: string, tracker: IssueTracker) {
+  const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  return fromBranch(branch, tracker, featureIssueIds(top, tracker));
+}
+
+export type ResolvedFid =
+  | {
+      kind: "ok";
+      fid: string;
+      source: string;
+      month: string | null;
+      fids: string[];
+    }
+  | { kind: "several"; fids: string[] }
+  | { kind: "bare-number"; hint: string }
+  | { kind: "no-free"; minted: string }
+  | { kind: "invalid"; problem: string };
+
+/**
+ * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
+ * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
+ */
+export function resolveWorkflowFid(o: {
+  cwd: string;
+  tracker: IssueTracker;
+  issue: string;
+  prompt: string;
+  title: string;
+  workflow: string;
+}): ResolvedFid {
+  const { cwd, tracker, issue, prompt, title, workflow } = o;
+  const roots = fidRoots(cwd);
+  const branch = git(cwd, ["branch", "--show-current"]) || null;
+  const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
+
+  let fids: string[] = [];
+  let pick: { fid: string; source: string } | null = null;
+  const named = namedFid(prompt, roots);
+  if (named !== null) pick = { fid: named, source: "prompt" };
+  const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
+  if (pick === null && onBranch !== null && SLUG.test(onBranch)) {
+    if (issue === "" || onBranch.startsWith(prefix)) pick = { fid: onBranch, source: "branch" };
+  }
+  if (pick === null && issue !== "") {
+    fids = [
+      ...new Set([...roots.flatMap((r) => logged(r, issue)), ...loggedOnDev(cwd, issue)]),
+    ].sort();
+    if (fids.length > 1) return { kind: "several", fids };
+    if (fids.length === 1) pick = { fid: fids[0]!, source: "logged" };
+  }
+  const bareNumber = bareNumbers(prompt)[0];
+  if (
+    pick === null &&
+    issue === "" &&
+    tracker !== "none" &&
+    bareNumber !== undefined &&
+    slugWords(title).length === 0 &&
+    slugWords(prompt).length === 0
+  ) {
+    const hint = bareNumberHint(bareNumber, tracker, issueScope(cwd, tracker).key ?? null);
+    return { kind: "bare-number", hint };
+  }
+  if (pick === null) {
+    const minted = normaliseFid(mintFid({ issue, title, prompt, branch, workflow }), tracker);
+    const free = freeFid(roots, minted, workflow);
+    if (free === null) return { kind: "no-free", minted };
+    pick = { fid: free, source: free === minted ? "minted" : "suffixed" };
+  }
+  const fid = normaliseFid(pick.fid, tracker);
+  const problem = fidProblem(fid, tracker, issue);
+  if (problem !== undefined) return { kind: "invalid", problem: `${pick.source} FID: ${problem}` };
+  const month =
+    roots
+      .flatMap((r) => monthBuckets(r, fid))
+      .sort()
+      .at(-1) ?? null;
+  return { kind: "ok", fid, source: pick.source, month, fids };
+}
+
+/**
+ * The plan's parent design (the one `texts` link, else the feature's own), and the audit
+ * reports and workstreams that `texts` name (description, then prompt). A linked design or
+ * named audit that is not a file exits EXIT_NO_FILE.
+ */
+export function resolvePlanInputs(
+  root: string,
+  fid: string,
+  month: string | undefined,
+  texts: string[],
+) {
+  const own = designDoc(root, fid, month);
+  const link = texts.map(parentDesignLink).find((l) => l !== null) ?? null;
+  const parent = link
+    ? {
+        fid: link.fid,
+        month: link.month,
+        path: link.path,
+        promoted: link.promoted,
+        source: "link",
+      }
+    : own
+      ? { fid, month: own.month, path: own.path, promoted: own.promoted, source: "fid" }
+      : null;
+  const audits = auditPaths(...texts);
+  for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
+    if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
+      throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
+  }
+  return { own, parent, auditPaths: audits, workstreams: workstreamIds(...texts) };
+}
+
 const TRACKER_FLAG: FlagSpec = {
   name: "tracker",
   type: "string",
@@ -794,10 +913,7 @@ export const fidsCommand: CommandSpec = {
             );
           const text = readNamed(path.resolve(ctx.cwd, promptFile), "prompt-file");
           const tracker = trackerFlag(str(ctx.flags.tracker), ctx.cwd, false) as IssueTracker;
-          const scope = issueScope(ctx.cwd, tracker);
-          const key = scope.key ?? null;
-          const refs = issueRefs(text, tracker, scope);
-          const candidates = issueCandidates(refs);
+          const { refs, candidates, key } = parsePromptIssues(ctx.cwd, text, tracker);
           if (candidates.length > 1) {
             const named = candidates.map((c) => issueRef(c, tracker));
             ctx.log(
@@ -843,8 +959,7 @@ export const fidsCommand: CommandSpec = {
         if (marker !== undefined)
           ctx.log(`no well-formed ${tracker} bkit:fid marker — trying the branch`);
         if (branch === undefined) return EXIT_NO_FID;
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const viaBranch = fromBranch(branch, tracker, featureIssueIds(top, tracker));
+        const viaBranch = recoverBranchFid(ctx.cwd, branch, tracker);
         if (!viaBranch.ok) {
           ctx.log(viaBranch.why);
           return EXIT_NO_FID;
@@ -907,65 +1022,26 @@ export const fidsCommand: CommandSpec = {
             ? ""
             : titleOf(readNamed(path.resolve(ctx.cwd, titleFile), "title-file"));
         const workflow = String(ctx.flags.workflow);
-        const roots = fidRoots(ctx.cwd);
-        const branch = git(ctx.cwd, ["branch", "--show-current"]) || null;
-        const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
-
-        let fids: string[] = [];
-        let pick: { fid: string; source: string } | null = null;
-        const named = namedFid(prompt, roots);
-        if (named !== null) pick = { fid: named, source: "prompt" };
-        const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
-        if (pick === null && onBranch !== null && SLUG.test(onBranch)) {
-          if (issue === "" || onBranch.startsWith(prefix))
-            pick = { fid: onBranch, source: "branch" };
-        }
-        if (pick === null && issue !== "") {
-          fids = [
-            ...new Set([...roots.flatMap((r) => logged(r, issue)), ...loggedOnDev(ctx.cwd, issue)]),
-          ].sort();
-          if (fids.length > 1) {
-            ctx.log(`several features logged for ${issue}: ${fids.join(", ")}`);
-            ctx.emit({ fid: null, source: null, month: null, existing: false, fids });
-            return EXIT_SEVERAL;
-          }
-          if (fids.length === 1) pick = { fid: fids[0]!, source: "logged" };
+        const r = resolveWorkflowFid({ cwd: ctx.cwd, tracker, issue, prompt, title, workflow });
+        if (r.kind === "several") {
+          ctx.log(`several features logged for ${issue}: ${r.fids.join(", ")}`);
+          ctx.emit({ fid: null, source: null, month: null, existing: false, fids: r.fids });
+          return EXIT_SEVERAL;
         }
-        const bareNumber = bareNumbers(prompt)[0];
-        if (
-          pick === null &&
-          issue === "" &&
-          tracker !== "none" &&
-          bareNumber !== undefined &&
-          slugWords(title).length === 0 &&
-          slugWords(prompt).length === 0
-        ) {
-          ctx.log(
-            `${bareNumberHint(bareNumber, tracker, issueScope(ctx.cwd, tracker).key ?? null)} — refusing to mint a FID from the workflow name alone`,
-          );
+        if (r.kind === "bare-number") {
+          ctx.log(`${r.hint} — refusing to mint a FID from the workflow name alone`);
           return EXIT_BARE_NUMBER;
         }
-        if (pick === null) {
-          const minted = normaliseFid(mintFid({ issue, title, prompt, branch, workflow }), tracker);
-          const free = freeFid(roots, minted, workflow);
-          if (free === null) {
-            ctx.log(`"${minted}" and every -b … -z suffix of it are used by finished runs`);
-            return EXIT_NO_FREE;
-          }
-          pick = { fid: free, source: free === minted ? "minted" : "suffixed" };
+        if (r.kind === "no-free") {
+          ctx.log(`"${r.minted}" and every -b … -z suffix of it are used by finished runs`);
+          return EXIT_NO_FREE;
         }
-        const fid = normaliseFid(pick.fid, tracker);
-        const problem = fidProblem(fid, tracker, issue);
-        if (problem !== undefined) {
-          ctx.log(`${pick.source} FID: ${problem}`);
+        if (r.kind === "invalid") {
+          ctx.log(r.problem);
           return EXIT.NO;
         }
-        const month =
-          roots
-            .flatMap((r) => monthBuckets(r, fid))
-            .sort()
-            .at(-1) ?? null;
-        ctx.emit({ fid, source: pick.source, month, existing: month !== null, fids });
+        const { fid, source, month, fids } = r;
+        ctx.emit({ fid, source, month, existing: month !== null, fids });
         return EXIT.OK;
       },
     },
@@ -1042,24 +1118,8 @@ export const fidsCommand: CommandSpec = {
                 ),
               ];
         });
-        const own = designDoc(root, fid, str(ctx.flags.month));
-        const link = texts.map(parentDesignLink).find((l) => l !== null) ?? null;
-        const parent = link
-          ? {
-              fid: link.fid,
-              month: link.month,
-              path: link.path,
-              promoted: link.promoted,
-              source: "link",
-            }
-          : own
-            ? { fid, month: own.month, path: own.path, promoted: own.promoted, source: "fid" }
-            : null;
-        const audits = auditPaths(...texts);
-        for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
-          if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
-            throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
-        }
+        const inputs = resolvePlanInputs(root, fid, str(ctx.flags.month), texts);
+        const { own, parent } = inputs;
         ctx.emit({
           ...(own
             ? { fid, month: own.month, path: own.path, promoted: own.promoted }
@@ -1069,8 +1129,8 @@ export const fidsCommand: CommandSpec = {
           parentPath: parent?.path ?? null,
           parentPromoted: parent?.promoted ?? null,
           parentSource: parent?.source ?? null,
-          auditPaths: audits,
-          workstreams: workstreamIds(...texts),
+          auditPaths: inputs.auditPaths,
+          workstreams: inputs.workstreams,
         });
         return parent ? EXIT.OK : EXIT.NO;
       },

### vitest.workflows-start-fixture.ts
diff --git a/vitest.workflows-start-fixture.ts b/vitest.workflows-start-fixture.ts
new file mode 100644
index 000000000..830480cb9
--- /dev/null
+++ b/vitest.workflows-start-fixture.ts
@@ -0,0 +1,203 @@
+// vitest.workflows-start-fixture.ts — a temporary checkout with a local `origin`, a recording `gh`
+// stand-in and private session folders, for the tests that drive the whole `bkit workflows start`
+// call from a session prompt.
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { vi } from "vitest";
+import { gatePackage } from "./vitest.gate-fixture";
+import { dirs, git, repo, run, write } from "./vitest.workflows-fixture";
+import { newSessionDir } from "./.bkit/core/engine/commands/workflow/repo";
+
+export interface StubIssue {
+  title: string;
+  body?: string;
+  state?: "open" | "closed";
+  labels?: string[];
+}
+
+export interface GhState {
+  issues: Record<string, StubIssue>;
+  /** `gh pr list` answers these. */
+  prs: object[];
+  /** When not 0, `gh pr list` exits with it (4: gh is not signed in). */
+  prExit: number;
+  /** Comment bodies posted so far, per issue number. */
+  comments: Record<string, string[]>;
+}
+
+const GH_STUB = `#!/usr/bin/env node
+const fs = require("node:fs");
+const path = require("node:path");
+const argv = process.argv.slice(2);
+const file = path.join(__dirname, "state.json");
+const state = JSON.parse(fs.readFileSync(file, "utf-8"));
+const piped = argv.includes("--input") ? fs.readFileSync(0, "utf-8") : "";
+fs.appendFileSync(path.join(__dirname, "calls"), JSON.stringify(argv) + "\\n");
+const out = (v) => process.stdout.write(typeof v === "string" ? v : JSON.stringify(v));
+const line = argv.join(" ");
+const jq = argv.includes("--jq") ? argv[argv.indexOf("--jq") + 1] : "";
+const method = argv.includes("--method") ? argv[argv.indexOf("--method") + 1] : "GET";
+const node = (body, i) => ({ id: "c" + i, databaseId: i + 1, body, url: "https://github.com/o/r/issues/1#c" + i, author: { __typename: "User", id: "u", databaseId: 1 }, createdAt: "2026-07-01T00:00:00Z", updatedAt: "2026-07-01T00:00:00Z" });
+if (argv[0] === "auth") process.exit(0);
+else if (argv[0] === "repo") out("o/r\\n");
+else if (argv[0] === "pr" && argv[1] === "list") {
+  if (state.prExit) { process.stderr.write("gh: not signed in\\n"); process.exit(state.prExit); }
+  out(state.prs);
+} else if (argv[1] === "graphql") {
+  const n = (line.match(/ n=(\\d+)/) || [])[1];
+  out({ data: { repository: { issue: { comments: { nodes: (state.comments[n] || []).map(node), pageInfo: { hasPreviousPage: false } } } } } });
+} else if (argv[0] === "api") {
+  const m = line.match(/issues\\/(\\d+)(\\/comments|\\/labels)?/);
+  if (!m) { out({}); process.exit(0); }
+  const [, n, sub] = m;
+  const issue = state.issues[n];
+  if (!issue) { process.stderr.write("gh: Not Found (HTTP 404)\\n"); process.exit(1); }
+  if (sub === "/comments" && method === "POST") {
+    (state.comments[n] ||= []).push(JSON.parse(piped).body);
+    fs.writeFileSync(file, JSON.stringify(state));
+    out({ id: 1, node_id: "c", html_url: "https://github.com/o/r/issues/" + n + "#c" });
+  } else if (sub === "/comments") out("");
+  else if (sub === "/labels") out([]);
+  else if (jq === "[.labels[].name]") out(issue.labels || []);
+  else if (jq === ".state") out((issue.state || "open") + "\\n");
+  else out({ number: Number(n), title: issue.title, body: issue.body || "", state: issue.state || "open", html_url: "https://github.com/o/r/issues/" + n, labels: (issue.labels || []).map((name) => ({ name })) });
+} else out({});
+`;
+
+export const thisMonth = () => new Date().toISOString().slice(0, 7).replace("-", "");
+
+export const blockedBy = (...numbers: number[]) =>
+  [
+    "###### bkit:blocked-by start",
+    ...numbers.map((n) => `- #${n}`),
+    "###### bkit:blocked-by end",
+  ].join("\n");
+
+export interface StartOptions {
+  tracker?: "github" | "linear" | "jira" | "none";
+  issues?: Record<string, StubIssue>;
+  /** Files committed on `dev` before it is pushed to `origin`. */
+  files?: Record<string, string>;
+  /** `BKIT_RUNTIME` for the calls. */
+  runtime?: "LOCAL" | "GITHUB_ACTION";
+}
+
+export function startRepo(o: StartOptions = {}) {
+  vi.stubEnv("BKIT_RUNTIME", o.runtime ?? "LOCAL");
+  vi.stubEnv("BKIT_NO_UPDATE_CHECK", "1");
+  vi.stubEnv("BKIT_LINEAR_API_KEY", "");
+  const tracker = o.tracker ?? "github";
+  const cwd = repo();
+  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-gh-")));
+  const remote = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-origin-")));
+  dirs.push(bin, remote);
+  const state: GhState = {
+    issues: o.issues ?? {
+      "101": { title: "Export CSV report" },
+      "102": { title: "Import CSV report" },
+    },
+    prs: [],
+    prExit: 0,
+    comments: {},
+  };
+  const stateFile = path.join(bin, "state.json");
+  fs.writeFileSync(stateFile, JSON.stringify(state));
+  fs.writeFileSync(path.join(bin, "gh"), GH_STUB, { mode: 0o755 });
+  vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+
+  write(
+    cwd,
+    "package.json",
+    JSON.stringify({
+      ...gatePackage,
+      bkit: {
+        tracker: { default: tracker, github: { project: false }, linear: { team: "ENG" } },
+        workflows: { worktrees: { install: false, minFreeGb: 0, copy: [] } },
+      },
+    }),
+  );
+  write(cwd, ".gitignore", ".worktrees/\n**/.lock\n");
+  for (const [rel, body] of Object.entries(o.files ?? {})) write(cwd, rel, body);
+  git(cwd, "add", "-A");
+  git(cwd, "commit", "-qm", "start fixture");
+  git(remote, "init", "-q", "--bare");
+  git(cwd, "remote", "set-url", "origin", remote);
+  git(cwd, "push", "-q", "origin", "dev");
+  git(cwd, "fetch", "-q", "origin");
+
+  const readState = () => JSON.parse(fs.readFileSync(stateFile, "utf-8")) as GhState;
+
+  /** One session: its folder, its prompt and the `start` calls made from it. */
+  const session = (workflow: string, prompt: string) => {
+    const dir = newSessionDir(path.join(cwd, ".git", "bkit-outbox"));
+    const promptFile = path.join(dir, "prompt.md");
+    fs.writeFileSync(promptFile, `${prompt}\n`);
+    const argv = (...extra: string[]) => [
+      "workflows",
+      "start",
+      `--workflow=${workflow}`,
+      `--prompt-file=${promptFile}`,
+      `--session-dir=${dir}`,
+      ...extra,
+    ];
+    return {
+      dir,
+      promptFile,
+      argv,
+      start: (...extra: string[]) => run(cwd, argv(...extra)),
+      answer: (reply: string, ...extra: string[]) => {
+        const file = path.join(dir, "owner-answer.md");
+        fs.writeFileSync(file, `${reply}\n`);
+        return run(cwd, argv(`--answer-file=${file}`, ...extra));
+      },
+      write: (name: string, body: string) => fs.writeFileSync(path.join(dir, name), body),
+    };
+  };
+
+  return {
+    cwd,
+    remote,
+    session,
+    gh: readState,
+    setGh: (change: Partial<GhState>) =>
+      fs.writeFileSync(stateFile, JSON.stringify({ ...readState(), ...change })),
+    /** Every `gh` call so far, its arguments joined by spaces. */
+    ghCalls: () => {
+      const file = path.join(bin, "calls");
+      if (!fs.existsSync(file)) return [];
+      return fs
+        .readFileSync(file, "utf-8")
+        .split("\n")
+        .filter(Boolean)
+        .map((l) => (JSON.parse(l) as string[]).join(" "));
+    },
+    /** Every workflow lock file of the main checkout. */
+    locks: () => {
+      const plans = path.join(cwd, "docs", "plans");
+      return fs.readdirSync(plans).flatMap((month) => {
+        const logs = path.join(plans, month, "logs");
+        if (!fs.existsSync(logs)) return [];
+        return fs
+          .readdirSync(logs)
+          .map((fid) => path.join(logs, fid, ".lock"))
+          .filter((file) => fs.existsSync(file));
+      });
+    },
+    /** A feature branch off `dev`, pushed to `origin`. */
+    branch: (name: string) => {
+      git(cwd, "branch", name, "dev");
+      git(cwd, "push", "-q", "origin", name);
+    },
+    /** One more commit on `origin`'s `dev`, made from a scratch clone. */
+    advanceDev: (files: Record<string, string>) => {
+      const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-clone-")));
+      dirs.push(clone);
+      git(clone, "clone", "-q", "-b", "dev", remote, ".");
+      for (const [rel, body] of Object.entries(files)) write(clone, rel, body);
+      git(clone, "add", "-A");
+      git(clone, "commit", "-qm", "dev moved");
+      git(clone, "push", "-q", "origin", "dev");
+    },
+  };
+}

### .bkit/core/workflows/bkit-debug.md
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 73e50691a..8245980b9 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -46,19 +46,18 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -90,8 +89,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
@@ -242,109 +241,50 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   <!-- bkit:tracker true start -->
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-   <!-- bkit:tracker true end -->
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
    <!-- bkit:tracker true end -->
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   <!-- bkit:tracker false start -->
-   Log `Tracker not wired — proceeding without issue ID.`
-   <!-- bkit:tracker false end -->
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
    <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
    <!-- bkit:tracker true end -->
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
+   Route:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
 3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-   <!-- bkit:tracker true end -->
-   <!-- bkit:tracker false start -->
-   No tracker wired → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
-   <!-- bkit:tracker false end -->
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → drop `--title-file`.
+   **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
    <!-- bkit:tracker true end -->
+4. Enter the worktree and check `pwd`:
    ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"<!-- bkit:tracker true end --> --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
-   ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
+   cd "{WORKTREE_PATH}"
+   pwd
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-   <!-- bkit:tracker true end -->
-9. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Comment:
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
-   <!-- bkit:tracker true end -->
 
 ### 🔒 Gate 1 — Start Workflow
 
@@ -355,10 +295,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 <!-- bkit:tracker true start -->
 
@@ -368,57 +310,16 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
+## 🤖 Step 2 — Prepare Input
 
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
-
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json"<!-- bkit:tracker true end --> --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -454,17 +355,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### dist/commands/workflow/fids.js
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index 63727ebcd..1474add18 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -597,6 +597,98 @@ export function fromBranch(branch, tracker, known) {
     }
     return { ok: true, parsed: { fid, issueId, source: "branch" } };
 }
+/** The issues a session prompt names for the wired tracker, with what the caller's hints need. */
+export function parsePromptIssues(cwd, text, tracker) {
+    const scope = issueScope(cwd, tracker);
+    const refs = issueRefs(text, tracker, scope);
+    return { refs, candidates: issueCandidates(refs), key: scope.key ?? null };
+}
+/** The FID and issue a `feat/{fid}` branch name carries, checked against the repo's feature rows. */
+export function recoverBranchFid(cwd, branch, tracker) {
+    const top = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    return fromBranch(branch, tracker, featureIssueIds(top, tracker));
+}
+/**
+ * The run's FID, first hit wins: a FID the prompt names, the `feat/{FID}` branch, a FID
+ * logged for the issue, a mint from the title (or prompt), a free suffix of the mint.
+ */
+export function resolveWorkflowFid(o) {
+    const { cwd, tracker, issue, prompt, title, workflow } = o;
+    const roots = fidRoots(cwd);
+    const branch = git(cwd, ["branch", "--show-current"]) || null;
+    const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
+    let fids = [];
+    let pick = null;
+    const named = namedFid(prompt, roots);
+    if (named !== null)
+        pick = { fid: named, source: "prompt" };
+    const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
+    if (pick === null && onBranch !== null && SLUG.test(onBranch)) {
+        if (issue === "" || onBranch.startsWith(prefix))
+            pick = { fid: onBranch, source: "branch" };
+    }
+    if (pick === null && issue !== "") {
+        fids = [
+            ...new Set([...roots.flatMap((r) => logged(r, issue)), ...loggedOnDev(cwd, issue)]),
+        ].sort();
+        if (fids.length > 1)
+            return { kind: "several", fids };
+        if (fids.length === 1)
+            pick = { fid: fids[0], source: "logged" };
+    }
+    const bareNumber = bareNumbers(prompt)[0];
+    if (pick === null &&
+        issue === "" &&
+        tracker !== "none" &&
+        bareNumber !== undefined &&
+        slugWords(title).length === 0 &&
+        slugWords(prompt).length === 0) {
+        const hint = bareNumberHint(bareNumber, tracker, issueScope(cwd, tracker).key ?? null);
+        return { kind: "bare-number", hint };
+    }
+    if (pick === null) {
+        const minted = normaliseFid(mintFid({ issue, title, prompt, branch, workflow }), tracker);
+        const free = freeFid(roots, minted, workflow);
+        if (free === null)
+            return { kind: "no-free", minted };
+        pick = { fid: free, source: free === minted ? "minted" : "suffixed" };
+    }
+    const fid = normaliseFid(pick.fid, tracker);
+    const problem = fidProblem(fid, tracker, issue);
+    if (problem !== undefined)
+        return { kind: "invalid", problem: `${pick.source} FID: ${problem}` };
+    const month = roots
+        .flatMap((r) => monthBuckets(r, fid))
+        .sort()
+        .at(-1) ?? null;
+    return { kind: "ok", fid, source: pick.source, month, fids };
+}
+/**
+ * The plan's parent design (the one `texts` link, else the feature's own), and the audit
+ * reports and workstreams that `texts` name (description, then prompt). A linked design or
+ * named audit that is not a file exits EXIT_NO_FILE.
+ */
+export function resolvePlanInputs(root, fid, month, texts) {
+    const own = designDoc(root, fid, month);
+    const link = texts.map(parentDesignLink).find((l) => l !== null) ?? null;
+    const parent = link
+        ? {
+            fid: link.fid,
+            month: link.month,
+            path: link.path,
+            promoted: link.promoted,
+            source: "link",
+        }
+        : own
+            ? { fid, month: own.month, path: own.path, promoted: own.promoted, source: "fid" }
+            : null;
+    const audits = auditPaths(...texts);
+    for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
+        if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
+            throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
+    }
+    return { own, parent, auditPaths: audits, workstreams: workstreamIds(...texts) };
+}
 const TRACKER_FLAG = {
     name: "tracker",
     type: "string",
@@ -685,10 +777,7 @@ export const fidsCommand = {
                         throw new CommandError(EXIT.USAGE, "--prompt-file goes alone, without --marker / --branch");
                     const text = readNamed(path.resolve(ctx.cwd, promptFile), "prompt-file");
                     const tracker = trackerFlag(str(ctx.flags.tracker), ctx.cwd, false);
-                    const scope = issueScope(ctx.cwd, tracker);
-                    const key = scope.key ?? null;
-                    const refs = issueRefs(text, tracker, scope);
-                    const candidates = issueCandidates(refs);
+                    const { refs, candidates, key } = parsePromptIssues(ctx.cwd, text, tracker);
                     if (candidates.length > 1) {
                         const named = candidates.map((c) => issueRef(c, tracker));
                         ctx.log(`the prompt names more than one issue (${named.join(", ")}); ${NAME_THE_ISSUE}`);
@@ -727,8 +816,7 @@ export const fidsCommand = {
                     ctx.log(`no well-formed ${tracker} bkit:fid marker — trying the branch`);
                 if (branch === undefined)
                     return EXIT_NO_FID;
-                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                const viaBranch = fromBranch(branch, tracker, featureIssueIds(top, tracker));
+                const viaBranch = recoverBranchFid(ctx.cwd, branch, tracker);
                 if (!viaBranch.ok) {
                     ctx.log(viaBranch.why);
                     return EXIT_NO_FID;
@@ -785,61 +873,26 @@ export const fidsCommand = {
                     ? ""
                     : titleOf(readNamed(path.resolve(ctx.cwd, titleFile), "title-file"));
                 const workflow = String(ctx.flags.workflow);
-                const roots = fidRoots(ctx.cwd);
-                const branch = git(ctx.cwd, ["branch", "--show-current"]) || null;
-                const prefix = KEYED.has(tracker) ? `${issue.toLowerCase()}-` : `${issue}-`;
-                let fids = [];
-                let pick = null;
-                const named = namedFid(prompt, roots);
-                if (named !== null)
-                    pick = { fid: named, source: "prompt" };
-                const onBranch = branch?.startsWith("feat/") ? branch.slice("feat/".length) : null;
-                if (pick === null && onBranch !== null && SLUG.test(onBranch)) {
-                    if (issue === "" || onBranch.startsWith(prefix))
-                        pick = { fid: onBranch, source: "branch" };
-                }
-                if (pick === null && issue !== "") {
-                    fids = [
-                        ...new Set([...roots.flatMap((r) => logged(r, issue)), ...loggedOnDev(ctx.cwd, issue)]),
-                    ].sort();
-                    if (fids.length > 1) {
-                        ctx.log(`several features logged for ${issue}: ${fids.join(", ")}`);
-                        ctx.emit({ fid: null, source: null, month: null, existing: false, fids });
-                        return EXIT_SEVERAL;
-                    }
-                    if (fids.length === 1)
-                        pick = { fid: fids[0], source: "logged" };
+                const r = resolveWorkflowFid({ cwd: ctx.cwd, tracker, issue, prompt, title, workflow });
+                if (r.kind === "several") {
+                    ctx.log(`several features logged for ${issue}: ${r.fids.join(", ")}`);
+                    ctx.emit({ fid: null, source: null, month: null, existing: false, fids: r.fids });
+                    return EXIT_SEVERAL;
                 }
-                const bareNumber = bareNumbers(prompt)[0];
-                if (pick === null &&
-                    issue === "" &&
-                    tracker !== "none" &&
-                    bareNumber !== undefined &&
-                    slugWords(title).length === 0 &&
-                    slugWords(prompt).length === 0) {
-                    ctx.log(`${bareNumberHint(bareNumber, tracker, issueScope(ctx.cwd, tracker).key ?? null)} — refusing to mint a FID from the workflow name alone`);
+                if (r.kind === "bare-number") {
+                    ctx.log(`${r.hint} — refusing to mint a FID from the workflow name alone`);
                     return EXIT_BARE_NUMBER;
                 }
-                if (pick === null) {
-                    const minted = normaliseFid(mintFid({ issue, title, prompt, branch, workflow }), tracker);
-                    const free = freeFid(roots, minted, workflow);
-                    if (free === null) {
-                        ctx.log(`"${minted}" and every -b … -z suffix of it are used by finished runs`);
-                        return EXIT_NO_FREE;
-                    }
-                    pick = { fid: free, source: free === minted ? "minted" : "suffixed" };
+                if (r.kind === "no-free") {
+                    ctx.log(`"${r.minted}" and every -b … -z suffix of it are used by finished runs`);
+                    return EXIT_NO_FREE;
                 }
-                const fid = normaliseFid(pick.fid, tracker);
-                const problem = fidProblem(fid, tracker, issue);
-                if (problem !== undefined) {
-                    ctx.log(`${pick.source} FID: ${problem}`);
+                if (r.kind === "invalid") {
+                    ctx.log(r.problem);
                     return EXIT.NO;
                 }
-                const month = roots
-                    .flatMap((r) => monthBuckets(r, fid))
-                    .sort()
-                    .at(-1) ?? null;
-                ctx.emit({ fid, source: pick.source, month, existing: month !== null, fids });
+                const { fid, source, month, fids } = r;
+                ctx.emit({ fid, source, month, existing: month !== null, fids });
                 return EXIT.OK;
             },
         },
@@ -908,24 +961,8 @@ export const fidsCommand = {
                             readNamed(path.resolve(ctx.cwd, file), k === "promptFile" ? "prompt-file" : "description-file"),
                         ];
                 });
-                const own = designDoc(root, fid, str(ctx.flags.month));
-                const link = texts.map(parentDesignLink).find((l) => l !== null) ?? null;
-                const parent = link
-                    ? {
-                        fid: link.fid,
-                        month: link.month,
-                        path: link.path,
-                        promoted: link.promoted,
-                        source: "link",
-                    }
-                    : own
-                        ? { fid, month: own.month, path: own.path, promoted: own.promoted, source: "fid" }
-                        : null;
-                const audits = auditPaths(...texts);
-                for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
-                    if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
-                        throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
-                }
+                const inputs = resolvePlanInputs(root, fid, str(ctx.flags.month), texts);
+                const { own, parent } = inputs;
                 ctx.emit({
                     ...(own
                         ? { fid, month: own.month, path: own.path, promoted: own.promoted }
@@ -935,8 +972,8 @@ export const fidsCommand = {
                     parentPath: parent?.path ?? null,
                     parentPromoted: parent?.promoted ?? null,
                     parentSource: parent?.source ?? null,
-                    auditPaths: audits,
-                    workstreams: workstreamIds(...texts),
+                    auditPaths: inputs.auditPaths,
+                    workstreams: inputs.workstreams,
                 });
                 return parent ? EXIT.OK : EXIT.NO;
             },

### .agents/plugins/bkit/skills/bkit-debug/SKILL.md
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 17f357944..31b7d1572 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -52,19 +52,18 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file. Line 1 of the final message = the no-issue warning, when one was emitted.
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -79,8 +78,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
 - **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
@@ -228,88 +227,43 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
-   ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   **If** `ISSUE_ID` empty → drop `--title-file`.
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-9. **Skip if** `ISSUE_ID` empty. Comment:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+4. Enter the worktree and check `pwd`:
+   ```bash
+   cd "{WORKTREE_PATH}"
+   pwd
+   ```
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   cd "{WORKTREE_PATH}" && "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
 
 ### 🔒 Gate 1 — Start Workflow
@@ -321,10 +275,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 
 - [ ] Issue update attempted
@@ -332,55 +288,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
+## 🤖 Step 2 — Prepare Input
 
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -416,17 +331,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### .agents/skills/bkit-debug/SKILL.md
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 22150faa2..c8844eaca 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -51,19 +51,18 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file. Line 1 of the final message = the no-issue warning, when one was emitted.
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -78,8 +77,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
 - **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
@@ -227,88 +226,43 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
-   ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   **If** `ISSUE_ID` empty → drop `--title-file`.
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-9. **Skip if** `ISSUE_ID` empty. Comment:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+4. Enter the worktree and check `pwd`:
+   ```bash
+   cd "{WORKTREE_PATH}"
+   pwd
+   ```
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
 
 ### 🔒 Gate 1 — Start Workflow
@@ -320,10 +274,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 
 - [ ] Issue update attempted
@@ -331,55 +287,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
+## 🤖 Step 2 — Prepare Input
 
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -415,17 +330,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### .claude/commands/bkit-debug.md
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 6f1063138..4fc269113 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -47,19 +47,18 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file. Line 1 of the final message = the no-issue warning, when one was emitted.
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -74,8 +73,8 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
 - **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
@@ -223,88 +222,43 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
-   ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   **If** `ISSUE_ID` empty → drop `--title-file`.
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-9. **Skip if** `ISSUE_ID` empty. Comment:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+4. Enter the worktree and check `pwd`:
+   ```bash
+   cd "{WORKTREE_PATH}"
+   pwd
+   ```
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
 
 ### 🔒 Gate 1 — Start Workflow
@@ -316,10 +270,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 
 - [ ] Issue update attempted
@@ -327,55 +283,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
+## 🤖 Step 2 — Prepare Input
 
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -411,17 +326,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### .cursor/commands/bkit-debug.md
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index c4f146991..d799e0e1d 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -46,19 +46,18 @@ Debug Feature — Autonomous diagnosis and remediation
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file. Line 1 of the final message = the no-issue warning, when one was emitted.
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -73,8 +72,8 @@ Debug Feature — Autonomous diagnosis and remediation
 - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
 - **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
@@ -222,88 +221,43 @@ Debug Feature — Autonomous diagnosis and remediation
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
-   ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   **If** `ISSUE_ID` empty → drop `--title-file`.
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-9. **Skip if** `ISSUE_ID` empty. Comment:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+4. Enter the worktree and check `pwd`:
+   ```bash
+   cd "{WORKTREE_PATH}"
+   pwd
+   ```
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
 
 ### 🔒 Gate 1 — Start Workflow
@@ -315,10 +269,12 @@ Debug Feature — Autonomous diagnosis and remediation
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 
 - [ ] Issue update attempted
@@ -326,55 +282,14 @@ Debug Feature — Autonomous diagnosis and remediation
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
+## 🤖 Step 2 — Prepare Input
 
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -410,17 +325,15 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### .opencode/commands/bkit-debug.md
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 0ac81d6c2..e18c213f7 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -50,19 +50,18 @@ $ARGUMENTS
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
   - Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
   - Route — first match wins:
-    - **If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back.
     - **If** `CI_GENERATION` changed → Step 3, then collect current-generation context before diagnosis.
     - **If** `number` = 7 → Step 6 sub-step 5 in either mode, to re-ask sensitive-file approval.
     - **Else** → Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`; `debugAttempt` is carried by a `workflow-meta` event. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 2); per-step commits, no pushes.
-- **Worktrees:** Debug NEVER creates a branch. Step 2 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Close Workflow and Failure Path release it and exit non-zero while it is still present. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** status.jsonl committed on the adopted branch `{BRANCH}` (`{STATUS}`, held from Step 1); per-step commits, no pushes.
+- **Worktrees:** Debug NEVER creates a branch. Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}` (local or origin, not the session's own branch) into it when the runtime mints worktrees; **Else** → adopts the session's current branch in place (`worktreePath` = main checkout); no `-b`. `main` is the one ineligible branch. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **Foreign path:** Exit 10 from `steps finish` or `workflows close` on `dev` means a file the run commits was modified before the run, and nothing was written:
   1. Write `**Action needed — Foreign path:** commit or revert {file}. Then say "continue".` with the named file. Line 1 of the final message = the no-issue warning, when one was emitted.
   2. Record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=foreign-path`.
@@ -77,8 +76,8 @@ $ARGUMENTS
 - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
 - **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count within the active run; each new run starts fresh, with no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Loop Question** stops. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
@@ -226,88 +225,43 @@ $ARGUMENTS
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts (fetches `origin/dev` first):
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-debug] {BKIT_ADVISORY}`.
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
-   ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   Parse an explicitly named existing branch before adoption:
-   ```bash
-   "{BKIT}" branches parse --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
-   ```
-   Hold `branch` as `NAMED_BRANCH`; `{BRANCH_FLAG}` = `--branch="{NAMED_BRANCH}"` when non-null, else empty. **If** exit 3 or 8 → ask the owner in this session, with no tests or edits. Use the available host question tool when permitted, or ask intact in plain text. Show:
-   - `**Q1 — Branch:** {the missing or ambiguous branch the engine printed}. Which existing branch did you mean?`
-   - One option line per printed candidate (`Use branch {x} — debug adopts {x} and runs its tests there`), then `Name another branch — reply with its name` and `Stop — nothing changes; the run can be started again`, lettered in that order.
-   - `Recommended: none — only you know which branch you meant`.
-   - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-   - `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.`
-   - Write no status row; end turn → wait for the answer; no status file yet.
-   - On the reply, write `branch={x}` with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `branches parse` on it with `--prompt-file="{SESSION_DIR}/owner-answer.md"`.
-   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-   - **If** the answer is `Stop` → **STOP**, no further downstream steps; never the **Failure Path**.
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   **If** `ISSUE_ID` empty → drop `--title-file`.
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md" --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json" --workflow=debug
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=debug --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. **If** `BRANCH` = `dev` **or** `main` → `PUSH_MODE` = LOCAL → step 7. **Else** → find the open PR from `{BRANCH}` into any base:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" prs probe
-   ```
-   Decide `PUSH_MODE`:
-   - **If** exit 0 → hold `number` as `PR_NUMBER` → `PUSH_MODE` = PR.
-   - **If** exit 1 → `PUSH_MODE` = LOCAL.
-   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open):
-     - **If** it finds a PR → hold its number as `PR_NUMBER` → `PUSH_MODE` = PR.
-     - **Else** → `PUSH_MODE` = LOCAL.
-   - **Else** → **Failure Path**.
-7. Decide this run's attempt, mode, budget, repro and gates from the session prompt and the current run (a resume keeps its attempt and spent counts; finished runs never carry over):
-   ```bash
-   "{BKIT}" status route --workflow=debug --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `prs-probe` → hold `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN` → call `list_pull_requests` (head `branch`, state open) → re-run the command with `--open-pr={number}` of the PR it finds, or `--open-pr=none`.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+   Hold `namedBranch` as `NAMED_BRANCH`, `pushMode` as `PUSH_MODE`, `prNumber` as `PR_NUMBER`, `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `repro` as `REPRO`, `gates` as `GATES`, `startSha` as `START_SHA`.
+   `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `debugAttempt` as `DEBUG_ATTEMPT`, `debugMode` as `DEBUG_MODE`, `budget` as `DEBUG_BUDGET`, `repro` as `REPRO`, `gates` as `GATES`.
-   - **Else** → **Failure Path**.
-8. **Skip if** `ISSUE_ID` empty. Set the phase label `bkit:debug`, and drop the prior phase label, `next:*` and `bkit:failed`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-9. **Skip if** `ISSUE_ID` empty. Comment:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+4. Enter the worktree and check `pwd`:
+   ```bash
+   cd "{WORKTREE_PATH}"
+   pwd
+   ```
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=debug --workflow-heading --step-number=1 --step-title="Start Workflow" --field=Mode={DEBUG_MODE} --field=Push={PUSH_MODE} --field="Budget={DEBUG_BUDGET}" --attempt={DEBUG_ATTEMPT} --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=debug --step=debug-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
 
 ### 🔒 Gate 1 — Start Workflow
@@ -319,10 +273,12 @@ $ARGUMENTS
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Push mode decided
 - [ ] Debug attempt derived
 - [ ] Debug mode decided
 - [ ] Repro decided
+- [ ] Runtime row written and asserted
 
 
 - [ ] Issue update attempted
@@ -330,55 +286,14 @@ $ARGUMENTS
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=debug --fid={FID} --month={YYYYMM} --detect {BRANCH_FLAG}
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
-   Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
-   - **If** exit 3 → resolve the rebase:
-     ```bash
-     cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-     ```
-     - **If** exit 0 → re-run this sub-step.
-     - **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-2. Open the run inside the worktree and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
+## 🤖 Step 2 — Prepare Input
 
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
-   ```
-
-   Hold `file` as `STATUS`.
-
-   ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
-   ```
-
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
-
-3. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
    ```
-4. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
+2. Resolve evidence before any downstream resume. `{CI_SELECTION_FILE}` = `{OUTBOX}/ci-selection.json`, outside the disposable session directory. Read the old generation before changing metadata:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
@@ -414,17 +329,15 @@ $ARGUMENTS
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the run's modes, then finish:
+3. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --tree={BRANCH}
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
-- [ ] Runtime row written and asserted
+- [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Step 3 verdict, source and round restored when resuming past it
 

### .bkit/core/workflows/bkit-build.md
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index c11b825ee..5a298936b 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -47,12 +47,12 @@ description: "Build Feature — Autonomous implementation"
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
-    - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
+    - **If** Step 1's `workflows start` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -63,7 +63,7 @@ description: "Build Feature — Autonomous implementation"
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
-    5. Route on `status resume`:
+    5. Route on the printed `resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
@@ -77,9 +77,9 @@ description: "Build Feature — Autonomous implementation"
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.plan.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `group`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step and Failure Path with that token; assert lock released before exiting. **If** still held → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; release in last step and Failure Path with that token; assert lock released before exiting. **If** still held → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `feat/{FID}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no pushes.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → `bkit worktrees setup` creates / resumes `.worktrees/{FID}`. **Else** → adopts current branch in place. `cd` into its `worktreePath` = `{WORKTREE_PATH}`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 1 creates / resumes `.worktrees/{FID}`. **Else** → adopts current branch in place. `cd` into its `worktreePath` = `{WORKTREE_PATH}`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 <!-- bkit:tracker github start -->
@@ -105,8 +105,8 @@ description: "Build Feature — Autonomous implementation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
@@ -191,7 +191,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
 5. List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
    Keep the run's record. **Skip if** `{WORKTREE_PATH}` is not set.
-   - **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `status route` resolves `publish`:
+   - **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `workflows start` resolves `publish`:
      ```bash
      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
      ```
@@ -439,85 +439,51 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Resolve the repo, the branch and how far the branch is behind `dev`:
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as initial `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `behindDev` as `BEHIND_DEV`, `divergedAgo` as `DIVERGED_AGO`, `bkitAdvisory` as `BKIT_ADVISORY`, `tasks.maxPerGroup` as `MAX_TASKS_PER_GROUP`, `tasks.maxTestsPerGroup` as `MAX_TESTS_PER_GROUP`, `tasks.maxTestsPerTask` as `MAX_TESTS_PER_TASK`, `tasks.maxTestFilesPerTask` as `MAX_TEST_FILES_PER_TASK`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-build] {BKIT_ADVISORY}`.
-   <!-- bkit:tracker true start -->
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-   <!-- bkit:tracker true end -->
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=build<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+   **If** exit 80 with `mcpStep` = `blocked-by` → read the blockers and their states via the tracker MCP (**Tracker**) → write them as a JSON array of `{ id, state, open }` to `{SESSION_DIR}/issue-blockers.json` → re-run the command.
    <!-- bkit:tracker true end -->
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   <!-- bkit:tracker false start -->
-   Log `Tracker not wired — proceeding without issue ID.`
-   <!-- bkit:tracker false end -->
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
    <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
    <!-- bkit:tracker true end -->
+   Hold `tasks.maxPerGroup` as `MAX_TASKS_PER_GROUP`, `tasks.maxTestsPerGroup` as `MAX_TESTS_PER_GROUP`, `tasks.maxTestsPerTask` as `MAX_TESTS_PER_TASK`, `tasks.maxTestFilesPerTask` as `MAX_TEST_FILES_PER_TASK`.
+   Hold `runtime` as `RUNTIME`, `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`, `resume` and `openDecision` (**Resume:**, **Open decision**).
+   **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
+   Emit each `advisories` line.
+   Route:
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
 3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-   <!-- bkit:tracker true end -->
-4. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Check the issue's blockers (GitHub: the `###### bkit:blocked-by` block; Linear / Jira: native blocking links):
-   ```bash
-   "{BKIT}" issues blocked-by --issue="{ISSUE_ID}"
-   ```
-   **If** `open` > 0 → **Failure Path** naming the open `blockers`.
-   **If** exit 80:
-   - Read the blockers and their states via the tracker MCP (**Tracker**).
-   - **If** any blocker is not closed / done → **Failure Path**.
-   <!-- bkit:tracker true end -->
-5. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → drop `--title-file`.
+   **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
    <!-- bkit:tracker true end -->
+4. Enter the worktree and check `pwd`:
    ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"<!-- bkit:tracker true end --> --workflow=build
-   ```
-   Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-6. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=build --fid={FID}
+   cd "{WORKTREE_PATH}"
+   pwd
    ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-7. Emit the long-branch advisory `[bkit-build] feature branch is {BEHIND_DEV} commits behind dev / {DIVERGED_AGO} since divergence`.
-8. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Add `Build` phase and drop old phase — `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
-   ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-   <!-- bkit:tracker true end -->
-9. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Comment:
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=build --workflow-heading --step-number=1 --step-title="Start Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
-   <!-- bkit:tracker true end -->
 
 ### 🔒 Gate 1 — Start Workflow
 
@@ -528,6 +494,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Long-branch advisory emitted
 
 <!-- bkit:tracker true start -->
@@ -539,56 +506,9 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Commit any uncommitted changes before new worktree branch — NEVER push:
-   ```bash
-   "{BKIT}" ledgers commit --root="{REPO_ROOT}" --only-if-dirty-tracked --scope=core --mode=commit --month={YYYYMM} --fid={FID} --message="chore({FID}): pre-worktree uncommitted changes bkit [skip ci]"
-   ```
-   **If** primary checkout dirty / unpushed → not blocker; NEVER stash or clean it, and do not route to **Failure Path** → create `feat/{FID}` branch off `origin/dev` instead (never `main` / current branch).
-2. Create / resume worktree, or adopt current branch in place:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --detect
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `logDir` as `LOG_DIR`, `sentinel` as `SENTINEL`.
-   Route:
-   - **If** exit 0 → sub-step 3.
-   - **If** exit 3 → run the rebase block below; **If** it exits 0 → re-run sub-step 2, **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-   ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-   ```
-3. Enter the worktree, open the run and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
-
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 2
-   "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}" || exit 1
-   "{BKIT}" runtime row --workflow=build --file="{LOG_DIR}/status.jsonl" >/dev/null || exit 2
-   "{BKIT}" runtime assert --workflow=build --file="{LOG_DIR}/status.jsonl"
-   ```
-
-   Hold `file` as `STATUS`, `run` as `RUN`.
-   Resolve this run's ending. This block runs again on every resume:
-
-   ```bash
-   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" || exit 2
-   ```
-
-   Hold `publish` as `PUBLISH`, `publishSource` as `PUBLISH_SOURCE`.
-   **If** `PUBLISH_SOURCE` = coerced → emit: Warning: publish=false needs a local run, so this run publishes.
+## 🤖 Step 2 — Prepare Input
 
-4. Write the input file — session prompt, issue text, plan (when present):
+1. Write the input file — session prompt, issue text, plan (when present):
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    <!-- bkit:tracker true end -->
@@ -597,15 +517,13 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    ```
    Hold `newerThanPlan` as `NEWER_COMMENTS`.
    **If** `converted` = true → `CONVERTED` = true.
-5. Finish:
+2. Finish:
    ```bash
-   "{BKIT}" steps done --workflow=build --step=build-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
-   "{BKIT}" steps finish --workflow=build --step=build-worktree-setup --file="{STATUS}" --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md --number=2 --post --title="Worktree Setup" --tree={BRANCH} --message="chore({FID}): worktree-setup bkit [skip ci]"
+   "{BKIT}" steps finish --workflow=build --step=build-prepare-input --file="{STATUS}" --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-input-{RUN}.md --number=2 --post --title="Prepare Input" --tree={BRANCH} --message="chore({FID}): prepare-input bkit [skip ci]"
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
 - [ ] Input file written (`workflows input`)
 - [ ] Mechanical checks passed (`steps finish`)
 

### .bkit/core/workflows/bkit-plan.md
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index b6c2552bc..461015670 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -46,11 +46,11 @@ description: "Plan Feature — Autonomous plan generation"
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
-- **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, continue at Step `resume.number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
-- **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
+- **Worktrees:** **If** `runtimeWorktrees` = true → Step 1 mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Step 1 `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 <!-- bkit:tracker github start -->
@@ -76,8 +76,8 @@ description: "Plan Feature — Autonomous plan generation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
@@ -132,89 +132,50 @@ description: "Plan Feature — Autonomous plan generation"
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Read repo facts, fetching `origin/dev` first:
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`, `tasks.maxPerGroup` as `MAX_TASKS_PER_GROUP`, `tasks.maxTestsPerGroup` as `MAX_TESTS_PER_GROUP`, `tasks.maxTestsPerTask` as `MAX_TESTS_PER_TASK`, `tasks.maxTestFilesPerTask` as `MAX_TEST_FILES_PER_TASK`. **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-plan] {BKIT_ADVISORY}`.
-   <!-- bkit:tracker true start -->
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-   <!-- bkit:tracker true end -->
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=plan<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
-   <!-- bkit:tracker true end -->
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   <!-- bkit:tracker false start -->
-   Log `Tracker not wired — proceeding without issue ID.`
-   <!-- bkit:tracker false end -->
-   <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-   <!-- bkit:tracker true end -->
-3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
    <!-- bkit:tracker true end -->
-   <!-- bkit:tracker false start -->
-   No tracker wired → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
-   <!-- bkit:tracker false end -->
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
    <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → drop `--title-file`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
    <!-- bkit:tracker true end -->
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"<!-- bkit:tracker true end --> --workflow=plan
-   ```
+   Hold `baseSha` as `BASE_SHA` (empty when null).
+   Hold `tasks.maxPerGroup` as `MAX_TASKS_PER_GROUP`, `tasks.maxTestsPerGroup` as `MAX_TESTS_PER_GROUP`, `tasks.maxTestsPerTask` as `MAX_TESTS_PER_TASK`, `tasks.maxTestFilesPerTask` as `MAX_TEST_FILES_PER_TASK`.
+   Hold `parentFid` as `PARENT_FID`, `parentMonth` as `PARENT_YYYYMM`, `parentPath` as `PARENT_PATH`, `parentPromoted` as `PARENT_PROMOTED`, `auditPaths` as `AUDIT_PATHS`, `workstreams` as `WORKSTREAMS`.
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=plan --fid={FID}
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-6. Find the parent design (`**Parent design:**` link, else this feature's design or draft), `**Workstreams:**` and every `docs/audits/{YYYYMM}/*.md` path in the prompt or description.
-   <!-- bkit:tracker true start -->
-   Pass `--description-file` only when `ISSUE_ID` is non-empty.
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. <!-- bkit:tracker true start -->
+   **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
    <!-- bkit:tracker true end -->
+4. Enter the worktree and check `pwd`:
    ```bash
-   "{BKIT}" fids design --fid={FID} --month={YYYYMM} --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --description-file="{SESSION_DIR}/issue-description.md"<!-- bkit:tracker true end -->
-   ```
-   Hold `auditPaths` as `AUDIT_PATHS`, `workstreams` as `WORKSTREAMS`. Route:
-   - **If** exit 0 → hold `parentFid` as `PARENT_FID`, `parentMonth` as `PARENT_YYYYMM`, `parentPath` as `PARENT_PATH`, `parentPromoted` as `PARENT_PROMOTED`.
-   - **If** exit 1 → leave `PARENT_FID` empty.
-   - **Else** → **Failure Path**.
-7. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Compute the phase transition — `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
+   cd "{WORKTREE_PATH}"
+   pwd
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-   <!-- bkit:tracker true end -->
-8. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Comment:
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --workflow=plan --workflow-heading --step-number=1 --step-title="Start Workflow" --owner-repo={OWNER_REPO} --tree=dev --line="Parent design: {None|[{PARENT_FILE}](https://github.com/{OWNER_REPO}/blob/dev/{PARENT_PATH})}" --line="Audit reports: {None|[{AUDIT_FILE}](https://github.com/{OWNER_REPO}/blob/dev/{AUDIT_PATH})}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" steps done --workflow=plan --step=plan-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    ```
-   `{PARENT_FILE}` and `{AUDIT_FILE}` = path basenames. **If** `PARENT_PROMOTED` = false → append `(unpromoted draft)`. `Audit reports`: one comma-separated link per `AUDIT_PATHS` entry.
-   <!-- bkit:tracker true end -->
 
 ### 🔒 Gate 1 — Start Workflow
 
@@ -225,6 +186,7 @@ description: "Plan Feature — Autonomous plan generation"
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Issue comment attempted when applicable
 - [ ] Issue resolved
+- [ ] Worktree ready and run opened
 - [ ] Parent FID extraction attempted
 - [ ] Audit report paths extracted
 
@@ -236,49 +198,9 @@ description: "Plan Feature — Autonomous plan generation"
 
 ---
 
-## 🤖 Step 2 — Worktree Setup
-
-1. Commit any uncommitted changes before new worktree branch — NEVER push:
-   ```bash
-   "{BKIT}" ledgers commit --root="{REPO_ROOT}" --only-if-dirty-tracked --scope=core --mode=commit --month={YYYYMM} --fid={FID} --message="chore({FID}): pre-worktree uncommitted changes bkit [skip ci]"
-   ```
-   **If** primary checkout dirty / unpushed → not blocker; NEVER stash or clean it, and do not route to **Failure Path** → create `feat/{FID}` branch off `origin/dev` instead (never `main` / current branch).
-2. Create / resume worktree, or adopt current branch in place:
-   ```bash
-   "{BKIT}" worktrees setup --workflow=plan --fid={FID} --month={YYYYMM} --detect
-   ```
-   Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `logDir` as `LOG_DIR`, `sentinel` as `SENTINEL`, `baseSha` as `BASE_SHA` (empty when null).
-   Route:
-   - **If** exit 0 → sub-step 3.
-   - **If** exit 3 → run the rebase block below; **If** it exits 0 → re-run sub-step 2, **Else** → **Failure Path**.
-   - **Else** → **Failure Path**.
-   ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
-   ```
-3. Enter the worktree, open the run and record the runtime:
-   **Language-server lookups:** Before switching:
-
-   ```bash
-   "{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-   ```
-
-   Route:
-   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-   - **Else** → leave the project unchanged.
-     - Explain `reason` or unverified isolation.
-     - Use text search within `searchRoot`.
-
-   ```bash
-   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1
-   "{BKIT}" workflows start --workflow=plan --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}" || exit 1
-   "{BKIT}" runtime row --workflow=plan --base-sha="{BASE_SHA}" --file="{LOG_DIR}/status.jsonl" >/dev/null || exit 2
-   "{BKIT}" runtime assert --file="{LOG_DIR}/status.jsonl" --workflow=plan
-   ```
-
-   Hold `file` as `STATUS`, `run` as `RUN`.
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
+## 🤖 Step 2 — Prepare Input
 
-4. Write the input file — session prompt, issue text, parent design, audit reports:
+1. Write the input file — session prompt, issue text, parent design, audit reports:
    - **If** `PARENT_FID` empty → drop `--design`.
    - **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
    <!-- bkit:tracker true start -->
@@ -287,15 +209,14 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" workflows input --workflow=plan --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json"<!-- bkit:tracker true end --> --design="{PARENT_PATH}" --audit="<path>" || exit 1
    ```
-5. Finish:
+2. Finish:
    ```bash
-   "{BKIT}" steps done --file="{STATUS}" --workflow=plan --step=plan-start-workflow --commit=none >/dev/null || exit 1
-   "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --link-ref=dev
+   "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-prepare-input --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md --message="chore({FID}): prepare-input" --number=2 --post --title="Prepare Input" --link-ref=dev
    ```
 
-### 🔒 Gate 2 — Worktree Setup
+### 🔒 Gate 2 — Prepare Input
 
-- [ ] Worktree ready
+- [ ] Input file written (`workflows input`)
 - [ ] Parent design and audit reports appended
 - [ ] Mechanical checks passed (`steps finish`)
 

### .bkit/core/workflows/bkit-ship.md
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index c6d439d33..0f6da28d7 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -45,11 +45,11 @@ description: "Ship Feature — Autonomous merge and archive"
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
-- **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
+- **Resume:** Step 1's `workflows start` prints `resume`, where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → after Step 2, unless Step 1 or 2 routed elsewhere, continue at Step `resume.number`. For `resume.number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
-- **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` in `bkit workflows start`; Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `route` = `stop` and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Status branch:** From Step 1 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 1 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 <!-- bkit:tracker github start -->
@@ -75,8 +75,8 @@ description: "Ship Feature — Autonomous merge and archive"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
-- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `LABELS` plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+- **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
@@ -152,118 +152,51 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ## 🤖 Step 1 — Start Workflow
 
-1. Resolve repo and branch:
+1. Resolve the binary and the session folder:
    ```bash
-   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+   "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
    ```
-   Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as initial `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`.
-   **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-ship] {BKIT_ADVISORY}`.
-   <!-- bkit:tracker true start -->
-   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
-   <!-- bkit:tracker true end -->
-2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
+   Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
    ```bash
-   "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
+   "{BKIT}" workflows start --workflow=ship<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
    ```
+   A re-run below appends its flags to this command and keeps those added before it.
    <!-- bkit:tracker true start -->
-   **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+   **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
    <!-- bkit:tracker true end -->
-   Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
-   <!-- bkit:tracker false start -->
-   Log `Tracker not wired — proceeding without issue ID.`
-   <!-- bkit:tracker false end -->
+   Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
    <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
-   ```bash
-   "{BKIT}" fids parse --branch="feat/{FID}"
-   ```
-   Route:
-   - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
-   - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
-   - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-   <!-- bkit:tracker true end -->
-3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
-   ```bash
-   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
-   ```
-   Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
-   <!-- bkit:tracker true end -->
-   <!-- bkit:tracker false start -->
-   No tracker wired → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
-   <!-- bkit:tracker false end -->
-4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
-   <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → drop `--title-file`.
+   Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
    <!-- bkit:tracker true end -->
-   ```bash
-   "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"<!-- bkit:tracker true end --> --workflow=ship
-   ```
+   Hold `bookRoot` as `BOOK_ROOT`, `runtimeWorktrees` as `RUNTIME_WORKTREES`, `shipBranch` as `SHIP_BRANCH`.
+   Update `BRANCH` = `SHIP_BRANCH`, and carry `SHIP_BRANCH` to every later step.
+   **If** `branchWarning` non-null → emit it → continue.
+   **If** `route` = `stop` and `noIssueWarning` non-null → line 1 of the final message = `noIssueWarning`.
+   Emit each `advisories` line.
    Route:
-   - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
-   - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
-   - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
-   - **Else** → **Failure Path**.
-5. Detect the runtime:
-   ```bash
-   "{BKIT}" runtime detect --fid="{FID}"
-   ```
-   Hold `runtimeWorktrees` as `RUNTIME_WORKTREES`.
-6. Acquire concurrency lock:
-   ```bash
-   "{BKIT}" locks acquire --kind=workflow --workflow=ship --fid="{FID}"
-   ```
-   Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
-7. Resolve `SHIP_BRANCH`, then create or resume the worktree, or adopt it in place (no rebase — Path A). This runs straight after the lock, so every later failure has a book to keep its record in. `--branch` = the branch the session prompt names, dropped when it names none:
-   <!-- bkit:tracker true start -->
-   **If** `ISSUE_ID` empty → drop `--issue`.
+   - **If** `route` = `go` → next sub-step.
+   - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+   - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+   - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+3. <!-- bkit:tracker true start -->
+   **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
    <!-- bkit:tracker true end -->
+4. Enter the worktree and check `pwd`:
    ```bash
-   "{BKIT}" worktrees setup --workflow=ship --fid="{FID}" --month="{YYYYMM}" --detect --branch="{PROMPT_BRANCH}"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}"<!-- bkit:tracker true end -->
-   ```
-   Route:
-   - **If** exit 0 → hold `worktreePath` as `WORKTREE_PATH` and `branch` as `SHIP_BRANCH`.
-     - **If** `branchWarning` non-null → emit it → continue.
-   - **If** exit 7 (a ship of `dev` or `main`) → print the engine's refusal as the final message → release the lock → **STOP**; never the **Failure Path**.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
-     ```bash
-     "{BKIT}" locks release --kind=workflow --workflow=ship --fid="{FID}" --month="{YYYYMM}" --token="{LOCK_TOKEN}" >/dev/null
-     ```
-   - **Else** → **Failure Path**.
-8. Enter the worktree and find where the run books:
-   ```bash
-   cd "{WORKTREE_PATH}" || exit 1
-   "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
+   cd "{WORKTREE_PATH}"
+   pwd
    ```
-   Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime:
+5. **Language-server lookups:** Route on the printed `languageServer`:
+   - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+   - **Else** → leave the project unchanged.
+     - Explain `languageServer.reason` or unverified isolation.
+     - Use text search within `languageServer.searchRoot`.
+6. Record the step:
    ```bash
-   "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
-   "{BKIT}" runtime row --workflow=ship --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --workflow=ship --file="{STATUS}" >/dev/null
-   ```
-   Hold `run` as `RUN`.
-   Update `BRANCH` = `SHIP_BRANCH`, and carry `SHIP_BRANCH` to every later step.
-9. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Compute the label transition and board move. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per current `LABELS` entry:
-   ```bash
-   "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`. Null → hold `--label` snapshot as `LABELS`.
-   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
-   <!-- bkit:tracker true end -->
-10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
-    ```bash
-    mkdir -p "{OUTBOX}" || exit 1
-    "{BKIT}" repo preflight --owner-repo="{OWNER_REPO}"
-    ```
-11. <!-- bkit:tracker true start -->
-    **Skip if** `ISSUE_ID` empty. Post the step comment:
-    ```bash
-    "{BKIT}" issues comment --post --file="{STATUS}" --issue="{ISSUE_ID}" --workflow=ship --workflow-heading --step-number=1 --step-title="Start Workflow" --owner-repo="{OWNER_REPO}" --tree="{BRANCH}"
-    ```
-    <!-- bkit:tracker true end -->
 
 ### 🔒 Gate 1 — Start Workflow
 
@@ -285,20 +218,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ---
 
-## 🤖 Step 2 — Verify PR (Worktree Setup + Regression Guard)
-
-**Language-server lookups:** Before switching:
-
-```bash
-"{BKIT}" worktrees serena-check --target="{WORKTREE_PATH}"
-```
-
-Route:
-
-- **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
-- **Else** → leave the project unchanged.
-  - Explain `reason` or unverified isolation.
-  - Use text search within `searchRoot`.
+## 🤖 Step 2 — Verify PR
 
 1. Write the input file — session prompt, issue text, plan (when present):
    <!-- bkit:tracker true start -->
@@ -393,15 +313,14 @@ Route:
    - **Else** (the rollup is unreadable) → **Failure Path**.
 6. Finish (bookkeeping to `$BOOK_ROOT`, no branch commit):
    ```bash
-   "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
+   "{BKIT}" steps finish --workflow=ship --step=ship-verify-pr --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --verdict=PASS --commit=none --number=2 --post --title="Verify PR" --tree="{BRANCH}"
    ```
 7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
 ```bash
-"{BKIT}" steps gate --file="{STATUS}" --workflow=ship --step=ship-worktree-setup --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md"
+"{BKIT}" steps gate --file="{STATUS}" --workflow=ship --step=ship-verify-pr --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md"
 ```
 
 - [ ] Mechanical checks passed (`steps gate`, `steps finish`)
@@ -461,7 +380,7 @@ Route:
 ### 🔒 Gate 3 — Base Check
 
 ```bash
-"{BKIT}" steps gate --workflow=ship --step=ship-regression-guard --file="{STATUS}" --progress-number=3 --placeholder=BASE_PATH={BASE_PATH}
+"{BKIT}" steps gate --workflow=ship --step=ship-verify-pr --file="{STATUS}" --progress-number=3 --placeholder=BASE_PATH={BASE_PATH}
 ```
 
 - [ ] Ancestor verdict determined
@@ -950,7 +869,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.

### .bkit/core/engine/audits/workflows/question-option-format.test.ts
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index 3df868688..f5985126b 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -24,6 +24,8 @@ import * as path from "node:path";
 
 import { describe, expect, it } from "vitest";
 
+import { startRepo } from "../../../../../vitest.workflows-start-fixture";
+import { git } from "../../../../../vitest.workflows-fixture";
 import { runCommand } from "../../commands/lib";
 import { COMMANDS } from "../../commands/registry";
 
@@ -706,11 +708,30 @@ describe("question option format: the build Decision Pause in the shared shape",
   });
 });
 
+/** The question `workflows start` asks for `prompt` in a fresh repo. */
+async function startAsks(
+  phase: string,
+  prompt: string,
+  kind: string,
+  prepare: (repo: ReturnType<typeof startRepo>) => void = () => {},
+): Promise<string> {
+  const repo = startRepo();
+  prepare(repo);
+  const result = await repo.session(phase, prompt).start();
+  expect(result.code, result.err).toBe(0);
+  expect(result.json).toMatchObject({ route: "ask", askKind: kind });
+  return String(result.json.question);
+}
+
+const branchAsk = () =>
+  startAsks("debug", "/bkit-debug #101 feat/101-one feat/101-two", "branch-select", (repo) => {
+    repo.branch("feat/101-one");
+    repo.branch("feat/101-two");
+  });
+
 describe("question option format: the debug questions in the shared shape", () => {
   const loop = () => numberedStep(section(workflow("bkit-debug"), /Loop Question/), 3);
-  const step1 = () => section(workflow("bkit-debug"), /Step 1 — Start Workflow/);
-  const step2 = () => section(workflow("bkit-debug"), /Step 2 — Worktree Setup/);
-  const branchQuestion = () => bulletFrom(step1(), /Q1 — Branch/, 0) || step1();
+  const step2 = () => section(workflow("bkit-debug"), /Step 2 — Prepare Input/);
 
   /** The `show` lines `decisions counts --loop=` prints for a soak loop with the given attempt. */
   const loopShow = async (attempt: number) => {
@@ -756,8 +777,8 @@ describe("question option format: the debug questions in the shared shape", () =
     expect(stuck).toContain("**Q1 — Soak:** The fix attempts are used up.");
   });
 
-  it("bkit-debug: the branch check asks a formatted question", () => {
-    const text = step1();
+  it("bkit-debug: the branch check asks a formatted question", async () => {
+    const text = await branchAsk();
     expect(text).toContain("**Q1 — Branch:**");
     expect(text, "the branch route is still a bare STOP").not.toMatch(
       /Exit 3 or 8 → \*\*STOP\*\* with the missing or ambiguous branch/,
@@ -774,10 +795,10 @@ describe("question option format: the debug questions in the shared shape", () =
     expect(text).toContain("owner-pause --field=reason=decision");
   });
 
-  it("bkit-debug: the branch check and CI-run question show a Default if unanswered line", () => {
+  it("bkit-debug: the branch check and CI-run question show a Default if unanswered line", async () => {
     const fallback =
       "Default if unanswered: the run waits for you; the run stops when nobody can be asked";
-    expect(step1()).toContain(fallback);
+    expect(await branchAsk()).toContain(fallback);
     expect(step2()).toContain(fallback);
   });
 
@@ -799,15 +820,15 @@ describe("question option format: the debug questions in the shared shape", () =
     );
   });
 
-  it("bkit-debug: every question message ends with the reply line its point uses", () => {
-    const step1Text = step1();
-    expect(step1Text).toContain(
+  it("bkit-debug: every question message ends with the reply line its point uses", async () => {
+    const branchQuestion = await branchAsk();
+    expect(branchQuestion).toContain(
       'Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.',
     );
     expect(step2()).toContain(
       'Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.',
     );
-    expect(branchQuestion()).not.toContain('or "yes" to take every recommendation');
+    expect(branchQuestion).not.toContain('or "yes" to take every recommendation');
     expect(step2()).not.toContain('or "yes" to take every recommendation');
     expect(loop()).toContain(
       'Reply with a letter per question, or "yes" to take every recommendation.',
@@ -994,7 +1015,7 @@ describe("question option format: tool-first presentation, fallback and overflow
       {
         label: "bkit-debug Step 2 CI run",
         text: bulletFrom(
-          section(workflow("bkit-debug"), /Step 2 — Worktree Setup/),
+          section(workflow("bkit-debug"), /Step 2 — Prepare Input/),
           /\*\*If\*\* exit 8 or 82/,
           3,
         ),
@@ -1074,29 +1095,26 @@ describe("question option format: tool-first presentation, fallback and overflow
 });
 
 describe("question option format: the Step 1 issue-and-branch stops in the shared shape", () => {
-  const step1 = (name: string) => section(workflow(name), /Step 1/);
   const SLUG_WORKFLOWS = ["bkit-design", "bkit-plan", "bkit-build", "bkit-ship"];
   const BARE_NUMBER_WORKFLOWS = ["bkit-build", "bkit-ship"];
+  const phaseOf = (name: string) => name.replace(/^bkit-/, "");
+  const issueAsk = (name: string) =>
+    startAsks(phaseOf(name), `/${name} #101 #102`, "issue-ambiguous");
 
-  it("every workflow's Step 1 ambiguous-issue stop asks a formatted question", () => {
+  it("every workflow's Step 1 ambiguous-issue stop asks a formatted question", async () => {
     for (const name of PHASE_WORKFLOWS) {
-      const text = step1(name);
+      const text = await issueAsk(name);
       expect(text, `${name}: no Q1 — Issue question`).toContain("**Q1 — Issue:**");
-      expect(text, `${name}: no Use {issue} option`).toContain(
-        "Use {issue} — the run works on {issue}",
-      );
+      expect(text, `${name}: no Use {issue} option`).toContain("Use #101 — the run works on #101");
       expect(text, `${name}: no Stop option`).toContain(
         "Stop — nothing changes; the run can be started again",
       );
-      expect(text, `${name}: the exit 8 route is still a bare STOP`).not.toMatch(
-        /exit 8 → \*\*STOP\*\*; tell the user the prompt names more than one issue/,
-      );
     }
-  });
+  }, 300_000);
 
-  it("every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line", () => {
+  it("every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line", async () => {
     for (const name of PHASE_WORKFLOWS) {
-      const text = step1(name);
+      const text = await issueAsk(name);
       expect(text, `${name}: no Recommended: none`).toContain(
         "Recommended: none — only you know which issue you meant",
       );
@@ -1104,35 +1122,31 @@ describe("question option format: the Step 1 issue-and-branch stops in the share
         "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
       );
     }
-  });
+  }, 300_000);
 
-  it("every workflow's Step 1 slug and bare-number stops show the Action needed line", () => {
+  it("every workflow's Step 1 slug and bare-number stops show the Action needed line", async () => {
     for (const name of SLUG_WORKFLOWS) {
-      const text = step1(name);
-      expect(text, `${name}: no slug Action needed line`).toContain(
-        '**Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue".',
-      );
-      expect(text, `${name}: the exit 3 route is still a bare STOP`).not.toContain(
-        "tell the user to rename `BRANCH`",
+      const text = await startAsks(phaseOf(name), `/${name}`, "branch-rename", (repo) => {
+        git(repo.cwd, "checkout", "-q", "-b", "feat/Bad_Slug");
+      });
+      expect(text, `${name}: no slug Action needed line`).toBe(
+        '**Action needed — Branch name:** rename feat/Bad_Slug to feat/{lowercase-slug}, or name an issue. Then say "continue".',
       );
     }
     for (const name of BARE_NUMBER_WORKFLOWS) {
-      const text = step1(name);
-      expect(text, `${name}: no bare-number Action needed line`).toContain(
-        '**Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue".',
-      );
-      expect(text, `${name}: the exit 9 route is still a bare STOP`).not.toContain(
-        "the prompt holds only a bare number and to name the issue",
+      const text = await startAsks(phaseOf(name), `/${name} 101`, "issue-reference");
+      expect(text, `${name}: no bare-number Action needed line`).toBe(
+        '**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say "continue".',
       );
     }
-  });
+  }, 300_000);
 
-  it("the Step 1 issue question re-runs fids parse on the owner's answer file", () => {
+  it("the Step 1 issue question re-runs workflows start on the owner's answer file", () => {
     for (const name of PHASE_WORKFLOWS) {
-      const text = step1(name);
+      const text = section(workflow(name), /Step 1/);
       expect(text, `${name}: no owner-answer.md write`).toContain("{SESSION_DIR}/owner-answer.md");
-      expect(text, `${name}: no fids parse re-run on the answer file`).toContain(
-        'fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"',
+      expect(text, `${name}: the reply is not passed back`).toContain(
+        '--answer-file="{SESSION_DIR}/owner-answer.md"',
       );
     }
   });
@@ -1492,3 +1506,65 @@ describe("question option format: Decision order and settled questions in writer
     }
   });
 });
+
+describe("question option format: the Step 1 questions workflows start prints", () => {
+  type Session = ReturnType<ReturnType<typeof startRepo>["session"]>;
+
+  /** The `question` of a first `workflows start` call, which must stop to ask. */
+  async function asked(session: Session, kind: string): Promise<string> {
+    const result = await session.start();
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({ route: "ask", askKind: kind });
+    return String(result.json.question);
+  }
+
+  /** The shared `Q1` layout: title, lettered options with effects, recommendation, default. */
+  function layoutProblems(question: string, title: string): string[] {
+    const wanted = [
+      new RegExp(`^\\*\\*Q1 — ${title}:\\*\\* \\S`, "m"),
+      /^A\) /m,
+      /^B\) /m,
+      /^Recommended: none — \S/m,
+      /^Default if unanswered: \S/m,
+      /^Reply with a letter per question/m,
+    ];
+    return [
+      ...wanted.filter((form) => !form.test(question)).map((form) => `${title}: no ${form}`),
+      ...optionLineViolations(title, question),
+    ];
+  }
+
+  it("workflows start formats every Step 1 ask question and Action needed prompt in the shared shape", async () => {
+    const named = startRepo();
+    const issue = await asked(named.session("design", "/bkit-design #101 #102"), "issue-ambiguous");
+    expect(layoutProblems(issue, "Issue")).toEqual([]);
+
+    const branches = startRepo();
+    branches.branch("feat/101-one");
+    branches.branch("feat/101-two");
+    const branch = await asked(
+      branches.session("debug", "/bkit-debug #101 feat/101-one feat/101-two"),
+      "branch-select",
+    );
+    expect(layoutProblems(branch, "Branch")).toEqual([]);
+
+    const bare = startRepo();
+    const reference = await asked(bare.session("plan", "/bkit-plan 101"), "issue-reference");
+    expect(reference).toMatch(/^\*\*Action needed — Issue reference:\*\* \S/m);
+    expect(optionLineBlocks(reference)).toEqual([]);
+
+    const slug = startRepo();
+    git(slug.cwd, "checkout", "-q", "-b", "feat/Bad_Slug");
+    const rename = await asked(slug.session("build", "/bkit-build"), "branch-rename");
+    expect(rename).toMatch(/^\*\*Action needed — Branch name:\*\* \S/m);
+    expect(optionLineBlocks(rename)).toEqual([]);
+
+    for (const name of PHASE_WORKFLOWS) {
+      const text = section(workflow(name), /Step 1/);
+      expect(text, `${name}: no workflows start`).toContain('"{BKIT}" workflows start');
+      expect(text, `${name}: the reply is not passed back`).toContain(
+        '--answer-file="{SESSION_DIR}/owner-answer.md"',
+      );
+    }
+  });
+});

