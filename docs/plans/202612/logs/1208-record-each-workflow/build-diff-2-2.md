diff --git a/DETAILS.md b/DETAILS.md
index 5f57fe313..7269e988f 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -354,9 +354,9 @@ flowchart LR
     n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|450| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 25e3c0839..ac345020c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -133,9 +133,9 @@ flowchart LR
     n_bkit_core_engine_shared["shared<br/>267 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>181 symbols · 4 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|452| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|450| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -351,7 +351,7 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>51 symbols · 1 files"]
     end
   end
-  nscripts_harvest["scripts/harvest<br/>173 symbols · 2 files"]
+  nscripts_harvest["scripts/harvest<br/>180 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|129| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
@@ -516,7 +516,6 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|8| n_bkit_core_engine_shared_package_json
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_commands_workflow_worktrees
@@ -588,6 +587,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
@@ -892,7 +892,7 @@ flowchart LR
   linkStyle 168 stroke:#59636eb3,stroke-width:3px
   linkStyle 169 stroke:#59636eb3,stroke-width:3px
   linkStyle 170 stroke:#59636eb3,stroke-width:3px
-  linkStyle 171 stroke:#59636eb3,stroke-width:3px
+  linkStyle 171 stroke:#59636e80,stroke-width:2px
   linkStyle 172 stroke:#59636e80,stroke-width:2px
   linkStyle 173 stroke:#59636e80,stroke-width:2px
   linkStyle 174 stroke:#59636e80,stroke-width:2px
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d8d53e10f..8efe38986 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -198,3 +198,5 @@
 {"schema":3,"ts":1796601328005,"firstTs":1796601328005,"updates":1,"kind":"knowledge","key":"live-host-deny-checks-need-hook-free-config-and-stdin-prompt","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":[".bkit/core/.bkit/providers.md"],"summary":"A live host-deny check proves nothing unless the scratch repo loads no hook, and `claude -p --allowedTools \"Bash\" \"<prompt>\"` swallows the prompt","description":"Checking that Claude Code or OpenCode refuses a hard-deny command on its own needs a scratch repo outside the bkit checkout whose rendered config carries no hook. A copied `.claude/settings.json` still holds the `hooks` key and `.opencode/opencode.json` still holds the `plugin` list, and user-level Claude settings can add hooks. Separately, `--allowedTools` takes a variadic list, so a prompt passed after it is read as a tool name and the run exits with 'Input must be provided either through stdin or as a prompt argument'.","rootCause":"Rendered host config bundles hooks or plugins with the deny rows, and the Claude CLI parses `--allowedTools <tools...>` greedily.","remediation":"In the scratch copy run `jq 'del(.hooks)'` on .claude/settings.json and `jq 'del(.plugin)'` on .opencode/opencode.json, run Claude with `--setting-sources project`, and pipe the prompt on stdin (`echo \"<prompt>\" | claude -p ... --allowedTools \"Bash\" --output-format stream-json --verbose`). Create the bare origin with `git clone --bare` instead of a push, because the bkit guard refuses a push to a default branch even to a local folder.","status":"ACTIVE"}
 {"schema":3,"ts":1796862711986,"firstTs":1796862711986,"updates":1,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Use null for unavailable labels and omit fallback label writes. Retain a replacement computed from a successful read when its subsequent write fails. Keep an empty array distinct from unknown labels.","status":"ACTIVE"}
 {"schema":3,"ts":1796887684470,"firstTs":1796862711986,"updates":2,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-5"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/.bkit/workflows.md"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Print labels: null whenever the engine read fails, with add/remove. The fallback makes one MCP read and writes labels read plus add minus remove, else the Step 1 --label snapshot plus add minus remove, else add alone (owner decision 1135-unknown-labels-write-rule-adds-only). Do not omit label writes. Keep an empty array distinct from unknown labels."}
+{"schema":3,"ts":1797056240409,"firstTs":1797056240409,"updates":1,"kind":"knowledge","key":"gitignore-harvest-line-also-ignores-scripts-harvest","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-opus-5-5"},"references":[".gitignore","scripts/harvest/fixtures/","scripts/harvest/fixture-report.mjs"],"summary":"The .gitignore line harvest/ also ignores scripts/harvest/, so new files there are silently left out of git status and commits.","description":"A new file under scripts/harvest/ (the five-host fixture home and its five-hosts-stats.md snapshot) does not show in git status, because the unanchored harvest/ pattern matches any folder named harvest. Separately, running an old bkit-harvest.mjs copy with its path as a node -e argument makes its main guard fire, because process.argv[1] then equals the script path.","rootCause":"The ignore pattern harvest/ is unanchored; the harvest's main guard compares process.argv[1] with its own path.","remediation":"Force-add new files under scripts/harvest/ with git add -f and list them in the step log. Pass an old harvest copy's path to node -e through an environment variable, not argv."}
+{"schema":3,"ts":1797056929538,"firstTs":1797056929538,"updates":1,"kind":"knowledge","key":"harvest-repo-cache-makes-fixture-report-depend-on-test-order","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":["scripts/harvest/bkit-harvest.mjs","scripts/harvest/bkit-harvest.test.mjs","scripts/harvest/fixture-report.mjs"],"summary":"A fixture report built with the shared bkit-harvest.mjs import in bkit-harvest.test.mjs names repos that earlier tests resolved, so it differs from a report built in a fresh process.","description":"bkit-harvest.mjs keeps a module-level repoCache, and buildLookup names every repo in it. Earlier tests in bkit-harvest.test.mjs resolve acme/widget, so the five-host fixture's Antigravity report shows widget#657 where the committed snapshot shows the fingerprint fp:76ac15c8df95.","rootCause":"repoCache in scripts/harvest/bkit-harvest.mjs is module state shared by every test in the file.","remediation":"Build a fixture report that is compared byte for byte from a fresh module instance: await import(`./bkit-harvest.mjs?<unique-tag>`)."}
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index e5d6dd0ba..1f341c61a 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -17,8 +17,10 @@ import { test as nodeTest } from "node:test";
 import fs from "node:fs";
 import os from "node:os";
 import path from "node:path";
-import { pathToFileURL } from "node:url";
-import { zstdCompressSync } from "node:zlib";
+import { fileURLToPath, pathToFileURL } from "node:url";
+import { zstdCompressSync, zstdDecompressSync } from "node:zlib";
+import * as harvestModule from "./bkit-harvest.mjs";
+import { fixtureReport, FIXTURE_PLATFORMS, reportsByPlatform } from "./fixture-report.mjs";
 import {
   activeSpans,
   activityIndex,
@@ -3593,5 +3595,218 @@ await test("the harvest lists an Antigravity subagent and a Cursor CLI subagent
   assert.ok(rows.some((r) => r.key === "cursor:cli-root" && r.agents.byAgent.explore?.n === 1));
 }, { needsSqlite: true });
 
+// The five-host fixture home and its pre-move report -------------------------------------------
+
+const FIXTURE_HOME = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures", "five-hosts");
+const FIXTURE_SNAPSHOT = path.join(path.dirname(FIXTURE_HOME), "five-hosts-stats.md");
+
+/** Every file under `dir`, recursively. */
+const filesUnder = (dir) =>
+  fs.existsSync(dir)
+    ? fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, String(f))).filter((f) => fs.statSync(f).isFile())
+    : [];
+
+/** The lines of `a` not in `b`, as a multiset difference. */
+function linesOnlyIn(a, b) {
+  const left = new Map();
+  for (const l of b.split("\n")) left.set(l, (left.get(l) ?? 0) + 1);
+  const out = [];
+  for (const l of a.split("\n")) {
+    const n = left.get(l) ?? 0;
+    if (n > 0) left.set(l, n - 1);
+    else out.push(l);
+  }
+  return out;
+}
+
+/** The `N` of a report's `Generated ... from N chats` line. */
+const chatsIn = (report) => Number(/ from (\d+) chats /.exec(report)?.[1] ?? NaN);
+
+await test("harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes", async () => {
+  assert.ok(fs.existsSync(FIXTURE_HOME), `the fixture home ${path.relative(process.cwd(), FIXTURE_HOME)} exists`);
+  assert.ok(fs.existsSync(FIXTURE_SNAPSHOT), `the snapshot ${path.relative(process.cwd(), FIXTURE_SNAPSHOT)} exists`);
+  const snapshotText = fs.readFileSync(FIXTURE_SNAPSHOT, "utf8");
+  assert.ok(!snapshotText.includes(os.homedir()), "the snapshot holds no real home path");
+  const before = reportsByPlatform(snapshotText);
+  const now = reportsByPlatform(await fixtureReport(harvestModule, FIXTURE_HOME));
+  assert.deepEqual([...before.keys()], FIXTURE_PLATFORMS, "the snapshot holds one report per host");
+  assert.deepEqual([...now.keys()], FIXTURE_PLATFORMS);
+  for (const p of FIXTURE_PLATFORMS) assert.ok(chatsIn(before.get(p)) >= 1, `the fixture home holds a ${p} chat`);
+
+  const diff = (p) =>
+    `${p} report differs from the snapshot:\n- ${linesOnlyIn(before.get(p), now.get(p)).join("\n- ")}\n+ ${linesOnlyIn(now.get(p), before.get(p)).join("\n+ ")}`;
+
+  // Claude Code: no listed fix touches it.
+  assert.equal(now.get("claude-code"), before.get("claude-code"), diff("claude-code"));
+
+  // Codex: the only listed fix drops the parent history a subagent's file copies; with no such
+  // copy in the fixture the report is unchanged, so a chat or call counted twice shows here.
+  const codexHeads = filesUnder(path.join(FIXTURE_HOME, ".codex"))
+    .filter((f) => /rollout-.*\.jsonl(\.zst)?$/.test(f))
+    .map((f) => {
+      const buf = fs.readFileSync(f);
+      const text = (f.endsWith(".zst") ? zstdDecompressSync(buf) : buf).toString("utf8");
+      return JSON.parse(text.split("\n")[0]);
+    });
+  assert.ok(codexHeads.length >= 3, "the fixture holds a sessions/ rollout, its .jsonl.zst copy and an archived_sessions/ rollout");
+  const copiesParentHistory = codexHeads.some((h) => (h.payload?.subagent_history_start_ordinal ?? 0) > 0);
+  if (!copiesParentHistory) assert.equal(now.get("codex"), before.get("codex"), diff("codex"));
+  else assert.ok(chatsIn(now.get("codex")) === chatsIn(before.get("codex")), `${diff("codex")}\nthe Codex chat count changed`);
+
+  // OpenCode: the only listed fix reads rows still in the database's -wal file.
+  const opencodeWal = filesUnder(path.join(FIXTURE_HOME, ".local", "share", "opencode")).some((f) => f.endsWith("-wal"));
+  if (!opencodeWal) assert.equal(now.get("opencode"), before.get("opencode"), diff("opencode"));
+
+  // Cursor CLI and Antigravity subagents move under the chat that started them: fewer main chats,
+  // never more. The fixture's Antigravity subagent was a main chat before the move.
+  assert.ok(chatsIn(now.get("cursor")) <= chatsIn(before.get("cursor")), diff("cursor"));
+  assert.ok(chatsIn(now.get("antigravity")) < chatsIn(before.get("antigravity")), diff("antigravity"));
+}, { needsSqlite: true });
+
+/**
+ * `report` with each `[from, to]` edit applied: the block of lines `from` must occur exactly once
+ * and is replaced by the lines `to`.
+ */
+function withEdits(report, edits) {
+  let lines = report.split("\n");
+  for (const [from, to] of edits) {
+    const at = [];
+    for (let i = 0; i + from.length <= lines.length; i++) {
+      if (from.every((l, k) => lines[i + k] === l)) at.push(i);
+    }
+    assert.equal(at.length, 1, `the snapshot holds this block exactly once:\n${from.join("\n")}`);
+    lines = [...lines.slice(0, at[0]), ...to, ...lines.slice(at[0] + from.length)];
+  }
+  return lines.join("\n");
+}
+
+/** `report`'s `Generated ... from N chats` line, with N set to `chats`. */
+function generatedLine(report, chats) {
+  const line = report.split("\n").find((l) => l.startsWith("Generated "));
+  return [line, line.replace(/ from \d+ chats /, ` from ${chats} chats `)];
+}
+
+await test("the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold", async () => {
+  const before = reportsByPlatform(fs.readFileSync(FIXTURE_SNAPSHOT, "utf8"));
+  // A fresh module instance: the shared one's repo cache holds the repos earlier tests resolved,
+  // which would name the fixture's repo where the snapshot shows only its fingerprint.
+  const freshHarvest = await import(`./bkit-harvest.mjs?five-host-fold`);
+  const now = reportsByPlatform(await fixtureReport(freshHarvest, FIXTURE_HOME));
+  const edit = (from, to) => [[from], to];
+
+  // The Cursor CLI subagent was a main chat of its own; it now folds into the chat that started it.
+  const [cursorGen, cursorGenNow] = generatedLine(before.get("cursor"), 3);
+  const cursorExpected = withEdits(before.get("cursor"), [
+    edit(cursorGen, [cursorGenNow]),
+    edit("| 2026-W43 (2026-10-19) | - | 4 | 0 | 1 | 0 | 3 | 0.0 | - | - | 0 |", ["| 2026-W43 (2026-10-19) | - | 3 | 0 | 1 | 0 | 2 | 0.0 | - | - | 0 |"]),
+    edit("| cursor | 4 | 0 | 3 | 0.0 | - | - | 4 |", ["| cursor | 3 | 0 | 2 | 0.0 | - | - | 3 |"]),
+    edit("| (not recorded) | - | cursor | 3 | 0 | 3 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |", [
+      "| (not recorded) | - | cursor | 2 | 0 | 3 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |",
+    ]),
+    [
+      ["| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |", "| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |"],
+      ["| 2026-10-23 | (no repo) | - | other | 0.0 | 2 | 1 | 0 | 0 | 0 | 0 |"],
+    ],
+  ]);
+  assert.equal(now.get("cursor"), cursorExpected);
+
+  // The Antigravity subagent was a main chat of its own; it now folds into the debug chat that
+  // started it, so that chat gains its turn, its agent row and its minute.
+  const [agGen, agGenNow] = generatedLine(before.get("antigravity"), 2);
+  const agExpected = withEdits(before.get("antigravity"), [
+    edit(agGen, [agGenNow]),
+    edit("| 2026-W43 (2026-10-19) | - | 3 | 2 | 0 | 0 | 1 | 0.0 | 0.0 | - | 0 |", ["| 2026-W43 (2026-10-19) | - | 2 | 2 | 0 | 0 | 0 | 0.0 | 0.0 | - | 0 |"]),
+    edit("| none | debug | 2 | 0.0 | 0.0 | 0.0 | 88% | 2 | 0 | 100% | 0.0 | 0 |", ["| none | debug | 2 | 0.0 | 0.0 | 0.0 | 88% | 2 | 1 | 100% | 0.0 | 0 |"]),
+    edit("| antigravity | 3 | 2 | 1 | 0.0 | 0.0 | - | 0 |", ["| antigravity | 2 | 2 | 0 | 0.0 | 0.0 | - | 0 |"]),
+    edit("| gemini-3-5-flash | gemini-3.5-flash | antigravity | 2 | 1 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | 9% | 0 |", [
+      "| gemini-3-5-flash | gemini-3.5-flash | antigravity | 1 | 1 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | 9% | 0 |",
+    ]),
+    edit("| main session | 100% | 2 | 3 |", ["| main session | 100% | 2 | 3 |", "| bkit-debug-x | 0% | 1 | 1 |"]),
+    edit("| main session (workflow runs) | 2 | 0.01 | 88% | 2 | 5 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.5 | 0.0 |", [
+      "| main session (workflow runs) | 2 | 0.01 | 88% | 2 | 5 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.5 | 0.0 |",
+      "| bkit-debug-x | 1 | 0.00 | 9% | 1 | 0 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |",
+    ]),
+    edit("| (no repo)#657 | - | - | 1 | 0.0 | 9% | 0 | - | - | - | - | - | - | - | 0 | - |", ["| (no repo)#657 | - | - | 1 | 0.0 | 9% | 1 | - | - | - | - | - | - | - | 0 | - |"]),
+    [
+      ["| 2026-10-19 | (no repo) | (no repo)#657 | workflow | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |", "| 2026-10-19 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |"],
+      ["| 2026-10-19 | (no repo) | (no repo)#657 | workflow | 0.0 | 2 | 1 | 0 | 0 | 0 | 1 |"],
+    ],
+  ]);
+  assert.equal(now.get("antigravity"), agExpected);
+}, { needsSqlite: true });
+
+await test("the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent", async () => {
+  const h = fs.mkdtempSync(path.join(tmp, "codex-copies-home-"));
+  const sessions = path.join(h, ".codex", "sessions", "2026", "10", "19");
+  const archived = path.join(h, ".codex", "archived_sessions");
+  fs.mkdirSync(sessions, { recursive: true });
+  fs.mkdirSync(archived, { recursive: true });
+  const ev = (min, type, payload) => line({ timestamp: at(min), type, payload });
+  const call = (min, total, input) =>
+    ev(min, "event_msg", {
+      type: "token_count",
+      info: {
+        total_token_usage: { total_tokens: total },
+        last_token_usage: { input_tokens: input, cached_input_tokens: 0, output_tokens: 10, total_tokens: input + 10 },
+      },
+    });
+  const main = [
+    ev(0, "session_meta", { id: "codex-main", cwd: repoDir, cli_version: "0.146.0", source: "cli" }),
+    ev(0, "turn_context", { turn_id: "t1", cwd: repoDir, model: "gpt-5.5-codex", effort: "high" }),
+    ev(1, "event_msg", { type: "user_message", message: "$bkit-build 652" }),
+    call(2, 1000, 1000),
+    call(3, 2500, 1500),
+  ].join("");
+  const sub = [
+    ev(2, "session_meta", {
+      id: "codex-sub",
+      cwd: repoDir,
+      cli_version: "0.146.0",
+      source: { subagent: { thread_spawn: { parent_thread_id: "codex-main", depth: 1, agent_role: "explorer" } } },
+    }),
+    ev(2, "turn_context", { turn_id: "t1", cwd: repoDir, model: "gpt-5.5-codex-mini", effort: "low" }),
+    call(3, 400, 400),
+  ].join("");
+  const archivedOnly = [
+    ev(30, "session_meta", { id: "codex-archived", cwd: repoDir, cli_version: "0.146.0", source: "cli" }),
+    ev(30, "turn_context", { turn_id: "t1", cwd: repoDir, model: "gpt-5.5-codex", effort: "medium" }),
+    call(31, 700, 700),
+  ].join("");
+  // Each chat in sessions/, as a .jsonl.zst copy beside it and again in archived_sessions/.
+  for (const [name, text] of [
+    ["rollout-2026-10-19T01-00-00-codex-main.jsonl", main],
+    ["rollout-2026-10-19T01-02-00-codex-sub.jsonl", sub],
+  ]) {
+    fs.writeFileSync(path.join(sessions, name), text);
+    fs.writeFileSync(path.join(sessions, `${name}.zst`), zstdCompressSync(Buffer.from(text)));
+    fs.writeFileSync(path.join(archived, name), text);
+    fs.writeFileSync(path.join(archived, `${name}.zst`), zstdCompressSync(Buffer.from(text)));
+  }
+  fs.writeFileSync(
+    path.join(archived, "rollout-2026-10-19T01-30-00-codex-archived.jsonl.zst"),
+    zstdCompressSync(Buffer.from(archivedOnly)),
+  );
+  age(path.join(h, ".codex"));
+
+  const file = path.join(tmp, "codex-copies.jsonl");
+  const res = await scan({ hosts: hostsFor(h, ["codex"]), statsFile: file, settleHours: 24 });
+  assert.equal(res.byPlatform.codex.error, null);
+  assert.equal(res.byPlatform.codex.found, 2, "two chats: the subagent and every copy fold into them");
+  const rows = readLedger(file).filter((r) => r.kind === "chat");
+  assert.deepEqual(rows.map((r) => r.key).sort(), ["codex:codex-archived", "codex:codex-main"]);
+  const mainRow = rows.find((r) => r.key === "codex:codex-main");
+  assert.equal(mainRow.usage.main.turns, 2, "each main-chat call once");
+  assert.equal(mainRow.usage.total.turns, 3, "the subagent's one call once");
+  assert.equal(mainRow.usage.total.tokens.read, 2900);
+  assert.equal(mainRow.agents.total.n, 1, "one subagent, not one per copy");
+  assert.equal(mainRow.agents.byAgent.explorer.n, 1);
+  assert.equal(mainRow.session.prompts, 1);
+  assert.deepEqual(validateTotals(mainRow), { ok: true });
+  const archivedRow = rows.find((r) => r.key === "codex:codex-archived");
+  assert.equal(archivedRow.usage.total.turns, 1);
+  assert.equal(archivedRow.agents.total.n, 0);
+  assert.deepEqual(validateTotals(archivedRow), { ok: true });
+});
+
 fs.rmSync(tmp, { recursive: true, force: true });
 endRoot();
