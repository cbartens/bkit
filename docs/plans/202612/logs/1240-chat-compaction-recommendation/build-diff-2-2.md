diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 7220dae0f..28c5fbf65 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0 and OpenCode, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 249d4be5a..11e02131a 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -652,6 +652,28 @@ Configure one compaction threshold in `package.json` under `bkit.autoCompactWind
 
 **Floor:** keep the window well above the largest single tool result plus the recent turns kept after a summary. Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`).
 
+### Per-surface compaction behaviour
+
+At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty) against its canonical host table. `bkit steps done` and `bkit steps gate` never check chat size. Export `BKIT_COMPACTION_ADVICE=off` to disable live advice without changing `bkit.autoCompactWindow`.
+
+<!-- prettier-ignore -->
+| Host surface | bkit action | Engine key | Size source | Compact command | Notes |
+| --- | --- | --- | --- | --- | --- |
+| Claude Code | `native` | `claude-code:false` | none (native setting) | `/compact` | Subagent frontmatter carries `autoCompactWindow`; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` beats settings and frontmatter. |
+| Codex | `native` | `codex:false` | none (native setting) | `/compact` | Configured via `.codex/config.toml` `model_auto_compact_token_limit`; Codex never compacts later than 90% of the model window. |
+| Antigravity App (2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Once per chat per run at `bkit steps finish`; `agy conversations compact` shrinks idle chats on disk only. |
+| Antigravity CLI (no override) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Set `AGY_CLI_AUTO_COMPACT_OVERRIDE` to switch to automatic threshold compaction. |
+| Antigravity CLI (`AGY_CLI_AUTO_COMPACT_OVERRIDE` set) | `native` | `antigravity:true` | none (native override) | `/compact` | Explicit override environment variable wins over live recommendations. |
+| Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Unverified on pre-2.0 builds; falls back to `sizeUnreadable` if no readable transcript exists. |
+| Antigravity subagents and swarm workers | `limitation` | `unknown:false` | none (worker chats excluded) | none | Workers never run step verbs and only a human can run `/compact`. |
+| OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live read reflects the latest completed assistant turn (one call behind during a tool call). |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | none (no local token count) | `/summarize` | Local Cursor files hold no token counts and `stop` hook follow-ups reach the model as plain text; IDE path unverified. |
+| Unknown or undetected host | `limitation` | `unknown:false` | none | none | Unidentified host surfaces emit no recommendation and fail open. |
+
+**Nested shell inheritance:** When another host runs inside a shell started by Claude Code, `CLAUDE_CODE_SESSION_ID` may be inherited. bkit identifies the active host through its parent-process and hook walk (`hostChat`) and drops inherited session IDs from outer hosts.
+
+**Per-host verification notes:** Antigravity App, Antigravity CLI (with and without `AGY_CLI_AUTO_COMPACT_OVERRIDE`), OpenCode, Claude Code, Codex, and Cursor CLI have been verified against live host stores and transcripts; Antigravity IDE (pre-2.0) and Cursor IDE remain unverified and fail open cleanly.
+
 **Compression proxies:** bkit ships none (caveman, Headroom). On 456 real Claude transcripts they saved ~1-3% of token cost. Both keep the prompt cache intact, so each tool result is compressed once on arrival and reused, and tool results >= 2 KB are 27% of cost. Headroom's Kompress text model rewrote code (`=> void` → `void`). The method, the results and scripts to measure your own sessions are in the [comparison](https://github.com/cbartens/bkit/blob/main/tests/experiments/compression/reports/bkit-caveman-headroom-compression-proxy-comparison.md). bkit cuts reading instead, losslessly: § ReadGuard, plus `Code reads` / `Narrow text search first` in `.agents/rules.md`.
 
 ## MCP project scope
diff --git a/.bkit/core/engine/audits/templates/compaction-parity.test.ts b/.bkit/core/engine/audits/templates/compaction-parity.test.ts
new file mode 100644
index 000000000..878eb4186
--- /dev/null
+++ b/.bkit/core/engine/audits/templates/compaction-parity.test.ts
@@ -0,0 +1,147 @@
+// audits/templates/compaction-parity.test.ts
+//
+// Asserts parity between the engine's canonical `COMPACTION_HOST_TABLE` / `compactionStateFor`
+// lookup and the `### Per-surface compaction behaviour` table under `## Context compaction` in
+// both `.bkit/core/.bkit/providers.md` and its installed mirror `.bkit/providers.md`.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { describe, expect, it } from "vitest";
+
+import {
+  COMPACTION_HOST_TABLE,
+  compactionStateFor,
+} from "../../commands/workflow/compaction-advice.js";
+import type { Platform } from "../../shared/chats.js";
+import { getPkgRoot } from "../../shared/package-roots.js";
+import { parseMarkdownTable, type ParsedTable } from "../../shared/text.js";
+
+const pkgRoot = getPkgRoot();
+const CORE_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "core", ".bkit", "providers.md");
+const MIRROR_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "providers.md");
+
+const EXPECTED_HEADERS = [
+  "Host surface",
+  "bkit action",
+  "Engine key",
+  "Size source",
+  "Compact command",
+  "Notes",
+];
+
+const ENGINE_KEY_PATTERN =
+  /^(claude-code|codex|antigravity|opencode|cursor|unknown)(?::(true|false))?$/;
+
+/** Extract the `### Per-surface compaction behaviour` subsection inside `## Context compaction`. */
+function extractPerSurfaceSection(file: string): string {
+  const content = fs.readFileSync(file, "utf-8");
+  const h2 = "## Context compaction";
+  const h2Start = content.indexOf(h2);
+  if (h2Start === -1) return "";
+  const afterH2 = content.slice(h2Start + h2.length);
+  const nextH2 = afterH2.search(/\n##\s/);
+  const compactionSection =
+    nextH2 === -1 ? content.slice(h2Start) : content.slice(h2Start, h2Start + h2.length + nextH2);
+
+  const h3 = "### Per-surface compaction behaviour";
+  const h3Start = compactionSection.indexOf(h3);
+  if (h3Start === -1) return "";
+  const afterH3 = compactionSection.slice(h3Start + h3.length);
+  const nextH3 = afterH3.search(/\n#{2,3}\s/);
+  return nextH3 === -1
+    ? compactionSection.slice(h3Start)
+    : compactionSection.slice(h3Start, h3Start + h3.length + nextH3);
+}
+
+/** Extract the contiguous Markdown table starting with `| Host surface |` from a section. */
+function extractPerSurfaceTableText(section: string): string {
+  const lines = section.split("\n");
+  const start = lines.findIndex((line) => line.startsWith("| Host surface |"));
+  if (start === -1) return "";
+  const tableLines: string[] = [];
+  for (const line of lines.slice(start)) {
+    if (!line.startsWith("|")) break;
+    tableLines.push(line);
+  }
+  return tableLines.join("\n");
+}
+
+function parsePerSurfaceTable(file: string): { section: string; parsed: ParsedTable | null } {
+  const section = extractPerSurfaceSection(file);
+  const tableText = extractPerSurfaceTableText(section);
+  return { section, parsed: tableText ? parseMarkdownTable(tableText) : null };
+}
+
+function stripCode(cell: string | undefined): string {
+  return (cell ?? "").replaceAll("`", "").trim();
+}
+
+function parseEngineKey(
+  raw: string | undefined,
+): { platform: Platform | "unknown"; overrideSet: boolean } | null {
+  const cleaned = stripCode(raw);
+  const match = ENGINE_KEY_PATTERN.exec(cleaned);
+  if (!match) return null;
+  return {
+    platform: match[1] as Platform | "unknown",
+    overrideSet: match[2] === "true",
+  };
+}
+
+describe("providers.md Context compaction parity", () => {
+  it("core and mirror providers.md Context compaction tables match and parse cleanly", () => {
+    const core = parsePerSurfaceTable(CORE_PROVIDERS_MD);
+    const mirror = parsePerSurfaceTable(MIRROR_PROVIDERS_MD);
+
+    expect(core.section, ".bkit/core/.bkit/providers.md missing section").not.toBe("");
+    expect(mirror.section, ".bkit/providers.md missing section").not.toBe("");
+    expect(core.parsed, ".bkit/core/.bkit/providers.md table failed to parse").not.toBeNull();
+    expect(mirror.parsed, ".bkit/providers.md table failed to parse").not.toBeNull();
+    expect(core.parsed?.head).toEqual(EXPECTED_HEADERS);
+    expect(mirror.parsed?.head).toEqual(EXPECTED_HEADERS);
+    expect(core.parsed?.rows.length).toBeGreaterThanOrEqual(COMPACTION_HOST_TABLE.length);
+    expect(mirror.section).toBe(core.section);
+    expect(mirror.parsed).toEqual(core.parsed);
+  });
+
+  it("every host surface row in providers.md agrees with compactionStateFor", () => {
+    const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
+    expect(parsed, ".bkit/core/.bkit/providers.md table missing or unparseable").not.toBeNull();
+    const rows = parsed!.rows;
+    expect(rows.length).toBeGreaterThan(0);
+
+    for (const row of rows) {
+      const surface = String(row["Host surface"]);
+      const key = parseEngineKey(row["Engine key"]);
+      expect(
+        key,
+        `row "${surface}" has invalid Engine key ${JSON.stringify(row["Engine key"])}`,
+      ).not.toBeNull();
+      const docAction = stripCode(row["bkit action"]);
+      const expectedAction = compactionStateFor(key!.platform, key!.overrideSet);
+      expect(docAction, `row "${surface}" (${key!.platform}:${key!.overrideSet})`).toBe(
+        expectedAction,
+      );
+    }
+  });
+
+  it("every COMPACTION_HOST_TABLE key is documented in providers.md Context compaction", () => {
+    const { parsed } = parsePerSurfaceTable(CORE_PROVIDERS_MD);
+    expect(parsed, ".bkit/core/.bkit/providers.md table missing or unparseable").not.toBeNull();
+
+    const documentedKeys = new Set(
+      parsed!.rows
+        .map((row) => parseEngineKey(row["Engine key"]))
+        .filter((k): k is NonNullable<typeof k> => k !== null)
+        .map((k) => `${k.platform}:${k.overrideSet}`),
+    );
+
+    for (const entry of COMPACTION_HOST_TABLE) {
+      const key = `${entry.platform}:${entry.overrideSet}`;
+      expect(
+        documentedKeys.has(key),
+        `COMPACTION_HOST_TABLE entry ${key} (${entry.state}) is missing from providers.md`,
+      ).toBe(true);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index b971e2060..87845d263 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -9,7 +9,9 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import {
+  computeAgentContext,
   computeChallengeGate,
+  computeCompactionAdvice,
   computeComplianceRates,
   computeCounts,
   computeDeferralDiscipline,
@@ -1177,3 +1179,160 @@ describe("runAnalysis — full report (WS4-T3)", () => {
     );
   });
 });
+
+describe("computeCompactionAdvice and computeAgentContext empty-byAgent guard", () => {
+  const compactionOutcome = (ts: number, context: OutcomeRow["context"]): OutcomeRow => ({
+    ...outcomeRow(ts, 10, 1),
+    by: { workflow: "build", step: "build-close-workflow" },
+    context,
+  });
+
+  it("computeCompactionAdvice sums advised, unadvised, and unreadable counts across outcome rows and surfaces runFigureLines", () => {
+    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-compaction-advice-"));
+    try {
+      const rows: OutcomeRow[] = [
+        compactionOutcome(1_700_000_001_000, {
+          host: "antigravity",
+          byAgent: { orchestrator: { peak: 340_000, runs: 2 } },
+          windowCrossedAdvised: 2,
+          windowCrossedUnadvised: 1,
+          sizeUnreadable: 0,
+        }),
+        compactionOutcome(1_700_000_002_000, {
+          host: "opencode",
+          byAgent: { orchestrator: { peak: 310_000, runs: 1 } },
+          windowCrossedAdvised: 1,
+          windowCrossedUnadvised: 0,
+          sizeUnreadable: 2,
+        }),
+        compactionOutcome(1_700_000_003_000, {
+          host: "claude-code",
+          byAgent: { planner: { peak: 80_000, runs: 1 } },
+        }),
+      ];
+
+      const summary = computeCompactionAdvice(rows);
+      expect(summary).toMatchObject({
+        runs: 2,
+        advised: 3,
+        unadvised: 1,
+        unreadable: 2,
+      });
+
+      const ledgerPath = path.join(tmpDir, "stats.jsonl");
+      fs.writeFileSync(ledgerPath, rows.map((r) => JSON.stringify(r)).join("\n") + "\n", "utf-8");
+      const report = runAnalysis([ledgerPath]);
+      expect(report.runs.workflow.compactionAdvice).toMatchObject({
+        runs: 2,
+        advised: 3,
+        unadvised: 1,
+        unreadable: 2,
+      });
+      const adviceLine = report.reportLines.find((l) =>
+        /compaction.*advised.*unadvised.*unreadable/i.test(l),
+      );
+      expect(adviceLine).toBeDefined();
+      expect(adviceLine).toContain("3");
+      expect(adviceLine).toContain("1");
+      expect(adviceLine).toContain("2");
+    } finally {
+      fs.rmSync(tmpDir, { recursive: true, force: true });
+    }
+  });
+
+  it("computeCompactionAdvice flags midStepDecisionNeeded only when more than 1 in 5 crossing chats went unadvised over the last 20 runs", () => {
+    const exactBoundary = computeCompactionAdvice([
+      compactionOutcome(1_700_000_010_000, {
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 350_000, runs: 5 } },
+        windowCrossedAdvised: 4,
+        windowCrossedUnadvised: 1,
+        sizeUnreadable: 0,
+      }),
+    ]);
+    expect(exactBoundary.midStepDecisionNeeded).toBe(false);
+
+    const noCrossings = computeCompactionAdvice([
+      compactionOutcome(1_700_000_011_000, {
+        host: "antigravity",
+        byAgent: {},
+        windowCrossedAdvised: 0,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 2,
+      }),
+    ]);
+    expect(noCrossings.midStepDecisionNeeded).toBe(false);
+
+    const aboveBoundary = computeCompactionAdvice([
+      compactionOutcome(1_700_000_012_000, {
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 350_000, runs: 9 } },
+        windowCrossedAdvised: 7,
+        windowCrossedUnadvised: 2,
+        sizeUnreadable: 0,
+      }),
+    ]);
+    expect(aboveBoundary.midStepDecisionNeeded).toBe(true);
+  });
+
+  it("computeCompactionAdvice ignores runs older than the last 20 recommend-once runs for the mid-step flag", () => {
+    const rows: OutcomeRow[] = [];
+    for (let i = 0; i < 5; i++) {
+      rows.push(
+        compactionOutcome(1_700_000_100_000 + i * 1000, {
+          host: "antigravity",
+          byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+          windowCrossedAdvised: 0,
+          windowCrossedUnadvised: 10,
+          sizeUnreadable: 0,
+        }),
+      );
+    }
+    for (let i = 0; i < 20; i++) {
+      rows.push(
+        compactionOutcome(1_700_000_200_000 + i * 1000, {
+          host: "antigravity",
+          byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+          windowCrossedAdvised: 1,
+          windowCrossedUnadvised: 0,
+          sizeUnreadable: 0,
+        }),
+      );
+    }
+
+    const summary = computeCompactionAdvice(rows);
+    expect(summary).toMatchObject({
+      runs: 25,
+      advised: 20,
+      unadvised: 50,
+      unreadable: 0,
+      midStepDecisionNeeded: false,
+    });
+  });
+
+  it("computeAgentContext skips unreadable-only empty byAgent runs when counting recorded agent context runs", () => {
+    const rows: OutcomeRow[] = [
+      compactionOutcome(1_700_000_300_000, {
+        host: "antigravity",
+        byAgent: {},
+        windowCrossedAdvised: 0,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 1,
+      }),
+      compactionOutcome(1_700_000_301_000, {
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 120_000, runs: 1 } },
+        windowCrossedAdvised: 0,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 0,
+      }),
+    ];
+
+    const report = computeAgentContext(rows);
+    expect(report.outcomes).toBe(2);
+    expect(report.recorded).toBe(1);
+    expect(report.byAgent).toEqual([
+      { agent: "orchestrator", subagents: 1, runs: 1, peak: 120_000, overCap: 0 },
+    ]);
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 932afa9f1..8eb892ea6 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -186,8 +186,10 @@ export function computeAgentContext(
   let recorded = 0;
   for (const r of rows) {
     if (r.context === undefined) continue;
+    const entries = Object.entries(r.context.byAgent);
+    if (entries.length === 0) continue;
     recorded++;
-    for (const [agent, a] of Object.entries(r.context.byAgent)) {
+    for (const [agent, a] of entries) {
       const e = (by[agent] ??= { agent, subagents: 0, runs: 0, peak: 0, overCap: 0 });
       e.subagents += a.runs;
       e.runs++;
@@ -203,6 +205,63 @@ export function computeAgentContext(
   };
 }
 
+/** Per-run compaction recommendation counts and the mid-step hook decision flag. */
+export interface CompactionAdviceReport {
+  /** Outcome rows carrying compaction-advice counts (`recommend-once` hosts). */
+  runs: number;
+  advised: number;
+  unadvised: number;
+  unreadable: number;
+  /** Runs in the recent window (up to the newest 20 `recommend-once` runs). */
+  recentRuns: number;
+  recentAdvised: number;
+  recentUnadvised: number;
+  /** True when strictly more than 1 in 5 crossing chats went unadvised over the newest 20 runs. */
+  midStepDecisionNeeded: boolean;
+}
+
+const COMPACTION_RECENT_WINDOW = 20;
+
+/**
+ * Sums advised, unadvised, and unreadable compaction counts across outcome rows and flags
+ * `midStepDecisionNeeded` when strictly more than 1 in 5 window-crossing chats went unadvised
+ * across the newest 20 `recommend-once` runs (ordered by `ts`).
+ */
+export function computeCompactionAdvice(rows: OutcomeRow[]): CompactionAdviceReport {
+  const counted = rows.filter(
+    (r) =>
+      r.context !== undefined &&
+      (typeof r.context.windowCrossedAdvised === "number" ||
+        typeof r.context.windowCrossedUnadvised === "number" ||
+        typeof r.context.sizeUnreadable === "number"),
+  );
+  let advised = 0;
+  let unadvised = 0;
+  let unreadable = 0;
+  for (const r of counted) {
+    advised += r.context?.windowCrossedAdvised ?? 0;
+    unadvised += r.context?.windowCrossedUnadvised ?? 0;
+    unreadable += r.context?.sizeUnreadable ?? 0;
+  }
+  const recent = [...counted].sort((a, b) => a.ts - b.ts).slice(-COMPACTION_RECENT_WINDOW);
+  let recentAdvised = 0;
+  let recentUnadvised = 0;
+  for (const r of recent) {
+    recentAdvised += r.context?.windowCrossedAdvised ?? 0;
+    recentUnadvised += r.context?.windowCrossedUnadvised ?? 0;
+  }
+  return {
+    runs: counted.length,
+    advised,
+    unadvised,
+    unreadable,
+    recentRuns: recent.length,
+    recentAdvised,
+    recentUnadvised,
+    midStepDecisionNeeded: recentUnadvised * 5 > recentAdvised + recentUnadvised,
+  };
+}
+
 // ---------------------------------------------------------------------------
 // Size↔outcome regression
 //
@@ -687,6 +746,7 @@ export interface RunFigures {
   versionCompliance: VersionComplianceEntry[];
   challengeGate: ChallengeGateCounts;
   agentContext: AgentContextReport;
+  compactionAdvice: CompactionAdviceReport;
   compactionRereads: CompactionRereadStats;
   /** Host, model and effort per run; empty when no outcome row carries `models`. */
   hosts: RunHost[];
@@ -707,6 +767,7 @@ export function computeRunFigures(
     versionCompliance: computeVersionCompliance(complianceRows),
     challengeGate: computeChallengeGate(outcomeRows),
     agentContext: computeAgentContext(outcomeRows),
+    compactionAdvice: computeCompactionAdvice(outcomeRows),
     compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
     hosts: computeRunHosts(outcomeRows),
   };
@@ -763,6 +824,12 @@ function runFigureLines(label: string, f: RunFigures): string[] {
   lines.push(
     `[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`,
   );
+  const { compactionAdvice } = f;
+  if (compactionAdvice.runs > 0) {
+    lines.push(
+      `${p} Compaction recommendations: runs=${compactionAdvice.runs} | advised=${compactionAdvice.advised} | unadvised=${compactionAdvice.unadvised} | unreadable=${compactionAdvice.unreadable}${compactionAdvice.midStepDecisionNeeded ? " | mid-step hook decision needed" : ""}`,
+    );
+  }
   return lines;
 }
 
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index f2103ad90..f37832b64 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -323,4 +323,69 @@ describe("bkit stats", () => {
     expect(md.startsWith("# bkit stats\n\n> [!CAUTION]\n> **Purpose:** ")).toBe(true);
     expect(md).toContain("> - Generated — do not edit. `bkit stats` rewrites this file.");
   });
+
+  it("renderStatsMarkdown prints advised, unadvised, and unreadable compaction counts together and omits section when runs is zero", () => {
+    const emptyFile = path.join(root, ".bkit", "stats-empty.jsonl");
+    fs.writeFileSync(
+      emptyFile,
+      row(1_700_000_000_001, "outcome", {
+        run: { parentSha: "a".repeat(40) },
+        context: { host: "claude-code", byAgent: { planner: { peak: 50_000, runs: 1 } } },
+      }) + "\n",
+    );
+    const mdEmpty = renderStatsMarkdown(runAnalysis([emptyFile]), "bkit stats", "header");
+    expect(mdEmpty).not.toContain("### Compaction recommendations");
+
+    const adviceFile = path.join(root, ".bkit", "stats-advice.jsonl");
+    fs.writeFileSync(
+      adviceFile,
+      [
+        row(1_700_000_000_002, "outcome", {
+          run: { parentSha: "b".repeat(40) },
+          context: {
+            host: "antigravity",
+            byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+            windowCrossedAdvised: 2,
+            windowCrossedUnadvised: 0,
+            sizeUnreadable: 1,
+          },
+        }),
+        row(1_700_000_000_003, "outcome", {
+          run: { parentSha: "c".repeat(40) },
+          context: {
+            host: "opencode",
+            byAgent: {},
+            windowCrossedAdvised: 1,
+            windowCrossedUnadvised: 0,
+            sizeUnreadable: 2,
+          },
+        }),
+      ].join("\n") + "\n",
+    );
+    const mdAdvice = renderStatsMarkdown(runAnalysis([adviceFile]), "bkit stats", "header");
+    expect(mdAdvice).toContain("### Compaction recommendations");
+    expect(mdAdvice).toContain("| Runs | Advised | Unadvised | Unreadable |");
+    expect(mdAdvice).toContain("| 2 | 3 | 0 | 3 |");
+  });
+
+  it("renderStatsMarkdown prints the mid-step decision flag when more than 1 in 5 crossing chats went unadvised", () => {
+    const flagFile = path.join(root, ".bkit", "stats-flag.jsonl");
+    fs.writeFileSync(
+      flagFile,
+      row(1_700_000_000_004, "outcome", {
+        run: { parentSha: "d".repeat(40) },
+        context: {
+          host: "antigravity",
+          byAgent: { orchestrator: { peak: 360_000, runs: 3 } },
+          windowCrossedAdvised: 1,
+          windowCrossedUnadvised: 2,
+          sizeUnreadable: 0,
+        },
+      }) + "\n",
+    );
+    const md = renderStatsMarkdown(runAnalysis([flagFile]), "bkit stats", "header");
+    expect(md).toContain("### Compaction recommendations");
+    expect(md).toContain("| 1 | 1 | 2 | 0 |");
+    expect(md).toMatch(/mid-step/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 2b10a48af..20d695d68 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -178,7 +178,30 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
-  const { compactionRereads } = f;
+  const { compactionRereads, compactionAdvice } = f;
+  if (compactionAdvice.runs > 0) {
+    out.push("### Compaction recommendations", "");
+    out.push(
+      ...table(
+        ["Runs", "Advised", "Unadvised", "Unreadable"],
+        [
+          [
+            compactionAdvice.runs,
+            compactionAdvice.advised,
+            compactionAdvice.unadvised,
+            compactionAdvice.unreadable,
+          ],
+        ],
+      ),
+    );
+    if (compactionAdvice.midStepDecisionNeeded) {
+      const crossing = compactionAdvice.recentAdvised + compactionAdvice.recentUnadvised;
+      out.push(
+        `Mid-step hook decision flag: ${compactionAdvice.recentUnadvised} of ${crossing} window-crossing chats went unadvised across the last ${compactionAdvice.recentRuns} recommend-once runs (more than 1 in 5). Revisit the deferred mid-step hook decision.`,
+        "",
+      );
+    }
+  }
   out.push("### Post-compaction rules re-reads", "");
   if (compactionRereads.rate === null) {
     out.push("No compactions recorded (0/0, n/a).", "");
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 2ae3decf0..75c48cf12 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -1379,6 +1379,306 @@ describe("agentContextBlock", () => {
     );
     expect(block).toBeUndefined();
   });
+
+  const opencodeDbFile = (
+    sessions: Array<{
+      id: string;
+      messages: Array<{
+        id: string;
+        seq: number;
+        time: number;
+        input: number;
+        cacheRead: number;
+        cacheWrite?: number;
+      }>;
+    }>,
+  ) => {
+    const dir = tmp();
+    const dbPath = path.join(dir, "opencode.db");
+    const db = new DatabaseSync(dbPath);
+    db.exec(`create table session_v2 (id text primary key, project_id text, parent_id text, directory text, title text,
+      version text, agent text, time_created integer, time_updated integer, time_idle integer, idle_outcome text);
+      create table session_message (id text primary key, session_id text, type text, seq integer, time_created integer,
+      time_updated integer, data text)`);
+    const insSession = db.prepare(
+      "insert into session_v2 values (?, 'p', null, '/tmp/repo', 't', '2.1.2', 'build', ?, ?, ?, 'succeeded')",
+    );
+    const insMsg = db.prepare("insert into session_message values (?, ?, 'assistant', ?, ?, ?, ?)");
+    for (const s of sessions) {
+      insSession.run(s.id, T0, T0 + 10_000, T0 + 10_000);
+      for (const m of s.messages) {
+        insMsg.run(
+          m.id,
+          s.id,
+          m.seq,
+          m.time,
+          m.time,
+          JSON.stringify({
+            id: m.id,
+            agent: "build",
+            model: { id: "anthropic/claude-opus-5.5", providerID: "openrouter", variant: "high" },
+            tokens: {
+              input: m.input,
+              output: 50,
+              reasoning: 0,
+              cache: { read: m.cacheRead, write: m.cacheWrite ?? 0 },
+            },
+            content: [],
+          }),
+        );
+      }
+    }
+    db.close();
+    return dbPath;
+  };
+
+  it("agentContextBlock reads opencode session peaks using input plus cacheRead only and counts advised, unadvised, and unreadable per chat fingerprint", () => {
+    const advisedId = "ses_advised_1";
+    const unadvisedId = "ses_unadvised_2";
+    const unreadableId = "ses_unreadable_3";
+    const dbPath = opencodeDbFile([
+      {
+        id: advisedId,
+        messages: [
+          {
+            id: "m1",
+            seq: 1,
+            time: T0 + 1000,
+            input: 200_000,
+            cacheRead: 120_000,
+            cacheWrite: 90_000,
+          },
+        ],
+      },
+      {
+        id: unadvisedId,
+        messages: [
+          {
+            id: "m2",
+            seq: 1,
+            time: T0 + 2000,
+            input: 250_000,
+            cacheRead: 60_000,
+            cacheWrite: 50_000,
+          },
+        ],
+      },
+    ]);
+    const rows = [
+      {
+        at: iso(T0 + 1500),
+        workflow: "build",
+        type: "compaction-advice",
+        step: "build-plan-tasks",
+        platform: "opencode",
+        session: chatFingerprint("opencode", advisedId),
+        result: "advised",
+        size: 320_000,
+        window: 300_000,
+        posted: true,
+      },
+      {
+        at: iso(T0 + 2500),
+        workflow: "build",
+        type: "compaction-advice",
+        step: "build-plan-tasks",
+        platform: "opencode",
+        session: chatFingerprint("opencode", unreadableId),
+        result: "unreadable",
+        reason: "missing",
+      },
+    ];
+
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      { opencodeSessionId: advisedId, opencodeDb: dbPath },
+      [
+        chatFingerprint("opencode", advisedId),
+        chatFingerprint("opencode", unadvisedId),
+        chatFingerprint("opencode", unreadableId),
+      ],
+      undefined,
+      ["opencode"],
+      { rows, window: 300_000, overrideSet: false },
+    );
+
+    expect(block).toEqual({
+      host: "opencode",
+      byAgent: { orchestrator: { peak: 320_000, runs: 2 } },
+      windowCrossedAdvised: 1,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 1,
+    });
+  });
+
+  it("agentContextBlock evaluates per-fingerprint peaks across multiple antigravity chats and dual-counts a recovered unreadable chat", () => {
+    const CHAT_A = "aaaa1111-1111-2222-3333-444455556666";
+    const CHAT_B = "bbbb2222-1111-2222-3333-444455556666";
+    const dir = antigravityDir([
+      { id: CHAT_A, lines: [plannerTurn(T0 + 1000, 300_000, 50_000)] },
+      { id: CHAT_B, lines: [plannerTurn(T0 + 2000, 260_000, 50_000)] },
+    ]);
+    const rows = [
+      {
+        at: iso(T0 + 500),
+        workflow: "build",
+        type: "compaction-advice",
+        step: "build-plan-tests",
+        platform: "antigravity",
+        session: chatFingerprint("antigravity", CHAT_A),
+        result: "unreadable",
+        reason: "no-tokens",
+      },
+      {
+        at: iso(T0 + 1500),
+        workflow: "build",
+        type: "compaction-advice",
+        step: "build-plan-tasks",
+        platform: "antigravity",
+        session: chatFingerprint("antigravity", CHAT_A),
+        result: "advised",
+        size: 350_000,
+        window: 300_000,
+        posted: true,
+      },
+    ];
+
+    const block = agentContextBlock(
+      T0,
+      T0 + 60_000,
+      antigravitySrc(CHAT_A, dir),
+      [chatFingerprint("antigravity", CHAT_A), chatFingerprint("antigravity", CHAT_B)],
+      undefined,
+      ["antigravity"],
+      { rows, window: 300_000, overrideSet: false },
+    );
+
+    expect(block).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 350_000, runs: 2 } },
+      windowCrossedAdvised: 1,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 1,
+    });
+  });
+
+  it("agentContextBlock emits context with sizeUnreadable on unreadable or tokenless recommend-once chats while preserving cross-host fallback", () => {
+    const TOKENLESS = "cccc3333-1111-2222-3333-444455556666";
+    const MISSING_AGY = "dddd4444-1111-2222-3333-444455556666";
+    const CLAUDE_CHAT = "eeee5555-1111-2222-3333-444455556666";
+
+    const tokenlessDir = antigravityDir([
+      {
+        id: TOKENLESS,
+        lines: [JSON.stringify({ type: "PLANNER_RESPONSE", created_at: iso(T0 + 1000) })],
+      },
+    ]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        antigravitySrc(TOKENLESS, tokenlessDir),
+        [chatFingerprint("antigravity", TOKENLESS)],
+        undefined,
+        ["antigravity"],
+        { rows: [], window: 300_000, overrideSet: false },
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: {},
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 1,
+    });
+
+    const emptyAgy = antigravityDir([]);
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        antigravitySrc(MISSING_AGY, emptyAgy),
+        [chatFingerprint("antigravity", MISSING_AGY)],
+        undefined,
+        ["antigravity"],
+        { rows: [], window: 300_000, overrideSet: false },
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: {},
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 0,
+      sizeUnreadable: 1,
+    });
+
+    const populatedClaude = claudeDir([]);
+    const claudeSub = path.join(populatedClaude, "projects", "-tmp-repo", CLAUDE_CHAT, "subagents");
+    fs.mkdirSync(claudeSub, { recursive: true });
+    fs.writeFileSync(
+      path.join(claudeSub, "agent-fallback.jsonl"),
+      turn(T0 + 1500, "m1", 100, 200, 4000) + "\n",
+    );
+    fs.writeFileSync(
+      path.join(claudeSub, "agent-fallback.meta.json"),
+      JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
+    );
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        {
+          sessionId: undefined,
+          claudeDir: populatedClaude,
+          conversationId: MISSING_AGY,
+          appDataDir: emptyAgy,
+        },
+        [chatFingerprint("claude-code", CLAUDE_CHAT)],
+        undefined,
+        ["antigravity", "claude-code"],
+        { rows: [], window: 300_000, overrideSet: false },
+      ),
+    ).toEqual({
+      host: "claude-code",
+      byAgent: { "bkit-build-plan-tasks": { peak: 4300, runs: 1 } },
+    });
+  });
+
+  it("agentContextBlock emits recommend-once counts when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset and omits them when set", () => {
+    const dir = antigravityDir([{ id: SID, lines: [plannerTurn(T0 + 1000, 300_000, 50_000)] }]);
+
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        antigravitySrc(SID, dir),
+        [chatFingerprint("antigravity", SID)],
+        undefined,
+        ["antigravity"],
+        { rows: [], window: 300_000, overrideSet: false },
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+      windowCrossedAdvised: 0,
+      windowCrossedUnadvised: 1,
+      sizeUnreadable: 0,
+    });
+
+    expect(
+      agentContextBlock(
+        T0,
+        T0 + 60_000,
+        { ...antigravitySrc(SID, dir), overrideSet: true },
+        [chatFingerprint("antigravity", SID)],
+        undefined,
+        ["antigravity"],
+        { rows: [], window: 300_000, overrideSet: true },
+      ),
+    ).toEqual({
+      host: "antigravity",
+      byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+    });
+  });
 });
 
 describe("claudeTranscripts", () => {
@@ -1420,6 +1720,48 @@ describe("contextSource", () => {
       conversationId: undefined,
     });
   });
