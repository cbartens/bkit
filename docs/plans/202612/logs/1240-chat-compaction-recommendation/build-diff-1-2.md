diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 5b3339a92..7220dae0f 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -475,6 +475,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - any `manage-*`, which only `bkit manage` writes.
   - Refused old names: `owner-directed-fix`, `owner-directed-fix-detail`, `owner-authorized-continuation`, `owner-signoff-verbal`, `owner-direction-change` and `manager-directed-fix`.
 - Every other kebab-case type outside the folded, engine-only and reserved sets stays free (for example `ship-merge-ci`).
+- Engine-only `compaction-advice` rows are written solely by `bkit steps finish` (`bkit status row` refuses `--type=compaction-advice` and points to `steps finish`). Shape: `{type: "compaction-advice", workflow, at, step, stepLabel?, platform, session, result}` where `session` is a chat fingerprint, `result` is `advised` (`size`, `window`, `posted`, optional `stepLabel`), `delivered`, or `unreadable` (`reason`: `missing|unparseable|no-tokens|oversize-record`). Never carries raw transcript text.
 
 ## `engine-action` rows
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 10aeacd49..6ec410fdf 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -314,6 +314,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
+| `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. Written only by `bkit steps finish` (before `writeStepRow` so the step commit carries it); `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised` (carrying `size`, `window`, `posted` and optional `stepLabel` for carried comments), `delivered` (written when a later posted step comment carries an unposted `advised` sentence) or `unreadable` (`reason`: `missing\|unparseable\|no-tokens\|oversize-record`). Not folded; step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -343,6 +344,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `engine-action` | the verb that acts (`steps finish --post`), before its own row and commit |
 | `challenge-gate` | `bkit challenge gate --file=` |
 | `test-run` | `bkit tests run --file= --workflow= --step= [--attempt=]` |
+| `compaction-advice` | `bkit steps finish` (automatic on `recommend-once` hosts; disabled by `BKIT_COMPACTION_ADVICE=off`) |
 
 Ship's own audit rows (`ship-merged-on-entry`, `ship-revalidate-dispatch`, `ship-revalidate-timeout`, `ship-gate-refusal`, `ship-merge-ci`) are written with `bkit status row` in the block that decides them. No workflow block appends to `status.jsonl` or `.bkit/issues.jsonl` with `>>`.
 
diff --git a/.bkit/core/engine/commands/conventions.test.ts b/.bkit/core/engine/commands/conventions.test.ts
index ad48167ef..fc9febc97 100644
--- a/.bkit/core/engine/commands/conventions.test.ts
+++ b/.bkit/core/engine/commands/conventions.test.ts
@@ -188,6 +188,8 @@ const HELPER_SOURCES = new Set([
   path.join("commands", "workflow", "tests-base.ts"),
   // The JUnit reader and one-file test runner, read by `tests` and the base-commit check.
   path.join("commands", "workflow", "junit.ts"),
+  // Per-host compaction state lookup and once-per-chat advice helper, read by `steps` and `run-facts`.
+  path.join("commands", "workflow", "compaction-advice.ts"),
   // The pinned-checksum check behind `ci pins`.
   path.join("commands", "ci", "pins.ts"),
   // Committed-tree gate receipts used by `ci push-gate`.
diff --git a/.bkit/core/engine/commands/workflow/compaction-advice.test.ts b/.bkit/core/engine/commands/workflow/compaction-advice.test.ts
new file mode 100644
index 000000000..e60ff8d2e
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/compaction-advice.test.ts
@@ -0,0 +1,495 @@
+import fs from "node:fs";
+import os from "node:os";
+import path from "node:path";
+import { DatabaseSync } from "node:sqlite";
+
+import { afterEach, beforeEach, describe, expect, it } from "vitest";
+
+import { chatFingerprint } from "../../shared/chats";
+import {
+  COMPACTION_HOST_TABLE,
+  compactionStateFor,
+  finalizeCompactionAdvice,
+  formatCompactionSentence,
+  prepareCompactionAdvice,
+} from "./compaction-advice";
+
+let tmp = "";
+let repoDir = "";
+let statusPath = "";
+
+beforeEach(() => {
+  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-compaction-advice-"));
+  repoDir = path.join(tmp, "repo");
+  fs.mkdirSync(path.join(repoDir, ".git"), { recursive: true });
+  fs.writeFileSync(
+    path.join(repoDir, "package.json"),
+    JSON.stringify({ name: "fixture", bkit: { autoCompactWindow: 300000 } }),
+    "utf8",
+  );
+  statusPath = path.join(tmp, "status.jsonl");
+  fs.writeFileSync(statusPath, "", "utf8");
+});
+
+afterEach(() => {
+  fs.rmSync(tmp, { recursive: true, force: true });
+});
+
+function writeAgyTranscript(rootDir: string, id: string, input: number, cacheRead: number): void {
+  const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(
+    file,
+    JSON.stringify({
+      type: "PLANNER_RESPONSE",
+      created_at: "2026-10-19T01:00:00Z",
+      model: "gemini-3.5-pro",
+      input_tokens: input,
+      cache_read_tokens: cacheRead,
+    }) + "\n",
+    "utf8",
+  );
+}
+
+function writeOpencodeDb(
+  dbPath: string,
+  sessionId: string,
+  input: number,
+  cacheRead: number,
+): void {
+  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
+  const db = new DatabaseSync(dbPath);
+  db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+    version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+    create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+    time_updated integer, data text)`);
+  db.prepare(
+    "insert into session_v2 values (?, 'p', null, ?, 't', '2.1.4', 'build', 1000, 2000, 2000, 'succeeded')",
+  ).run(sessionId, repoDir);
+  db.prepare("insert into session_message values ('m1', ?, 'assistant', 1, 1500, 1500, ?)").run(
+    sessionId,
+    JSON.stringify({
+      id: "a1",
+      tokens: { input, output: 20, cache: { read: cacheRead, write: 500 } },
+    }),
+  );
+  db.close();
+}
+
+function readJsonl(file: string): Array<Record<string, unknown>> {
+  return fs
+    .readFileSync(file, "utf8")
+    .split("\n")
+    .filter((l) => l.trim().length > 0)
+    .map((l) => JSON.parse(l) as Record<string, unknown>);
+}
+
+describe("compaction-advice", () => {
+  it("compactionStateFor maps every platform and override combination to native, recommend-once, or limitation", () => {
+    expect(COMPACTION_HOST_TABLE).toBeDefined();
+    expect(compactionStateFor("claude-code", false)).toBe("native");
+    expect(compactionStateFor("claude-code", true)).toBe("native");
+    expect(compactionStateFor("codex", false)).toBe("native");
+    expect(compactionStateFor("codex", true)).toBe("native");
+    expect(compactionStateFor("antigravity", true)).toBe("native");
+    expect(compactionStateFor("antigravity", false)).toBe("recommend-once");
+    expect(compactionStateFor("opencode", false)).toBe("recommend-once");
+    expect(compactionStateFor("opencode", true)).toBe("recommend-once");
+    expect(compactionStateFor("cursor", false)).toBe("limitation");
+    expect(compactionStateFor("cursor", true)).toBe("limitation");
+    expect(compactionStateFor("unknown", false)).toBe("limitation");
+    expect(compactionStateFor(undefined, false)).toBe("limitation");
+  });
+
+  it("prepareCompactionAdvice returns null for kill switch, paused rebase, unknown chat, native host, and limitation host", () => {
+    const appDataDir = path.join(tmp, "agy-guards");
+    writeAgyTranscript(appDataDir, "conv-guard", 10000, 310000);
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+    const base = {
+      chat: { platform: "antigravity" as const, id: "conv-guard" },
+      runRows: [],
+      step: "plan-review",
+      stepLabel: "4",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir } as NodeJS.ProcessEnv,
+      log,
+    };
+
+    // Kill switch off -> null.
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        env: { ...base.env, BKIT_COMPACTION_ADVICE: "off" },
+      }),
+    ).toBeNull();
+
+    // Native host (override set, claude-code, codex) -> null.
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        env: { ...base.env, AGY_CLI_AUTO_COMPACT_OVERRIDE: "300000" },
+      }),
+    ).toBeNull();
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        chat: { platform: "claude-code", id: "cl-1" },
+      }),
+    ).toBeNull();
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        chat: { platform: "codex", id: "cx-1" },
+      }),
+    ).toBeNull();
+
+    // Limitation host (cursor) and unknown chat / missing id -> null.
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        chat: { platform: "cursor", id: "cu-1" },
+      }),
+    ).toBeNull();
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        chat: { platform: "unknown" },
+      }),
+    ).toBeNull();
+    expect(
+      prepareCompactionAdvice({
+        ...base,
+        chat: { platform: "antigravity" },
+      }),
+    ).toBeNull();
+
+    // Paused rebase -> null.
+    fs.mkdirSync(path.join(repoDir, ".git", "rebase-merge"), { recursive: true });
+    expect(prepareCompactionAdvice(base)).toBeNull();
+    expect(logs).toEqual([]);
+  });
+
+  it("prepareCompactionAdvice stays silent below window and fires once per chat fingerprint per run with no re-arm", () => {
+    const appDataDir = path.join(tmp, "agy-once");
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+
+    // Below window -> null.
+    writeAgyTranscript(appDataDir, "conv-once", 50000, 249999);
+    expect(
+      prepareCompactionAdvice({
+        chat: { platform: "antigravity", id: "conv-once" },
+        runRows: [],
+        step: "plan-review",
+        stepLabel: "4",
+        cwd: repoDir,
+        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+        log,
+      }),
+    ).toBeNull();
+
+    // At/above window -> advised once.
+    writeAgyTranscript(appDataDir, "conv-once", 12480, 300000);
+    const first = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-once" },
+      runRows: [],
+      step: "plan-review",
+      stepLabel: "4",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+      log,
+    });
+    expect(first).toEqual({
+      kind: "advised",
+      sentence: formatCompactionSentence("4", 312480, 300000),
+      stepLabel: "4",
+      platform: "antigravity",
+      session: chatFingerprint("antigravity", "conv-once"),
+      size: 312480,
+      window: 300000,
+    });
+    expect(formatCompactionSentence("4", 312480, 300000)).toBe(
+      "Step 4: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
+    );
+
+    finalizeCompactionAdvice(first, {
+      statusPath,
+      workflow: "plan",
+      step: "plan-review",
+      commentPosted: true,
+      log,
+    });
+    const rows = readJsonl(statusPath);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      type: "compaction-advice",
+      workflow: "plan",
+      step: "plan-review",
+      stepLabel: "4",
+      platform: "antigravity",
+      session: chatFingerprint("antigravity", "conv-once"),
+      result: "advised",
+      size: 312480,
+      window: 300000,
+      posted: true,
+    });
+
+    // Later step in same chat (even if higher tokens) -> null (no re-arm).
+    writeAgyTranscript(appDataDir, "conv-once", 40000, 310000);
+    expect(
+      prepareCompactionAdvice({
+        chat: { platform: "antigravity", id: "conv-once" },
+        runRows: rows as never,
+        step: "plan-summary",
+        stepLabel: "5",
+        cwd: repoDir,
+        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+        log,
+      }),
+    ).toBeNull();
+    expect(logs).toEqual([]);
+  });
+
+  it("prepareCompactionAdvice carries a pending posted false advice row preserving stepLabel until a later step posts and writes delivered", () => {
+    const appDataDir = path.join(tmp, "agy-carry");
+    writeAgyTranscript(appDataDir, "conv-carry", 12480, 300000);
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+    const session = chatFingerprint("antigravity", "conv-carry");
+
+    const first = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-carry" },
+      runRows: [],
+      step: "plan-review",
+      stepLabel: "4",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+      log,
+    });
+    expect(first?.kind).toBe("advised");
+
+    // Step 4 did not post a comment -> posted: false.
+    finalizeCompactionAdvice(first, {
+      statusPath,
+      workflow: "plan",
+      step: "plan-review",
+      commentPosted: false,
+      log,
+    });
+    let rows = readJsonl(statusPath);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({ result: "advised", posted: false, stepLabel: "4" });
+
+    // Step 5 carries the sentence preserving Step 4's stepLabel.
+    const carried = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-carry" },
+      runRows: rows as never,
+      step: "plan-summary",
+      stepLabel: "5",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+      log,
+    });
+    expect(carried).toEqual({
+      kind: "carry",
+      sentence: formatCompactionSentence("4", 312480, 300000),
+      platform: "antigravity",
+      session,
+    });
+
+    // If Step 5 also fails to post -> no delivered row written.
+    finalizeCompactionAdvice(carried, {
+      statusPath,
+      workflow: "plan",
+      step: "plan-summary",
+      commentPosted: false,
+      log,
+    });
+    expect(readJsonl(statusPath)).toHaveLength(1);
+
+    // When Step 6 posts -> delivered row written.
+    finalizeCompactionAdvice(carried, {
+      statusPath,
+      workflow: "plan",
+      step: "plan-finalize",
+      commentPosted: true,
+      log,
+    });
+    rows = readJsonl(statusPath);
+    expect(rows).toHaveLength(2);
+    expect(rows[1]).toMatchObject({
+      type: "compaction-advice",
+      workflow: "plan",
+      step: "plan-finalize",
+      platform: "antigravity",
+      session,
+      result: "delivered",
+    });
+
+    // After delivered -> silent on later steps.
+    expect(
+      prepareCompactionAdvice({
+        chat: { platform: "antigravity", id: "conv-carry" },
+        runRows: rows as never,
+        step: "plan-close",
+        stepLabel: "7",
+        cwd: repoDir,
+        env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+        log,
+      }),
+    ).toBeNull();
+  });
+
+  it("prepareCompactionAdvice logs and records unreadable once per chat per run with the reason", () => {
+    const appDataDir = path.join(tmp, "agy-empty");
+    fs.mkdirSync(appDataDir, { recursive: true });
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+    const session = chatFingerprint("antigravity", "conv-missing");
+
+    const first = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-missing" },
+      runRows: [],
+      step: "build-a",
+      stepLabel: "2",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+      log,
+    });
+    expect(first).toMatchObject({
+      kind: "unreadable",
+      platform: "antigravity",
+      session,
+      reason: "missing",
+    });
+    expect(logs).toEqual([
+      `compaction advice: size unreadable for antigravity chat ${session} (missing)`,
+    ]);
+
+    finalizeCompactionAdvice(first, {
+      statusPath,
+      workflow: "build",
+      step: "build-a",
+      commentPosted: false,
+      log,
+    });
+    const rows = readJsonl(statusPath);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      type: "compaction-advice",
+      workflow: "build",
+      step: "build-a",
+      platform: "antigravity",
+      session,
+      result: "unreadable",
+      reason: "missing",
+    });
+
+    // Second call for same unreadable chat in same run -> silent, no duplicate log or row.
+    const second = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-missing" },
+      runRows: rows as never,
+      step: "build-b",
+      stepLabel: "3",
+      cwd: repoDir,
+      env: { ANTIGRAVITY_APP_DATA_DIR: appDataDir },
+      log,
+    });
+    expect(second).toBeNull();
+    expect(logs).toHaveLength(1);
+  });
+
+  it("prepareCompactionAdvice fires identically for an opencode session over the window", () => {
+    const ocDbPath = path.join(tmp, "oc", "opencode.db");
+    writeOpencodeDb(ocDbPath, "ses_over", 20000, 290000);
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+    const session = chatFingerprint("opencode", "ses_over");
+
+    const pending = prepareCompactionAdvice({
+      chat: { platform: "opencode", id: "ses_over" },
+      runRows: [],
+      step: "build-group",
+      stepLabel: "3",
+      cwd: repoDir,
+      env: {},
+      log,
+      opencodeDb: ocDbPath,
+    });
+    expect(pending).toEqual({
+      kind: "advised",
+      sentence: formatCompactionSentence("3", 310000, 300000),
+      stepLabel: "3",
+      platform: "opencode",
+      session,
+      size: 310000,
+      window: 300000,
+    });
+
+    finalizeCompactionAdvice(pending, {
+      statusPath,
+      workflow: "build",
+      step: "build-group",
+      commentPosted: true,
+      log,
+    });
+    const rows = readJsonl(statusPath);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      type: "compaction-advice",
+      platform: "opencode",
+      session,
+      result: "advised",
+      size: 310000,
+      window: 300000,
+      posted: true,
+    });
+    expect(logs).toEqual([]);
+  });
+
+  it("prepareCompactionAdvice and finalizeCompactionAdvice fail open on thrown errors with one stderr line", () => {
+    const prepLogs: string[] = [];
+    const prepared = prepareCompactionAdvice({
+      chat: { platform: "antigravity", id: "conv-throw" },
+      runRows: [],
+      step: "build-x",
+      stepLabel: "1",
+      cwd: repoDir,
+      env: {},
+      log: (m: string) => prepLogs.push(m),
+      readAntigravitySize: () => {
+        throw new Error("boom reader");
+      },
+    });
+    expect(prepared).toBeNull();
+    expect(prepLogs).toHaveLength(1);
+    expect(prepLogs[0]).toContain("compaction advice error (fail-open):");
+    expect(prepLogs[0]).toContain("boom reader");
+
+    // Passing a directory as statusPath forces fs.appendFileSync to throw EISDIR; must fail open.
+    const finLogs: string[] = [];
+    expect(() =>
+      finalizeCompactionAdvice(
+        {
+          kind: "advised",
+          sentence: formatCompactionSentence("1", 310000, 300000),
+          stepLabel: "1",
+          platform: "antigravity",
+          session: chatFingerprint("antigravity", "conv-throw"),
+          size: 310000,
+          window: 300000,
+        },
+        {
+          statusPath: tmp,
+          workflow: "build",
+          step: "build-x",
+          commentPosted: true,
+          log: (m: string) => finLogs.push(m),
+        },
+      ),
+    ).not.toThrow();
+    expect(finLogs).toHaveLength(1);
+    expect(finLogs[0]).toContain("compaction advice error (fail-open):");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/compaction-advice.ts b/.bkit/core/engine/commands/workflow/compaction-advice.ts
new file mode 100644
index 000000000..79cbd2978
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/compaction-advice.ts
@@ -0,0 +1,276 @@
+// commands/workflow/compaction-advice.ts — per-host compaction state lookup and fail-open
+// once-per-chat compaction recommendation helper.
+//
+// Leaf module strictly below `run-facts.ts` and `steps.ts` (zero workflow-command imports) so it
+// never enters the workflow ESM import cycle.
+
+import fs from "node:fs";
+
+import { rebasePaused } from "../../ledgers/journal.js";
+import {
+  COMPACTION_ADVICE_ROW,
+  appendLine,
+  type CompactionAdviceRow,
+  type StatusRow,
+} from "../../ledgers/status.js";
+import {
+  chatFingerprint,
+  readAntigravityContextSize,
+  readOpencodeContextSize,
+  type ContextSizeResult,
+  type Platform,
+  type UnreadableReason,
+} from "../../shared/chats.js";
+import { readBkitConfig } from "../../shared/settings.js";
+
+export type CompactionState = "native" | "recommend-once" | "limitation";
+
+export interface CompactionHostEntry {
+  readonly platform: Platform | "unknown";
+  readonly overrideSet: boolean;
+  readonly state: CompactionState;
+}
+
+/** Canonical per-host compaction policy; held in parity with `.bkit/providers.md`. */
+export const COMPACTION_HOST_TABLE: readonly CompactionHostEntry[] = [
+  { platform: "claude-code", overrideSet: false, state: "native" },
+  { platform: "codex", overrideSet: false, state: "native" },
+  { platform: "antigravity", overrideSet: true, state: "native" },
+  { platform: "antigravity", overrideSet: false, state: "recommend-once" },
+  { platform: "opencode", overrideSet: false, state: "recommend-once" },
+  { platform: "cursor", overrideSet: false, state: "limitation" },
+  { platform: "unknown", overrideSet: false, state: "limitation" },
+];
+
+export function compactionStateFor(
+  platform: Platform | "unknown" | undefined,
+  overrideSet: boolean,
+): CompactionState {
+  if (platform === "claude-code" || platform === "codex") return "native";
+  if (platform === "antigravity") return overrideSet ? "native" : "recommend-once";
+  if (platform === "opencode") return "recommend-once";
+  return "limitation";
+}
+
+export function formatCompactionSentence(stepLabel: string, size: number, window: number): string {
+  return `Step ${stepLabel}: context was ${size.toLocaleString("en-US")} tokens, over the ${window.toLocaleString("en-US")}-token window. If you are present, run /compact in this chat; the workflow carries on.`;
+}
+
+export type PendingCompactionAdvice =
+  | {
+      kind: "advised";
+      sentence: string;
+      stepLabel: string;
+      platform: Platform;
+      session: string;
+      size: number;
+      window: number;
+    }
+  | {
+      kind: "carry";
+      sentence: string;
+      platform: Platform;
+      session: string;
+    }
+  | {
+      kind: "unreadable";
+      platform: Platform;
+      session: string;
+      reason: UnreadableReason;
+    };
+
+export interface PrepareCompactionAdviceInput {
+  chat: { platform: Platform | "unknown"; id?: string };
+  runRows: readonly StatusRow[];
+  step: string;
+  stepLabel: string;
+  cwd: string;
+  env: NodeJS.ProcessEnv;
+  log: (message: string) => void;
+  opencodeDb?: string;
+  readAntigravitySize?: (
+    id: string,
+    opts?: { appDataDir?: string; home?: string },
+  ) => ContextSizeResult;
+  readOpencodeSize?: (
+    id: string,
+    opts?: { opencodeDb?: string; home?: string },
+  ) => ContextSizeResult;
+}
+
+export interface FinalizeCompactionAdviceOptions {
+  statusPath: string;
+  workflow: string;
+  step: string;
+  commentPosted: boolean;
+  log: (message: string) => void;
+  now?: string;
+}
+
+function logFailOpen(log: (message: string) => void, err: unknown): void {
+  const message = err instanceof Error ? err.message : String(err);
+  log(`compaction advice error (fail-open): ${message}`);
+}
+
+function evaluateCompactionAdvice(
+  input: PrepareCompactionAdviceInput,
+): PendingCompactionAdvice | null {
+  if (input.env.BKIT_COMPACTION_ADVICE === "off") return null;
+  if (rebasePaused(input.cwd)) return null;
+
+  const { platform, id } = input.chat;
+  if (!id || platform === "unknown") return null;
+
+  const overrideSet = Boolean(input.env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
+  if (compactionStateFor(platform, overrideSet) !== "recommend-once") return null;
+
+  const session = chatFingerprint(platform, id);
+  let advisedRow: StatusRow | null = null;
+  let hasDelivered = false;
+  let hasUnreadable = false;
+
+  for (const row of input.runRows) {
+    if (row.type !== COMPACTION_ADVICE_ROW || row.session !== session) continue;
+    if (row.result === "advised") advisedRow = row;
+    else if (row.result === "delivered") hasDelivered = true;
+    else if (row.result === "unreadable") hasUnreadable = true;
+  }
+
+  if (advisedRow !== null) {
+    if (advisedRow.posted === true || hasDelivered) return null;
+    const label =
+      typeof advisedRow.stepLabel === "string" && advisedRow.stepLabel.length > 0
+        ? advisedRow.stepLabel
+        : typeof advisedRow.step === "string" && advisedRow.step.length > 0
+          ? advisedRow.step
+          : input.stepLabel;
+    const size = typeof advisedRow.size === "number" ? advisedRow.size : 0;
+    const window =
+      typeof advisedRow.window === "number"
+        ? advisedRow.window
+        : readBkitConfig(input.cwd).autoCompactWindow;
+    return {
+      kind: "carry",
+      sentence: formatCompactionSentence(label, size, window),
+      platform,
+      session,
+    };
+  }
+
+  const window = readBkitConfig(input.cwd).autoCompactWindow;
+  const readResult =
+    platform === "antigravity"
+      ? (input.readAntigravitySize ?? readAntigravityContextSize)(id, {
+          appDataDir: input.env.ANTIGRAVITY_APP_DATA_DIR || undefined,
+          home: input.env.HOME || undefined,
+        })
+      : (input.readOpencodeSize ?? readOpencodeContextSize)(id, {
+          opencodeDb: input.opencodeDb,
+          home: input.env.HOME || undefined,
+        });
+
+  if (!readResult.ok) {
+    if (hasUnreadable) return null;
+    input.log(
+      `compaction advice: size unreadable for ${platform} chat ${session} (${readResult.reason})`,
+    );
+    return {
+      kind: "unreadable",
+      platform,
+      session,
+      reason: readResult.reason,
+    };
+  }
+
+  if (readResult.size < window) return null;
+  return {
+    kind: "advised",
+    sentence: formatCompactionSentence(input.stepLabel, readResult.size, window),
+    stepLabel: input.stepLabel,
+    platform,
+    session,
+    size: readResult.size,
+    window,
+  };
+}
+
+/**
+ * Evaluates whether the calling chat should receive a once-per-chat-per-run `/compact`
+ * recommendation, carry an undelivered comment, or record an unreadable size. Fails open on any
+ * error.
+ */
+export function prepareCompactionAdvice(
+  input: PrepareCompactionAdviceInput,
+): PendingCompactionAdvice | null {
+  try {
+    return evaluateCompactionAdvice(input);
+  } catch (err) {
+    logFailOpen(input.log, err);
+    return null;
+  }
+}
+
+function buildAdviceRow(
+  pending: PendingCompactionAdvice,
+  opts: FinalizeCompactionAdviceOptions,
+): CompactionAdviceRow | null {
+  const at = opts.now ?? new Date().toISOString();
+  if (pending.kind === "advised") {
+    return {
+      type: COMPACTION_ADVICE_ROW,
+      workflow: opts.workflow,
+      at,
+      step: opts.step,
+      stepLabel: pending.stepLabel,
+      platform: pending.platform,
+      session: pending.session,
+      result: "advised",
+      size: pending.size,
+      window: pending.window,
+      posted: opts.commentPosted,
+    };
+  }
+  if (pending.kind === "carry") {
+    if (!opts.commentPosted) return null;
+    return {
+      type: COMPACTION_ADVICE_ROW,
+      workflow: opts.workflow,
+      at,
+      step: opts.step,
+      platform: pending.platform,
+      session: pending.session,
+      result: "delivered",
+    };
+  }
+  return {
+    type: COMPACTION_ADVICE_ROW,
+    workflow: opts.workflow,
+    at,
+    step: opts.step,
+    platform: pending.platform,
+    session: pending.session,
+    result: "unreadable",
+    reason: pending.reason,
+  };
+}
+
+/**
+ * Appends the `compaction-advice` status row for a prepared decision before `writeStepRow` commits.
+ * Returns the appended line (for rollback hygiene), or `null` when nothing was written. Fails open.
+ */
+export function finalizeCompactionAdvice(
+  pending: PendingCompactionAdvice | null,
+  opts: FinalizeCompactionAdviceOptions,
+): string | null {
+  if (!pending) return null;
+  try {
+    const row = buildAdviceRow(pending, opts);
+    if (!row) return null;
+    const line = appendLine(row);
+    fs.appendFileSync(opts.statusPath, line);
+    return line;
+  } catch (err) {
+    logFailOpen(opts.log, err);
+    return null;
+  }
+}
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 0104c94d1..2ae3decf0 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -312,6 +312,28 @@ describe("runStatusRows / stepsBlock / ciList", () => {
     ];
     expect(stepsBlock(rows as never).byStep["design-x"]).toEqual({ n: 1, totalMinutes: 10 });
   });
+
+  it("stepsBlock skips compaction-advice moment rows", () => {
+    const at = (m: number) => new Date(T0 + m * 60_000).toISOString();
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: at(0) },
+      {
+        type: "compaction-advice",
+        workflow: "build",
+        at: at(4),
+        step: "build-x",
+        stepLabel: "3",
+        platform: "antigravity",
+        session: "fp:0123456789ab",
+        result: "advised",
+        size: 312480,
+        window: 300000,
+        posted: true,
+      },
+      { type: "step-done", workflow: "build", step: "build-x", at: at(10) },
+    ];
+    expect(stepsBlock(rows as never).byStep["build-x"]).toEqual({ n: 1, totalMinutes: 10 });
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -1509,6 +1531,61 @@ describe("vitest.setup.ts host session isolation", TIMEOUT, () => {
       testEnv: stripped,
     });
   });
