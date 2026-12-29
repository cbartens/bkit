diff --git a/.bkit/README.md b/.bkit/README.md
index 0170ba2eb..34d356bd0 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -95,7 +95,7 @@ Each template's `Purpose` is its scope. The main ones cover security, privacy, a
 <!-- prettier-ignore -->
 | Tool | Version | Used for |
 | --- | --- | --- |
-| Node | >= 24 (`engines.node`) | Runs the bkit CLI. |
+| Node | >= 24.22.0 (`engines.node`) | Runs the bkit CLI. |
 | `pnpm` | matches `package.json` `packageManager` | Required in every consumer repo, whatever the stack: bkit installs and upgrades itself with pnpm, which makes the repo a pnpm repo. Runs the worktree install (`pnpm install --frozen-lockfile`) and the `bkit:gate:*` scripts. A non-Node stack uses a stub `package.json` whose `bkit:gate:*` scripts wrap the stack's own commands (e.g. `ruff check && pytest`). It also runs the bkit CLI (`bkit install`, or `pnpm tsx .bkit/core/engine/cli.ts` in bkit dev). |
 | `gh` | latest, authenticated | PR create / view / merge in `/bkit-build`, `/bkit-debug`, `/bkit-ship` |
 | `git` >= 2.5 | — | Worktree operations |
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 33894615a..9f13d4181 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -95,7 +95,7 @@ Each template's `Purpose` is its scope. The main ones cover security, privacy, a
 <!-- prettier-ignore -->
 | Tool | Version | Used for |
 | --- | --- | --- |