+
+  it("contextSource populates opencodeSessionId only for opencode hostChat and sets overrideSet only when override env is non-empty", () => {
+    expect(
+      contextSource({ OPENCODE_SESSION_ID: "ses_1" }, { platform: "opencode", id: "ses_1" }),
+    ).toEqual({
+      sessionId: undefined,
+      conversationId: undefined,
+      opencodeSessionId: "ses_1",
+    });
+
+    // Inherited OPENCODE_SESSION_ID under another host must not leak into opencodeSessionId.
+    expect(
+      contextSource(
+        { CLAUDE_CODE_SESSION_ID: "cl", OPENCODE_SESSION_ID: "ses_inherited" },
+        { platform: "claude-code", id: "cl" },
+      ),
+    ).toEqual({
+      sessionId: "cl",
+      conversationId: undefined,
+    });
+
+    expect(
+      contextSource(
+        { ANTIGRAVITY_CONVERSATION_ID: "ag", AGY_CLI_AUTO_COMPACT_OVERRIDE: "350000" },
+        { platform: "antigravity", id: "ag" },
+      ),
+    ).toEqual({
+      sessionId: undefined,
+      conversationId: "ag",
+      overrideSet: true,
+    });
+
+    expect(
+      contextSource(
+        { ANTIGRAVITY_CONVERSATION_ID: "ag", AGY_CLI_AUTO_COMPACT_OVERRIDE: "   " },
+        { platform: "antigravity", id: "ag" },
+      ),
+    ).toEqual({
+      sessionId: undefined,
+      conversationId: "ag",
+    });
+  });
 });
 
 describe("antigravityTranscripts", () => {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index c72906f8c..b8dc20239 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -8,7 +8,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
 
-import type { StatusEvent } from "../../ledgers/status.js";
+import { COMPACTION_ADVICE_ROW, type StatusEvent } from "../../ledgers/status.js";
 import {
   foldFrom,
   type BuildBlock,
@@ -41,6 +41,7 @@ import {
 } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
+import { compactionStateFor } from "./compaction-advice.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { readTestFirst } from "./tests.js";
@@ -344,20 +345,40 @@ export function antigravityTranscripts(env: NodeJS.ProcessEnv): AntigravityTrans
     : { conversationId: env.ANTIGRAVITY_CONVERSATION_ID };
 }
 
+/** Where OpenCode keeps the SQLite store of the sessions that ran a workflow. */
+export interface OpencodeTranscripts {
+  /** The running OpenCode session's id; omitted outside OpenCode. */
+  opencodeSessionId?: string;
+  /** Optional path override for OpenCode's SQLite database (tests). */
+  opencodeDb?: string;
+}
+
+export type ContextSource = Partial<ClaudeTranscripts> &
+  Partial<AntigravityTranscripts> &
+  OpencodeTranscripts & {
+    /** Present and true only when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty. */
+    overrideSet?: boolean;
+  };
+
 /**
  * The transcripts the close reads for context peaks: the closing chat's id goes to
- * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code or Antigravity 2.0, so a
- * chat-id variable inherited from an outer host's shell names no closing chat.
+ * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Antigravity 2.0, or
+ * OpenCode, so a chat-id variable inherited from an outer host's shell names no closing chat.
  */
 export function contextSource(
   env: NodeJS.ProcessEnv,
   chat: { platform: string; id?: string },
-): Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts> {
+): ContextSource {
   const { appDataDir } = antigravityTranscripts(env);
+  const overrideSet = Boolean(env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
   return {
     sessionId: chat.platform === "claude-code" ? chat.id : undefined,
     conversationId: chat.platform === "antigravity" ? chat.id : undefined,
+    ...(chat.platform === "opencode" && chat.id !== undefined
+      ? { opencodeSessionId: chat.id }
+      : {}),
     ...(appDataDir === undefined ? {} : { appDataDir }),
+    ...(overrideSet ? { overrideSet: true } : {}),
   };
 }
 
@@ -572,42 +593,97 @@ export function runHosts(rows: Row[]): Platform[] {
   return PLATFORMS.filter((p) => named.includes(p));
 }
 
-/** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
+interface RunCalls {
+  calls: Array<[number, number]>;
+  tokenless: number;
+}
+
+/**
+ * The run's model calls of one chat's records: `[ms, context]` each.
+ * Skips `model-call` records with `tokens: null` (counting them in `tokenless` so `no-tokens`
+ * chats classify as `sizeUnreadable` instead of `peak: 0`). Computes `input + cacheRead` for
+ * `antigravity` and `opencode` (matching live readers) and `input + cacheWrite + cacheRead` for
+ * `claude-code`.
+ */
 function callsInRun(
   records: readonly ChatRecord[],
   startMs: number,
   endMs: number,
-): Array<[number, number]> {
-  const out: Array<[number, number]> = [];
+  host: ContextHost,
+): RunCalls {
+  const calls: Array<[number, number]> = [];
+  let tokenless = 0;
   for (const r of records) {
     if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs) continue;
     const t = r.tokens;
-    out.push([r.time, (t?.input ?? 0) + (t?.cacheWrite ?? 0) + (t?.cacheRead ?? 0)]);
+    if (t === null) {
+      tokenless++;
+      continue;
+    }
+    const size =
+      host === "claude-code"
+        ? (t.input ?? 0) + (t.cacheWrite ?? 0) + (t.cacheRead ?? 0)
+        : (t.input ?? 0) + (t.cacheRead ?? 0);
+    calls.push([r.time, size]);
   }
-  return out;
+  return { calls, tokenless };
+}
+
+type ContextHost = "claude-code" | "antigravity" | "opencode";
+
+export interface CompactionContextOptions {
+  rows: readonly Row[];
+  window: number;
+  overrideSet?: boolean;
 }
 
-type ContextHost = "claude-code" | "antigravity";
+/**
+ * Returns every `compaction-advice` `advised` row with `posted === false` that has no later
+ * `delivered` (or `posted === true`) row for the same chat fingerprint.
+ */
+export function undeliveredCompactionAdvice(
+  rows: readonly Row[],
+): Array<{ step: string; session: string }> {
+  const unclosed = new Map<string, string>();
+  for (const r of rows as readonly Record<string, unknown>[]) {
+    if (r.type !== COMPACTION_ADVICE_ROW || typeof r.session !== "string") continue;
+    if (r.result === "advised") {
+      if (r.posted === false) {
+        unclosed.set(r.session, typeof r.step === "string" ? r.step : "unknown");
+      } else if (r.posted === true) {
+        unclosed.delete(r.session);
+      }
+    } else if (r.result === "delivered") {
+      unclosed.delete(r.session);
+    }
+  }
+  return [...unclosed.entries()].map(([session, step]) => ({ step, session }));
+}
 
 /** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
 function hostContextBlock(
   host: ContextHost,
   startMs: number,
   endMs: number,
-  dir: string | undefined,
+  src: ContextSource,
   chatId: string | null,
   wanted: ReadonlySet<string>,
   log: ((m: string) => void) | undefined,
+  compaction: CompactionContextOptions | undefined,
 ): ContextBlock | undefined {
   let entries: ChatEntry[] = [];
   try {
     entries = listChatsSync(os.homedir(), {
       platforms: [host],
-      ...(dir === undefined
-        ? {}
-        : host === "claude-code"
-          ? { claudeDir: dir }
-          : { antigravityDir: dir }),
+      ...(host === "claude-code" && src.claudeDir !== undefined
+        ? { claudeDir: src.claudeDir }
+        : {}),
+      ...(host === "antigravity" && src.appDataDir !== undefined
+        ? { antigravityDir: src.appDataDir }
+        : {}),
+      ...(host === "opencode" && src.opencodeDb !== undefined
+        ? { opencodeDb: src.opencodeDb }
+        : {}),
       run: {
         sessions: [...wanted],
         start: startMs,
@@ -618,7 +694,11 @@ function hostContextBlock(
     log?.(`[bkit-telemetry] ${host} chats not listed: ${(err as Error).message}`);
   }
   const byAgent: ContextBlock["byAgent"] = {};
+  const peakBySession = new Map<string, number>();
+  const entrySessions = new Set<string>();
   for (const entry of entries) {
+    const fp = chatFingerprint(host, entry.id);
+    entrySessions.add(fp);
     let chat: ChatContents;
     try {
       chat = readChatSync(entry);
@@ -631,30 +711,82 @@ function hostContextBlock(
         ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
         : [{ agent: "orchestrator", records: chat.main }];
     for (const part of parts) {
-      const inRun = callsInRun(part.records, startMs, endMs);
-      if (inRun.length === 0) continue;
+      const inRun = callsInRun(part.records, startMs, endMs, host);
+      if (inRun.calls.length === 0) continue;
+      const peak = Math.max(...inRun.calls.map(([, c]) => c));
       const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
       a.runs++;
-      a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
+      a.peak = Math.max(a.peak, peak);
+      if (host !== "claude-code") {
+        peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
+      }
     }
   }
-  return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
+
+  const overrideSet = compaction?.overrideSet ?? src.overrideSet ?? false;
+  const recommendOnce =
+    compaction !== undefined && compactionStateFor(host, overrideSet) === "recommend-once";
+  if (!recommendOnce) {
+    return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
+  }
+
+  const advisedSessions = new Set<string>();
+  const unreadableRowSessions = new Set<string>();
+  const knownSessions = new Set<string>(entrySessions);
+  if (chatId !== null) knownSessions.add(chatFingerprint(host, chatId));
+  for (const r of compaction.rows as readonly Record<string, unknown>[]) {
+    if (typeof r.session !== "string" || r.platform !== host) continue;
+    if (r.type === "session") {
+      knownSessions.add(r.session);
+    } else if (r.type === COMPACTION_ADVICE_ROW) {
+      knownSessions.add(r.session);
+      if (r.result === "advised") advisedSessions.add(r.session);
+      else if (r.result === "unreadable") unreadableRowSessions.add(r.session);
+    }
+  }
+
+  if (knownSessions.size === 0 && Object.keys(byAgent).length === 0) return undefined;
+
+  let windowCrossedAdvised = 0;
+  let windowCrossedUnadvised = 0;
+  let sizeUnreadable = 0;
+  for (const fp of knownSessions) {
+    const advised = advisedSessions.has(fp);
+    const hadUnreadableRow = unreadableRowSessions.has(fp);
+    const peak = peakBySession.get(fp);
+    if (advised) {
+      windowCrossedAdvised++;
+      if (hadUnreadableRow) sizeUnreadable++;
+    } else if (peak !== undefined) {
+      if (hadUnreadableRow) sizeUnreadable++;
+      if (peak >= compaction.window) windowCrossedUnadvised++;
+    } else {
+      sizeUnreadable++;
+    }
+  }
+
+  return {
+    host,
+    byAgent,
+    windowCrossedAdvised,
+    windowCrossedUnadvised,
+    sizeUnreadable,
+  };
 }
 
 /**
  * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
  * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
  *   one); context = input + cache-write + cache-read tokens.
- * - Antigravity 2.0: each linked conversation's model calls under `byAgent.orchestrator`;
- *   context = input + cache-read tokens.
+ * - Antigravity 2.0 and OpenCode: each linked conversation's model calls under
+ *   `byAgent.orchestrator`; context = input + cache-read tokens.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
- * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
- * folder or transcript that cannot be read counts as absent, and `log` reports a listing or
- * reading error.
- *
- * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
- * it reads for context peaks.
+ * no chat is known, no transcript is found or no model call fell in the run (except on
+ * `recommend-once` hosts when `compaction` is supplied and chats were unreadable, where an
+ * empty-`byAgent` block with `sizeUnreadable` is emitted if no fallback host has readable calls).
+ * Never throws: a folder or transcript that cannot be read counts as absent, and `log` reports a
+ * listing or reading error.
  *
  * A host other than the closing chat's is opened only when `hosts` (the hosts the run's `session`
  * rows name, `runHosts`) names it, or when `hosts` is absent or empty; so a Claude Code-only run
@@ -663,42 +795,57 @@ function hostContextBlock(
 export function agentContextBlock(
   startMs: number,
   endMs: number,
-  src: Partial<ClaudeTranscripts> & Partial<AntigravityTranscripts>,
+  src: ContextSource,
   chats: readonly string[] = [],
   log?: (m: string) => void,
   hosts: readonly string[] = [],
+  compaction?: CompactionContextOptions,
 ): ContextBlock | undefined {
   const wanted = new Set(chats);
   const named = (host: ContextHost) => hosts.length === 0 || hosts.includes(host);
   const block = (host: ContextHost, chatId: string | null) =>
-    hostContextBlock(
-      host,
-      startMs,
-      endMs,
-      host === "claude-code" ? src.claudeDir : src.appDataDir,
-      chatId,
-      wanted,
-      log,
-    );
+    hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
+  const hasAgents = (b: ContextBlock | undefined): b is ContextBlock =>
+    b !== undefined && Object.keys(b.byAgent).length > 0;
+  const pickWithFallback = (
+    primaryHost: ContextHost,
+    primaryId: string,
+    fallbacks: readonly ContextHost[],
+  ): ContextBlock | undefined => {
+    const primary = block(primaryHost, primaryId);
+    if (hasAgents(primary)) return primary;
+    if (wanted.size > 0) {
+      for (const fb of fallbacks) {
+        if (!named(fb)) continue;
+        const candidate = block(fb, null);
+        if (hasAgents(candidate)) return candidate;
+      }
+    }
+    return primary;
+  };
   if (src.sessionId !== undefined && src.sessionId !== "") {
     if (!SESSION_ID.test(src.sessionId)) return undefined;
-    return (
-      block("claude-code", src.sessionId) ??
-      (wanted.size > 0 && named("antigravity") ? block("antigravity", null) : undefined)
-    );
+    return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode"]);
   }
   if (src.conversationId !== undefined && src.conversationId !== "") {
     if (!SESSION_ID.test(src.conversationId)) return undefined;
-    return (
-      block("antigravity", src.conversationId) ??
-      (wanted.size > 0 && named("claude-code") ? block("claude-code", null) : undefined)
-    );
+    return pickWithFallback("antigravity", src.conversationId, ["claude-code", "opencode"]);
+  }
+  if (src.opencodeSessionId !== undefined && src.opencodeSessionId !== "") {
+    if (!SESSION_ID.test(src.opencodeSessionId)) return undefined;
+    return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
   }
   if (wanted.size === 0) return undefined;
-  return (
-    (named("claude-code") ? block("claude-code", null) : undefined) ??
-    (named("antigravity") ? block("antigravity", null) : undefined)
-  );
+  let fallbackUnreadable: ContextBlock | undefined;
+  for (const host of ["claude-code", "antigravity", "opencode"] as const) {
+    if (!named(host)) continue;
+    const candidate = block(host, null);
+    if (hasAgents(candidate)) return candidate;
+    if (candidate !== undefined && fallbackUnreadable === undefined) {
+      fallbackUnreadable = candidate;
+    }
+  }
+  return fallbackUnreadable;
 }
 
 /** What `modelsBlock` reads the run's hosts, models and efforts from. */
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dde53fe90..3fe500c81 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2202,6 +2202,9 @@ describe("bkit workflows close", () => {
       expect(outcome?.context).toEqual({
         host: "antigravity",
         byAgent: { orchestrator: { peak: 250, runs: 1 } },
+        windowCrossedAdvised: 0,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 0,
       });
       expect(validate(outcome)).toEqual({ ok: true });
       expect(rows(statusOf(cwd)).filter((x) => x.type === "session")).toEqual([
@@ -2236,10 +2239,165 @@ describe("bkit workflows close", () => {
       const outcome = writtenOutcome(cwd);
       expect(outcome).toBeDefined();
       expect(validate(outcome)).toEqual({ ok: true });
-      expect(outcome).not.toHaveProperty("context");
+      expect(outcome?.context).toEqual({
+        host: "antigravity",
+        byAgent: {},
+        windowCrossedAdvised: 0,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 1,
+      });
       // One close, one `workflow-done` row.
       expect(rows(statusOf(cwd)).filter((x) => x.type === "workflow-done")).toHaveLength(1);
     });
+
+    it("closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr", async () => {
+      const appDataDir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
+      );
+      dirs.push(appDataDir);
+      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
+      const cwd = repo();
+      const started = await run(cwd, wf("start", "build"));
+      expect(started.code).toBe(0);
+      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
+      fs.mkdirSync(logDir, { recursive: true });
+      fs.writeFileSync(
+        path.join(logDir, "transcript.jsonl"),
+        jsonl([
+          {
+            type: "PLANNER_RESPONSE",
+            created_at: started.json.row.at,
+            input_tokens: 300_000,
+            cache_read_tokens: 50_000,
+            output_tokens: 100,
+          },
+        ]),
+      );
+      const fp = chatFingerprint("antigravity", SID);
+      fs.appendFileSync(
+        statusOf(cwd),
+        `${JSON.stringify({
+          type: "compaction-advice",
+          workflow: "build",
+          at: started.json.row.at,
+          step: "build-plan-tasks",
+          platform: "antigravity",
+          session: fp,
+          result: "advised",
+          size: 350_000,
+          window: 300_000,
+          posted: false,
+        })}\n`,
+      );
+
+      const r = await run(cwd, wf("close", "build"));
+      expect(r.code, r.err).toBe(0);
+      const outcome = writtenOutcome(cwd);
+      expect(outcome?.context).toEqual({
+        host: "antigravity",
+        byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
+        windowCrossedAdvised: 1,
+        windowCrossedUnadvised: 0,
+        sizeUnreadable: 0,
+      });
+      expect(validate(outcome)).toEqual({ ok: true });
+      const undeliveredLines = r.err
+        .split("\n")
+        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
+      expect(undeliveredLines).toHaveLength(1);
+      expect(undeliveredLines[0]).toContain(fp);
+    });
+
+    it("closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row", async () => {
+      const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
+      const appDataDir = fs.realpathSync(
+        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
+      );
+      dirs.push(appDataDir);
+      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
+      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
+      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
+      const cwd = repo();
+      const started = await run(cwd, wf("start", "build"));
+      expect(started.code).toBe(0);
+      for (const [id, input] of [
+        [SID, 350_000],
+        [OTHER, 320_000],
+      ] as const) {
+        const logDir = path.join(appDataDir, "brain", id, ".system_generated", "logs");
+        fs.mkdirSync(logDir, { recursive: true });
+        fs.writeFileSync(
+          path.join(logDir, "transcript.jsonl"),
+          jsonl([
+            {
+              type: "PLANNER_RESPONSE",
+              created_at: started.json.row.at,
+              input_tokens: input,
+              cache_read_tokens: 0,
+              output_tokens: 50,
+            },
+          ]),
+        );
+      }
+      const fpDelivered = chatFingerprint("antigravity", SID);
+      const fpUnclosed = chatFingerprint("antigravity", OTHER);
+      fs.appendFileSync(
+        statusOf(cwd),
+        jsonl([
+          {
+            type: "session",
+            workflow: "build",
+            at: started.json.row.at,
+            platform: "antigravity",
+            session: fpUnclosed,
+          },
+          {
+            type: "compaction-advice",
+            workflow: "build",
+            at: started.json.row.at,
+            step: "build-plan-tests",
+            platform: "antigravity",
+            session: fpDelivered,
+            result: "advised",
+            size: 350_000,
+            window: 300_000,
+            posted: false,
+          },
+          {
+            type: "compaction-advice",
+            workflow: "build",
+            at: started.json.row.at,
+            step: "build-plan-tasks",
+            platform: "antigravity",
+            session: fpDelivered,
+            result: "delivered",
+          },
+          {
+            type: "compaction-advice",
+            workflow: "build",
+            at: started.json.row.at,
+            step: "build-plan-tasks",
+            platform: "antigravity",
+            session: fpUnclosed,
+            result: "advised",
+            size: 320_000,
+            window: 300_000,
+            posted: false,
+          },
+        ]),
+      );
+
+      const r = await run(cwd, wf("close", "build"));
+      expect(r.code, r.err).toBe(0);
+      const undeliveredLines = r.err
+        .split("\n")
+        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
+      expect(undeliveredLines).toHaveLength(1);
+      expect(undeliveredLines[0]).toContain(fpUnclosed);
+      expect(undeliveredLines[0]).not.toContain(fpDelivered);
+    });
   });
 
   describe("outcome.models", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index d081ec9df..a933f1d6c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -130,6 +130,7 @@ import {
   runStatusRows,
   stepsBlock,
   timeBlock,
+  undeliveredCompactionAdvice,
 } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS, type SummaryWorkflow } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
@@ -1610,17 +1611,26 @@ export function closeWorkflow(
           .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
   const home = os.homedir();
   const closingChat = hostChat(process.env, undefined, log);
+  const ctxSource = contextSource(process.env, closingChat);
   const context =
     startKnown === undefined
       ? undefined
       : agentContextBlock(
           startKnown,
           endMs,
-          contextSource(process.env, closingChat),
+          ctxSource,
           runChats(runRowsOf),
           log,
           runHosts(runRowsOf),
+          {
+            rows: runRowsOf,
+            window: readBkitConfig(where.tree).autoCompactWindow,
+            overrideSet: ctxSource.overrideSet ?? false,
+          },
         );
+  for (const u of undeliveredCompactionAdvice(runRowsOf)) {
+    log(`compaction advice: undelivered recommendation from step ${u.step} for chat ${u.session}`);
+  }
   const issue = issueIdOf(o.fid, "github");
   const models =
     startKnown === undefined
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 641ed3ec4..f3dec9359 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3659,3 +3659,86 @@ describe("decision rows: decided provenance", () => {
     expect(validate(decisionEvent("legacy", { by: subagent })).ok).toBe(true);
   });
 });
+
+describe("validate — outcome context host and compaction advice counts", () => {
+  it("validate accepts outcome context with opencode host and compaction advice counts, keeps legacy rows valid, and rejects unknown host", () => {
+    expect(
+      validate(
+        outcomeEvent({
+          ts: 6_301,
+          run: { parentSha: "sha-opencode-ok" },
+          context: {
+            host: "opencode",
+            byAgent: { orchestrator: { peak: 320_000, runs: 1 } },
+            windowCrossedAdvised: 1,
+            windowCrossedUnadvised: 0,
+            sizeUnreadable: 0,
+          },
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    expect(
+      validate(
+        outcomeEvent({
+          ts: 6_302,
+          run: { parentSha: "sha-antigravity-counts" },
+          context: {
+            host: "antigravity",
+            byAgent: {},
+            windowCrossedAdvised: 0,
+            windowCrossedUnadvised: 2,
+            sizeUnreadable: 1,
+          },
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    // Legacy rows without compaction advice counts remain valid.
+    expect(
+      validate(
+        outcomeEvent({
+          ts: 6_303,
+          run: { parentSha: "sha-legacy-ctx" },
+          context: {
+            host: "claude-code",
+            byAgent: { planner: { peak: 50_000, runs: 1 } },
+          },
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    for (const host of ["cursor", "codex", "unknown-host", ""]) {
+      const res = validate(
+        outcomeEvent({
+          ts: 6_304,
+          run: { parentSha: `sha-bad-host-${host}` },
+          context: { host, byAgent: {} },
+        }),
+      );
+      expect(res.ok, `host=${JSON.stringify(host)}`).toBe(false);
+    }
+  });
+
+  it("validate rejects negative or non-integer compaction advice counts on outcome context", () => {
+    const fields = ["windowCrossedAdvised", "windowCrossedUnadvised", "sizeUnreadable"] as const;
+    const badValues: unknown[] = [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, "1", null];
+
+    for (const field of fields) {
+      for (const value of badValues) {
+        const res = validate(
+          outcomeEvent({
+            ts: 6_305,
+            run: { parentSha: `sha-bad-${field}` },
+            context: {
+              host: "antigravity",
+              byAgent: {},
+              [field]: value,
+            },
+          }),
+        );
+        expect(res.ok, `${field}=${String(value)}`).toBe(false);
+      }
+    }
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 87ce6593b..ac4c069b6 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -629,18 +629,29 @@ export interface BuildBlock {
  */
 export const AGENT_CONTEXT_CAP = 160_000;
 
+/** Allowed `outcome.context.host` values. */
+export const CONTEXT_HOSTS: ReadonlySet<string> = new Set([
+  "claude-code",
+  "antigravity",
+  "opencode",
+]);
+
 /**
  * The run's subagents, per agent type: `runs` = subagents of that type with a model call in
  * the run, `peak` = the largest context (input + cache write + cache read tokens of one model
- * call) any of them reached in it. On Antigravity 2.0, `byAgent.orchestrator` records the
- * orchestrator conversation's peak `PLANNER_RESPONSE` context (`input_tokens + cache_read_tokens`).
- * `host` = where the counts came from.
+ * call) any of them reached in it. On Antigravity 2.0 and OpenCode, `byAgent.orchestrator`
+ * records the orchestrator conversation's peak context (`input + cacheRead`).
+ * `host` = where the counts came from. On `recommend-once` hosts, the three optional
+ * compaction-advice counts record distinct chats in the run.
  */
 export interface ContextBlock {
-  host: "claude-code" | "antigravity";
+  host: "claude-code" | "antigravity" | "opencode";
   byAgent: Record<string, { peak: number; runs: number }>;
   compactions?: number;
   compactionRulesRereads?: number;
+  windowCrossedAdvised?: number;
+  windowCrossedUnadvised?: number;
+  sizeUnreadable?: number;
 }
 
 /**
@@ -1946,8 +1957,17 @@ export function validate(event: unknown): ValidationResult {
     const context = e["context"];
     if (context !== undefined) {
       const byAgent = field(context, "byAgent");
-      if (!isObj(context) || typeof context["host"] !== "string" || !isObj(byAgent)) {
-        return { ok: false, reason: "outcome context needs host and a byAgent object" };
+      if (
+        !isObj(context) ||
+        typeof context["host"] !== "string" ||
+        !CONTEXT_HOSTS.has(context["host"]) ||
+        !isObj(byAgent)
+      ) {
+        return {
+          ok: false,
+          reason:
+            "outcome context needs host claude-code|antigravity|opencode and a byAgent object",
+        };
       }
       for (const [agent, a] of Object.entries(byAgent)) {
         if (typeof field(a, "peak") !== "number" || typeof field(a, "runs") !== "number") {
@@ -1959,6 +1979,19 @@ export function validate(event: unknown): ValidationResult {
       }
       const ctxCompProblem = compactionBoundsProblem("outcome.context", context);
       if (ctxCompProblem !== undefined) return { ok: false, reason: ctxCompProblem };
+      for (const countField of [
+        "windowCrossedAdvised",
+        "windowCrossedUnadvised",
+        "sizeUnreadable",
+      ] as const) {
+        const v = context[countField];
+        if (v !== undefined && !isNonNegInt(v)) {
+          return {
+            ok: false,
+            reason: `outcome.context.${countField} must be a non-negative integer`,
+          };
+        }
+      }
     }
     const models = e["models"];
     if (models !== undefined) {
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 6da6151f8..186b0109c 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity"\|"opencode", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number, windowCrossedAdvised?:number, windowCrossedUnadvised?:number, sizeUnreadable?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0 and OpenCode, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls) under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, or from OpenCode's `opencode.db` `session_message` rows, across the closing conversation and every conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; on `recommend-once` hosts (`antigravity` without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, `opencode`), `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` are non-negative integer per-chat-fingerprint counts for the run, and an unreadable-only run still emits `context` with `byAgent: {}`; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens and ignores empty `byAgent` runs in agent peak counts), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 2664d5359..458c7e17e 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -652,6 +652,28 @@ Configure one compaction threshold in `package.json` under `bkit.autoCompactWind
 
 **Floor:** keep the window well above the largest single tool result plus the recent turns kept after a summary. Claude ends an agent whose context refills to the limit within 3 turns of a summary, 3 times in a row (`Autocompact is thrashing`).
 
+### Per-surface compaction behaviour
+
+At `bkit steps finish`, bkit resolves the calling host surface (`hostChat` platform plus whether `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty) against its canonical host table. `bkit steps done` and `bkit steps gate` never check chat size. Export `BKIT_COMPACTION_ADVICE=off` to disable live advice without changing `bkit.autoCompactWindow`.
+
+<!-- prettier-ignore -->
+| Host surface | bkit action | Engine key | Size source | Compact command | Notes |
+| --- | --- | --- | --- | --- | --- |
+| Claude Code | `native` | `claude-code:false` | none (native setting) | `/compact` | Subagent frontmatter carries `autoCompactWindow`; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` beats settings and frontmatter. |
+| Codex | `native` | `codex:false` | none (native setting) | `/compact` | Configured via `.codex/config.toml` `model_auto_compact_token_limit`; Codex never compacts later than 90% of the model window. |
+| Antigravity App (2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Once per chat per run at `bkit steps finish`; `agy conversations compact` shrinks idle chats on disk only. |
+| Antigravity CLI (no override) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Set `AGY_CLI_AUTO_COMPACT_OVERRIDE` to switch to automatic threshold compaction. |
+| Antigravity CLI (`AGY_CLI_AUTO_COMPACT_OVERRIDE` set) | `native` | `antigravity:true` | none (native override) | `/compact` | Explicit override environment variable wins over live recommendations. |
+| Antigravity IDE (pre-2.0) | `recommend-once` | `antigravity:false` | `transcript.jsonl` tail (`PLANNER_RESPONSE` `input_tokens + cache_read_tokens`) | `/compact` | Unverified on pre-2.0 builds; falls back to `sizeUnreadable` if no readable transcript exists. |
+| Antigravity subagents and swarm workers | `limitation` | `unknown:false` | none (worker chats excluded) | none | Workers never run step verbs and only a human can run `/compact`. |
+| OpenCode | `recommend-once` | `opencode:false` | `opencode.db` `session_message` (`tokens.input + tokens.cache.read`) | `/compact` or `/summarize` | Live read reflects the latest completed assistant turn (one call behind during a tool call). |
+| Cursor (CLI and IDE) | `limitation` | `cursor:false` | none (no local token count) | `/summarize` | Local Cursor files hold no token counts and `stop` hook follow-ups reach the model as plain text; IDE path unverified. |
+| Unknown or undetected host | `limitation` | `unknown:false` | none | none | Unidentified host surfaces emit no recommendation and fail open. |
+
+**Nested shell inheritance:** When another host runs inside a shell started by Claude Code, `CLAUDE_CODE_SESSION_ID` may be inherited. bkit identifies the active host through its parent-process and hook walk (`hostChat`) and drops inherited session IDs from outer hosts.
+
+**Per-host verification notes:** Antigravity App, Antigravity CLI (with and without `AGY_CLI_AUTO_COMPACT_OVERRIDE`), OpenCode, Claude Code, Codex, and Cursor CLI have been verified against live host stores and transcripts; Antigravity IDE (pre-2.0) and Cursor IDE remain unverified and fail open cleanly.
+
 **Compression proxies:** bkit ships none (caveman, Headroom). On 456 real Claude transcripts they saved ~1-3% of token cost. Both keep the prompt cache intact, so each tool result is compressed once on arrival and reused, and tool results >= 2 KB are 27% of cost. Headroom's Kompress text model rewrote code (`=> void` → `void`). The method, the results and scripts to measure your own sessions are in the [comparison](https://github.com/cbartens/bkit/blob/main/tests/experiments/compression/reports/bkit-caveman-headroom-compression-proxy-comparison.md). bkit cuts reading instead, losslessly: § ReadGuard, plus `Code reads` / `Narrow text search first` in `.agents/rules.md`.
 
 ## MCP project scope
diff --git a/.bkit/version b/.bkit/version
index d8816ff23..779d2dd03 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,8 +207,8 @@
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "9f3e6a4f69f7b89e9ae0f2a01dec33585e246907d3007339253bf0a714c303b2",
-    ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
+    ".bkit/jsonl.md": "b2bd2e451bec7aa49f5737f56d51e2159f621614e12508e8d6e4fffdd83fd563",
+    ".bkit/providers.md": "5dc66a25e6418ac2e8aeeb1486142aa3dbba29129eb1cd9cbf018dc6d033566e",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "192de7bff583b95848949e7a3ba2371996d0db15ae5bb74b3953df0884d8e5d3",
diff --git a/DETAILS.md b/DETAILS.md
index 7923998d5..ac0d4c6fe 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,16 +349,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2514 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2523 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|582| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|493| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 44ceffafe..8cbfa2497 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -89,8 +89,11 @@ export function computeAgentContext(rows, cap = AGENT_CONTEXT_CAP) {
     for (const r of rows) {
         if (r.context === undefined)
             continue;
+        const entries = Object.entries(r.context.byAgent);
+        if (entries.length === 0)
+            continue;
         recorded++;
-        for (const [agent, a] of Object.entries(r.context.byAgent)) {
+        for (const [agent, a] of entries) {
             const e = (by[agent] ??= { agent, subagents: 0, runs: 0, peak: 0, overCap: 0 });
             e.subagents += a.runs;
             e.runs++;
@@ -106,6 +109,43 @@ export function computeAgentContext(rows, cap = AGENT_CONTEXT_CAP) {
         byAgent: Object.values(by).sort((a, b) => b.peak - a.peak || a.agent.localeCompare(b.agent)),
     };
 }
+const COMPACTION_RECENT_WINDOW = 20;
+/**
+ * Sums advised, unadvised, and unreadable compaction counts across outcome rows and flags
+ * `midStepDecisionNeeded` when strictly more than 1 in 5 window-crossing chats went unadvised
+ * across the newest 20 `recommend-once` runs (ordered by `ts`).
+ */
+export function computeCompactionAdvice(rows) {
+    const counted = rows.filter((r) => r.context !== undefined &&
+        (typeof r.context.windowCrossedAdvised === "number" ||
+            typeof r.context.windowCrossedUnadvised === "number" ||
+            typeof r.context.sizeUnreadable === "number"));
+    let advised = 0;
+    let unadvised = 0;
+    let unreadable = 0;
+    for (const r of counted) {
+        advised += r.context?.windowCrossedAdvised ?? 0;
+        unadvised += r.context?.windowCrossedUnadvised ?? 0;
+        unreadable += r.context?.sizeUnreadable ?? 0;
+    }
+    const recent = [...counted].sort((a, b) => a.ts - b.ts).slice(-COMPACTION_RECENT_WINDOW);
+    let recentAdvised = 0;
+    let recentUnadvised = 0;
+    for (const r of recent) {
+        recentAdvised += r.context?.windowCrossedAdvised ?? 0;
+        recentUnadvised += r.context?.windowCrossedUnadvised ?? 0;
+    }
+    return {
+        runs: counted.length,
+        advised,
+        unadvised,
+        unreadable,
+        recentRuns: recent.length,
+        recentAdvised,
+        recentUnadvised,
+        midStepDecisionNeeded: recentUnadvised * 5 > recentAdvised + recentUnadvised,
+    };
+}
 const SIZE_BUCKETS = [
     { label: "XS (0–49)", min: 0, max: 49 },
     { label: "S (50–199)", min: 50, max: 199 },
@@ -447,6 +487,7 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
         versionCompliance: computeVersionCompliance(complianceRows),
         challengeGate: computeChallengeGate(outcomeRows),
         agentContext: computeAgentContext(outcomeRows),
+        compactionAdvice: computeCompactionAdvice(outcomeRows),
         compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
         hosts: computeRunHosts(outcomeRows),
     };
@@ -482,6 +523,10 @@ function runFigureLines(label, f) {
     }
     const { compactions, rereads, rate } = f.compactionRereads;
     lines.push(`[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`);
+    const { compactionAdvice } = f;
+    if (compactionAdvice.runs > 0) {
+        lines.push(`${p} Compaction recommendations: runs=${compactionAdvice.runs} | advised=${compactionAdvice.advised} | unadvised=${compactionAdvice.unadvised} | unreadable=${compactionAdvice.unreadable}${compactionAdvice.midStepDecisionNeeded ? " | mid-step hook decision needed" : ""}`);
+    }
     return lines;
 }
 /**
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index b330b286c..b6319499b 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -114,7 +114,22 @@ function runFigureSections(f, source) {
             h.source,
         ])));
     }
-    const { compactionRereads } = f;
+    const { compactionRereads, compactionAdvice } = f;
+    if (compactionAdvice.runs > 0) {
+        out.push("### Compaction recommendations", "");
+        out.push(...table(["Runs", "Advised", "Unadvised", "Unreadable"], [
+            [
+                compactionAdvice.runs,
+                compactionAdvice.advised,
+                compactionAdvice.unadvised,
+                compactionAdvice.unreadable,
+            ],
+        ]));
+        if (compactionAdvice.midStepDecisionNeeded) {
+            const crossing = compactionAdvice.recentAdvised + compactionAdvice.recentUnadvised;
+            out.push(`Mid-step hook decision flag: ${compactionAdvice.recentUnadvised} of ${crossing} window-crossing chats went unadvised across the last ${compactionAdvice.recentRuns} recommend-once runs (more than 1 in 5). Revisit the deferred mid-step hook decision.`, "");
+        }
+    }
     out.push("### Post-compaction rules re-reads", "");
     if (compactionRereads.rate === null) {
         out.push("No compactions recorded (0/0, n/a).", "");
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 0f8514eef..8bbe8ecb1 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -6,6 +6,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
+import { COMPACTION_ADVICE_ROW } from "../../ledgers/status.js";
 import { foldFrom, MODEL_ENTRY_AGENT, MODEL_ENTRY_TEXT, } from "../../ledgers/telemetry.js";
 import { configuredModel } from "../../render/models.js";
 import { parseJson, readDirNames, statPath } from "../../shared/json.js";
@@ -13,6 +14,7 @@ import { getHooksRoot } from "../../shared/package-roots.js";
 import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
+import { compactionStateFor } from "./compaction-advice.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { readTestFirst } from "./tests.js";
@@ -266,15 +268,20 @@ export function antigravityTranscripts(env) {
 }
 /**
  * The transcripts the close reads for context peaks: the closing chat's id goes to
- * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code or Antigravity 2.0, so a
- * chat-id variable inherited from an outer host's shell names no closing chat.
+ * `agentContextBlock` only when `chat` (`hostChat`) names Claude Code, Antigravity 2.0, or
+ * OpenCode, so a chat-id variable inherited from an outer host's shell names no closing chat.
  */
 export function contextSource(env, chat) {
     const { appDataDir } = antigravityTranscripts(env);
+    const overrideSet = Boolean(env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim());
     return {
         sessionId: chat.platform === "claude-code" ? chat.id : undefined,
         conversationId: chat.platform === "antigravity" ? chat.id : undefined,
+        ...(chat.platform === "opencode" && chat.id !== undefined
+            ? { opencodeSessionId: chat.id }
+            : {}),
         ...(appDataDir === undefined ? {} : { appDataDir }),
+        ...(overrideSet ? { overrideSet: true } : {}),
     };
 }
 const SESSION_ID = /^[0-9A-Za-z][0-9A-Za-z_-]*$/;
@@ -462,28 +469,69 @@ export function runHosts(rows) {
         .map((r) => r.platform);
     return PLATFORMS.filter((p) => named.includes(p));
 }
-/** The run's model calls of one chat's records: `[ms, context]` each, context = input + cache tokens. */
-function callsInRun(records, startMs, endMs) {
-    const out = [];
+/**
+ * The run's model calls of one chat's records: `[ms, context]` each.
+ * Skips `model-call` records with `tokens: null` (counting them in `tokenless` so `no-tokens`
+ * chats classify as `sizeUnreadable` instead of `peak: 0`). Computes `input + cacheRead` for
+ * `antigravity` and `opencode` (matching live readers) and `input + cacheWrite + cacheRead` for
+ * `claude-code`.
+ */
+function callsInRun(records, startMs, endMs, host) {
+    const calls = [];
+    let tokenless = 0;
     for (const r of records) {
         if (r.kind !== "model-call" || r.time === null || r.time < startMs || r.time > endMs)
             continue;
         const t = r.tokens;
-        out.push([r.time, (t?.input ?? 0) + (t?.cacheWrite ?? 0) + (t?.cacheRead ?? 0)]);
+        if (t === null) {
+            tokenless++;
+            continue;
+        }
+        const size = host === "claude-code"
+            ? (t.input ?? 0) + (t.cacheWrite ?? 0) + (t.cacheRead ?? 0)
+            : (t.input ?? 0) + (t.cacheRead ?? 0);
+        calls.push([r.time, size]);
     }
-    return out;
+    return { calls, tokenless };
+}
+/**
+ * Returns every `compaction-advice` `advised` row with `posted === false` that has no later
+ * `delivered` (or `posted === true`) row for the same chat fingerprint.
+ */
+export function undeliveredCompactionAdvice(rows) {
+    const unclosed = new Map();
+    for (const r of rows) {
+        if (r.type !== COMPACTION_ADVICE_ROW || typeof r.session !== "string")
+            continue;
+        if (r.result === "advised") {
+            if (r.posted === false) {
+                unclosed.set(r.session, typeof r.step === "string" ? r.step : "unknown");
+            }
+            else if (r.posted === true) {
+                unclosed.delete(r.session);
+            }
+        }
+        else if (r.result === "delivered") {
+            unclosed.delete(r.session);
+        }
+    }
+    return [...unclosed.entries()].map(([session, step]) => ({ step, session }));
 }
 /** The context block of one host's chats linked to the run, from `listChatsSync` and `readChatSync`. */
-function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
+function hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction) {
     let entries = [];
     try {
         entries = listChatsSync(os.homedir(), {
             platforms: [host],
-            ...(dir === undefined
-                ? {}
-                : host === "claude-code"
-                    ? { claudeDir: dir }
-                    : { antigravityDir: dir }),
+            ...(host === "claude-code" && src.claudeDir !== undefined
+                ? { claudeDir: src.claudeDir }
+                : {}),
+            ...(host === "antigravity" && src.appDataDir !== undefined
+                ? { antigravityDir: src.appDataDir }
+                : {}),
+            ...(host === "opencode" && src.opencodeDb !== undefined
+                ? { opencodeDb: src.opencodeDb }
+                : {}),
             run: {
                 sessions: [...wanted],
                 start: startMs,
@@ -495,7 +543,11 @@ function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
         log?.(`[bkit-telemetry] ${host} chats not listed: ${err.message}`);
     }
     const byAgent = {};
+    const peakBySession = new Map();
+    const entrySessions = new Set();
     for (const entry of entries) {
+        const fp = chatFingerprint(host, entry.id);
+        entrySessions.add(fp);
         let chat;
         try {
             chat = readChatSync(entry);
@@ -508,55 +560,141 @@ function hostContextBlock(host, startMs, endMs, dir, chatId, wanted, log) {
             ? chat.subs.map((sub) => ({ agent: sub.agent || "unknown", records: sub.records }))
             : [{ agent: "orchestrator", records: chat.main }];
         for (const part of parts) {
-            const inRun = callsInRun(part.records, startMs, endMs);
-            if (inRun.length === 0)
+            const inRun = callsInRun(part.records, startMs, endMs, host);
+            if (inRun.calls.length === 0)
                 continue;
+            const peak = Math.max(...inRun.calls.map(([, c]) => c));
             const a = (byAgent[part.agent] ??= { peak: 0, runs: 0 });
             a.runs++;
-            a.peak = Math.max(a.peak, ...inRun.map(([, c]) => c));
+            a.peak = Math.max(a.peak, peak);
+            if (host !== "claude-code") {
+                peakBySession.set(fp, Math.max(peakBySession.get(fp) ?? 0, peak));
+            }
         }
     }
-    return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
+    const overrideSet = compaction?.overrideSet ?? src.overrideSet ?? false;
+    const recommendOnce = compaction !== undefined && compactionStateFor(host, overrideSet) === "recommend-once";
+    if (!recommendOnce) {
+        return Object.keys(byAgent).length === 0 ? undefined : { host, byAgent };
+    }
+    const advisedSessions = new Set();
+    const unreadableRowSessions = new Set();
+    const knownSessions = new Set(entrySessions);
+    if (chatId !== null)
+        knownSessions.add(chatFingerprint(host, chatId));
+    for (const r of compaction.rows) {
+        if (typeof r.session !== "string" || r.platform !== host)
+            continue;
+        if (r.type === "session") {
+            knownSessions.add(r.session);
+        }
+        else if (r.type === COMPACTION_ADVICE_ROW) {
+            knownSessions.add(r.session);
+            if (r.result === "advised")
+                advisedSessions.add(r.session);
+            else if (r.result === "unreadable")
+                unreadableRowSessions.add(r.session);
+        }
+    }
+    if (knownSessions.size === 0 && Object.keys(byAgent).length === 0)
+        return undefined;
+    let windowCrossedAdvised = 0;
+    let windowCrossedUnadvised = 0;
+    let sizeUnreadable = 0;
+    for (const fp of knownSessions) {
+        const advised = advisedSessions.has(fp);
+        const hadUnreadableRow = unreadableRowSessions.has(fp);
+        const peak = peakBySession.get(fp);
+        if (advised) {
+            windowCrossedAdvised++;
+            if (hadUnreadableRow)
+                sizeUnreadable++;
+        }
+        else if (peak !== undefined) {
+            if (hadUnreadableRow)
+                sizeUnreadable++;
+            if (peak >= compaction.window)
+                windowCrossedUnadvised++;
+        }
+        else {
+            sizeUnreadable++;
+        }
+    }
+    return {
+        host,
+        byAgent,
+        windowCrossedAdvised,
+        windowCrossedUnadvised,
+        sizeUnreadable,
+    };
 }
 /**
  * The run's context peaks per agent type, from the chats `shared/chats.ts` reads:
  * - Claude Code: each subagent chat of a linked chat, under its agent type (`unknown` without
  *   one); context = input + cache-write + cache-read tokens.
- * - Antigravity 2.0: each linked conversation's model calls under `byAgent.orchestrator`;
- *   context = input + cache-read tokens.
+ * - Antigravity 2.0 and OpenCode: each linked conversation's model calls under
+ *   `byAgent.orchestrator`; context = input + cache-read tokens.
  * Each model call goes by its own timestamp in [startMs, endMs], across the chat running the
  * close and each chat whose fingerprint `chats` holds (the run's `session` rows). Undefined when
- * no chat is known, no transcript is found or no model call fell in the run. Never throws: a
- * folder or transcript that cannot be read counts as absent, and `log` reports a listing or
- * reading error.
- *
- * The block covers Claude Code and Antigravity only, because those are the hosts whose chats
- * it reads for context peaks.
+ * no chat is known, no transcript is found or no model call fell in the run (except on
+ * `recommend-once` hosts when `compaction` is supplied and chats were unreadable, where an
+ * empty-`byAgent` block with `sizeUnreadable` is emitted if no fallback host has readable calls).
+ * Never throws: a folder or transcript that cannot be read counts as absent, and `log` reports a
+ * listing or reading error.
  *
  * A host other than the closing chat's is opened only when `hosts` (the hosts the run's `session`
  * rows name, `runHosts`) names it, or when `hosts` is absent or empty; so a Claude Code-only run
  * opens no Antigravity conversation database.
  */
-export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts = []) {
+export function agentContextBlock(startMs, endMs, src, chats = [], log, hosts = [], compaction) {
     const wanted = new Set(chats);
     const named = (host) => hosts.length === 0 || hosts.includes(host);
-    const block = (host, chatId) => hostContextBlock(host, startMs, endMs, host === "claude-code" ? src.claudeDir : src.appDataDir, chatId, wanted, log);
+    const block = (host, chatId) => hostContextBlock(host, startMs, endMs, src, chatId, wanted, log, compaction);
+    const hasAgents = (b) => b !== undefined && Object.keys(b.byAgent).length > 0;
+    const pickWithFallback = (primaryHost, primaryId, fallbacks) => {
+        const primary = block(primaryHost, primaryId);
+        if (hasAgents(primary))
+            return primary;
+        if (wanted.size > 0) {
+            for (const fb of fallbacks) {
+                if (!named(fb))
+                    continue;
+                const candidate = block(fb, null);
+                if (hasAgents(candidate))
+                    return candidate;
+            }
+        }
+        return primary;
+    };
     if (src.sessionId !== undefined && src.sessionId !== "") {
         if (!SESSION_ID.test(src.sessionId))
             return undefined;
-        return (block("claude-code", src.sessionId) ??
-            (wanted.size > 0 && named("antigravity") ? block("antigravity", null) : undefined));
+        return pickWithFallback("claude-code", src.sessionId, ["antigravity", "opencode"]);
     }
     if (src.conversationId !== undefined && src.conversationId !== "") {
         if (!SESSION_ID.test(src.conversationId))
             return undefined;
-        return (block("antigravity", src.conversationId) ??
-            (wanted.size > 0 && named("claude-code") ? block("claude-code", null) : undefined));
+        return pickWithFallback("antigravity", src.conversationId, ["claude-code", "opencode"]);
+    }
+    if (src.opencodeSessionId !== undefined && src.opencodeSessionId !== "") {
+        if (!SESSION_ID.test(src.opencodeSessionId))
+            return undefined;
+        return pickWithFallback("opencode", src.opencodeSessionId, ["claude-code", "antigravity"]);
     }
     if (wanted.size === 0)
         return undefined;
-    return ((named("claude-code") ? block("claude-code", null) : undefined) ??
-        (named("antigravity") ? block("antigravity", null) : undefined));
+    let fallbackUnreadable;
+    for (const host of ["claude-code", "antigravity", "opencode"]) {
+        if (!named(host))
+            continue;
+        const candidate = block(host, null);
+        if (hasAgents(candidate))
+            return candidate;
+        if (candidate !== undefined && fallbackUnreadable === undefined) {
+            fallbackUnreadable = candidate;
+        }
+    }
+    return fallbackUnreadable;
 }
 /** The hosts whose chat store is read without copying a database. */
 const COPYLESS_HOSTS = ["claude-code", "codex"];
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8fd45d5ed..9cdff96aa 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -39,7 +39,7 @@ import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAncho
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
 import { issueIdOf, readIssueTracker } from "./fids.js";
-import { agentContextBlock, buildBlock, chatFingerprint, ciList, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, timeBlock, } from "./run-facts.js";
+import { agentContextBlock, buildBlock, chatFingerprint, ciList, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
 import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
@@ -1265,9 +1265,17 @@ export function closeWorkflow(cwd, o, log) {
             .filter((r) => byWorkflow(r) === workflow && Number(r.ts) >= startKnown);
     const home = os.homedir();
     const closingChat = hostChat(process.env, undefined, log);
+    const ctxSource = contextSource(process.env, closingChat);
     const context = startKnown === undefined
         ? undefined
-        : agentContextBlock(startKnown, endMs, contextSource(process.env, closingChat), runChats(runRowsOf), log, runHosts(runRowsOf));
+        : agentContextBlock(startKnown, endMs, ctxSource, runChats(runRowsOf), log, runHosts(runRowsOf), {
+            rows: runRowsOf,
+            window: readBkitConfig(where.tree).autoCompactWindow,
+            overrideSet: ctxSource.overrideSet ?? false,
+        });
+    for (const u of undeliveredCompactionAdvice(runRowsOf)) {
+        log(`compaction advice: undelivered recommendation from step ${u.step} for chat ${u.session}`);
+    }
     const issue = issueIdOf(o.fid, "github");
     const models = startKnown === undefined
         ? undefined
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 51cfa0bf8..cd2b0da45 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -312,6 +312,12 @@ export function mintTs(after) {
  * tokens" per build group). Rows store peaks only; readers judge them against this.
  */
 export const AGENT_CONTEXT_CAP = 160_000;
+/** Allowed `outcome.context.host` values. */
+export const CONTEXT_HOSTS = new Set([
+    "claude-code",
+    "antigravity",
+    "opencode",
+]);
 export const MODEL_ENTRY_ROLES = new Set(["main", "subagent"]);
 export const MODEL_ENTRY_SOURCES = new Set(["read", "matched", "configured"]);
 /** A `ModelEntry` agent: letters, digits and `._:-`, 1-128 characters. */
@@ -1222,8 +1228,14 @@ export function validate(event) {
         const context = e["context"];
         if (context !== undefined) {
             const byAgent = field(context, "byAgent");
-            if (!isObj(context) || typeof context["host"] !== "string" || !isObj(byAgent)) {
-                return { ok: false, reason: "outcome context needs host and a byAgent object" };
+            if (!isObj(context) ||
+                typeof context["host"] !== "string" ||
+                !CONTEXT_HOSTS.has(context["host"]) ||
+                !isObj(byAgent)) {
+                return {
+                    ok: false,
+                    reason: "outcome context needs host claude-code|antigravity|opencode and a byAgent object",
+                };
             }
             for (const [agent, a] of Object.entries(byAgent)) {
                 if (typeof field(a, "peak") !== "number" || typeof field(a, "runs") !== "number") {
@@ -1236,6 +1248,19 @@ export function validate(event) {
             const ctxCompProblem = compactionBoundsProblem("outcome.context", context);
             if (ctxCompProblem !== undefined)
                 return { ok: false, reason: ctxCompProblem };
+            for (const countField of [
+                "windowCrossedAdvised",
+                "windowCrossedUnadvised",
+                "sizeUnreadable",
+            ]) {
+                const v = context[countField];
+                if (v !== undefined && !isNonNegInt(v)) {
+                    return {
+                        ok: false,
+                        reason: `outcome.context.${countField} must be a non-negative integer`,
+                    };
+                }
+            }
         }
         const models = e["models"];
         if (models !== undefined) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 38e66fc07..9e4ebcbf0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 246 | 152 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 230 | 143 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 230 | 143 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 230 | 143 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 230 | 143 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 247 | 153 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 231 | 144 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 231 | 144 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 231 | 144 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 231 | 144 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,16 +126,16 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2514 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2523 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>280 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|582| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|493| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
@@ -235,11 +235,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>52 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>54 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>139 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>140 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -297,7 +297,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>20 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
@@ -366,12 +366,12 @@ flowchart LR
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
@@ -416,9 +416,9 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_run_facts -->|17| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
@@ -617,6 +617,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
+  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_ci_ci
   n_bkit_core_engine_install_cloud_env -->|6| n_bkit_core_engine_shared_package_roots
@@ -1017,6 +1018,7 @@ flowchart LR
   linkStyle 269 stroke:#59636e80,stroke-width:2px
   linkStyle 270 stroke:#59636e80,stroke-width:2px
   linkStyle 271 stroke:#59636e80,stroke-width:2px
+  linkStyle 272 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 1625333a5..474d9c91d 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -44,6 +44,7 @@ flowchart LR
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status `compaction-advice` `step`, `stepLabel?`, `platform`, `session`, `result`, `size?`, `window?`, `posted?`, `reason?` | Strings, integers and a boolean | One `advised`, at most one `delivered` and at most one `unreadable` row per chat fingerprint per run | Engine-only moment row appended by `bkit steps finish`; `result` is `advised` (carrying `size`, `window`, `posted` and optional `stepLabel`), `delivered` or `unreadable` (`reason` in `missing\|unparseable\|no-tokens\|oversize-record`). Carries fingerprints, numbers and closed enums only, never raw transcript text. |
+| Outcome `context` `host`, `byAgent`, `windowCrossedAdvised?`, `windowCrossedUnadvised?`, `sizeUnreadable?` | Enum (`claude-code\|antigravity\|opencode`), agent-peak map, optional non-negative integers | One per closed workflow outcome row when host data or `recommend-once` counts exist | Appended by `bkit workflows close` to `.bkit/stats.jsonl` (`1240-close-compaction-counts-and-stats-flag` in [decisions.jsonl](decisions.jsonl)). `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` count distinct chats on `recommend-once` hosts (`antigravity` without override, `opencode`). |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
diff --git a/docs/observability.md b/docs/observability.md
index a9d665cad..e4616d096 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -41,6 +41,7 @@ flowchart LR
 | Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
 | Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. |
 | Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
+| Compaction close counts & mid-step flag | `bkit workflows close` and `bkit stats` | `outcome.context` (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) in `.bkit/stats.jsonl`, `### Compaction recommendations` and the `> 1/5` mid-step hook decision flag in `bkit stats`, and undelivered-advice warnings on stderr (`[bkit-workflows]`). |
 | Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
 | Tool failures and tracker reporting failures | Command journal and tracker adapter | `.bkit/friction.jsonl` and the bounded diagnostics described below. |
 | Guard retries | `bkit guard retries` over the guard hooks' retry log | `.bkit/friction.jsonl` rows keyed `guard-retry-{rule}`, `recurrenceCount` = retries counted. The commands stay in the private outbox. |
@@ -155,6 +156,12 @@ Step-command stderr (`bkit steps finish`). Compaction advice is fail-open and ne
 - `[bkit-steps] compaction advice: size unreadable for {platform} chat {fingerprint} ({reason})` — the live context-size reader returned `missing`, `unparseable`, `no-tokens` or `oversize-record`; logged once per chat per run alongside one `compaction-advice` (`result: "unreadable"`) row.
 - `[bkit-steps] compaction advice error (fail-open): {message}` — unexpected throw inside compaction advice preparation, finalization or rollback; step exit code, comment and commit stay intact.
 
+### `[bkit-workflows]` prefix
+
+Workflow lifecycle stderr (`bkit workflows close`). Canonical grep patterns:
+
+- `[bkit-workflows] compaction advice: undelivered recommendation from step {step} for chat {fingerprint}` — emitted once per unclosed `compaction-advice` `advised` (`posted: false`) row that had no later `delivered` row before close.
+
 ### `[bkit-status-holes]` prefix
 
 Run-completeness check (`checks/status-holes.ts`, `bkit completeness check`). Advisory and fail-open: always exits 0. Canonical grep patterns:
