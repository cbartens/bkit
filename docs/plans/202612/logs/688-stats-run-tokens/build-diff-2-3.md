diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index ac138a998..bd10787aa 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT` or missing is filed under `unknown`; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every other linked member is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT`, missing, the reserved `orchestrator` or an `Object.prototype` property name is filed under `unknown`; subagents are the descendants of the run's chats (a chat's own parent link), so an unnamed sibling worker and its children are left out; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every descendant of those chats is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 959884b35..d2036b5f7 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -5,7 +5,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { DatabaseSync } from "node:sqlite";
 
-import { afterEach, describe, expect, it, vi } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
 import { type StatusEvent, type StatusRow, appendLine, recordAction } from "../../ledgers/status";
 import { foldFrom, SCHEMA, totalsProblem, validate } from "../../ledgers/telemetry";
@@ -842,6 +842,12 @@ describe("restateOutcome", () => {
 });
 
 describe("agentContextBlock", () => {
+  beforeEach(() => {
+    vi.stubEnv("CODEX_HOME", tmp());
+  });
+  afterEach(() => {
+    vi.unstubAllEnvs();
+  });
   const SID = "bd405f8d-04d5-5a84-a4a1-4aeb49608fa9";
   const T0 = Date.parse("2026-10-24T10:00:00.000Z");
   const iso = (ms: number) => new Date(ms).toISOString();
@@ -2713,6 +2719,276 @@ describe("agentContextBlock", () => {
       vi.unstubAllEnvs();
     }
   });
+
+  it("agentContextBlock tests point CODEX_HOME at a temporary folder", () => {
+    const codexHome = process.env.CODEX_HOME;
+    expect(codexHome).toBeTruthy();
+    const inTmp = [os.tmpdir(), fs.realpathSync(os.tmpdir())].some((t) =>
+      path.resolve(String(codexHome)).startsWith(path.resolve(t) + path.sep),
+    );
+    expect(inTmp).toBe(true);
+    expect(path.resolve(String(codexHome))).not.toBe(path.join(os.homedir(), ".codex"));
+  });
+
+  it("agentContextBlock leaves out the subagents of an unnamed sibling of the run's named child chat", () => {
+    const dbPath = opencodeDbFile([
+      { id: "ses_mgr", messages: [ocMsg("r1", T0 + 500, 900_000, 0)] },
+      // The run's own chat, a child of the manager, with one subagent of its own.
+      {
+        id: "ses_w1",
+        parentId: "ses_mgr",
+        messages: [ocMsg("w1", T0 + 1000, 100_000, 20_000)],
+      },
+      {
+        id: "ses_w1_kid",
+        parentId: "ses_w1",
+        agent: "review",
+        messages: [ocMsg("k1", T0 + 2000, 30_000, 0)],
+      },
+      // An unnamed sibling worker and its own subagent belong to another run.
+      {
+        id: "ses_w2",
+        parentId: "ses_mgr",
+        agent: "planner",
+        messages: [ocMsg("w2", T0 + 3000, 400_000, 0)],
+      },
+      {
+        id: "ses_w2_kid",
+        parentId: "ses_w2",
+        agent: "explore",
+        messages: [ocMsg("x1", T0 + 4000, 500_000, 0)],
+      },
+    ]);
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_w1", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_w1")],
+      undefined,
+      ["opencode"],
+    );
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: {
+        orchestrator: { peak: 120_000, runs: 1 },
+        review: { peak: 30_000, runs: 1 },
+      },
+    });
+    // A run that names the root chat still counts every other member.
+    const rootBlock = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: "ses_mgr", opencodeDb: dbPath },
+      [chatFingerprint("opencode", "ses_mgr")],
+      undefined,
+      ["opencode"],
+    );
+    expect(Object.keys({ ...rootBlock?.byAgent }).sort()).toEqual(
+      ["build", "explore", "orchestrator", "planner", "review"].sort(),
+    );
+  });
+
+  it("agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats", () => {
+    const dbPath = opencodeDbFile([
+      { id: "ses_o_root", messages: [ocMsg("r1", T0 + 1000, 10_000, 0)] },
+      {
+        id: "ses_o_kid",
+        parentId: "ses_o_root",
+        agent: "orchestrator",
+        messages: [ocMsg("k1", T0 + 2000, 70_000, 0)],
+      },
+    ]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        { opencodeSessionId: "ses_o_root", opencodeDb: dbPath },
+        [chatFingerprint("opencode", "ses_o_root")],
+        undefined,
+        ["opencode"],
+      ),
+    ).toEqual({
+      host: "opencode",
+      byAgent: {
+        orchestrator: { peak: 10_000, runs: 1 },
+        unknown: { peak: 70_000, runs: 1 },
+      },
+    });
+    // On Claude Code a block whose only subagent is named orchestrator has subagent data, so it
+    // does not fall back to the OpenCode chat the run names.
+    const dir = claudeDir([
+      { name: "agent-o", type: "orchestrator", lines: [turn(T0 + 1000, "o1", 0, 0, 30)] },
+    ]);
+    const other = opencodeDbFile([
+      { id: "ses_o_other", messages: [ocMsg("m1", T0 + 2000, 40, 2)] },
+    ]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        { sessionId: SID, claudeDir: dir, opencodeDb: other },
+        [chatFingerprint("claude-code", SID), chatFingerprint("opencode", "ses_o_other")],
+        undefined,
+        ["claude-code", "opencode"],
+      ),
+    ).toEqual({ host: "claude-code", byAgent: { unknown: { peak: 30, runs: 1 } } });
+  });
+
+  it("agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins", () => {
+    const hasPolluted = () =>
+      [Object.prototype, Object]
+        .flatMap((o) => ["runs", "peak"].map((k) => Object.hasOwn(o, k)))
+        .includes(true);
+    /** Everything the block files for subagents, whichever key it sits under. */
+    const subagents = (byAgent: Record<string, { peak: number; runs: number }> | undefined) => {
+      const e = Object.entries({ ...byAgent }).filter(([k]) => k !== "orchestrator");
+      return {
+        runs: e.reduce((n, [, v]) => n + v.runs, 0),
+        peak: Math.max(0, ...e.map(([, v]) => v.peak)),
+      };
+    };
+    const codexHome = tmp();
+    try {
+      const dbPath = opencodeDbFile([
+        { id: "ses_p_root", messages: [ocMsg("r1", T0 + 1000, 10, 0)] },
+        {
+          id: "ses_p_a",
+          parentId: "ses_p_root",
+          agent: "__proto__",
+          messages: [ocMsg("a1", T0 + 2000, 20, 0)],
+        },
+        {
+          id: "ses_p_b",
+          parentId: "ses_p_root",
+          agent: "constructor",
+          messages: [ocMsg("b1", T0 + 3000, 30, 0)],
+        },
+      ]);
+      const oc = agentContextBlock(
+        T0,
+        T0 + 60_000,
+        { opencodeSessionId: "ses_p_root", opencodeDb: dbPath },
+        [chatFingerprint("opencode", "ses_p_root")],
+        undefined,
+        ["opencode"],
+      );
+      expect(subagents(oc?.byAgent)).toEqual({ runs: 2, peak: 30 });
+      expect(hasPolluted()).toBe(false);
+
+      const cc = agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: SID,
+          claudeDir: claudeDir([
+            { name: "agent-p1", type: "__proto__", lines: [turn(T0 + 1000, "p1", 0, 0, 25)] },
+            { name: "agent-p2", type: "constructor", lines: [turn(T0 + 2000, "p2", 0, 0, 35)] },
+          ]),
+        },
+        [],
+      );
+      expect(subagents(cc?.byAgent)).toEqual({ runs: 2, peak: 35 });
+      expect(hasPolluted()).toBe(false);
+
+      codexRollout(codexHome, CX(1), {
+        startMs: T0 - 1000,
+        calls: [{ ms: T0 + 1000, input: 5, cached: 0 }],
+      });
+      codexRollout(codexHome, CX(2), {
+        startMs: T0,
+        meta: {
+          parent_thread_id: CX(1),
+          source: {
+            subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "__proto__" } },
+          },
+        },
+        calls: [{ ms: T0 + 2000, input: 45, cached: 0 }],
+      });
+      vi.stubEnv("CODEX_HOME", codexHome);
+      const cx = agentContextBlock(T0, T0 + 60_000, { codexThreadId: CX(1) }, [], undefined, [
+        "codex",
+      ]);
+      expect(subagents(cx?.byAgent)).toEqual({ runs: 1, peak: 45 });
+      expect(hasPolluted()).toBe(false);
+    } finally {
+      for (const k of ["runs", "peak"]) {
+        delete (Object.prototype as Record<string, unknown>)[k];
+        delete (Object as unknown as Record<string, unknown>)[k];
+      }
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("agentContextBlock files a Codex subagent named orchestrator under unknown", () => {
+    const codexHome = tmp();
+    try {
+      codexRollout(codexHome, CX(1), {
+        startMs: T0 - 1000,
+        calls: [{ ms: T0 + 1000, input: 10, cached: 0 }],
+      });
+      codexRollout(codexHome, CX(2), {
+        startMs: T0,
+        meta: {
+          parent_thread_id: CX(1),
+          source: {
+            subagent: { thread_spawn: { parent_thread_id: CX(1), agent_role: "orchestrator" } },
+          },
+        },
+        calls: [{ ms: T0 + 2000, input: 70, cached: 0 }],
+      });
+      vi.stubEnv("CODEX_HOME", codexHome);
+      expect(
+        agentContextBlock(T0, T0 + 60_000, { codexThreadId: CX(1) }, [], undefined, ["codex"]),
+      ).toEqual({
+        host: "codex",
+        byAgent: { orchestrator: { peak: 10, runs: 1 }, unknown: { peak: 70, runs: 1 } },
+      });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins", () => {
+    const MAIN = "a1a1a1a1-1111-2222-3333-444455556666";
+    const dir = tmp();
+    agyChatDb(dir, MAIN, { calls: [{ ms: T0 + 1000, input: 10, cacheRead: 0 }] });
+    agyChatDb(dir, "b1b1b1b1-1111-2222-3333-444455556666", {
+      spawner: MAIN,
+      agent: "orchestrator",
+      calls: [{ ms: T0 + 2000, input: 70, cacheRead: 0 }],
+    });
+    agyChatDb(dir, "b2b2b2b2-1111-2222-3333-444455556666", {
+      spawner: MAIN,
+      agent: "__proto__",
+      calls: [{ ms: T0 + 3000, input: 20, cacheRead: 0 }],
+    });
+    agyChatDb(dir, "b3b3b3b3-1111-2222-3333-444455556666", {
+      spawner: MAIN,
+      agent: "constructor",
+      calls: [{ ms: T0 + 4000, input: 30, cacheRead: 0 }],
+    });
+    try {
+      const block = agentContextBlock(
+        T0,
+        T0 + 60_000,
+        antigravitySrc(MAIN, dir),
+        [chatFingerprint("antigravity", MAIN)],
+        undefined,
+        ["antigravity"],
+      );
+      expect(block).toEqual({
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 10, runs: 1 }, unknown: { peak: 70, runs: 3 } },
+      });
+      for (const o of [Object.prototype, Object])
+        for (const k of ["runs", "peak"]) expect(Object.hasOwn(o, k)).toBe(false);
+    } finally {
+      for (const k of ["runs", "peak"]) {
+        delete (Object.prototype as Record<string, unknown>)[k];
+        delete (Object as unknown as Record<string, unknown>)[k];
+      }
+    }
+  });
 });
 
 describe("claudeTranscripts", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index d5e90e4a2..16c21b0cc 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -1059,7 +1059,12 @@ function hostContextBlock(
     a.peak = Math.max(a.peak, peak);
   };
   const agentKey = (agent: string | null): string =>
-    agent !== null && MODEL_ENTRY_AGENT.test(agent) ? agent : "unknown";
+    agent !== null &&
+    MODEL_ENTRY_AGENT.test(agent) &&
+    agent !== "orchestrator" &&
+    !(agent in Object.prototype)
+      ? agent
+      : "unknown";
   let untimedLogged = false;
   for (const entry of entries) {
     if (host === "claude-code") {
@@ -1083,9 +1088,20 @@ function hostContextBlock(
     const root = entry.members[0];
     const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
     const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];
+    const parentOf = new Map(entry.members.map((m) => [m.id, m.parent]));
+    const isDescendant = (m: (typeof entry.members)[number]): boolean => {
+      const seen = new Set<string>();
+      let up = m.parent;
+      while (up !== null && !seen.has(up)) {
+        if (orchestrators.some((o) => o.id === up)) return true;
+        seen.add(up);
+        up = parentOf.get(up) ?? null;
+      }
+      return false;
+    };
     for (const member of entry.members) {
       const isOrchestrator = orchestrators.includes(member);
-      if (!isOrchestrator && member === root) continue;
+      if (!isOrchestrator && (member === root || !isDescendant(member))) continue;
       let records: ChatRecord[];
       try {
         records = member.read();
@@ -1171,12 +1187,14 @@ function hostContextBlock(
 /**
  * The run's context peaks per agent type, from the chats `shared/chats.ts` reads. Each host's
  * members are the main chat first, then its subagent chats (`unknown` for an agent name that is
- * missing or outside `MODEL_ENTRY_AGENT`):
+ * missing, outside `MODEL_ENTRY_AGENT`, the reserved `orchestrator`, or an `Object.prototype`
+ * property name):
  * - Claude Code: the main chat's calls under `byAgent.orchestrator` (input + cache-write +
  *   cache-read tokens of the largest call), and each subagent chat under its agent type.
  * - Codex, Antigravity 2.0 and OpenCode: each chat the run names (else the entry's root) under
- *   `byAgent.orchestrator`, and every other member under its agent type; context = input +
- *   cache-read tokens. A member named while the entry's root is not leaves the root out. A
+ *   `byAgent.orchestrator`, and each descendant of those chats under its agent type; context =
+ *   input + cache-read tokens. Unnamed siblings and their children are left out. A member named
+ *   while the entry's root is not leaves the root out. A
  *   primary block whose only in-run calls are a subagent's passes `hasAgents` and does not fall
  *   back.
  * - Cursor: no block, because local Cursor files hold no per-call token counts.
diff --git a/.bkit/core/engine/shared/chats.test.ts b/.bkit/core/engine/shared/chats.test.ts
index 11687a091..f4137a0fe 100644
--- a/.bkit/core/engine/shared/chats.test.ts
+++ b/.bkit/core/engine/shared/chats.test.ts
@@ -285,6 +285,25 @@ describe("shared/chats: Claude Code", () => {
     expect(calls(recordsOf(named))[0]).toMatchObject({ id: "s1", model: "claude-sonnet-5-5" });
   });
 
+  it("listChatsSync gives a Claude Code main chat no parent and each subagent chat its session id as parent", () => {
+    const sid = "11111111-2222-3333-4444-555555555555";
+    writeClaude(
+      sid,
+      claudeUser(0, "go") + claudeAssistant(1, "m1", "claude-opus-5-5", usage(1000)),
+      [
+        { name: "agent-a", body: claudeAssistant(2, "a1", "claude-sonnet-5-5", usage(2000)) },
+        { name: "agent-b", body: claudeAssistant(3, "b1", "claude-sonnet-5-5", usage(2000)) },
+      ],
+    );
+    const [entry] = listChatsSync(home, { platforms: ["claude-code"] });
+    expect(entry.id).toBe(sid);
+    expect(entry.members).toHaveLength(3);
+    const [main, ...subs] = entry.members;
+    expect(main.id).toBe(sid);
+    expect(main.parent).toBeNull();
+    expect(subs.map((m) => m.parent)).toEqual([sid, sid]);
+  });
+
   it("readChat returns tool-call and tool-result records with the shell command, read path and error flag", async () => {
     const sid = "11111111-2222-3333-4444-555555555555";
     const main =
diff --git a/.bkit/core/engine/shared/chats.ts b/.bkit/core/engine/shared/chats.ts
index 594dac18a..4f9e05d1a 100644
--- a/.bkit/core/engine/shared/chats.ts
+++ b/.bkit/core/engine/shared/chats.ts
@@ -115,6 +115,8 @@ export type ContextSizeResult =
 
 interface Member {
   id: string;
+  /** The id of the chat that spawned this one; null for the entry's root. */
+  parent: string | null;
   agent: string | null;
   read: () => ChatRecord[];
 }
@@ -774,6 +776,7 @@ function groupByRoot(platform: Platform, raws: Raw[]): ChatEntry[] {
       ids: all.map((e) => e.id),
       members: all.map((e) => ({
         id: e.id,
+        parent: e === root ? null : e.parent,
         agent: e === root ? null : e.agent,
         read: e.read,
       })),
@@ -912,9 +915,10 @@ function listClaude(home: string, opts: ListOptions): ChatEntry[] {
         cwd: () => str(headLines(mainFile, 200).find((d) => str(d.cwd))?.cwd),
         ids: [sessionId],
         members: [
-          { id: sessionId, agent: null, read: () => claudeRecords(mainFile) },
+          { id: sessionId, parent: null, agent: null, read: () => claudeRecords(mainFile) },
           ...subFiles.map((file) => ({
             id: `${sessionId}/${path.basename(file, ".jsonl")}`,
+            parent: sessionId,
             agent: claudeAgent(file),
             read: () => claudeRecords(file),
           })),
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c84f2263c..ed34a4964 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -207,3 +207,11 @@
 {"schema":3,"ts":1797650034265,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":13,"lastConfirmed":1797650034265}
 {"schema":3,"ts":1797655416962,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":26,"lastConfirmed":1797655416962}
 {"schema":3,"ts":1797668027356,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":5,"lastConfirmed":1797668027356}
+{"schema":3,"ts":1797668148895,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":6,"lastConfirmed":1797668148895}
+{"schema":3,"ts":1797669573832,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":7,"lastConfirmed":1797669573832}
+{"schema":3,"ts":1797670046741,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":8,"lastConfirmed":1797670046741}
+{"schema":3,"ts":1797670176271,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":9,"lastConfirmed":1797670176271}
+{"schema":3,"ts":1797670352081,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":10,"lastConfirmed":1797670352081}
+{"schema":3,"ts":1797670401109,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":11,"lastConfirmed":1797670401109}
+{"schema":3,"ts":1797670505316,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":12,"lastConfirmed":1797670505316}
+{"schema":3,"ts":1797670663119,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":13,"lastConfirmed":1797670663119}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 35cc9c588..6177de65c 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT` or missing is filed under `unknown`; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every other linked member is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"\|"failed"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing; `failed` = run terminated by `bkit workflows fail`), `cause?:"max-attempts"\|"rebase-conflict"\|"deferred-blocked"\|"ci-failed"\|"lock-failed"\|"summary-failed"\|"step-error"`, required when and only when `ending` is `"failed"`, `failedStep?:string` (failing step name), present only when `ending` is `"failed"`, `testsLock?:{slots:number\|null, heldMinutes, waitMinutes, giveUps}`, `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"codex"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (all four token-reporting hosts (Claude Code, Codex, Antigravity 2.0, OpenCode) record `byAgent.orchestrator` plus one entry per subagent type; `runs` = chats of that type with a model call in the run, `peak` = largest context of one model call in the run; a subagent name outside `MODEL_ENTRY_AGENT`, missing, the reserved `orchestrator` or an `Object.prototype` property name is filed under `unknown`; subagents are the descendants of the run's chats (a chat's own parent link), so an unnamed sibling worker and its children are left out; on Claude Code the orchestrator is read from the main transcript of the closing chat and of every chat the run's `session` status rows name, as input + cache write + cache read, and each subagent from its transcript; on Codex, Antigravity 2.0 and OpenCode, the orchestrator is each chat the run names (else the entry's root) and every descendant of those chats is a subagent, except that a root the run does not name is left out when one of its members is named, with `peak` = largest input + cache read tokens of one model call (Codex: `last_token_usage.input_tokens`) read from Codex rollouts under `$CODEX_HOME/sessions` and `archived_sessions`, Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on Cursor (local Cursor files hold no per-call token counts), on other unmeasured hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/version b/.bkit/version
index 59607d633..863b24231 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,7 +207,7 @@
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
-    ".bkit/jsonl.md": "75733f3a29a2f5e787638147aaf817da66def6e98694c4c432cce03d591922d6",
+    ".bkit/jsonl.md": "4697ba830d82294c7b44a181bbdb3d74fc1fc21e112647544a093f52486a267b",
     ".bkit/providers.md": "e37df7657af1be4a2b66492a435edc05b2364ff1a1c7ab83925a0114828552c6",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
diff --git a/DETAILS.md b/DETAILS.md
index 7a8097355..df211b04e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,11 +349,11 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2757 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2760 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>315 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 25e4cc7da..855b19bac 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -863,7 +863,12 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
         a.runs++;
         a.peak = Math.max(a.peak, peak);
     };
-    const agentKey = (agent) => agent !== null && MODEL_ENTRY_AGENT.test(agent) ? agent : "unknown";
+    const agentKey = (agent) => agent !== null &&
+        MODEL_ENTRY_AGENT.test(agent) &&
+        agent !== "orchestrator" &&
+        !(agent in Object.prototype)
+        ? agent
+        : "unknown";
     let untimedLogged = false;
     for (const entry of entries) {
         if (host === "claude-code") {
@@ -889,9 +894,21 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
         const root = entry.members[0];
         const matched = entry.members.filter((m) => linkedSessions.has(chatFingerprint(host, m.id)));
         const orchestrators = matched.length > 0 ? matched : root === undefined ? [] : [root];
+        const parentOf = new Map(entry.members.map((m) => [m.id, m.parent]));
+        const isDescendant = (m) => {
+            const seen = new Set();
+            let up = m.parent;
+            while (up !== null && !seen.has(up)) {
+                if (orchestrators.some((o) => o.id === up))
+                    return true;
+                seen.add(up);
+                up = parentOf.get(up) ?? null;
+            }
+            return false;
+        };
         for (const member of entry.members) {
             const isOrchestrator = orchestrators.includes(member);
-            if (!isOrchestrator && member === root)
+            if (!isOrchestrator && (member === root || !isDescendant(member)))
                 continue;
             let records;
             try {
@@ -983,12 +1000,14 @@ function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compac
 /**
  * The run's context peaks per agent type, from the chats `shared/chats.ts` reads. Each host's
  * members are the main chat first, then its subagent chats (`unknown` for an agent name that is
- * missing or outside `MODEL_ENTRY_AGENT`):
+ * missing, outside `MODEL_ENTRY_AGENT`, the reserved `orchestrator`, or an `Object.prototype`
+ * property name):
  * - Claude Code: the main chat's calls under `byAgent.orchestrator` (input + cache-write +
  *   cache-read tokens of the largest call), and each subagent chat under its agent type.
  * - Codex, Antigravity 2.0 and OpenCode: each chat the run names (else the entry's root) under
- *   `byAgent.orchestrator`, and every other member under its agent type; context = input +
- *   cache-read tokens. A member named while the entry's root is not leaves the root out. A
+ *   `byAgent.orchestrator`, and each descendant of those chats under its agent type; context =
+ *   input + cache-read tokens. Unnamed siblings and their children are left out. A member named
+ *   while the entry's root is not leaves the root out. A
  *   primary block whose only in-run calls are a subagent's passes `hasAgents` and does not fall
  *   back.
  * - Cursor: no block, because local Cursor files hold no per-call token counts.
diff --git a/dist/shared/chats.js b/dist/shared/chats.js
index 81f9f02ce..c8e96fc1f 100644
--- a/dist/shared/chats.js
+++ b/dist/shared/chats.js
@@ -594,6 +594,7 @@ function groupByRoot(platform, raws) {
             ids: all.map((e) => e.id),
             members: all.map((e) => ({
                 id: e.id,
+                parent: e === root ? null : e.parent,
                 agent: e === root ? null : e.agent,
                 read: e.read,
             })),
@@ -738,9 +739,10 @@ function listClaude(home, opts) {
                 cwd: () => str(headLines(mainFile, 200).find((d) => str(d.cwd))?.cwd),
                 ids: [sessionId],
                 members: [
-                    { id: sessionId, agent: null, read: () => claudeRecords(mainFile) },
+                    { id: sessionId, parent: null, agent: null, read: () => claudeRecords(mainFile) },
                     ...subFiles.map((file) => ({
                         id: `${sessionId}/${path.basename(file, ".jsonl")}`,
+                        parent: sessionId,
                         agent: claudeAgent(file),
                         read: () => claudeRecords(file),
                     })),
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1279b4959..a32180a07 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,11 +127,11 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2757 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2760 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>315 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
@@ -302,7 +302,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_review["review<br/>27 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>68 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>71 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
@@ -348,7 +348,7 @@ flowchart LR
     end
     subgraph gn_bkit_core_engine_shared[".bkit/core/engine/shared"]
       n_bkit_core_engine_shared_branches["branches<br/>4 symbols · 1 files"]
-      n_bkit_core_engine_shared_chats["chats<br/>138 symbols · 1 files"]
+      n_bkit_core_engine_shared_chats["chats<br/>139 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
