diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 2d9e94c62..237cac0ee 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -205,6 +205,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 91f089b79..6007c69d0 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -200,6 +200,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 290cddffb..e512632b8 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -159,7 +159,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the goal, when one decided). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer`, or `decision-answer` by `owner\|manager` without `why: rerun`, whichever comes first, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
@@ -437,7 +437,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - A `directed-signoff` row records what was said and never ticks a box or satisfies a human sign-off gate.
 - `redTest` names the test that fails before a code fix, or `none` for a docs or help-text fix.
 - Write one row per commit. Every row of one episode carries the same `episode`, so counters group distinct `episode` values rather than rows.
-- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
+- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. A wait also ends at the first `decision-answer` by `owner` or `manager`, other than an automatic re-run (`why: rerun`), when that row comes first. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
 - A manager records an act on the owner's behalf with `by: owner` and `via: manager`, and records its own act with `by: manager`.
 
 **Field names:**
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 0e74d345c..2a98e7550 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
-| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. The wait ends at the next `owner-answer`, or the next `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first. Step minutes skip it. |
+| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to this row or to a `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
diff --git a/.bkit/core/engine/commands/workflow/time-split.test.ts b/.bkit/core/engine/commands/workflow/time-split.test.ts
index 05bdf2c14..50ef7b519 100644
--- a/.bkit/core/engine/commands/workflow/time-split.test.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.test.ts
@@ -282,4 +282,91 @@ describe("time-split", () => {
     expect(lockWaitSpans).toEqual([[T0 + 2 * MIN, T0 + 5 * MIN]]);
     expect(testSpans).toEqual([]);
   });
+
+  it("closes an owner pause on the first owner decision-answer", () => {
+    const answer = (min: number) => ({
+      type: "decision-answer",
+      workflow: "build",
+      at: isoAt(min),
+      file: "build-decision-1-1.md",
+      q: 1,
+      answer: "Accept",
+      by: "owner",
+    });
+    const paused: Array<Record<string, unknown>> = [
+      // No pause is open yet, so this answer adds no stop.
+      answer(1),
+      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
+      answer(12),
+    ];
+    const closed = [
+      {
+        start: T0 + 5 * MIN,
+        end: T0 + 12 * MIN,
+        ms: 7 * MIN,
+        open: false,
+        reason: "decision",
+      },
+    ];
+    expect(ownerStops(paused)).toEqual(closed);
+
+    const later = [
+      ...paused,
+      answer(20),
+      { type: "owner-answer", workflow: "build", at: isoAt(30) },
+    ];
+    expect(ownerStops(later)).toEqual(closed);
+  });
+
+  it("closes an owner pause on a manager decision-answer, not on a worker or rerun row", () => {
+    const unanswered: Array<Record<string, unknown>> = [
+      { type: "owner-pause", workflow: "build", at: isoAt(5), reason: "decision" },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(8),
+        point: "plan-review",
+        question: "Which option?",
+        chose: "A",
+        reason: "recommended",
+        by: "worker",
+        why: "headless",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(10),
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Try again",
+        by: "owner",
+        why: "rerun",
+      },
+    ];
+    expect(ownerStops(unanswered)).toEqual([
+      { start: T0 + 5 * MIN, end: null, ms: null, open: true, reason: "decision" },
+    ]);
+
+    const answered = [
+      ...unanswered,
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: isoAt(16),
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Accept",
+        by: "manager",
+      },
+    ];
+    expect(ownerStops(answered)).toEqual([
+      {
+        start: T0 + 5 * MIN,
+        end: T0 + 16 * MIN,
+        ms: 11 * MIN,
+        open: false,
+        reason: "decision",
+      },
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/time-split.ts b/.bkit/core/engine/commands/workflow/time-split.ts
index d98828ebc..78a37fadb 100644
--- a/.bkit/core/engine/commands/workflow/time-split.ts
+++ b/.bkit/core/engine/commands/workflow/time-split.ts
@@ -176,8 +176,17 @@ function spansTotalMs(spans: Span[]): number {
   return total;
 }
 
+function endsOwnerStop(r: Record<string, unknown>): boolean {
+  if (r.type === "owner-answer") return true;
+  return (
+    r.type === "decision-answer" && (r.by === "owner" || r.by === "manager") && r.why !== "rerun"
+  );
+}
+
 /**
- * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Owner pause stops. A stop runs from an `owner-pause` row to the next `owner-answer` row, or to
+ * the next `decision-answer` row by the owner or the manager that is not an automatic re-run,
+ * whichever comes first.
  * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
  * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
  */
@@ -194,7 +203,7 @@ export function ownerStops(
       if (open === null) {
         open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
       }
-    } else if (r.type === "owner-answer" && open !== null) {
+    } else if (open !== null && endsOwnerStop(r)) {
       const end = Math.max(open.start, at);
       stops.push({
         start: open.start,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4b770e77e..4cd48b68e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -13,3 +13,5 @@
 {"schema":3,"ts":1798585825947,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798585825947}
 {"schema":3,"ts":1798585850983,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":45,"lastConfirmed":1798585850983}
 {"schema":3,"ts":1798586453885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":16,"lastConfirmed":1798586453885}
+{"schema":3,"ts":1798586540609,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798586540609}
+{"schema":3,"ts":1798588165979,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798588165979}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index c45fa35c7..f866333d1 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -159,7 +159,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
 | `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the goal, when one decided). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Cursor, or an Antigravity call naming no step with a time); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
-| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
+| `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer`, or `decision-answer` by `owner\|manager` without `why: rerun`, whichever comes first, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
 
 ## Who Wrote It — `by.step` vs `by.subagent` vs `by.model`
@@ -437,7 +437,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 - A `directed-signoff` row records what was said and never ticks a box or satisfies a human sign-off gate.
 - `redTest` names the test that fails before a code fix, or `none` for a docs or help-text fix.
 - Write one row per commit. Every row of one episode carries the same `episode`, so counters group distinct `episode` values rather than rows.
-- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
+- `owner-pause` and `owner-answer` stay hand-written under their exact names because the engine reads them to measure owner wait time. A wait also ends at the first `decision-answer` by `owner` or `manager`, other than an automatic re-run (`why: rerun`), when that row comes first. `owner-answer` accepts an optional `by` (`owner|manager`), and a row without it means `owner`.
 - A manager records an act on the owner's behalf with `by: owner` and `via: manager`, and records its own act with `by: manager`.
 
 **Field names:**
diff --git a/.bkit/version b/.bkit/version
index 8a8f784ab..342c91f7e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
+    ".bkit/jsonl.md": "8513402dc7a9ffc377648c4cdabef93015fafe9858077a24a666d377d2d7d87a",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
+    ".bkit/workflows.md": "c86c0e5b8c71fe4e00df4132e27ead59e6828e4ac1a48866dcc33221bc2f73e4",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6b97f9c9c..b0a4f1121 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -312,8 +312,8 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
-| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. The wait ends at the next `owner-answer`, or the next `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first. Step minutes skip it. |
+| `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to this row or to a `decision-answer` by `owner` or `manager` other than an automatic re-run, whichever comes first (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index fac909681..0360f5106 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -209,6 +209,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index df5ec70ca..560a7afcb 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -194,6 +194,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index c78a7d8cf..c52f1fb38 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -193,6 +193,7 @@ $ARGUMENTS
      - Word each predicted question as a condition with a limit. Anything beyond the limit is a new question.
      - Never ask for a word-limit raise in advance, or for acceptance of a finding, gap or failed check that nobody has seen yet.
      - Close with one line per build: `should run to landing` or `will probably stop at {point}`. Run the builds with no open question first.
+   - Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`.
    - Post one new comment per issue concerned, never in the status comment. Questions on several issues or the whole run go on the parent.
      - Do the same for a one-off request made during the run and for a later approval of a protected edit. **If** no child issue owns the question → say so in the comment.
      - Post the comment before you ask in chat. Open each question in chat with `Q7 — {issue link and full title} → {question comment link}`, ahead of its options or diff.
diff --git a/dist/commands/workflow/time-split.js b/dist/commands/workflow/time-split.js
index e877961d5..87afdba5f 100644
--- a/dist/commands/workflow/time-split.js
+++ b/dist/commands/workflow/time-split.js
@@ -135,8 +135,15 @@ function spansTotalMs(spans) {
     }
     return total;
 }
+function endsOwnerStop(r) {
+    if (r.type === "owner-answer")
+        return true;
+    return (r.type === "decision-answer" && (r.by === "owner" || r.by === "manager") && r.why !== "rerun");
+}
 /**
- * Owner pause stops from `owner-pause` / `owner-answer` rows.
+ * Owner pause stops. A stop runs from an `owner-pause` row to the next `owner-answer` row, or to
+ * the next `decision-answer` row by the owner or the manager that is not an automatic re-run,
+ * whichever comes first.
  * Consecutive `owner-pause` rows while already paused coalesce into the same stop.
  * When `closeOpenAtMs` is provided, an unanswered stop closes at that timestamp (still marked `open: true`).
  */
@@ -152,7 +159,7 @@ export function ownerStops(rows, closeOpenAtMs) {
                 open = { start: at, reason: typeof r.reason === "string" ? r.reason : null };
             }
         }
-        else if (r.type === "owner-answer" && open !== null) {
+        else if (open !== null && endsOwnerStop(r)) {
             const end = Math.max(open.start, at);
             stops.push({
                 start: open.start,
diff --git a/docs/observability.md b/docs/observability.md
index 156f65fab..766c807fe 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -432,7 +432,7 @@ pnpm harvest --rescan    # after a change to how the scan counts: re-read every
   - `ending`: last end row (a close after it writes its own). `close-failed` = work done, close failed (CI never started, or a failed row), until a later close starts CI → `done`. No end row → `decision-pause` (`build-decision-*.md` `Status: OPEN`), else `stopped`. `held` = the last `workflow-done` row says `ending: held`, which marks a local build that published nothing. That row and the `outcome` row also carry `publish: false`. `ci` = each close's CI dispatch.
   - Active minutes: chat spans (main + subagents) split at gaps over 5 min; a run's = overlap with the spans of counted chats naming its issue (command or summary), excluding recorded `ownerWait` pauses and keeping recorded `tests` and `lockWait` intervals immune to 5-minute idle gaps; per step too.
   - Steps: count, total minutes (since the previous status row; `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped), active minutes; `steps.total` beside `steps.byStep`.
