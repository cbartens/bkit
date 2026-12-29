diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 5b3339a92..357e3511d 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index b4a7aa128..033ea5586 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -298,9 +298,9 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Shape | Meaning |
 | --- | --- | --- |
-| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings as `package.json` gave them when the run started; `counters route` reads them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
+| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, strategy?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
-| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group). Written by Build's `bkit decisions route` and Debug's and Ship's `bkit counters grant`; counted by `counters route` / `counters max` and `challenge merge --round` (§ Ask points). Not folded. |
+| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written by Build's `bkit decisions route` and by `bkit counters grant`; counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
 | `workflow-done` | `{type, workflow, at}` | Terminal — sets the run's `status` to `DONE`. |
 | `workflow-failed` | `{type, workflow, at}` | Terminal — sets the run's `status` to `FAILED`. |
@@ -309,7 +309,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
@@ -1067,6 +1067,11 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   | `recommend` | `try-again` when `closing`, else `stop`; `null` on `first-round` and `unknown` |
 
 - **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
+- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow (`design`, `plan`, `build`, `debug`, `ship`) carries an explicit `escalate` block `{ "ask": true, "maxEscalate": 2 }` seeded by `bkit install` and `bkit upgrade`.
+  - Runtime reads are strict with no hidden fallback default; `bkit check` raises `bkit-escalate-settings-invalid` on invalid values, and `workflows start` freezes a valid setting into `workflow-started.limits["<workflow>.escalate"]`.
+  - `bkit counters escalate --file= --workflow=` counts distinct `episode` ids across active-run `directed-fix` rows with `by: manager` (excluding `by: owner`), exiting 0 when below the effective limit, 1 at the cap (`route: "ask-owner"` with `question` and `grantCommand` when `ask` is true and not headless, else `route: "fail"`), 3 on missing or malformed status rows (including missing `episode`), and 5 when the `escalate` setting is missing or invalid.
+  - `bkit counters grant --point=<workflow>.escalate` always enforces owner-only authorization regardless of `ask`: it requires an `owner-answer` row (`by: owner` or omitted, never `by: manager`) strictly after an `owner-pause` row with `reason: escalate` and strictly after any prior `allowance-granted` row for `<workflow>.escalate`. Each grant adds one allowance (raising `maxEscalate: 0` to 1).
+  - In a managed run (`<git-common-dir>/bkit-outbox/manage/*/active` present), `bkit workflows fail` checks the cap before writing or tearing down the lock and session folder unless `--escalate-declined` is passed. It exits 8 with `handoff: "manager"` while episodes remain or `handoff: "owner"` at the cap when `ask` is true, and exits 17 when the `escalate` setting is missing or invalid. Unmanaged runs and pre-lock failures skip the hand-off check.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index b971e2060..5f5f24613 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -16,6 +16,7 @@ import {
   computeElapsedStats,
   computeRegression,
   computeRunFigures,
+  computeUnstickStats,
   computeVersionCompliance,
   newFailuresThisRun,
   runAnalysis,
@@ -1177,3 +1178,168 @@ describe("runAnalysis — full report (WS4-T3)", () => {
     );
   });
 });
