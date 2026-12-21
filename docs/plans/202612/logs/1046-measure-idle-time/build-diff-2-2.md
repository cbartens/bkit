diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 7a9f4c0cc..3dabb3530 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -138,7 +138,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity, and is `null` when unmeasured: Cursor (its local files carry a chat's start and end times only, never per-call timestamps), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity (on the last three, each chat the run names, else the entry's root, plus their descendants; unnamed siblings add none), and is `null` when unmeasured: Cursor, or any run with a Cursor chat (its local files carry a chat's start and end times only, never per-call timestamps, so its stretch would count as idle), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
 | `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 56c662471..6227415d3 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -115,7 +115,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
 - **`deferrals` / `failures` on the `outcome` row are a cumulative count of distinct `key`s, not of lines:** a row is updated by appending a line with the same `key` (§ Updating a Row in `.bkit/jsonl.md`), so `wc -l` double-counts closed deferrals. Readers derive one cycle's count from the change against the prior outcome row (`newFailuresThisRun` in `.bkit/core/engine/commands/analysis.ts`).
-- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. Cursor is excluded: its local files hold only a chat's start and end times. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
+- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. On Codex, OpenCode and Antigravity only the chats the run names (else the entry's root) and their descendants count; unnamed siblings add no times. Cursor is excluded: its local files hold only a chat's start and end times, so a run with any Cursor chat records `idle: null`. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
 - **CI-Dispatch poll:** `bkit runs dispatch` (`--budget-s` / `--interval-s`, default 60/10) is shared by build's close-workflow and by both debug close-workflow sites (PR mode and LOCAL mode). A poll outcome is `found` / `none` / `err`. A `sleep` that overruns its window is reported as blocked instead of hanging. Self-heal is capped at 1, and the re-trigger suffix must match the close-workflow suffix. The `ciDispatch` verdict is always on the step-done record, as an additive field. No `CAN_SLEEP` / `RUNTIME_SLEEPS` capability row exists, because sleeping is measured, not predicted. A blocked sleep exits 81. The orchestrator then resolves the same poll in its turn loop (`bkit runs wait --pr= --once` per turn), records each turn with `bkit runs handoff --invocation=`, and re-runs `dispatch` with the same `--invocation`. `dispatch` refuses to start without a run's invocation, because every poll and re-trigger checkpoint is saved in that run's status log and the re-run resumes from it. The gate and `runs handoff` reach their verdict through one shared decision, so the same polls give the same verdict on either path.
 - **Open-PR pre-flight:** `bkit prs open` probes `--head` before it creates a PR. An open PR exits 3 (`--existing=fail`, the default) or is reused (`--existing=reuse`, used by the design / plan PR close). A blind create on a branch with an open PR errors, retries, and lands in the Failure Path. Build Step 16 also probes (`bkit prs probe`) before its push.
 - **Roadmap row per phase close:** each close appends its own `kind:"feature"` row through `appendFeature`, then re-renders the `roadmap-status` block from the ledger. Re-rendering is safe because that block is a pure projection of `.bkit/issues.jsonl`, so there is no foreign on-disk state to preserve and nothing to parse back. An unchanged section renders byte-identically, so the diff shows only the row that moved.
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 65aeb0d10..58302dacb 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -3107,6 +3107,7 @@ describe("contextSource", () => {
     expect(cursor).toEqual({
       sessionId: undefined,
       conversationId: undefined,
+      cursorChat: true,
       appDataDir: "/a",
     });
     expect(Object.values(cursor)).not.toContain("cu");
@@ -4865,6 +4866,121 @@ describe("five-way time split helpers in run-facts", () => {
     expect(tb.split?.idle).not.toBeNull();
   });
 
+  it("chatTimestamps leaves out the times of an unnamed root and sibling worker chats", () => {
+    const dbPath = path.join(tmp(), "opencode.db");
+    const db = new DatabaseSync(dbPath);
+    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+      time_updated integer, data text)`);
+    const insSession = db.prepare(
+      "insert into session_v2 values (?, 'p', ?, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
+    );
+    const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
+    const sessions: Array<{ id: string; parentId: string | null; mins: number[] }> = [
+      { id: "ses_mgr", parentId: null, mins: [5, 6] },
+      { id: "ses_w1", parentId: "ses_mgr", mins: [1, 3] },
+      { id: "ses_w1_kid", parentId: "ses_w1", mins: [2] },
+      { id: "ses_w2", parentId: "ses_mgr", mins: [8, 9] },
+      { id: "ses_w2_kid", parentId: "ses_w2", mins: [10] },
+    ];
+    let seq = 1;
+    for (const s of sessions) {
+      insSession.run(s.id, s.parentId, T0, T0 + 10_000, T0 + 10_000);
+      for (const m of s.mins) {
+        const time = T0 + m * MIN;
+        insMsg.run(
+          `${s.id}_m${seq}`,
+          s.id,
+          seq,
+          time,
+          time,
+          JSON.stringify({
+            id: `${s.id}_m${seq}`,
+            agent: "build",
+            model: { id: "anthropic/claude-opus-5.5", providerID: "openrouter", variant: "high" },
+            tokens: { input: 10, output: 5, reasoning: 0, cache: { read: 0, write: 0 } },
+            content: [],
+          }),
+        );
+        seq++;
+      }
+    }
+    db.close();
+
+    const stamps = chatTimestamps(
+      T0,
+      T0 + 20 * MIN,
+      { opencodeSessionId: "ses_w1", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_w1")],
+      undefined,
+      ["opencode"],
+    );
+    expect(stamps).not.toBeNull();
+    // The named child chat and its own subagent count.
+    expect(stamps).toEqual(expect.arrayContaining([T0 + MIN, T0 + 2 * MIN, T0 + 3 * MIN]));
+    // The unnamed root and the unnamed sibling (with its subagent) add no stamps.
+    for (const m of [5, 6, 8, 9, 10]) expect(stamps).not.toContain(T0 + m * MIN);
+  });
+
+  it("chatTimestamps returns null for a run that also ran on Cursor", () => {
+    const codexHome = tmp();
+    // A Codex rollout with 3 stamps late in the run window: measurable on its own.
+    writeRollout(codexHome, CXID(4), 12, [14, 16]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const logs: string[] = [];
+    try {
+      const codexOnly = chatTimestamps(
+        T0,
+        T0 + 20 * MIN,
+        { codexThreadId: CXID(4) },
+        [chatFingerprint("codex", CXID(4))],
+        undefined,
+        ["codex"],
+      );
+      expect(codexOnly).not.toBeNull();
+      expect(codexOnly!.length).toBeGreaterThanOrEqual(3);
+
+      // The same run with a Cursor chat is unmeasured: the Cursor stretch would count as idle.
+      expect(
+        chatTimestamps(
+          T0,
+          T0 + 20 * MIN,
+          { codexThreadId: CXID(4) },
+          [chatFingerprint("codex", CXID(4)), chatFingerprint("cursor", "cursor-chat-2")],
+          (m) => logs.push(m),
+          ["codex", "cursor"],
+        ),
+      ).toBeNull();
+      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("chatTimestamps returns null when the closing chat is on Cursor", () => {
+    const codexHome = tmp();
+    writeRollout(codexHome, CXID(4), 12, [14, 16]);
+    vi.stubEnv("CODEX_HOME", codexHome);
+    const logs: string[] = [];
+    try {
+      const src = contextSource({}, { platform: "cursor", id: "cursor-chat-2" });
+      expect(
+        chatTimestamps(
+          T0,
+          T0 + 20 * MIN,
+          { ...src, codexThreadId: CXID(4) },
+          [chatFingerprint("codex", CXID(4))],
+          (m) => logs.push(m),
+          ["codex"],
+        ),
+      ).toBeNull();
+      expect(logs.some((m) => m.startsWith("[bkit-telemetry]"))).toBe(true);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
   it("populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied", () => {
     const rows: Row[] = [
       { type: "workflow-started", workflow: "build", at: isoAt(0) },
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 53334c914..49df0366e 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -663,6 +663,8 @@ export type ContextSource = Partial<ClaudeTranscripts> &
     overrideSet?: boolean;
     /** The running Codex thread's id; omitted outside Codex. */
     codexThreadId?: string;
+    /** True when the closing chat runs on Cursor, whose files hold no record times. */
+    cursorChat?: true;
   };
 
 /**
@@ -683,6 +685,7 @@ export function contextSource(
       ? { opencodeSessionId: chat.id }
       : {}),
     ...(chat.platform === "codex" && chat.id !== undefined ? { codexThreadId: chat.id } : {}),
+    ...(chat.platform === "cursor" ? { cursorChat: true as const } : {}),
     ...(appDataDir === undefined ? {} : { appDataDir }),
     ...(overrideSet ? { overrideSet: true } : {}),
   };
@@ -881,8 +884,9 @@ function srcChatId(src: ContextSource, host: Platform): string | undefined {
  * OpenCode and Antigravity (orchestrator and subagent chats merged), read via `shared/chats.ts`
  * (never reading prompt text or paths). The hosts read are those in `hosts` plus the closing
  * chat's own host in `src`; Claude Code when both are empty. Cursor is never read: its
- * files hold only a chat's start and end. Returns `null` when no chat can be read or fewer than
- * 2 times fall in the window.
+ * files hold only a chat's start and end, so a run that names Cursor, or closes on a Cursor chat, returns `null`. On Codex,
+ * OpenCode and Antigravity only the members `countedMembers` returns are read. Returns `null`
+ * when no chat can be read or fewer than 2 times fall in the window.
  */
 export function chatTimestamps(
   startMs: number,
@@ -892,6 +896,10 @@ export function chatTimestamps(
   log?: (m: string) => void,
   hosts: readonly string[] = [],
 ): number[] | null {
+  if (hosts.includes("cursor") || src.cursorChat === true) {
+    log?.("[bkit-telemetry] run has a Cursor chat: idle left unmeasured");
+    return null;
+  }
   const wanted = new Set(chats);
   const named = PLATFORMS.filter(
     (p) => p !== "cursor" && (hosts.includes(p) || srcChatId(src, p) !== undefined),
@@ -926,15 +934,27 @@ export function chatTimestamps(
       log?.(`[bkit-telemetry] ${host} chats not listed: ${(err as Error).message}`);
       continue;
     }
+    const linked = new Set<string>(wanted);
+    if (chatId !== undefined) linked.add(chatFingerprint(host, chatId));
     for (const entry of entries) {
-      let chat: ChatContents;
-      try {
-        chat = readChatSync(entry);
-      } catch (err) {
-        log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
-        continue;
+      const parts: ChatRecord[][] = [];
+      if (host === "claude-code") {
+        try {
+          const chat = readChatSync(entry);
+          parts.push(chat.main, ...chat.subs.map((sub) => sub.records));
+        } catch (err) {
+          log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+          continue;
+        }
+      } else {
+        for (const { member } of countedMembers(entry, linked)) {
+          try {
+            parts.push(member.read());
+          } catch (err) {
+            log?.(`[bkit-telemetry] ${host} chat not read: ${(err as Error).message}`);
+          }
+        }
       }
-      const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
       for (const records of parts) {
         for (const r of records) {
           if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index ebfd4c3e5..b3017b201 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -138,7 +138,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 <!-- prettier-ignore -->
 | Block | Shape |
 | --- | --- |
-| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity, and is `null` when unmeasured: Cursor (its local files carry a chat's start and end times only, never per-call timestamps), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
+| `time` | `{start, end, totalMinutes, split?, activeSpans?}` (`end` - `start`). `split` = `{agentWork, tests, lockWait, ownerWait, idle}`. `idle` is measured from the per-call record times of the run's chats on Claude Code, Codex, OpenCode and Antigravity (on the last three, each chat the run names, else the entry's root, plus their descendants; unnamed siblings add none), and is `null` when unmeasured: Cursor, or any run with a Cursor chat (its local files carry a chat's start and end times only, never per-call timestamps, so its stretch would count as idle), no chat records, fewer than 2 timestamps, or an unreadable chat, and the numeric parts sum to `totalMinutes` within 0.5 min. `activeSpans` = sorted disjoint `[[startMs,endMs]]` inside `[start, end]` summing to `agentWork + tests + lockWait`. `chat` / `run` add `activeMinutes` and `lastActivity`. |
 | `lines` | `{total:{added,deleted,changed,files}, code, tests, docs, merges}`; each part `{added,deleted,files}`; `changed` = `added` + `deleted`. git `--numstat` from the run's first to last commit, first-parent, cut at merges (dev syncs out); `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` out. `null` = git lacks the commits or the first is not an ancestor of the last. |
 | `steps` | `{total:{n,totalMinutes,activeMinutes?,split?}, byStep:{<step>:{n,totalMinutes,activeMinutes?,split?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped (they mark a chat, an owner wait or a test span, not a step); time before the first step only in `time.totalMinutes`; `split` uses the five-way `time.split` shape (`total.split` sums `byStep[*].split` within 0.1 min per part). `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
diff --git a/.bkit/version b/.bkit/version
index 8c36809f3..a0c82e07d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "2c359a90ffa01ab35faf12f868581f2f2898b04eb3f8261a3bf4e95f9411af50",
-    ".bkit/jsonl.md": "52a766f95d14b1f6694d35a9c8eee0037ce9c34983cb4078cdc2c361925b918d",
+    ".bkit/jsonl.md": "b3313ab81abfbb2d77af3a8e813a891c645a4b994e8d4fd4ddfe9a0b65b1dc03",
     ".bkit/providers.md": "41d4d67347b7459a6bbf78ed8c470c6910a62b287c4dc2fa62b864336d5325be",
     ".bkit/prompts.md": "2d50e4de69c3761013ce07de577b2d95e94200b2c0da69aad28bef5aa9f8c0c6",
     ".bkit/trackers.md": "d0605ccb89c909f5668151034fea3025841b64b78ea16d1dbb87bfa1fae63734",
-    ".bkit/workflows.md": "b091f2f5f741f4c4faf329e80e492e7fbc31eef653ca8be8a1cac50b9c441dd1",
+    ".bkit/workflows.md": "a5d3a5fa5522f966c1d559d9918f15fbb270238a26fee06d4ff921c4f0adc8ac",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 9461f7839..6fbaa520f 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -115,7 +115,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
 - **`deferrals` / `failures` on the `outcome` row are a cumulative count of distinct `key`s, not of lines:** a row is updated by appending a line with the same `key` (§ Updating a Row in `.bkit/jsonl.md`), so `wc -l` double-counts closed deferrals. Readers derive one cycle's count from the change against the prior outcome row (`newFailuresThisRun` in `.bkit/core/engine/commands/analysis.ts`).
-- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. Cursor is excluded: its local files hold only a chat's start and end times. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
+- **`time.split.idle` comes from the shared chat reader's per-call record times:** `bkit workflows close` reads the run's chats on Claude Code, Codex, OpenCode and Antigravity through `shared/chats.ts` (orchestrator and subagent chats merged, limited to the time the run was open) and counts gaps over 5 minutes as idle. On Codex, OpenCode and Antigravity only the chats the run names (else the entry's root) and their descendants count; unnamed siblings add no times. Cursor is excluded: its local files hold only a chat's start and end times, so a run with any Cursor chat records `idle: null`. `idle` is `null` for Cursor, for a host with no readable records, and for fewer than 2 timestamps; it is never `0` in those cases and never blocks close.
 - **CI-Dispatch poll:** `bkit runs dispatch` (`--budget-s` / `--interval-s`, default 60/10) is shared by build's close-workflow and by both debug close-workflow sites (PR mode and LOCAL mode). A poll outcome is `found` / `none` / `err`. A `sleep` that overruns its window is reported as blocked instead of hanging. Self-heal is capped at 1, and the re-trigger suffix must match the close-workflow suffix. The `ciDispatch` verdict is always on the step-done record, as an additive field. No `CAN_SLEEP` / `RUNTIME_SLEEPS` capability row exists, because sleeping is measured, not predicted. A blocked sleep exits 81. The orchestrator then resolves the same poll in its turn loop (`bkit runs wait --pr= --once` per turn), records each turn with `bkit runs handoff --invocation=`, and re-runs `dispatch` with the same `--invocation`. `dispatch` refuses to start without a run's invocation, because every poll and re-trigger checkpoint is saved in that run's status log and the re-run resumes from it. The gate and `runs handoff` reach their verdict through one shared decision, so the same polls give the same verdict on either path.
 - **Open-PR pre-flight:** `bkit prs open` probes `--head` before it creates a PR. An open PR exits 3 (`--existing=fail`, the default) or is reused (`--existing=reuse`, used by the design / plan PR close). A blind create on a branch with an open PR errors, retries, and lands in the Failure Path. Build Step 16 also probes (`bkit prs probe`) before its push.
 - **Roadmap row per phase close:** each close appends its own `kind:"feature"` row through `appendFeature`, then re-renders the `roadmap-status` block from the ledger. Re-rendering is safe because that block is a pure projection of `.bkit/issues.jsonl`, so there is no foreign on-disk state to preserve and nothing to parse back. An unchanged section renders byte-identically, so the diff shows only the row that moved.
diff --git a/DETAILS.md b/DETAILS.md
index f395a731a..58c05b2ac 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2765 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -358,7 +358,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|528| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|529| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 7835a0702..980202f01 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -541,6 +541,7 @@ export function contextSource(env, chat) {
             ? { opencodeSessionId: chat.id }
             : {}),
         ...(chat.platform === "codex" && chat.id !== undefined ? { codexThreadId: chat.id } : {}),
+        ...(chat.platform === "cursor" ? { cursorChat: true } : {}),
         ...(appDataDir === undefined ? {} : { appDataDir }),
         ...(overrideSet ? { overrideSet: true } : {}),
     };
@@ -713,10 +714,15 @@ function srcChatId(src, host) {
  * OpenCode and Antigravity (orchestrator and subagent chats merged), read via `shared/chats.ts`
  * (never reading prompt text or paths). The hosts read are those in `hosts` plus the closing
  * chat's own host in `src`; Claude Code when both are empty. Cursor is never read: its
- * files hold only a chat's start and end. Returns `null` when no chat can be read or fewer than
- * 2 times fall in the window.
+ * files hold only a chat's start and end, so a run that names Cursor, or closes on a Cursor chat, returns `null`. On Codex,
+ * OpenCode and Antigravity only the members `countedMembers` returns are read. Returns `null`
+ * when no chat can be read or fewer than 2 times fall in the window.
  */
 export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = []) {
+    if (hosts.includes("cursor") || src.cursorChat === true) {
+        log?.("[bkit-telemetry] run has a Cursor chat: idle left unmeasured");
+        return null;
+    }
     const wanted = new Set(chats);
     const named = PLATFORMS.filter((p) => p !== "cursor" && (hosts.includes(p) || srcChatId(src, p) !== undefined));
     const platforms = hosts.length === 0 && named.length === 0 ? ["claude-code"] : named;
@@ -750,16 +756,31 @@ export function chatTimestamps(startMs, endMs, src, chats = [], log, hosts = [])
             log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
             continue;
         }
+        const linked = new Set(wanted);
+        if (chatId !== undefined)
+            linked.add(chatFingerprint(host, chatId));
         for (const entry of entries) {
-            let chat;
-            try {
-                chat = readChatSync(entry);
+            const parts = [];
+            if (host === "claude-code") {
+                try {
+                    const chat = readChatSync(entry);
+                    parts.push(chat.main, ...chat.subs.map((sub) => sub.records));
+                }
+                catch (err) {
+                    log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                    continue;
+                }
             }
-            catch (err) {
-                log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
-                continue;
+            else {
+                for (const { member } of countedMembers(entry, linked)) {
+                    try {
+                        parts.push(member.read());
+                    }
+                    catch (err) {
+                        log?.(`[bkit-telemetry] ${host} chat not read: ${err.message}`);
+                    }
+                }
             }
-            const parts = [chat.main, ...chat.subs.map((sub) => sub.records)];
             for (const records of parts) {
                 for (const r of records) {
                     if (r.kind === "time" && r.time >= startMs && r.time <= endMs) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 453121501..7e721928c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2765 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -136,7 +136,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|528| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|529| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
@@ -302,7 +302,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_review["review<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>74 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>75 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
@@ -410,6 +410,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
+  n_bkit_core_engine_commands_workflow_run_facts -->|20| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
@@ -417,7 +418,6 @@ flowchart LR
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0ab945ba0..be20277fe 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -902,3 +902,4 @@
 {"schema":3,"ts":1797739116854,"firstTs":1797739116854,"updates":1,"kind":"deferral","key":"1041-host-neutral-install-challenge-out-of-goal-scripts-secrets-bkit-rotate-gh-token-sh-77-409b2d18","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1041-host-neutral-install"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"A cloned repo next to the bkit checkout tracks a `.bkit/.env` with a `BKIT_GH_TOKEN=` line; `bkit-rotate-gh-token.sh` writes the owner's new PAT into that tracked file, where a later `git commit -a` publishes it, and step 4 can push it into that repo's Actions secrets","description":"Out-of-goal MEDIUM build challenge finding at scripts/secrets/bkit-rotate-gh-token.sh:77: A cloned repo next to the bkit checkout tracks a `.bkit/.env` with a `BKIT_GH_TOKEN=` line; `bkit-rotate-gh-token.sh` writes the owner's new PAT into that tracked file, where a later `git commit -a` publishes it, and step 4 can push it into that repo's Actions secrets. Done when: A sibling `.bkit/.env` that git tracks in its own checkout, judged by the same `git ls-files` check as `.bkit/core/engine/commands/launch.ts`, stays unchanged and is reported on a `!` line with `failed=1`. Step 4 does not sync that checkout.. Tests: `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > leaves a git-tracked sibling .bkit/.env unchanged` fails on the tracked file's `BKIT_GH_TOKEN` line holding the stubbed new token after a run (stubbed `pbpaste`, `curl` and `pbcopy` on `PATH`, temp `--root`)","remediation":"A sibling `.bkit/.env` that git tracks in its own checkout, judged by the same `git ls-files` check as `.bkit/core/engine/commands/launch.ts`, stays unchanged and is reported on a `!` line with `failed=1`. Step 4 does not sync that checkout.","source":"scripts/secrets/bkit-rotate-gh-token.sh:77","status":"OPEN"}
 {"schema":3,"ts":1797742847752,"firstTs":1797733098233,"updates":2,"kind":"deferral","key":"1041-host-neutral-install-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-386-1096f075","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1041-landing-fix"},"references":["1041-host-neutral-install","47f2e655b","51f2e3703","tmp/manage-1094/review-1041-landing.md § Addendum item 6"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An Antigravity-only GitHub-tracker consumer with `BKIT_GH_TOKEN` set and a working `agy mcp add` server still gets the `gh-mcp` \"bkit has no GitHub token\" tip at every workflow close, pointing at four files Antigravity never reads","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:386: An Antigravity-only GitHub-tracker consumer with `BKIT_GH_TOKEN` set and a working `agy mcp add` server still gets the `gh-mcp` \"bkit has no GitHub token\" tip at every workflow close, pointing at four files Antigravity never reads. Done when: The owner decides between gating the tip's server branch on an installed host whose MCP config the check reads, and recording the Antigravity limitation in `.bkit/core/.bkit/providers.md`. No agent can settle this, because Q4 B leaves the Antigravity side to the item 8 plan.","source":".bkit/core/engine/checks/tips/catalogue.ts:386","status":"CLOSED","remediation":"The gh-mcp tip ask and steps now name the Antigravity route (agy mcp add writes the github server to ~/.gemini/config/mcp_config.json), matching tracker-setup-github; test gh-mcp tip names the Antigravity route, agy mcp add in .bkit/core/engine/checks/tips/catalogue.test.ts. bkit still does not read the user-wide Antigravity config, so the tip keeps firing for an Antigravity-only consumer: checks stay inside the repo, per the landing review."}
 {"schema":3,"ts":1797743550937,"firstTs":1797733098228,"updates":2,"kind":"deferral","key":"1041-host-neutral-install-challenge-low-bkit-core-engine-checks-after-github-ts-206-d5b86264","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1041-landing-fix"},"references":["1041-host-neutral-install","882b027a7","31e4862d5","owner approval via manager 2026-12-20"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On a Claude + Cursor install, `bkit doctor` stops reporting a Claude `.mcp.json` that is missing or has no `X-MCP-Toolsets` header, because `.cursor/mcp.json` listing `projects` turns the shared result into `present`","description":"LOW build challenge finding at .bkit/core/engine/checks/after/github.ts:206: On a Claude + Cursor install, `bkit doctor` stops reporting a Claude `.mcp.json` that is missing or has no `X-MCP-Toolsets` header, because `.cursor/mcp.json` listing `projects` turns the shared result into `present`. Done when: `buildGithubProjectAdvisory` treats the toolset as not OK when Claude is installed and no `X-MCP-Toolsets` value was read from `.mcp.json`, whatever the other hosts' headers say. A single-host Claude install behaves as it does today.","source":".bkit/core/engine/checks/after/github.ts:206","status":"CLOSED","remediation":"When claude is installed, buildGithubProjectAdvisory counts the projects toolset as present only if .mcp.json exists and lists projects, and otherwise names .mcp.json; another host config listing projects no longer hides it. Tests in .bkit/core/engine/checks/after/github.test.ts: buildGithubProjectAdvisory > Claude + Cursor install whose .cursor/mcp.json lists projects > still flags a .mcp.json github server without the X-MCP-Toolsets header, and > still flags a missing .mcp.json."}
+{"schema":3,"ts":1797811766613,"firstTs":1797811766613,"updates":1,"kind":"deferral","key":"1046-measure-idle-time-challenge-low-bkit-core-engine-commands-stats-ts-137-b631c7d8","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1046-measure-idle-time"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A stats row whose main-model `host` holds a line break or markdown writes its own lines into `.bkit/stats.md` through the new per-host idle text","description":"LOW build challenge finding at .bkit/core/engine/commands/stats.ts:137: A stats row whose main-model `host` holds a line break or markdown writes its own lines into `.bkit/stats.md` through the new per-host idle text. Done when: the per-host idle text renders each host name with the same one-line escaping the stats tables use (or names only known hosts and counts the rest under one fixed label), so no `host` value can add a line or markdown to `.bkit/stats.md`.","source":".bkit/core/engine/commands/stats.ts:137","status":"OPEN"}
