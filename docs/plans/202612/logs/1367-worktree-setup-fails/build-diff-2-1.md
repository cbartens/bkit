diff --git a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
index 263a68214..43349d18c 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.integration.test.ts
@@ -14,7 +14,13 @@ import { runCommand } from "../lib";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
 import { branchesCommand } from "./branches";
 import { workflowsCommand } from "./workflows";
-import { install, ownershipMarker, rebaseNoteFile, worktreesCommand } from "./worktrees";
+import {
+  install,
+  ownershipMarker,
+  purgedFolders,
+  rebaseNoteFile,
+  worktreesCommand,
+} from "./worktrees";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 /**
@@ -646,6 +652,75 @@ describe("bkit worktrees setup — mint (create)", () => {
     expect(r.code).toBe(6);
     expect(r.err).toContain("could not run");
   });
+
+  it("setup does not repeat the install when the workspace file is only in the main checkout", async () => {
+    const f = fixture();
+    // Untracked, so the worktree has none and pnpm would search upwards to this one.
+    const workspaceFile = path.join(f.repo, "pnpm-workspace.yaml");
+    fs.writeFileSync(workspaceFile, "packages:\n  - .\n");
+    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+    const r = await setup(f.repo, "build", "--worktrees");
+    expect(fs.existsSync(path.join(wtOf(f), "pnpm-workspace.yaml"))).toBe(false);
+    expect(installCalls().split("\n")).toEqual([`${wtOf(f)} install --frozen-lockfile CI=unset`]);
+    expect(r.code).toBe(5);
+    expect(r.json).toMatchObject({ mode: "created", installed: false });
+    expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY");
+    expect(r.err).toContain(workspaceFile);
+  });
+
+  /** A scratch worktree folder with a lockfile naming the root and `importers`. */
+  function workspaceWorktree(importers: string[]): string {
+    const wt = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-purge-")));
+    dirs.push(wt);
+    fs.writeFileSync(path.join(wt, "package.json"), '{"private":true}\n');
+    fs.writeFileSync(
+      path.join(wt, "pnpm-workspace.yaml"),
+      `packages:\n${importers.map((dir) => `  - ${dir}\n`).join("")}`,
+    );
+    fs.writeFileSync(
+      path.join(wt, "pnpm-lock.yaml"),
+      [
+        "lockfileVersion: '9.0'",
+        "",
+        "settings:",
+        "  autoInstallPeers: true",
+        "",
+        "importers:",
+        "",
+        "  .: {}",
+        "",
+        ...importers.flatMap((dir) => [`  ${dir}: {}`, ""]),
+      ].join("\n"),
+    );
+    return wt;
+  }
+
+  it("an install does not repeat when a workspace package folder links outside the worktree", () => {
+    const wt = workspaceWorktree(["packages/app"]);
+    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-outside-")));
+    dirs.push(outside);
+    // The whole package folder is the link. Its installed packages do not exist
+    // yet, so where they would land is read from the folder above them.
+    fs.mkdirSync(path.join(wt, "packages"));
+    fs.symlinkSync(outside, path.join(wt, "packages", "app"), "dir");
+    stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTty}\nexit 1`);
+    const logged: string[] = [];
+    const status = install(wt, (m) => logged.push(m));
+    expect(installCalls().split("\n")).toEqual([`${wt} install --frozen-lockfile CI=unset`]);
+    expect(status).toBe(1);
+    expect(logged.join("\n")).toContain(path.join("packages", "app"));
+  });
+
+  it("the folders pnpm would empty are the worktree's own node_modules and each workspace package's", () => {
+    const wt = workspaceWorktree(["packages/app", "packages/lib"]);
+    expect(purgedFolders(wt)).toEqual([
+      path.join(wt, "node_modules"),
+      path.join(wt, "packages", "app", "node_modules"),
+      path.join(wt, "packages", "lib", "node_modules"),
+    ]);
+    fs.rmSync(path.join(wt, "pnpm-lock.yaml"));
+    expect(purgedFolders(wt)).toEqual([path.join(wt, "node_modules")]);
+  });
 });
 
 describe("bkit worktrees setup — mint (resume)", () => {
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index b42371d76..f1392aae3 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -1745,10 +1745,55 @@ function allowDirenv(root: string, wt: string, log: (m: string) => void): boolea
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
 
+/**
+ * The folders pnpm empties when it rebuilds `node_modules` in `wt`: the root one, then one for each
+ * workspace package under `importers` in `pnpm-lock.yaml`.
+ */
+export function purgedFolders(wt: string): string[] {
+  const lockfile = path.join(wt, "pnpm-lock.yaml");
+  const lines = fs.existsSync(lockfile) ? fs.readFileSync(lockfile, "utf-8").split(/\r?\n/) : [];
+  const importers = new Set(["."]);
+  let inImporters = false;
+  for (const line of lines) {
+    if (/^\S/.test(line)) inImporters = line === "importers:";
+    else if (inImporters) {
+      const key = /^ {2}(\S.*?):(?: \{\})?$/.exec(line)?.[1];
+      if (key) importers.add(key.replace(/^(['"])(.*)\1$/, "$2"));
+    }
+  }
+  return [...importers].map((dir) => path.join(wt, dir, "node_modules"));
+}
+
+/**
+ * Why a rebuild of `node_modules` would reach outside `wt`, or null when it stays inside: pnpm takes
+ * the nearest `pnpm-workspace.yaml` at or above `wt` as the root, and follows links to each folder it empties.
+ */
+function rebuildLeaves(wt: string): string | null {
+  const root = fs.realpathSync(wt);
+  for (let dir = root; ; dir = path.dirname(dir)) {
+    const file = path.join(dir, "pnpm-workspace.yaml");
+    if (fs.existsSync(file)) {
+      if (dir !== root) return `${file} lies outside the worktree`;
+      break;
+    }
+    if (dir === path.dirname(dir)) break;
+  }
+  for (const folder of purgedFolders(wt)) {
+    let existing = folder;
+    while (!fs.lstatSync(existing, { throwIfNoEntry: false })) existing = path.dirname(existing);
+    // A dangling link resolves nowhere, so it counts as outside.
+    const rel = fs.existsSync(existing) ? path.relative(root, fs.realpathSync(existing)) : null;
+    if (rel === null || rel.startsWith("..") || path.isAbsolute(rel)) {
+      return `${folder} points outside the worktree`;
+    }
+  }
+  return null;
+}
+
 /**
  * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
  * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
- * within what is left of `timeoutMs`.
+ * within what is left of `timeoutMs`, unless the rebuild would reach outside `wt`.
  */
 export function install(
   wt: string,
@@ -1797,6 +1842,11 @@ export function install(
   const env = opts.env ?? process.env;
   const first = run(env, limit);
   if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE)) return first.status;
+  const outside = rebuildLeaves(wt);
+  if (outside !== null) {
+    log(`install not repeated: ${outside}, and the repeat would empty folders there`);
+    return first.status;
+  }
   const left = deadline === null ? null : deadline - Date.now();
   if (left !== null && left <= 0) return 124;
   log(
diff --git a/DETAILS.md b/DETAILS.md
index ebd4adb21..7e286619e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3020 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 98ba36239..3971d517d 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -1508,10 +1508,58 @@ function allowDirenv(root, wt, log) {
 }
 /** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
 const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
+/**
+ * The folders pnpm empties when it rebuilds `node_modules` in `wt`: the root one, then one for each
+ * workspace package under `importers` in `pnpm-lock.yaml`.
+ */
+export function purgedFolders(wt) {
+    const lockfile = path.join(wt, "pnpm-lock.yaml");
+    const lines = fs.existsSync(lockfile) ? fs.readFileSync(lockfile, "utf-8").split(/\r?\n/) : [];
+    const importers = new Set(["."]);
+    let inImporters = false;
+    for (const line of lines) {
+        if (/^\S/.test(line))
+            inImporters = line === "importers:";
+        else if (inImporters) {
+            const key = /^ {2}(\S.*?):(?: \{\})?$/.exec(line)?.[1];
+            if (key)
+                importers.add(key.replace(/^(['"])(.*)\1$/, "$2"));
+        }
+    }
+    return [...importers].map((dir) => path.join(wt, dir, "node_modules"));
+}
+/**
+ * Why a rebuild of `node_modules` would reach outside `wt`, or null when it stays inside: pnpm takes
+ * the nearest `pnpm-workspace.yaml` at or above `wt` as the root, and follows links to each folder it empties.
+ */
+function rebuildLeaves(wt) {
+    const root = fs.realpathSync(wt);
+    for (let dir = root;; dir = path.dirname(dir)) {
+        const file = path.join(dir, "pnpm-workspace.yaml");
+        if (fs.existsSync(file)) {
+            if (dir !== root)
+                return `${file} lies outside the worktree`;
+            break;
+        }
+        if (dir === path.dirname(dir))
+            break;
+    }
+    for (const folder of purgedFolders(wt)) {
+        let existing = folder;
+        while (!fs.lstatSync(existing, { throwIfNoEntry: false }))
+            existing = path.dirname(existing);
+        // A dangling link resolves nowhere, so it counts as outside.
+        const rel = fs.existsSync(existing) ? path.relative(root, fs.realpathSync(existing)) : null;
+        if (rel === null || rel.startsWith("..") || path.isAbsolute(rel)) {
+            return `${folder} points outside the worktree`;
+        }
+    }
+    return null;
+}
 /**
  * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
  * A run that pnpm stops for lack of a terminal is repeated once with `CI=true` in the child's environment,
- * within what is left of `timeoutMs`.
+ * within what is left of `timeoutMs`, unless the rebuild would reach outside `wt`.
  */
 export function install(wt, log, opts = {}) {
     const [cmd, ...args] = installCommand({ frozen: true, preferOffline: opts.preferOffline });
@@ -1554,6 +1602,11 @@ export function install(wt, log, opts = {}) {
     const first = run(env, limit);
     if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE))
         return first.status;
+    const outside = rebuildLeaves(wt);
+    if (outside !== null) {
+        log(`install not repeated: ${outside}, and the repeat would empty folders there`);
+        return first.status;
+    }
     const left = deadline === null ? null : deadline - Date.now();
     if (left !== null && left <= 0)
         return 124;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a8b7e00a9..f37b44a99 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3018 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3020 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>99 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index ced671124..f1e7a52e9 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1047,3 +1047,4 @@
 {"schema":3,"ts":1798530205034,"firstTs":1798435452755,"updates":2,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits. Closed as done: task 13 of `1155-ask-owner-change` made it return `null` on any malformed line, covered by the test `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line`.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"CLOSED"}
 {"schema":3,"ts":1798532364990,"firstTs":1787725177641,"updates":4,"kind":"deferral","key":"conditional-lens-vocabulary-alignment-across-workflow-and-audit","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["442","402","405","#817"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"needs-decision","summary":"One vocabulary for conditional-lens outcomes across workflows and audit","description":"The workflow side was to record skipped conditional lenses as step-skipped rows and the audit side its coverage in its own words, so the two sets needed one vocabulary. No engine code, workflow, prompt or bkit doc writes step-skipped rows, so only the audit words exist.","remediation":"Nothing to align. The owner closed issue #817 on 2026-12-29.","source":"plan review merge - tightness lens scope-expansion candidate","status":"CLOSED"}
 {"schema":3,"ts":1798533510242,"firstTs":1797301794011,"updates":4,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope","#1073 — `/bkit-manage` with PR landing","https://github.com/cbartens/bkit/issues/1073","1358-owner-answer-allow-prompt-removal-files-approved"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"A managed run's guard refuses no recorded owner answer. bkit records the owner's answers from the manager chat with no prompt and no refusal, so a hard deny would undo that.","remediation":"Nothing to build. The owner closed this on 2026-12-29 (chat: \"approve both\", to \"5 yes\" on #1073).","status":"CLOSED"}
+{"schema":3,"ts":1798554618915,"firstTs":1798554618915,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1805: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question and also keeps `CI` away from the project's install scripts; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1805","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index 82216ba0f..9fe635fb0 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -1008,7 +1008,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
 | `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
-| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, a single repeat of the install with `CI=true` in the child only on pnpm's no-terminal error (inside the same time limit; bkit's own `CI` untouched), `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
+| `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, a single repeat of the install with `CI=true` in the child only on pnpm's no-terminal error (inside the same time limit; bkit's own `CI` untouched), no repeat when the nearest `pnpm-workspace.yaml` or a `node_modules` pnpm would empty (`purgedFolders`) lies outside the worktree, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