+
+describe("computeUnstickStats", () => {
+  let tmpDir: string;
+
+  beforeEach(() => {
+    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-analysis-unsticks-"));
+  });
+
+  afterEach(() => {
+    fs.rmSync(tmpDir, { recursive: true, force: true });
+  });
+
+  it("computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions", () => {
+    const r1 = {
+      ...outcomeRow(1_700_000_010_000, 120, 3),
+      unsticks: {
+        episodes: 2,
+        rows: 3,
+        list: [
+          {
+            episode: "ep-1",
+            commits: 2,
+            effortBefore: "medium",
+            effortAfter: "high",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+          {
+            episode: "ep-2",
+            commits: 1,
+            effortBefore: "high",
+            effortAfter: "xhigh",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+        ],
+      },
+    } as OutcomeRow;
+    const r2 = {
+      ...outcomeRow(1_700_000_020_000, 80, 2),
+      unsticks: {
+        episodes: 1,
+        rows: 1,
+        list: [
+          {
+            episode: "ep-3",
+            commits: 1,
+            effortBefore: "medium",
+            effortAfter: "high",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+        ],
+      },
+    } as OutcomeRow;
+    const r3 = outcomeRow(1_700_000_030_000, 40, 1);
+
+    const stats = computeUnstickStats([r1, r2, r3]);
+    expect(stats.runs).toBe(2);
+    expect(stats.episodes).toBe(3);
+    expect(stats.rows).toBe(4);
+    expect(stats.transitions).toHaveLength(2);
+    expect(stats.transitions).toEqual(
+      expect.arrayContaining([
+        {
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          episodes: 2,
+        },
+        {
+          effortBefore: "high",
+          effortAfter: "xhigh",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          episodes: 1,
+        },
+      ]),
+    );
+
+    const figures = computeRunFigures([r1, r2, r3], [], []);
+    expect(figures.unsticks).toEqual(stats);
+  });
+
+  it("computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart", () => {
+    const empty = computeUnstickStats([outcomeRow(1_700_000_000_001, 100, 2)]);
+    expect(empty).toEqual({ runs: 0, episodes: 0, rows: 0, transitions: [] });
+
+    const wfWithUnsticks = {
+      ...outcomeRow(1_700_000_040_000, 100, 2),
+      by: { workflow: "build", step: "build-close-workflow" },
+      unsticks: {
+        episodes: 2,
+        rows: 3,
+        list: [
+          {
+            episode: "wf-ep-1",
+            commits: 2,
+            effortBefore: "medium",
+            effortAfter: "high",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+          {
+            episode: "wf-ep-2",
+            commits: 1,
+            effortBefore: "high",
+            effortAfter: "xhigh",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+        ],
+      },
+    };
+    const wfWithoutUnsticks = {
+      ...outcomeRow(1_700_000_045_000, 50, 1),
+      by: { workflow: "ship", step: "ship-close-workflow" },
+    };
+    const utilWithUnsticks = {
+      ...outcomeRow(1_700_000_050_000, 60, 1),
+      by: { workflow: "utility", step: "utility-close" },
+      unsticks: {
+        episodes: 1,
+        rows: 1,
+        list: [
+          {
+            episode: "util-ep-1",
+            commits: 1,
+            effortBefore: "medium",
+            effortAfter: "high",
+            modelBefore: "gpt-5.4",
+            modelAfter: "gpt-5.4",
+          },
+        ],
+      },
+    };
+
+    const statsPath = path.join(tmpDir, "stats.jsonl");
+    fs.writeFileSync(
+      statsPath,
+      [wfWithUnsticks, wfWithoutUnsticks, utilWithUnsticks]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+      "utf-8",
+    );
+
+    const report = runAnalysis([statsPath]);
+    expect(report.runs.workflow.unsticks.runs).toBe(1);
+    expect(report.runs.workflow.unsticks.episodes).toBe(2);
+    expect(report.runs.workflow.unsticks.rows).toBe(3);
+    expect(report.runs.utility.unsticks.runs).toBe(1);
+    expect(report.runs.utility.unsticks.episodes).toBe(1);
+    expect(report.runs.utility.unsticks.rows).toBe(1);
+    expect(report.runs.utility.unsticks.transitions).toEqual([
+      {
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "gpt-5.4",
+        modelAfter: "gpt-5.4",
+        episodes: 1,
+      },
+    ]);
+  });
+});
diff --git a/.bkit/core/engine/commands/analysis.ts b/.bkit/core/engine/commands/analysis.ts
index 932afa9f1..6e24f1490 100644
--- a/.bkit/core/engine/commands/analysis.ts
+++ b/.bkit/core/engine/commands/analysis.ts
@@ -677,6 +677,62 @@ export function computeRunHosts(rows: OutcomeRow[]): RunHost[] {
   return out;
 }
 
+/** One effort/model transition pair aggregated across manager unstick episodes. */
+export interface UnstickTransition {
+  effortBefore: string;
+  effortAfter: string;
+  modelBefore: string;
+  modelAfter: string;
+  episodes: number;
+}
+
+/** Manager unstick totals and before/after transitions across one source's outcome rows. */
+export interface UnstickStats {
+  runs: number;
+  episodes: number;
+  rows: number;
+  transitions: UnstickTransition[];
+}
+
+/** Aggregate manager unstick episodes, commit rows, and before/after transitions. */
+export function computeUnstickStats(outcomeRows: OutcomeRow[]): UnstickStats {
+  let runs = 0;
+  let episodes = 0;
+  let rows = 0;
+  const byKey = new Map<string, UnstickTransition>();
+  for (const r of outcomeRows) {
+    const u = r.unsticks;
+    if (u === undefined || u.episodes <= 0) continue;
+    runs += 1;
+    episodes += u.episodes;
+    rows += u.rows;
+    for (const ep of u.list) {
+      const key = `${ep.effortBefore}\0${ep.effortAfter}\0${ep.modelBefore}\0${ep.modelAfter}`;
+      const cur = byKey.get(key);
+      if (cur) {
+        cur.episodes += 1;
+      } else {
+        byKey.set(key, {
+          effortBefore: ep.effortBefore,
+          effortAfter: ep.effortAfter,
+          modelBefore: ep.modelBefore,
+          modelAfter: ep.modelAfter,
+          episodes: 1,
+        });
+      }
+    }
+  }
+  const transitions = [...byKey.values()].sort(
+    (a, b) =>
+      b.episodes - a.episodes ||
+      a.effortBefore.localeCompare(b.effortBefore) ||
+      a.effortAfter.localeCompare(b.effortAfter) ||
+      a.modelBefore.localeCompare(b.modelBefore) ||
+      a.modelAfter.localeCompare(b.modelAfter),
+  );
+  return { runs, episodes, rows, transitions };
+}
+
 /** Every figure built from one source's `outcome`, `counter` and `compliance` rows. */
 export interface RunFigures {
   outcomes: number;
@@ -690,6 +746,8 @@ export interface RunFigures {
   compactionRereads: CompactionRereadStats;
   /** Host, model and effort per run; empty when no outcome row carries `models`. */
   hosts: RunHost[];
+  /** Manager unstick episode totals and effort/model transitions. */
+  unsticks: UnstickStats;
 }
 
 export function computeRunFigures(
@@ -709,6 +767,7 @@ export function computeRunFigures(
     agentContext: computeAgentContext(outcomeRows),
     compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
     hosts: computeRunHosts(outcomeRows),
+    unsticks: computeUnstickStats(outcomeRows),
   };
 }
 
@@ -759,6 +818,12 @@ function runFigureLines(label: string, f: RunFigures): string[] {
     }
   }
 
+  if (f.unsticks.episodes > 0) {
+    lines.push(
+      `${p} Manager unsticks: ${f.unsticks.episodes} episodes across ${f.unsticks.runs} runs (${f.unsticks.rows} commit rows)`,
+    );
+  }
+
   const { compactions, rereads, rate } = f.compactionRereads;
   lines.push(
     `[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`,
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index ed0efac0f..e5366b90b 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1203,21 +1203,15 @@ export function outboxRoot(cwd: string): string | null {
   return common ? path.join(common, "bkit-outbox") : null;
 }
 
-/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active` (fail-closed). */
+/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active`. */
 export function isManagedRun(cwd: string): boolean {
   const outbox = outboxRoot(cwd);
   if (outbox === null) return false;
   const dir = path.join(outbox, "manage");
-  let parents: string[];
-  try {
-    parents = fs.readdirSync(dir);
-  } catch {
-    return false;
-  }
-  for (const parent of parents) {
-    try {
-      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) return true;
-    } catch {
+  if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return false;
+  for (const parent of fs.readdirSync(dir, { withFileTypes: true })) {
+    if (!parent.isDirectory()) continue;
+    if (fs.lstatSync(path.join(dir, parent.name, "active"), { throwIfNoEntry: false })) {
       return true;
     }
   }
diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index f2103ad90..a10f4985d 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -323,4 +323,74 @@ describe("bkit stats", () => {
     expect(md.startsWith("# bkit stats\n\n> [!CAUTION]\n> **Purpose:** ")).toBe(true);
     expect(md).toContain("> - Generated — do not edit. `bkit stats` rewrites this file.");
   });
+
+  it("renderStatsMarkdown renders Manager unsticks table with effort and model before and after and omits it when zero episodes recorded", () => {
+    const emptyPath = path.join(root, ".bkit", "empty-stats.jsonl");
+    fs.writeFileSync(
+      emptyPath,
+      row(1_700_000_000_001, "outcome", {
+        run: { parentSha: "a".repeat(40) },
+      }) + "\n",
+    );
+    const emptyMd = renderStatsMarkdown(runAnalysis([emptyPath]), "bkit stats", "header");
+    expect(emptyMd).not.toContain("### Manager unsticks");
+
+    const statsPath = path.join(root, ".bkit", "stats.jsonl");
+    fs.writeFileSync(
+      statsPath,
+      [
+        row(1_700_000_000_010, "outcome", {
+          run: { parentSha: "b".repeat(40) },
+          unsticks: {
+            episodes: 2,
+            rows: 3,
+            list: [
+              {
+                episode: "ep-1",
+                commits: 2,
+                effortBefore: "medium",
+                effortAfter: "high",
+                modelBefore: "claude-opus-4-7",
+                modelAfter: "claude-opus-4-7",
+              },
+              {
+                episode: "ep-2",
+                commits: 1,
+                effortBefore: "high",
+                effortAfter: "xhigh",
+                modelBefore: "gpt-5.4",
+                modelAfter: "gpt-5.4",
+              },
+            ],
+          },
+        }),
+        row(1_700_000_000_020, "outcome", {
+          run: { parentSha: "c".repeat(40) },
+          unsticks: {
+            episodes: 1,
+            rows: 1,
+            list: [
+              {
+                episode: "ep-3",
+                commits: 1,
+                effortBefore: "medium",
+                effortAfter: "high",
+                modelBefore: "claude-opus-4-7",
+                modelAfter: "claude-opus-4-7",
+              },
+            ],
+          },
+        }),
+      ].join("\n") + "\n",
+    );
+
+    const md = renderStatsMarkdown(runAnalysis([statsPath]), "bkit stats", "header");
+    expect(md).toContain("### Manager unsticks");
+    const section = md.split("### Manager unsticks")[1]!.split(/\n##/)[0]!;
+    expect(section).toContain(
+      "| Effort before | Effort after | Model before | Model after | Episodes |",
+    );
+    expect(section).toContain("| medium | high | claude-opus-4-7 | claude-opus-4-7 | 2 |");
+    expect(section).toContain("| high | xhigh | gpt-5.4 | gpt-5.4 | 1 |");
+  });
 });
diff --git a/.bkit/core/engine/commands/stats.ts b/.bkit/core/engine/commands/stats.ts
index 2b10a48af..89f243586 100644
--- a/.bkit/core/engine/commands/stats.ts
+++ b/.bkit/core/engine/commands/stats.ts
@@ -178,6 +178,26 @@ function runFigureSections(f: RunFigures, source: RowSource): string[] {
     );
   }
 
+  if (f.unsticks.episodes > 0) {
+    out.push("### Manager unsticks", "");
+    out.push(
+      `${f.unsticks.episodes} ${f.unsticks.episodes === 1 ? "episode" : "episodes"} across ${f.unsticks.runs} ${f.unsticks.runs === 1 ? "run" : "runs"} (${f.unsticks.rows} commit ${f.unsticks.rows === 1 ? "row" : "rows"}).`,
+      "",
+    );
+    out.push(
+      ...table(
+        ["Effort before", "Effort after", "Model before", "Model after", "Episodes"],
+        f.unsticks.transitions.map((t) => [
+          t.effortBefore,
+          t.effortAfter,
+          t.modelBefore,
+          t.modelAfter,
+          t.episodes,
+        ]),
+      ),
+    );
+  }
+
   const { compactionRereads } = f;
   out.push("### Post-compaction rules re-reads", "");
   if (compactionRereads.rate === null) {
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index c730246e2..413b4d64e 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -304,12 +304,19 @@ export function checkEscalateCap(o: {
   }
   const rows = readStatusRows(o.file);
   const activeRows = activeEscalateRunRows(rows, o.workflow);
-  let used: number;
-  try {
-    used = managerUnstickEpisodes(activeRows, { strict: true }).length;
-  } catch (err) {
-    throw new CommandError(EXIT_NO_STATUS, err instanceof Error ? err.message : String(err));
+  const missingEpisode = activeRows.find(
+    (r) =>
+      r.type === "directed-fix" &&
+      r.by === "manager" &&
+      (typeof r.episode !== "string" || r.episode.trim() === ""),
+  );
+  if (missingEpisode !== undefined) {
+    throw new CommandError(
+      EXIT_NO_STATUS,
+      'directed-fix row (by=manager) is missing required non-empty "episode"',
+    );
   }
+  const used = managerUnstickEpisodes(activeRows, { strict: true }).length;
   const frozen = frozenEscalateSetting(o.file, o.workflow);
   let setting: EscalateSetting;
   let limitsFrom: "run" | "package.json";
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index c3da1086c..2517145fc 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2509,6 +2509,149 @@ describe("buildSummary", () => {
       expect(resolvedOf(fixed)).toContain("task 42 verified");
     });
   });
+
+  it("renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist", () => {
+    const empty = buildSummary(input({}));
+    expect(empty.markdown).not.toContain("## Manager Unsticks");
+
+    const rows = [
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 110,
+        episode: "ep-1",
+        step: "build-group-gate",
+        attempt: 2,
+        why: "fix stale barrel export",
+        commit: "abc1234",
+        files: ["src/a.ts", "src/b.ts"],
+        fix: "re-exported helper",
+        resume: "build-group-gate",
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "claude-opus-4-7",
+        modelAfter: "claude-opus-4-7",
+        redTest: "src/a.test.ts",
+      },
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 95,
+        episode: "ep-2",
+        step: "build-plan-verify",
+        attempt: 3,
+        why: "tighten schema boundary check",
+        commit: "def5678",
+        files: ["src/c.ts"],
+        fix: "added boundary guard",
+        resume: "build-plan-verify",
+        effortBefore: "high",
+        effortAfter: "xhigh",
+        modelBefore: "gpt-5.4",
+        modelAfter: "gpt-5.4",
+        redTest: "src/c.test.ts",
+      },
+    ];
+    const s = buildSummary(input({ rows }));
+    expect(s.verdict).toBe("PASS");
+    expect(s.markdown).toContain("## Manager Unsticks");
+    const section = s.markdown.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
+    expect(section).toMatch(/\b2\b/);
+    expect(section).toContain("build-group-gate");
+    expect(section).toContain("medium");
+    expect(section).toContain("high");
+    expect(section).toContain("claude-opus-4-7");
+    expect(section).toContain("abc1234");
+    expect(section).toContain("src/a.ts");
+    expect(section).toContain("src/b.ts");
+    expect(section).toContain("fix stale barrel export");
+    expect(section).toContain("build-plan-verify");
+    expect(section).toContain("xhigh");
+    expect(section).toContain("gpt-5.4");
+    expect(section).toContain("def5678");
+    expect(section).toContain("src/c.ts");
+    expect(section).toContain("tighten schema boundary check");
+  });
+
+  it("groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks", () => {
+    const ownerRow = {
+      type: "directed-fix",
+      by: "owner",
+      via: "direct",
+      words: 40,
+      episode: "owner-ep-1",
+      step: "build-plan-tasks",
+      attempt: 1,
+      why: "owner manual tweak",
+      commit: "fff9999",
+      files: ["src/owner.ts"],
+      fix: "adjusted config",
+      resume: "build-plan-verify",
+    };
+
+    const ownerOnly = buildSummary(input({ rows: [ownerRow] }));
+    expect(ownerOnly.markdown).not.toContain("## Manager Unsticks");
+
+    const rows = [
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 80,
+        episode: "ep-multi",
+        step: "build-group-gate",
+        attempt: 2,
+        why: "stabilize parser edge case",
+        commit: "aaa1111",
+        files: ["src/parser.ts"],
+        fix: "handled empty input",
+        resume: "build-group-gate",
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "claude-opus-4-7",
+        modelAfter: "claude-opus-4-7",
+        redTest: "src/parser.test.ts",
+      },
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 60,
+        episode: "ep-multi",
+        step: "build-group-gate",
+        attempt: 2,
+        why: "stabilize parser edge case",
+        commit: "bbb2222",
+        files: ["src/parser.ts", "src/lexer.ts"],
+        fix: "updated token guard",
+        resume: "build-group-gate",
+        effortBefore: "high",
+        effortAfter: "xhigh",
+        modelBefore: "claude-opus-4-7",
+        modelAfter: "claude-opus-4-7",
+        redTest: "src/parser.test.ts",
+      },
+      ownerRow,
+    ];
+    const s = buildSummary(input({ rows }));
+    expect(s.verdict).toBe("PASS");
+    expect(s.markdown).toContain("## Manager Unsticks");
+    const section = s.markdown.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
+    const tableDataRows = section
+      .split("\n")
+      .filter((line) => /^\| (?!---)/.test(line))
+      .slice(1);
+    expect(tableDataRows).toHaveLength(1);
+    expect(tableDataRows[0]).toContain("medium");
+    expect(tableDataRows[0]).toContain("xhigh");
+    expect(tableDataRows[0]).toContain("aaa1111");
+    expect(tableDataRows[0]).toContain("bbb2222");
+    expect(tableDataRows[0]).toContain("src/parser.ts");
+    expect(tableDataRows[0]).toContain("src/lexer.ts");
+    expect(tableDataRows[0]).toContain("stabilize parser edge case");
+    expect(section).not.toContain("owner-ep-1");
+    expect(section).not.toContain("fff9999");
+    expect(section).not.toContain("src/owner.ts");
+    expect(section).not.toContain("owner manual tweak");
+  });
 });
 
 describe("buildSummary", () => {
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 69630c832..829e5ca54 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -15,6 +15,7 @@ import {
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
+import { managerUnstickEpisodes, type StatusRow } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
@@ -774,6 +775,31 @@ export function buildSummary(input: SummaryInput): Summary {
   ];
   out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
 
+  const statusRows = input.rows.filter((r): r is StatusRow => typeof r.type === "string");
+  const unsticks = managerUnstickEpisodes(statusRows);
+  if (unsticks.length > 0) {
+    const commitRows = unsticks.reduce((sum, ep) => sum + ep.commits.length, 0);
+    const cell = (v: string) => oneLine(v).replace(/\|/g, "\\|") || "-";
+    const pair = (before: string, after: string) =>
+      before || after ? `${cell(before)} → ${cell(after)}` : "-";
+    out.push(
+      "",
+      "## Manager Unsticks",
+      "",
+      `Episodes: ${unsticks.length} (${commitRows} commit ${commitRows === 1 ? "row" : "rows"}).`,
+      "",
+      "| Episode | Step | Effort | Model | Commits | Files | Why |",
+      "| --- | --- | --- | --- | --- | --- | --- |",
+    );
+    for (const ep of unsticks) {
+      const commits = ep.commits.map((c) => `\`${cell(c)}\``).join(", ") || "-";
+      const files = ep.files.map((f) => `\`${cell(f)}\``).join(", ") || "-";
+      out.push(
+        `| \`${cell(ep.episode)}\` | ${cell(ep.step)} | ${pair(ep.effortBefore, ep.effortAfter)} | ${pair(ep.modelBefore, ep.modelAfter)} | ${commits} | ${files} | ${cell(ep.why)} |`,
+      );
+    }
+  }
+
   out.push(
     "",
     "## Steps",
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 94bb75496..1ec3b228a 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -15,7 +15,7 @@ import { tipsText } from "../tips";
 import { newRecord, writeRecord } from "./ledgers";
 import { branchesCommand } from "./branches";
 import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
-import { chatFingerprint } from "./run-facts";
+import { chatFingerprint, restateOutcome } from "./run-facts";
 import { sessionPublication } from "./tracker";
 import { workflowsCommand } from "./workflows";
 
@@ -2877,6 +2877,148 @@ describe("bkit workflows close", () => {
     });
     expect(validate(outcome)).toEqual({ ok: true });
   });
+
+  it("workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome", async () => {
+    const cwd = closable("build");
+    const statusPath = path.join(cwd, `${REL}/status.jsonl`);
+    const managerRows = [
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 90,
+        episode: "ep-1",
+        step: "build-group-gate",
+        attempt: 2,
+        why: "fix parser edge case",
+        commit: "aaa1111",
+        files: ["src/a.ts"],
+        fix: "handled empty input",
+        resume: "build-group-gate",
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "claude-opus-4-7",
+        modelAfter: "claude-opus-4-7",
+        redTest: "src/a.test.ts",
+      },
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 60,
+        episode: "ep-1",
+        step: "build-group-gate",
+        attempt: 2,
+        why: "fix parser edge case",
+        commit: "bbb2222",
+        files: ["src/b.ts"],
+        fix: "refined guard",
+        resume: "build-group-gate",
+        effortBefore: "high",
+        effortAfter: "xhigh",
+        modelBefore: "claude-opus-4-7",
+        modelAfter: "claude-opus-4-7",
+        redTest: "src/a.test.ts",
+      },
+      {
+        type: "directed-fix",
+        by: "manager",
+        words: 70,
+        episode: `ep-🚀-${"x".repeat(140)}`,
+        step: "build-plan-verify",
+        attempt: 3,
+        why: "sanitize long non-ascii",
+        commit: "ccc3333",
+        files: ["src/c.ts"],
+        fix: "adjusted check",
+        resume: "build-plan-verify",
+        effortBefore: "med—ium",
+        effortAfter: "hi—gh",
+        modelBefore: "gpt-5.4",
+        modelAfter: `m-${"z".repeat(140)}`,
+        redTest: "src/c.test.ts",
+      },
+      {
+        type: "directed-fix",
+        by: "owner",
+        via: "direct",
+        words: 30,
+        episode: "owner-ep-1",
+        step: "build-plan-tasks",
+        attempt: 1,
+        why: "owner tweak",
+        commit: "ddd4444",
+        files: ["src/owner.ts"],
+        fix: "owner fix",
+        resume: "build-plan-verify",
+      },
+    ];
+    fs.appendFileSync(statusPath, jsonl(managerRows));
+
+    const r = await run(cwd, wf("close", "build"));
+    expect(r.code).toBe(0);
+    const outcome = writtenOutcome(cwd);
+    expect(outcome).toBeDefined();
+    expect(validate(outcome)).toEqual({ ok: true });
+    const unsticks = outcome?.unsticks as
+      | {
+          episodes: number;
+          rows: number;
+          list: Array<{
+            episode: string;
+            commits: number;
+            effortBefore: string;
+            effortAfter: string;
+            modelBefore: string;
+            modelAfter: string;
+          }>;
+        }
+      | undefined;
+    expect(unsticks).toBeDefined();
+    expect(unsticks!.episodes).toBe(2);
+    expect(unsticks!.rows).toBe(3);
+    expect(unsticks!.list).toHaveLength(2);
+    expect(unsticks!.list[0]).toEqual({
+      episode: "ep-1",
+      commits: 2,
+      effortBefore: "medium",
+      effortAfter: "xhigh",
+      modelBefore: "claude-opus-4-7",
+      modelAfter: "claude-opus-4-7",
+    });
+    const sanitized = unsticks!.list[1]!;
+    expect(sanitized.commits).toBe(1);
+    for (const field of [
+      sanitized.episode,
+      sanitized.effortBefore,
+      sanitized.effortAfter,
+      sanitized.modelBefore,
+      sanitized.modelAfter,
+    ]) {
+      expect(field).toMatch(/^[\x20-\x7e]{1,128}$/);
+    }
+
+    const restatedOk = restateOutcome(
+      cwd,
+      statusPath,
+      "build",
+      { outcome: "dispatched", attempts: 1 },
+      () => {},
+    );
+    expect(restatedOk).toBe(true);
+    const outcomes = statsOf(cwd).filter((x) => x.kind === "outcome");
+    expect(outcomes.length).toBeGreaterThanOrEqual(2);
+    const restated = outcomes.at(-1);
+    expect(validate(restated)).toEqual({ ok: true });
+    expect(restated?.unsticks).toEqual(unsticks);
+
+    // Run with no manager unsticks omits outcome.unsticks entirely.
+    const cwdEmpty = closable("build");
+    fs.appendFileSync(path.join(cwdEmpty, `${REL}/status.jsonl`), jsonl([managerRows[3]!]));
+    const rEmpty = await run(cwdEmpty, wf("close", "build"));
+    expect(rEmpty.code).toBe(0);
+    const emptyOutcome = writtenOutcome(cwdEmpty);
+    expect(validate(emptyOutcome)).toEqual({ ok: true });
+    expect(emptyOutcome?.unsticks).toBeUndefined();
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8b871f796..ec7b2759c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -29,6 +29,7 @@ import {
   DECISION_LEDGER_APPEND_ROW,
   fold,
   lastRun,
+  managerUnstickEpisodes,
   runNumber,
   runOrStepField,
   statusTimestamp,
@@ -1657,8 +1658,27 @@ export function closeWorkflow(
   const startAt = started?.at;
   const startMs = startAt ? Date.parse(startAt) : NaN;
   const startKnown = Number.isFinite(startMs) ? startMs : undefined;
-  const runRowsOf =
-    startAt === undefined ? [] : runStatusRows(readStatusEvents(where.status), workflow, startAt);
+  const allCloseRows = readStatusEvents(where.status);
+  const runRowsOf = startAt === undefined ? [] : runStatusRows(allCloseRows, workflow, startAt);
+  let startedIdx = -1;
+  if (startAt !== undefined) {
+    for (let i = allCloseRows.length - 1; i >= 0; i -= 1) {
+      const r = allCloseRows[i];
+      if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
+        startedIdx = i;
+        break;
+      }
+    }
+  }
+  const unstickCandidateRows =
+    startAt === undefined
+      ? []
+      : allCloseRows.filter((r, idx) => {
+          const row = r as StatusRow;
+          if (row.workflow !== undefined && row.workflow !== workflow) return false;
+          if (typeof row.at === "string") return row.at >= startAt;
+          return startedIdx >= 0 && idx > startedIdx;
+        });
   const base = typeof started?.parentSha === "string" ? started.parentSha : "";
   const lines = o.squashSha
     ? runLines(where.tree, `${o.squashSha}^`, o.squashSha)
@@ -1723,6 +1743,31 @@ export function closeWorkflow(
           workflow,
           log,
         });
+  const unstickEpisodes = managerUnstickEpisodes(unstickCandidateRows);
+  const plainUnstickText = (value: string, fallback: string): string => {
+    const ascii = value
+      .replace(/[^\x20-\x7e]+/g, " ")
+      .trim()
+      .slice(0, 128)
+      .trim();
+    return ascii.length > 0 ? ascii : fallback;
+  };
+  const unsticksList = unstickEpisodes.map((ep) => ({
+    episode: plainUnstickText(ep.episode, "unknown"),
+    commits: Math.max(1, ep.commits.length),
+    effortBefore: plainUnstickText(ep.effortBefore, "unknown"),
+    effortAfter: plainUnstickText(ep.effortAfter, "unknown"),
+    modelBefore: plainUnstickText(ep.modelBefore, "unknown"),
+    modelAfter: plainUnstickText(ep.modelAfter, "unknown"),
+  }));
+  const unsticks =
+    unsticksList.length > 0
+      ? {
+          episodes: unsticksList.length,
+          rows: unsticksList.reduce((sum, ep) => sum + ep.commits, 0),
+          list: unsticksList,
+        }
+      : undefined;
   const outcomeRow = {
     kind: "outcome",
     by,
@@ -1743,6 +1788,7 @@ export function closeWorkflow(
       : {}),
     ...(context === undefined ? {} : { context }),
     ...(models === undefined ? {} : { models }),
+    ...(unsticks === undefined ? {} : { unsticks }),
     ...(cov ? { ship: { coverage: cov } } : {}),
   };
   const stats = path.join(where.tree, ".bkit", "stats.jsonl");
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 641ed3ec4..b4542e99a 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3659,3 +3659,112 @@ describe("decision rows: decided provenance", () => {
     expect(validate(decisionEvent("legacy", { by: subagent })).ok).toBe(true);
   });
 });
+
+describe("outcome.unsticks", () => {
+  const validList = [
+    {
+      episode: "ep-1",
+      commits: 2,
+      effortBefore: "medium",
+      effortAfter: "high",
+      modelBefore: "claude-opus-4-7",
+      modelAfter: "claude-opus-4-7",
+    },
+    {
+      episode: "ep-2",
+      commits: 1,
+      effortBefore: "high",
+      effortAfter: "xhigh",
+      modelBefore: "gpt-5.4",
+      modelAfter: "gpt-5.4",
+    },
+  ];
+
+  it("validates outcome.unsticks totals and rejects mismatched episode or commit row counts", () => {
+    expect(validate(outcomeEvent())).toEqual({ ok: true });
+    expect(
+      validate(
+        outcomeEvent({
+          unsticks: { episodes: 2, rows: 3, list: validList },
+        }),
+      ),
+    ).toEqual({ ok: true });
+
+    const badEpisodes = validate(
+      outcomeEvent({
+        unsticks: { episodes: 1, rows: 3, list: validList },
+      }),
+    );
+    expect(badEpisodes.ok).toBe(false);
+    expect(badEpisodes.reason).toContain("unsticks");
+
+    const badRows = validate(
+      outcomeEvent({
+        unsticks: { episodes: 2, rows: 2, list: validList },
+      }),
+    );
+    expect(badRows.ok).toBe(false);
+    expect(badRows.reason).toContain("unsticks");
+
+    const badCommits = validate(
+      outcomeEvent({
+        unsticks: {
+          episodes: 1,
+          rows: 0,
+          list: [{ ...validList[0], commits: 0 }],
+        },
+      }),
+    );
+    expect(badCommits.ok).toBe(false);
+
+    const badNonAscii = validate(
+      outcomeEvent({
+        unsticks: {
+          episodes: 1,
+          rows: 1,
+          list: [{ ...validList[0], commits: 1, episode: "ep-🚀" }],
+        },
+      }),
+    );
+    expect(badNonAscii.ok).toBe(false);
+
+    const badLong = validate(
+      outcomeEvent({
+        unsticks: {
+          episodes: 1,
+          rows: 1,
+          list: [{ ...validList[0], commits: 1, modelAfter: "m".repeat(129) }],
+        },
+      }),
+    );
+    expect(badLong.ok).toBe(false);
+  });
+
+  it("workflowTelemetry includes manager unstick count when outcome carries unsticks", () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-unsticks-wft-"));
+    try {
+      const withPath = path.join(dir, "with.jsonl");
+      const withRow = outcomeEvent({
+        ts: 5000,
+        run: { parentSha: "sha-u1" },
+        unsticks: { episodes: 2, rows: 3, list: validList },
+      });
+      fs.writeFileSync(withPath, `${JSON.stringify(withRow)}\n`);
+      const withSummary = workflowTelemetry(foldFrom([withPath]), "build");
+      const unsticksLine = withSummary.lines.find((l) => l.startsWith("| unsticks.episodes "));
+      expect(unsticksLine).toBeDefined();
+      expect(unsticksLine).toContain("| 2 |");
+
+      const withoutPath = path.join(dir, "without.jsonl");
+      const withoutRow = outcomeEvent({
+        ts: 5001,
+        run: { parentSha: "sha-u2" },
+      });
+      fs.writeFileSync(withoutPath, `${JSON.stringify(withoutRow)}\n`);
+      const withoutSummary = workflowTelemetry(foldFrom([withoutPath]), "build");
+      expect(withoutSummary.lines.some((l) => l.startsWith("| unsticks.episodes "))).toBe(false);
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 87ce6593b..c4c949654 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -668,6 +668,21 @@ export const MODEL_ENTRY_AGENT = /^[A-Za-z0-9._:-]{1,128}$/;
 /** A `ModelEntry` model or effort: printable ASCII, 1-128 characters. */
 export const MODEL_ENTRY_TEXT = /^[\x20-\x7e]{1,128}$/;
 
+export interface UnstickEpisodeStat {
+  episode: string;
+  commits: number;
+  effortBefore: string;
+  effortAfter: string;
+  modelBefore: string;
+  modelAfter: string;
+}
+
+export interface UnsticksBlock {
+  episodes: number;
+  rows: number;
+  list: UnstickEpisodeStat[];
+}
+
 export const OUTCOME_ENDINGS: Set<string> = new Set(["done", "close-failed", "held"]);
 
 // outcome — one row per WORKFLOW RUN, keyed by (repo, by.workflow, run.parentSha), written
@@ -706,6 +721,8 @@ export interface OutcomePayload {
   context?: ContextBlock;
   /** One entry for the main chat and one per subagent prompt; absent on older rows. */
   models?: ModelEntry[];
+  /** Manager unstick episodes recorded in `status.jsonl` during this run; omitted when 0. */
+  unsticks?: UnsticksBlock;
   ship?: { coverage?: { unit?: CoverageStats; integration?: CoverageStats; e2e?: CoverageStats } };
 }
 
@@ -1982,6 +1999,59 @@ export function validate(event: unknown): ValidationResult {
         }
       }
     }
+    const unsticks = e["unsticks"];
+    if (unsticks !== undefined) {
+      if (!isObj(unsticks) || !Array.isArray(unsticks["list"])) {
+        return {
+          ok: false,
+          reason: "outcome unsticks must be an object with episodes, rows, and a list array",
+        };
+      }
+      const episodes = unsticks["episodes"];
+      const rows = unsticks["rows"];
+      const list = unsticks["list"];
+      if (typeof episodes !== "number" || !Number.isInteger(episodes) || episodes < 0) {
+        return { ok: false, reason: "outcome unsticks.episodes must be a non-negative integer" };
+      }
+      if (typeof rows !== "number" || !Number.isInteger(rows) || rows < 0) {
+        return { ok: false, reason: "outcome unsticks.rows must be a non-negative integer" };
+      }
+      if (episodes !== list.length) {
+        return {
+          ok: false,
+          reason: `outcome unsticks.episodes (${episodes}) must match list.length (${list.length})`,
+        };
+      }
+      let commitSum = 0;
+      for (const [i, item] of list.entries()) {
+        if (!isObj(item)) {
+          return { ok: false, reason: `outcome unsticks.list[${i}] must be an object` };
+        }
+        const commits = item["commits"];
+        if (typeof commits !== "number" || !Number.isInteger(commits) || commits < 1) {
+          return {
+            ok: false,
+            reason: `outcome unsticks.list[${i}].commits must be a positive integer`,
+          };
+        }
+        commitSum += commits;
+        for (const f of ["episode", "effortBefore", "effortAfter", "modelBefore", "modelAfter"]) {
+          const val = item[f];
+          if (typeof val !== "string" || !MODEL_ENTRY_TEXT.test(val)) {
+            return {
+              ok: false,
+              reason: `outcome unsticks.list[${i}].${f} must be printable ASCII of 1-128 characters`,
+            };
+          }
+        }
+      }
+      if (rows !== commitSum) {
+        return {
+          ok: false,
+          reason: `outcome unsticks.rows (${rows}) must match sum of list commits (${commitSum})`,
+        };
+      }
+    }
     const outcomeCompProblem = compactionBoundsProblem("outcome", e);
     if (outcomeCompProblem !== undefined) return { ok: false, reason: outcomeCompProblem };
     const cov = field(e["ship"], "coverage");
@@ -2578,6 +2648,7 @@ export function workflowTelemetry(result: FoldFromResult, workflow?: string): Te
     show("ledgers.friction.added", (r) => r.ledgers?.friction?.added);
     show("ledgers.deferrals.added", (r) => r.ledgers?.deferrals?.added);
     show("ledgers.failures.added", (r) => r.ledgers?.failures?.added);
+    show("unsticks.episodes", (r) => r.unsticks?.episodes);
   }
 
   // Compliance — this run's rows: the run row's run.parentSha, else the newest
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index b7edf5666..c1c24f0f8 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -151,7 +151,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:

<!-- prettier-ignore -->
 | Kind | Fields (beyond the top section) |
 | --- | --- |
 | `counter` | `summary`, `run:{parentSha}`, `counter:{name, value:number, source:"model-self-report"\|"shell-bus"}`. |
-| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
+| `outcome` | `summary`, `run:{parentSha, pr?}` (`pr` ship-only), `time` (`null` = no start row), `ending:"done"\|"close-failed"\|"held"` (`close-failed` = work done, its close's CI never started; `held` = a local build that published nothing), `publish?:boolean` (a build's resolved publish value; `false` with `held`), `lines?\|null`, `steps?`, `ci?`, `ledgers:{deferrals:{repo,added?}, failures:{repo,added?}, friction:{added?}}` (`repo` = the repo's distinct folded entries at close, not lines; `added` = distinct keys this run added — rows of `by.workflow` at or after its start; absent when the start is unknown), `plan?` (plan / build / ship), `build?` (build), `compactions?:number` and `compactionRulesRereads?:number` (non-negative integers, `compactionRulesRereads <= compactions`), `context?:{host:"claude-code"\|"antigravity", byAgent:{<agent type>:{peak, runs}}, compactions?:number, compactionRulesRereads?:number}` (on Claude Code, the run's subagents per agent type: `runs` = subagents with a model call in the run, `peak` = largest input + cache write + cache read tokens of one model call in the run, read at close from the subagent transcripts of the closing Claude chat and of every chat the run's `session` status rows name; on Antigravity 2.0, `byAgent.orchestrator` holds `runs` = conversations with a model call in the run and `peak` = largest input + cache read tokens of one model call, read from the conversation's `conversations/<conversationId>.db`, else from its `brain/<conversationId>/.system_generated/logs/transcript.jsonl` (`PLANNER_RESPONSE` calls), under `~/.gemini/antigravity`, `~/.gemini/antigravity-cli`, `~/.gemini/antigravity-ide` and `ANTIGRAVITY_APP_DATA_DIR`, across the closing conversation and every Antigravity conversation the run's `session` status rows name; each call counts when its own timestamp falls between the run's start and the close; absent on other hosts or with no data; `bkit stats` judges peaks against 160,000 tokens), `models?:[{role:"main"\|"subagent", host, model, effort, agent, source:"read"\|"matched"\|"configured"}]` (one `main` entry per chat of the run, with the model and effort of most of its model calls in the run, a tie to the later call, and one `subagent` entry per subagent chat with a model call in the run, with its agent; `read` = a chat the run's `session` status rows or the closing chat name, `matched` = a chat in the run's repo that starts the run's workflow for the run's issue at a time inside the run, searched on the hosts the run's `session` status rows or the closing chat name, or on Claude Code and Codex only when they name none, `configured` = an agent call in a main chat whose subagent chat was not read, from the agent file bkit installed for that host; `host` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`, from the chat, else from a `session` status row naming a host whose chat was not read; a `session` row with `platform` `unknown` gives no entry; `model`, `effort` and `agent` are `null` when the host's files do not hold them; `agent` is letters, digits and `._:-` of 1-128 characters, and `model` and `effort` are printable ASCII of 1-128 characters: the close writes any other value as `null`, and `validate` refuses a row that holds one; a `configured` entry names its `agent` only when bkit's agent file for it was found; `bkit stats` shows each run's first `main` entry), `unsticks?:{episodes, rows, list:[{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` (optional manager unstick summary built from active-run `directed-fix` rows with `by: manager`, omitted when zero episodes occurred; `episodes` equals `list.length`, `rows` equals the sum of `commits`, each `commits` is a positive integer, and each string field is printable ASCII of 1-128 characters), `ship?:{coverage?:{unit?,integration?,e2e?}}` (each `{lines,branches,functions,statements}` %; a tier absent when its coverage report is not produced). The close's CI dispatch re-appends it: dispatch added to `ci`, `summary` updated, `ending` `close-failed` when CI never started; newer row supersedes (§ Identity / Dedup). |
 | `compliance` | `summary`, `run:{parentSha}`, `rule:{id, verdict:"pass"\|"fail"\|"n/a", evidence?}` (`evidence` on fail rows). |
 | `friction` | `key`, `category` (§ Categories), `scope:"bkit-repo"\|"consumer"\|"universal"`, `severity`, `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append; see § Updating a Row), `confidence?:number`, `lastConfirmed?:number`, `recurrenceCount?:number`. |
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
diff --git a/.bkit/version b/.bkit/version
index bd1af4567..6d264b626 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "12ba1b731b8899687aed6e7efef185ba5bc66ecf56e981f0856e8a24884461ca",
+    ".bkit/jsonl.md": "2c4723f25d1b8408199209bd68c2d8132591540b1dd3b4b363bb008661883b25",
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "5fe8205c7d597e44aee5875ae5dda228358a29a030d9fe2d8fa5c41966d8fd7c",
+    ".bkit/workflows.md": "d88c900967a31e49e3f44624b35cfddce4b88b433cff020a374996006a0c37e8",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index aa3227624..dd398e7e0 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -298,9 +298,9 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Shape | Meaning |
 | --- | --- | --- |
-| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings as `package.json` gave them when the run started; `counters route` reads them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
+| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, strategy?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
-| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group). Written by Build's `bkit decisions route` and Debug's and Ship's `bkit counters grant`; counted by `counters route` / `counters max` and `challenge merge --round` (§ Ask points). Not folded. |
+| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written by Build's `bkit decisions route` and by `bkit counters grant`; counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
 | `workflow-done` | `{type, workflow, at}` | Terminal — sets the run's `status` to `DONE`. |
 | `workflow-failed` | `{type, workflow, at}` | Terminal — sets the run's `status` to `FAILED`. |
@@ -309,7 +309,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
@@ -1067,6 +1067,11 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
   | `recommend` | `try-again` when `closing`, else `stop`; `null` on `first-round` and `unknown` |
 
 - **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
+- **Manager unstick escalation (`bkit.workflows.<workflow>.escalate`):** Every phase workflow (`design`, `plan`, `build`, `debug`, `ship`) carries an explicit `escalate` block `{ "ask": true, "maxEscalate": 2 }` seeded by `bkit install` and `bkit upgrade`.
+  - Runtime reads are strict with no hidden fallback default; `bkit check` raises `bkit-escalate-settings-invalid` on invalid values, and `workflows start` freezes a valid setting into `workflow-started.limits["<workflow>.escalate"]`.
+  - `bkit counters escalate --file= --workflow=` counts distinct `episode` ids across active-run `directed-fix` rows with `by: manager` (excluding `by: owner`), exiting 0 when below the effective limit, 1 at the cap (`route: "ask-owner"` with `question` and `grantCommand` when `ask` is true and not headless, else `route: "fail"`), 3 on missing or malformed status rows (including missing `episode`), and 5 when the `escalate` setting is missing or invalid.
+  - `bkit counters grant --point=<workflow>.escalate` always enforces owner-only authorization regardless of `ask`: it requires an `owner-answer` row (`by: owner` or omitted, never `by: manager`) strictly after an `owner-pause` row with `reason: escalate` and strictly after any prior `allowance-granted` row for `<workflow>.escalate`. Each grant adds one allowance (raising `maxEscalate: 0` to 1).
+  - In a managed run (`<git-common-dir>/bkit-outbox/manage/*/active` present), `bkit workflows fail` checks the cap before writing or tearing down the lock and session folder unless `--escalate-declined` is passed. It exits 8 with `handoff: "manager"` while episodes remain or `handoff: "owner"` at the cap when `ask` is true, and exits 17 when the `escalate` setting is missing or invalid. Unmanaged runs and pre-lock failures skip the hand-off check.
 
 ### `/bkit-debug` — 11 steps
 
diff --git a/DETAILS.md b/DETAILS.md
index d2de14010..ccfe23348 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,15 +349,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2526 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2530 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
diff --git a/dist/commands/analysis.js b/dist/commands/analysis.js
index 44ceffafe..a59219479 100644
--- a/dist/commands/analysis.js
+++ b/dist/commands/analysis.js
@@ -437,6 +437,43 @@ export function computeRunHosts(rows) {
     }
     return out;
 }
+/** Aggregate manager unstick episodes, commit rows, and before/after transitions. */
+export function computeUnstickStats(outcomeRows) {
+    let runs = 0;
+    let episodes = 0;
+    let rows = 0;
+    const byKey = new Map();
+    for (const r of outcomeRows) {
+        const u = r.unsticks;
+        if (u === undefined || u.episodes <= 0)
+            continue;
+        runs += 1;
+        episodes += u.episodes;
+        rows += u.rows;
+        for (const ep of u.list) {
+            const key = `${ep.effortBefore}\0${ep.effortAfter}\0${ep.modelBefore}\0${ep.modelAfter}`;
+            const cur = byKey.get(key);
+            if (cur) {
+                cur.episodes += 1;
+            }
+            else {
+                byKey.set(key, {
+                    effortBefore: ep.effortBefore,
+                    effortAfter: ep.effortAfter,
+                    modelBefore: ep.modelBefore,
+                    modelAfter: ep.modelAfter,
+                    episodes: 1,
+                });
+            }
+        }
+    }
+    const transitions = [...byKey.values()].sort((a, b) => b.episodes - a.episodes ||
+        a.effortBefore.localeCompare(b.effortBefore) ||
+        a.effortAfter.localeCompare(b.effortAfter) ||
+        a.modelBefore.localeCompare(b.modelBefore) ||
+        a.modelAfter.localeCompare(b.modelAfter));
+    return { runs, episodes, rows, transitions };
+}
 export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
     return {
         outcomes: outcomeRows.length,
@@ -449,6 +486,7 @@ export function computeRunFigures(outcomeRows, counterRows, complianceRows, chat
         agentContext: computeAgentContext(outcomeRows),
         compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
         hosts: computeRunHosts(outcomeRows),
+        unsticks: computeUnstickStats(outcomeRows),
     };
 }
 function runFigureLines(label, f) {
@@ -480,6 +518,9 @@ function runFigureLines(label, f) {
             lines.push(`  v${v.version}: ${(v.passRate * 100).toFixed(1)}% pass (${v.totalRuns} runs)`);
         }
     }
+    if (f.unsticks.episodes > 0) {
+        lines.push(`${p} Manager unsticks: ${f.unsticks.episodes} episodes across ${f.unsticks.runs} runs (${f.unsticks.rows} commit rows)`);
+    }
     const { compactions, rereads, rate } = f.compactionRereads;
     lines.push(`[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`);
     return lines;
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index bb5f56a44..8dc077d31 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -937,25 +937,18 @@ export function outboxRoot(cwd) {
     const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
     return common ? path.join(common, "bkit-outbox") : null;
 }
-/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active` (fail-closed). */
+/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active`. */
 export function isManagedRun(cwd) {
     const outbox = outboxRoot(cwd);
     if (outbox === null)
         return false;
     const dir = path.join(outbox, "manage");
-    let parents;
-    try {
-        parents = fs.readdirSync(dir);
-    }
-    catch {
+    if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory())
         return false;
-    }
-    for (const parent of parents) {
-        try {
-            if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false }))
-                return true;
-        }
-        catch {
+    for (const parent of fs.readdirSync(dir, { withFileTypes: true })) {
+        if (!parent.isDirectory())
+            continue;
+        if (fs.lstatSync(path.join(dir, parent.name, "active"), { throwIfNoEntry: false })) {
             return true;
         }
     }
diff --git a/dist/commands/stats.js b/dist/commands/stats.js
index b330b286c..84866970b 100644
--- a/dist/commands/stats.js
+++ b/dist/commands/stats.js
@@ -114,6 +114,17 @@ function runFigureSections(f, source) {
             h.source,
         ])));
     }