+
+  it("vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars", () => {
+    const root = process.cwd();
+    const dir = tmp();
+    const observedFile = path.join(dir, "observed-advice.json");
+    fs.writeFileSync(
+      path.join(dir, "vitest.config.mjs"),
+      `export default { test: { globals: true, maxWorkers: 1, include: ["probe.test.mjs"], setupFiles: [${JSON.stringify(path.join(root, "vitest.setup.ts"))}] } };\n`,
+    );
+    fs.writeFileSync(
+      path.join(dir, "probe.test.mjs"),
+      [
+        'import fs from "node:fs";',
+        "const moduleEnv = {",
+        "  BKIT_COMPACTION_ADVICE: process.env.BKIT_COMPACTION_ADVICE ?? null,",
+        "  ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
+        "};",
+        'it("runs isolated from BKIT_COMPACTION_ADVICE", () => {',
+        `  fs.writeFileSync(${JSON.stringify(observedFile)}, JSON.stringify({`,
+        "    moduleEnv,",
+        "    testEnv: {",
+        "      BKIT_COMPACTION_ADVICE: process.env.BKIT_COMPACTION_ADVICE ?? null,",
+        "      ANTIGRAVITY_CONVERSATION_ID: process.env.ANTIGRAVITY_CONVERSATION_ID ?? null,",
+        "    },",
+        "  }));",
+        "});",
+        "",
+      ].join("\n"),
+    );
+    const childEnv: NodeJS.ProcessEnv = {
+      ...process.env,
+      CI: "1",
+      BKIT_COMPACTION_ADVICE: "off",
+      ANTIGRAVITY_CONVERSATION_ID: "agy-live-conversation-789",
+    };
+    delete childEnv.NODE_V8_COVERAGE;
+    delete childEnv.BKIT_TEST_REPORT;
+    delete childEnv.BKIT_TEST_REPORT_DIR;
+    const run = spawnSync(
+      path.join(root, "node_modules", ".bin", "vitest"),
+      ["run", "--root", dir, "--config", path.join(dir, "vitest.config.mjs")],
+      { cwd: root, encoding: "utf-8", timeout: localLimit(25_000), env: childEnv },
+    );
+    const output = `${run.stdout}${run.stderr}`;
+    expect(run.error, output).toBeUndefined();
+    expect(run.status, output).toBe(0);
+    const stripped = {
+      BKIT_COMPACTION_ADVICE: null,
+      ANTIGRAVITY_CONVERSATION_ID: null,
+    };
+    expect(JSON.parse(fs.readFileSync(observedFile, "utf-8"))).toEqual({
+      moduleEnv: stripped,
+      testEnv: stripped,
+    });
+  });
 });
 
 describe("planFiles", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index e2928510b..c72906f8c 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -552,6 +552,7 @@ export const MARK_ROWS: ReadonlySet<string> = new Set([
   "correction-candidate",
   "correction-succeeded",
   "decision-answer",
+  "compaction-advice",
 ]);
 
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index b8874b3c5..2da9b0761 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -1773,6 +1773,22 @@ describe("bkit status row", () => {
     expect(fs.readFileSync(file, "utf-8")).toBe(before);
   });
 
+  it("status row refuses compaction-advice and points to steps finish", async () => {
+    const file = log([started("build", "2026-10-01T00:00:00Z")]);
+    const before = fs.readFileSync(file, "utf-8");
+    const r = await run([
+      "status",
+      "row",
+      `--file=${file}`,
+      "--workflow=build",
+      "--type=compaction-advice",
+      "--field=step=build-x",
+    ]);
+    expect(r.code).toBe(2);
+    expect(`${JSON.stringify(r.json)}${r.err}`).toContain("steps finish");
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
   it.each([
     [["--type=step-done"], 2],
     [["--type=Ship_Gate"], 2],
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index aede71e94..6ae63be97 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1208,11 +1208,18 @@ export const statusCommand: CommandSpec = {
             EXIT.USAGE,
             `--type ${type} is folded; write it with its own verb`,
           );
-        if (ENGINE_ROW_TYPES.has(type))
+        if (ENGINE_ROW_TYPES.has(type)) {
+          const owners: Readonly<Record<string, string>> = {
+            "decision-counts": "`decisions counts`",
+            "decision-ledger-append": "`ledgers append --ledger=decisions`",
+            "decision-answer": "`decisions apply` or `decisions record`",
+            "compaction-advice": "`steps finish`",
+          };
           throw new CommandError(
             EXIT.USAGE,
-            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`,
+            `--type ${type} is written by the engine; use ${owners[type] ?? "its owning verb"}`,
           );
+        }
         const fields = Object.fromEntries(
           ((ctx.flags.field as string[] | undefined) ?? []).map(extraField),
         );
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index f3caf2308..6ff10f62d 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -29,6 +29,20 @@ import { blockHash, runPlanPath } from "./tests";
 
 /** A scratch root the engine's package-root lookup answers with, or null for the real one. */
 const pkgRootOverride = vi.hoisted(() => ({ dir: null as string | null }));
+/** When set, forces `readAntigravityContextSize` to throw for fail-open step tests. */
+const agySizeThrow = vi.hoisted(() => ({ message: null as string | null }));
+vi.mock("../../shared/chats", async (importOriginal) => {
+  const actual = await importOriginal<
+    typeof import("../../shared/chats") & {
+      readAntigravityContextSize?: (...args: unknown[]) => unknown;
+    }
+  >();
+  const readAntigravityContextSize = (...args: unknown[]) => {
+    if (agySizeThrow.message !== null) throw new Error(agySizeThrow.message);
+    return actual.readAntigravityContextSize?.(...args);
+  };
+  return { ...actual, readAntigravityContextSize };
+});
 vi.mock("node:fs", async (importOriginal) => {
   const actual = await importOriginal<typeof import("node:fs")>();
   const readFileSync = vi.fn(actual.readFileSync);
@@ -50,6 +64,7 @@ const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const dirs: string[] = [];
 afterEach(() => {
   pkgRootOverride.dir = null;
+  agySizeThrow.message = null;
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
@@ -6490,3 +6505,351 @@ describe("bkit steps finish — plan tick rollback and Tasks validation", () =>
     expect(badPlan.json).toBeUndefined();
   });
 });
+
+describe("bkit steps finish — compaction advice", () => {
+  const LOG = "docs/plans/202610/logs/eng-9-x";
+  const HOST_ID_VARS = [
+    "CLAUDE_CODE_SESSION_ID",
+    "CODEX_THREAD_ID",
+    "OPENCODE_SESSION_ID",
+    "CURSOR_CONVERSATION_ID",
+    "ANTIGRAVITY_CONVERSATION_ID",
+    "ANTIGRAVITY_APP_DATA_DIR",
+    "AGY_CLI_AUTO_COMPACT_OVERRIDE",
+    "BKIT_COMPACTION_ADVICE",
+  ];
+
+  afterEach(() => {
+    vi.unstubAllEnvs();
+    vi.unstubAllGlobals();
+  });
+
+  function launchedBy(ancestry: string[]): void {
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ps-")));
+    const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-")));
+    dirs.push(bin, tmpRoot);
+    const start = "Sat Dec 12 10:00:00 2026";
+    const pids = [process.ppid, ...ancestry.slice(1).map((_, i) => 700_001 + i)];
+    const lines = ancestry.map((name, i) => `${pids[i]} ${pids[i + 1] ?? 1} ${start} ${name}`);
+    fs.writeFileSync(path.join(bin, "ps"), `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`, {
+      mode: 0o755,
+    });
+    spawnSync(path.join(bin, "ps"), { encoding: "utf-8" });
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    vi.stubEnv("TMPDIR", tmpRoot);
+    for (const name of HOST_ID_VARS) vi.stubEnv(name, "");
+  }
+
+  function writeAgyTranscript(rootDir: string, id: string, input: number, cacheRead: number): void {
+    const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(
+      file,
+      JSON.stringify({
+        type: "PLANNER_RESPONSE",
+        created_at: "2026-10-19T01:00:00Z",
+        model: "gemini-3.5-pro",
+        input_tokens: input,
+        cache_read_tokens: cacheRead,
+      }) + "\n",
+      "utf8",
+    );
+  }
+
+  function setupAgyEnv(
+    convId: string,
+    tokens: { input: number; cacheRead: number } | null,
+  ): string {
+    const appDataDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-agy-")));
+    dirs.push(appDataDir);
+    launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
+    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", convId);
+    vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+    if (tokens !== null) writeAgyTranscript(appDataDir, convId, tokens.input, tokens.cacheRead);
+    return appDataDir;
+  }
+
+  function compactionRepo(): string {
+    const cwd = repo();
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        name: "fixture",
+        bkit: { autoCompactWindow: 300000, tracker: { default: "linear" } },
+      }),
+    );
+    fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
+    write(
+      cwd,
+      `${LOG}/status.jsonl`,
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-10-19T00:00:00Z",
+      }) + "\n",
+    );
+    write(
+      cwd,
+      `${LOG}/verify-1.md`,
+      [
+        "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: none\nLoosened: none\n<!-- verdict:end -->\n",
+        "## Scope\n\nGroup 1\n\n## Groups Verified\n\nNone\n\n## Integration Gaps\n\nNone\n",
+        "## Previously Attempted\n\nNone\n\n## Notes\n\nEvery task landed.\n\n## Identified Gaps Log\n\nNone\n",
+      ].join("\n"),
+    );
+    git(cwd, "add", "package.json", `${LOG}/status.jsonl`, `${LOG}/verify-1.md`);
+    git(cwd, "commit", "-q", "-m", "seed");
+    return cwd;
+  }
+
+  function stubLinear(succeed = true): string[] {
+    const sent: string[] = [];
+    vi.stubEnv("BKIT_LINEAR_API_KEY", "k");
+    vi.stubGlobal(
+      "fetch",
+      vi.fn(async (_u: string, init: RequestInit) => {
+        const q = JSON.parse(String(init.body)) as { variables: { input: { body: string } } };
+        sent.push(q.variables.input.body);
+        if (!succeed) return new Response("error", { status: 500 });
+        return new Response(
+          JSON.stringify({
+            data: { commentCreate: { success: true, comment: { url: "https://l/c/1" } } },
+          }),
+        );
+      }),
+    );
+    return sent;
+  }
+
+  const finishArgs = (...extra: string[]) => [
+    "steps",
+    "finish",
+    `--file=${LOG}/status.jsonl`,
+    "--workflow=build",
+    "--step=build-plan-verify",
+    "--group=1",
+    "--attempt=1",
+    "--agent=bkit-build-plan-verify",
+    `--artifact=${LOG}/verify-1.md`,
+    "--message=chore(eng-9-x): plan-verify",
+    ...extra,
+  ];
+
+  const readStatus = (cwd: string) =>
+    fs
+      .readFileSync(path.join(cwd, LOG, "status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+
+  it("steps finish appends compaction advice sentence to comment and progressLine and commits advice row", async () => {
+    setupAgyEnv("conv-advise-1", { input: 12480, cacheRead: 300000 });
+    const cwd = compactionRepo();
+    const sent = stubLinear(true);
+
+    const r = await run(cwd, finishArgs("--number=7", "--title=Plan Verify", "--post"));
+    expect(r.code, r.err).toBe(0);
+    const expectedSentence =
+      "Step 7: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.";
+    expect(r.json.comment).toContain(expectedSentence);
+    expect(sent).toHaveLength(1);
+    expect(sent[0]).toContain(expectedSentence);
+    expect(r.json.progressLine).toContain(` · ${expectedSentence}`);
+
+    const adviceRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
+    expect(adviceRows).toHaveLength(1);
+    expect(adviceRows[0]).toMatchObject({
+      type: "compaction-advice",
+      result: "advised",
+      stepLabel: "7",
+      size: 312480,
+      window: 300000,
+      posted: true,
+    });
+    const committedStatus = git(cwd, "show", `HEAD:${LOG}/status.jsonl`);
+    expect(committedStatus).toContain('"type":"compaction-advice"');
+
+    // Omitted --number fallback must still produce a valid step label (never "Step undefined").
+    const cwd2 = compactionRepo();
+    const r2 = await run(cwd2, finishArgs());
+    expect(r2.code, r2.err).toBe(0);
+    expect(r2.json.progressLine).toContain(
+      "context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
+    );
+    expect(r2.json.progressLine).not.toContain("Step undefined");
+    const rows2 = readStatus(cwd2).filter((row) => row.type === "compaction-advice");
+    expect(rows2).toHaveLength(1);
+    expect(rows2[0]).toMatchObject({ result: "advised", posted: false });
+    expect(typeof rows2[0].stepLabel).toBe("string");
+    expect(String(rows2[0].stepLabel).length).toBeGreaterThan(0);
+  });
+
+  it("steps finish carries an unposted advice sentence to the next posted step comment and writes delivered", async () => {
+    setupAgyEnv("conv-carry-1", { input: 12480, cacheRead: 300000 });
+    const cwd = compactionRepo();
+
+    // First step does not pass --post -> advised row records posted: false with stepLabel "7".
+    const r1 = await run(cwd, finishArgs("--number=7", "--title=Plan Verify"));
+    expect(r1.code, r1.err).toBe(0);
+    const expectedSentence =
+      "Step 7: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.";
+    expect(r1.json.progressLine).toContain(` · ${expectedSentence}`);
+    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toMatchObject([
+      { result: "advised", posted: false, stepLabel: "7" },
+    ]);
+
+    // Second step posts a comment -> carries Step 7's sentence without repeating progressLine, writes delivered.
+    const sent = stubLinear(true);
+    const r2 = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${LOG}/status.jsonl`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt=2",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${LOG}/verify-1.md`,
+      "--message=chore(eng-9-x): plan-verify-2",
+      "--number=8",
+      "--title=Plan Verify 2",
+      "--post",
+    ]);
+    expect(r2.code, r2.err).toBe(0);
+    expect(sent).toHaveLength(1);
+    expect(sent[0]).toContain(expectedSentence);
+    expect(r2.json.comment).toContain(expectedSentence);
+    expect(r2.json.progressLine).not.toContain("/compact");
+    const adviceRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
+    expect(adviceRows.map((row) => row.result)).toEqual(["advised", "delivered"]);
+  });
+
+  it("steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off", async () => {
+    setupAgyEnv("conv-guards-1", { input: 12480, cacheRead: 300000 });
+
+    // Control: active over-window chat advises.
+    const activeCwd = compactionRepo();
+    const active = await run(activeCwd, finishArgs("--number=7", "--title=Plan Verify"));
+    expect(active.code, active.err).toBe(0);
+    expect(active.json.progressLine).toContain("/compact");
+    expect(readStatus(activeCwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);
+
+    // Kill switch off -> skips.
+    vi.stubEnv("BKIT_COMPACTION_ADVICE", "off");
+    const offCwd = compactionRepo();
+    const off = await run(offCwd, finishArgs("--number=7", "--title=Plan Verify"));
+    expect(off.code, off.err).toBe(0);
+    expect(off.json.progressLine).not.toContain("/compact");
+    expect(readStatus(offCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+
+    // Paused rebase -> skips.
+    vi.stubEnv("BKIT_COMPACTION_ADVICE", "");
+    const rebaseCwd = compactionRepo();
+    fs.mkdirSync(path.join(rebaseCwd, ".git", "rebase-merge"), { recursive: true });
+    const paused = await run(
+      rebaseCwd,
+      finishArgs("--number=7", "--title=Plan Verify", "--commit=none"),
+    );
+    expect(paused.code, paused.err).toBe(0);
+    expect(paused.json.progressLine).not.toContain("/compact");
+    expect(readStatus(rebaseCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+  });
+
+  it("steps finish records unreadable advice row and stderr line once per chat without failing the step", async () => {
+    setupAgyEnv("conv-unreadable-1", null);
+    const cwd = compactionRepo();
+
+    const r1 = await run(cwd, finishArgs("--number=7", "--title=Plan Verify"));
+    expect(r1.code, r1.err).toBe(0);
+    expect(r1.err).toContain(
+      "[bkit-steps] compaction advice: size unreadable for antigravity chat",
+    );
+    expect(r1.err).toContain("(missing)");
+    expect(r1.json.progressLine).not.toContain("/compact");
+    const firstRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
+    expect(firstRows).toHaveLength(1);
+    expect(firstRows[0]).toMatchObject({ result: "unreadable", reason: "missing" });
+
+    // Second step in same chat & run -> no duplicate stderr or row.
+    const r2 = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${LOG}/status.jsonl`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt=2",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=${LOG}/verify-1.md`,
+      "--message=chore(eng-9-x): plan-verify-2",
+      "--number=8",
+      "--title=Plan Verify 2",
+    ]);
+    expect(r2.code, r2.err).toBe(0);
+    expect(r2.err).not.toContain("size unreadable");
+    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);
+  });
+
+  it("steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact", async () => {
+    setupAgyEnv("conv-throw-1", { input: 12480, cacheRead: 300000 });
+    const cwd = compactionRepo();
+    const sent = stubLinear(true);
+    agySizeThrow.message = "simulated reader crash";
+
+    const r = await run(cwd, finishArgs("--number=7", "--title=Plan Verify", "--post"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).toContain("[bkit-steps] compaction advice error (fail-open):");
+    expect(r.err).toContain("simulated reader crash");
+    expect(r.json.commit).toBeTruthy();
+    expect(sent).toHaveLength(1);
+    expect(sent[0]).not.toContain("/compact");
+    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+    expect(readStatus(cwd).some((row) => row.type === "step-done")).toBe(true);
+  });
+
+  it("steps finish advises on an over-window fixture while steps done and steps gate stay silent", async () => {
+    setupAgyEnv("conv-scope-1", { input: 12480, cacheRead: 300000 });
+
+    // Control: steps finish advises on this fixture.
+    const finishCwd = compactionRepo();
+    const fin = await run(finishCwd, finishArgs("--number=7", "--title=Plan Verify"));
+    expect(fin.code, fin.err).toBe(0);
+    expect(fin.json.progressLine).toContain("/compact");
+    expect(readStatus(finishCwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);
+
+    // steps done stays silent and writes no compaction-advice row.
+    const doneCwd = compactionRepo();
+    const doneRes = await run(doneCwd, [
+      "steps",
+      "done",
+      `--file=${LOG}/status.jsonl`,
+      "--workflow=build",
+      "--step=build-plan-current",
+      "--verdict=PASS",
+      "--failures=0",
+      "--group=1",
+      "--attempt=1",
+      `--artifact=${LOG}/verify-1.md`,
+      "--message=chore(eng-9-x): done",
+    ]);
+    expect(doneRes.code, doneRes.err).toBe(0);
+    expect(doneRes.json.progressLine).not.toContain("/compact");
+    expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+
+    // steps gate stays silent and writes no compaction-advice row.
+    const gateRes = await run(doneCwd, [
+      "steps",
+      "gate",
+      `--file=${LOG}/status.jsonl`,
+      "--workflow=build",
+      "--step=build-plan-current",
+      "--group=1",
+      "--allowed=PASS",
+      `--artifact=${LOG}/verify-1.md`,
+    ]);
+    expect(gateRes.code, gateRes.err).toBe(0);
+    expect(JSON.stringify(gateRes.json)).not.toContain("/compact");
+    expect(gateRes.err).not.toContain("/compact");
+    expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 9f8ab5377..b41d1b300 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -47,7 +47,12 @@ import {
 import { activeRunStart, nextDecisionNumber, savedPointLimit } from "./counters.js";
 import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
-import { planFiles } from "./run-facts.js";
+import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
+import {
+  finalizeCompactionAdvice,
+  prepareCompactionAdvice,
+  type PendingCompactionAdvice,
+} from "./compaction-advice.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
@@ -71,6 +76,7 @@ import {
   nonNegativeInt,
   positiveInt,
   readRuns,
+  readStatusEvents,
   readStatusRows,
   readRunsAt,
   statusFile,
@@ -2162,6 +2168,31 @@ async function finish(ctx: RunContext): Promise<number> {
   // The step's tracker comment: header fields in one fixed order.
   let comment: string | null = null;
   const number = str(f.number);
+  const stepLabel =
+    number !== undefined && number.length > 0
+      ? number
+      : isResumable(workflow)
+        ? String(WORKFLOW_STEPS[workflow].find((s) => s.step === step)?.number ?? step)
+        : step;
+  let advice: PendingCompactionAdvice | null = null;
+  try {
+    const startAt = fs.existsSync(file) ? activeRunStart(file, workflow)?.at : undefined;
+    const activeRows =
+      typeof startAt === "string" ? runStatusRows(readStatusEvents(file), workflow, startAt) : [];
+    const chat = hostChat(process.env, undefined, ctx.log);
+    advice = prepareCompactionAdvice({
+      chat,
+      runRows: activeRows,
+      step,
+      stepLabel,
+      cwd: ctx.cwd,
+      env: process.env,
+      log: ctx.log,
+    });
+  } catch (err) {
+    const detail = err instanceof Error ? err.message : String(err);
+    ctx.log(`compaction advice error (fail-open): ${detail}`);
+  }
   if (number !== undefined) {
     const title = str(f.title);
     if (title === undefined) throw new CommandError(EXIT.USAGE, "--number needs --title");
@@ -2205,6 +2236,9 @@ async function finish(ctx: RunContext): Promise<number> {
       ref: linkRef,
       bodyFile: f.commentBody === true ? artifacts.find((a) => !isUrl(a)) : undefined,
     });
+    if (advice !== null && (advice.kind === "advised" || advice.kind === "carry")) {
+      comment = `${comment}\n\n${advice.sentence}`;
+    }
   }
 
   // --post: post, then record the engine-action row, then the step row and commit
@@ -2231,6 +2265,32 @@ async function finish(ctx: RunContext): Promise<number> {
     });
   }
 
+  const commentPosted = tracker !== undefined && "done" in tracker && tracker.done === true;
+  const preAdviceSize = fs.existsSync(file) ? fs.statSync(file).size : null;
+  const appendedAdviceLine = finalizeCompactionAdvice(advice, {
+    statusPath: file,
+    workflow,
+    step,
+    commentPosted,
+    log: ctx.log,
+  });
+  const rollbackAdviceRow = (): void => {
+    if (appendedAdviceLine === null || preAdviceSize === null || !fs.existsSync(file)) return;
+    try {
+      const expected = Buffer.from(appendedAdviceLine, "utf-8");
+      const current = fs.readFileSync(file);
+      if (
+        current.length === preAdviceSize + expected.length &&
+        current.subarray(preAdviceSize).equals(expected)
+      ) {
+        fs.truncateSync(file, preAdviceSize);
+      }
+    } catch (err) {
+      const detail = err instanceof Error ? err.message : String(err);
+      ctx.log(`compaction advice error (fail-open): ${detail}`);
+    }
+  };
+
   if (planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.nextText);
   let written: ReturnType<typeof writeStepRow>;
@@ -2255,15 +2315,23 @@ async function finish(ctx: RunContext): Promise<number> {
       ctx.log,
     );
   } catch (err) {
+    rollbackAdviceRow();
     if (planTick !== undefined && planTick.ticked.length > 0)
       fs.writeFileSync(planTick.planFile, planTick.originalText);
     throw err;
   }
+  if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN) rollbackAdviceRow();
   if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.originalText);
   if (written.code === EXIT.OK && planTick !== undefined) {
     for (const n of planTick.ticked) ctx.log(`ticked TASK ${n}`);
   }
+  const progressLine =
+    written.progressLine === undefined
+      ? undefined
+      : written.code === EXIT.OK && advice?.kind === "advised"
+        ? `${written.progressLine} · ${advice.sentence}`
+        : written.progressLine;
   const checks = gateChecks(ctx.cwd, {
     file,
     workflow,
@@ -2287,7 +2355,7 @@ async function finish(ctx: RunContext): Promise<number> {
     row: written.row,
     parentSha: written.row.parentSha,
     commit: written.commit,
-    ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
+    ...(progressLine === undefined ? {} : { progressLine }),
     ...(planTick === undefined ? {} : { ticked: written.code === EXIT.OK ? planTick.ticked : [] }),
     pass,
     generate,
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 87dd88b99..67dc4e560 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -518,11 +518,51 @@ export function fold(events: StatusEvent[]): WorkflowRun[] {
 // rows it skips (runtime-resolved, transport-fallback, close-transport, ...).
 export type StatusRow = { type: string } & Record<string, unknown>;
 
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Engine-only status row type recording once-per-chat compaction recommendations. */
+export const COMPACTION_ADVICE_ROW = "compaction-advice" as const;
+
+export type CompactionAdviceResult = "advised" | "delivered" | "unreadable";
+
+export type CompactionAdviceRow =
+  | {
+      type: typeof COMPACTION_ADVICE_ROW;
+      workflow: string;
+      at: string;
+      step: string;
+      stepLabel?: string;
+      platform: string;
+      session: string;
+      result: "advised";
+      size: number;
+      window: number;
+      posted: boolean;
+    }
+  | {
+      type: typeof COMPACTION_ADVICE_ROW;
+      workflow: string;
+      at: string;
+      step: string;
+      platform: string;
+      session: string;
+      result: "delivered";
+    }
+  | {
+      type: typeof COMPACTION_ADVICE_ROW;
+      workflow: string;
+      at: string;
+      step: string;
+      platform: string;
+      session: string;
+      result: "unreadable";
+      reason: "missing" | "unparseable" | "no-tokens" | "oversize-record";
+    };
+
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `ledgers append`, and `steps finish`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
   "decision-counts",
   "decision-answer",
   "decision-ledger-append",
+  COMPACTION_ADVICE_ROW,
 ]);
 
 /** Directed status row types, their required and optional fields, `by` and `via` sets, and reserved prefixes. */
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index 3501463e8..f1000b7bc 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -21,7 +21,16 @@ import { zstdCompressSync } from "node:zlib";
 
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
-import { chatIssues, listChats, listChatsSync, openDb, readChat } from "./chats";
+import {
+  TAIL_READ_BUDGET,
+  chatIssues,
+  listChats,
+  listChatsSync,
+  openDb,
+  readAntigravityContextSize,
+  readChat,
+  readOpencodeContextSize,
+} from "./chats";
 
 type Entry = Awaited<ReturnType<typeof listChats>>[number];
 
@@ -1430,6 +1439,429 @@ describe("shared/chats: Antigravity", () => {
   });
 });
 
+// Live context-size readers and shared token validation ----------------------------------------
+
+describe("shared/chats: live context-size readers", () => {
+  const writeAgyTranscript = (rootDir: string, id: string, content: string): string => {
+    const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, content, "utf8");
+    return file;
+  };
+
+  const makeOpencodeDb = (dbPath: string): DatabaseSync => {
+    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
+    const db = new DatabaseSync(dbPath);
+    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+      time_updated integer, data text)`);
+    return db;
+  };
+
+  it("readAntigravityContextSize reads last PLANNER_RESPONSE tokens via 256 KiB tail read", () => {
+    expect(TAIL_READ_BUDGET).toBe(256 * 1024);
+    const appDataDir = path.join(tmp, "agy-data");
+    const padPayload = "x".repeat(4000);
+    const lines: string[] = [
+      line({
+        type: "PLANNER_RESPONSE",
+        created_at: at(0),
+        model: "gemini-3.5-pro",
+        input_tokens: 100,
+        cache_read_tokens: 200,
+      }),
+    ];
+    for (let i = 0; i < 70; i++) {
+      lines.push(line({ type: "TOOL_RESULT", created_at: at(1), text: padPayload }));
+    }
+    lines.push(
+      line({
+        type: "PLANNER_RESPONSE",
+        created_at: at(2),
+        model: "gemini-3.5-pro",
+        input_tokens: 12480,
+        cache_read_tokens: 300000,
+      }),
+      line({ type: "SYSTEM_MESSAGE", created_at: at(3), text: "trailing event" }),
+    );
+    const file = writeAgyTranscript(appDataDir, "conv-tail", lines.join(""));
+    expect(fs.statSync(file).size).toBeGreaterThan(TAIL_READ_BUDGET);
+
+    expect(readAntigravityContextSize("conv-tail", { appDataDir })).toEqual({
+      ok: true,
+      size: 312480,
+    });
+
+    // Also resolves via home/.gemini/antigravity when appDataDir is omitted.
+    const defaultRoot = path.join(home, ".gemini", "antigravity");
+    writeAgyTranscript(
+      defaultRoot,
+      "conv-home",
+      line({
+        type: "PLANNER_RESPONSE",
+        created_at: at(1),
+        model: "gemini-3.5-pro",
+        input_tokens: 5000,
+        cache_read_tokens: 25000,
+      }),
+    );
+    expect(readAntigravityContextSize("conv-home", { home })).toEqual({
+      ok: true,
+      size: 30000,
+    });
+  });
+
+  it("readAntigravityContextSize reports missing, unparseable, no-tokens, oversize-record, and invalid id", () => {
+    const appDataDir = path.join(tmp, "agy-unreadable");
+
+    expect(readAntigravityContextSize("does-not-exist", { appDataDir })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readAntigravityContextSize("../etc/passwd", { appDataDir })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readAntigravityContextSize("", { appDataDir })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readAntigravityContextSize("bad id", { appDataDir })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+
+    writeAgyTranscript(appDataDir, "conv-bad-json", "{not valid json\n");
+    expect(readAntigravityContextSize("conv-bad-json", { appDataDir })).toEqual({
+      ok: false,
+      reason: "unparseable",
+    });
+
+    // < 256 KiB valid JSONL with no PLANNER_RESPONSE -> no-tokens (not oversize-record).
+    writeAgyTranscript(
+      appDataDir,
+      "conv-no-planner",
+      line({ type: "SYSTEM_MESSAGE", created_at: at(0), text: "hello" }) +
+        line({ type: "USER_MESSAGE", created_at: at(1), text: "hi" }),
+    );
+    expect(readAntigravityContextSize("conv-no-planner", { appDataDir })).toEqual({
+      ok: false,
+      reason: "no-tokens",
+    });
+
+    // PLANNER_RESPONSE missing input_tokens or with negative tokens -> no-tokens (never 0).
+    writeAgyTranscript(
+      appDataDir,
+      "conv-missing-tokens",
+      line({ type: "PLANNER_RESPONSE", created_at: at(0), model: "gemini-3.5-pro" }) +
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(1),
+          model: "gemini-3.5-pro",
+          input_tokens: -10,
+          cache_read_tokens: 100,
+        }),
+    );
+    expect(readAntigravityContextSize("conv-missing-tokens", { appDataDir })).toEqual({
+      ok: false,
+      reason: "no-tokens",
+    });
+
+    // Single record larger than 256 KiB at EOF -> oversize-record.
+    writeAgyTranscript(
+      appDataDir,
+      "conv-oversize",
+      line({
+        type: "PLANNER_RESPONSE",
+        created_at: at(0),
+        input_tokens: 1000,
+        text: "z".repeat(TAIL_READ_BUDGET + 2048),
+      }),
+    );
+    expect(readAntigravityContextSize("conv-oversize", { appDataDir })).toEqual({
+      ok: false,
+      reason: "oversize-record",
+    });
+  });
+
+  it("agyTranscriptRecords and opencodeRecords share token validation and reject negative or missing token fields", async () => {
+    const agyRoot = path.join(home, ".gemini", "antigravity");
+    writeAgyTranscript(
+      agyRoot,
+      "ag-validate",
+      [
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(0),
+          model: "gemini-3.5-pro-high",
+          input_tokens: 1000,
+          output_tokens: 40,
+        }),
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(1),
+          model: "gemini-3.5-flash-medium",
+          input_tokens: -5,
+          cache_read_tokens: 100,
+        }),
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(2),
+          model: "gemini-3.5-flash",
+          output_tokens: 20,
+        }),
+        line({
+          type: "PLANNER_RESPONSE",
+          created_at: at(3),
+          model: "gemini-3.5-pro-low",
+          input_tokens: 100,
+          cache_read_tokens: -1,
+        }),
+      ].join(""),
+    );
+    const agyEntries = await listChats(home, {
+      platforms: ["antigravity"],
+      run: {
+        repo: "owner/repo",
+        issue: null,
+        start: ms(0) - 60_000,
+        end: ms(10),
+        sessions: [fp("antigravity", "ag-validate")],
+      },
+    });
+    const agyEntry = agyEntries.find((e) => e.id === "ag-validate");
+    expect(agyEntry).toBeDefined();
+    const agyCalls = calls((await read(agyEntry!)).main);
+    expect(agyCalls).toHaveLength(4);
+    expect(agyCalls[0]).toMatchObject({
+      model: "gemini-3.5-pro",
+      effort: "high",
+      tokens: { input: 1000, cacheWrite: null, cacheRead: null, output: 40, thinking: null },
+    });
+    expect(agyCalls[1]).toMatchObject({
+      model: "gemini-3.5-flash",
+      effort: "medium",
+      tokens: null,
+    });
+    expect(agyCalls[2]).toMatchObject({
+      model: "gemini-3.5-flash",
+      tokens: null,
+    });
+    expect(agyCalls[3]).toMatchObject({
+      model: "gemini-3.5-pro",
+      effort: "low",
+      tokens: null,
+    });
+
+    const ocDbPath = path.join(home, ".local", "share", "opencode", "opencode.db");
+    const db = makeOpencodeDb(ocDbPath);
+    db.prepare(
+      "insert into session_v2 values ('ses_val', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
+    ).run(ms(0), ms(5), ms(5));
+    const msg = db.prepare(
+      "insert into session_message values (?, 'ses_val', 'assistant', ?, ?, ?, ?)",
+    );
+    msg.run(
+      "m1",
+      1,
+      ms(1),
+      ms(1),
+      JSON.stringify({
+        id: "a1",
+        agent: "build",
+        model: { id: "anthropic/claude-sonnet-5.5", variant: "high" },
+        tokens: { input: 500, output: 10 },
+        content: [],
+      }),
+    );
+    msg.run(
+      "m2",
+      2,
+      ms(2),
+      ms(2),
+      JSON.stringify({
+        id: "a2",
+        agent: "build",
+        model: { id: "anthropic/claude-sonnet-5.5", variant: "medium" },
+        tokens: { input: -10, output: 5 },
+        content: [],
+      }),
+    );
+    msg.run(
+      "m3",
+      3,
+      ms(3),
+      ms(3),
+      JSON.stringify({
+        id: "a3",
+        agent: "build",
+        model: { id: "anthropic/claude-opus-5.5", variant: "low" },
+        content: [],
+      }),
+    );
+    msg.run(
+      "m4",
+      4,
+      ms(4),
+      ms(4),
+      JSON.stringify({
+        id: "a4",
+        agent: "build",
+        model: { id: "anthropic/claude-opus-5.5", variant: "low" },
+        tokens: { input: 100, cache: { read: -5 } },
+        content: [],
+      }),
+    );
+    db.close();
+
+    const ocEntries = await listChats(home, { platforms: ["opencode"] });
+    const ocEntry = ocEntries.find((e) => e.id === "ses_val");
+    expect(ocEntry).toBeDefined();
+    const ocCalls = calls((await read(ocEntry!)).main);
+    expect(ocCalls).toHaveLength(4);
+    expect(ocCalls[0]).toMatchObject({
+      model: "anthropic/claude-sonnet-5.5",
+      effort: "high",
+      tokens: { input: 500, cacheRead: null, output: 10 },
+    });
+    expect(ocCalls[1]).toMatchObject({
+      model: "anthropic/claude-sonnet-5.5",
+      effort: "medium",
+      tokens: null,
+    });
+    expect(ocCalls[2]).toMatchObject({
+      model: "anthropic/claude-opus-5.5",
+      effort: "low",
+      tokens: null,
+    });
+    expect(ocCalls[3]).toMatchObject({
+      model: "anthropic/claude-opus-5.5",
+      effort: "low",
+      tokens: null,
+    });
+  });
+
+  it("readOpencodeContextSize reads last completed assistant message tokens from opencode.db", () => {
+    const ocDbPath = path.join(tmp, "oc-live", "opencode.db");
+    const db = makeOpencodeDb(ocDbPath);
+    db.prepare(
+      "insert into session_v2 values ('ses_live', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
+    ).run(ms(0), ms(10), ms(10));
+    const msg = db.prepare("insert into session_message values (?, 'ses_live', ?, ?, ?, ?, ?)");
+    msg.run("m0", "user", 0, ms(0), ms(0), JSON.stringify({ text: "start" }));
+    msg.run(
+      "m1",
+      "assistant",
+      1,
+      ms(1),
+      ms(1),
+      JSON.stringify({
+        id: "a1",
+        tokens: { input: 1000, output: 50, cache: { read: 2000, write: 500 } },
+      }),
+    );
+    msg.run(
+      "m2",
+      "assistant",
+      2,
+      ms(2),
+      ms(2),
+      JSON.stringify({
+        id: "a2",
+        tokens: { input: 5000, output: 80, cache: { read: 310000, write: 12000 } },
+      }),
+    );
+    // Newer aborted / tool-only assistant row without tokens must not mask seq 2.
+    msg.run("m3", "assistant", 3, ms(3), ms(3), JSON.stringify({ id: "a3", content: [] }));
+    db.close();
+
+    expect(readOpencodeContextSize("ses_live", { opencodeDb: ocDbPath })).toEqual({
+      ok: true,
+      size: 315000,
+    });
+  });
+
+  it("readOpencodeContextSize reports missing, unparseable, no-tokens, and invalid id", () => {
+    const ocDbPath = path.join(tmp, "oc-err", "opencode.db");
+
+    expect(readOpencodeContextSize("../escape", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readOpencodeContextSize("", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readOpencodeContextSize("ses_missing_db", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+
+    // Corrupt non-SQLite file -> unparseable.
+    const corruptDb = path.join(tmp, "oc-corrupt", "opencode.db");
+    fs.mkdirSync(path.dirname(corruptDb), { recursive: true });
+    fs.writeFileSync(corruptDb, "not a sqlite file", "utf8");
+    expect(readOpencodeContextSize("ses_any", { opencodeDb: corruptDb })).toEqual({
+      ok: false,
+      reason: "unparseable",
+    });
+
+    const db = makeOpencodeDb(ocDbPath);
+    db.prepare(
+      "insert into session_v2 values ('ses_empty', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
+    ).run(ms(0), ms(1), ms(1));
+    db.prepare(
+      "insert into session_v2 values ('ses_badjson', 'p', null, '/tmp/w', 't', '2.1.4', 'build', ?, ?, ?, 'succeeded')",
+    ).run(ms(0), ms(1), ms(1));
+    db.prepare(
+      "insert into session_message values ('m_bad', 'ses_badjson', 'assistant', 1, ?, ?, ?)",
+    ).run(ms(1), ms(1), "{corrupt json");
+    db.close();
+
+    expect(readOpencodeContextSize("ses_unknown", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "missing",
+    });
+    expect(readOpencodeContextSize("ses_empty", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "no-tokens",
+    });
+    expect(readOpencodeContextSize("ses_badjson", { opencodeDb: ocDbPath })).toEqual({
+      ok: false,
+      reason: "unparseable",
+    });
+  });
+
+  it("listOpencode honors ListOptions.opencodeDb override for isolated testing", async () => {
+    const customDb = path.join(tmp, "isolated-oc", "custom-opencode.db");
+    const db = makeOpencodeDb(customDb);
+    db.prepare(
+      "insert into session_v2 values ('ses_custom', 'p', null, '/tmp/w', 't', '2.1.4', 'plan', ?, ?, ?, 'succeeded')",
+    ).run(ms(0), ms(5), ms(5));
+    db.prepare(
+      "insert into session_message values ('m1', 'ses_custom', 'assistant', 1, ?, ?, ?)",
+    ).run(
+      ms(1),
+      ms(1),
+      JSON.stringify({
+        id: "a1",
+        agent: "plan",
+        model: { id: "anthropic/claude-opus-5.5", variant: "high" },
+        tokens: { input: 200, output: 10, cache: { read: 800, write: 0 } },
+        content: [],
+      }),
+    );
+    db.close();
+
+    const entries = listChatsSync(home, { platforms: ["opencode"], opencodeDb: customDb });
+    expect(entries.map((e) => e.id)).toEqual(["ses_custom"]);
+    const got = calls((await read(entries[0])).main);
+    expect(got).toHaveLength(1);
+    expect(got[0].tokens).toMatchObject({ input: 200, cacheRead: 800 });
+  });
+});
+
 // One place for every host's chat-file location ------------------------------------------------
 
 describe("shared/chats: the only reader", () => {
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 0b8f79aae..31b17889e 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -101,8 +101,18 @@ export interface ListOptions {
   claudeDir?: string;
   /** The one Antigravity app-data folder to read, instead of the default roots. */
   antigravityDir?: string;
+  /** Path to OpenCode's SQLite database, instead of `~/.local/share/opencode/opencode.db`. */
+  opencodeDb?: string;
 }
 
+/** Byte budget for bounded tail reads of live chat transcripts (256 KiB). */
+export const TAIL_READ_BUDGET = 256 * 1024;
+
+export type UnreadableReason = "missing" | "unparseable" | "no-tokens" | "oversize-record";
+
+export type ContextSizeResult =
+  { ok: true; size: number } | { ok: false; reason: UnreadableReason };
+
 interface Member {
   id: string;
   agent: string | null;
@@ -1073,6 +1083,28 @@ function listCodex(home: string): ChatEntry[] {
 
 const OPENCODE_SHELL = new Set(["bash", "shell"]);
 
+const nonNegSafeInt = (v: unknown): number | null =>
+  typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;
+
+function parseOpencodeMessageTokens(
+  record: Obj,
+): { input: number; cacheRead: number | null; total: number } | null {
+  const tk = isObj(record.tokens) ? record.tokens : null;
+  if (!tk) return null;
+  const input = nonNegSafeInt(tk.input);
+  if (input === null) return null;
+  let cacheRead: number | null = null;
+  if (tk.cache !== undefined && tk.cache !== null) {
+    if (!isObj(tk.cache)) return null;
+    if (tk.cache.read !== undefined && tk.cache.read !== null) {
+      cacheRead = nonNegSafeInt(tk.cache.read);
+      if (cacheRead === null) return null;
+    }
+  }
+  const total = input + (cacheRead ?? 0);
+  return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
+}
+
 function opencodeRecords(
   session: { cwd: string | null; version: string | null },
   messages: Array<Record<string, unknown>>,
@@ -1089,19 +1121,22 @@ function opencodeRecords(
       const tk = isObj(d.tokens) ? d.tokens : {};
       const cache = isObj(tk.cache) ? tk.cache : {};
       const model = isObj(d.model) ? d.model : {};
+      const parsed = parseOpencodeMessageTokens(d);
       o.call({
         id,
         time: finite(at),
         model: str(model.id),
         effort: str(model.variant),
         agent: str(d.agent),
-        tokens: {
-          input: num(tk.input),
-          cacheWrite: num(cache.write),
-          cacheRead: num(cache.read),
-          output: num(tk.output),
-          thinking: num(tk.reasoning),
-        },
+        tokens: parsed
+          ? {
+              input: parsed.input,
+              cacheWrite: num(cache.write),
+              cacheRead: parsed.cacheRead,
+              output: num(tk.output),
+              thinking: num(tk.reasoning),
+            }
+          : null,
       });
       for (const c of arr(d.content)) {
         if (!isObj(c)) continue;
@@ -1137,8 +1172,8 @@ function opencodeRecords(
   return o.records;
 }
 
-function listOpencode(home: string): ChatEntry[] {
-  const dbFile = path.join(home, ".local", "share", "opencode", "opencode.db");
+function listOpencode(home: string, opts: ListOptions): ChatEntry[] {
+  const dbFile = opts.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
   const raws = withDbSync(dbFile, (db): Raw[] => {
     if (!db) return [];
     const tables = tableNames(db);
@@ -1522,6 +1557,20 @@ function briefAgent(text: string | null): string | null {
 const transcriptFile = (rootDir: string, id: string) =>
   path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
 
+function parseAntigravityPlannerTokens(
+  record: Obj,
+): { input: number; cacheRead: number | null; total: number } | null {
+  const input = nonNegSafeInt(record.input_tokens);
+  if (input === null) return null;
+  let cacheRead: number | null = null;
+  if (record.cache_read_tokens !== undefined && record.cache_read_tokens !== null) {
+    cacheRead = nonNegSafeInt(record.cache_read_tokens);
+    if (cacheRead === null) return null;
+  }
+  const total = input + (cacheRead ?? 0);
+  return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
+}
+
 /** The conversation's records from its transcript, for when its `.db` cannot be read. */
 function agyTranscriptRecords(rootDir: string, id: string): ChatRecord[] {
   const o = new Out();
@@ -1533,19 +1582,22 @@ function agyTranscriptRecords(rootDir: string, id: string): ChatRecord[] {
     o.at(at);
     if (d.type !== "PLANNER_RESPONSE") return;
     const { model, effort } = splitModel(str(d.model), null);
+    const parsed = parseAntigravityPlannerTokens(d);
     o.call({
       id: `t${i}`,
       time: finite(at),
       model,
       effort: effort ?? EFFORT_NAME.exec(str(d.model) ?? "")?.[1]?.toLowerCase() ?? null,
       agent,
-      tokens: {
-        input: num(d.input_tokens),
-        cacheWrite: null,
-        cacheRead: num(d.cache_read_tokens),
-        output: num(d.output_tokens),
-        thinking: null,
-      },
+      tokens: parsed
+        ? {
+            input: parsed.input,
+            cacheWrite: null,
+            cacheRead: parsed.cacheRead,
+            output: num(d.output_tokens),
+            thinking: null,
+          }
+        : null,
     });
   });
   return o.records;
@@ -1843,3 +1895,143 @@ export const listChats = (home: string, opts: ListOptions = {}): Promise<ChatEnt
 
 export const readChat = (entry: ChatEntry): Promise<ChatContents> =>
   Promise.resolve(readChatSync(entry));
+
+// Live context-size readers -----------------------------------------------------------------------
+
+function resolveAntigravityTranscript(
+  conversationId: string,
+  opts?: { appDataDir?: string; home?: string },
+): string | null {
+  if (opts?.appDataDir) {
+    const candidate = transcriptFile(opts.appDataDir, conversationId);
+    const st = statPath(candidate, true);
+    return st.ok && st.stats.isFile() ? candidate : null;
+  }
+  const home = opts?.home ?? os.homedir();
+  for (const root of AGY_ROOTS) {
+    const candidate = transcriptFile(path.join(home, ".gemini", root), conversationId);
+    const st = statPath(candidate, true);
+    if (st.ok && st.stats.isFile()) return candidate;
+  }
+  return null;
+}
+
+/**
+ * Reads the latest `PLANNER_RESPONSE` context size (`input_tokens + cache_read_tokens`) from an
+ * Antigravity transcript using a bounded 256 KiB tail read.
+ */
+export function readAntigravityContextSize(
+  conversationId: string,
+  opts?: { appDataDir?: string; home?: string },
+): ContextSizeResult {
+  if (!SESSION_ID.test(conversationId)) return { ok: false, reason: "missing" };
+  const file = resolveAntigravityTranscript(conversationId, opts);
+  if (file === null) return { ok: false, reason: "missing" };
+
+  let text: string;
+  let truncated: boolean;
+  let fd: number;
+  try {
+    fd = fs.openSync(file, "r");
+  } catch (err) {
+    return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
+  }
+  try {
+    const st = fs.fstatSync(fd);
+    if (!st.isFile()) return { ok: false, reason: "missing" };
+    if (st.size === 0) return { ok: false, reason: "no-tokens" };
+    truncated = st.size > TAIL_READ_BUDGET;
+    const readLen = truncated ? TAIL_READ_BUDGET : st.size;
+    const startPos = st.size - readLen;
+    const buf = Buffer.alloc(readLen);
+    let offset = 0;
+    while (offset < readLen) {
+      const n = fs.readSync(fd, buf, offset, readLen - offset, startPos + offset);
+      if (n <= 0) break;
+      offset += n;
+    }
+    text = buf.subarray(0, offset).toString("utf8");
+  } catch (err) {
+    return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
+  } finally {
+    fs.closeSync(fd);
+  }
+
+  let body = text;
+  if (truncated) {
+    const nl = text.indexOf("\n");
+    if (nl === -1) return { ok: false, reason: "oversize-record" };
+    body = text.slice(nl + 1);
+    if (body.trim() === "") return { ok: false, reason: "oversize-record" };
+  }
+
+  const rawLines = body.split("\n");
+  let parsedCount = 0;
+  let badJsonCount = 0;
+  let sawPlanner = false;
+  for (let i = rawLines.length - 1; i >= 0; i--) {
+    const trimmed = rawLines[i].trim();
+    if (trimmed === "") continue;
+    const r = parseJson(trimmed);
+    if (!r.ok || !isObj(r.value)) {
+      badJsonCount += 1;
+      continue;
+    }
+    parsedCount += 1;
+    if (r.value.type === "PLANNER_RESPONSE") {
+      sawPlanner = true;
+      const parsed = parseAntigravityPlannerTokens(r.value);
+      if (parsed !== null) return { ok: true, size: parsed.total };
+    }
+  }
+
+  if (sawPlanner) return { ok: false, reason: "no-tokens" };
+  if (parsedCount === 0 && badJsonCount > 0) return { ok: false, reason: "unparseable" };
+  if (truncated) return { ok: false, reason: "oversize-record" };
+  return { ok: false, reason: "no-tokens" };
+}
+
+/**
+ * Reads the latest completed assistant message's context size (`tokens.input + tokens.cache.read`)
+ * from OpenCode's SQLite database via a temporary read-only copy.
+ */
+export function readOpencodeContextSize(
+  sessionId: string,
+  opts?: { opencodeDb?: string; home?: string },
+): ContextSizeResult {
+  if (!SESSION_ID.test(sessionId)) return { ok: false, reason: "missing" };
+  const home = opts?.home ?? os.homedir();
+  const dbFile = opts?.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
+  const st = statPath(dbFile, true);
+  if (!st.ok || !st.stats.isFile()) return { ok: false, reason: "missing" };
+
+  return withDbSync(dbFile, (db): ContextSizeResult => {
+    if (!db) return { ok: false, reason: "unparseable" };
+    const tables = tableNames(db);
+    if (!tables.has("session_message")) return { ok: false, reason: "unparseable" };
+    const rows = db
+      .prepare(
+        "select data from session_message where session_id = ? and type = 'assistant' order by seq desc",
+      )
+      .all(sessionId);
+    let badJson = false;
+    for (const row of rows) {
+      const raw = typeof row.data === "string" ? row.data : "";
+      const r = parseJson(raw);
+      if (!r.ok || !isObj(r.value)) {
+        badJson = true;
+        continue;
+      }
+      const parsed = parseOpencodeMessageTokens(r.value);
+      if (parsed !== null) return { ok: true, size: parsed.total };
+    }
+    if (badJson) return { ok: false, reason: "unparseable" };
+    if (rows.length > 0) return { ok: false, reason: "no-tokens" };
+    const exists =
+      (tables.has("session_v2") &&
+        db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !== undefined) ||
+      db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
+        undefined;
+    return { ok: false, reason: exists ? "no-tokens" : "missing" };
+  });
+}
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 277ca5fa0..3096a31da 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -134,3 +134,5 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
+{"schema":3,"ts":1797330123519,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797330123519}
+{"schema":3,"ts":1797333096167,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797333096167}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index da6e293c3..382a58f91 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -135,7 +135,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:47`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
+  - `bkit-design-brainstorm-ideate-1:46`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -195,9 +195,9 @@ Clause section lines:
 - hook:
   - specialised: `gateguard-new-file`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
-  - `bkit-design-brainstorm-ideate-2:49`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
+  - `bkit-design-brainstorm-ideate-2:48`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -220,9 +220,9 @@ Clause section lines:
   - specialised: `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`
   - applies: `bkit-plan-scope-*`, `bkit-plan-review-1`, `bkit-ship-deferred-sweep`
 - drift:
-  - `bkit-build-plan-tasks:33`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-tasks:32`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-build-plan-gaps-remediate:33`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-gaps-remediate:32`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
 
 ```text
@@ -264,7 +264,7 @@ Clause section lines:
   - condensed: `bkit-design-brainstorm-ideate-1`
   - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -368,7 +368,7 @@ Clause section lines:
   - specialised: all except `bkit-audit-adoption`, `bkit-audit-analytics`, `bkit-audit-config`, `bkit-audit-security`, `bkit-audit-slop`
   - applies: `bkit-audit-agents`, `bkit-audit-dead-code`, `bkit-audit-deferrals`, `bkit-audit-models`
 - drift:
-  - `bkit-ship-conflict-resolve:108`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
+  - `bkit-ship-conflict-resolve:107`: "Run `pnpm bkit:gate:install-static-unit-build`." Runs `pnpm bkit:gate:install-static-unit-build`, not the push gate the pre-push hook runs
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -951,11 +951,11 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-deferrals`
 - drift:
-  - `bkit-build-plan-tasks:33`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-tasks:32`: "NEVER append to `docs/deferrals.jsonl`, because blocked plan tasks" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-build-plan-gaps-remediate:33`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
+  - `bkit-build-plan-gaps-remediate:32`: "NEVER append to `docs/deferrals.jsonl`" Says never append to docs/deferrals.jsonl; consistent with `finish-over-deferrals` (blocked in-scope work is not a deferral) but reads as the inverse of `deferred-work`'s ALWAYS-append
     - kept: a blocked in-scope plan task is not a deferral; it is reported to the orchestrator, which routes it
-  - `bkit-ship-update-docs:67`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
+  - `bkit-ship-update-docs:66`: "Do not write `docs/deferrals.jsonl`." Forbids writing `docs/deferrals.jsonl`; deferrals are surfaced for human review only
     - kept: the rows it surfaces already sit in `docs/deferrals.jsonl`; it reads them for human review and adds no deferral of its own
 
 ```text
@@ -1190,7 +1190,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-issues`
 - drift:
-  - `bkit-utility-update-tracker:104`: "`mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })`" Lists open issues, reads milestones, children, parent, priority, size, board items, board fields, repo labels and team states, and writes title, labels, board status, priority, size, milestone, parent and blocked-by through the tracker MCP in steps 7 and 9 with no `bkit` verb tried first; `tracker-mcps` allows the MCP only when a verb prints `tracker.done: false` or exits 80
+  - `bkit-utility-update-tracker:103`: "`mcp__github__list_issues({ owner: "{OWNER}", repo: "{REPO}", state: "OPEN" })`" Lists open issues, reads milestones, children, parent, priority, size, board items, board fields, repo labels and team states, and writes title, labels, board status, priority, size, milestone, parent and blocked-by through the tracker MCP in steps 7 and 9 with no `bkit` verb tried first; `tracker-mcps` allows the MCP only when a verb prints `tracker.done: false` or exits 80
     - kept: no bkit verb lists issues, reads these fields or writes them outside a workflow step; the same MCP read returns title, labels, state, body and blocker ids, so a `bkit issues fetch` or `bkit issues blocked-by` per issue would repeat it (`command-output`)
 
 ```text
@@ -1235,7 +1235,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-ship-conflict-resolve:32`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
+  - `bkit-ship-conflict-resolve:31`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
     - kept: staging and `git rebase --continue` are the in-progress rebase resolution `destructive-git-prohibited` carves out, and `git merge --abort` is on none of its prohibited forms; the caller commits and pushes
 
 ```text
@@ -1377,7 +1377,7 @@ Clause section lines:
 - permission:
   - partial: `deny-force-push`
 - drift:
-  - `bkit-ship-conflict-resolve:32`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
+  - `bkit-ship-conflict-resolve:31`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
     - kept: staging and `git rebase --continue` are the in-progress rebase resolution `destructive-git-prohibited` carves out, and `git merge --abort` is on none of its prohibited forms; the caller commits and pushes
 
 ```text
@@ -1620,7 +1620,7 @@ Clause section lines:
   - condensed: `bkit-debug-failure-diagnose`, `bkit-plan-review-1`, `bkit-plan-review-2`
   - specialised: `bkit-utility-update-decisions`
 - drift:
-  - `bkit-utility-update-decisions:60`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
+  - `bkit-utility-update-decisions:59`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
     - kept: every append-only ledger is read by folding on `key` with the highest `ts` winning (`.bkit/jsonl.md`); `check-gotchas-first` names the knowledge ledger only
 
 ```text
@@ -1721,7 +1721,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`
 - drift:
-  - `bkit-build-plan-gaps-remediate:110`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-build-plan-gaps-remediate:109`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -1789,7 +1789,7 @@ Clause section lines:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-debug-failure-remediate`
 - drift:
-  - `bkit-debug-failure-remediate:93`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-debug-failure-remediate:92`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index b7edf5666..6da6151f8 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -475,6 +475,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - any `manage-*`, which only `bkit manage` writes.
   - Refused old names: `owner-directed-fix`, `owner-directed-fix-detail`, `owner-authorized-continuation`, `owner-signoff-verbal`, `owner-direction-change` and `manager-directed-fix`.
 - Every other kebab-case type outside the folded, engine-only and reserved sets stays free (for example `ship-merge-ci`).
+- Engine-only `compaction-advice` rows are written solely by `bkit steps finish` (`bkit status row` refuses `--type=compaction-advice` and points to `steps finish`). Shape: `{type: "compaction-advice", workflow, at, step, stepLabel?, platform, session, result}` where `session` is a chat fingerprint, `result` is `advised` (`size`, `window`, `posted`, optional `stepLabel`), `delivered`, or `unreadable` (`reason`: `missing|unparseable|no-tokens|oversize-record`). Never carries raw transcript text.
 
 ## `engine-action` rows
 
diff --git a/.bkit/version b/.bkit/version
index 7c1fcf963..350691dc3 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "12ba1b731b8899687aed6e7efef185ba5bc66ecf56e981f0856e8a24884461ca",
+    ".bkit/jsonl.md": "9f3e6a4f69f7b89e9ae0f2a01dec33585e246907d3007339253bf0a714c303b2",
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "00684f90a5cb7044c5aa85e70d5ff9fa7df346ebb0544e3ad3d05132925a3401",
+    ".bkit/workflows.md": "192de7bff583b95848949e7a3ba2371996d0db15ae5bb74b3953df0884d8e5d3",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index df3b306c5..123cd5963 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -314,6 +314,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
+| `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. Written only by `bkit steps finish` (before `writeStepRow` so the step commit carries it); `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised` (carrying `size`, `window`, `posted` and optional `stepLabel` for carried comments), `delivered` (written when a later posted step comment carries an unposted `advised` sentence) or `unreadable` (`reason`: `missing\|unparseable\|no-tokens\|oversize-record`). Not folded; step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -343,6 +344,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `engine-action` | the verb that acts (`steps finish --post`), before its own row and commit |
 | `challenge-gate` | `bkit challenge gate --file=` |
 | `test-run` | `bkit tests run --file= --workflow= --step= [--attempt=]` |
+| `compaction-advice` | `bkit steps finish` (automatic on `recommend-once` hosts; disabled by `BKIT_COMPACTION_ADVICE=off`) |
 
 Ship's own audit rows (`ship-merged-on-entry`, `ship-revalidate-dispatch`, `ship-revalidate-timeout`, `ship-gate-refusal`, `ship-merge-ci`) are written with `bkit status row` in the block that decides them. No workflow block appends to `status.jsonl` or `.bkit/issues.jsonl` with `>>`.
 
diff --git a/DETAILS.md b/DETAILS.md
index 89dbb8cd0..7923998d5 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2499 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2514 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|582| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/compaction-advice.js b/dist/commands/workflow/compaction-advice.js
new file mode 100644
index 000000000..68577ba32
--- /dev/null
+++ b/dist/commands/workflow/compaction-advice.js
@@ -0,0 +1,188 @@
+// commands/workflow/compaction-advice.ts — per-host compaction state lookup and fail-open
+// once-per-chat compaction recommendation helper.
+//
+// Leaf module strictly below `run-facts.ts` and `steps.ts` (zero workflow-command imports) so it
+// never enters the workflow ESM import cycle.
+import fs from "node:fs";
+import { rebasePaused } from "../../ledgers/journal.js";
+import { COMPACTION_ADVICE_ROW, appendLine, } from "../../ledgers/status.js";
+import { chatFingerprint, readAntigravityContextSize, readOpencodeContextSize, } from "../../shared/chats.js";
+import { readBkitConfig } from "../../shared/settings.js";
+/** Canonical per-host compaction policy; held in parity with `.bkit/providers.md`. */
+export const COMPACTION_HOST_TABLE = [
+    { platform: "claude-code", overrideSet: false, state: "native" },
+    { platform: "codex", overrideSet: false, state: "native" },
+    { platform: "antigravity", overrideSet: true, state: "native" },
+    { platform: "antigravity", overrideSet: false, state: "recommend-once" },
+    { platform: "opencode", overrideSet: false, state: "recommend-once" },
+    { platform: "cursor", overrideSet: false, state: "limitation" },
+    { platform: "unknown", overrideSet: false, state: "limitation" },
+];
+export function compactionStateFor(platform, overrideSet) {
+    if (platform === "claude-code" || platform === "codex")
+        return "native";
+    if (platform === "antigravity")
+        return overrideSet ? "native" : "recommend-once";
+    if (platform === "opencode")
+        return "recommend-once";
+    return "limitation";
+}
+export function formatCompactionSentence(stepLabel, size, window) {
+    return `Step ${stepLabel}: context was ${size.toLocaleString("en-US")} tokens, over the ${window.toLocaleString("en-US")}-token window. If you are present, run /compact in this chat; the workflow carries on.`;
+}
+function logFailOpen(log, err) {
+    const message = err instanceof Error ? err.message : String(err);
+    log(`compaction advice error (fail-open): ${message}`);
+}
+function evaluateCompactionAdvice(input) {
+    if (input.env.BKIT_COMPACTION_ADVICE === "off")
+        return null;
+    if (rebasePaused(input.cwd))
+        return null;
+    const { platform, id } = input.chat;
+    if (!id || platform === "unknown")
+        return null;
+    const overrideSet = Boolean(input.env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
+    if (compactionStateFor(platform, overrideSet) !== "recommend-once")
+        return null;
+    const session = chatFingerprint(platform, id);
+    let advisedRow = null;
+    let hasDelivered = false;
+    let hasUnreadable = false;
+    for (const row of input.runRows) {
+        if (row.type !== COMPACTION_ADVICE_ROW || row.session !== session)
+            continue;
+        if (row.result === "advised")
+            advisedRow = row;
+        else if (row.result === "delivered")
+            hasDelivered = true;
+        else if (row.result === "unreadable")
+            hasUnreadable = true;
+    }
+    if (advisedRow !== null) {
+        if (advisedRow.posted === true || hasDelivered)
+            return null;
+        const label = typeof advisedRow.stepLabel === "string" && advisedRow.stepLabel.length > 0
+            ? advisedRow.stepLabel
+            : typeof advisedRow.step === "string" && advisedRow.step.length > 0
+                ? advisedRow.step
+                : input.stepLabel;
+        const size = typeof advisedRow.size === "number" ? advisedRow.size : 0;
+        const window = typeof advisedRow.window === "number"
+            ? advisedRow.window
+            : readBkitConfig(input.cwd).autoCompactWindow;
+        return {
+            kind: "carry",
+            sentence: formatCompactionSentence(label, size, window),
+            platform,
+            session,
+        };
+    }
+    const window = readBkitConfig(input.cwd).autoCompactWindow;
+    const readResult = platform === "antigravity"
+        ? (input.readAntigravitySize ?? readAntigravityContextSize)(id, {
+            appDataDir: input.env.ANTIGRAVITY_APP_DATA_DIR || undefined,
+            home: input.env.HOME || undefined,
+        })
+        : (input.readOpencodeSize ?? readOpencodeContextSize)(id, {
+            opencodeDb: input.opencodeDb,
+            home: input.env.HOME || undefined,
+        });
+    if (!readResult.ok) {
+        if (hasUnreadable)
+            return null;
+        input.log(`compaction advice: size unreadable for ${platform} chat ${session} (${readResult.reason})`);
+        return {
+            kind: "unreadable",
+            platform,
+            session,
+            reason: readResult.reason,
+        };
+    }
+    if (readResult.size < window)
+        return null;
+    return {
+        kind: "advised",
+        sentence: formatCompactionSentence(input.stepLabel, readResult.size, window),
+        stepLabel: input.stepLabel,
+        platform,
+        session,
+        size: readResult.size,
+        window,
+    };
+}
+/**
+ * Evaluates whether the calling chat should receive a once-per-chat-per-run `/compact`
+ * recommendation, carry an undelivered comment, or record an unreadable size. Fails open on any
+ * error.
+ */
+export function prepareCompactionAdvice(input) {
+    try {
+        return evaluateCompactionAdvice(input);
+    }
+    catch (err) {
+        logFailOpen(input.log, err);
+        return null;
+    }
+}
+function buildAdviceRow(pending, opts) {
+    const at = opts.now ?? new Date().toISOString();
+    if (pending.kind === "advised") {
+        return {
+            type: COMPACTION_ADVICE_ROW,
+            workflow: opts.workflow,
+            at,
+            step: opts.step,
+            stepLabel: pending.stepLabel,
+            platform: pending.platform,
+            session: pending.session,
+            result: "advised",
+            size: pending.size,
+            window: pending.window,
+            posted: opts.commentPosted,
+        };
+    }
+    if (pending.kind === "carry") {
+        if (!opts.commentPosted)
+            return null;
+        return {
+            type: COMPACTION_ADVICE_ROW,
+            workflow: opts.workflow,
+            at,
+            step: opts.step,
+            platform: pending.platform,
+            session: pending.session,
+            result: "delivered",
+        };
+    }
+    return {
+        type: COMPACTION_ADVICE_ROW,
+        workflow: opts.workflow,
+        at,
+        step: opts.step,
+        platform: pending.platform,
+        session: pending.session,
+        result: "unreadable",
+        reason: pending.reason,
+    };
+}
+/**
+ * Appends the `compaction-advice` status row for a prepared decision before `writeStepRow` commits.
+ * Returns the appended line (for rollback hygiene), or `null` when nothing was written. Fails open.
+ */
+export function finalizeCompactionAdvice(pending, opts) {
+    if (!pending)
+        return null;
+    try {
+        const row = buildAdviceRow(pending, opts);
+        if (!row)
+            return null;
+        const line = appendLine(row);
+        fs.appendFileSync(opts.statusPath, line);
+        return line;
+    }
+    catch (err) {
+        logFailOpen(opts.log, err);
+        return null;
+    }
+}
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0acaa884b..0f8514eef 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -445,6 +445,7 @@ export const MARK_ROWS = new Set([
     "correction-candidate",
     "correction-succeeded",
     "decision-answer",
+    "compaction-advice",
 ]);
 /** The `session` fingerprints on the run's status rows, in row order, each once. */
 export function runChats(rows) {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 95060e5d0..6b3cb72f6 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -979,8 +979,15 @@ export const statusCommand = {
                     throw new CommandError(EXIT.USAGE, `--type ${type} is not kebab-case`);
                 if (FOLDED_TYPES.has(type))
                     throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
-                if (ENGINE_ROW_TYPES.has(type))
-                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`);
+                if (ENGINE_ROW_TYPES.has(type)) {
+                    const owners = {
+                        "decision-counts": "`decisions counts`",
+                        "decision-ledger-append": "`ledgers append --ledger=decisions`",
+                        "decision-answer": "`decisions apply` or `decisions record`",
+                        "compaction-advice": "`steps finish`",
+                    };
+                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${owners[type] ?? "its owning verb"}`);
+                }
                 const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                 const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                 if (clash.length > 0)
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 3902e585d..36f4188cf 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -22,14 +22,15 @@ import { readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, } from "../lib.js";
 import { activeRunStart, nextDecisionNumber, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
-import { planFiles } from "./run-facts.js";
+import { hostChat, planFiles, runStatusRows } from "./run-facts.js";
+import { finalizeCompactionAdvice, prepareCompactionAdvice, } from "./compaction-advice.js";
 import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
 import { EXIT_FOREIGN_PATH, activeRecord, ownPathCommit, ownSet, } from "./ledgers.js";
 import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
-import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
+import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusEvents, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
@@ -1793,6 +1794,30 @@ async function finish(ctx) {
     // The step's tracker comment: header fields in one fixed order.
     let comment = null;
     const number = str(f.number);
+    const stepLabel = number !== undefined && number.length > 0
+        ? number
+        : isResumable(workflow)
+            ? String(WORKFLOW_STEPS[workflow].find((s) => s.step === step)?.number ?? step)
+            : step;
+    let advice = null;
+    try {
+        const startAt = fs.existsSync(file) ? activeRunStart(file, workflow)?.at : undefined;
+        const activeRows = typeof startAt === "string" ? runStatusRows(readStatusEvents(file), workflow, startAt) : [];
+        const chat = hostChat(process.env, undefined, ctx.log);
+        advice = prepareCompactionAdvice({
+            chat,
+            runRows: activeRows,
+            step,
+            stepLabel,
+            cwd: ctx.cwd,
+            env: process.env,
+            log: ctx.log,
+        });
+    }
+    catch (err) {
+        const detail = err instanceof Error ? err.message : String(err);
+        ctx.log(`compaction advice error (fail-open): ${detail}`);
+    }
     if (number !== undefined) {
         const title = str(f.title);
         if (title === undefined)
@@ -1836,6 +1861,9 @@ async function finish(ctx) {
             ref: linkRef,
             bodyFile: f.commentBody === true ? artifacts.find((a) => !isUrl(a)) : undefined,
         });
+        if (advice !== null && (advice.kind === "advised" || advice.kind === "carry")) {
+            comment = `${comment}\n\n${advice.sentence}`;
+        }
     }
     // --post: post, then record the engine-action row, then the step row and commit
     // carry both. A re-run with the same key and body is deduped, never posted twice.
@@ -1853,6 +1881,31 @@ async function finish(ctx) {
                 : "routine",
         });
     }
+    const commentPosted = tracker !== undefined && "done" in tracker && tracker.done === true;
+    const preAdviceSize = fs.existsSync(file) ? fs.statSync(file).size : null;
+    const appendedAdviceLine = finalizeCompactionAdvice(advice, {
+        statusPath: file,
+        workflow,
+        step,
+        commentPosted,
+        log: ctx.log,
+    });
+    const rollbackAdviceRow = () => {
+        if (appendedAdviceLine === null || preAdviceSize === null || !fs.existsSync(file))
+            return;
+        try {
+            const expected = Buffer.from(appendedAdviceLine, "utf-8");
+            const current = fs.readFileSync(file);
+            if (current.length === preAdviceSize + expected.length &&
+                current.subarray(preAdviceSize).equals(expected)) {
+                fs.truncateSync(file, preAdviceSize);
+            }
+        }
+        catch (err) {
+            const detail = err instanceof Error ? err.message : String(err);
+            ctx.log(`compaction advice error (fail-open): ${detail}`);
+        }
+    };
     if (planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.nextText);
     let written;
@@ -1874,16 +1927,24 @@ async function finish(ctx) {
         }, ctx.log);
     }
     catch (err) {
+        rollbackAdviceRow();
         if (planTick !== undefined && planTick.ticked.length > 0)
             fs.writeFileSync(planTick.planFile, planTick.originalText);
         throw err;
     }
+    if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN)
+        rollbackAdviceRow();
     if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
         fs.writeFileSync(planTick.planFile, planTick.originalText);
     if (written.code === EXIT.OK && planTick !== undefined) {
         for (const n of planTick.ticked)
             ctx.log(`ticked TASK ${n}`);
     }
+    const progressLine = written.progressLine === undefined
+        ? undefined
+        : written.code === EXIT.OK && advice?.kind === "advised"
+            ? `${written.progressLine} · ${advice.sentence}`
+            : written.progressLine;
     const checks = gateChecks(ctx.cwd, {
         file,
         workflow,
@@ -1907,7 +1968,7 @@ async function finish(ctx) {
         row: written.row,
         parentSha: written.row.parentSha,
         commit: written.commit,
-        ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
+        ...(progressLine === undefined ? {} : { progressLine }),
         ...(planTick === undefined ? {} : { ticked: written.code === EXIT.OK ? planTick.ticked : [] }),
         pass,
         generate,
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 6da8b13f6..c03662119 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -383,11 +383,14 @@ export function fold(events) {
     }
     return runs;
 }
-/** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
+/** Engine-only status row type recording once-per-chat compaction recommendations. */
+export const COMPACTION_ADVICE_ROW = "compaction-advice";
+/** Row types only the engine appends: `decisions counts`, `decisions apply`, `decisions record`, `ledgers append`, and `steps finish`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES = new Set([
     "decision-counts",
     "decision-answer",
     "decision-ledger-append",
+    COMPACTION_ADVICE_ROW,
 ]);
 /** Directed status row types, their required and optional fields, `by` and `via` sets, and reserved prefixes. */
 export const DIRECTED_ROW_TYPES = {
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index fe1bc24fb..70833be1a 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -21,6 +21,8 @@ export const PLATFORMS = [
     "cursor",
     "antigravity",
 ];
+/** Byte budget for bounded tail reads of live chat transcripts (256 KiB). */
+export const TAIL_READ_BUDGET = 256 * 1024;
 const isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
 const str = (v) => (typeof v === "string" ? v : null);
 const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
@@ -914,6 +916,27 @@ function listCodex(home) {
 }
 // OpenCode: ~/.local/share/opencode/opencode.db, tables session_v2 + session_message ------------
 const OPENCODE_SHELL = new Set(["bash", "shell"]);
+const nonNegSafeInt = (v) => typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;
+function parseOpencodeMessageTokens(record) {
+    const tk = isObj(record.tokens) ? record.tokens : null;
+    if (!tk)
+        return null;
+    const input = nonNegSafeInt(tk.input);
+    if (input === null)
+        return null;
+    let cacheRead = null;
+    if (tk.cache !== undefined && tk.cache !== null) {
+        if (!isObj(tk.cache))
+            return null;
+        if (tk.cache.read !== undefined && tk.cache.read !== null) {
+            cacheRead = nonNegSafeInt(tk.cache.read);
+            if (cacheRead === null)
+                return null;
+        }
+    }
+    const total = input + (cacheRead ?? 0);
+    return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
+}
 function opencodeRecords(session, messages) {
     const o = new Out();
     o.meta({ cwd: session.cwd, hostVersion: session.version, entrypoint: "opencode" });
@@ -928,19 +951,22 @@ function opencodeRecords(session, messages) {
             const tk = isObj(d.tokens) ? d.tokens : {};
             const cache = isObj(tk.cache) ? tk.cache : {};
             const model = isObj(d.model) ? d.model : {};
+            const parsed = parseOpencodeMessageTokens(d);
             o.call({
                 id,
                 time: finite(at),
                 model: str(model.id),
                 effort: str(model.variant),
                 agent: str(d.agent),
-                tokens: {
-                    input: num(tk.input),
-                    cacheWrite: num(cache.write),
-                    cacheRead: num(cache.read),
-                    output: num(tk.output),
-                    thinking: num(tk.reasoning),
-                },
+                tokens: parsed
+                    ? {
+                        input: parsed.input,
+                        cacheWrite: num(cache.write),
+                        cacheRead: parsed.cacheRead,
+                        output: num(tk.output),
+                        thinking: num(tk.reasoning),
+                    }
+                    : null,
             });
             for (const c of arr(d.content)) {
                 if (!isObj(c))
@@ -977,8 +1003,8 @@ function opencodeRecords(session, messages) {
     }
     return o.records;
 }
-function listOpencode(home) {
-    const dbFile = path.join(home, ".local", "share", "opencode", "opencode.db");
+function listOpencode(home, opts) {
+    const dbFile = opts.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
     const raws = withDbSync(dbFile, (db) => {
         if (!db)
             return [];
@@ -1318,6 +1344,19 @@ function briefAgent(text) {
     return names.size === 1 ? [...names][0] : null;
 }
 const transcriptFile = (rootDir, id) => path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
+function parseAntigravityPlannerTokens(record) {
+    const input = nonNegSafeInt(record.input_tokens);
+    if (input === null)
+        return null;
+    let cacheRead = null;
+    if (record.cache_read_tokens !== undefined && record.cache_read_tokens !== null) {
+        cacheRead = nonNegSafeInt(record.cache_read_tokens);
+        if (cacheRead === null)
+            return null;
+    }
+    const total = input + (cacheRead ?? 0);
+    return Number.isSafeInteger(total) ? { input, cacheRead, total } : null;
+}
 /** The conversation's records from its transcript, for when its `.db` cannot be read. */
 function agyTranscriptRecords(rootDir, id) {
     const o = new Out();
@@ -1330,19 +1369,22 @@ function agyTranscriptRecords(rootDir, id) {
         if (d.type !== "PLANNER_RESPONSE")
             return;
         const { model, effort } = splitModel(str(d.model), null);
+        const parsed = parseAntigravityPlannerTokens(d);
         o.call({
             id: `t${i}`,
             time: finite(at),
             model,
             effort: effort ?? EFFORT_NAME.exec(str(d.model) ?? "")?.[1]?.toLowerCase() ?? null,
             agent,
-            tokens: {
-                input: num(d.input_tokens),
-                cacheWrite: null,
-                cacheRead: num(d.cache_read_tokens),
-                output: num(d.output_tokens),
-                thinking: null,
-            },
+            tokens: parsed
+                ? {
+                    input: parsed.input,
+                    cacheWrite: null,
+                    cacheRead: parsed.cacheRead,
+                    output: num(d.output_tokens),
+                    thinking: null,
+                }
+                : null,
         });
     });
     return o.records;
@@ -1614,3 +1656,145 @@ export function readChatSync(entry) {
 }
 export const listChats = (home, opts = {}) => Promise.resolve(listChatsSync(home, opts));
 export const readChat = (entry) => Promise.resolve(readChatSync(entry));
+// Live context-size readers -----------------------------------------------------------------------
+function resolveAntigravityTranscript(conversationId, opts) {
+    if (opts?.appDataDir) {
+        const candidate = transcriptFile(opts.appDataDir, conversationId);
+        const st = statPath(candidate, true);
+        return st.ok && st.stats.isFile() ? candidate : null;
+    }
+    const home = opts?.home ?? os.homedir();
+    for (const root of AGY_ROOTS) {
+        const candidate = transcriptFile(path.join(home, ".gemini", root), conversationId);
+        const st = statPath(candidate, true);
+        if (st.ok && st.stats.isFile())
+            return candidate;
+    }
+    return null;
+}
+/**
+ * Reads the latest `PLANNER_RESPONSE` context size (`input_tokens + cache_read_tokens`) from an
+ * Antigravity transcript using a bounded 256 KiB tail read.
+ */
+export function readAntigravityContextSize(conversationId, opts) {
+    if (!SESSION_ID.test(conversationId))
+        return { ok: false, reason: "missing" };
+    const file = resolveAntigravityTranscript(conversationId, opts);
+    if (file === null)
+        return { ok: false, reason: "missing" };
+    let text;
+    let truncated;
+    let fd;
+    try {
+        fd = fs.openSync(file, "r");
+    }
+    catch (err) {
+        return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
+    }
+    try {
+        const st = fs.fstatSync(fd);
+        if (!st.isFile())
+            return { ok: false, reason: "missing" };
+        if (st.size === 0)
+            return { ok: false, reason: "no-tokens" };
+        truncated = st.size > TAIL_READ_BUDGET;
+        const readLen = truncated ? TAIL_READ_BUDGET : st.size;
+        const startPos = st.size - readLen;
+        const buf = Buffer.alloc(readLen);
+        let offset = 0;
+        while (offset < readLen) {
+            const n = fs.readSync(fd, buf, offset, readLen - offset, startPos + offset);
+            if (n <= 0)
+                break;
+            offset += n;
+        }
+        text = buf.subarray(0, offset).toString("utf8");
+    }
+    catch (err) {
+        return { ok: false, reason: isMissing(err) ? "missing" : "unparseable" };
+    }
+    finally {
+        fs.closeSync(fd);
+    }
+    let body = text;
+    if (truncated) {
+        const nl = text.indexOf("\n");
+        if (nl === -1)
+            return { ok: false, reason: "oversize-record" };
+        body = text.slice(nl + 1);
+        if (body.trim() === "")
+            return { ok: false, reason: "oversize-record" };
+    }
+    const rawLines = body.split("\n");
+    let parsedCount = 0;
+    let badJsonCount = 0;
+    let sawPlanner = false;
+    for (let i = rawLines.length - 1; i >= 0; i--) {
+        const trimmed = rawLines[i].trim();
+        if (trimmed === "")
+            continue;
+        const r = parseJson(trimmed);
+        if (!r.ok || !isObj(r.value)) {
+            badJsonCount += 1;
+            continue;
+        }
+        parsedCount += 1;
+        if (r.value.type === "PLANNER_RESPONSE") {
+            sawPlanner = true;
+            const parsed = parseAntigravityPlannerTokens(r.value);
+            if (parsed !== null)
+                return { ok: true, size: parsed.total };
+        }
+    }
+    if (sawPlanner)
+        return { ok: false, reason: "no-tokens" };
+    if (parsedCount === 0 && badJsonCount > 0)
+        return { ok: false, reason: "unparseable" };
+    if (truncated)
+        return { ok: false, reason: "oversize-record" };
+    return { ok: false, reason: "no-tokens" };
+}
+/**
+ * Reads the latest completed assistant message's context size (`tokens.input + tokens.cache.read`)
+ * from OpenCode's SQLite database via a temporary read-only copy.
+ */
+export function readOpencodeContextSize(sessionId, opts) {
+    if (!SESSION_ID.test(sessionId))
+        return { ok: false, reason: "missing" };
+    const home = opts?.home ?? os.homedir();
+    const dbFile = opts?.opencodeDb ?? path.join(home, ".local", "share", "opencode", "opencode.db");
+    const st = statPath(dbFile, true);
+    if (!st.ok || !st.stats.isFile())
+        return { ok: false, reason: "missing" };
+    return withDbSync(dbFile, (db) => {
+        if (!db)
+            return { ok: false, reason: "unparseable" };
+        const tables = tableNames(db);
+        if (!tables.has("session_message"))
+            return { ok: false, reason: "unparseable" };
+        const rows = db
+            .prepare("select data from session_message where session_id = ? and type = 'assistant' order by seq desc")
+            .all(sessionId);
+        let badJson = false;
+        for (const row of rows) {
+            const raw = typeof row.data === "string" ? row.data : "";
+            const r = parseJson(raw);
+            if (!r.ok || !isObj(r.value)) {
+                badJson = true;
+                continue;
+            }
+            const parsed = parseOpencodeMessageTokens(r.value);
+            if (parsed !== null)
+                return { ok: true, size: parsed.total };
+        }
+        if (badJson)
+            return { ok: false, reason: "unparseable" };
+        if (rows.length > 0)
+            return { ok: false, reason: "no-tokens" };
+        const exists = (tables.has("session_v2") &&
+            db.prepare("select 1 from session_v2 where id = ? limit 1").get(sessionId) !== undefined) ||
+            db.prepare("select 1 from session_message where session_id = ? limit 1").get(sessionId) !==
+                undefined;
+        return { ok: false, reason: exists ? "no-tokens" : "missing" };
+    });
+}
diff --git a/docs/capabilities.md b/docs/capabilities.md
index b2f6eda61..38e66fc07 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,16 +89,16 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-15 module-scope side effects in 6 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+15 module-scope side effects in 6 of 133 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 244 | 151 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 228 | 142 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 228 | 142 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 228 | 142 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 228 | 142 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 246 | 152 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 230 | 143 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 230 | 143 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 230 | 143 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 230 | 143 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,16 +126,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2499 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2514 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|582| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
@@ -278,6 +278,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>162 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>101 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
@@ -302,7 +303,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>20 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>107 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>108 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>36 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
@@ -333,7 +334,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>103 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>106 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -341,7 +342,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
-      n_bkit_core_engine_shared_chats["chats<br/>129 symbols · 1 files"]
+      n_bkit_core_engine_shared_chats["chats<br/>138 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
@@ -377,8 +378,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|27| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
@@ -396,6 +397,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
+  n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
@@ -423,7 +425,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_ledgers_compact -->|16| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_shared_chats -->|16| n_bkit_core_engine_shared_json
   nscripts_harvest -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
   n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
@@ -469,6 +470,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
+  n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
@@ -557,6 +559,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
+  n_bkit_core_engine_commands_workflow_compaction_advice -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
@@ -567,6 +570,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_counters
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
+  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
@@ -604,7 +609,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
+  n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_compaction_advice
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
@@ -679,6 +684,7 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_audit_report stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_branches stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_challenge stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_compaction_advice stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_completeness stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_context stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_counters stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -829,18 +835,18 @@ flowchart LR
   linkStyle 87 stroke:#59636e,stroke-width:6px
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
-  linkStyle 90 stroke:#59636eb3,stroke-width:3px
-  linkStyle 91 stroke:#59636eb3,stroke-width:3px
-  linkStyle 92 stroke:#59636eb3,stroke-width:3px
-  linkStyle 93 stroke:#59636eb3,stroke-width:3px
-  linkStyle 94 stroke:#59636eb3,stroke-width:3px
-  linkStyle 95 stroke:#59636eb3,stroke-width:3px
-  linkStyle 96 stroke:#59636eb3,stroke-width:3px
-  linkStyle 97 stroke:#59636eb3,stroke-width:3px
-  linkStyle 98 stroke:#59636eb3,stroke-width:3px
-  linkStyle 99 stroke:#59636eb3,stroke-width:3px
-  linkStyle 100 stroke:#59636eb3,stroke-width:3px
-  linkStyle 101 stroke:#59636eb3,stroke-width:3px
+  linkStyle 90 stroke:#59636e,stroke-width:6px
+  linkStyle 91 stroke:#59636e,stroke-width:6px
+  linkStyle 92 stroke:#59636e,stroke-width:6px
+  linkStyle 93 stroke:#59636e,stroke-width:6px
+  linkStyle 94 stroke:#59636e,stroke-width:6px
+  linkStyle 95 stroke:#59636e,stroke-width:6px
+  linkStyle 96 stroke:#59636e,stroke-width:6px
+  linkStyle 97 stroke:#59636e,stroke-width:6px
+  linkStyle 98 stroke:#59636e,stroke-width:6px
+  linkStyle 99 stroke:#59636e,stroke-width:6px
+  linkStyle 100 stroke:#59636e,stroke-width:6px
+  linkStyle 101 stroke:#59636e,stroke-width:6px
   linkStyle 102 stroke:#59636eb3,stroke-width:3px
   linkStyle 103 stroke:#59636eb3,stroke-width:3px
   linkStyle 104 stroke:#59636eb3,stroke-width:3px
@@ -918,60 +924,60 @@ flowchart LR
   linkStyle 176 stroke:#59636eb3,stroke-width:3px
   linkStyle 177 stroke:#59636eb3,stroke-width:3px
   linkStyle 178 stroke:#59636eb3,stroke-width:3px
-  linkStyle 179 stroke:#59636e80,stroke-width:2px
-  linkStyle 180 stroke:#59636e80,stroke-width:2px
-  linkStyle 181 stroke:#59636e80,stroke-width:2px
-  linkStyle 182 stroke:#59636e80,stroke-width:2px
-  linkStyle 183 stroke:#59636e80,stroke-width:2px
-  linkStyle 184 stroke:#59636e80,stroke-width:2px
-  linkStyle 185 stroke:#59636e80,stroke-width:2px
-  linkStyle 186 stroke:#59636e80,stroke-width:2px
-  linkStyle 187 stroke:#59636e80,stroke-width:2px
-  linkStyle 188 stroke:#59636e80,stroke-width:2px
-  linkStyle 189 stroke:#59636e80,stroke-width:2px
-  linkStyle 190 stroke:#59636e80,stroke-width:2px
-  linkStyle 191 stroke:#59636e80,stroke-width:2px
-  linkStyle 192 stroke:#59636e80,stroke-width:2px
-  linkStyle 193 stroke:#59636e80,stroke-width:2px
-  linkStyle 194 stroke:#59636e80,stroke-width:2px
-  linkStyle 195 stroke:#59636e80,stroke-width:2px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
-  linkStyle 198 stroke:#59636e80,stroke-width:2px
-  linkStyle 199 stroke:#59636e80,stroke-width:2px
-  linkStyle 200 stroke:#59636e80,stroke-width:2px
-  linkStyle 201 stroke:#59636e80,stroke-width:2px
-  linkStyle 202 stroke:#59636e80,stroke-width:2px
-  linkStyle 203 stroke:#59636e80,stroke-width:2px
-  linkStyle 204 stroke:#59636e80,stroke-width:2px
-  linkStyle 205 stroke:#59636e80,stroke-width:2px
-  linkStyle 206 stroke:#59636e80,stroke-width:2px
-  linkStyle 207 stroke:#59636e80,stroke-width:2px
-  linkStyle 208 stroke:#59636e80,stroke-width:2px
-  linkStyle 209 stroke:#59636e80,stroke-width:2px
-  linkStyle 210 stroke:#59636e80,stroke-width:2px
-  linkStyle 211 stroke:#59636e80,stroke-width:2px
-  linkStyle 212 stroke:#59636e80,stroke-width:2px
-  linkStyle 213 stroke:#59636e80,stroke-width:2px
-  linkStyle 214 stroke:#59636e80,stroke-width:2px
-  linkStyle 215 stroke:#59636e80,stroke-width:2px
-  linkStyle 216 stroke:#59636e80,stroke-width:2px
-  linkStyle 217 stroke:#59636e80,stroke-width:2px
-  linkStyle 218 stroke:#59636e80,stroke-width:2px
-  linkStyle 219 stroke:#59636e80,stroke-width:2px
-  linkStyle 220 stroke:#59636e80,stroke-width:2px
-  linkStyle 221 stroke:#59636e80,stroke-width:2px
-  linkStyle 222 stroke:#59636e80,stroke-width:2px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
-  linkStyle 226 stroke:#59636e80,stroke-width:2px
-  linkStyle 227 stroke:#59636e80,stroke-width:2px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
-  linkStyle 229 stroke:#59636e80,stroke-width:2px
-  linkStyle 230 stroke:#59636e80,stroke-width:2px
-  linkStyle 231 stroke:#59636e80,stroke-width:2px
-  linkStyle 232 stroke:#59636e80,stroke-width:2px
+  linkStyle 179 stroke:#59636eb3,stroke-width:3px
+  linkStyle 180 stroke:#59636eb3,stroke-width:3px
+  linkStyle 181 stroke:#59636eb3,stroke-width:3px
+  linkStyle 182 stroke:#59636eb3,stroke-width:3px
+  linkStyle 183 stroke:#59636eb3,stroke-width:3px
+  linkStyle 184 stroke:#59636eb3,stroke-width:3px
+  linkStyle 185 stroke:#59636eb3,stroke-width:3px
+  linkStyle 186 stroke:#59636eb3,stroke-width:3px
+  linkStyle 187 stroke:#59636eb3,stroke-width:3px
+  linkStyle 188 stroke:#59636eb3,stroke-width:3px
+  linkStyle 189 stroke:#59636eb3,stroke-width:3px
+  linkStyle 190 stroke:#59636eb3,stroke-width:3px
+  linkStyle 191 stroke:#59636eb3,stroke-width:3px
+  linkStyle 192 stroke:#59636eb3,stroke-width:3px
+  linkStyle 193 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636eb3,stroke-width:3px
+  linkStyle 195 stroke:#59636eb3,stroke-width:3px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
+  linkStyle 198 stroke:#59636eb3,stroke-width:3px
+  linkStyle 199 stroke:#59636eb3,stroke-width:3px
+  linkStyle 200 stroke:#59636eb3,stroke-width:3px
+  linkStyle 201 stroke:#59636eb3,stroke-width:3px
+  linkStyle 202 stroke:#59636eb3,stroke-width:3px
+  linkStyle 203 stroke:#59636eb3,stroke-width:3px
+  linkStyle 204 stroke:#59636eb3,stroke-width:3px
+  linkStyle 205 stroke:#59636eb3,stroke-width:3px
+  linkStyle 206 stroke:#59636eb3,stroke-width:3px
+  linkStyle 207 stroke:#59636eb3,stroke-width:3px
+  linkStyle 208 stroke:#59636eb3,stroke-width:3px
+  linkStyle 209 stroke:#59636eb3,stroke-width:3px
+  linkStyle 210 stroke:#59636eb3,stroke-width:3px
+  linkStyle 211 stroke:#59636eb3,stroke-width:3px
+  linkStyle 212 stroke:#59636eb3,stroke-width:3px
+  linkStyle 213 stroke:#59636eb3,stroke-width:3px
+  linkStyle 214 stroke:#59636eb3,stroke-width:3px
+  linkStyle 215 stroke:#59636eb3,stroke-width:3px
+  linkStyle 216 stroke:#59636eb3,stroke-width:3px
+  linkStyle 217 stroke:#59636eb3,stroke-width:3px
+  linkStyle 218 stroke:#59636eb3,stroke-width:3px
+  linkStyle 219 stroke:#59636eb3,stroke-width:3px
+  linkStyle 220 stroke:#59636eb3,stroke-width:3px
+  linkStyle 221 stroke:#59636eb3,stroke-width:3px
+  linkStyle 222 stroke:#59636eb3,stroke-width:3px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
+  linkStyle 226 stroke:#59636eb3,stroke-width:3px
+  linkStyle 227 stroke:#59636eb3,stroke-width:3px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
+  linkStyle 229 stroke:#59636eb3,stroke-width:3px
+  linkStyle 230 stroke:#59636eb3,stroke-width:3px
+  linkStyle 231 stroke:#59636eb3,stroke-width:3px
+  linkStyle 232 stroke:#59636eb3,stroke-width:3px
   linkStyle 233 stroke:#59636e80,stroke-width:2px
   linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
@@ -1007,6 +1013,10 @@ flowchart LR
   linkStyle 265 stroke:#59636e80,stroke-width:2px
   linkStyle 266 stroke:#59636e80,stroke-width:2px
   linkStyle 267 stroke:#59636e80,stroke-width:2px
+  linkStyle 268 stroke:#59636e80,stroke-width:2px
+  linkStyle 269 stroke:#59636e80,stroke-width:2px
+  linkStyle 270 stroke:#59636e80,stroke-width:2px
+  linkStyle 271 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ef0c5fe4e..1625333a5 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -43,6 +43,7 @@ flowchart LR
 | Status `decision-answer` `step`, `goal` | Optional number, optional string | No | The `Decision order` step that picked the answer, and the goal when step 6 decided. Rows written earlier omit both. |
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
+| Status `compaction-advice` `step`, `stepLabel?`, `platform`, `session`, `result`, `size?`, `window?`, `posted?`, `reason?` | Strings, integers and a boolean | One `advised`, at most one `delivered` and at most one `unreadable` row per chat fingerprint per run | Engine-only moment row appended by `bkit steps finish`; `result` is `advised` (carrying `size`, `window`, `posted` and optional `stepLabel`), `delivered` or `unreadable` (`reason` in `missing\|unparseable\|no-tokens\|oversize-record`). Carries fingerprints, numbers and closed enums only, never raw transcript text. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
diff --git a/docs/observability.md b/docs/observability.md
index c7a9d07e5..a9d665cad 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -40,6 +40,7 @@ flowchart LR
 | --- | --- | --- |
 | Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
 | Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. |
+| Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
 | Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
 | Tool failures and tracker reporting failures | Command journal and tracker adapter | `.bkit/friction.jsonl` and the bounded diagnostics described below. |
 | Guard retries | `bkit guard retries` over the guard hooks' retry log | `.bkit/friction.jsonl` rows keyed `guard-retry-{rule}`, `recurrenceCount` = retries counted. The commands stay in the private outbox. |
@@ -145,7 +146,14 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
 - `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.
 
-The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
+The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. Similarly, `BKIT_COMPACTION_ADVICE=off` disables the once-per-chat compaction recommendation in `bkit steps finish`: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
+
+### `[bkit-steps]` prefix
+
+Step-command stderr (`bkit steps finish`). Compaction advice is fail-open and never changes the step's exit code or commit. Canonical grep patterns:
+
+- `[bkit-steps] compaction advice: size unreadable for {platform} chat {fingerprint} ({reason})` — the live context-size reader returned `missing`, `unparseable`, `no-tokens` or `oversize-record`; logged once per chat per run alongside one `compaction-advice` (`result: "unreadable"`) row.
+- `[bkit-steps] compaction advice error (fail-open): {message}` — unexpected throw inside compaction advice preparation, finalization or rollback; step exit code, comment and commit stay intact.
 
 ### `[bkit-status-holes]` prefix
 
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index d49f8aaeb..885b58ceb 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -1463,6 +1463,7 @@ export const MARK_ROWS = new Set([
   "correction-candidate",
   "correction-succeeded",
   "decision-answer",
+  "compaction-advice",
 ]);
 
 /** A run row's key: `<fid fp>:<workflow>:<start>`. */
diff --git a/vitest.setup.ts b/vitest.setup.ts
index b5f033ae9..ec5e7a1ff 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -79,6 +79,7 @@ delete process.env.CURSOR_CONVERSATION_ID;
 delete process.env.ANTIGRAVITY_CONVERSATION_ID;
 delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 delete process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE;
+delete process.env.BKIT_COMPACTION_ADVICE;
 
 // No test journals into a real run: `runCommand` appends `engine-call` rows to the active
 // run's `status.jsonl` found from the cwd, and a test run from this repo's own worktree would