diff --git a/scripts/harvest/fixture-report.mjs b/scripts/harvest/fixture-report.mjs
new file mode 100644
index 000000000..d90eba6f2
--- /dev/null
+++ b/scripts/harvest/fixture-report.mjs
@@ -0,0 +1,88 @@
+// bkit's own checkout only; never shipped. Test helper for bkit-harvest.test.mjs.
+/**
+ * fixture-report.mjs — the harvest's `harvest/stats.md` for a fixture home, one report per host,
+ * built the same way from any version of `bkit-harvest.mjs`. `fixtures/five-hosts-stats.md` is
+ * this function's output for `fixtures/five-hosts/` with the harvest as it stood before the move
+ * onto `shared/chats.ts`; the test builds it again with the current harvest and compares.
+ *
+ * Build the snapshot from an older harvest copy:
+ *   git show <commit>:scripts/harvest/bkit-harvest.mjs > <scratch>/old-harvest.mjs
+ *   node -e 'const h = await import("<scratch>/old-harvest.mjs");
+ *     const { fixtureReport } = await import("./scripts/harvest/fixture-report.mjs");
+ *     process.stdout.write(await fixtureReport(h, "scripts/harvest/fixtures/five-hosts"))' \
+ *     > scripts/harvest/fixtures/five-hosts-stats.md
+ *
+ * The report is fixed for a given home: the home is copied to a temp folder with every file's
+ * time set to FIXTURE_NOW minus three days, and the scan and report run at FIXTURE_NOW. The engine's
+ * workflow-row section of `harvest/stats.md` is left out: a fixture home holds no ledger rows.
+ */
+
+import fs from "node:fs";
+import os from "node:os";
+import path from "node:path";
+
+/** The time the fixture report is built at; fixture chats must start before it. */
+export const FIXTURE_NOW = Date.parse("2026-10-26T00:00:00Z");
+
+/** The hosts, in the order their reports appear. */
+export const FIXTURE_PLATFORMS = ["claude-code", "codex", "opencode", "cursor", "antigravity"];
+
+/** The line that opens each host's report in the snapshot. */
+export const platformMarker = (platform) => `<!-- platform: ${platform} -->`;
+
+const DAY = 24 * 60 * 60 * 1000;
+
+function setTimes(dir, when) {
+  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
+    const p = path.join(dir, e.name);
+    if (e.isDirectory()) setTimes(p, when);
+    fs.utimesSync(p, when, when);
+  }
+}
+
+/**
+ * @param {{scan: Function, hostsFor: Function, readLedger: Function, buildLookup: Function,
+ *   renderReport: Function, runCheck: Function, renderRunCheck: Function}} harvest
+ *   a `bkit-harvest.mjs` module
+ * @param {string} home  the fixture home folder
+ * @returns {Promise<string>} each host's report under its platformMarker() line
+ */
+export async function fixtureReport(harvest, home, now = FIXTURE_NOW) {
+  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-harvest-fixture-"));
+  try {
+    const copy = path.join(tmp, "home");
+    fs.cpSync(home, copy, { recursive: true });
+    const when = new Date(now - 3 * DAY);
+    setTimes(copy, when);
+    const out = [];
+    for (const platform of FIXTURE_PLATFORMS) {
+      const statsFile = path.join(tmp, `${platform}.jsonl`);
+      const hosts = harvest.hostsFor(copy, [platform]);
+      await harvest.scan({ hosts, statsFile, settleHours: 24, now, log: () => {} });
+      const rows = harvest.readLedger(statsFile);
+      const names = await harvest.buildLookup(hosts, rows);
+      out.push(
+        platformMarker(platform),
+        harvest.renderReport(rows, names, now, new Map()),
+        harvest.renderRunCheck(harvest.runCheck(rows), names),
+      );
+    }
+    return `${out.join("\n")}\n`;
+  } finally {
+    fs.rmSync(tmp, { recursive: true, force: true });
+  }
+}
+
+/** A fixtureReport() text → platform → that host's report. */
+export function reportsByPlatform(text) {
+  const byPlatform = new Map();
+  let current = null;
+  for (const line of text.split("\n")) {
+    const m = /^<!-- platform: ([\w-]+) -->$/.exec(line);
+    if (m) {
+      current = m[1];
+      byPlatform.set(current, []);
+    } else if (current) byPlatform.get(current).push(line);
+  }
+  return new Map([...byPlatform].map(([p, lines]) => [p, lines.join("\n")]));
+}
diff --git a/scripts/harvest/fixtures/five-hosts-stats.md b/scripts/harvest/fixtures/five-hosts-stats.md
new file mode 100644
index 000000000..ce646c8d6
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts-stats.md
@@ -0,0 +1,694 @@
+<!-- platform: claude-code -->
+# Harvest stats
+
+Generated 2026-10-26 00:00 UTC from 1 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.
+
+- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
+- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
+- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
+- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
+- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.
+
+## Week by week
+
+| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | 1 | 1 | 0 | 0 | 0 | 0.0 | 0.0 | - | 1 |
+
+### Workflow runs by week
+
+Each cell: runs · median tokens read, M.
+
+| Week | plan |
+| --- | --- |
+| 2026-W43 (2026-10-19) | 1 · 0.0 |
+
+### Tokens by type, by week
+
+All chats with token counts. M = millions of tokens.
+
+| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 100% | 100% | 0.0 |
+
+## By bkit version
+
+Workflow runs only. The version is the one installed in the chat's repo when the chat started.
+
+| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| none | plan | 1 | 0.0 | 0.0 | 0.0 | 100% | 3 | 1 | 67% | 1.0 | 0 |
+
+## By platform
+
+The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.
+
+| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| claude-code | 1 | 1 | 0 | 0.0 | 0.0 | 2.1.0 | 0 |
+
+## By model
+
+Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.
+
+| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| claude-opus-5-5 | claude-opus-5-5 | claude-code | 1 | 1 | 2 | 0.0 | 67% | 0.0 | 0.0 | 0.0 | 100% | 0 |
+| claude-sonnet-5-5 | claude-sonnet-5-5 | claude-code | 1 | 1 | 1 | 0.0 | 33% | 0.0 | 0.0 | 0.0 | 100% | 0 |
+
+### Models by week
+
+Tokens read, M, for the six models that read the most.
+
+| Week | claude-opus-5-5 | claude-sonnet-5-5 |
+| --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 |
+
+## Where workflow tokens go
+
+Workflow runs, all weeks, summed per agent type.
+
+### plan (1 runs)
+
+| Agent | Share | Agents | Turns |
+| --- | --- | --- | --- |
+| main session | 67% | 1 | 2 |
+| bkit-plan-generate | 33% | 1 | 1 |
+
+## Agents
+
+Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.
+
+| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| main session (workflow runs) | 1 | 0.00 | 100% | 2 | 3 | 0 | 0 | - | 0 / 0 | 1 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
+| bkit-plan-generate | 1 | 0.00 | 100% | 1 | 2 | 0 | 0 | - | 0 / 0 | 0 | 1.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
+
+## By feature
+
+One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.
+
+| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| (no repo)#650 | - | - | 1 | 0.0 | 100% | 6 | - | - | - | - | - | - | - | 0 | - |
+
+## Workflow runs, from the run logs
+
+Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.
+
+_none yet_
+
+### Tokens and owner waits per run
+
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+
+_none yet_
+
+### Build verify loop
+
+**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.
+
+_none yet_
+
+### Plan shape
+
+Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.
+
+_none yet_
+
+### Minutes per step
+
+A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.
+
+## Recent bkit chats and their links
+
+**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.
+
+| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#650 | workflow | plan | none | 0.0 | - | - | - | - |
+
+## Biggest chats, last 4 weeks
+
+| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#650 | workflow | 0.0 | 3 | 1 | 3 | 1 | 1 | 1 |
+
+## Run check
+
+Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.
+
+_none yet_
+
+<!-- platform: codex -->
+# Harvest stats
+
+Generated 2026-10-26 00:00 UTC from 2 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.
+
+- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
+- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
+- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
+- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
+- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.
+
+## Week by week
+
+| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | 2 | 0 | 1 | 0 | 1 | 0.0 | - | - | 1 |
+
+### Workflow runs by week
+
+Each cell: runs · median tokens read, M.
+
+| Week |
+| --- |
+| 2026-W43 (2026-10-19) |
+
+### Tokens by type, by week
+
+All chats with token counts. M = millions of tokens.
+
+| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 77% | - | 0.0 |
+
+## By bkit version
+
+Workflow runs only. The version is the one installed in the chat's repo when the chat started.
+
+_none yet_
+
+## By platform
+
+The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.
+
+| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| codex | 2 | 0 | 1 | 0.0 | - | 0.146.0 | 0 |
+
+## By model
+
+Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.
+
+| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| gpt-5-5-codex | gpt-5.5-codex | codex | 2 | 0 | 3 | 0.0 | 92% | 0.0 | 0.0 | 0.0 | 84% | 0 |
+| gpt-5-5-codex-mini | gpt-5.5-codex-mini | codex | 1 | 0 | 1 | 0.0 | 8% | 0.0 | 0.0 | 0.0 | 0% | 0 |
+
+### Models by week
+
+Tokens read, M, for the six models that read the most.
+
+| Week | gpt-5-5-codex | gpt-5-5-codex-mini |
+| --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 |
+
+## Where workflow tokens go
+
+Workflow runs, all weeks, summed per agent type.
+
+## Agents
+
+Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.
+
+_none yet_
+
+## By feature
+
+One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.
+
+| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| (no repo)#652 | - | - | 1 | 0.0 | 78% | 6 | - | - | - | - | - | - | - | 0 | - |
+
+## Workflow runs, from the run logs
+
+Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.
+
+_none yet_
+
+### Tokens and owner waits per run
+
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+
+_none yet_
+
+### Build verify loop
+
+**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.
+
+_none yet_
+
+### Plan shape
+
+Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.
+
+_none yet_
+
+### Minutes per step
+
+A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.
+
+## Recent bkit chats and their links
+
+**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.
+
+| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#652 | workbench | build | none | 0.0 | - | - | - | - |
+
+## Biggest chats, last 4 weeks
+
+| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#652 | workbench | 0.0 | 3 | 1 | 12 | 1 | 1 | 1 |
+| 2026-10-19 | (no repo) | (no repo)#658 | other | 0.0 | 1 | 0 | 1 | 0 | 0 | 1 |
+
+## Run check
+
+Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.
+
+_none yet_
+
+<!-- platform: opencode -->
+# Harvest stats
+
+Generated 2026-10-26 00:00 UTC from 2 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.
+
+- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
+- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
+- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
+- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
+- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.
+
+## Week by week
+
+| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | (no repo) 5.4.0 | 2 | 1 | 0 | 0 | 1 | 0.0 | 0.0 | - | 1 |
+
+### Workflow runs by week
+
+Each cell: runs · median tokens read, M.
+
+| Week | design |
+| --- | --- |
+| 2026-W43 (2026-10-19) | 1 · 0.0 |
+
+### Tokens by type, by week
+
+All chats with token counts. M = millions of tokens.
+
+| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 72% | 86% | 0.0 |
+
+## By bkit version
+
+Workflow runs only. The version is the one installed in the chat's repo when the chat started.
+
+| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 5.4.0 | design | 1 | 0.0 | 0.0 | 0.0 | 86% | 2 | 1 | 95% | 0.0 | 0 |
+
+## By platform
+
+The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.
+
+| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| opencode | 2 | 1 | 1 | 0.0 | 0.0 | 2.1.2 | 0 |
+
+## By model
+
+Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.
+
+| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| claude-opus-5-5 | anthropic/claude-opus-5.5 | opencode | 2 | 1 | 2 | 0.0 | 96% | 0.0 | 0.0 | 0.0 | 75% | 0 |
+| deepseek-v4-1-flash | deepseek/deepseek-v4.1-flash | opencode | 1 | 1 | 1 | 0.0 | 4% | 0.0 | 0.0 | 0.0 | 0% | 0 |
+
+### Models by week
+
+Tokens read, M, for the six models that read the most.
+
+| Week | claude-opus-5-5 | deepseek-v4-1-flash |
+| --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 |
+
+## Where workflow tokens go
+
+Workflow runs, all weeks, summed per agent type.
+
+### design (1 runs)
+
+| Agent | Share | Agents | Turns |
+| --- | --- | --- | --- |
+| main session | 95% | 1 | 1 |
+| bkit-design-generate | 5% | 1 | 1 |
+
+## Agents
+
+Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.
+
+| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| main session (workflow runs) | 1 | 0.01 | 90% | 1 | 10 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
+| bkit-design-generate | 1 | 0.00 | 0% | 1 | 1 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
+
+## By feature
+
+One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.
+
+| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| (no repo)#653 | - | - | 1 | 0.0 | 86% | 3 | - | - | - | - | - | - | - | 0 | - |
+
+## Workflow runs, from the run logs
+
+Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.
+
+_none yet_
+
+### Tokens and owner waits per run
+
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+
+_none yet_
+
+### Build verify loop
+
+**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.
+
+_none yet_
+
+### Plan shape
+
+Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.
+
+_none yet_
+
+### Minutes per step
+
+A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.
+
+## Recent bkit chats and their links
+
+**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.
+
+| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#653 | workflow | design | 5.4.0 (prompt) | 0.0 | - | - | - | - |
+
+## Biggest chats, last 4 weeks
+
+| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#653 | workflow | 0.0 | 2 | 1 | 10 | 0 | 1 | 1 |
+| 2026-10-19 | (no repo) | (no repo)#654 | other | 0.0 | 1 | 0 | 2 | 1 | 0 | 1 |
+
+## Run check
+
+Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.
+
+_none yet_
+
+<!-- platform: cursor -->
+# Harvest stats
+
+Generated 2026-10-26 00:00 UTC from 4 chats (2026-10-19 to 2026-10-23) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.
+
+- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
+- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
+- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
+- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
+- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.
+
+## Week by week
+
+| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | 4 | 0 | 1 | 0 | 3 | 0.0 | - | - | 0 |
+
+### Workflow runs by week
+
+Each cell: runs · median tokens read, M.
+
+| Week |
+| --- |
+| 2026-W43 (2026-10-19) |
+
+### Tokens by type, by week
+
+All chats with token counts. M = millions of tokens.
+
+| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | - | - | - | - | - | - |
+
+## By bkit version
+
+Workflow runs only. The version is the one installed in the chat's repo when the chat started.
+
+_none yet_
+
+## By platform
+
+The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.
+
+| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| cursor | 4 | 0 | 3 | 0.0 | - | - | 4 |
+
+## By model
+
+Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.
+
+| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| (not recorded) | - | cursor | 3 | 0 | 3 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |
+| claude-opus-5-5 | claude-opus-5-5-high-fast | cursor | 1 | 0 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |
+| composer-2-5 | composer-2.5 | cursor | 1 | 0 | 1 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | - | 0 |
+
+### Models by week
+
+Tokens read, M, for the six models that read the most.
+
+| Week | (not recorded) | claude-opus-5-5 | composer-2-5 |
+| --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | - | - |
+
+## Where workflow tokens go
+
+Workflow runs, all weeks, summed per agent type.
+
+## Agents
+
+Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.
+
+_none yet_
+
+## By feature
+
+One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.
+
+| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| (no repo)#655 | - | - | 1 | - | - | 10 | - | - | - | - | - | - | - | 0 | - |
+
+## Workflow runs, from the run logs
+
+Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.
+
+_none yet_
+
+### Tokens and owner waits per run
+
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+
+_none yet_
+
+### Build verify loop
+
+**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.
+
+_none yet_
+
+### Plan shape
+
+Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.
+
+_none yet_
+
+### Minutes per step
+
+A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.
+
+## Recent bkit chats and their links
+
+**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.
+
+| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#655 | workbench | ship | none | 0.0 | - | - | - | - |
+
+## Biggest chats, last 4 weeks
+
+| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | (no repo) | (no repo)#655 | workbench | 0.0 | 3 | 1 | 0 | 0 | 1 | 1 |
+| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |
+| 2026-10-23 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 0 |
+| 2026-10-23 | (no repo) | (no repo)#656 | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |
+
+## Run check
+
+Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.
+
+_none yet_
+
+<!-- platform: antigravity -->
+# Harvest stats
+
+Generated 2026-10-26 00:00 UTC from 3 chats (2026-10-19 to 2026-10-19) by `scripts/harvest/bkit-harvest.mjs`, across every repo. Each repo's own report is its `.bkit/stats.md` (`bkit stats`). This file is local and gitignored, like all of `harvest/`: it shows the repo names and issue numbers that `harvest/stats.jsonl` stores only as fingerprints.
+
+- A **chat** is one session in one host (Claude Code, Codex, opencode, Cursor, Antigravity) plus all its subagents. **Tokens read** is the context sent on each turn, added up over every turn. Cursor records no token counts: its chats count everywhere except in token medians.
+- **Workflow run**: a `/bkit-*` command ran in the chat. **Workbench**: a workflow chat where non-bkit subagents outnumber bkit ones (reused by hand afterwards); left out of the workflow medians. **bkit agents only**: bkit subagents ran but no `/bkit-*` command. **Other**: no bkit at all; medians use chats of 20 turns or more.
+- **Turns** are model calls. Output tokens are not shown: Claude Code's subagent transcripts record them about 12 times too low. **Written, est.** is the text, thinking and tool input the model wrote, at 4 characters a token.
+- Tokens read come in three types. **Fresh input** was sent without the cache. **Cache written** was sent and stored in the cache. **Cache read** came out of the cache. On a subscription these cost nothing extra, so the report shows tokens, not dollars; the cache-read share says how much of each turn's context the host reused.
+- **Run** rows come from the run logs (`docs/plans/<month>/logs/<feature>/status.jsonl`) of every repo a chat ran in: one row per workflow run, with its steps, verify rounds, challenge findings and plan shape.
+
+## Week by week
+
+| Week | bkit versions in use | Chats | Workflow runs | Workbench | bkit agents only | Other | Tokens read, M | Workflow run median, M | Other median, M | Compactions |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | - | 3 | 2 | 0 | 0 | 1 | 0.0 | 0.0 | - | 0 |
+
+### Workflow runs by week
+
+Each cell: runs · median tokens read, M.
+
+| Week | debug |
+| --- | --- |
+| 2026-W43 (2026-10-19) | 2 · 0.0 |
+
+### Tokens by type, by week
+
+All chats with token counts. M = millions of tokens.
+
+| Week | Tokens read, M | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Workflow runs' cache-read share | Written, est. M |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 | 0.0 | 0.0 | 88% | 88% | 0.0 |
+
+## By bkit version
+
+Workflow runs only. The version is the one installed in the chat's repo when the chat started.
+
+| bkit version | Workflow | Runs | Tokens read median, M | p90, M | Fresh input median, M | Cache-read share | Turns median | Subagents median | Orchestrator share | Compactions per run | Abort handovers |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| none | debug | 2 | 0.0 | 0.0 | 0.0 | 88% | 2 | 0 | 100% | 0.0 | 0 |
+
+## By platform
+
+The host the chat ran in. Each cell in the weekly table: chats · tokens read, M.
+
+| Platform | Chats | Workflow runs | Other | Tokens read, M | Workflow run median, M | Host versions | Chats without token counts |
+| --- | --- | --- | --- | --- | --- | --- | --- |
+| antigravity | 3 | 2 | 1 | 0.0 | 0.0 | - | 0 |
+
+## By model
+
+Every turn counted under the model that answered it, subagents included. One row per model; **As named** lists how each host spells it.
+
+| Model | As named | Platforms | Chats | In workflow runs | Turns | Tokens read, M | Share | Fresh input, M | Cache written, M | Cache read, M | Cache-read share | Written, est. k |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| gemini-3-8-flash-n | gemini-3.8-flash-n | antigravity | 1 | 1 | 2 | 0.0 | 100% | 0.0 | 0.0 | 0.0 | 88% | 0 |
+| gemini-3-5-flash | gemini-3.5-flash | antigravity | 2 | 1 | 2 | 0.0 | 0% | 0.0 | 0.0 | 0.0 | 9% | 0 |
+
+### Models by week
+
+Tokens read, M, for the six models that read the most.
+
+| Week | gemini-3-8-flash-n | gemini-3-5-flash |
+| --- | --- | --- |
+| 2026-W43 (2026-10-19) | 0.0 | 0.0 |
+
+## Where workflow tokens go
+
+Workflow runs, all weeks, summed per agent type.
+
+### debug (2 runs)
+
+| Agent | Share | Agents | Turns |
+| --- | --- | --- | --- |
+| main session | 100% | 2 | 3 |
+
+## Agents
+
+Every bkit agent type across all chats, plus the main session of workflow runs. **Over 120k / 200k**: agents whose largest turn sent at least that much context (from the stored peaks; the lines are this report's choice). **Turn-10 context**: median context an agent sent on its 10th model call (agents with fewer calls left out). **Plan reads**: reads of a plan file, whole / a line range. Tool columns are calls per agent: **grep** = Grep tool + `grep`/`rg`, **sed / cat** = those shell reads, **find / ls** = Glob + those shell lists, **tests** = test-runner commands, **Serena** = Serena MCP calls.
+
+| Agent | Agents | Tokens read per agent, M | Cache-read share | Turns per agent | Peak context, k | Over 120k | Over 200k | Turn-10 context, k | Plan reads | Compactions | Read | Edit | grep | sed / cat | find / ls | tests | Serena |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| main session (workflow runs) | 2 | 0.01 | 88% | 2 | 5 | 0 | 0 | - | 0 / 0 | 0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.5 | 0.0 |
+
+## By feature
+
+One row per issue: every workflow run in its run logs and every chat that ran a `/bkit-*` command for it. **Tasks** come from the plan run. **Code lines** and **test lines** are lines added plus deleted by the build and debug runs' own commits, from git: each run's first to last commit, cut at every dev merge so merged-in work is left out; plans, run logs and ledgers are left out too. **Active minutes**: time inside the issue's chats with no gap over 5 minutes between events; a gap is a human wait or an idle session. **M per 100 lines**: `-` under 100 code and test lines. **Verify FAIL rounds**: build verify rounds that ended `FAIL`. **Debug after ship**: debug runs for the same issue that started after its ship run ended; a debug run filed under another issue is not counted.
+
+| Issue | Feature | Runs | Chats | Tokens read, M | Cache-read share | Chat minutes | Run minutes | Active run minutes | Tasks | Code lines | Test lines | M per task | M per 100 lines | Verify FAIL rounds | Debug after ship |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| fp:76ac15c8df95 | - | - | 1 | 0.0 | 88% | 2 | - | - | - | - | - | - | - | 0 | - |
+| (no repo)#657 | - | - | 1 | 0.0 | 9% | 0 | - | - | - | - | - | - | - | 0 | - |
+
+## Workflow runs, from the run logs
+
+Every run is listed; one whose log changed within the settle window is **open**: counted here, left out of the medians. **Ending**: `done` / `failed` from its last end row; `close-failed` = the work wrote `workflow-done` and only the close after it failed, or its last close found CI never started (a later close that started CI → `done`); with no end row, `decision-pause` when its `build-decision-*.md` is still `Status: OPEN`, else `stopped`; `held` = the last `workflow-done` row says `ending: held` (a local build that published nothing). **Close CI not started**: closes, counted one by one, whose `ciDispatch` found CI never started, by reason.
+
+_none yet_
+
+### Tokens and owner waits per run
+
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+
+_none yet_
+
+### Build verify loop
+
+**Verify rounds**: per group (an old run's: per sub-plan), each round's verdict and failure count (`P` PASS, `C` CONCERNS, `F` FAIL). **Test-order gaps**: per round, in the same order, `no-red`, `late-red` and the like in the round's report (`-` = report not read); a later build of the same feature overwrites the reports, so an earlier build has them only for files last written during that build. **Gaps fixes**: gaps-remediate rounds by strategy. **Findings** are the reconciled challenge's, by severity (critical / high / medium / low), next to the code and test lines the build's own commits changed.
+
+_none yet_
+
+### Plan shape
+
+Measured on the plan the run closed with: its last version, by group; an old-format run's sub-plans when split. **Tests** and **test files** are per task, median / p90 / max, from each task's `TEST FIRST` entries (`-` = a task without that field); **at each count** = `count:tasks`. No limit is applied: the rows keep every task's numbers. **Complexity** (old-format runs) is the check's own verdict; **Check's reason** quotes its `Session Fit Estimate` from the report on this machine.
+
+_none yet_
+
+### Minutes per step
+
+A step's minutes run from the status row before it to its own, so they include waiting. **Active** is the part of that time inside the issue's chats' active spans (no gap over 5 minutes between events); runs with no counted chat have none. Shares and order use active minutes. Steps that ran more than once in a run (task reds, verify rounds) are summed per run first. Open runs are left out.
+
+## Recent bkit chats and their links
+
+**exact**: the chat printed the `parentSha` of these rows (`bkit workflows close`). **time**: rows from the same repo and workflow written during the chat. **issue**: other chats about the same issue. **Outcome** comes from the exact `outcome` row, or from the time-linked one when there is exactly one.
+
+| Started | Repo | Issue | Kind | Workflows | bkit version | Tokens read, M | exact | time | issue | Outcome |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | fp:b9d71e86eeaf | fp:76ac15c8df95 | workflow | debug | none | 0.0 | - | - | - | - |
+| 2026-10-19 | (no repo) | (no repo)#657 | workflow | debug | none | 0.0 | - | - | - | - |
+
+## Biggest chats, last 4 weeks
+
+| Started | Repo | Issue | Kind | Tokens read, M | Turns | Subagents | Peak context, k | Compactions | Tool errors | Human prompts |
+| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
+| 2026-10-19 | fp:b9d71e86eeaf | fp:76ac15c8df95 | workflow | 0.0 | 2 | 0 | 5 | 0 | 1 | 1 |
+| 2026-10-19 | (no repo) | (no repo)#657 | workflow | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |
+| 2026-10-19 | (no repo) | - | other | 0.0 | 1 | 0 | 0 | 0 | 0 | 1 |
+
+## Run check
+
+Every settled workflow run should appear twice: as an `outcome` row its close wrote to the repo's `.bkit/stats.jsonl`, and as a `run` row rebuilt from its run log. **Outcome only**: the run log is gone or was not scanned. **Run only**: the close never wrote its row.
+
+_none yet_
+
diff --git a/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555.jsonl b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555.jsonl
new file mode 100644
index 000000000..0c9bc3821
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555.jsonl
@@ -0,0 +1,8 @@
+{"type":"user","timestamp":"2026-10-19T01:00:00.000Z","cwd":"/work/widget","gitBranch":"feat/650-secret-branch","version":"2.1.0","message":{"role":"user","content":"<command-name>/bkit-plan</command-name>\n<command-args>650</command-args>"}}
+{"type":"user","timestamp":"2026-10-19T01:01:00.000Z","message":{"role":"user","content":"also see #651 please"}}
+{"type":"assistant","timestamp":"2026-10-19T01:02:00.000Z","message":{"id":"m1","model":"claude-opus-5-5","usage":{"input_tokens":10,"cache_creation_input_tokens":0,"cache_read_input_tokens":990,"output_tokens":5},"content":[{"type":"tool_use","id":"t1","name":"Bash","input":{"command":"B=/r/node_modules/.bin/bkit; \"$B\" workflows close --workflow=plan"}}]}}
+{"type":"user","timestamp":"2026-10-19T01:03:00.000Z","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"t1","content":"{\"counterRow\":{\"counterSource\":\"shell-bus\",\"parentSha\":\"d3187b9daa21f7652a4d85f3c89aae040280b72b\"}}"}]}}
+{"type":"assistant","timestamp":"2026-10-19T01:04:00.000Z","message":{"id":"m2","model":"claude-opus-5-5","usage":{"input_tokens":10,"cache_creation_input_tokens":0,"cache_read_input_tokens":2990,"output_tokens":5},"content":[{"type":"tool_use","id":"t2","name":"mcp__github__issue_read","input":{}}]}}
+{"type":"user","timestamp":"2026-10-19T01:05:00.000Z","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"t2","is_error":true,"content":"boom"}]}}
+{"type":"assistant","timestamp":"2026-10-19T01:05:00.000Z","message":{"id":"x1","model":"<synthetic>","content":[{"type":"text","text":"API Error"}]}}
+{"type":"system","subtype":"compact_boundary","timestamp":"2026-10-19T01:06:00.000Z"}
diff --git a/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.jsonl b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.jsonl
new file mode 100644
index 000000000..99626f1da
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.jsonl
@@ -0,0 +1,2 @@
+{"type":"user","timestamp":"2026-10-19T01:02:00.000Z","message":{"role":"user","content":"Plan generate for #650"}}
+{"type":"assistant","timestamp":"2026-10-19T01:03:00.000Z","message":{"id":"s1","model":"claude-sonnet-5-5","usage":{"input_tokens":10,"cache_creation_input_tokens":0,"cache_read_input_tokens":1990,"output_tokens":5},"content":[{"type":"tool_use","id":"u1","name":"Read","input":{"file_path":"/secret/path.md"}}]}}
diff --git a/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.meta.json b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.meta.json
new file mode 100644
index 000000000..64737e7ec
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.claude/projects/-tmp-widget/11111111-2222-3333-4444-555555555555/subagents/agent-a.meta.json
@@ -0,0 +1 @@
+{"agentType":"bkit-plan-generate","description":"secret prompt text"}
\ No newline at end of file
diff --git a/scripts/harvest/fixtures/five-hosts/.codex/archived_sessions/rollout-2026-10-19T02-00-00-0199a1b2-0000-7000-8000-000000000002.jsonl b/scripts/harvest/fixtures/five-hosts/.codex/archived_sessions/rollout-2026-10-19T02-00-00-0199a1b2-0000-7000-8000-000000000002.jsonl
new file mode 100644
index 000000000..b53ab0caf
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.codex/archived_sessions/rollout-2026-10-19T02-00-00-0199a1b2-0000-7000-8000-000000000002.jsonl
@@ -0,0 +1,5 @@
+{"timestamp":"2026-10-19T02:00:00.000Z","type":"session_meta","payload":{"id":"0199a1b2-0000-7000-8000-000000000002","cwd":"/work/widget","originator":"codex_cli_rs","cli_version":"0.146.0","source":"cli"}}
+{"timestamp":"2026-10-19T02:00:00.000Z","type":"turn_context","payload":{"turn_id":"t1","cwd":"/work/widget","model":"gpt-5.5-codex","effort":"medium"}}
+{"timestamp":"2026-10-19T02:01:00.000Z","type":"event_msg","payload":{"type":"user_message","message":"fix #658"}}
+{"timestamp":"2026-10-19T02:02:00.000Z","type":"response_item","payload":{"type":"message","role":"assistant","content":[{"type":"output_text","text":"done"}]}}
+{"timestamp":"2026-10-19T02:02:00.000Z","type":"event_msg","payload":{"type":"token_count","info":{"total_token_usage":{"total_tokens":1210},"last_token_usage":{"input_tokens":1200,"cached_input_tokens":800,"output_tokens":10,"total_tokens":1210}}}}
diff --git a/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl
new file mode 100644
index 000000000..fba081471
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl
@@ -0,0 +1,12 @@
+{"timestamp":"2026-10-19T01:00:00.000Z","type":"session_meta","payload":{"id":"0199a1b2-0000-7000-8000-000000000001","cwd":"/work/widget","originator":"codex_cli_rs","cli_version":"0.146.0","source":"cli"}}
+{"timestamp":"2026-10-19T01:00:00.000Z","type":"turn_context","payload":{"turn_id":"t1","cwd":"/work/widget","model":"gpt-5.5-codex","effort":"high"}}
+{"timestamp":"2026-10-19T01:01:00.000Z","type":"event_msg","payload":{"type":"user_message","message":"$bkit-build 652"}}
+{"timestamp":"2026-10-19T01:01:00.000Z","type":"response_item","payload":{"type":"message","role":"user","content":[{"type":"input_text","text":"<skill>\n<name>bkit-build</name>\n</skill>"}]}}
+{"timestamp":"2026-10-19T01:02:00.000Z","type":"response_item","payload":{"type":"function_call","name":"exec_command","call_id":"c1","arguments":"{\"cmd\":\"pnpm exec bkit workflows close --workflow=build\"}"}}
+{"timestamp":"2026-10-19T01:03:00.000Z","type":"response_item","payload":{"type":"function_call_output","call_id":"c1","output":"Process exited with code 0\nOutput:\nfinalReturn: DONE\nparentSha: 0123456789abcdef0123456789abcdef01234567\n"}}
+{"timestamp":"2026-10-19T01:03:00.000Z","type":"event_msg","payload":{"type":"token_count","info":{"total_token_usage":{"total_tokens":11500},"last_token_usage":{"input_tokens":11000,"cached_input_tokens":9000,"output_tokens":500,"total_tokens":11500}}}}
+{"timestamp":"2026-10-19T01:03:00.000Z","type":"event_msg","payload":{"type":"token_count","info":{"total_token_usage":{"total_tokens":11500},"last_token_usage":{"input_tokens":11000,"cached_input_tokens":9000,"output_tokens":500,"total_tokens":11500}}}}
+{"timestamp":"2026-10-19T01:04:00.000Z","type":"response_item","payload":{"type":"function_call","name":"exec_command","call_id":"c2","arguments":"{\"cmd\":\"pnpm test\"}"}}
+{"timestamp":"2026-10-19T01:05:00.000Z","type":"response_item","payload":{"type":"function_call_output","call_id":"c2","output":"Process exited with code 1\nOutput:\nfail"}}
+{"timestamp":"2026-10-19T01:05:00.000Z","type":"event_msg","payload":{"type":"token_count","info":{"total_token_usage":{"total_tokens":23500},"last_token_usage":{"input_tokens":11500,"cached_input_tokens":10000,"output_tokens":500,"total_tokens":12000}}}}
+{"timestamp":"2026-10-19T01:06:00.000Z","type":"compacted","payload":{"message":"summary of /bkit-build 652","replacement_history":[]}}
diff --git a/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl.zst b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl.zst
new file mode 100644
index 000000000..66fac097a
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-00-00-0199a1b2-0000-7000-8000-000000000001.jsonl.zst differ
diff --git a/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-02-00-child.jsonl b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-02-00-child.jsonl
new file mode 100644
index 000000000..7e1fd66ea
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.codex/sessions/2026/10/19/rollout-2026-10-19T01-02-00-child.jsonl
@@ -0,0 +1,3 @@
+{"timestamp":"2026-10-19T01:02:00.000Z","type":"session_meta","payload":{"id":"child-1","cwd":"/work/widget","cli_version":"0.146.0","source":{"subagent":{"thread_spawn":{"parent_thread_id":"0199a1b2-0000-7000-8000-000000000001","depth":1,"agent_role":"explorer"}}}}}
+{"timestamp":"2026-10-19T01:02:00.000Z","type":"turn_context","payload":{"turn_id":"t1","cwd":"/work/widget","model":"gpt-5.5-codex-mini","effort":"low"}}
+{"timestamp":"2026-10-19T01:03:00.000Z","type":"event_msg","payload":{"type":"token_count","info":{"total_token_usage":{"total_tokens":2000},"last_token_usage":{"input_tokens":2000,"cached_input_tokens":0,"output_tokens":100,"total_tokens":2100}}}}
diff --git a/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-root/store.db b/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-root/store.db
new file mode 100644
index 000000000..9adad7681
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-root/store.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-sub/store.db b/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-sub/store.db
new file mode 100644
index 000000000..aefa7c894
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.cursor/chats/h1/cli-sub/store.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/.cursor/projects/Users-x-widget/agent-transcripts/cur-old/cur-old.jsonl b/scripts/harvest/fixtures/five-hosts/.cursor/projects/Users-x-widget/agent-transcripts/cur-old/cur-old.jsonl
new file mode 100644
index 000000000..2fa1f1670
--- /dev/null
+++ b/scripts/harvest/fixtures/five-hosts/.cursor/projects/Users-x-widget/agent-transcripts/cur-old/cur-old.jsonl
@@ -0,0 +1,3 @@
+{"role":"user","message":{"content":[{"type":"text","text":"<timestamp>…</timestamp>\n<user_query>\nfix #656\n</user_query>"}]}}
+{"role":"assistant","message":{"content":[{"type":"text","text":"on it"},{"type":"tool_use","name":"Shell","input":{"command":"git status"}}]}}
+{"type":"turn_ended","status":"success"}
diff --git a/scripts/harvest/fixtures/five-hosts/.gemini/antigravity-ide/conversations/ag-1.db b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity-ide/conversations/ag-1.db
new file mode 100644
index 000000000..3a2fb2a30
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity-ide/conversations/ag-1.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-child.db b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-child.db
new file mode 100644
index 000000000..8c3f75c0e
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-child.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-spawner.db b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-spawner.db
new file mode 100644
index 000000000..8b44d65f2
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.gemini/antigravity/conversations/ag-spawner.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/.local/share/opencode/opencode.db b/scripts/harvest/fixtures/five-hosts/.local/share/opencode/opencode.db
new file mode 100644
index 000000000..e864a105e
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/.local/share/opencode/opencode.db differ
diff --git a/scripts/harvest/fixtures/five-hosts/Library/Application Support/Cursor/User/globalStorage/state.vscdb b/scripts/harvest/fixtures/five-hosts/Library/Application Support/Cursor/User/globalStorage/state.vscdb
new file mode 100644
index 000000000..9b50ebe0a
Binary files /dev/null and b/scripts/harvest/fixtures/five-hosts/Library/Application Support/Cursor/User/globalStorage/state.vscdb differ