-  - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, with its reason; open stops marked; minutes since the same log's previous run.
+  - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first, with its reason; open stops marked; minutes since the same log's previous run.
   - Lines (build, debug): git first → last `run.parentShas`, first-parent, cut at merges (dev syncs out); `lines.total` beside code / tests / docs; `docs/plans/**` and jsonl ledgers out.
   - Build: verify rounds (verdict, failures, test-order gaps in the `` `kind` `` and older `` `kind` xN `` formats), gaps-remediate strategy, holistic verdict, challenge findings by severity (the tasks `bkit challenge merge` appended, plus its LOW deferral rows), the challenge size gate (small skips challenge-1; `bkit stats` counts runs by size), task reds. An earlier build's report counts only if written before the next build started, else `null`.
   - Plan: `plan.total` (tasks, kb) beside `plan.groups`, each with per-task tests and test files (from `TEST FIRST`; `null` without it), read between the plan's `bkit:group` / `bkit:task` markers. Old-format runs: `plan.subPlans` (`null` before `Test first`), complexity check verdict and tasks checked. Report: groups, tasks without tests, median / p90 / max, tasks per count, an old-format check's `Session Fit Estimate` quoted from the local file (never stored).
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index f265e90a7..7a225d4d3 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -94,8 +94,9 @@
  *            time.totalMinutes only
  *   owner    waitBeforeMinutes (since the folder's previous run's last row; null for its first),
  *            total {stops, minutes}, stops [{minutes, open, reason}]: one stop per `owner-pause`
- *            up to the next `owner-answer`, a pause inside an open stop joining it; an open stop
- *            has null minutes
+ *            up to the next `owner-answer`, or to the next `decision-answer` by the owner or the
+ *            manager that is not an automatic re-run, whichever comes first; a pause inside an
+ *            open stop joins it; an open stop has null minutes
  *   usage    {total, main, agents}, each {turns, tokens}: the sum of the `usage.byRun` entries
  *            of the chats that worked on it; null when none did or one has no split
  *   lines    build and debug runs: total {added, deleted, changed, files}, code, tests, docs
