diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index a21f01ed6..1cdf4fe0c 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -144,7 +144,8 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
 - **`bkit-auto` CI_DEV mode (`bkit runs context`):** a post-merge `dev` CI failure has no open PR to read, so `bkit-cloud.yml` passes the `{FID}` slug instead of a PR number and `runs context` discriminates on `{ARG}` shape (numeric → PR, else slug). The slug is untrusted at the same level as the PR-body marker — it arrives from a commit-message scope on `dev` and the cloud-side `ARG` guard permits `.` and `/` — so the `any` allowlist is asserted (exit 9) before `{FID}` reaches `docs/plans/{YYYYMM}/logs/{FID}/`, `.worktrees/{FID}`, or the `/bkit-debug {FID} {REF}` dispatch. `prNumber`, `prUrl` and `runId` are printed null rather than filled with a `(merged)` sentinel: the Step 1 comment drops its PR and run links in CI_DEV, and a sentinel would render a broken link. The open check (exit 7) and the CI-run lookup (exit 8) are on the CI path only. The CI-run lookup asks `gh run list` for the runs of the test workflow (`bkit.testing.ciWorkflow`) on the PR branch at the PR head commit, and takes the newest one for ship and the newest one that finished with `failure`, `timed_out` or `startup_failure` for debug, so debug is never handed a green run or a run of another workflow. A repo with no declared test workflow lists the runs of every workflow at that commit and applies the same failed-only rule for debug. Exit 8 means no such run exists, and its message names the workflow and the commit.
 - **Auto-route marker derivation is fence-local (build Step 16, debug Step 11, ship Step 10):** every site re-reads the issue's labels (`bkit issues fetch --outbox`, the tracker MCP on exit 80) and hands them as `{LABEL_FLAGS}` to the command that writes the commit — `bkit workflows close --label=` (build / debug close commit), `bkit runs dispatch --label=` (the gate's re-trigger commit), `bkit prs merge --label=` (ship's squash subject) — which appends ` bkit [auto route]` on an exact `bkit:auto` match. No site makes a `gh` call. Two other shapes do not work, so do not use them: `${LABELS:-}` (an MCP-derived template value that is never assigned as a shell variable, so it always expands empty), and a `mktemp` path published via `$GITHUB_ENV` (the runner applies `$GITHUB_ENV` only between Action steps, while every agent Bash tool call in a cloud dispatch runs inside the one `claude-code-action` step). The exact label match mirrors the kill switch in `bkit-cloud.yml`, the marker's only consumer, so `bkit:auto-paused` / `no-bkit:auto` cannot arm the route. No tracker (`none`) passes no labels and leaves the subject unchanged. The marker becomes permanent `dev` history; that is inherent to reading `head_commit.message` and is not cleaned up later. Any resulting cross-session `/bkit-debug` dispatch loop is capped by `MAX_DEV_DISPATCH_ATTEMPTS` (a workflow-level env in `bkit-cloud.yml`, held equal to `bkit counters max` by `counters.test.ts`).
-- **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is.
+- **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
+- **Bookkeeping selection:** `bkit ledgers commit --path` names one literal file, including punctuation in its filename, and refuses directories. Only `bkit ci bookkeeping-push` enables the checker's all-months exemption, through its explicit caller allowance.
 - **Ship Step 7 never prunes `bkit-*` skills:** they are bkit render output (Codex host workflow entry points), absent from `.agents/skills.md`. `bkit skills prune` keeps every `bkit-*` skill; without that guard every ship uninstalls them. A missing `.agents/skills.md` skips the prune with a warning (`skipped: "no-registry"`) rather than uninstall everything; a failed uninstall is warned and listed in `failed`. Both exit 0: pruning is housekeeping, so the ship carries on and still closes.
 - **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit and the Step 12 fix commit, each stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
 - **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container.
diff --git a/.bkit/core/engine/commands/ci/ci.ts b/.bkit/core/engine/commands/ci/ci.ts
index 6d48788cf..abff6a7e6 100644
--- a/.bkit/core/engine/commands/ci/ci.ts
+++ b/.bkit/core/engine/commands/ci/ci.ts
@@ -891,7 +891,13 @@ function bookkeepingPush(ctx: RunContext): number {
     );
   }
   // Every plan month: the hook knows the branch, not the run's `{YYYYMM}`.
