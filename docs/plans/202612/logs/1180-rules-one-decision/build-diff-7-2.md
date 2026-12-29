diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
index 1010da76e..d200b8c5e 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
@@ -62,7 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -72,7 +72,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md b/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
index 3b4f56cb7..a07534f0b 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
@@ -82,6 +82,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-failures.md b/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
index 33ae8adad..4ef2534fa 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
@@ -83,6 +83,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md b/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
index 41cd387ef..96404e65e 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
@@ -71,6 +71,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index e71e5f175..fb00d22e5 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -412,6 +412,14 @@ describe("debug readers and the ledger corrector respect owner decisions", () =>
     ).toBe(true);
   });
 
+  it("the decisions corrector reports a stale owner decision as a finding and writes nothing", () => {
+    const lines = own(`${PR}/bkit-utility-update-decisions.md`);
+    expect(
+      lines.some((l) => both(l, /\bowner\b/i, /looks stale/i, /finding/i)),
+      "an owner row that looks stale is reported as a finding for the owner, with nothing written",
+    ).toBe(true);
+  });
+
   it("debug diagnosis reads decisions and remediation names decision provenance", () => {
     const diagnose = own(`${PR}/bkit-debug-failure-diagnose.md`);
     expect(
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 6f2da5661..74ec95dc5 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3966,4 +3966,17 @@ describe("a pause whose loop took an automatic Stop", () => {
     expect(String(rows[0]!.answer)).toMatch(/^Stop — recommended; applied without asking/);
     expect(rows[1]).toMatchObject({ q: 1, by: "owner" });
   });
+
+  it("a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again", async () => {
+    const { root, out } = await stoppedPause();
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const again = await run(
+      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      root,
+    );
+    expect(again.code, again.err).toBe(4);
+    expect(again.json).toMatchObject({ hardBlockers: [1] });
+    expect(again.json.loop).not.toBe("Stop");
+    expect(statusRows(out).filter((r) => r.type === "decision-answer")).toHaveLength(1);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index dd0a7a224..df8ae4452 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -53,6 +53,7 @@ import {
   EXIT_NO_STATUS,
   gateRerun,
   letterAt,
+  loopAutoStopped,
   loopItemOf,
   newPauseProblem,
   PROVENANCE_VERSION,
@@ -941,6 +942,23 @@ export const decisionsCommand: CommandSpec = {
             return EXIT_BAD_DECISION;
           }
           const runtime = classifyAt(ctx.cwd);
+          // A live session resuming a stopped loop asks the stopped question instead of stopping again.
+          if (
+            !headlessRun(ctx.cwd) &&
+            pause.items.find((i) => i.n === 1)?.decision === null &&
+            loopAutoStopped(readIf, file)
+          ) {
+            ctx.emit({
+              status: statusNow(),
+              applied: [],
+              hardBlockers: [1],
+              loop: null,
+              fixNow: [],
+              recorded: 0,
+            });
+            ctx.log("hard blockers need the owner: Q1 (its loop already took an automatic Stop)");
+            return EXIT_HARD_BLOCKERS;
+          }
           const r = applyRecommendations(
             pause.items,
             undecidedBesidesLoop(readIf, file).hasLoop,
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index a7126486b..b82896dd4 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -4041,6 +4041,67 @@ describe("bkit ledgers append --ledger=decisions provenance", () => {
     expect(JSON.stringify(rowsIfAny(r))).not.toMatch(/"decided":\{"by":"owner"/);
   });
 
+  it("an agent revision of an owner decision key is refused before any write", async () => {
+    const r = repo();
+    const first = await appendOwned(r, [dec({ key: "owner-pick" })], ["--step=3"]);
+    expect(first.code, first.err).toBe(0);
+    expect(rowsOf(r)[0]).toMatchObject({ key: "owner-pick", decided: { by: "owner" } });
+    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
+
+    const agentId = await invoke(r, "build", "build-plan-tests", [
+      "--agent=bkit-plan-generate",
+      "--observed-model=m",
+      "--host=claude",
+      "--configured-model=sonnet",
+    ]);
+    const revised = await appendDecisions(
+      r,
+      [{ kind: "decision", key: "owner-pick", summary: "an agent changed it" }],
+      [`--invocation=${agentId}`, "--step=3"],
+    );
+    expect(revised.code, "an agent revision over an owner row is refused").toBe(EXIT_ROW_REFUSED);
+    expect(revised.err).toContain("owner-pick");
+    expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
+    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=owner-pick"]);
+    expect(q.json.rows[0]).toMatchObject({ decided: { by: "owner" } });
+  });
+
+  it("a decisions-corrector revision through its own standalone invocation is never stamped owner", async () => {
+    const r = repo();
+    const out: string[] = [];
+    const err: string[] = [];
+    await runCommand(
+      [
+        "status",
+        "invocation",
+        "--standalone=utility",
+        "--name=bkit-utility-update-decisions",
+        "--json",
+      ],
+      COMMANDS,
+      {
+        classicVerbs: new Set(["status"]),
+        cwd: r,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      },
+    );
+    // A refused invocation issues no id, so the append below finds none and writes nothing.
+    const issued = { invocation: "none", ...JSON.parse(["{}", ...out].at(-1)!) } as {
+      invocation: string;
+    };
+    const id = issued.invocation;
+    const res = await appendDecisions(
+      r,
+      [{ kind: "decision", key: "corrected-pick", summary: "a corrected decision" }],
+      [`--invocation=${id}`, "--step=3"],
+    );
+    const written = rowsIfAny(r).filter((x) => x.key === "corrected-pick");
+    expect(
+      written.map((row) => (row.decided as { by?: string } | undefined)?.by),
+      res.err,
+    ).not.toContain("owner");
+  });
+
   describe("Integration: append to the run summary", () => {
     // Two runs of one workflow and feature, each with its own status log.
     const STATUS_A = "docs/plans/202611/logs/860-x/status.jsonl";
@@ -4100,6 +4161,21 @@ describe("bkit ledgers append --ledger=decisions provenance", () => {
     }
     const count = (text: string, needle: string) => text.split(needle).length - 1;
 
+    it("an in-run decision append without --operation finishes a failed journal link on retry without a second revision", async () => {
+      const r = repo();
+      put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
+      const id = await issue(r, STATUS_B);
+      const statusFile = path.join(r, STATUS_B);
+      fs.chmodSync(statusFile, 0o444);
+      const failed = await decide(r, id, "journal-pick");
+      fs.chmodSync(statusFile, 0o644);
+      expect(failed.code, "the journal write fails after the ledger append").not.toBe(0);
+      const retry = await decide(r, id, "journal-pick");
+      expect(retry.code, retry.err).toBe(0);
+      expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHaveLength(1);
+      expect(count(await section(r, STATUS_B), "journal-pick")).toBe(1);
+    });
+
     it("real appended decision revisions reach only their run summary after resume", async () => {
       const r = repo();
       put(r, STATUS_A, started("2026-11-09T10:00:00Z"));
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 377a690ba..e3980cf64 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -1993,6 +1993,17 @@ export function appendLedgerRows(
           ...(options.goal === undefined ? {} : { goal: options.goal }),
         };
       }
+      if (decision && !unattributed && (row["decided"] as { by?: unknown }).by === "agent") {
+        let winner: Record<string, unknown> | undefined;
+        for (const p of prior as Array<Record<string, unknown>>) {
+          if (p["kind"] !== "decision" || p["key"] !== row["key"]) continue;
+          if (winner === undefined || Number(p["ts"]) >= Number(winner["ts"])) winner = p;
+        }
+        if ((winner?.["decided"] as { by?: unknown } | undefined)?.by === "owner")
+          throw refuse(
+            `decision ${String(row["key"])} is an owner decision: an agent never revises it; the departure goes to the owner`,
+          );
+      }
       if (row["status"] === undefined && defaultStatus(String(row["kind"])) === "OPEN")
         row["status"] = "OPEN";
       const v = validate(row);
@@ -2158,6 +2169,7 @@ export function appendLedgerRows(
  * ts) is not written twice, so a replay finishes a missing link without a second one.
  */
 function journalDecisions(file: string, workflow: string, run: Invocation, r: AppendResult): void {
+  const operation = r.receipt?.operation;
   try {
     const known = readStatusRows(file).filter((row) => row.type === DECISION_LEDGER_APPEND_ROW);
     for (const rev of r.revisions) {
@@ -2181,7 +2193,7 @@ function journalDecisions(file: string, workflow: string, run: Invocation, r: Ap
   } catch (err) {
     throw new CommandError(
       EXIT_STAGE,
-      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the call with the same --operation to finish the link`,
+      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the identical call${operation === undefined ? "" : ` (operation ${operation})`} to finish the link`,
     );
   }
 }
@@ -2227,9 +2239,13 @@ function append(ctx: RunContext): number {
     if (stepNo !== 6 && goalFlag !== undefined)
       throw new CommandError(EXIT.USAGE, "--goal belongs to --step=6 only");
   }
+  const operationFlag = str(ctx.flags.operation);
+  // An in-run decision append always gets a durable operation, so a failed run link is finished by repeating the call.
   const request = {
-    operation: str(ctx.flags.operation),
-    issueOperation: ctx.flags.issueOperation === true,
+    operation: operationFlag,
+    issueOperation:
+      ctx.flags.issueOperation === true ||
+      (ledger === "decisions" && ctx.invocation?.scope === "run" && operationFlag === undefined),
     ...(stepNo === undefined ? {} : { step: stepNo }),
     ...(goalFlag === undefined ? {} : { goal: goalFlag }),
   };
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index c6c8e9c47..399749981 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -274,6 +274,20 @@ interface Folded {
 const lastOf = <T>(rows: StatusRow[], type: string): T | null =>
   (rows.filter((r) => r.type === type).at(-1) as T | undefined) ?? null;
 
+/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
+const isAutomaticStop = (r: StatusRow): boolean =>
+  r.type === "decision-answer" &&
+  Number(r.q) === 1 &&
+  r.by === "headless" &&
+  /^Stop — recommended; applied without asking/.test(String(r.answer));
+
+/** Whether the pause's loop question already holds an automatic `Stop` row. */
+export function loopAutoStopped(read: ReadText, rel: string): boolean {
+  const rows = decisionRows(read, rel);
+  const first = rows.findIndex((r) => r.type === "decision-counts");
+  return first >= 0 && rows.some((r, k) => k > first && isAutomaticStop(r));
+}
+
 function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly = false): Folded {
   const text = read(rel) ?? "";
   const rows = decisionRows(read, rel, answersOf);
@@ -328,13 +342,7 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
   for (const [k, r] of rows.entries()) {
     if (!settles || k <= firstCounts || r.type !== "decision-answer") continue;
     // The automatic `Stop` at a loop question stays a row, but only a session's owner answer settles it.
-    if (
-      loop !== undefined &&
-      Number(r.q) === 1 &&
-      r.by === "headless" &&
-      /^Stop — recommended; applied without asking/.test(String(r.answer)) &&
-      (live ??= !headlessRun(process.cwd()))
-    )
+    if (loop !== undefined && isAutomaticStop(r) && (live ??= !headlessRun(process.cwd())))
       continue;
     answers.set(Number(r.q), r as DecisionAnswerRow);
   }
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 35af425d9..0e599983c 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2057,6 +2057,15 @@ describe("bkit status invocation", () => {
       observedModel: "unavailable",
     });
   });
+  it("a standalone invocation named for a shipped subagent without --agent is refused", async () => {
+    const root = runRepo();
+    const bare = await run(
+      ["status", "invocation", "--standalone=utility", "--name=bkit-utility-update-decisions"],
+      root,
+    );
+    expect(bare.code).not.toBe(0);
+    expect(bare.json?.invocation).toBeUndefined();
+  });
   it("registers the no-plan conversion step", async () => {
     const root = runRepo([started("build", "2026-11-09T10:00:00Z")]);
     const convert = await run(
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index faee3d1ef..79fbf182c 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -7,6 +7,7 @@ import * as path from "node:path";
 import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
 import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
 import { resolveGitSha } from "../../ledgers/telemetry.js";
+import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import {
   activeDoneSteps,
@@ -681,6 +682,11 @@ export const statusCommand: CommandSpec = {
             throw new CommandError(EXIT.USAGE, `--name "${name}" is not an audit or utility name`);
           if (group !== undefined || attempt !== undefined)
             throw new CommandError(EXIT.USAGE, "--standalone has no group or attempt");
+          if (agent === null && fs.existsSync(path.join(getPromptsRoot(), `${name}.md`)))
+            throw new CommandError(
+              EXIT.USAGE,
+              `--name ${name} is a shipped subagent: add --agent=${name} so its rows carry the agent's attribution`,
+            );
           inv = {
             scope: "outbox",
             workflow: null,
diff --git a/.bkit/core/prompts/bkit-utility-update-decisions.md b/.bkit/core/prompts/bkit-utility-update-decisions.md
index d663ae3c9..483e796c2 100644
--- a/.bkit/core/prompts/bkit-utility-update-decisions.md
+++ b/.bkit/core/prompts/bkit-utility-update-decisions.md
@@ -64,7 +64,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -74,7 +74,7 @@ autoCompactWindow: 300000
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.bkit/core/prompts/bkit-utility-update-deferrals.md b/.bkit/core/prompts/bkit-utility-update-deferrals.md
index 7e31f40d8..5072b337b 100644
--- a/.bkit/core/prompts/bkit-utility-update-deferrals.md
+++ b/.bkit/core/prompts/bkit-utility-update-deferrals.md
@@ -117,6 +117,7 @@ autoCompactWindow: 300000
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.bkit/core/prompts/bkit-utility-update-failures.md b/.bkit/core/prompts/bkit-utility-update-failures.md
index d6b003c1a..889686f82 100644
--- a/.bkit/core/prompts/bkit-utility-update-failures.md
+++ b/.bkit/core/prompts/bkit-utility-update-failures.md
@@ -118,6 +118,7 @@ autoCompactWindow: 300000
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.bkit/core/prompts/bkit-utility-update-knowledge.md b/.bkit/core/prompts/bkit-utility-update-knowledge.md
index 810e3f152..8c3a26f9d 100644
--- a/.bkit/core/prompts/bkit-utility-update-knowledge.md
+++ b/.bkit/core/prompts/bkit-utility-update-knowledge.md
@@ -73,6 +73,7 @@ autoCompactWindow: 300000
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8480f43e4..bb44743b0 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -97,3 +97,4 @@
 {"schema":3,"ts":1796951271470,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":19,"lastConfirmed":1796951271470}
 {"schema":3,"ts":1796956821778,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":6,"lastConfirmed":1796956821778}
 {"schema":3,"ts":1796966630776,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate-holistic with exit 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` \"lost work › a failed or timed-out git status check counts as at risk\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a4135ae1c5ab9c6d222f5c4931465d3abbf8ba7a"},"recurrenceCount":2,"lastConfirmed":1796966630776}
+{"schema":3,"ts":1796972841207,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":5,"lastConfirmed":1796972841207}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 6a4063239..d7b1fd025 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12594,8 +12594,8 @@ Report to the caller, never into the file: the original vs new line / word count
 - source: `.bkit/core/prompts/bkit-utility-update-decisions.md`
 
 ```text
-An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
-Add `--agent=bkit-utility-update-decisions` to it.
+An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
+Add `--agent=bkit-utility-update-decisions`.
 ```
 
 #### bkit-utility-update-deferrals
@@ -12603,7 +12603,7 @@ Add `--agent=bkit-utility-update-decisions` to it.
 - source: `.bkit/core/prompts/bkit-utility-update-deferrals.md`
 
 ```text
-
+Add `--agent=bkit-utility-update-deferrals`.
 ```
 
 #### bkit-utility-update-documentation
@@ -12625,6 +12625,7 @@ Record the coverage result in `Project Documentation Coverage`, one row per topi
 
 ```text
 [discovered-bugs] For `category` `testing`, the winning row's `updates` is the flake count. Only a landed deterministic fix counts as done, never a recent green run.
+Add `--agent=bkit-utility-update-failures`.
 ```
 
 #### bkit-utility-update-knowledge
@@ -12632,7 +12633,7 @@ Record the coverage result in `Project Documentation Coverage`, one row per topi
 - source: `.bkit/core/prompts/bkit-utility-update-knowledge.md`
 
 ```text
-
+Add `--agent=bkit-utility-update-knowledge`.
 ```
 
 #### bkit-utility-update-roadmap
diff --git a/.bkit/version b/.bkit/version
index b3ee8f574..b7e147c41 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -143,22 +143,22 @@
     ".codex/agents/bkit-utility-compress-markdown.toml": "a739e73e2a3adc56459a7cccfbd33e8a99ae95bc68a88f9c94c6fa285b43c3b5",
     ".codex/agents/bkit-utility-update-documentation.toml": "c0c6dc243db4d22f7879d1a66db3a037b9e609f6dbdefbf20e075ffb4f1921db",
     ".codex/hooks.json": "91cec42cdf47514eebf2ba7c48de319c12b2fdb8f58270cd28bd2b659362cae1",
-    ".opencode/agents/bkit-utility-update-decisions.md": "ed227781608c63c9c5188e30ab72a74a17df095a86a4c98c025ce7c91c8b65ff",
-    ".opencode/agents/bkit-utility-update-deferrals.md": "66a43d3f26c35dcacc1e8681d3ff8fea526568ffc57c9e1268b33fe3ca1ef726",
-    ".opencode/agents/bkit-utility-update-failures.md": "f345188b7f5b89c24c4ea7ca26eff6da3b133704a549abd011d48ea01d06e534",
-    ".opencode/agents/bkit-utility-update-knowledge.md": "aa19f45d23d4acb865c9f6a861502de7745660165c57912750b51f1f3a657b3f",
-    ".codex/agents/bkit-utility-update-decisions.toml": "52fa518e5f1a7fb06a5551be889e555455a2499a28f65e9183304413b3e0f0df",
-    ".codex/agents/bkit-utility-update-deferrals.toml": "80b90a99dbe677fff4d279ff1bfd1abb59b1e9c70031c188c61ae716090a3512",
-    ".codex/agents/bkit-utility-update-failures.toml": "030ccb62a8df51ea47da219665e9778773e53babd0a199d1d73278520e80e6cf",
-    ".codex/agents/bkit-utility-update-knowledge.toml": "86c9003a0a21671b7f47303996dce90d46bfa45458711fe263b3a31dc8f927b0",
-    ".claude/agents/bkit-utility-update-decisions.md": "e467705a9dc4db60221fc9134c75363e10171d6c0ed01631b8d32e2582c460ca",
-    ".cursor/agents/bkit-utility-update-decisions.md": "70dcafad7032e7bb2d1608f14d6fb9858726f865fd08caac72a49ea49ce97c31",
-    ".claude/agents/bkit-utility-update-deferrals.md": "ec582b0b254b5bc8e892514e4cec614ef02b5c90d5347d1bbffcd83d4807a8ce",
-    ".cursor/agents/bkit-utility-update-deferrals.md": "2f73b3793cbb5c4c1ab9e739d631a846ce054f9d1e488afd297e4b1300d5fef3",
-    ".claude/agents/bkit-utility-update-failures.md": "aba210c2db920d39082ef4b1d3774388db12efde0613de2d47680d55c8650a87",
-    ".cursor/agents/bkit-utility-update-failures.md": "39616709d48ee0be09ca6add8c74ea4ba835cc9078f6753bf717710a75988fa0",
-    ".claude/agents/bkit-utility-update-knowledge.md": "f42ede4d42e70c380d292f8cbbfeb744c11c8c51d9ff0f8c91d5d9c6e4c3c287",
-    ".cursor/agents/bkit-utility-update-knowledge.md": "56864e41a6b175676da77923918c0ce6b0618c2a60362491ba4c121ffb83de4d",
+    ".opencode/agents/bkit-utility-update-decisions.md": "185a37b6d877f3a895fea24e168800c58e7eb113cd03029a5130188c0e62ff5c",
+    ".opencode/agents/bkit-utility-update-deferrals.md": "114c95a2cd1d8c43668f45c8172b58864e83754aa0b84bcd8f6e5615c9169128",
+    ".opencode/agents/bkit-utility-update-failures.md": "e7290dd6f48f72bd893e697c3042f9e938ce8275f407d324d7d0138e1f916db7",
+    ".opencode/agents/bkit-utility-update-knowledge.md": "e34d353cf34d50e8c92e316ecd0c174a8e4c963cd60e429f667482c3313f0e34",
+    ".codex/agents/bkit-utility-update-decisions.toml": "26d3e1e4f65d02ccacc0048ec6e322508c0b53b7eb5d0b33fe6eea2fa52a5a97",
+    ".codex/agents/bkit-utility-update-deferrals.toml": "1c2dcad67b8d48ac6de4e982388f183d70a7a0cba3e1eb5d33ee4a388d2f7b7e",
+    ".codex/agents/bkit-utility-update-failures.toml": "35b5052f2e9a08468f23a4279f7a9f089a32ea409866135029d6178c27521fe4",
+    ".codex/agents/bkit-utility-update-knowledge.toml": "b92ea70dd8df667121601a3f9ddc5c2f7fdf17ab0f3fede33866297e615aa0bc",
+    ".claude/agents/bkit-utility-update-decisions.md": "a6ef8210ba899113a0b82fb4abc8a58046699591a4155964a7a42f25faf6738c",
+    ".cursor/agents/bkit-utility-update-decisions.md": "44498cc928f8a455359390ad9ce76f5810e07d8fd6240a9f06fca3612ca773a0",
+    ".claude/agents/bkit-utility-update-deferrals.md": "fbf56736c73ebcc6b2b979d4f9651365472b1409692c92093bc740cb1ee4ec30",
+    ".cursor/agents/bkit-utility-update-deferrals.md": "1afa7c14f9facfd49118de24c8756527267b44661a92d439209542ad5a1d6d80",
+    ".claude/agents/bkit-utility-update-failures.md": "89aa156c3af875ddd7622cb59510556d1875854fc5dca2e94f4e29de305b94fb",
+    ".cursor/agents/bkit-utility-update-failures.md": "e44254963382a1d11a5f12f3569163ed187fd14d9d109b6e4ec837b3be519c7a",
+    ".claude/agents/bkit-utility-update-knowledge.md": "f2eaa2b439f5a83928ad3205cf55b108c0abc4fcd73606bb428d244dc6534e22",
+    ".cursor/agents/bkit-utility-update-knowledge.md": "f3ac36b0345a7a4d04069fba02c823a3d357c6af9fb5d9a0f904f6e2f77844b7",
     ".opencode/agents/bkit-audit-generate.md": "626853a123c75767f4f9fdc26f99539abc95b4a9d35a2824c9c889d8770b802a",
     ".codex/agents/bkit-audit-generate.toml": "057008e1abf559e9a1ec6fa70dd2d440a67523a41750ade405e327022c2a8266",
     "docs/templates/bkit-plan.md": "d2ada93f73e9ce7beaed1f0566b4daa23c4497cf934cd7a02ce066373cd3482f",
diff --git a/.claude/agents/bkit-utility-update-decisions.md b/.claude/agents/bkit-utility-update-decisions.md
index 5337a649c..27d4ad25e 100644
--- a/.claude/agents/bkit-utility-update-decisions.md
+++ b/.claude/agents/bkit-utility-update-decisions.md
@@ -65,7 +65,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -75,7 +75,7 @@ autoCompactWindow: 300000
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.claude/agents/bkit-utility-update-deferrals.md b/.claude/agents/bkit-utility-update-deferrals.md
index aa8b179d0..71def3a3b 100644
--- a/.claude/agents/bkit-utility-update-deferrals.md
+++ b/.claude/agents/bkit-utility-update-deferrals.md
@@ -85,6 +85,7 @@ autoCompactWindow: 300000
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.claude/agents/bkit-utility-update-failures.md b/.claude/agents/bkit-utility-update-failures.md
index d8377d492..137925f41 100644
--- a/.claude/agents/bkit-utility-update-failures.md
+++ b/.claude/agents/bkit-utility-update-failures.md
@@ -86,6 +86,7 @@ autoCompactWindow: 300000
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.claude/agents/bkit-utility-update-knowledge.md b/.claude/agents/bkit-utility-update-knowledge.md
index be66f4369..78a457723 100644
--- a/.claude/agents/bkit-utility-update-knowledge.md
+++ b/.claude/agents/bkit-utility-update-knowledge.md
@@ -74,6 +74,7 @@ autoCompactWindow: 300000
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.codex/agents/bkit-utility-update-decisions.toml b/.codex/agents/bkit-utility-update-decisions.toml
index 2d0af55e0..d57fa7042 100644
--- a/.codex/agents/bkit-utility-update-decisions.toml
+++ b/.codex/agents/bkit-utility-update-decisions.toml
@@ -52,7 +52,7 @@ developer_instructions = """
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -62,7 +62,7 @@ developer_instructions = """
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.codex/agents/bkit-utility-update-deferrals.toml b/.codex/agents/bkit-utility-update-deferrals.toml
index bc562af7f..e4d4b8887 100644
--- a/.codex/agents/bkit-utility-update-deferrals.toml
+++ b/.codex/agents/bkit-utility-update-deferrals.toml
@@ -70,6 +70,7 @@ developer_instructions = """
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.codex/agents/bkit-utility-update-failures.toml b/.codex/agents/bkit-utility-update-failures.toml
index 3d4d8c95f..fce33a108 100644
--- a/.codex/agents/bkit-utility-update-failures.toml
+++ b/.codex/agents/bkit-utility-update-failures.toml
@@ -71,6 +71,7 @@ developer_instructions = """
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.codex/agents/bkit-utility-update-knowledge.toml b/.codex/agents/bkit-utility-update-knowledge.toml
index 125f7c246..2e609dbad 100644
--- a/.codex/agents/bkit-utility-update-knowledge.toml
+++ b/.codex/agents/bkit-utility-update-knowledge.toml
@@ -61,6 +61,7 @@ developer_instructions = """
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.cursor/agents/bkit-utility-update-decisions.md b/.cursor/agents/bkit-utility-update-decisions.md
index 20a4919b4..7b26d8607 100644
--- a/.cursor/agents/bkit-utility-update-decisions.md
+++ b/.cursor/agents/bkit-utility-update-decisions.md
@@ -62,7 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -72,7 +72,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.cursor/agents/bkit-utility-update-deferrals.md b/.cursor/agents/bkit-utility-update-deferrals.md
index 18bca9874..37d84368d 100644
--- a/.cursor/agents/bkit-utility-update-deferrals.md
+++ b/.cursor/agents/bkit-utility-update-deferrals.md
@@ -82,6 +82,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.cursor/agents/bkit-utility-update-failures.md b/.cursor/agents/bkit-utility-update-failures.md
index c4948f898..b94822363 100644
--- a/.cursor/agents/bkit-utility-update-failures.md
+++ b/.cursor/agents/bkit-utility-update-failures.md
@@ -83,6 +83,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.cursor/agents/bkit-utility-update-knowledge.md b/.cursor/agents/bkit-utility-update-knowledge.md
index 14f6e981c..8f60d3a2e 100644
--- a/.cursor/agents/bkit-utility-update-knowledge.md
+++ b/.cursor/agents/bkit-utility-update-knowledge.md
@@ -71,6 +71,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.opencode/agents/bkit-utility-update-decisions.md b/.opencode/agents/bkit-utility-update-decisions.md
index 466028c85..d969bfa45 100644
--- a/.opencode/agents/bkit-utility-update-decisions.md
+++ b/.opencode/agents/bkit-utility-update-decisions.md
@@ -63,7 +63,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy accepted-by-owner) is never corrected or appended: record `owner decision {key} looks stale: {evidence}` as a `Left` finding, and go on with the others.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
@@ -73,7 +73,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/decisions.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` and hold its `invocation`.
-   - Add `--agent=bkit-utility-update-decisions` to it.
+   - Add `--agent=bkit-utility-update-decisions`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.opencode/agents/bkit-utility-update-deferrals.md b/.opencode/agents/bkit-utility-update-deferrals.md
index 176b664fa..b698c22cd 100644
--- a/.opencode/agents/bkit-utility-update-deferrals.md
+++ b/.opencode/agents/bkit-utility-update-deferrals.md
@@ -83,6 +83,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-deferrals` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-deferrals`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.opencode/agents/bkit-utility-update-failures.md b/.opencode/agents/bkit-utility-update-failures.md
index 6d0279083..681c339ad 100644
--- a/.opencode/agents/bkit-utility-update-failures.md
+++ b/.opencode/agents/bkit-utility-update-failures.md
@@ -84,6 +84,7 @@ tools:
    - Keep `status` unchanged on a `summary`-only fix.
 8. For each changed `key`, append a same-`key` row to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-failures` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-failures`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/.opencode/agents/bkit-utility-update-knowledge.md b/.opencode/agents/bkit-utility-update-knowledge.md
index 9edc44fe3..fdba47f2a 100644
--- a/.opencode/agents/bkit-utility-update-knowledge.md
+++ b/.opencode/agents/bkit-utility-update-knowledge.md
@@ -72,6 +72,7 @@ tools:
    - Keep `status` and `classification` unchanged on a `summary`-only fix.
 7. For each changed `key`, append a same-`key` row to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) carrying the updated values.
    - Issue one runless invocation first with `bkit status invocation --standalone=utility --name=bkit-utility-update-knowledge` and hold its `invocation`.
+   - Add `--agent=bkit-utility-update-knowledge`.
    - Pass it as `--invocation` with a fresh `--operation` on each `bkit ledgers append`, and retry a lost response with the same `--operation`; `receipt.replayed: true` means the rows are already on disk.
    - The engine fills `by` and the model fields from the invocation; never write `by` or a model name into a row.
    - Copy unchanged field values verbatim.
diff --git a/DETAILS.md b/DETAILS.md
index 17353c6ba..10199d925 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2217 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2219 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -356,7 +356,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|546| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 86a617bc7..adeb50849 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -36,7 +36,7 @@ import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, newPauseProblem, PROVENANCE_VERSION, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, splitReason, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, PROVENANCE_VERSION, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, splitReason, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, str } from "./status.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
@@ -777,6 +777,21 @@ export const decisionsCommand = {
                         return EXIT_BAD_DECISION;
                     }
                     const runtime = classifyAt(ctx.cwd);
+                    // A live session resuming a stopped loop asks the stopped question instead of stopping again.
+                    if (!headlessRun(ctx.cwd) &&
+                        pause.items.find((i) => i.n === 1)?.decision === null &&
+                        loopAutoStopped(readIf, file)) {
+                        ctx.emit({
+                            status: statusNow(),
+                            applied: [],
+                            hardBlockers: [1],
+                            loop: null,
+                            fixNow: [],
+                            recorded: 0,
+                        });
+                        ctx.log("hard blockers need the owner: Q1 (its loop already took an automatic Stop)");
+                        return EXIT_HARD_BLOCKERS;
+                    }
                     const r = applyRecommendations(pause.items, undecidedBesidesLoop(readIf, file).hasLoop, runtime, runtime === "GITHUB_ACTION" ? "headless" : "ask:false");
                     const why = runtime === "GITHUB_ACTION" ? "headless" : "ask:false";
                     for (const row of r.rows) {
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index c3421b55a..16caa9477 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -1599,6 +1599,17 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
                     ...(options.goal === undefined ? {} : { goal: options.goal }),
                 };
             }
+            if (decision && !unattributed && row["decided"].by === "agent") {
+                let winner;
+                for (const p of prior) {
+                    if (p["kind"] !== "decision" || p["key"] !== row["key"])
+                        continue;
+                    if (winner === undefined || Number(p["ts"]) >= Number(winner["ts"]))
+                        winner = p;
+                }
+                if (winner?.["decided"]?.by === "owner")
+                    throw refuse(`decision ${String(row["key"])} is an owner decision: an agent never revises it; the departure goes to the owner`);
+            }
             if (row["status"] === undefined && defaultStatus(String(row["kind"])) === "OPEN")
                 row["status"] = "OPEN";
             const v = validate(row);
@@ -1735,6 +1746,7 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
  * ts) is not written twice, so a replay finishes a missing link without a second one.
  */
 function journalDecisions(file, workflow, run, r) {
+    const operation = r.receipt?.operation;
     try {
         const known = readStatusRows(file).filter((row) => row.type === DECISION_LEDGER_APPEND_ROW);
         for (const rev of r.revisions) {
@@ -1755,7 +1767,7 @@ function journalDecisions(file, workflow, run, r) {
         }
     }
     catch (err) {
-        throw new CommandError(EXIT_STAGE, `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${err.message}); repeat the call with the same --operation to finish the link`);
+        throw new CommandError(EXIT_STAGE, `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${err.message}); repeat the identical call${operation === undefined ? "" : ` (operation ${operation})`} to finish the link`);
     }
 }
 function append(ctx) {
@@ -1793,9 +1805,12 @@ function append(ctx) {
         if (stepNo !== 6 && goalFlag !== undefined)
             throw new CommandError(EXIT.USAGE, "--goal belongs to --step=6 only");
     }
+    const operationFlag = str(ctx.flags.operation);
+    // An in-run decision append always gets a durable operation, so a failed run link is finished by repeating the call.
     const request = {
-        operation: str(ctx.flags.operation),
-        issueOperation: ctx.flags.issueOperation === true,
+        operation: operationFlag,
+        issueOperation: ctx.flags.issueOperation === true ||
+            (ledger === "decisions" && ctx.invocation?.scope === "run" && operationFlag === undefined),
         ...(stepNo === undefined ? {} : { step: stepNo }),
         ...(goalFlag === undefined ? {} : { goal: goalFlag }),
     };
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 54ea593bb..ab1bb9ce6 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -192,6 +192,17 @@ const isOldLayout = (read, rel, header, rows) => "Status" in header &&
     startedBeforeMarker(read, rel);
 /** The last row of a type, in file order. */
 const lastOf = (rows, type) => rows.filter((r) => r.type === type).at(-1) ?? null;
+/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
+const isAutomaticStop = (r) => r.type === "decision-answer" &&
+    Number(r.q) === 1 &&
+    r.by === "headless" &&
+    /^Stop — recommended; applied without asking/.test(String(r.answer));
+/** Whether the pause's loop question already holds an automatic `Stop` row. */
+export function loopAutoStopped(read, rel) {
+    const rows = decisionRows(read, rel);
+    const first = rows.findIndex((r) => r.type === "decision-counts");
+    return first >= 0 && rows.some((r, k) => k > first && isAutomaticStop(r));
+}
 function foldDecision(read, rel, answersOf, textOnly = false) {
     const text = read(rel) ?? "";
     const rows = decisionRows(read, rel, answersOf);
@@ -243,11 +254,7 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
         if (!settles || k <= firstCounts || r.type !== "decision-answer")
             continue;
         // The automatic `Stop` at a loop question stays a row, but only a session's owner answer settles it.
-        if (loop !== undefined &&
-            Number(r.q) === 1 &&
-            r.by === "headless" &&
-            /^Stop — recommended; applied without asking/.test(String(r.answer)) &&
-            (live ??= !headlessRun(process.cwd())))
+        if (loop !== undefined && isAutomaticStop(r) && (live ??= !headlessRun(process.cwd())))
             continue;
         answers.set(Number(r.q), r);
     }
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 4c560e24c..5fe7232c6 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -5,6 +5,7 @@ import * as path from "node:path";
 import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
 import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
 import { resolveGitSha } from "../../ledgers/telemetry.js";
+import { getPromptsRoot } from "../../shared/package-roots.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, allRunsDoneSteps, appendLine, ENGINE_ROW_TYPES, fold, lastDoneStepAllRuns, lastRun, parseStatusLines, repeatStrategy, runNumber, runOrStepField, statusTimestamp, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
@@ -569,6 +570,8 @@ export const statusCommand = {
                         throw new CommandError(EXIT.USAGE, `--name "${name}" is not an audit or utility name`);
                     if (group !== undefined || attempt !== undefined)
                         throw new CommandError(EXIT.USAGE, "--standalone has no group or attempt");
+                    if (agent === null && fs.existsSync(path.join(getPromptsRoot(), `${name}.md`)))
+                        throw new CommandError(EXIT.USAGE, `--name ${name} is a shipped subagent: add --agent=${name} so its rows carry the agent's attribution`);
                     inv = {
                         scope: "outbox",
                         workflow: null,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index af23ca88d..bfb2050cf 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2217 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2219 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|546| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -288,7 +288,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>138 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>45 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
@@ -368,9 +368,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
+  n_bkit_core_engine_commands_workflow_decisions -->|28| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|27| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 4583a6c62..0f5830538 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,7 +1,7 @@
 {
   "prompts": {
-    "ceiling": 83527,
-    "reason": "1180 group 4: owner Q1 resume rule in build, debug, ship (task 13); --invocation attribution on decision rows (task 17)"
+    "ceiling": 83543,
+    "reason": "1180 group 7: corrector owner-row route restored, --agent lines for the three ledger utilities the new refusal would break"
   },
   "workflows": {
     "ceiling": 56870,