@@ -1454,10 +1455,11 @@ const runSessions = (run) =>
   uniq(run.rows.filter((r) => r.type === "session" && r.session).map((r) => r.session));
 
 /**
- * The owner's waits in a run, from its `owner-pause` / `owner-answer` rows. A stop runs from a
- * pause to the next answer; a pause while a stop is open is the same stop. A stop still open
- * has `minutes: null`. `waitBeforeMinutes` = time since the folder's previous run's last row,
- * null for the folder's first run.
+ * The owner's waits in a run. A stop runs from an `owner-pause` row to the next `owner-answer`,
+ * or to the next `decision-answer` by the owner or the manager that is not an automatic re-run,
+ * whichever comes first; a pause while a stop is open is the same stop. A stop still open has
+ * `minutes: null`. `waitBeforeMinutes` = time since the folder's previous run's last row, null
+ * for the folder's first run.
  */
 export function ownerBlock(run, prev) {
   const failedAt = run.end?.type === "workflow-failed" ? msOf(run.end.at) : undefined;
@@ -3610,7 +3612,7 @@ export function renderReport(ledgerRows, names, now = Date.now(), logDirs = new
   out.push(
     "### Tokens and owner waits per run\n\n" +
       "The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). " +
-      "**Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n",
+      "**Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.\n",
   );
   const mOf = (u) => (u ? M(u.tokens.read) : "-");
   out.push(
diff --git a/scripts/harvest/bkit-harvest.test.mjs b/scripts/harvest/bkit-harvest.test.mjs
index 78ba4b858..fb2c1d0cc 100644
--- a/scripts/harvest/bkit-harvest.test.mjs
+++ b/scripts/harvest/bkit-harvest.test.mjs
@@ -3225,6 +3225,32 @@ await test("run row records owner waits and stops", () => {
   assert.deepEqual(w, [], "no roots, no windows");
 });
 
+await test("an owner stop ends at the decision-answer row", () => {
+  const dir = path.join(tmp, "owner-decision", "docs", "plans", "202610", "logs", "650-answer");
+  fs.mkdirSync(dir, { recursive: true });
+  const rows = [
+    status(0, "workflow-started", { workflow: "build" }),
+    status(2, "owner-pause", { workflow: "build", reason: "decision" }),
+    status(9, "decision-answer", {
+      workflow: "build",
+      file: "build-decision-1-1.md",
+      q: 1,
+      answer: "Accept",
+      by: "owner",
+    }),
+    step(20, "build", "build-decision"),
+    status(21, "workflow-done", { workflow: "build" }),
+  ];
+  fs.writeFileSync(path.join(dir, "status.jsonl"), rows.join(""));
+  const [build] = runRows(dir, { slug: "acme/widget", root: null }, []);
+  assert.deepEqual(build.owner, {
+    waitBeforeMinutes: null,
+    total: { stops: 1, minutes: 7 },
+    stops: [{ minutes: 7, open: false, reason: "decision" }],
+  });
+  assert.deepEqual(validateTotals(build), { ok: true });
+});
+
 await test("MARK_ROWS is the engine's", async () => {
   const timeSplit = await import("../../.bkit/core/engine/commands/workflow/time-split.ts");
   assert.equal(MARK_ROWS, timeSplit.MARK_ROWS);
diff --git a/scripts/harvest/fixtures/five-hosts-stats.md b/scripts/harvest/fixtures/five-hosts-stats.md
index ce646c8d6..74889d810 100644
--- a/scripts/harvest/fixtures/five-hosts-stats.md
+++ b/scripts/harvest/fixtures/five-hosts-stats.md
@@ -100,7 +100,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -230,7 +230,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -373,7 +373,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -505,7 +505,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
@@ -649,7 +649,7 @@ _none yet_
 
 ### Tokens and owner waits per run
 
-The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` / `owner-answer` rows (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
+The last 30 runs. **Tokens read, M**: the run's own model calls in the chats that worked on it, each call counted by its own time (`-` = a chat without that split, or a host that records no call times). **Owner stops**: waits for the owner's answers, from the run's `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first (`+ open` = still waiting). **Wait before**: minutes since the feature's previous run ended.
 
 _none yet_
 
