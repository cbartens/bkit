diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
index 1010da76e..ce507fc79 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
@@ -62,7 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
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
index 377a690ba..228fdda34 100644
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
@@ -2181,7 +2192,7 @@ function journalDecisions(file: string, workflow: string, run: Invocation, r: Ap
   } catch (err) {
     throw new CommandError(
       EXIT_STAGE,
-      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the call with the same --operation to finish the link`,
+      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the identical call to finish the link`,
     );
   }
 }
@@ -2227,9 +2238,13 @@ function append(ctx: RunContext): number {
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
index d663ae3c9..f2a6d6410 100644
--- a/.bkit/core/prompts/bkit-utility-update-decisions.md
+++ b/.bkit/core/prompts/bkit-utility-update-decisions.md
@@ -64,7 +64,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 6a4063239..621757d16 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12594,7 +12594,7 @@ Report to the caller, never into the file: the original vs new line / word count
 - source: `.bkit/core/prompts/bkit-utility-update-decisions.md`
 
 ```text
-An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 Add `--agent=bkit-utility-update-decisions` to it.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index b3ee8f574..f6fbe9ec2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -143,16 +143,16 @@
     ".codex/agents/bkit-utility-compress-markdown.toml": "a739e73e2a3adc56459a7cccfbd33e8a99ae95bc68a88f9c94c6fa285b43c3b5",
     ".codex/agents/bkit-utility-update-documentation.toml": "c0c6dc243db4d22f7879d1a66db3a037b9e609f6dbdefbf20e075ffb4f1921db",
     ".codex/hooks.json": "91cec42cdf47514eebf2ba7c48de319c12b2fdb8f58270cd28bd2b659362cae1",
-    ".opencode/agents/bkit-utility-update-decisions.md": "ed227781608c63c9c5188e30ab72a74a17df095a86a4c98c025ce7c91c8b65ff",
+    ".opencode/agents/bkit-utility-update-decisions.md": "c428339212428b0cef7b2de92a6db496baa5de74553ea7fe04a5f272c9d451cf",
     ".opencode/agents/bkit-utility-update-deferrals.md": "66a43d3f26c35dcacc1e8681d3ff8fea526568ffc57c9e1268b33fe3ca1ef726",
     ".opencode/agents/bkit-utility-update-failures.md": "f345188b7f5b89c24c4ea7ca26eff6da3b133704a549abd011d48ea01d06e534",
     ".opencode/agents/bkit-utility-update-knowledge.md": "aa19f45d23d4acb865c9f6a861502de7745660165c57912750b51f1f3a657b3f",
-    ".codex/agents/bkit-utility-update-decisions.toml": "52fa518e5f1a7fb06a5551be889e555455a2499a28f65e9183304413b3e0f0df",
+    ".codex/agents/bkit-utility-update-decisions.toml": "8a9ed690ee194213eae9c43b8a7e3bdc49103ff49d4c4d623a6e52e69cd7923f",
     ".codex/agents/bkit-utility-update-deferrals.toml": "80b90a99dbe677fff4d279ff1bfd1abb59b1e9c70031c188c61ae716090a3512",
     ".codex/agents/bkit-utility-update-failures.toml": "030ccb62a8df51ea47da219665e9778773e53babd0a199d1d73278520e80e6cf",
     ".codex/agents/bkit-utility-update-knowledge.toml": "86c9003a0a21671b7f47303996dce90d46bfa45458711fe263b3a31dc8f927b0",
-    ".claude/agents/bkit-utility-update-decisions.md": "e467705a9dc4db60221fc9134c75363e10171d6c0ed01631b8d32e2582c460ca",
-    ".cursor/agents/bkit-utility-update-decisions.md": "70dcafad7032e7bb2d1608f14d6fb9858726f865fd08caac72a49ea49ce97c31",
+    ".claude/agents/bkit-utility-update-decisions.md": "afb78ef45863a82146d84e15ecbc34890a9f584ecb69cc55afc2d05380be0ea0",
+    ".cursor/agents/bkit-utility-update-decisions.md": "3e4fa6adccc68fefae8cf6f9e51fac4c583659ef464410384bca44f5e9eb4a58",
     ".claude/agents/bkit-utility-update-deferrals.md": "ec582b0b254b5bc8e892514e4cec614ef02b5c90d5347d1bbffcd83d4807a8ce",
     ".cursor/agents/bkit-utility-update-deferrals.md": "2f73b3793cbb5c4c1ab9e739d631a846ce054f9d1e488afd297e4b1300d5fef3",
     ".claude/agents/bkit-utility-update-failures.md": "aba210c2db920d39082ef4b1d3774388db12efde0613de2d47680d55c8650a87",
diff --git a/.claude/agents/bkit-utility-update-decisions.md b/.claude/agents/bkit-utility-update-decisions.md
index 5337a649c..921f9a795 100644
--- a/.claude/agents/bkit-utility-update-decisions.md
+++ b/.claude/agents/bkit-utility-update-decisions.md
@@ -65,7 +65,7 @@ autoCompactWindow: 300000
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.codex/agents/bkit-utility-update-decisions.toml b/.codex/agents/bkit-utility-update-decisions.toml
index 2d0af55e0..1a15300ff 100644
--- a/.codex/agents/bkit-utility-update-decisions.toml
+++ b/.codex/agents/bkit-utility-update-decisions.toml
@@ -52,7 +52,7 @@ developer_instructions = """
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.cursor/agents/bkit-utility-update-decisions.md b/.cursor/agents/bkit-utility-update-decisions.md
index 20a4919b4..7a10c574a 100644
--- a/.cursor/agents/bkit-utility-update-decisions.md
+++ b/.cursor/agents/bkit-utility-update-decisions.md
@@ -62,7 +62,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
diff --git a/.opencode/agents/bkit-utility-update-decisions.md b/.opencode/agents/bkit-utility-update-decisions.md
index 466028c85..675b57faa 100644
--- a/.opencode/agents/bkit-utility-update-decisions.md
+++ b/.opencode/agents/bkit-utility-update-decisions.md
@@ -63,7 +63,7 @@ tools:
    - `CONTRADICTED` = docs or code now state otherwise and one replacement is unambiguous → correct the decision, and set `status` to `ACTIVE`, with `references` naming the evidence.
    - `OBSOLETE` = code paths, versions or tools the entry describes are gone with no replacement → set `status` to `SUPERSEDED`, with `references` naming the evidence.
    - `AMBIGUOUS` = cannot be judged from docs or code, lacks one replacement, or describes upstream behaviour → make no change, and record under `Left`. Never retract for absent local evidence.
-   - An owner row (`decided.by` `owner`, or legacy accepted-by-owner) is never rewritten, corrected or appended: record contradicted ones under `Left` with evidence.
+   - An owner row (`decided.by` `owner` or legacy) is never rewritten: record `owner decision {key} looks stale: {evidence}` as a `Left` finding.
 5. Check each remaining entry's paths, symbols, flags and commands against the codebase:
    - **If** one replacement is unambiguous → replace the locators.
    - **If** a stale locator lacks one replacement → record `unresolved` under `Locators`. Do not guess.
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
index c3421b55a..9d8e9cc2f 100644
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
@@ -1755,7 +1766,7 @@ function journalDecisions(file, workflow, run, r) {
         }
     }
     catch (err) {
-        throw new CommandError(EXIT_STAGE, `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${err.message}); repeat the call with the same --operation to finish the link`);
+        throw new CommandError(EXIT_STAGE, `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${err.message}); repeat the identical call to finish the link`);
     }
 }
 function append(ctx) {
@@ -1793,9 +1804,12 @@ function append(ctx) {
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