-  const check = checkOnlyBookkeeping(top.stdout, { month: "*", fid, from, to: toRef });
+  const check = checkOnlyBookkeeping(top.stdout, {
+    month: "*",
+    fid,
+    from,
+    to: toRef,
+    allowAnyMonth: true,
+  });
   switch (check.kind) {
     case "ok":
       return result(null, EXIT.OK, [], `every file changed in ${from}..${toRef} is bookkeeping`);
diff --git a/.bkit/core/engine/commands/lib-boundaries.test.ts b/.bkit/core/engine/commands/lib-boundaries.test.ts
new file mode 100644
index 000000000..fbd87e9c7
--- /dev/null
+++ b/.bkit/core/engine/commands/lib-boundaries.test.ts
@@ -0,0 +1,152 @@
+import * as childProcess from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { resolveActiveRun, runCommand, type CommandSpec } from "./lib";
+
+vi.mock("node:fs", { spy: true });
+vi.mock("node:child_process", { spy: true });
+
+const dirs: string[] = [];
+afterEach(() => {
+  vi.restoreAllMocks();
+  vi.unstubAllEnvs();
+  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+function fixture() {
+  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-journal-boundary-")));
+  dirs.push(root);
+  expect(childProcess.spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root }).status).toBe(0);
+  const status = path.join(root, "docs/plans/202611/logs/1057-fixture/status.jsonl");
+  fs.mkdirSync(path.dirname(status), { recursive: true });
+  fs.writeFileSync(
+    status,
+    JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-25T00:00:00Z" }) +
+      "\n",
+  );
+  return { root, status };
+}
+
+function noIoBoundary() {
+  const methods = [
+    "existsSync",
+    "readFileSync",
+    "readdirSync",
+    "statSync",
+    "lstatSync",
+    "realpathSync",
+    "openSync",
+    "writeFileSync",
+    "appendFileSync",
+    "mkdirSync",
+  ] as const;
+  const filesystem = methods.map((name) =>
+    vi.spyOn(fs, name).mockImplementation(() => {
+      throw new Error("unexpected filesystem access before identifier validation");
+    }),
+  );
+  const process = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
+    throw new Error("unexpected process access before identifier validation");
+  });
+  for (const spy of filesystem) spy.mockClear();
+  process.mockClear();
+  return {
+    assertUnused() {
+      for (const spy of filesystem) expect(spy).not.toHaveBeenCalled();
+      expect(process).not.toHaveBeenCalled();
+    },
+    restore() {
+      for (const spy of filesystem) spy.mockRestore();
+      process.mockRestore();
+    },
+  };
+}
+
+describe("journal identifier boundaries", () => {
+  it("invalid run identifiers avoid IO while valid identifiers retain engine-call journaling", async () => {
+    const { root, status } = fixture();
+    const before = fs.readFileSync(status);
+    const boundary = noIoBoundary();
+    try {
+      for (const identifiers of [
+        { fid: "INVALID", month: "202611" },
+        { fid: "1057-fixture", month: "20261" },
+        { fid: "", month: "202611" },
+        { month: "20261" },
+      ]) {
+        expect(resolveActiveRun({ cwd: root, ...identifiers })).toBeUndefined();
+        boundary.assertUnused();
+      }
+    } finally {
+      boundary.restore();
+    }
+    expect(fs.readFileSync(status)).toEqual(before);
+    expect(resolveActiveRun({ cwd: root, fid: "1057-fixture", month: "202611" })).toEqual({
+      workflow: "build",
+      file: status,
+      bookRoot: root,
+    });
+    const probe: CommandSpec = {
+      noun: "boundary-probe",
+      summary: "fixture journal control",
+      verbs: {
+        show: {
+          summary: "accepts valid fixture identifiers",
+          use: "by-hand",
+          flags: [
+            { name: "fid", type: "string", help: "fixture feature" },
+            { name: "month", type: "string", help: "fixture month" },
+          ],
+          output: {},
+          run: () => 0,
+        },
+      },
+    };
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    vi.stubEnv("GIT_EXEC_PATH", undefined);
+    const code = await runCommand(
+      ["boundary-probe", "show", "--fid=1057-fixture", "--month=202611"],
+      [probe],
+      { cwd: root, classicVerbs: new Set(), io: { stdout: () => {}, stderr: () => {} } },
+    );
+    expect(code).toBe(0);
+    const rows = fs
+      .readFileSync(status, "utf8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    expect(rows).toHaveLength(2);
+    expect(rows[1]).toMatchObject({
+      type: "engine-call",
+      workflow: "build",
+      noun: "boundary-probe",
+      verb: "show",
+      flags: ["fid", "month"],
+    });
+  });
+
+  it("invalid run identifiers short-circuit explicit status-file lookup", () => {
+    const { root, status } = fixture();
+    const before = fs.readFileSync(status);
+    const boundary = noIoBoundary();
+    try {
+      for (const identifiers of [
+        { fid: "INVALID", month: "202611" },
+        { fid: "1057-fixture", month: "20261" },
+      ]) {
+        expect(resolveActiveRun({ cwd: root, file: status, ...identifiers })).toBeUndefined();
+        boundary.assertUnused();
+      }
+    } finally {
+      boundary.restore();
+    }
+    expect(fs.readFileSync(status)).toEqual(before);
+    expect(
+      resolveActiveRun({ cwd: root, file: status, fid: "1057-fixture", month: "202611" }),
+    ).toEqual({ workflow: "build", file: status, bookRoot: root });
+  });
+});
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index b55b6222e..730dd3a8b 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -553,6 +553,12 @@ export function resolveActiveRun(opts: {
   month?: string;
   workflow?: string;
 }): ActiveRun | undefined {
+  if (
+    (opts.fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(opts.fid)) ||
+    (opts.month !== undefined && !/^[0-9]{6}$/.test(opts.month))
+  ) {
+    return undefined;
+  }
   // A `--file` that is a run's `status.jsonl` names that run; any other file (a plan or
   // design doc) says nothing about the run and falls through to `--fid` and the scan.
   if (opts.file !== undefined && path.basename(opts.file) === "status.jsonl") {
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 65f94df84..cd026ced8 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
@@ -16,6 +16,8 @@ import {
 import { EXIT_ROW_REFUSED } from "./ledgers";
 import { decisionHeader, decisionItems, parseDecisionItems, pauseStatus } from "./open-decision";
 
+vi.mock("node:fs", { spy: true });
+
 const dirs: string[] = [];
 const runtimeBefore = process.env.BKIT_RUNTIME;
 afterEach(() => {
@@ -1126,32 +1128,38 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(row.description).toContain("Options: A) Accept / B) Fix now");
   });
 
-  it("pending refuses a --fid that climbs out of the log folder and reads and writes nothing", async () => {
-    const { root } = checkout();
-    const other = path.join(root, "docs/plans/202610/logs/other-run");
-    fs.mkdirSync(other, { recursive: true });
-    fs.writeFileSync(
-      path.join(other, "build-decision-1-1.md"),
-      [
-        "Status: ASSUMED",
-        "",
-        "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
-        "A) Accept — the item is recorded as accepted",
-        "B) Fix now — a fix task is added to the plan",
-        "Recommended: A) Accept — the caller already caps it",
-        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
-        "Decision: A) Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
-        "",
-      ].join("\n"),
-    );
-    const r = await run(
-      ["decisions", "pending", "--fid=../other-run", "--month=202610", "--defer"],
-      root,
-    );
+  it("pending refuses an invalid slug before decision lookup and leaves the fixture unchanged", async () => {
+    const { root, out } = await assumed();
+    const invalidLogs = path.join(root, "docs/plans/202610/logs/INVALID");
+    fs.cpSync(path.dirname(out), invalidLogs, { recursive: true });
+    const invalidDecision = path.join(invalidLogs, path.basename(out));
+    const before = fs.readFileSync(invalidDecision);
+    const statusFile = path.join(invalidLogs, "status.jsonl");
+    const statusBefore = fs.readFileSync(statusFile);
+    const lookup = vi.spyOn(fs, "readdirSync").mockImplementation(() => {
+      throw new Error("unexpected decision lookup");
+    });
+    let r;
+    try {
+      r = await run(["decisions", "pending", "--fid=INVALID", "--month=202610", "--defer"], root);
+      expect(lookup).not.toHaveBeenCalled();
+    } finally {
+      lookup.mockRestore();
+    }
     expect(r.code).toBe(2);
     expect(r.err).toContain("--fid");
     expect(r.json?.items).toBeUndefined();
+    expect(fs.readFileSync(invalidDecision)).toEqual(before);
+    expect(fs.readFileSync(statusFile)).toEqual(statusBefore);
     expect(fs.existsSync(path.join(root, "docs/deferrals.jsonl"))).toBe(false);
+    const valid = await pending(root);
+    expect(valid.code).toBe(0);
+    expect(valid.json).toMatchObject({ count: 2, deferred: [] });
+    expect(valid.json.items[0]).toMatchObject({
+      file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+      q: 1,
+      state: "pending",
+    });
   });
 
   it("refuses a malformed --month", async () => {
diff --git a/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
new file mode 100644
index 000000000..b3e0418a6
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts
@@ -0,0 +1,164 @@
+import * as childProcess from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { CommandError } from "../lib";
+import { checkOnlyBookkeeping, commitBookkeeping } from "./ledgers";
+
+vi.mock("node:child_process", { spy: true });
+
+const originalChildProcess =
+  await vi.importActual<typeof import("node:child_process")>("node:child_process");
+
+const dirs: string[] = [];
+afterEach(() => {
+  vi.restoreAllMocks();
+  vi.clearAllMocks();
+  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+function git(root: string, ...args: string[]): string {
+  const result = originalChildProcess.spawnSync("git", args, { cwd: root, encoding: "utf8" });
+  expect(result.status, result.stderr).toBe(0);
+  return result.stdout.trim();
+}
+
+function put(root: string, name: string, body: string): void {
+  const file = path.join(root, name);
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, body);
+}
+
+function repo(): string {
+  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-literal-boundary-")));
+  dirs.push(root);
+  git(root, "init", "-q", "-b", "dev");
+  git(root, "config", "user.email", "t@example.test");
+  git(root, "config", "user.name", "test");
+  put(root, "tracked.md", "initial\n");
+  put(root, "staged.md", "initial\n");
+  git(root, "add", "--", "tracked.md", "staged.md");
+  git(root, "commit", "-q", "-m", "initial");
+  return root;
+}
+
+function changes(root: string): void {
+  put(root, "tracked.md", "changed\n");
+  put(root, "staged.md", "staged\n");
+  git(root, "add", "--", "staged.md");
+  put(root, "untracked.md", "untracked\n");
+  put(root, "docs/neighbor.md", "neighbor\n");
+}
+
+function literalBoundary() {
+  const blocked: string[][] = [];
+  const selected: string[][] = [];
+  const spy = vi.spyOn(childProcess, "spawnSync").mockImplementation((command, args, options) => {
+    const argv = Array.isArray(args) ? [...args] : [];
+    const delimiter = argv.indexOf("--");
+    const selectsPaths = ["add", "commit", "diff"].some((verb) => argv.includes(verb));
+    if (command === "git" && delimiter >= 0 && selectsPaths) {
+      selected.push(argv);
+      const literal =
+        argv.includes("--literal-pathspecs") || options?.env?.["GIT_LITERAL_PATHSPECS"] === "1";
+      if (!literal) {
+        blocked.push(argv);
+        throw new Error("the fixture refused a nonliteral Git selection");
+      }
+    }
+    return originalChildProcess.spawnSync(command, args, options);
+  });
+  return { blocked, selected, restore: () => spy.mockRestore() };
+}
+
+const commitPath = (root: string, name: string) =>
+  commitBookkeeping(
+    {
+      root,
+      month: "202611",
+      fid: "1057-fixture",
+      scope: "core",
+      mode: "commit",
+      message: "fixture literal path",
+      path: name,
+    },
+    () => {},
+  );
+
+describe("ledger selection boundaries", () => {
+  it("missing pathspec spellings leave HEAD and the index unchanged", () => {
+    const root = repo();
+    changes(root);
+    const beforeHead = git(root, "rev-parse", "HEAD");
+    const index = path.join(root, ".git/index");
+    const beforeIndex = fs.readFileSync(index);
+    const boundary = literalBoundary();
+    try {
+      for (const name of ["*", ":(top)", "docs/*.md", "docs"]) {
+        expect(() => commitPath(root, name)).toThrow(CommandError);
+        expect(boundary.blocked).toEqual([]);
+        expect(git(root, "rev-parse", "HEAD")).toBe(beforeHead);
+        expect(fs.readFileSync(index)).toEqual(beforeIndex);
+      }
+    } finally {
+      boundary.restore();
+    }
+    expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
+    expect(fs.readFileSync(path.join(root, "docs/neighbor.md"), "utf8")).toBe("neighbor\n");
+  });
+
+  it("commits only a literal filename containing pathspec characters", () => {
+    for (const name of ["literal*.md", "literal?.md", "literal[ab].md", ":(top)"]) {
+      const root = repo();
+      changes(root);
+      put(root, name, "literal\n");
+      put(root, "literal-neighbor.md", "neighbor\n");
+      const boundary = literalBoundary();
+      try {
+        expect(commitPath(root, name).outcome).toBe("committed");
+        expect(boundary.blocked).toEqual([]);
+        expect(boundary.selected.some((args) => args.includes("add"))).toBe(true);
+        expect(boundary.selected.some((args) => args.includes("diff"))).toBe(true);
+        expect(boundary.selected.some((args) => args.includes("commit"))).toBe(true);
+      } finally {
+        boundary.restore();
+      }
+      expect(git(root, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")).toBe(name);
+      expect(git(root, "diff", "--cached", "--name-only")).toBe("staged.md");
+      expect(git(root, "status", "--porcelain")).toContain("literal-neighbor.md");
+      expect(git(root, "status", "--porcelain")).toContain("tracked.md");
+      expect(fs.readFileSync(path.join(root, name), "utf8")).toBe("literal\n");
+    }
+  });
+
+  it("all-months bookkeeping requires an explicit caller allowance", () => {
+    const root = repo();
+    const from = git(root, "rev-parse", "HEAD");
+    put(root, "docs/plans/202610/logs/1057-fixture/report.md", "first month\n");
+    put(root, "docs/plans/202611/logs/1057-fixture/report.md", "second month\n");
+    git(root, "add", "--", "docs");
+    git(root, "commit", "-q", "-m", "fixture bookkeeping");
+    const to = git(root, "rev-parse", "HEAD");
+    const options = { month: "*", fid: "1057-fixture", from, to };
+    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
+      throw new Error("unexpected Git lookup before identifier validation");
+    });
+    try {
+      expect(() => checkOnlyBookkeeping(root, options)).toThrow(/--month/);
+      expect(lookup).not.toHaveBeenCalled();
+    } finally {
+      lookup.mockRestore();
+    }
+    const allowed = { ...options, allowAnyMonth: true };
+    expect(checkOnlyBookkeeping(root, allowed)).toEqual({ kind: "ok" });
+    expect(checkOnlyBookkeeping(root, { ...options, month: "202611" })).toEqual({
+      kind: "outside",
+      outside: ["docs/plans/202610/logs/1057-fixture/report.md"],
+    });
+    expect(() => checkOnlyBookkeeping(root, { ...allowed, fid: "INVALID" })).toThrow(/--fid/);
+    expect(() => checkOnlyBookkeeping(root, { ...allowed, month: "20261" })).toThrow(/--month/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 2a81d09fb..488100850 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -630,6 +630,46 @@ describe("bkit ledgers commit --path", () => {
     expect(staged(r)).toBe("src.ts");
   });
 
+  it("commits a deleted literal file and a filename beginning with two dots", async () => {
+    const r = planRepo();
+    fs.unlinkSync(path.join(r, "src.ts"));
+    const removed = await run(r, args(r, "--mode=commit", "--path=src.ts", "--message=delete"));
+    expect(removed.code).toBe(0);
+    expect(git(r, "show", "--name-status", "--format=", "HEAD")).toBe("D\tsrc.ts");
+    put(r, "..notes", "literal\n");
+    const added = await run(r, args(r, "--mode=commit", "--path=..notes", "--message=add"));
+    expect(added.code).toBe(0);
+    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe("..notes");
+  });
+
+  it("commits a new dangling symlink as one file", async () => {
+    const r = planRepo();
+    fs.symlinkSync("missing-target", path.join(r, "note-link"));
+    const result = await run(r, args(r, "--mode=commit", "--path=note-link", "--message=link"));
+    expect(result.code).toBe(0);
+    expect(git(r, "show", "HEAD:note-link")).toBe("missing-target");
+    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe("note-link");
+  });
+
+  it("refuses removed directories and staged directory replacements without changing the index", async () => {
+    const r = planRepo();
+    const dir = "docs/plans/202610";
+    fs.rmSync(path.join(r, dir), { recursive: true });
+    const beforeHead = head(r);
+    const index = path.join(r, ".git/index");
+    const beforeIndex = fs.readFileSync(index);
+    const removed = await run(r, args(r, "--mode=commit", `--path=${dir}`, "--message=directory"));
+    expect(removed.code).toBe(4);
+    expect(fs.readFileSync(index)).toEqual(beforeIndex);
+    put(r, dir, "file replacement\n");
+    git(r, "add", "--", dir);
+    const stagedIndex = fs.readFileSync(index);
+    const replaced = await run(r, args(r, "--mode=commit", `--path=${dir}`, "--message=directory"));
+    expect(replaced.code).toBe(4);
+    expect(fs.readFileSync(index)).toEqual(stagedIndex);
+    expect(head(r)).toBe(beforeHead);
+  });
+
   it("an unchanged path is nothing-to-commit under --mode=commit", async () => {
     const r = planRepo();
     const before = head(r);
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 0a62723f9..49b815735 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -230,7 +230,7 @@ const required = (ctx: RunContext, name: string): string => {
  * The shape check every bookkeeping path is built from: a six-digit month and a lowercase slug
  * FID, so neither can widen a pathspec or climb out of the log folder. `commitBookkeeping` and
  * `checkOnlyBookkeeping` run it themselves, so every caller is covered; `month` = `*` is the
- * one exemption, for the CI hook. `FID_PATTERNS` is read at call time only, because `fids.ts`
+ * one exemption, explicitly enabled by `ci bookkeeping-push`. `FID_PATTERNS` is read at call time only, because `fids.ts`
  * imports this module through `locks.ts`.
  */
 export const checkMonthFid = (month: string, fid: string, anyMonth = false): void => {
@@ -904,7 +904,7 @@ export const ledgersCommand: CommandSpec = {
         {
           name: "path",
           type: "string",
-          help: "commit this one path alone, relative to --root (commit modes only; no --scope)",
+          help: "commit this one literal file, relative to --root (commit modes only; no --scope; directories refused)",
         },
         {
           name: "squash-of",
@@ -1185,7 +1185,7 @@ export interface BookkeepingCommit {
   stageTrackedUpdates?: boolean;
   squashOf?: string;
   onlyIfDirtyTracked?: boolean;
-  /** Commit this one path alone (commit modes only). */
+  /** Commit this one literal file (commit modes only). */
   path?: string;
 }
 
@@ -1197,15 +1197,43 @@ export interface BookkeepingResult {
   tracked: string[];
 }
 
-/** Commit one named path alone: `git add` it, then `git commit -- <path>`. */
+/** Commit one literal file, preserving every other index entry. */
 function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): BookkeepingResult {
   const { root, mode, message } = o;
   const rel = o.path!;
   const abs = path.resolve(root, rel);
   const inside = path.relative(root, abs);
-  if (inside === "" || inside.startsWith("..") || path.isAbsolute(inside)) {
+  if (
+    inside === "" ||
+    inside === ".." ||
+    inside.startsWith(`..${path.sep}`) ||
+    path.isAbsolute(inside)
+  ) {
     throw new CommandError(EXIT_EMPTY, `--path is outside the checkout: ${rel}`);
   }
+  const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", inside]);
+  const headEntry = gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside]);
+  const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+  if (
+    tracked.status !== 0 ||
+    tracked.stdout.split("\0").some((name) => name !== "" && name !== inside) ||
+    headEntry.stdout.startsWith("040000 tree ") ||
+    (stat !== undefined && !stat.isFile() && !stat.isSymbolicLink()) ||
+    (stat === undefined && tracked.stdout !== `${inside}\0`)
+  ) {
+    throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
+  }
+  for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
+    const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
+    const headParent = gitRaw(root, ["cat-file", "-t", `HEAD:${parent}`]);
+    if (
+      indexedParent.status !== 0 ||
+      indexedParent.stdout.split("\0").includes(parent) ||
+      (headParent.status === 0 && headParent.stdout.trim() !== "tree")
+    ) {
+      throw new CommandError(EXIT_STAGE, `--path replaces a tracked file ancestor: ${parent}`);
+    }
+  }
   const done = (outcome: BookkeepingResult["outcome"], sha: string | null): BookkeepingResult => ({
     outcome,
     commit: sha,
@@ -1216,16 +1244,17 @@ function commitOnePath(o: BookkeepingCommit, log: (m: string) => void): Bookkeep
   if (isIgnoredPath(root, inside)) {
     throw new CommandError(EXIT_STAGE, `--path is gitignored, refusing to stage it: ${inside}`);
   }
-  const add = gitRaw(root, ["add", "--", inside]);
+  const add = gitRaw(root, ["--literal-pathspecs", "add", "--", inside]);
   if (add.status !== 0) throw new CommandError(EXIT_STAGE, `'git add' failed: ${add.stderr}`);
   if (
     mode === "commit" &&
-    gitRaw(root, ["diff", "--cached", "--quiet", "--", inside]).status === 0
+    gitRaw(root, ["--literal-pathspecs", "diff", "--cached", "--quiet", "--", inside]).status === 0
   ) {
     log(`nothing to commit at ${inside}`);
     return done("nothing-to-commit", null);
   }
   const made = gitRaw(root, [
+    "--literal-pathspecs",
     "commit",
     ...(mode === "commit-allow-empty" ? ["--allow-empty"] : []),
     "-m",
@@ -2463,9 +2492,9 @@ export type BookkeepingCheck =
  */
 export function checkOnlyBookkeeping(
   root: string,
-  o: { month: string; fid: string; from: string; to: string },
+  o: { month: string; fid: string; from: string; to: string; allowAnyMonth?: boolean },
 ): BookkeepingCheck {
-  checkMonthFid(o.month, o.fid, true);
+  checkMonthFid(o.month, o.fid, o.allowAnyMonth === true);
   for (const ref of [o.from, o.to]) {
     if (gitRaw(root, ["cat-file", "-e", `${ref}^{commit}`]).status !== 0) {
       return { kind: "unknown-commit", ref };
diff --git a/.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts b/.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts
new file mode 100644
index 000000000..04864287b
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts
@@ -0,0 +1,89 @@
+import * as childProcess from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { runCommand } from "../lib";
+import { runsCommand } from "./runs";
+
+vi.mock("node:child_process", { spy: true });
+
+const dirs: string[] = [];
+afterEach(() => {
+  vi.restoreAllMocks();
+  vi.clearAllMocks();
+  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+function fixture(): string {
+  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-month-boundary-")));
+  dirs.push(root);
+  return root;
+}
+
+async function call(root: string, args: string[]) {
+  const errors: string[] = [];
+  try {
+    const code = await runCommand(["runs", ...args, "--json"], [runsCommand], {
+      cwd: root,
+      classicVerbs: new Set(),
+      io: { stdout: () => {}, stderr: (text) => errors.push(text) },
+      journal: { call: () => {}, failure: () => {} },
+    });
+    return { code, error: errors.join("") };
+  } catch (error) {
+    if (!(error instanceof Error) || error.message !== "fixture external lookup boundary") {
+      throw error;
+    }
+    return { code: 1, error: error.message };
+  }
+}
+
+describe("run caller month boundaries", () => {
+  it("gate refuses an all-months value before Git or CI lookup", async () => {
+    const root = fixture();
+    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
+      throw new Error("fixture external lookup boundary");
+    });
+    const args = [
+      "gate",
+      "--pr=7",
+      "--validated=fixture-head",
+      "--fid=1057-fixture",
+      "--repo=example/repo",
+    ];
+    const refused = await call(root, [...args, "--month=*"]);
+    expect(refused.code).toBe(2);
+    expect(refused.error).toContain("--month");
+    expect(lookup).not.toHaveBeenCalled();
+    const valid = await call(root, [...args, "--month=202611"]);
+    expect(lookup).toHaveBeenCalled();
+    expect(valid.error).toContain("fixture external lookup boundary");
+  });
+
+  it("revalidate refuses an all-months value before Git or CI lookup", async () => {
+    const root = fixture();
+    const lookup = vi.spyOn(childProcess, "spawnSync").mockImplementation(() => {
+      throw new Error("fixture external lookup boundary");
+    });
+    const args = [
+      "revalidate",
+      "--pr=7",
+      "--entry-head=fixture-entry",
+      "--code-head=fixture-code",
+      "--branch=feat/1057-fixture",
+      "--fid=1057-fixture",
+      "--repo=example/repo",
+      "--file=fixture-status.jsonl",
+    ];
+    const refused = await call(root, [...args, "--month=*"]);
+    expect(refused.code).toBe(2);
+    expect(refused.error).toContain("--month");
+    expect(lookup).not.toHaveBeenCalled();
+    const valid = await call(root, [...args, "--month=202611"]);
+    expect(lookup).toHaveBeenCalled();
+    expect(valid.error).toContain("fixture external lookup boundary");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/runs.ts b/.bkit/core/engine/commands/workflow/runs.ts
index e2fd965ef..30d3f234f 100644
--- a/.bkit/core/engine/commands/workflow/runs.ts
+++ b/.bkit/core/engine/commands/workflow/runs.ts
@@ -70,6 +70,7 @@ import { fetchRemoteRef, pushBranch } from "./branches.js";
 import {
   activeRecord,
   appendRecordCommit,
+  checkMonthFid,
   checkOnlyBookkeeping,
   commitOwnSet,
   markRecordPushed,
@@ -2382,6 +2383,12 @@ function logResolvedPrRepo(
 
 async function runGate(ctx: RunContext): Promise<number> {
   const f = ctx.flags;
+  const month = str(f.month);
+  const fid = str(f.fid);
+  if (month !== undefined && !/^[0-9]{6}$/.test(month))
+    throw new CommandError(EXIT.USAGE, "--month must be six digits (YYYYMM)");
+  if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+    throw new CommandError(EXIT.USAGE, "--fid must be a lowercase slug (letters, digits, hyphens)");
   if (f.wait === true && f.squashOf === undefined)
     throw new CommandError(EXIT.USAGE, "--wait needs --squash-of");
   const freshBase = f.freshBase === true;
@@ -2812,6 +2819,7 @@ async function runGate(ctx: RunContext): Promise<number> {
 
 async function runRevalidate(ctx: RunContext): Promise<number> {
   const f = ctx.flags;
+  checkMonthFid(String(f.month), String(f.fid));
   const repoFlag = str(f.repo);
   const d = deps(ctx, repoFlag);
   const foreign = isForeignRepo(ctx.cwd, repoFlag);
diff --git a/.bkit/version b/.bkit/version
index 1277698e5..6a6af822b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "90c04829bd2427b22b1ea180e767cae7b4577088bac7d9ee3042758945ed4f5c",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "fd696c1d41a0df538b601719c4709643164d1a6461018c06ff8cf47c271c656a",
+    ".bkit/workflows.md": "f4c3ab6c9ff8ac92d95552fdbf326392be187ce8b9382b91ae9070676f35a7e1",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 9f51c2a7d..41f323dbe 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -144,7 +144,8 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
 - **`bkit-auto` CI_DEV mode (`bkit runs context`):** a post-merge `dev` CI failure has no open PR to read, so `bkit-cloud.yml` passes the `{FID}` slug instead of a PR number and `runs context` discriminates on `{ARG}` shape (numeric → PR, else slug). The slug is untrusted at the same level as the PR-body marker — it arrives from a commit-message scope on `dev` and the cloud-side `ARG` guard permits `.` and `/` — so the `any` allowlist is asserted (exit 9) before `{FID}` reaches `docs/plans/{YYYYMM}/logs/{FID}/`, `.worktrees/{FID}`, or the `/bkit-debug {FID} {REF}` dispatch. `prNumber`, `prUrl` and `runId` are printed null rather than filled with a `(merged)` sentinel: the Step 1 comment drops its PR and run links in CI_DEV, and a sentinel would render a broken link. The open check (exit 7) and the CI-run lookup (exit 8) are on the CI path only. The CI-run lookup asks `gh run list` for the runs of the test workflow (`bkit.testing.ciWorkflow`) on the PR branch at the PR head commit, and takes the newest one for ship and the newest one that finished with `failure`, `timed_out` or `startup_failure` for debug, so debug is never handed a green run or a run of another workflow. A repo with no declared test workflow lists the runs of every workflow at that commit and applies the same failed-only rule for debug. Exit 8 means no such run exists, and its message names the workflow and the commit.
 - **Auto-route marker derivation is fence-local (build Step 16, debug Step 11, ship Step 10):** every site re-reads the issue's labels (`bkit issues fetch --outbox`, the tracker MCP on exit 80) and hands them as `{LABEL_FLAGS}` to the command that writes the commit — `bkit workflows close --label=` (build / debug close commit), `bkit runs dispatch --label=` (the gate's re-trigger commit), `bkit prs merge --label=` (ship's squash subject) — which appends ` bkit [auto route]` on an exact `bkit:auto` match. No site makes a `gh` call. Two other shapes do not work, so do not use them: `${LABELS:-}` (an MCP-derived template value that is never assigned as a shell variable, so it always expands empty), and a `mktemp` path published via `$GITHUB_ENV` (the runner applies `$GITHUB_ENV` only between Action steps, while every agent Bash tool call in a cloud dispatch runs inside the one `claude-code-action` step). The exact label match mirrors the kill switch in `bkit-cloud.yml`, the marker's only consumer, so `bkit:auto-paused` / `no-bkit:auto` cannot arm the route. No tracker (`none`) passes no labels and leaves the subject unchanged. The marker becomes permanent `dev` history; that is inherent to reading `head_commit.message` and is not cleaned up later. Any resulting cross-session `/bkit-debug` dispatch loop is capped by `MAX_DEV_DISPATCH_ATTEMPTS` (a workflow-level env in `bkit-cloud.yml`, held equal to `bkit counters max` by `counters.test.ts`).
-- **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is.
+- **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
+- **Bookkeeping selection:** `bkit ledgers commit --path` names one literal file, including punctuation in its filename, and refuses directories. Only `bkit ci bookkeeping-push` enables the checker's all-months exemption, through its explicit caller allowance.
 - **Ship Step 7 never prunes `bkit-*` skills:** they are bkit render output (Codex host workflow entry points), absent from `.agents/skills.md`. `bkit skills prune` keeps every `bkit-*` skill; without that guard every ship uninstalls them. A missing `.agents/skills.md` skips the prune with a warning (`skipped: "no-registry"`) rather than uninstall everything; a failed uninstall is warned and listed in `failed`. Both exit 0: pruning is housekeeping, so the ship carries on and still closes.
 - **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit and the Step 12 fix commit, each stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
 - **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container.
diff --git a/dist/commands/ci/ci.js b/dist/commands/ci/ci.js
index 33be2860d..4f6680448 100644
--- a/dist/commands/ci/ci.js
+++ b/dist/commands/ci/ci.js
@@ -802,7 +802,13 @@ function bookkeepingPush(ctx) {
         return result("no-remote-head", EXIT.NO, [], "the remote holds no head for this branch — nothing to carry CI forward from");
     }
     // Every plan month: the hook knows the branch, not the run's `{YYYYMM}`.
-    const check = checkOnlyBookkeeping(top.stdout, { month: "*", fid, from, to: toRef });
+    const check = checkOnlyBookkeeping(top.stdout, {
+        month: "*",
+        fid,
+        from,
+        to: toRef,
+        allowAnyMonth: true,
+    });
     switch (check.kind) {
         case "ok":
             return result(null, EXIT.OK, [], `every file changed in ${from}..${toRef} is bookkeeping`);
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 9f6c8b54c..a1ac48735 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -380,6 +380,10 @@ function subdirs(dir) {
  * and folds with `ledgers/status.ts`, so it never imports a `commands/**` module.
  */
 export function resolveActiveRun(opts) {
+    if ((opts.fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(opts.fid)) ||
+        (opts.month !== undefined && !/^[0-9]{6}$/.test(opts.month))) {
+        return undefined;
+    }
     // A `--file` that is a run's `status.jsonl` names that run; any other file (a plan or
     // design doc) says nothing about the run and falls through to `--fid` and the scan.
     if (opts.file !== undefined && path.basename(opts.file) === "status.jsonl") {
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index bd03bd5f1..060b5944f 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -127,7 +127,7 @@ const required = (ctx, name) => {
  * The shape check every bookkeeping path is built from: a six-digit month and a lowercase slug
  * FID, so neither can widen a pathspec or climb out of the log folder. `commitBookkeeping` and
  * `checkOnlyBookkeeping` run it themselves, so every caller is covered; `month` = `*` is the
- * one exemption, for the CI hook. `FID_PATTERNS` is read at call time only, because `fids.ts`
+ * one exemption, explicitly enabled by `ci bookkeeping-push`. `FID_PATTERNS` is read at call time only, because `fids.ts`
  * imports this module through `locks.ts`.
  */
 export const checkMonthFid = (month, fid, anyMonth = false) => {
@@ -705,7 +705,7 @@ export const ledgersCommand = {
                 {
                     name: "path",
                     type: "string",
-                    help: "commit this one path alone, relative to --root (commit modes only; no --scope)",
+                    help: "commit this one literal file, relative to --root (commit modes only; no --scope; directories refused)",
                 },
                 {
                     name: "squash-of",
@@ -953,15 +953,37 @@ export const ledgersCommand = {
         },
     },
 };
-/** Commit one named path alone: `git add` it, then `git commit -- <path>`. */
+/** Commit one literal file, preserving every other index entry. */
 function commitOnePath(o, log) {
     const { root, mode, message } = o;
     const rel = o.path;
     const abs = path.resolve(root, rel);
     const inside = path.relative(root, abs);
-    if (inside === "" || inside.startsWith("..") || path.isAbsolute(inside)) {
+    if (inside === "" ||
+        inside === ".." ||
+        inside.startsWith(`..${path.sep}`) ||
+        path.isAbsolute(inside)) {
         throw new CommandError(EXIT_EMPTY, `--path is outside the checkout: ${rel}`);
     }
+    const tracked = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", inside]);
+    const headEntry = gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", inside]);
+    const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
+    if (tracked.status !== 0 ||
+        tracked.stdout.split("\0").some((name) => name !== "" && name !== inside) ||
+        headEntry.stdout.startsWith("040000 tree ") ||
+        (stat !== undefined && !stat.isFile() && !stat.isSymbolicLink()) ||
+        (stat === undefined && tracked.stdout !== `${inside}\0`)) {
+        throw new CommandError(EXIT_STAGE, `--path must name one file: ${inside}`);
+    }
+    for (let parent = path.dirname(inside); parent !== "."; parent = path.dirname(parent)) {
+        const indexedParent = gitRaw(root, ["--literal-pathspecs", "ls-files", "-z", "--", parent]);
+        const headParent = gitRaw(root, ["cat-file", "-t", `HEAD:${parent}`]);
+        if (indexedParent.status !== 0 ||
+            indexedParent.stdout.split("\0").includes(parent) ||
+            (headParent.status === 0 && headParent.stdout.trim() !== "tree")) {
+            throw new CommandError(EXIT_STAGE, `--path replaces a tracked file ancestor: ${parent}`);
+        }
+    }
     const done = (outcome, sha) => ({
         outcome,
         commit: sha,
@@ -972,15 +994,16 @@ function commitOnePath(o, log) {
     if (isIgnoredPath(root, inside)) {
         throw new CommandError(EXIT_STAGE, `--path is gitignored, refusing to stage it: ${inside}`);
     }
-    const add = gitRaw(root, ["add", "--", inside]);
+    const add = gitRaw(root, ["--literal-pathspecs", "add", "--", inside]);
     if (add.status !== 0)
         throw new CommandError(EXIT_STAGE, `'git add' failed: ${add.stderr}`);
     if (mode === "commit" &&
-        gitRaw(root, ["diff", "--cached", "--quiet", "--", inside]).status === 0) {
+        gitRaw(root, ["--literal-pathspecs", "diff", "--cached", "--quiet", "--", inside]).status === 0) {
         log(`nothing to commit at ${inside}`);
         return done("nothing-to-commit", null);
     }
     const made = gitRaw(root, [
+        "--literal-pathspecs",
         "commit",
         ...(mode === "commit-allow-empty" ? ["--allow-empty"] : []),
         "-m",
@@ -2005,7 +2028,7 @@ function copy(from, to) {
  * check for `ledgers only-bookkeeping` and the ship gate's carry-forward.
  */
 export function checkOnlyBookkeeping(root, o) {
-    checkMonthFid(o.month, o.fid, true);
+    checkMonthFid(o.month, o.fid, o.allowAnyMonth === true);
     for (const ref of [o.from, o.to]) {
         if (gitRaw(root, ["cat-file", "-e", `${ref}^{commit}`]).status !== 0) {
             return { kind: "unknown-commit", ref };
diff --git a/dist/commands/workflow/runs.js b/dist/commands/workflow/runs.js
index e00bd9598..5351ce09d 100644
--- a/dist/commands/workflow/runs.js
+++ b/dist/commands/workflow/runs.js
@@ -29,7 +29,7 @@ import { TIMEOUTS } from "../../shared/timeouts.js";
 import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } from "./fids.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { fetchRemoteRef, pushBranch } from "./branches.js";
-import { activeRecord, appendRecordCommit, checkOnlyBookkeeping, commitOwnSet, markRecordPushed, readRecord, retriggerCommit, } from "./ledgers.js";
+import { activeRecord, appendRecordCommit, checkMonthFid, checkOnlyBookkeeping, commitOwnSet, markRecordPushed, readRecord, retriggerCommit, } from "./ledgers.js";
 import { closeTransportRow, crossCheckFile, devRequiresChecks, prRepoSlug, probePr, validPrFacts, } from "./prs.js";
 import { originOwnerRepo, resolveOwnerRepo, splitSlug } from "./repo.js";
 import { restateOutcome } from "./run-facts.js";
@@ -1785,6 +1785,12 @@ function logResolvedPrRepo(repoFlag, prNumber, pr, log) {
 }
 async function runGate(ctx) {
     const f = ctx.flags;
+    const month = str(f.month);
+    const fid = str(f.fid);
+    if (month !== undefined && !/^[0-9]{6}$/.test(month))
+        throw new CommandError(EXIT.USAGE, "--month must be six digits (YYYYMM)");
+    if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+        throw new CommandError(EXIT.USAGE, "--fid must be a lowercase slug (letters, digits, hyphens)");
     if (f.wait === true && f.squashOf === undefined)
         throw new CommandError(EXIT.USAGE, "--wait needs --squash-of");
     const freshBase = f.freshBase === true;
@@ -2175,6 +2181,7 @@ async function runGate(ctx) {
 // ---------------------------------------------------------------------------
 async function runRevalidate(ctx) {
     const f = ctx.flags;
+    checkMonthFid(String(f.month), String(f.fid));
     const repoFlag = str(f.repo);
     const d = deps(ctx, repoFlag);
     const foreign = isForeignRepo(ctx.cwd, repoFlag);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 70b60e65e..e3d8b71fc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 231 | 140 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 212 | 130 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 212 | 130 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 212 | 130 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 234 | 143 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 214 | 132 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 214 | 132 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 214 | 132 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 214 | 132 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 72f86d043..074884e85 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -616,3 +616,8 @@
 {"schema":3,"ts":1795156559997,"firstTs":1795156559997,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-bkit-core-engine-commands-workflow-workflows-ts-1813","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A leftover tip can bring back an older version of a ledger row that `dev` has rewritten, when the local checkout still holds the older line.","description":"`keepHeldLedgerLines` keeps a line that the tip adds when the same line is in the same ledger file in the run's checkout. A stale checkout that still holds a row's older version therefore lets the tip add that version again below the rewritten row. Readers fold a ledger by `key` and keep the row with the latest `ts`, so the rewritten row still wins. The case also covers a flush that runs from a different clone than the failed run: lines that clone does not hold stay out of `dev`.","source":".bkit/core/engine/commands/workflow/workflows.ts:1813","status":"OPEN"}
 {"schema":3,"ts":1795156559998,"firstTs":1795156559998,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-bkit-core-engine-commands-workflow-workflows-test-ts-close-flush","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"testing","severity":"LOW","reason":"low-severity","summary":"The outside review drove only the ship FAILED flush; the `close --flush` route (`ship-close/{FID}`) and a merge on a Linux file system were checked from reading only.","description":"The review's fixtures ran `bkit workflows handover --workflow=ship --flush` against a remote that refuses `dev`. The `ship-close/{FID}` route calls the same `closePr`, and was not run through a fixture. The refusal of two names that differ only in Unicode normal form was run on macOS, where `git merge` also stops; on a Linux file system only the engine check stands between the tip and `dev`, and that run was not made. The outside reviewer's mutation runs were valid for the path allow-list only.","source":".bkit/core/engine/commands/workflow/workflows.test.ts","status":"OPEN"}
 {"schema":3,"ts":1795156559999,"firstTs":1795156559999,"updates":1,"kind":"deferral","key":"1042-ship-s-pr-review-low-docs-security-md-93","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1042","1042-ship-s-pr","https://github.com/cbartens/bkit/issues/1042"],"type":"issue","category":"docs","severity":"LOW","reason":"low-severity","summary":"`docs/security.md` says a landing's content is checked only by the local landing gate, while `bkit-trivy.yml` also scans on a schedule and on the release PR.","description":"The sentence under \"No workflow on a `[skip ci]` push to `dev`\" holds for the push to `dev` itself. It reads as if nothing else ever scans the content. The smallest fix writes \"on `dev`, only the local landing gate\" and names the scheduled scan.","source":"docs/security.md:93","status":"OPEN"}
+{"schema":3,"ts":1795574324745,"firstTs":1794997663046,"updates":2,"kind":"deferral","key":"1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1309","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","model":"gpt-6.1-sol","modelSource":"observed","host":"codex"},"references":["1035-ledger-commit-outbox","https://github.com/cbartens/bkit/issues/1057",".bkit/core/.bkit/workflows.md","1057-ledger-commit-accepts-the-lock-recreate-race"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A writer that re-creates a tracked lock between the deleted-file listing and the commit gets its live lock body committed as a modification","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:1309: A writer that re-creates a tracked lock between the deleted-file listing and the commit gets its live lock body committed as a modification. Done when: The owner decides whether to accept this narrow race and say so in the `.bkit/core/.bkit/workflows.md` bullet (which now states a changed lock is never staged), or to commit lock deletions through an index-only path (a temporary index with `update-index --force-remove`). No surgical edit closes the window, because `git add --pathspec-from-file` and `git commit --pathspec-from-file` both re-read each listed path from the working tree, so no agent can choose between documenting the race and redesigning the commit path.","source":".bkit/core/engine/commands/workflow/ledgers.ts:1309","status":"CLOSED","remediation":"The bookkeeping contract documents the accepted tracked-lock recreation race and states that the next ledger commit after release commits the deletion."}
+{"schema":3,"ts":1795574324749,"firstTs":1794997663048,"updates":2,"kind":"deferral","key":"1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-decisions-test-ts-1698","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","model":"gpt-6.1-sol","modelSource":"observed","host":"codex"},"references":["1035-ledger-commit-outbox","https://github.com/cbartens/bkit/issues/1057",".bkit/core/engine/commands/workflow/decisions.test.ts","docs/plans/202611/logs/1057-ledger-commit-leftovers/build-plan-tasks-1-log.md","docs/plans/202611/logs/1057-ledger-commit-leftovers/build-pending-mutation.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The pending climb test plants its decision file at logs/other-run while --fid=../other-run resolves to docs/plans/202610/other-run, so its no-deferral-row check passes even with the guard removed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.test.ts:1698: The pending climb test plants its decision file at logs/other-run while --fid=../other-run resolves to docs/plans/202610/other-run, so its no-deferral-row check passes even with the guard removed. Done when: The fixture sits where the climbing `--fid` resolves (`docs/plans/202610/other-run/build-decision-1-1.md`, or the test passes `--fid=../logs/other-run`), and a control assertion proves the resolved folder holds the planted file, so removing the guard fails the test on the listed item and the written deferral row, not only on the exit code.","source":".bkit/core/engine/commands/workflow/decisions.test.ts:1698","status":"CLOSED","remediation":"The pending refusal test uses a benign invalid slug, asserts that decision lookup is untouched and both fixture files stay byte-identical, and proves a valid slug lists the actionable planted decision. Isolated guard-omission evidence is recorded in the implementation log."}
+{"schema":3,"ts":1795574324750,"firstTs":1794997663049,"updates":2,"kind":"deferral","key":"1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","model":"gpt-6.1-sol","modelSource":"observed","host":"codex"},"references":["1035-ledger-commit-outbox","https://github.com/cbartens/bkit/issues/1057",".bkit/core/engine/commands/lib.ts",".bkit/core/engine/commands/lib-boundaries.test.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A refused `bkit ledgers commit`, `bkit ledgers only-bookkeeping` or `bkit decisions pending` with `--fid=../../202610/logs/other-run` still appends an `engine-call` row to that other run's `status.jsonl`, because the dispatcher's journal resolves the raw `--fid` into a path before the handler's check runs","description":"LOW build challenge finding at .bkit/core/engine/commands/lib.ts:575: A refused `bkit ledgers commit`, `bkit ledgers only-bookkeeping` or `bkit decisions pending` with `--fid=../../202610/logs/other-run` still appends an `engine-call` row to that other run's `status.jsonl`, because the dispatcher's journal resolves the raw `--fid` into a path before the handler's check runs. Done when: `resolveActiveRun` returns `undefined` when `--fid` fails `/^[a-z0-9][a-z0-9-]*$/`, or when `--month` is given and is not six digits. It returns no run at all in that case, and never falls through to the cwd scan, which would pick the single IN_PROGRESS run and attribute the call to it. A refused call with a climbing `--fid` then leaves every `status.jsonl` byte-identical, which makes the plan's Narrative (\"before git or the file system is touched\") and the `docs/testing.md` `commands/lib.test.ts` row (\"`--fid` never matches another feature's run\") true. The existing `resolveActiveRun` cases still pass.","source":".bkit/core/engine/commands/lib.ts:575","status":"CLOSED","remediation":"resolveActiveRun validates supplied FID and month shapes before status-file lookup, Git access or directory scanning. Mocked boundary tests cover invalid identifiers and retain a valid engine-call journaling control."}
+{"schema":3,"ts":1795574324751,"firstTs":1795002530088,"updates":2,"kind":"deferral","key":"1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2393","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","model":"gpt-6.1-sol","modelSource":"observed","host":"codex"},"references":["1035-ledger-commit-outbox","https://github.com/cbartens/bkit/issues/1057",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/commands/workflow/runs.ts",".bkit/core/engine/commands/ci/ci.ts",".bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `--month=*` passed to `bkit runs gate --validated` or `bkit runs revalidate` is still accepted and widens the FID's bookkeeping allow-list to every month bucket, because `checkOnlyBookkeeping` grants the CI hook's wildcard exemption to every caller","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2393: A `--month=*` passed to `bkit runs gate --validated` or `bkit runs revalidate` is still accepted and widens the FID's bookkeeping allow-list to every month bucket, because `checkOnlyBookkeeping` grants the CI hook's wildcard exemption to every caller. Done when: `checkOnlyBookkeeping` accepts `month` = `*` only when its caller opts in, and only `bookkeepingPush` in `.bkit/core/engine/commands/ci/ci.ts` opts in; `bkit runs gate --validated --month=*` and `bkit runs revalidate --month=*` exit 2 naming `--month` before any CI lookup or carry-forward, `bkit ci bookkeeping-push` still checks every month, and the `checkMonthFid` comment names the one caller that opts in.","source":".bkit/core/engine/commands/workflow/ledgers.ts:2393","status":"CLOSED","remediation":"checkOnlyBookkeeping requires an explicit allowAnyMonth option for the all-months value. bookkeepingPush is the sole production opt-in. Gate and revalidate validate month and FID before Git or CI lookup."}
+{"schema":3,"ts":1795574324752,"firstTs":1795002530089,"updates":2,"kind":"deferral","key":"1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1180","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"utility:bkit-utility-update-deferrals","subagent":"bkit-utility-update-deferrals","model":"gpt-6.1-sol","modelSource":"observed","host":"codex"},"references":["1035-ledger-commit-outbox","https://github.com/cbartens/bkit/issues/1057",".bkit/core/engine/commands/workflow/ledgers.ts",".bkit/core/engine/commands/workflow/ledger-boundaries.test.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit ledgers commit --path='*' --mode=commit` (or `--path=':(top)'`, `--path='docs/*.md'`) sweeps every changed and untracked file in the checkout into one bookkeeping commit, because `commitOnePath` hands the `--path` value to `git add --` and `git commit --` as a pathspec pattern, not a literal path; this is the same widening the build closes for `--fid`, on the same command","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:1180: `bkit ledgers commit --path='*' --mode=commit` (or `--path=':(top)'`, `--path='docs/*.md'`) sweeps every changed and untracked file in the checkout into one bookkeeping commit, because `commitOnePath` hands the `--path` value to `git add --` and `git commit --` as a pathspec pattern, not a literal path; this is the same widening the build closes for `--fid`, on the same command. Done when: `commitOnePath` passes `--path` to both `git add` and `git commit` as one literal path, for example with the `:(literal)` prefix or `--literal-pathspecs`. A `*`, `?`, `[` or `:(...)` in the value then matches only a file with that exact name. `--path='*'` in a checkout with no file named `*` commits nothing and leaves HEAD and the index unchanged, and every existing `bkit ledgers commit --path` case still passes.","source":".bkit/core/engine/commands/workflow/ledgers.ts:1180","status":"CLOSED","remediation":"commitOnePath applies Git literal pathspec handling to add, cached diff and commit and checks that the explicit path identifies one file. Boundary tests retain HEAD and index for missing literal names and verify real metacharacter filenames commit alone."}
