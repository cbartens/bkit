diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 01da97236..7a9f4c0cc 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -138,7 +138,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is `null` when unmeasured (including Cursor, whose local files carry chat start and end times only, never per-call timestamps), and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity, and is `null` when unmeasured: Cursor (its local files carry a chat's start and end times only, never per-call timestamps), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
 | `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d28e84026..56c662471 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -115,6 +115,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
 - **`deferrals` / `failures` on the `outcome` row are a cumulative count of distinct `key`s, not of lines:** a row is updated by appending a line with the same `key` (§ Updating a Row in `.bkit/jsonl.md`), so `wc -l` double-counts closed deferrals. Readers derive one cycle's count from the change against the prior outcome row (`newFailuresThisRun` in `.bkit/core/engine/commands/analysis.ts`).
+- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. Cursor is excluded: its local files hold only a chat's start and end times. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
 - **CI-Dispatch poll:** `bkit runs dispatch` (`--budget-s` / `--interval-s`, default 60/10) is shared by build's close-workflow and by both debug close-workflow sites (PR mode and LOCAL mode). A poll outcome is `found` / `none` / `err`. A `sleep` that overruns its window is reported as blocked instead of hanging. Self-heal is capped at 1, and the re-trigger suffix must match the close-workflow suffix. The `ciDispatch` verdict is always on the step-done record, as an additive field. No `CAN_SLEEP` / `RUNTIME_SLEEPS` capability row exists, because sleeping is measured, not predicted. A blocked sleep exits 81. The orchestrator then resolves the same poll in its turn loop (`bkit runs wait --pr= --once` per turn), records each turn with `bkit runs handoff --invocation=`, and re-runs `dispatch` with the same `--invocation`. `dispatch` refuses to start without a run's invocation, because every poll and re-trigger checkpoint is saved in that run's status log and the re-run resumes from it. The gate and `runs handoff` reach their verdict through one shared decision, so the same polls give the same verdict on either path.
 - **Open-PR pre-flight:** `bkit prs open` probes `--head` before it creates a PR. An open PR exits 3 (`--existing=fail`, the default) or is reused (`--existing=reuse`, used by the design / plan PR close). A blind create on a branch with an open PR errors, retries, and lands in the Failure Path. Build Step 16 also probes (`bkit prs probe`) before its push.
 - **Roadmap row per phase close:** each close appends its own `kind:"feature"` row through `appendFeature`, then re-renders the `roadmap-status` block from the ledger. Re-rendering is safe because that block is a pure projection of `.bkit/issues.jsonl`, so there is no foreign on-disk state to preserve and nothing to parse back. An unchanged section renders byte-identically, so the diff shows only the row that moved.
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index e5493e86d..26ce0920b 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -1393,6 +1393,62 @@ describe("computeRunFigures — failed-run aggregation", () => {
     expect(failLine).toContain("5");
   });
 
+  it("computeBuildTimeSplit counts measured idle runs per host and overall", () => {
+    const T0 = 1_700_000_000_000;
+    const statsPath = path.join(tmpDir, "stats-split-hosts.jsonl");
+    const split = (idle: number | null) => ({
+      agentWork: 10,
+      tests: 2,
+      lockWait: 0,
+      ownerWait: 0,
+      idle,
+    });
+    const sub = {
+      role: "subagent",
+      host: "other",
+      model: null,
+      effort: null,
+      agent: "bkit-build-plan-tasks",
+      source: "read",
+    };
+    const main = (host: string) => ({
+      role: "main",
+      host,
+      model: null,
+      effort: null,
+      source: "read",
+    });
+    const onHost = (models: unknown[], idx: number, idle: number | null) => ({
+      ...makeSplitBuildOutcome(T0, idx, idx * 30, idx * 30 + 20, "done", split(idle)),
+      models,
+    });
+    const rows = [
+      onHost([sub, main("codex")], 1, 3),
+      onHost([main("codex")], 2, 4),
+      onHost([main("codex")], 3, null),
+      onHost([main("claude-code")], 4, 5),
+      // Cursor holds no per-call times, so its idle is unmeasured.
+      onHost([main("cursor")], 5, null),
+      // No main model entry: counted under unknown.
+      onHost([sub], 6, 6),
+    ];
+    fs.writeFileSync(statsPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");
+
+    const stats = Reflect.get(runAnalysis([statsPath]).runs.workflow, "buildTimeSplit") as Record<
+      string,
+      unknown
+    >;
+    // Overall counts stay as they were.
+    expect(stats).toMatchObject({ runs: 6, idleMeasuredRuns: 4 });
+    // Per host: split build runs and the ones with measured idle; the subagent's host is ignored.
+    expect(stats["idleByHost"]).toEqual({
+      codex: { runs: 3, idleMeasuredRuns: 2 },
+      "claude-code": { runs: 1, idleMeasuredRuns: 1 },
+      cursor: { runs: 1, idleMeasuredRuns: 0 },
+      unknown: { runs: 1, idleMeasuredRuns: 1 },
+    });
+  });
+
   it("computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice", () => {
     const T0 = 1_700_000_000_000;
     const statsPath = path.join(tmpDir, "stats-split.jsonl");
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index c4bb15478..e71179455 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -917,6 +917,8 @@ export type PercentilePair = {
 export type BuildTimeSplitStats = {
   runs: number;
   idleMeasuredRuns: number;
+  /** Split build runs and those with measured idle, by the host of the run's main model entry. */
+  idleByHost: Record<string, { runs: number; idleMeasuredRuns: number }>;
   agentWork: PercentilePair;
   tests: PercentilePair;
   lockWait: PercentilePair;
@@ -955,8 +957,13 @@ export function computeBuildTimeSplit(rows: OutcomeRow[]): BuildTimeSplitStats {
   const lockWait: number[] = [];
   const ownerWait: number[] = [];
   const idle: number[] = [];
+  const idleByHost: BuildTimeSplitStats["idleByHost"] = Object.create(null) as never;
   for (const r of splitRows) {
     const s = r.time!.split!;
+    const host = (r.models ?? []).find((m) => m.role === "main")?.host ?? "unknown";
+    const byHost = (idleByHost[host] ??= { runs: 0, idleMeasuredRuns: 0 });
+    byHost.runs++;
+    if (typeof s.idle === "number") byHost.idleMeasuredRuns++;
     agentWork.push(s.agentWork);
     tests.push(s.tests);
     lockWait.push(s.lockWait);
@@ -966,6 +973,7 @@ export function computeBuildTimeSplit(rows: OutcomeRow[]): BuildTimeSplitStats {
   return {
     runs: splitRows.length,
     idleMeasuredRuns: idle.length,
+    idleByHost: { ...idleByHost },
     agentWork: percentiles(agentWork),
     tests: percentiles(tests),
     lockWait: percentiles(lockWait),
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index 505dfb7d8..d1aec9f96 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -486,6 +486,43 @@ describe("bkit stats", () => {
     expect(workflow).toMatch(/queueing starts at about/i);
   });
 
+  it("renderStatsMarkdown shows measured idle counts per host and overall", () => {
+    const T0 = 1_700_000_000_000;
+    const MIN = 60_000;
+    const mainModel = (host: string) => [
+      { role: "main", host, model: null, effort: null, source: "read" },
+    ];
+    const run = (idx: number, host: string, idle: number | null) =>
+      row(T0 + idx * 30 * MIN, "outcome", {
+        schema: 3,
+        summary: `Build run #${idx}.`,
+        run: { parentSha: `${idx}`.repeat(40) },
+        models: mainModel(host),
+        time: {
+          start: T0 + idx * 30 * MIN - 20 * MIN,
+          end: T0 + idx * 30 * MIN,
+          totalMinutes: 20,
+          split: { agentWork: 10, tests: 4, lockWait: 0, ownerWait: 0, idle },
+          activeSpans: [[T0, T0 + 20 * MIN]],
+        },
+        ending: "done",
+        ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
+      });
+    const file = path.join(root, ".bkit", "stats-idle-hosts.jsonl");
+    fs.writeFileSync(
+      file,
+      [run(1, "codex", 3), run(2, "codex", 4), run(3, "claude-code", null)].join("\n") + "\n",
+    );
+
+    const md = renderStatsMarkdown(runAnalysis([file]), "bkit stats", "header");
+    // The overall count stays, and the same line names each host with its measured and total runs.
+    expect(md).toContain("Idle measured on 2 of 3 split build runs");
+    const idleLine = md.split("\n").find((l) => l.startsWith("Idle measured on"));
+    expect(idleLine).toBeDefined();
+    expect(idleLine).toMatch(/codex[^0-9]*2 of 2/);
+    expect(idleLine).toMatch(/claude-code[^0-9]*0 of 1/);
+  });
+
   it("renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero", () => {
     const emptyFile = path.join(root, ".bkit", "stats-empty.jsonl");
     fs.writeFileSync(
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 491faf545..2d8feb035 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -133,7 +133,13 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
         ],
       ),
     );