-| Node | >= 24 (`engines.node`) | Runs the bkit CLI. |
+| Node | >= 24.22.0 (`engines.node`) | Runs the bkit CLI. |
 | `pnpm` | matches `package.json` `packageManager` | Required in every consumer repo, whatever the stack: bkit installs and upgrades itself with pnpm, which makes the repo a pnpm repo. Runs the worktree install (`pnpm install --frozen-lockfile`) and the `bkit:gate:*` scripts. A non-Node stack uses a stub `package.json` whose `bkit:gate:*` scripts wrap the stack's own commands (e.g. `ruff check && pytest`). It also runs the bkit CLI (`bkit install`, or `pnpm tsx .bkit/core/engine/cli.ts` in bkit dev). |
 | `gh` | latest, authenticated | PR create / view / merge in `/bkit-build`, `/bkit-debug`, `/bkit-ship` |
 | `git` >= 2.5 | — | Worktree operations |
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index 2575b85ae..d5d8c90f8 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -6,6 +6,7 @@ import { spawnSync } from "node:child_process";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
+import { parse as parseYaml } from "yaml";
 
 const generationFixtures: string[] = [];
 afterEach(() => {
@@ -160,6 +161,17 @@ describe("package.json manifest invariants (BAR-138)", () => {
     expect(pkg.description).not.toContain("git dependency from a private GitHub repo");
   });
 
+  // Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0 (#1320).
+  it("the Node floor excludes the worker crash and pnpm enforces it", () => {
+    const nvmrc = fs.readFileSync(path.resolve(".nvmrc"), "utf-8").trim();
+    const workspace = parseYaml(fs.readFileSync(path.resolve("pnpm-workspace.yaml"), "utf-8")) as {
+      engineStrict?: boolean;
+    };
+    expect(pkg.engines?.node).toBe(">=24.22.0");
+    expect(nvmrc).toBe("24.22.0");
+    expect(workspace.engineStrict).toBe(true);
+  });
+
   // Tarball exclusions live in `.bkit/core/engine/.npmignore`; the real-packer
   // check is release-workflow.integration.test.ts.
   it("files array carries no `!` negations (pnpm pack ignores them)", () => {
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 314fd02da..e00c4e7ff 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -56,6 +56,7 @@ import {
   MULTI_TENANT_APEXES,
   type OpencodeProvider,
 } from "../shared/egress";
+import { compareSemver } from "../shared/bkit-latest";
 import { isOpencodeProvider } from "../render/models";
 import { readTemplate } from "../render/parts";
 import { parsePins } from "../commands/ci/pins";
@@ -543,14 +544,16 @@ describe("template generation sentinels", () => {
     expect(template.indexOf("@@CLOUD_COREPACK@@")).toBeGreaterThan(pathIdx);
   });
 
-  it("pins a Node major that satisfies package.json engines.node", () => {
+  it("pins a Node version that satisfies the full package.json engines.node floor", () => {
     const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf-8")) as {
       engines: { node: string };
     };
-    const minMajor = Number(/^>=(\d+)/.exec(pkg.engines.node)?.[1]);
+    // A floor that names only a major would admit the releases below the full version.
+    const floor = /^>=(\d+\.\d+\.\d+)$/.exec(pkg.engines.node)?.[1];
+    expect(floor, `engines.node ${pkg.engines.node} names a full version`).toBeDefined();
     const nodeVersion = pins(template).get("NODE_VERSION");
-    expect(minMajor).toBeGreaterThan(0);
-    expect(Number(nodeVersion?.split(".")[0])).toBeGreaterThanOrEqual(minMajor);
+    expect(nodeVersion).toBeDefined();
+    expect([0, 1]).toContain(compareSemver(nodeVersion!, floor!));
   });
 
   it("pairs every download *_VERSION with a *_SHA256", () => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 257fbbcfb..4f634c8ab 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,5 @@
 {"schema":3,"ts":1798551982019,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":3,"lastConfirmed":1798551982019}
 {"schema":3,"ts":1798552000693,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"05cb1757522543b8d4204c72a3d691189a52d38a"},"recurrenceCount":1}
 {"schema":3,"ts":1798552279671,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":4,"lastConfirmed":1798552279671}
+{"schema":3,"ts":1798552334975,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":5,"lastConfirmed":1798552334975}
+{"schema":3,"ts":1798553761663,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1320#issuecomment-8187455146"],"recurrenceCount":6,"lastConfirmed":1798553761663}
diff --git a/.bkit/shared/.claude/bkit-cloud.md b/.bkit/shared/.claude/bkit-cloud.md
index 59073d8b4..6b5ef42db 100644
--- a/.bkit/shared/.claude/bkit-cloud.md
+++ b/.bkit/shared/.claude/bkit-cloud.md
@@ -49,7 +49,7 @@ mkdir -p "$TOOLS_PREFIX/bin"
 # Every download is pinned to a version and checked against its published sha256
 # before it is unpacked or made executable. The image targets linux/amd64.
 # Node — nodejs.org tarball checked against SHASUMS256.txt (linux-x64), same pin as
-# `.bkit/templates/.cursor/Dockerfile`. bkit needs Node >=24 and the base image ships
+# `.bkit/templates/.cursor/Dockerfile`. bkit needs Node >=24.22.0 and the base image ships
 # older majors, so this one leads PATH for every step below.
 # renovate: datasource=node-version depName=node
 NODE_VERSION="24.22.2"
diff --git a/.bkit/templates/.cursor/Dockerfile b/.bkit/templates/.cursor/Dockerfile
index 9a9a78f8f..33909b70f 100644
--- a/.bkit/templates/.cursor/Dockerfile
+++ b/.bkit/templates/.cursor/Dockerfile
@@ -16,7 +16,7 @@
 FROM ubuntu:26.04@sha256:2260313b31c8c011cd2eebe728008efac1b3982be73eb71348ea2648d2c0e09b
 
 # --- Consumer-owned: base system + Node ------------------------------------
-# bkit's toolchain assumes curl, ca-certificates, and Node >=24 are on PATH
+# bkit's toolchain assumes curl, ca-certificates, and Node >=24.22.0 are on PATH
 # before the bkit toolchain section runs. Pin Node to match your repo's `engines.node`.
 # apt packages here and below carry no version: they track the pinned base release,
 # security updates included. `pkg=<version>` pins break rebuilds once Ubuntu drops
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..240bc43bf 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -212,7 +212,7 @@
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
-    ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
+    ".bkit/README.md": "66ddcb573603dc38269cf3e3a4fcb11aa2de1f8d602ac54cae4cddcd1d9cf3b7",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
     ".claude/hooks/bkit-guardrails.cjs": "1a7567c4b35e43f41ae71f51ac7bd8f9cd184fa7852d4694541ec1c39f0ef69b",
diff --git a/.cursor/Dockerfile b/.cursor/Dockerfile
index 9a9a78f8f..33909b70f 100644
--- a/.cursor/Dockerfile
+++ b/.cursor/Dockerfile
@@ -16,7 +16,7 @@
 FROM ubuntu:26.04@sha256:2260313b31c8c011cd2eebe728008efac1b3982be73eb71348ea2648d2c0e09b
 
 # --- Consumer-owned: base system + Node ------------------------------------
-# bkit's toolchain assumes curl, ca-certificates, and Node >=24 are on PATH
+# bkit's toolchain assumes curl, ca-certificates, and Node >=24.22.0 are on PATH
 # before the bkit toolchain section runs. Pin Node to match your repo's `engines.node`.
 # apt packages here and below carry no version: they track the pinned base release,
 # security updates included. `pkg=<version>` pins break rebuilds once Ubuntu drops
diff --git a/.nvmrc b/.nvmrc
index a45fd52cc..a43a5b943 100644
--- a/.nvmrc
+++ b/.nvmrc
@@ -1 +1 @@
-24
+24.22.0
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index b1bed1e55..9f3fb8b90 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -9,7 +9,7 @@ bkit is a one-maintainer project, and outside contributions are welcome: bug rep
 
 ## Development setup
 
-- Node.js `>=24`
+- Node.js `>=24.22.0`
 - pnpm, via `corepack enable`
 - Vale, for prose checks (`brew install vale`), then run `vale sync` once
 
diff --git a/DETAILS.md b/DETAILS.md
index 85af31b6c..c22aac840 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -7,7 +7,7 @@
   <a href="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml"><img alt="CI" src="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml/badge.svg?branch=main"></a>
   <a href="https://www.npmjs.com/package/@cbartens/bkit"><img alt="npm version" src="https://img.shields.io/npm/v/@cbartens/bkit"></a>
   <a href="#license"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
-  <img alt="Node 24+" src="https://img.shields.io/badge/node-%E2%89%A524-339933">
+  <img alt="Node 24.22.0+" src="https://img.shields.io/badge/node-%E2%89%A524.22.0-339933">
   <img alt="Works with Claude, Codex, Antigravity, Cursor and OpenCode" src="https://img.shields.io/badge/works%20with-Claude%20%C2%B7%20Codex%20%C2%B7%20Antigravity%20%C2%B7%20Cursor%20%C2%B7%20OpenCode-8250df">
 </p>
 
@@ -617,7 +617,7 @@ On real bkit sessions they saved 1–3% of the bill, and each changes what the a
 
 ## Quick start
 
-You need a GitHub repository, **Node 24+**, **pnpm**, and one of the supported AI coding tools.
+You need a GitHub repository, **Node 24.22.0+**, **pnpm**, and one of the supported AI coding tools.
 
 **Let your agent set it up:** paste the [install prompt](.bkit/install.md#install--first-time) into your coding tool. It walks through installation and the optional templates that fit your project.
 
diff --git a/README.md b/README.md
index e0a6f9cc1..ab834aa6b 100644
--- a/README.md
+++ b/README.md
@@ -7,7 +7,7 @@
   <a href="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml"><img alt="CI" src="https://github.com/cbartens/bkit/actions/workflows/bkit-ci.yml/badge.svg?branch=main"></a>
   <a href="https://www.npmjs.com/package/@cbartens/bkit"><img alt="npm version" src="https://img.shields.io/npm/v/@cbartens/bkit"></a>
   <a href="#license"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
-  <img alt="Node 24+" src="https://img.shields.io/badge/node-%E2%89%A524-339933">
+  <img alt="Node 24.22.0+" src="https://img.shields.io/badge/node-%E2%89%A524.22.0-339933">
   <img alt="Works with Claude, Codex, Antigravity, Cursor and OpenCode" src="https://img.shields.io/badge/works%20with-Claude%20%C2%B7%20Codex%20%C2%B7%20Antigravity%20%C2%B7%20Cursor%20%C2%B7%20OpenCode-8250df">
 </p>
 
@@ -31,7 +31,7 @@ Works with **Claude, Codex, Antigravity, Cursor and OpenCode**. Uses **GitHub, L
 
 ## Quick start
 
-You need a GitHub repository, **Node 24+**, **pnpm**, and one of the supported AI coding tools.
+You need a GitHub repository, **Node 24.22.0+**, **pnpm**, and one of the supported AI coding tools.
 
 **Let your agent set it up:** paste the [install prompt](.bkit/install.md#install--first-time) into your coding tool. It walks through installation and the optional templates that fit your project.
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d9ccc5bf8..beda96d1e 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -512,3 +512,6 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798552495030,"firstTs":1796534373775,"updates":9,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1194","https://github.com/nodejs/node/issues/62393","https://github.com/nodejs/node/pull/65753","https://github.com/nodejs/node/commit/fb0d0ca28993802d67360edc84d467fe3ccdc20b","https://chromium.googlesource.com/v8/v8/+/0b94a9fd23ba",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts",".nvmrc","package.json","#1320 — Set a Node floor that excludes the worker crash","https://github.com/cbartens/bkit/issues/1320"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashes with a SIGSEGV now and then on Node v24.16.0 because of a V8 garbage-collector bug in Sparkplug's `BaselineOutOfLinePrologue` that Node v24.22.0 fixes; the identical rerun passes","description":"Evidence: 9 macOS crash reports, `~/Library/Logs/DiagnosticReports/node-2026-12-06-151738.ips` through `node-2026-12-08-184646.ips` (the last one is the push stopped at 18:46 on 2026-12-08), all show `KERN_INVALID_ADDRESS at 0x000000000000000e` on the main thread of a Vitest fork worker, with the stack `ClearStaleLeftTrimmedPointerVisitor::VisitRootPointers` <- `InternalFrame::Iterate` <- `Heap::IterateRoots` <- MarkCompact (8) or Scavenge (1) <- `StackGuard::HandleInterrupts` <- `Runtime_StackGuardWithGap` <- `Builtins_BaselineOutOfLinePrologue`. This matches nodejs/node#62393 (\"Crash in V8 GC on v24.x and earlier\", fault at `0xe`). The cause is V8 commit 0b94a9fd23ba \"[leaptiering] Fix BaselineOutOfLinePrologue builtin\": with leaptiering on and the sandbox off (Node 24's build), the Sparkplug prologue saves a call register that the caller never filled into a GC-visible frame slot, so a GC that starts at that prologue's stack check reads a stale value as a heap pointer. `ClearStaleLeftTrimmedPointerVisitor` is only the first visitor to read the slot; no left-trimming (`shift`/`splice(0)`) in bkit code is involved, and nothing in `.bkit/core/hooks/guardrails-tiers.js` or the test does it on a large array. Node ships the backport as commit fb0d0ca289 (PR #65753), listed under \"2026-10-14, Version 24.22.0\" in `doc/changelogs/CHANGELOG_V24.md`. Reproduction on 2026-12-08 (Node v24.16.0, V8 13.6.233.17-node.49, macOS 26.6.2, Vitest 5.1.0, all under `bkit-machine-lock.sh run --lock tests`): `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts --execArgv=--stress-incremental-marking` crashed 6 of 6 runs, as did `--execArgv=--always-sparkplug --execArgv=--stress-incremental-marking` (12 of 12 over two batches); macOS wrote 16 crash reports for these 18 crashed runs (`node-2026-12-08-190453.ips` through `node-2026-12-08-191723.ips`), all with the identical stack and fault address; with `--stress-incremental-marking --no-sparkplug` it passed 6 of 6 (57 of 57 tests); the same `--always-sparkplug --stress-incremental-marking` run on Node v22.23.2 passed 6 of 6; plain runs passed 10 of 10. The same stress flag did not crash `.bkit/core/engine/shared/egress.test.ts` (3 of 3), a plain-JS probe (6 of 6) or a probe that loads the hook parts into fresh `vm` contexts outside Vitest (5 of 5), so this test file only raises the odds (it builds a fresh `vm` context and recompiles about 4,000 lines of hook source for most of its 57 tests, which means many GCs in a process full of Sparkplug code); no bkit code pattern was found to remove. Note: `--no-sparkplug` is refused in `NODE_OPTIONS` (`node: --no-sparkplug is not allowed in NODE_OPTIONS`). Locally `fnm` defaults to v24.16.0; `.nvmrc` says `24` and `package.json` engines say `>=24`. Recurrence 2026-12-11 (build 1180-rules-one-decision, holistic gate attempt 1, Node v24.16.0): the Vitest worker running this file exited with SIGSEGV at load average about 21 while parallel builds shared the machine; 180 of 181 test files and 10814 tests passed, and the file alone then passed 61 of 61 at load 6. Log: `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-1-1.md` (line 7359). Re-opened 2026-12-21: the issue it pointed at is closed. Node 24.22.0 fixes the crash and this machine runs it, but the repo sets no Node floor (suggested issue 7 of docs/audits/202612/failures.md), so a consumer on an older Node still hits it; the stress run #481 asks for has not been run. Tracked by #1320 (Set a Node floor that excludes the worker crash), filed 2026-12-21 from the 202612 triage audit. Closed 2026-12-29: the repo floor is now Node 24.22.0 (`engines.node`, `.nvmrc`, `engineStrict`). On Node v24.22.2, Linux (Ubuntu 24.04, x86_64), the `--execArgv=--stress-incremental-marking` reproduction passed 6 of 6 consecutive runs (75 of 75 tests, no SIGSEGV), with the test process stripped of root's file-permission override. An earlier series of six had no SIGSEGV either; one run failed on the timing test recorded as `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`. Not run on macOS, where the crash was recorded.","rootCause":"V8 13.6 bug in Node 24 before v24.22.0: `Builtins_BaselineOutOfLinePrologue` pushes `kJavaScriptCallDispatchHandleRegister` as a tagged slot even though Node's JS linkage never fills it, so a GC started from the prologue's stack-guard interrupt dereferences a stale value (fault address 0xe).","remediation":"Owner: run the local gates on Node >= 24.22.0 (the newest 24.x LTS in the changelog is 24.23.0, 2026-11-30), e.g. `fnm install 24.23.0 && fnm default 24.23.0`, and consider raising `package.json` engines to `>=24.22.0`. Check after the upgrade: the 6-run `--execArgv=--stress-incremental-marking` reproduction above must pass 6 of 6; then close this row. Disabling Sparkplug in the Vitest workers would hide the crash by turning off what raises it, so it is not the fix.","status":"CLOSED"}
+{"schema":3,"ts":1798552495033,"firstTs":1798547908432,"updates":2,"kind":"failure","key":"advance-glob-linear-test-hits-guard-deadline-on-slow-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"'advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny' failed once in a pre-push run on Codex Cloud and stopped the push","description":"One of 11,120 unit tests failed. classifyShell answered tier refuse-once with id analysis-deadline, where the test expects tier deny with id live-file-write. The test took 2,097 ms. Recurrence 2026-12-29: failed 1 of 12 runs on Linux, Node v24.22.2, under `--execArgv=--stress-incremental-marking`; the next six runs passed.","rootCause":"The guard stops its analysis at a time limit and then holds the command once. The test runs a 56 KB command against the real clock, so a slow machine reaches that limit first.","remediation":"Give this test the controlled CPU clock that the neighbouring deadline tests use, so that it checks the answer and not the machine's speed."}
+{"schema":3,"ts":1798552495034,"firstTs":1798552495034,"updates":1,"kind":"failure","key":"guardrails-tiers-unreadable-folder-test-fails-under-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"'an in-place edit under an unreadable folder keeps the push and refuse-once verdicts' fails when the tests run as root","description":"The `lockedFolder` helper expects `fs.statSync` to throw inside a `chmod 000` folder. Root reads it anyway, so the precondition assertion fails on every run in a root container.","rootCause":"Root overrides file permissions, so `chmod 000` does not make the folder unreadable.","remediation":"Skip the precondition-dependent probes, or run them without the permission override, when the process can still read the locked folder."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index d51ad4aff..8b890e1cf 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,3 +183,4 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
diff --git a/docs/setup.md b/docs/setup.md
index 430934328..f12617e84 100644
--- a/docs/setup.md
+++ b/docs/setup.md
@@ -19,7 +19,7 @@

<!-- prettier-ignore -->
 | Tool | Needed for | Version from |
 | --- | --- | --- |
 | Git | Clone the repository, install hooks and create worktrees. | [.bkit/README.md](../.bkit/README.md#required-tools) gives the worktree minimum. |
-| Node.js | Build and run the CLI. | [.nvmrc](../.nvmrc) selects the development major. [package.json](../package.json) declares the supported range in `engines.node`. |
+| Node.js | Build and run the CLI. | [.nvmrc](../.nvmrc) pins the development version. [package.json](../package.json) declares the supported range in `engines.node`. |
 | pnpm | Install dependencies and run package scripts. With Corepack, run `corepack enable` once on the machine. | `packageManager` in [package.json](../package.json) pins the version. |
 | Vale | Check Markdown prose. Install the binary before syncing styles. | `VALE_VERSION` in [the CI workflow](../.github/workflows/bkit-ci.yml) pins the CI release. |
 | GitHub CLI and jq | Run tracker and pull request workflows. Sign in with `gh auth login` for interactive GitHub commands. | [The operator guide](../.bkit/README.md#required-tools) calls for current versions. |
diff --git a/package.json b/package.json
index 8a1faf725..db0f7999a 100644
--- a/package.json
+++ b/package.json
@@ -41,7 +41,7 @@
     "CHANGELOG.md"
   ],
   "engines": {
-    "node": ">=24"
+    "node": ">=24.22.0"
   },
   "packageManager": "pnpm@10.34.9",
   "repository": {
diff --git a/pnpm-workspace.yaml b/pnpm-workspace.yaml
index 990924c8d..ad1ed5b22 100644
--- a/pnpm-workspace.yaml
+++ b/pnpm-workspace.yaml
@@ -1,3 +1,4 @@
+engineStrict: true
 minimumReleaseAge: 10080
 trustPolicy: no-downgrade
 blockExoticSubdeps: true