+    if (f.unsticks.episodes > 0) {
+        out.push("### Manager unsticks", "");
+        out.push(`${f.unsticks.episodes} ${f.unsticks.episodes === 1 ? "episode" : "episodes"} across ${f.unsticks.runs} ${f.unsticks.runs === 1 ? "run" : "runs"} (${f.unsticks.rows} commit ${f.unsticks.rows === 1 ? "row" : "rows"}).`, "");
+        out.push(...table(["Effort before", "Effort after", "Model before", "Model after", "Episodes"], f.unsticks.transitions.map((t) => [
+            t.effortBefore,
+            t.effortAfter,
+            t.modelBefore,
+            t.modelAfter,
+            t.episodes,
+        ])));
+    }
     const { compactionRereads } = f;
     out.push("### Post-compaction rules re-reads", "");
     if (compactionRereads.rate === null) {
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 816a02c96..e32fdc0e3 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -177,13 +177,13 @@ export function checkEscalateCap(o) {
     }
     const rows = readStatusRows(o.file);
     const activeRows = activeEscalateRunRows(rows, o.workflow);
-    let used;
-    try {
-        used = managerUnstickEpisodes(activeRows, { strict: true }).length;
-    }
-    catch (err) {
-        throw new CommandError(EXIT_NO_STATUS, err instanceof Error ? err.message : String(err));
+    const missingEpisode = activeRows.find((r) => r.type === "directed-fix" &&
+        r.by === "manager" &&
+        (typeof r.episode !== "string" || r.episode.trim() === ""));
+    if (missingEpisode !== undefined) {
+        throw new CommandError(EXIT_NO_STATUS, 'directed-fix row (by=manager) is missing required non-empty "episode"');
     }
+    const used = managerUnstickEpisodes(activeRows, { strict: true }).length;
     const frozen = frozenEscalateSetting(o.file, o.workflow);
     let setting;
     let limitsFrom;
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 1ddabdde9..f9f4cad9d 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -6,6 +6,7 @@ import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionItems, gateRerunAtCounts, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
@@ -609,6 +610,19 @@ export function buildSummary(input) {
         ...legacy,
     ];
     out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
+    const statusRows = input.rows.filter((r) => typeof r.type === "string");
+    const unsticks = managerUnstickEpisodes(statusRows);
+    if (unsticks.length > 0) {
+        const commitRows = unsticks.reduce((sum, ep) => sum + ep.commits.length, 0);
+        const cell = (v) => oneLine(v).replace(/\|/g, "\\|") || "-";
+        const pair = (before, after) => before || after ? `${cell(before)} → ${cell(after)}` : "-";
+        out.push("", "## Manager Unsticks", "", `Episodes: ${unsticks.length} (${commitRows} commit ${commitRows === 1 ? "row" : "rows"}).`, "", "| Episode | Step | Effort | Model | Commits | Files | Why |", "| --- | --- | --- | --- | --- | --- | --- |");
+        for (const ep of unsticks) {
+            const commits = ep.commits.map((c) => `\`${cell(c)}\``).join(", ") || "-";
+            const files = ep.files.map((f) => `\`${cell(f)}\``).join(", ") || "-";
+            out.push(`| \`${cell(ep.episode)}\` | ${cell(ep.step)} | ${pair(ep.effortBefore, ep.effortAfter)} | ${pair(ep.modelBefore, ep.modelAfter)} | ${commits} | ${files} | ${cell(ep.why)} |`);
+        }
+    }
     out.push("", "## Steps", "", "| Step | Verdict | Failures | Attempts | Artifact |", "| --- | --- | --- | --- | --- |");
     for (const g of groups) {
         const { row } = lastOf(g);
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 46ed34720..1a500b52b 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -22,7 +22,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
+import { appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
 import { compareTs, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
@@ -1303,7 +1303,28 @@ export function closeWorkflow(cwd, o, log) {
     const startAt = started?.at;
     const startMs = startAt ? Date.parse(startAt) : NaN;
     const startKnown = Number.isFinite(startMs) ? startMs : undefined;
-    const runRowsOf = startAt === undefined ? [] : runStatusRows(readStatusEvents(where.status), workflow, startAt);
+    const allCloseRows = readStatusEvents(where.status);
+    const runRowsOf = startAt === undefined ? [] : runStatusRows(allCloseRows, workflow, startAt);
+    let startedIdx = -1;
+    if (startAt !== undefined) {
+        for (let i = allCloseRows.length - 1; i >= 0; i -= 1) {
+            const r = allCloseRows[i];
+            if (r && r.type === "workflow-started" && r.workflow === workflow && r.at === startAt) {
+                startedIdx = i;
+                break;
+            }
+        }
+    }
+    const unstickCandidateRows = startAt === undefined
+        ? []
+        : allCloseRows.filter((r, idx) => {
+            const row = r;
+            if (row.workflow !== undefined && row.workflow !== workflow)
+                return false;
+            if (typeof row.at === "string")
+                return row.at >= startAt;
+            return startedIdx >= 0 && idx > startedIdx;
+        });
     const base = typeof started?.parentSha === "string" ? started.parentSha : "";
     const lines = o.squashSha
         ? runLines(where.tree, `${o.squashSha}^`, o.squashSha)
@@ -1355,6 +1376,30 @@ export function closeWorkflow(cwd, o, log) {
             workflow,
             log,
         });
+    const unstickEpisodes = managerUnstickEpisodes(unstickCandidateRows);
+    const plainUnstickText = (value, fallback) => {
+        const ascii = value
+            .replace(/[^\x20-\x7e]+/g, " ")
+            .trim()
+            .slice(0, 128)
+            .trim();
+        return ascii.length > 0 ? ascii : fallback;
+    };
+    const unsticksList = unstickEpisodes.map((ep) => ({
+        episode: plainUnstickText(ep.episode, "unknown"),
+        commits: Math.max(1, ep.commits.length),
+        effortBefore: plainUnstickText(ep.effortBefore, "unknown"),
+        effortAfter: plainUnstickText(ep.effortAfter, "unknown"),
+        modelBefore: plainUnstickText(ep.modelBefore, "unknown"),
+        modelAfter: plainUnstickText(ep.modelAfter, "unknown"),
+    }));
+    const unsticks = unsticksList.length > 0
+        ? {
+            episodes: unsticksList.length,
+            rows: unsticksList.reduce((sum, ep) => sum + ep.commits, 0),
+            list: unsticksList,
+        }
+        : undefined;
     const outcomeRow = {
         kind: "outcome",
         by,
@@ -1375,6 +1420,7 @@ export function closeWorkflow(cwd, o, log) {
             : {}),
         ...(context === undefined ? {} : { context }),
         ...(models === undefined ? {} : { models }),
+        ...(unsticks === undefined ? {} : { unsticks }),
         ...(cov ? { ship: { coverage: cov } } : {}),
     };
     const stats = path.join(where.tree, ".bkit", "stats.jsonl");
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 51cfa0bf8..33ea23775 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -1257,6 +1257,59 @@ export function validate(event) {
                 }
             }
         }
+        const unsticks = e["unsticks"];
+        if (unsticks !== undefined) {
+            if (!isObj(unsticks) || !Array.isArray(unsticks["list"])) {
+                return {
+                    ok: false,
+                    reason: "outcome unsticks must be an object with episodes, rows, and a list array",
+                };
+            }
+            const episodes = unsticks["episodes"];
+            const rows = unsticks["rows"];
+            const list = unsticks["list"];
+            if (typeof episodes !== "number" || !Number.isInteger(episodes) || episodes < 0) {
+                return { ok: false, reason: "outcome unsticks.episodes must be a non-negative integer" };
+            }
+            if (typeof rows !== "number" || !Number.isInteger(rows) || rows < 0) {
+                return { ok: false, reason: "outcome unsticks.rows must be a non-negative integer" };
+            }
+            if (episodes !== list.length) {
+                return {
+                    ok: false,
+                    reason: `outcome unsticks.episodes (${episodes}) must match list.length (${list.length})`,
+                };
+            }
+            let commitSum = 0;
+            for (const [i, item] of list.entries()) {
+                if (!isObj(item)) {
+                    return { ok: false, reason: `outcome unsticks.list[${i}] must be an object` };
+                }
+                const commits = item["commits"];
+                if (typeof commits !== "number" || !Number.isInteger(commits) || commits < 1) {
+                    return {
+                        ok: false,
+                        reason: `outcome unsticks.list[${i}].commits must be a positive integer`,
+                    };
+                }
+                commitSum += commits;
+                for (const f of ["episode", "effortBefore", "effortAfter", "modelBefore", "modelAfter"]) {
+                    const val = item[f];
+                    if (typeof val !== "string" || !MODEL_ENTRY_TEXT.test(val)) {
+                        return {
+                            ok: false,
+                            reason: `outcome unsticks.list[${i}].${f} must be printable ASCII of 1-128 characters`,
+                        };
+                    }
+                }
+            }
+            if (rows !== commitSum) {
+                return {
+                    ok: false,
+                    reason: `outcome unsticks.rows (${rows}) must match sum of list commits (${commitSum})`,
+                };
+            }
+        }
         const outcomeCompProblem = compactionBoundsProblem("outcome", e);
         if (outcomeCompProblem !== undefined)
             return { ok: false, reason: outcomeCompProblem };
@@ -1731,6 +1784,7 @@ export function workflowTelemetry(result, workflow) {
         show("ledgers.friction.added", (r) => r.ledgers?.friction?.added);
         show("ledgers.deferrals.added", (r) => r.ledgers?.deferrals?.added);
         show("ledgers.failures.added", (r) => r.ledgers?.failures?.added);
+        show("unsticks.episodes", (r) => r.unsticks?.episodes);
     }
     // Compliance — this run's rows: the run row's run.parentSha, else the newest
     // same-workflow compliance group.
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 6bbc75b9f..b059c6bc6 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,15 +127,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2526 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2530 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
@@ -236,11 +236,11 @@ flowchart LR
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
-    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>52 symbols · 1 files"]
+    n_bkit_core_engine_commands_analysis[".bkit/core/engine/commands/analysis<br/>55 symbols · 1 files"]
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>139 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>141 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -312,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>120 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>121 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
       end
     end
@@ -378,8 +378,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_workflows -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ef0c5fe4e..146f60772 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -45,6 +45,8 @@ flowchart LR
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
+| Status `workflow-started` `limits["<workflow>.escalate"]` | Optional `{ask: boolean, maxEscalate: number}` | No | Frozen at run start when `bkit.workflows.<workflow>.escalate` is present and valid in `package.json`, with no runtime fallback default (`1188-engine-escalate-setting-and-handoff` in [decisions.jsonl](decisions.jsonl)). |
+| Ledger `outcome.unsticks` | Optional `{episodes, rows, list: [{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` | No | Persisted on `.bkit/stats.jsonl` `outcome` rows by `bkit workflows close` when at least one manager `directed-fix` episode occurred in the run, and omitted when zero occurred. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
 
 **Indices and access.** The CLI reads and folds ledger files. The writer holds a file lock for append, compact and union. Filesystem permissions and repository access control who can read a checkout. Each ledger kind has designated writers. [Ledger types, fields and writers](../.bkit/jsonl.md)
diff --git a/docs/observability.md b/docs/observability.md
index c7a9d07e5..bf862f3ef 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -102,6 +102,8 @@ A `bkit` command that fails before any write prints a structured error with `eff
 
 **Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped.
 
+**Manager unsticks in the run summary and managed Failure Path hand-off.** When active-run `directed-fix` (`by: manager`) rows exist in `status.jsonl`, `bkit workflows summary` emits `## Manager Unsticks` with distinct episode count, commit row count, step, effort and model before and after, commits, files and why, omitting the section when zero episodes exist and excluding `by: owner` rows. In a managed run, `bkit workflows fail` exits 8 (`handoff: "manager"` or `"owner"`) before writing or releasing the lock while episodes remain or owner confirmation is needed, and exits 17 when `bkit.workflows.<workflow>.escalate` is missing or invalid.
+
 ## Log Format
 
 `.bkit/core/engine/shared/log-prefix.ts` supplies the install-side prefix. The noun/verb dispatcher in `.bkit/core/engine/commands/lib.ts` uses `logTag(noun)` and separate stdout and stderr writers. A diagnostic identifies the subsystem and the event. Keep credentials, personal identifiers and raw provider payloads out of diagnostics. Private harvest inputs and tracker attribution have separate handling in `docs/security.md` § PII.
@@ -126,7 +128,7 @@ Compliance grader stderr. Canonical grep patterns:
 
 ### `[bkit-telemetry]` prefix
 
-`bkit workflows close` writes the `counter` + `outcome` rows via `bkit ledgers append --ledger=stats`; a failed append is logged (`telemetryWritten` false), the close continues. `bkit runs dispatch` re-appends the outcome with its CI dispatch, fail-open too. Grep patterns:
+`bkit workflows close` writes the `counter` + `outcome` rows via `bkit ledgers append --ledger=stats`; a failed append is logged (`telemetryWritten` false), the close continues. `bkit runs dispatch` re-appends the outcome with its CI dispatch, fail-open too. When `outcome.unsticks` is present, the close markdown table from `workflowTelemetry` includes an `unsticks.episodes` row alongside the run's other metrics. Grep patterns:
 
 - `[bkit-telemetry] stats rows not written: {reason}` — close append failed (row refused or file write failed).
 - `[bkit-telemetry] stats.jsonl not found — no telemetry rows yet` — in the close `report` when the ledger is absent.
@@ -182,7 +184,7 @@ Run-completeness check (`checks/status-holes.ts`, `bkit completeness check`). Ad
 
 ### `[bkit-stats]` prefix
 
-`bkit stats` stderr; the report itself goes to stdout and `.bkit/stats.md`. Always exits 0.
+`bkit stats` stderr; the report itself goes to stdout and `.bkit/stats.md`. Always exits 0. When a source's outcomes record manager unsticks, the report emits `### Manager unsticks` with episode, run and commit row totals plus a before/after effort and model transition table, and omits the section when zero episodes are recorded.
 
 - `[bkit-stats] wrote .bkit/stats.md` — report written.
 - `[bkit-stats] stats error (fail-open): {message}` — unhandled error; nothing written.