-    out.push(`Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs.`, "");
+    const byHost = Object.entries(split.idleByHost)
+      .map(([host, c]) => `${host} ${c.idleMeasuredRuns} of ${c.runs}`)
+      .join(", ");
+    out.push(
+      `Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs${byHost === "" ? "" : ` (${byHost})`}.`,
+      "",
+    );
   }
 
   const lock = f.testsLockBusy;
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 92c8658dc..65aeb0d10 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -17,7 +17,7 @@ import {
   buildBlock,
   chatFingerprint,
   ciEntry,
-  claudeChatTimestamps,
+  chatTimestamps,
   claudeTranscripts,
   ciList,
   contextSource,
@@ -4636,7 +4636,7 @@ describe("five-way time split helpers in run-facts", () => {
       [msg(5, "user"), msg(9, "assistant")].join("\n") + "\n",
     );
 
-    const stamps = claudeChatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
+    const stamps = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir });
     expect(stamps).not.toBeNull();
     expect(stamps).toEqual(
       expect.arrayContaining([T0, T0 + 3 * MIN, T0 + 5 * MIN, T0 + 9 * MIN, T0 + 18 * MIN]),
@@ -4645,30 +4645,226 @@ describe("five-way time split helpers in run-facts", () => {
     expect(stamps).not.toContain(T0 + 25 * MIN);
 
     // Also resolves Claude session via recorded chat fingerprints when sessionId is undefined.
-    const fromChats = claudeChatTimestamps(
-      T0,
-      T0 + 20 * MIN,
-      { sessionId: undefined, claudeDir: dir },
-      [chatFingerprint("claude-code", SID)],
-    );
+    const fromChats = chatTimestamps(T0, T0 + 20 * MIN, { sessionId: undefined, claudeDir: dir }, [
+      chatFingerprint("claude-code", SID),
+    ]);
     expect(fromChats).not.toBeNull();
     expect(fromChats).toEqual(expect.arrayContaining([T0, T0 + 5 * MIN]));
 
     // Non-Claude host (Antigravity) or missing transcripts returns null.
     expect(
-      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      chatTimestamps(T0, T0 + 20 * MIN, {
         conversationId: SID,
         appDataDir: tmp(),
       }),
     ).toBeNull();
     expect(
-      claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      chatTimestamps(T0, T0 + 20 * MIN, {
         sessionId: SID,
         claudeDir: path.join(dir, "missing"),
       }),
     ).toBeNull();
   });
 
+  /** One Codex rollout under `<codexHome>/sessions`; every line carries a timestamp. */
+  const writeRollout = (
+    codexHome: string,
+    id: string,
+    startMin: number,
+    eventMins: number[],
+    meta: Record<string, unknown> = {},
+  ) => {
+    const line = (min: number, type: string, payload: unknown) =>
+      JSON.stringify({ timestamp: isoAt(min), type, payload }) + "\n";
+    const body =
+      line(startMin, "session_meta", { id, cwd: "/tmp/repo", cli_version: "0.146.0", ...meta }) +
+      eventMins
+        .map((m) =>
+          line(m, "event_msg", {
+            type: "token_count",
+            info: {
+              total_token_usage: { total_tokens: 100 },
+              last_token_usage: {
+                input_tokens: 10,
+                cached_input_tokens: 0,
+                output_tokens: 5,
+                total_tokens: 15,
+              },
+            },
+          }),
+        )
+        .join("");
+    const file = path.join(
+      codexHome,
+      "sessions",
+      "2026",
+      "12",
+      "01",
+      `rollout-2026-12-01T10-00-00-${id}.jsonl`,
+    );
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, body);
+  };
+  const CXID = (n: number) => `0199a1b2-0000-7000-8000-0000000000b${n}`;
+
+  it("Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator", () => {
+    const codexHome = tmp();
+    // The closing Codex chat: lines before (-2) and after (25) the run are left out.
+    writeRollout(codexHome, CXID(1), -2, [1, 2, 15, 25]);
+    // A subagent chat of the closing chat, with its own times inside the run.
+    writeRollout(codexHome, CXID(2), 4, [5], {
+      parent_thread_id: CXID(1),
+      source: { subagent: { thread_spawn: { parent_thread_id: CXID(1), agent_role: "worker" } } },
+    });
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      const stamps = chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(1) }, [], undefined, [
+        "codex",
+      ]);
+      expect(stamps).not.toBeNull();
+      expect(stamps).toEqual(
+        expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 4 * MIN, T0 + 5 * MIN, T0 + 15 * MIN]),
+      );
+      expect(stamps).not.toContain(T0 - 2 * MIN);
+      expect(stamps).not.toContain(T0 + 25 * MIN);
+      expect([...stamps!].sort((a, b) => a - b)).toEqual(stamps);
+
+      // The same times feed the shared 5-minute calculator: measured idle, never null.
+      const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
+      expect(tb.split?.idle).not.toBeNull();
+      expect(tb.split!.idle!).toBeGreaterThan(0);
+      expect(tb.split!.idle!).toBeLessThan(20);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator", () => {
+    const SID = "33333333-4444-5555-6666-777777777777";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-repo");
+    fs.mkdirSync(proj, { recursive: true });
+    // The one Claude Code chat holds a single timestamp inside the run.
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      JSON.stringify({
+        type: "user",
+        timestamp: isoAt(3),
+        message: { role: "user", content: [{ type: "text", text: "ok" }] },
+      }) + "\n",
+    );
+    // A Cursor chat the run names must add no stamps: Cursor holds only a start and an end time.
+    const cursorFp = chatFingerprint("cursor", "cursor-chat-1");
+    expect(
+      chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { sessionId: SID, claudeDir: dir },
+        [chatFingerprint("claude-code", SID), cursorFp],
+        undefined,
+        ["claude-code", "cursor"],
+      ),
+    ).toBeNull();
+    // A Cursor-only run is unmeasured.
+    expect(chatTimestamps(T0, T0 + 20 * MIN, {}, [cursorFp], undefined, ["cursor"])).toBeNull();
+  });
+
+  it("No records, < 2 timestamps and unreadable chats return null (never 0)", () => {
+    const logs: string[] = [];
+    const log = (m: string) => logs.push(m);
+
+    // Codex: a rollout with a single line inside the run window gives one stamp: null.
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(3), -5, [10]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    try {
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(3) }, [], log, ["codex"]),
+      ).toBeNull();
+      // No records: a Codex chat id that no rollout holds.
+      expect(
+        chatTimestamps(T0, T0 + 20 * MIN, { codexThreadId: CXID(9) }, [], log, ["codex"]),
+      ).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+
+    // Claude Code: a single timestamp inside the window is not enough to measure a gap.
+    const SID = "44444444-5555-6666-7777-888888888888";
+    const dir = tmp();
+    const proj = path.join(dir, "projects", "-tmp-repo");
+    fs.mkdirSync(proj, { recursive: true });
+    fs.writeFileSync(
+      path.join(proj, `${SID}.jsonl`),
+      [-3, 7, 30]
+        .map((min) =>
+          JSON.stringify({
+            type: "user",
+            timestamp: isoAt(min),
+            message: { role: "user", content: [{ type: "text", text: "ok" }] },
+          }),
+        )
+        .join("\n") + "\n",
+    );
+    expect(
+      chatTimestamps(T0, T0 + 20 * MIN, { sessionId: SID, claudeDir: dir }, [], log),
+    ).toBeNull();
+
+    // OpenCode: a database file that does not exist.
+    expect(
+      chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { opencodeSessionId: "ses_none", opencodeDb: path.join(tmp(), "missing.db") },
+        [],
+        log,
+        ["opencode"],
+      ),
+    ).toBeNull();
+
+    // Downstream: null stays unmeasured, never 0 idle.
+    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: null });
+    expect(tb.split?.idle).toBeNull();
+  });
+
+  it("Antigravity conversation record times feed the idle calculator through AntigravityTranscripts", () => {
+    const CONV = "5a5b5c5d-1111-2222-3333-444455556666";
+    const appDataDir = tmp();
+    const logDir = path.join(appDataDir, "brain", CONV, ".system_generated", "logs");
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(
+      path.join(logDir, "transcript.jsonl"),
+      [-5, 1, 3, 6, 30]
+        .map((min) =>
+          JSON.stringify({
+            type: "PLANNER_RESPONSE",
+            created_at: isoAt(min),
+            input_tokens: 100,
+            cache_read_tokens: 10,
+            output_tokens: 5,
+          }),
+        )
+        .join("\n") + "\n",
+    );
+    const stamps = chatTimestamps(
+      T0,
+      T0 + 20 * MIN,
+      antigravityTranscripts({
+        ANTIGRAVITY_CONVERSATION_ID: CONV,
+        ANTIGRAVITY_APP_DATA_DIR: appDataDir,
+      }),
+      [],
+      undefined,
+      ["antigravity"],
+    );
+    expect(stamps).not.toBeNull();
+    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 3 * MIN, T0 + 6 * MIN]));
+    expect(stamps).not.toContain(T0 - 5 * MIN);
+    expect(stamps).not.toContain(T0 + 30 * MIN);
+    const tb = timeBlock(T0, T0 + 20 * MIN, { rows: [], chatTimestamps: stamps });
+    expect(tb.split?.idle).not.toBeNull();
+  });
+
   it("populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied", () => {
     const rows: Row[] = [
       { type: "workflow-started", workflow: "build", at: isoAt(0) },
@@ -4886,7 +5082,7 @@ describe("five-way time split helpers in run-facts", () => {
     expect(validate(outcomeRow)).toEqual({ ok: true });
   });
 
-  it("claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
+  it("chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps", () => {
     const SID = "22222222-3333-4444-5555-666666666666";
 
     // Case 1: unreadable transcript file (0o000)
@@ -4905,7 +5101,7 @@ describe("five-way time split helpers in run-facts", () => {
     fs.chmodSync(unreadableFile, 0o000);
     let unreadableStamps: number[] | null;
     try {
-      unreadableStamps = claudeChatTimestamps(T0, T0 + 20 * MIN, {
+      unreadableStamps = chatTimestamps(T0, T0 + 20 * MIN, {
         sessionId: SID,
         claudeDir: dirUnreadable,
       });
@@ -4925,7 +5121,7 @@ describe("five-way time split helpers in run-facts", () => {
         "not-valid-json",
       ].join("\n") + "\n",
     );
-    const noTsStamps = claudeChatTimestamps(T0, T0 + 20 * MIN, {
+    const noTsStamps = chatTimestamps(T0, T0 + 20 * MIN, {
       sessionId: SID,
       claudeDir: dirNoTs,
     });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index d79e17dba..53334c914 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -861,62 +861,91 @@ export function hostChat(
 
 export { chatFingerprint };
 
+/** The host's chat id in `src`, when the closing chat is on that host. */
+function srcChatId(src: ContextSource, host: Platform): string | undefined {
+  const id =
+    host === "claude-code"
+      ? src.sessionId
+      : host === "codex"
+        ? src.codexThreadId
+        : host === "opencode"
+          ? src.opencodeSessionId
+          : host === "antigravity"
+            ? src.conversationId
+            : undefined;
+  return id !== undefined && id !== "" ? id : undefined;
+}
+
 /**
- * Numeric event timestamps in `[startMs, endMs]` from Claude Code main and subagent transcripts
- * linked to the run, read via `shared/chats.ts` (never reading prompt text or paths).
- * Returns `null` on non-Claude hosts or when no matching Claude transcript can be read.
+ * Numeric record times in `[startMs, endMs]` from the run's chats on Claude Code, Codex,
+ * OpenCode and Antigravity (orchestrator and subagent chats merged), read via `shared/chats.ts`
+ * (never reading prompt text or paths). The hosts read are those in `hosts` plus the closing
+ * chat's own host in `src`; Claude Code when both are empty. Cursor is never read: its
+ * files hold only a chat's start and end. Returns `null` when no chat can be read or fewer than
+ * 2 times fall in the window.
  */
-export function claudeChatTimestamps(
+export function chatTimestamps(
   startMs: number,
   endMs: number,
-  src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
+  src: ContextSource,
   chats: readonly string[] = [],
   log?: (m: string) => void,
   hosts: readonly string[] = [],
 ): number[] | null {
   const wanted = new Set(chats);
-  const hasSessionId = src.sessionId !== undefined && src.sessionId !== "";
-  if (hasSessionId && !SESSION_ID.test(src.sessionId!)) return null;
-  if (!hasSessionId) {
-    if (wanted.size === 0) return null;
-    if (hosts.length > 0 && !hosts.includes("claude-code")) return null;
-  }
-  let entries: ChatEntry[] = [];
-  try {
-    entries = listChatsSync(os.homedir(), {
-      platforms: ["claude-code"],
-      ...(src.claudeDir === undefined ? {} : { claudeDir: src.claudeDir }),
-      run: {
-        sessions: [...wanted],
-        start: startMs,
-        ...(hasSessionId ? { chat: { platform: "claude-code", id: src.sessionId! } } : {}),
-      },
-    });
-  } catch (err) {
-    log?.(`[bkit-telemetry] claude-code chats not listed: ${(err as Error).message}`);
-    return null;
-  }
-  if (entries.length === 0) return null;
+  const named = PLATFORMS.filter(
+    (p) => p !== "cursor" && (hosts.includes(p) || srcChatId(src, p) !== undefined),
+  );
+  const platforms: readonly Platform[] =
+    hosts.length === 0 && named.length === 0 ? ["claude-code"] : named;
   const stamps: number[] = [];
-  for (const entry of entries) {
-    let chat: ChatContents;
+  for (const host of platforms) {
+    const id = srcChatId(src, host);
+    const chatId = id !== undefined && SESSION_ID.test(id) ? id : undefined;
+    if (chatId === undefined && wanted.size === 0) continue;
+    let entries: ChatEntry[] = [];
     try {
-      chat = readChatSync(entry);
+      entries = listChatsSync(os.homedir(), {
+        platforms: [host],
+        ...(host === "claude-code" && src.claudeDir !== undefined
+          ? { claudeDir: src.claudeDir }
+          : {}),
+        ...(host === "antigravity" && src.appDataDir !== undefined
+          ? { antigravityDir: src.appDataDir }
+          : {}),
+        ...(host === "opencode" && src.opencodeDb !== undefined
+          ? { opencodeDb: src.opencodeDb }
+          : {}),
+        run: {
+          sessions: [...wanted],
+          start: startMs,
+          ...(chatId === undefined ? {} : { chat: { platform: host, id: chatId } }),
+        },
+      });
     } catch (err) {
-      log?.(`[bkit-telemetry] claude-code chat not read: ${(err as Error).message}`);
+      log?.(`[bkit-telemetry] ${host} chats not listed: ${(err as Error).message}`);
       continue;
     }
-    const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
-    for (const records of parts) {
-      for (const r of records) {
-        if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
-          stamps.push(r.time);
+    for (const entry of entries) {
+      let chat: ChatContents;
+      try {
+        chat = readChatSync(entry);
+      } catch (err) {
+        log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+        continue;
+      }
+      const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
+      for (const records of parts) {
+        for (const r of records) {
+          if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
+            stamps.push(r.time);
+          }
         }
       }
     }
   }
-  if (stamps.length === 0) {
-    log?.("[bkit-telemetry] claude-code chats yielded no timestamps in run window");
+  if (stamps.length < 2) {
+    log?.("[bkit-telemetry] chats yielded fewer than 2 timestamps in run window");
     return null;
   }
   return stamps.sort((a, b) => a - b);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 9c1d5192e..9ba9efb39 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2769,6 +2769,67 @@ describe("bkit workflows close", () => {
       expect(writtenOutcome(cwd)).not.toHaveProperty("context");
     });
 
+    it("closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise", async () => {
+      const CXT = "019a0b0c-1111-7222-8333-777788889999";
+      const codexHome = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-")));
+      dirs.push(codexHome);
+      const rolloutLine = (iso: string, type: string, payload: unknown) =>
+        JSON.stringify({ timestamp: iso, type, payload }) + "\n";
+      const tokenCount = {
+        type: "token_count",
+        info: {
+          total_token_usage: { total_tokens: 100 },
+          last_token_usage: {
+            input_tokens: 10,
+            cached_input_tokens: 0,
+            output_tokens: 5,
+            total_tokens: 15,
+          },
+        },
+      };
+      // The run opens at 2020-01-01T00:00:00Z: the chat is active for 2 minutes, then silent for
+      // 28 minutes, then active again.
+      const file = path.join(
+        codexHome,
+        "sessions",
+        "2020",
+        "01",
+        "01",
+        `rollout-2020-01-01T00-00-00-${CXT}.jsonl`,
+      );
+      fs.mkdirSync(path.dirname(file), { recursive: true });
+      fs.writeFileSync(
+        file,
+        rolloutLine("2020-01-01T00:00:01Z", "session_meta", { id: CXT, cwd: "/tmp/repo" }) +
+          rolloutLine("2020-01-01T00:01:00Z", "event_msg", tokenCount) +
+          rolloutLine("2020-01-01T00:02:00Z", "event_msg", tokenCount) +
+          rolloutLine("2020-01-01T00:30:00Z", "event_msg", tokenCount) +
+          rolloutLine("2020-01-01T00:31:00Z", "event_msg", tokenCount),
+      );
+      vi.stubEnv("CODEX_HOME", codexHome);
+      launchedBy(["/bin/zsh", "/opt/homebrew/bin/codex"]);
+      vi.stubEnv("CODEX_THREAD_ID", CXT);
+      const measuredCwd = closable();
+      const measured = await run(measuredCwd, wf("close", "build"));
+      expect(measured.code, measured.err).toBe(0);
+      const measuredOutcome = writtenOutcome(measuredCwd);
+      expect(measuredOutcome?.time).toMatchObject({
+        split: { idle: expect.any(Number) },
+      });
+      expect((measuredOutcome?.time as { split: { idle: number } }).split.idle).toBeGreaterThan(0);
+      expect(validate(measuredOutcome)).toEqual({ ok: true });
+
+      // Fail-open: the reader finds no chat records for the run, so idle is null (never 0).
+      vi.stubEnv(
+        "CODEX_HOME",
+        fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cx0-"))),
+      );
+      const emptyCwd = closable();
+      const empty = await run(emptyCwd, wf("close", "build"));
+      expect(empty.code, empty.err).toBe(0);
+      expect(writtenOutcome(emptyCwd)?.time).toMatchObject({ split: { idle: null } });
+    });
+
     it("records no context block, and still closes, outside a Claude Code session", async () => {
       vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
       vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 4a01bfb3a..ba10b5245 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -134,7 +134,7 @@ import {
   buildBlock,
   chatFingerprint,
   ciList,
-  claudeChatTimestamps,
+  chatTimestamps,
   contextSource,
   hostChat,
   modelsBlock,
@@ -575,10 +575,10 @@ function appendFailedOutcome(
     startKnown === undefined
       ? undefined
       : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
-  const chatTimestamps =
+  const runStamps =
     startKnown === undefined
       ? null
-      : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+      : chatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
   const cleanStep = o.failedStep
     ?.split(/[\r\n]+/)
     .map((part) => part.trim())
@@ -596,7 +596,7 @@ function appendFailedOutcome(
         ? null
         : timeBlock(startKnown, runEndMs, {
             rows: runRowsOf,
-            chatTimestamps,
+            chatTimestamps: runStamps,
             closeOpenAtMs: runEndMs,
           }),
     ending: "failed" as const,
@@ -604,7 +604,7 @@ function appendFailedOutcome(
     ...(cleanStep ? { failedStep: cleanStep } : {}),
     lines,
     ...(runRowsOf.length > 0
-      ? { steps: stepsBlock(runRowsOf, { chatTimestamps, closeOpenAtMs: runEndMs }) }
+      ? { steps: stepsBlock(runRowsOf, { chatTimestamps: runStamps, closeOpenAtMs: runEndMs }) }
       : {}),
     ...(ci.length > 0 ? { ci } : {}),
     ledgers: ledgerCounts(tree, workflow, startKnown),
@@ -2005,10 +2005,10 @@ export function closeWorkflow(
   for (const u of undeliveredCompactionAdvice(runRowsOf)) {
     log(`compaction advice: undelivered recommendation from step ${u.step} for chat ${u.session}`);
   }
-  const chatTimestamps =
+  const runStamps =
     startKnown === undefined
       ? null
-      : claudeChatTimestamps(startKnown, runEndMs, ctxSource, runChatFps, log, runHostList);
+      : chatTimestamps(startKnown, runEndMs, ctxSource, runChatFps, log, runHostList);
   const issue = issueIdOf(o.fid, "github");
   const models =
     startKnown === undefined
@@ -2058,11 +2058,13 @@ export function closeWorkflow(
     time:
       startKnown === undefined
         ? null
-        : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps }),
+        : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps: runStamps }),
     ending,
     ...(o.publish === undefined ? {} : { publish: o.publish }),
     lines,
-    ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf, { chatTimestamps }) } : {}),
+    ...(runRowsOf.length > 0
+      ? { steps: stepsBlock(runRowsOf, { chatTimestamps: runStamps }) }
+      : {}),
     ...(ci.length > 0 ? { ci } : {}),
     ledgers: ledgerCounts(where.tree, workflow, startKnown),
     ...(plan === undefined ? {} : { plan }),
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 0d15ffc5c..ebfd4c3e5 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -138,7 +138,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is `null` when unmeasured (including Cursor, whose local files carry chat start and end times only, never per-call timestamps), and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity, and is `null` when unmeasured: Cursor (its local files carry a chat's start and end times only, never per-call timestamps), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
 | `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
diff --git a/.bkit/version b/.bkit/version
index 4c1ebdec3..8c36809f3 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "2c359a90ffa01ab35faf12f868581f2f2898b04eb3f8261a3bf4e95f9411af50",
-    ".bkit/jsonl.md": "60052792d849cfd4731714c21e04012dcd6d6d5b3fe8c3a2bb66302d9ee983ab",
+    ".bkit/jsonl.md": "52a766f95d14b1f6694d35a9c8eee0037ce9c34983cb4078cdc2c361925b918d",
     ".bkit/providers.md": "41d4d67347b7459a6bbf78ed8c470c6910a62b287c4dc2fa62b864336d5325be",
     ".bkit/prompts.md": "2d50e4de69c3761013ce07de577b2d95e94200b2c0da69aad28bef5aa9f8c0c6",
     ".bkit/trackers.md": "d0605ccb89c909f5668151034fea3025841b64b78ea16d1dbb87bfa1fae63734",
-    ".bkit/workflows.md": "94542011e21de1d7392e1273ef32331649483ec4fb97227f786bdbd44c2ecdff",
+    ".bkit/workflows.md": "b091f2f5f741f4c4faf329e80e492e7fbc31eef653ca8be8a1cac50b9c441dd1",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 62c68721c..9461f7839 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -115,6 +115,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
 - **`deferrals` / `failures` on the `outcome` row are a cumulative count of distinct `key`s, not of lines:** a row is updated by appending a line with the same `key` (§ Updating a Row in `.bkit/jsonl.md`), so `wc -l` double-counts closed deferrals. Readers derive one cycle's count from the change against the prior outcome row (`newFailuresThisRun` in `.bkit/core/engine/commands/analysis.ts`).
+- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. Cursor is excluded: its local files hold only a chat's start and end times. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
 - **CI-Dispatch poll:** `bkit runs dispatch` (`--budget-s` / `--interval-s`, default 60/10) is shared by build's close-workflow and by both debug close-workflow sites (PR mode and LOCAL mode). A poll outcome is `found` / `none` / `err`. A `sleep` that overruns its window is reported as blocked instead of hanging. Self-heal is capped at 1, and the re-trigger suffix must match the close-workflow suffix. The `ciDispatch` verdict is always on the step-done record, as an additive field. No `CAN_SLEEP` / `RUNTIME_SLEEPS` capability row exists, because sleeping is measured, not predicted. A blocked sleep exits 81. The orchestrator then resolves the same poll in its turn loop (`bkit runs wait --pr= --once` per turn), records each turn with `bkit runs handoff --invocation=`, and re-runs `dispatch` with the same `--invocation`. `dispatch` refuses to start without a run's invocation, because every poll and re-trigger checkpoint is saved in that run's status log and the re-run resumes from it. The gate and `runs handoff` reach their verdict through one shared decision, so the same polls give the same verdict on either path.
 - **Open-PR pre-flight:** `bkit prs open` probes `--head` before it creates a PR. An open PR exits 3 (`--existing=fail`, the default) or is reused (`--existing=reuse`, used by the design / plan PR close). A blind create on a branch with an open PR errors, retries, and lands in the Failure Path. Build Step 16 also probes (`bkit prs probe`) before its push.
 - **Roadmap row per phase close:** each close appends its own `kind:"feature"` row through `appendFeature`, then re-renders the `roadmap-status` block from the ledger. Re-rendering is safe because that block is a pure projection of `.bkit/issues.jsonl`, so there is no foreign on-disk state to preserve and nothing to parse back. An unchanged section renders byte-identically, so the diff shows only the row that moved.
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 9cef5b797..8794629c0 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -592,8 +592,14 @@ export function computeBuildTimeSplit(rows) {
     const lockWait = [];
     const ownerWait = [];
     const idle = [];
+    const idleByHost = Object.create(null);
     for (const r of splitRows) {
         const s = r.time.split;
+        const host = (r.models ?? []).find((m) => m.role === "main")?.host ?? "unknown";
+        const byHost = (idleByHost[host] ??= { runs: 0, idleMeasuredRuns: 0 });
+        byHost.runs++;
+        if (typeof s.idle === "number")
+            byHost.idleMeasuredRuns++;
         agentWork.push(s.agentWork);
         tests.push(s.tests);
         lockWait.push(s.lockWait);
@@ -604,6 +610,7 @@ export function computeBuildTimeSplit(rows) {
     return {
         runs: splitRows.length,
         idleMeasuredRuns: idle.length,
+        idleByHost: { ...idleByHost },
         agentWork: percentiles(agentWork),
         tests: percentiles(tests),
         lockWait: percentiles(lockWait),
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index d0fe7049c..8c40a7dbf 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -96,7 +96,10 @@ function runFigureSections(f, source) {
             ["Owner wait", fmtMin(split.ownerWait.p50), fmtMin(split.ownerWait.p90)],
             ["Idle", fmtMin(split.idle.p50), fmtMin(split.idle.p90)],
         ]));
-        out.push(`Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs.`, "");
+        const byHost = Object.entries(split.idleByHost)
+            .map(([host, c]) => `${host} ${c.idleMeasuredRuns} of ${c.runs}`)
+            .join(", ");
+        out.push(`Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs${byHost === "" ? "" : ` (${byHost})`}.`, "");
     }
     const lock = f.testsLockBusy;
     if (lock.runs > 0) {
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 30636d14a..7835a0702 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -695,61 +695,82 @@ export function hostChat(env, evidence, log) {
     return { platform: "unknown" };
 }
 export { chatFingerprint };
+/** The host's chat id in `src`, when the closing chat is on that host. */
+function srcChatId(src, host) {
+    const id = host === "claude-code"
+        ? src.sessionId
+        : host === "codex"
+            ? src.codexThreadId
+            : host === "opencode"
+                ? src.opencodeSessionId
+                : host === "antigravity"
+                    ? src.conversationId
+                    : undefined;
+    return id !== undefined && id !== "" ? id : undefined;
+}
 /**
- * Numeric event timestamps in `[startMs, endMs]` from Claude Code main and subagent transcripts
- * linked to the run, read via `shared/chats.ts` (never reading prompt text or paths).
- * Returns `null` on non-Claude hosts or when no matching Claude transcript can be read.
+ * Numeric record times in `[startMs, endMs]` from the run's chats on Claude Code, Codex,
+ * OpenCode and Antigravity (orchestrator and subagent chats merged), read via `shared/chats.ts`
+ * (never reading prompt text or paths). The hosts read are those in `hosts` plus the closing
+ * chat's own host in `src`; Claude Code when both are empty. Cursor is never read: its
+ * files hold only a chat's start and end. Returns `null` when no chat can be read or fewer than
+ * 2 times fall in the window.
  */
-export function claudeChatTimestamps(startMs, endMs, src, chats = [], log, hosts = []) {
+export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = []) {
     const wanted = new Set(chats);
-    const hasSessionId = src.sessionId !== undefined && src.sessionId !== "";
-    if (hasSessionId && !SESSION_ID.test(src.sessionId))
-        return null;
-    if (!hasSessionId) {
-        if (wanted.size === 0)
-            return null;
-        if (hosts.length > 0 && !hosts.includes("claude-code"))
-            return null;
-    }
-    let entries = [];
-    try {
-        entries = listChatsSync(os.homedir(), {
-            platforms: ["claude-code"],
-            ...(src.claudeDir === undefined ? {} : { claudeDir: src.claudeDir }),
-            run: {
-                sessions: [...wanted],
-                start: startMs,
-                ...(hasSessionId ? { chat: { platform: "claude-code", id: src.sessionId } } : {}),
-            },
-        });
-    }
-    catch (err) {
-        log?.(`[bkit-telemetry] claude-code chats not listed: ${err.message}`);
-        return null;
-    }
-    if (entries.length === 0)
-        return null;
+    const named = PLATFORMS.filter((p) => p !== "cursor" && (hosts.includes(p) || srcChatId(src, p) !== undefined));
+    const platforms = hosts.length === 0 && named.length === 0 ? ["claude-code"] : named;
     const stamps = [];
-    for (const entry of entries) {
-        let chat;
+    for (const host of platforms) {
+        const id = srcChatId(src, host);
+        const chatId = id !== undefined && SESSION_ID.test(id) ? id : undefined;
+        if (chatId === undefined && wanted.size === 0)
+            continue;
+        let entries = [];
         try {
-            chat = readChatSync(entry);
+            entries = listChatsSync(os.homedir(), {
+                platforms: [host],
+                ...(host === "claude-code" && src.claudeDir !== undefined
+                    ? { claudeDir: src.claudeDir }
+                    : {}),
+                ...(host === "antigravity" && src.appDataDir !== undefined
+                    ? { antigravityDir: src.appDataDir }
+                    : {}),
+                ...(host === "opencode" && src.opencodeDb !== undefined
+                    ? { opencodeDb: src.opencodeDb }
+                    : {}),
+                run: {
+                    sessions: [...wanted],
+                    start: startMs,
+                    ...(chatId === undefined ? {} : { chat: { platform: host, id: chatId } }),
+                },
+            });
         }
         catch (err) {
-            log?.(`[bkit-telemetry] claude-code chat not read: ${err.message}`);
+            log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
             continue;
         }
-        const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
-        for (const records of parts) {
-            for (const r of records) {
-                if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
-                    stamps.push(r.time);
+        for (const entry of entries) {
+            let chat;
+            try {
+                chat = readChatSync(entry);
+            }
+            catch (err) {
+                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                continue;
+            }
+            const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
+            for (const records of parts) {
+                for (const r of records) {
+                    if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
+                        stamps.push(r.time);
+                    }
                 }
             }
         }
     }
-    if (stamps.length === 0) {
-        log?.("[bkit-telemetry] claude-code chats yielded no timestamps in run window");
+    if (stamps.length < 2) {
+        log?.("[bkit-telemetry] chats yielded fewer than 2 timestamps in run window");
         return null;
     }
     return stamps.sort((a, b) => a - b);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 76db5358a..4c908b2d7 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -41,7 +41,7 @@ import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { issueIdOf, readIssueTracker } from "./fids.js";
-import { agentContextBlock, buildBlock, chatFingerprint, ciList, claudeChatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
+import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -348,9 +348,9 @@ function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
     const context = startKnown === undefined
         ? undefined
         : agentContextBlock(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
-    const chatTimestamps = startKnown === undefined
+    const runStamps = startKnown === undefined
         ? null
-        : claudeChatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
+        : chatTimestamps(startKnown, runEndMs, ctxSrc, runChatFps, log, runHostList);
     const cleanStep = o.failedStep
         ?.split(/[\r\n]+/)
         .map((part) => part.trim())
@@ -367,7 +367,7 @@ function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
             ? null
             : timeBlock(startKnown, runEndMs, {
                 rows: runRowsOf,
-                chatTimestamps,
+                chatTimestamps: runStamps,
                 closeOpenAtMs: runEndMs,
             }),
         ending: "failed",
@@ -375,7 +375,7 @@ function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
         ...(cleanStep ? { failedStep: cleanStep } : {}),
         lines,
         ...(runRowsOf.length > 0
-            ? { steps: stepsBlock(runRowsOf, { chatTimestamps, closeOpenAtMs: runEndMs }) }
+            ? { steps: stepsBlock(runRowsOf, { chatTimestamps: runStamps, closeOpenAtMs: runEndMs }) }
             : {}),
         ...(ci.length > 0 ? { ci } : {}),
         ledgers: ledgerCounts(tree, workflow, startKnown),
@@ -1561,9 +1561,9 @@ export function closeWorkflow(cwd, o, log) {
     for (const u of undeliveredCompactionAdvice(runRowsOf)) {
         log(`compaction advice: undelivered recommendation from step ${u.step} for chat ${u.session}`);
     }
-    const chatTimestamps = startKnown === undefined
+    const runStamps = startKnown === undefined
         ? null
-        : claudeChatTimestamps(startKnown, runEndMs, ctxSource, runChatFps, log, runHostList);
+        : chatTimestamps(startKnown, runEndMs, ctxSource, runChatFps, log, runHostList);
     const issue = issueIdOf(o.fid, "github");
     const models = startKnown === undefined
         ? undefined
@@ -1610,11 +1610,13 @@ export function closeWorkflow(cwd, o, log) {
         run: { parentSha, ...(o.prNumber === undefined ? {} : { pr: o.prNumber }) },
         time: startKnown === undefined
             ? null
-            : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps }),
+            : timeBlock(startKnown, runEndMs, { rows: runRowsOf, chatTimestamps: runStamps }),
         ending,
         ...(o.publish === undefined ? {} : { publish: o.publish }),
         lines,
-        ...(runRowsOf.length > 0 ? { steps: stepsBlock(runRowsOf, { chatTimestamps }) } : {}),
+        ...(runRowsOf.length > 0
+            ? { steps: stepsBlock(runRowsOf, { chatTimestamps: runStamps }) }
+            : {}),
         ...(ci.length > 0 ? { ci } : {}),
         ledgers: ledgerCounts(where.tree, workflow, startKnown),
         ...(plan === undefined ? {} : { plan }),
