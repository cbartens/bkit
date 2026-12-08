diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 11e68f656..4f4fd0ddb 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -300,7 +300,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    ```
    Hold `worktreePath` as `WORKTREE_PATH`, `{OUTBOX_ROOT}/{FID}` as `OUTBOX`, `branch` as `BRANCH`, `sentinel` as `SENTINEL`, `logDir` as `LOG_DIR`, `startSha` as `START_SHA`; `{BASE_FLAG}` = `--base={startSha}` when `startSha` is present, else empty; `{NOLEAK_BASE}` = `--base={startSha}` when `startSha` is present, else `--base=origin/dev` (the no-leak scan measures everything the push publishes, including unpushed local `dev` commits).
    Route:
-   - **If** exit 0 → `cd "{WORKTREE_PATH}"` → verify with `pwd` → sub-step 2.
+   - **If** exit 0 → prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.
    - **If** exit 3 → resolve the rebase:
      ```bash
      cd "{WORKTREE_PATH}" && "{BKIT}" branches rebase --sentinel="{SENTINEL}" --log-file="{LOG_DIR}/rebase-resolve-log.md" --file="{LOG_DIR}/status.jsonl"
@@ -310,7 +310,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    - **Else** → **Failure Path**.
 2. Open the run inside the worktree:
    ```bash
-   mkdir -p "{OUTBOX}" || exit 1
+   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
diff --git a/.bkit/core/engine/install/modules/antigravity.test.ts b/.bkit/core/engine/install/modules/antigravity.test.ts
index f6f236fbd..52bedf2a9 100644
--- a/.bkit/core/engine/install/modules/antigravity.test.ts
+++ b/.bkit/core/engine/install/modules/antigravity.test.ts
@@ -107,6 +107,53 @@ describe("applyAntigravityWorkflowSkill", () => {
     expect(codexOut).not.toContain("spawn_agent");
     expect(codexOut).not.toContain("**Subagent spawns:**");
   });
+
+  it("deduplicates the Antigravity redirect and strips repeated CRLF blank lines in applyCodexSkill", () => {
+    const autoRedirect =
+      "> **Antigravity host:** This file is the Codex CLI skill (`.agents/skills/bkit-auto/SKILL.md`). In Google Antigravity, read and follow `.agents/plugins/bkit/skills/bkit-auto/SKILL.md` instead.";
+    const buildRedirect =
+      "> **Antigravity host:** This file is the Codex CLI skill (`.agents/skills/bkit-build/SKILL.md`). In Google Antigravity, read and follow `.agents/plugins/bkit/skills/bkit-build/SKILL.md` instead.";
+
+    const bareFresh = applyCodexSkill("\r\n\r\n\r\n# Bare\r\n", "bkit-auto", DEFAULT_ISSUE_TRACKER);
+    expect(bareFresh.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
+    expect(bareFresh).toContain(`---\n\n${autoRedirect}\n\n# Bare\r\n`);
+    expect(bareFresh).not.toContain(`${autoRedirect}\n\n\r\n`);
+
+    const bareGuarded = applyCodexSkill(
+      `\r\n\r\n${autoRedirect}\r\n\r\n# Bare\r\n`,
+      "bkit-auto",
+      DEFAULT_ISSUE_TRACKER,
+    );
+    expect(bareGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
+    expect(bareGuarded).toContain(`---\n\n${autoRedirect}\r\n\r\n# Bare\r\n`);
+    expect(bareGuarded).not.toContain("---\n\n\r\n");
+
+    const fmFresh = applyCodexSkill(
+      '---\r\ndescription: "Build Feature"\r\n---\r\n\r\n\r\n# Build\r\n',
+      "bkit-build",
+      DEFAULT_ISSUE_TRACKER,
+    );
+    expect(fmFresh.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
+    expect(fmFresh).toContain(`---\n\n${buildRedirect}\n\n# Build\r\n`);
+    expect(fmFresh).not.toContain(`${buildRedirect}\n\n\r\n`);
+
+    const fmGuarded = applyCodexSkill(
+      `---\r\nname: bkit-build\r\ndescription: "Build Feature (Codex)"\r\n---\r\n\r\n\r\n${buildRedirect}\r\n\r\n# Build\r\n`,
+      "bkit-build",
+      DEFAULT_ISSUE_TRACKER,
+    );
+    expect(fmGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
+    expect(fmGuarded).toContain(`---\n\n${buildRedirect}\r\n\r\n# Build\r\n`);
+    expect(fmGuarded).not.toContain("---\n\n\r\n");
+
+    const lfGuarded = applyCodexSkill(
+      `---\nname: bkit-build\ndescription: "Build Feature (Codex)"\n---\n\n\n${buildRedirect}\n\n# Build\n`,
+      "bkit-build",
+      DEFAULT_ISSUE_TRACKER,
+    );
+    expect(lfGuarded.match(/> \*\*Antigravity host:\*\*/g)).toHaveLength(1);
+    expect(lfGuarded).toContain(`---\n\n${buildRedirect}\n\n# Build\n`);
+  });
 });
 
 describe("renderAntigravityAgentsSkills", () => {
diff --git a/.bkit/core/engine/install/modules/codex.ts b/.bkit/core/engine/install/modules/codex.ts
index 67755ed23..974366dd1 100644
--- a/.bkit/core/engine/install/modules/codex.ts
+++ b/.bkit/core/engine/install/modules/codex.ts
@@ -45,14 +45,17 @@ export function applyCodexSkill(
   if (!fmMatch) {
     const rawDesc = `bkit ${skillName} workflow`;
     const desc = rawDesc.endsWith(" (Codex)") ? rawDesc : `${rawDesc} (Codex)`;
-    const bareBody = applyCodexToolRewrites(resolved).replace(/^\r?\n+/, "");
+    const bareBody = applyCodexToolRewrites(resolved).replace(/^(?:\r?\n)+/, "");
     const guardedBare = bareBody.startsWith("> **Antigravity host:**")
       ? bareBody
       : `${redirect}\n\n${bareBody}`;
     return `---\nname: ${skillName}\ndescription: ${desc}\n---\n\n${guardedBare}`;
   }
   const fmBlock = fmMatch[2];
-  const rawBody = applyCodexToolRewrites(resolved.slice(fmMatch[0].length)).replace(/^\r?\n+/, "");
+  const rawBody = applyCodexToolRewrites(resolved.slice(fmMatch[0].length)).replace(
+    /^(?:\r?\n)+/,
+    "",
+  );
   const body = rawBody.startsWith("> **Antigravity host:**")
     ? rawBody
     : `${redirect}\n\n${rawBody}`;
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 8250d3613..b5dfd1c40 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -1018,6 +1018,44 @@ describe("applyAntigravityToolRewrites", () => {
     expect(autoOut).not.toContain("Orchestrator exits and the dispatched skill owns the session");
     expect(autoOut).toMatch(/in[- ]session/i);
   });
+
+  it("rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start", () => {
+    const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
+    const rawDebug = fs.readFileSync(path.join(workflowsDir, "bkit-debug.md"), "utf-8");
+    const debugOut = applyAntigravityToolRewrites(
+      substituteWorkflow(rawDebug, DEFAULT_ISSUE_TRACKER).output,
+    );
+
+    const step2Parts = debugOut.split("## 🤖 Step 2 — Worktree Setup\n");
+    expect(step2Parts).toHaveLength(2);
+    const step2 = step2Parts[1].split("\n## 🤖 Step 3 — Run Tests")[0];
+
+    expect(debugOut).not.toContain("verify with `pwd`");
+    expect(debugOut).not.toContain("verify with pwd");
+    const exit0Route = step2.split("Route:\n")[1].split("\n   - **If** exit 3 →")[0];
+    expect(exit0Route).not.toContain('→ `cd "{WORKTREE_PATH}"` →');
+    expect(exit0Route).toMatch(/run_command/);
+    expect(exit0Route).toContain('cd "{WORKTREE_PATH}" &&');
+    expect(exit0Route).toContain("sub-step 2");
+
+    expect(step2).not.toMatch(/^[ \t]*mkdir -p "\{OUTBOX\}" \|\| exit 1$/m);
+    expect(step2).toContain(
+      '   cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1\n   "{BKIT}" workflows start --workflow=debug',
+    );
+    expect(applyAntigravityToolRewrites(debugOut)).toBe(debugOut);
+
+    for (const wf of ["bkit-build.md", "bkit-design.md", "bkit-plan.md"]) {
+      const raw = fs.readFileSync(path.join(workflowsDir, wf), "utf-8");
+      const out = applyAntigravityToolRewrites(
+        substituteWorkflow(raw, DEFAULT_ISSUE_TRACKER).output,
+      );
+      expect(out, wf).toMatch(
+        /cd "\{WORKTREE_PATH\}" && mkdir -p "\{OUTBOX\}" \|\| exit [12]\n[ \t]*"\{BKIT\}" workflows start/,
+      );
+      expect(out, wf).not.toContain('cd "{WORKTREE_PATH}" && cd "{WORKTREE_PATH}" &&');
+      expect(applyAntigravityToolRewrites(out), wf).toBe(out);
+    }
+  });
 });
 
 describe("applyAntigravitySkill", () => {
diff --git a/.bkit/core/engine/render/hosts.ts b/.bkit/core/engine/render/hosts.ts
index 11b113534..0c5a7920b 100644
--- a/.bkit/core/engine/render/hosts.ts
+++ b/.bkit/core/engine/render/hosts.ts
@@ -578,8 +578,9 @@ const ANTIGRAVITY_SUBAGENT_PROTOCOL =
  *   in-session via `read_file` / `view_file`.
  * - Resolves `**Subagent:** @name` and actionable retry `invoke \`@bkit-...\`` references to
  *   `<agentsDir>/<name>.md`. Does NOT rewrite body prose or gate-checklist `@agent` refs.
- * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines, and
- *   `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to fresh-shell `run_command` guidance.
+ * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines,
+ *   `bkit-debug` Step 2, and `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to
+ *   fresh-shell `run_command` guidance.
  * - Injects `ANTIGRAVITY_SUBAGENT_PROTOCOL` into workflows that spawn subagents.
  */
 export function applyAntigravityToolRewrites(
@@ -630,6 +631,14 @@ export function applyAntigravityToolRewrites(
     /Switch into the working directory with `cd "(\{[A-Z_]+\})"`, check it with `pwd`, and use it for every file operation that follows\./g,
     'Your working directory is `$1`: resolve every file path against `$1`, and prefix every `run_command` call with `cd "$1" && ...` (`run_command` does not persist `cd` across calls).',
   );
+  result = result.replace(
+    /→ `cd "\{WORKTREE_PATH\}"` → verify with `pwd` → sub-step 2\./g,
+    '→ prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.',
+  );
+  result = result.replace(
+    /^([ \t]*)(mkdir -p "\{OUTBOX\}" \|\| exit [12]\r?\n[ \t]*"\{BKIT\}" workflows start)/gm,
+    '$1cd "{WORKTREE_PATH}" && $2',
+  );
   result = result.replace(
     /^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")/gm,
     '$1cd "{WORKTREE_PATH}" && $2',
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8799e9fb1..fefb142d9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1795686794647,"kind":"friction","key":"build-optional-skill-installer-scope","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"permission-prompt","description":"The build skills helper attempted an optional Node.js skill installation beyond its report-only assignment. Automatic approval declined the installer. The manager confirmed using the installed skills.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795931718350,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795931718350}
diff --git a/dist/install/modules/codex.js b/dist/install/modules/codex.js
index 43acf7294..2601b72a3 100644
--- a/dist/install/modules/codex.js
+++ b/dist/install/modules/codex.js
@@ -32,14 +32,14 @@ export function applyCodexSkill(content, skillName, issueTracker) {
     if (!fmMatch) {
         const rawDesc = `bkit ${skillName} workflow`;
         const desc = rawDesc.endsWith(" (Codex)") ? rawDesc : `${rawDesc} (Codex)`;
-        const bareBody = applyCodexToolRewrites(resolved).replace(/^\r?\n+/, "");
+        const bareBody = applyCodexToolRewrites(resolved).replace(/^(?:\r?\n)+/, "");
         const guardedBare = bareBody.startsWith("> **Antigravity host:**")
             ? bareBody
             : `${redirect}\n\n${bareBody}`;
         return `---\nname: ${skillName}\ndescription: ${desc}\n---\n\n${guardedBare}`;
     }
     const fmBlock = fmMatch[2];
-    const rawBody = applyCodexToolRewrites(resolved.slice(fmMatch[0].length)).replace(/^\r?\n+/, "");
+    const rawBody = applyCodexToolRewrites(resolved.slice(fmMatch[0].length)).replace(/^(?:\r?\n)+/, "");
     const body = rawBody.startsWith("> **Antigravity host:**")
         ? rawBody
         : `${redirect}\n\n${rawBody}`;
diff --git a/dist/render/hosts.js b/dist/render/hosts.js
index 8b51d9394..cf1dc2132 100644
--- a/dist/render/hosts.js
+++ b/dist/render/hosts.js
@@ -516,8 +516,9 @@ const ANTIGRAVITY_SUBAGENT_PROTOCOL = '- **Subagent spawns:** Spawn every subage
  *   in-session via `read_file` / `view_file`.
  * - Resolves `**Subagent:** @name` and actionable retry `invoke \`@bkit-...\`` references to
  *   `<agentsDir>/<name>.md`. Does NOT rewrite body prose or gate-checklist `@agent` refs.
- * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines, and
- *   `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to fresh-shell `run_command` guidance.
+ * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines,
+ *   `bkit-debug` Step 2, and `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to
+ *   fresh-shell `run_command` guidance.
  * - Injects `ANTIGRAVITY_SUBAGENT_PROTOCOL` into workflows that spawn subagents.
  */
 export function applyAntigravityToolRewrites(content, agentsDir = ANTIGRAVITY_AGENTS_DIR) {
@@ -535,6 +536,8 @@ export function applyAntigravityToolRewrites(content, agentsDir = ANTIGRAVITY_AG
     result = result.replace(/Invoke using `@name`/g, `Invoke \`${agentsDir}/name.md\` using \`invoke_subagent\` (\`TypeName: "self"\`, \`Workspace: "inherit"\`)`);
     result = result.replace(/cwd persists across subsequent Bash calls\. \*\*If\*\* steps ever find `pwd` != `\{WORKTREE_PATH\}` → \*\*Failure Path\*\*/g, '`run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**');
     result = result.replace(/Switch into the working directory with `cd "(\{[A-Z_]+\})"`, check it with `pwd`, and use it for every file operation that follows\./g, 'Your working directory is `$1`: resolve every file path against `$1`, and prefix every `run_command` call with `cd "$1" && ...` (`run_command` does not persist `cd` across calls).');
+    result = result.replace(/→ `cd "\{WORKTREE_PATH\}"` → verify with `pwd` → sub-step 2\./g, '→ prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.');
+    result = result.replace(/^([ \t]*)(mkdir -p "\{OUTBOX\}" \|\| exit [12]\r?\n[ \t]*"\{BKIT\}" workflows start)/gm, '$1cd "{WORKTREE_PATH}" && $2');
     result = result.replace(/^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")/gm, '$1cd "{WORKTREE_PATH}" && $2');
     if (hasAgentTool && !result.includes("- **Subagent spawns:**")) {
         result = result.replace(/^(- \*\*No improv:\*\*[^\r\n]*\r?\n)/m, `$1${ANTIGRAVITY_SUBAGENT_PROTOCOL}`);
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 27939dfcf..022da3c18 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -631,3 +631,5 @@
 {"schema":3,"ts":1795605698370,"firstTs":1795605698370,"updates":1,"kind":"deferral","key":"1056-finish-derived-artifact-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1499","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1056-finish-derived-artifact"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Equivalent local artifact paths stop a completed test round.","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1499: Equivalent local artifact paths stop a completed test round.. Done when: Local test completion accepts equivalent resolved paths to its recorded capture while still refusing a different file. The new literal `allArtifacts.includes(round.artifact)` check rejects `logs/local-round-1.md` when the completion names `./logs/local-round-1.md`, although `artifactProblem` resolves both to the same file and the status gate normalizes artifact paths. Preserve the existing required-presence check and artifact recording. This follows the plan's normal-caller preservation requirement and `docs/architecture.md` package ownership for CLI validation.","source":".bkit/core/engine/commands/workflow/steps.ts:1499","status":"OPEN"}
 {"schema":3,"ts":1795691467134,"firstTs":1795691467134,"updates":1,"kind":"deferral","key":"1038-gate-only-loop-question-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","8c228c0e6ff55a2c9d7e3d77df2cec57a9504d35",".bkit/core/engine/commands/workflow/decisions.ts#counts"],"type":"issue","category":"ux","severity":"LOW","reason":"low-severity","summary":"The red-gate-only loop question still asks about another fix round or deciding nonexistent items.","description":"During independent review of #1038, a probe of the built CLI with a holistic gate failure and zero item questions displayed “another fix round?” above a Try again option that correctly promises a gate rerun. With Stop recommended the question can refer to “the items below”. The wording predates #1038. The options and recorded routes work, so the manager accepted the low-severity wording follow-up for the v6.4 filing batch.","remediation":"Describe the gate retry or handover in the question when there are zero items, and cover the Try again and Stop recommendations with display tests.","source":".bkit/core/engine/commands/workflow/decisions.ts#counts","status":"OPEN"}
 {"schema":3,"ts":1795693182071,"firstTs":1795693182071,"updates":1,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case.","remediation":"Decide whether to persist the borrowed tests' caller, outstanding action and terminal return, or retain the historical Step 7 fallback. Cover an unfinished rewrite, completed bookkeeping, opt-out, ordinary Step 7 and a superseding decision before changing scheduling.","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"OPEN"}
+{"schema":3,"ts":1795929238968,"firstTs":1795929238968,"updates":1,"kind":"deferral","key":"1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-723","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1119-fix-antigravity-skill"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty frontmatter `description:` / `description: \"\"` bypasses the `??` fallback in `applyAntigravitySkill` and `applyCodexSkill`, emitting malformed leading-space `\" (Antigravity)\"` and `\" (Codex)\"` descriptions","description":"LOW build challenge finding at .bkit/core/engine/render/hosts.ts:723: Empty frontmatter `description:` / `description: \"\"` bypasses the `??` fallback in `applyAntigravitySkill` and `applyCodexSkill`, emitting malformed leading-space `\" (Antigravity)\"` and `\" (Codex)\"` descriptions. Done when: `applyAntigravitySkill` (`.bkit/core/engine/render/hosts.ts:723`) and `applyCodexSkill` (`.bkit/core/engine/install/modules/codex.ts:60`) fall back to `bkit ${skillName} workflow` whenever the trimmed, unquoted frontmatter `description` is empty before appending the host suffix (per `.bkit/providers.md` § Codex CLI and § Antigravity), `dist/` is rebuilt, and `pnpm bkit:test:file .bkit/core/engine/install/modules/antigravity.test.ts` exits 0.","source":".bkit/core/engine/render/hosts.ts:723","status":"OPEN"}
+{"schema":3,"ts":1795929238970,"firstTs":1795929238970,"updates":1,"kind":"deferral","key":"1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-618","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1119-fix-antigravity-skill"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`applyAntigravityToolRewrites` leaves `launch @bkit-build-challenge-2 only` unrewritten on the `CHALLENGE_SIZE = small` path in `bkit-build`","description":"LOW build challenge finding at .bkit/core/engine/render/hosts.ts:618: `applyAntigravityToolRewrites` leaves `launch @bkit-build-challenge-2 only` unrewritten on the `CHALLENGE_SIZE = small` path in `bkit-build`. Done when: `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` rewrites actionable `launch @bkit-*` directives to `${agentsDir}/$1.md` without altering gate checklists and stays idempotent (per `.bkit/providers.md` § Subagent invocation), `dist/render/hosts.js` and `.agents/plugins/bkit/skills/bkit-build/SKILL.md` are regenerated, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts` exits 0.","source":".bkit/core/engine/render/hosts.ts:618","status":"OPEN"}
