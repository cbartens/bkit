diff --git a/.bkit/core/engine/checks/status-holes.test.ts b/.bkit/core/engine/checks/status-holes.test.ts
index 399ad01f6..8bcfa6eaf 100644
--- a/.bkit/core/engine/checks/status-holes.test.ts
+++ b/.bkit/core/engine/checks/status-holes.test.ts
@@ -21,6 +21,7 @@ import { describe, expect, it } from "vitest";
 
 import { DECISION_ROUTES, WORKFLOW_STEPS } from "../commands/workflow/step-table";
 import { RED_STEP, TAKEOVER_STEP } from "../commands/workflow/tests";
+import { fold, type StatusEvent } from "../ledgers/status";
 import { substituteWorkflow } from "../render/trackers";
 import {
   SHIP_STEP_ORDER,
@@ -219,7 +220,8 @@ describe("source derivation", () => {
       expect(
         contract.steps.reduce((n, s) => n + s.calls.length, 0) + contract.workflowCalls.length,
         name,
-      ).toBe(md.split('"{BKIT}"').length - 1);
+        // A "{BKIT}" that is a flag's value (`--bkit="{BKIT}"`) starts no call.
+      ).toBe(md.split(/(?<!=)"\{BKIT\}"/).length - 1);
       expect(inSteps, name).toBeGreaterThan(0);
     }
     expect(callWords('steps finish --a="x y" | tee')).toEqual(["steps", "finish", '--a="x y"']);
@@ -1237,7 +1239,10 @@ describe("check — hole classes", () => {
           .map((c) => callRow(name, c.noun, c.verb) as StatusRow);
       // A post call sits below the step's own finish line, so it follows the step's first row
       // and precedes a row an arm below it writes (build Step 8's group gate).
-      const [first, ...rest] = u.keys.map((k) => stepRow(name, k) as StatusRow);
+      // A secondary writer only a branch reaches (build-group-gate) writes its row on that branch.
+      const [first, ...rest] = u.keys
+        .filter((k, i) => withBranches || i === 0 || !u.branchOnlyKeys.includes(k))
+        .map((k) => stepRow(name, k) as StatusRow);
       return [...take("pre"), ...(first ? [first] : []), ...take("post"), ...rest];
     });
   };
@@ -2313,3 +2318,189 @@ describe("check — verdict metadata", () => {
     expect(verdict.unattributable).toEqual([]);
   });
 });
+
+describe("check — Step 8 and Step 10 attribution", () => {
+  const AT = "2026-10-29T00:00:00Z";
+  const build = deriveContract(flowMd("build"), "build");
+
+  const calls = (...names: string[]): StatusRow[] =>
+    names.map((name) => {
+      const [noun, verb] = name.split(" ");
+      return { type: "engine-call", workflow: "build", at: AT, noun, verb, flags: [] };
+    });
+  const stepRow = (step: string, group?: number): StatusRow => ({
+    type: "step-done",
+    workflow: "build",
+    step,
+    status: "DONE",
+    at: AT,
+    ...(group === undefined ? {} : { group }),
+  });
+  const without = (names: string[], skipped: string[]) => names.filter((n) => !skipped.includes(n));
+
+  const VERIFY = ["counters derive", "tests green", "status route", "context diff", "steps finish"];
+  const GATE = ["tests plan-check", "tests run", "steps finish"];
+  // A resumed gate holds no GROUP_BASE, so it derives it with `status route` first.
+  const GATE_RERUN = ["status route", "tests run", "steps finish"];
+  const HOLISTIC = ["counters derive", "context diff", "steps finish"];
+  const HOLISTIC_GATE = ["tests run", "steps finish"];
+
+  /** One Step 8 visit: the verify round, the group gate, then the loop route. */
+  const step8 = (group: number, skipped: string[] = []): StatusRow[] => [
+    ...calls(...without(VERIFY, skipped)),
+    stepRow("build-plan-verify", group),
+    ...calls(...without(GATE, skipped)),
+    stepRow("build-group-gate", group),
+    ...calls("loops next"),
+  ];
+  const gateRerun = (group: number, skipped: string[] = []): StatusRow[] => [
+    ...calls(...without(GATE_RERUN, skipped)),
+    stepRow("build-group-gate", group),
+    ...calls(...without(["loops next"], skipped)),
+  ];
+  const step10 = (skipped: string[] = []): StatusRow[] => [
+    ...calls(...without(HOLISTIC, skipped)),
+    stepRow("build-plan-verify-holistic"),
+    ...calls(...without(HOLISTIC_GATE, skipped)),
+    stepRow("build-holistic-gate"),
+    ...calls(...without(["loops next"], skipped)),
+  ];
+  const holisticRerun = (skipped: string[] = []): StatusRow[] => [
+    ...calls(...without(HOLISTIC_GATE, skipped)),
+    stepRow("build-holistic-gate"),
+    ...calls(...without(["loops next"], skipped)),
+  ];
+  const pause = (): StatusRow[] => [
+    ...calls("decisions route", "steps finish"),
+    stepRow("build-decision"),
+  ];
+
+  const holes = (rows: StatusRow[]) =>
+    check(rows, build).evidenceHoles.map((h) => ({
+      step: h.step,
+      missing: h.missing.map((c) => `${c.noun} ${c.verb}`),
+    }));
+  const missing = (rows: StatusRow[]) => holes(rows).flatMap((h) => h.missing);
+
+  it("reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls", () => {
+    const rows = [...step8(1), ...pause(), ...gateRerun(1)];
+    expect(holes(rows)).toEqual([]);
+    expect(check(rows, build).verdict).toBe("CLEAN");
+  });
+
+  it("flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command", () => {
+    const rows = [...step8(1), ...pause(), ...gateRerun(1, ["tests run"])];
+    expect(holes(rows)).toEqual([{ step: "build-group-gate", missing: ["tests run"] }]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit", () => {
+    const found = holes(step8(1, ["context diff", "tests run"]));
+    expect(found).toHaveLength(2);
+    expect(found).toEqual(
+      expect.arrayContaining([
+        { step: "build-plan-verify", missing: ["context diff"] },
+        { step: "build-group-gate", missing: ["tests run"] },
+      ]),
+    );
+  });
+
+  it("accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start", () => {
+    // `status route` stands in the verify segment only, so the rounds below skip it there.
+    const repeat = (group: number) => step8(group, ["status route"]);
+    const owed = [{ step: "build-plan-verify", missing: ["status route"] }];
+    expect(holes([...step8(1), ...repeat(1)])).toEqual([]);
+    expect(holes([...step8(1), ...repeat(2)])).toEqual(owed);
+    expect(holes([...step8(1), stepRow("build-group-start", 2), ...repeat(2)])).toEqual(owed);
+    expect(holes([...step8(1), stepRow("build-group-start", 1), ...repeat(1)])).toEqual(owed);
+  });
+
+  it("still reports a status route skipped by a repeat Step 7 visit of a group whose verify round ran it", () => {
+    /** Rows of one Step 7 visit after the verify round, `startRows` being its group's start row. */
+    const rows = (startRows: StatusRow[], skipped: string[] = []): StatusRow[] => [
+      ...step8(1),
+      ...calls(...without(["context brief", "status route", "steps done"], skipped)),
+      ...startRows,
+      ...calls("context brief", "steps finish"),
+      stepRow("build-plan-tests", 1),
+      ...calls("counters derive", "tests red", "steps finish"),
+      stepRow("build-plan-tasks", 1),
+      ...calls("tasks open"),
+    ];
+    const started = [stepRow("build-group-start", 1)];
+    expect(holes(rows(started))).toEqual([]);
+    expect(missing(rows(started, ["status route"]))).toEqual(["status route"]);
+    expect(holes(rows([]))).toEqual([]);
+    expect(missing(rows([], ["status route"]))).toEqual(["status route"]);
+  });
+
+  it("reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing", () => {
+    expect(holes(step10())).toEqual([]);
+    expect(holes(step10(["tests run"]))).toEqual([
+      { step: "build-holistic-gate", missing: ["tests run"] },
+    ]);
+    expect(missing(step10(["loops next"]))).toEqual(["loops next"]);
+  });
+
+  it("accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing", () => {
+    const after = (skipped: string[] = []) => [...step10(), ...pause(), ...holisticRerun(skipped)];
+    expect(holes(after())).toEqual([]);
+    expect(holes(after(["tests run"]))).toEqual([
+      { step: "build-holistic-gate", missing: ["tests run"] },
+    ]);
+    expect(missing(after(["loops next"]))).toEqual(["loops next"]);
+  });
+
+  it("still demands the verify calls on a gate-only visit with no build-decision before it", () => {
+    const verifyCalls = expect.arrayContaining(["counters derive", "context diff"]);
+    expect(missing([...step10(), ...holisticRerun()])).toEqual(verifyCalls);
+    expect(missing([...step8(1), ...gateRerun(1)])).toEqual(verifyCalls);
+    // A group that started after the pause owes its own verify round.
+    expect(
+      missing([...step8(1), ...pause(), stepRow("build-group-start", 2), ...gateRerun(2)]),
+    ).toEqual(verifyCalls);
+    // After a pause, or a restart of the run, the verify calls are not owed.
+    expect(holes([...step10(), ...pause(), ...holisticRerun()])).toEqual([]);
+    expect(holes([...step10(), stepRow("build-start-workflow"), ...holisticRerun()])).toEqual([]);
+  });
+
+  it("reports no nameless call on a Step 9 repair round and still flags a skipped counters progress", () => {
+    const repair = (skipped: string[] = []): StatusRow[] => [
+      ...calls(...without(["loops next", "counters progress", "steps finish"], skipped)),
+      stepRow("build-plan-gaps-remediate", 1),
+      ...calls("loops next"),
+    ];
+    expect(holes(repair())).toEqual([]);
+    expect(holes(repair(["counters progress"]))).toEqual([
+      { step: "build-plan-gaps-remediate", missing: ["counters progress"] },
+    ]);
+  });
+});
+
+describe("historical status logs", () => {
+  it("historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS", () => {
+    const FOLDED = [
+      "workflow-started",
+      "step-done",
+      "workflow-meta",
+      "workflow-done",
+      "workflow-failed",
+    ];
+    const lastBuildStatus = (fid: string) => {
+      const file = path.join(REPO_ROOT, "docs/plans/202611/logs", fid, "status.jsonl");
+      const events = fs
+        .readFileSync(file, "utf-8")
+        .split("\n")
+        .filter((line) => line.trim() !== "")
+        .map((line) => JSON.parse(line) as StatusEvent)
+        .filter((event) => FOLDED.includes(event.type));
+      return fold(events)
+        .filter((run) => run.workflow === "build")
+        .at(-1)?.status;
+    };
+    const FIDS = ["803-close-codex-opencode", "887-review-doc-starters", "895-one-question-format"];
+    expect(Object.fromEntries(FIDS.map((fid) => [fid, lastBuildStatus(fid)]))).toEqual(
+      Object.fromEntries(FIDS.map((fid) => [fid, "FAILED"])),
+    );
+  });
+});
diff --git a/.bkit/core/engine/checks/status-holes.ts b/.bkit/core/engine/checks/status-holes.ts
index 28c981035..967e1a95d 100644
--- a/.bkit/core/engine/checks/status-holes.ts
+++ b/.bkit/core/engine/checks/status-holes.ts
@@ -126,6 +126,12 @@ export interface RequiredCall extends WorkflowCall {
   branch: boolean;
   /** True for calls after a branch-only `steps finish` in a section that also has a plain `steps finish`. */
   afterBranchFinish?: true;
+  /** In a section with a second writer (`writerSplit`), the row key whose segment names the call; unset after both. */
+  writer?: string;
+  /** True on the second writer's calls. */
+  secondary?: true;
+  /** True on a second writer's call that only a `**If** … is not held →` fence reaches. */
+  guarded?: true;
 }
 
 export interface WorkflowCall {
@@ -233,11 +239,14 @@ export function stepSections(text: string): Array<{ number: number; title: strin
   return out;
 }
 
+/** Splits text at each `"{BKIT}"` that starts a call, not one that is a flag's value. */
+const CALL_SPLIT = /(?<!=)"\{BKIT\}"/;
+
 /** Each `"{BKIT}"` call in `text` as noun / verb / flag names. */
 function requiredCalls(text: string): WorkflowCall[] {
   const joined = text.replace(/\\\n\s*/g, " ");
   return joined
-    .split('"{BKIT}"')
+    .split(CALL_SPLIT)
     .slice(1)
     .map((call) => {
       const [noun = "", verb = "", ...rest] = callWords(call.replace(/^ /, ""));
@@ -295,7 +304,7 @@ function branchLines(lines: string[]): boolean[] {
  * below such a line stays required: there the condition may only change the call.
  */
 function inlineArms(text: string): boolean[] {
-  const parts = text.split('"{BKIT}"');
+  const parts = text.split(CALL_SPLIT);
   return parts.slice(1).map((_, i) => {
     const before = parts.slice(0, i + 1).join('"{BKIT}"');
     const lead = [...before.matchAll(/\*\*(?:If|Else)\*\*/g)].at(-1);
@@ -305,11 +314,76 @@ function inlineArms(text: string): boolean[] {
   });
 }
 
+interface LogicalLine {
+  text: string;
+  branch: boolean;
+}
+
+/**
+ * For a section with one unconditional row writer and, below its finish line, one writer
+ * that only a routed numbered sub-step reaches (build Step 8's group gate, Step 10's
+ * holistic gate): which writer each logical line's calls belong to. Undefined otherwise.
+ * The second writer's segment is its finish sub-step and the sub-steps routing to it;
+ * lines past its finish belong to neither.
+ */
+function writerSplit(
+  logical: LogicalLine[],
+  plain: number[],
+  branchFinishes: number[],
+): Array<Pick<RequiredCall, "writer" | "secondary" | "guarded">> | undefined {
+  const keysAt = (lines: number[]) => [
+    ...new Set(lines.flatMap((i) => stepWrites(logical[i]!.text))),
+  ];
+  const primary = keysAt(plain);
+  const second = keysAt(branchFinishes);
+  const end = branchFinishes.at(-1) ?? -1;
+  const lastPlain = plain.at(-1) ?? -1;
+  if (primary.length !== 1 || second.length !== 1 || primary[0] === second[0] || end < lastPlain) {
+    return undefined;
+  }
+  let sub: number | null = null;
+  const subOf = logical.map(({ text }) => {
+    const m = /^(\d+)\. /.exec(text);
+    if (m) sub = Number(m[1]);
+    else if (text.startsWith("#")) sub = null;
+    return sub;
+  });
+  const finishSub = subOf[end];
+  if (finishSub === null || finishSub === undefined) return undefined;
+  const routes = new RegExp(`sub-step ${finishSub}\\b`);
+  const segment = new Set([finishSub]);
+  logical.forEach(({ text }, i) => {
+    const from = subOf[i];
+    if (typeof from !== "number" || from >= finishSub) return;
+    if (/\*\*(If|Else)\*\*/.test(text) && routes.test(text)) segment.add(from);
+  });
+  let lead = "";
+  let fence = false;
+  let guarded = false;
+  return logical.map(({ text }, i) => {
+    if (text.trimStart().startsWith("```")) {
+      fence = !fence;
+      guarded = fence && /\*\*If\*\* `[^`]*` is not held →/.test(lead);
+    } else if (!fence) {
+      guarded = false;
+      if (text.trim() !== "") lead = text;
+    }
+    if (i > end) return {};
+    const inSegment = i > lastPlain && segment.has(subOf[i] ?? -1);
+    if (!inSegment) return { writer: primary[0]! };
+    return {
+      writer: second[0]!,
+      secondary: true as const,
+      ...(guarded ? { guarded: true as const } : {}),
+    };
+  });
+}
+
 /** The `"{BKIT}"` calls of one step section, each tagged with its position (R3) and branch flag (R1). */
 function sectionCalls(body: string): Array<RequiredCall & { line: number }> {
   const lines = body.split("\n");
   const branch = branchLines(lines);
-  const logical: Array<{ text: string; branch: boolean }> = [];
+  const logical: LogicalLine[] = [];
   for (let i = 0; i < lines.length; i++) {
     let text = lines[i]!;
     const start = i;
@@ -328,6 +402,7 @@ function sectionCalls(body: string): Array<RequiredCall & { line: number }> {
   const branchFinishes = finishes.filter((i) => logical[i]!.branch);
   const firstBranchFinish = branchFinishes[0] ?? -1;
   const lastFinish = (plain.length > 0 ? plain : finishes).at(-1) ?? -1;
+  const split = writerSplit(logical, plain, branchFinishes);
   return perLine.flatMap((calls, i) => {
     const inline = inlineArms(logical[i]!.text);
     const afterBranchFinish = firstBranchFinish !== -1 && plain.length > 0 && i > firstBranchFinish;
@@ -343,6 +418,7 @@ function sectionCalls(body: string): Array<RequiredCall & { line: number }> {
           : ("pre" as const),
       branch: logical[i]!.branch || inline[j]!,
       ...(afterBranchFinish ? { afterBranchFinish: true as const } : {}),
+      ...split?.[i],
       line: i,
     }));
   });
@@ -599,8 +675,10 @@ type Item =
  * visit (a repeat of a key starts a new one, so each group-loop repeat owns its own
  * gaps). A visit owns the calls before its first row and between its rows, and the
  * calls after its last row that are one of its `post` calls (R3); the rest belong to
- * the next visit. Matching is on noun + verb (R2). `holey` keys on `evidenceHoles` +
- * `stepHoles` only. Never throws and never filters by age.
+ * the next visit. Matching is on noun + verb (R2). A unit with two writers
+ * (`writerSplit`) judges each writer's calls on its own, and a group's repeat verify
+ * round owes no `status route` once an earlier round journaled it. `holey` keys on
+ * `evidenceHoles` + `stepHoles` only. Never throws and never filters by age.
  */
 export function check(
   rows: StatusRow[],
@@ -697,7 +775,8 @@ export function check(
     return n > 0;
   };
   const stepIdx = items.flatMap((it, i) => (it.kind === "step" ? [i] : []));
-  const owned = new Map<Visit, Set<string>>();
+  /** Per visit, each journaled call it owns: its noun + verb and its item index. */
+  const owned = new Map<Visit, Array<{ key: string; at: number }>>();
   const unexpectedCalls = new Map<string, CallRef>();
   const unattributable = new Map<string, CallRef>();
   items.forEach((item, i) => {
@@ -735,7 +814,7 @@ export function check(
     const owner = insideVisit ?? (claimsPost ? prevVisit : nextVisit);
     const required = owner?.unit.calls.some((c) => callKey(c) === key) === true;
     if (owner && required) {
-      owned.set(owner, (owned.get(owner) ?? new Set<string>()).add(key));
+      owned.set(owner, [...(owned.get(owner) ?? []), { key, at: i }]);
     } else if (workflowKeys.has(key)) {
       // R4: a workflow-level call is never charged to a step and never unexpected.
     } else if (owner === undefined) {
@@ -831,14 +910,70 @@ export function check(
         });
     });
   }
+  const rowKey = (i: number): string => {
+    const item = items[i];
+    return item?.kind === "step" ? item.key : "";
+  };
+  const groupOf = (stepRows: StatusRow[]): number | undefined =>
+    stepRows.map((r) => r["group"]).find((g): g is number => typeof g === "number");
+  /** True when the run paused or restarted after `key`'s last row before item `before`, and no group started since. */
+  const resumedSince = (key: string, before: number): boolean => {
+    let last = before - 1;
+    while (last >= 0 && rowKey(last) !== key) last -= 1;
+    if (last < 0) return false;
+    const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
+    return (
+      (since.includes(`${workflow}-decision`) || since.includes(`${workflow}-start-workflow`)) &&
+      !since.includes(`${workflow}-group-start`)
+    );
+  };
+  // Groups whose verify round already journaled `status route`, until the group starts again.
+  const routedGroups = new Set<number>();
+  let scanned = 0;
   const occurrence = new Map<Unit, number>();
   const exercised = new Map<Unit, Set<string>>();
   for (const v of visits) {
     const index = (occurrence.get(v.unit) ?? 0) + 1;
     occurrence.set(v.unit, index);
+    const firstRow = v.rows[0]!;
+    for (; scanned < firstRow; scanned += 1) {
+      const item = items[scanned];
+      if (item?.kind !== "step" || item.key !== `${workflow}-group-start`) continue;
+      const group = groupOf([item.row]);
+      if (group !== undefined) routedGroups.delete(group);
+    }
+    const rowsOf = v.rows.map((i) => items[i]).flatMap((x) => (x?.kind === "step" ? [x.row] : []));
+    const calls = owned.get(v) ?? [];
+    const got = new Set(calls.map((c) => c.key));
+
+    // A unit with two writers judges each writer's calls on its own.
+    const primary = v.unit.calls.find((c) => c.writer !== undefined && !c.secondary)?.writer;
+    const secondary = v.unit.calls.find((c) => c.secondary)?.writer;
+    const primaryRow = v.rows.find((i) => rowKey(i) === primary);
+    const hasSecondary = v.rows.some((i) => rowKey(i) === secondary);
+    const names = (writer: string | undefined, key: string): boolean =>
+      v.unit.calls.some((c) => c.writer === writer && callKey(c) === key);
+    // Before the primary's row a call both name is the primary's, else the secondary's.
+    const writerOf = ({ key, at }: { key: string; at: number }): string | undefined => {
+      const order =
+        primaryRow !== undefined && at < primaryRow ? [primary, secondary] : [secondary, primary];
+      return order.find((w) => names(w, key));
+    };
+    const gotBy = new Map<string | undefined, Set<string>>();
+    for (const c of calls) {
+      const writer = secondary === undefined ? undefined : writerOf(c);
+      gotBy.set(writer, (gotBy.get(writer) ?? new Set<string>()).add(c.key));
+    }
+    const group = groupOf(
+      primaryRow === undefined ? rowsOf : [rowsOf[v.rows.indexOf(primaryRow)]!],
+    );
+    const routed = primary !== undefined && group !== undefined && routedGroups.has(group);
+    if (primary !== undefined && group !== undefined && gotBy.get(primary)?.has("status route")) {
+      routedGroups.add(group);
+    }
+
     const beforeJournal = firstCall !== -1 && v.rows.every((r) => r < firstCall);
     if (beforeJournal) continue;
-    const got = owned.get(v) ?? new Set<string>();
     // A visit whose own row-writing call (`steps finish` / `steps done`) left no journaled
     // call is judged on its step row alone: the journal did not see this visit's commands.
     // A writer outside the journal window is never required, so there a visit with no
@@ -849,31 +984,47 @@ export function check(
     const pool = exercised.get(v.unit) ?? new Set<string>();
     for (const k of got) pool.add(k);
     exercised.set(v.unit, pool);
-    const rowsOf = v.rows.map((i) => items[i]).flatMap((x) => (x?.kind === "step" ? [x.row] : []));
     const done = rowsOf.some((r) => r.status === undefined || r.status === "DONE");
     if (preJournal || !done) continue;
     const branchOnly = new Set(v.unit.branchOnlyKeys);
     const branchOnlyVisit =
+      secondary === undefined &&
       branchOnly.size > 0 &&
       v.unit.keys.some((k) => !branchOnly.has(k)) &&
       rowsOf.length > 0 &&
       rowsOf.every((r) => typeof r.step === "string" && branchOnly.has(r.step));
-    const missing = new Map<string, WorkflowCall>();
+    // A gate re-run after a pause or restart owes none of the verify step's calls.
+    const verifyNotOwed =
+      primary !== undefined && primaryRow === undefined && resumedSince(primary, firstRow);
+    const required = (c: RequiredCall): boolean => {
+      if (c.secondary) return !c.branch || (hasSecondary && !c.guarded);
+      if (c.writer !== undefined && verifyNotOwed) return false;
+      return !c.branch;
+    };
+    // The calls after both writers' segments are reported under the last writer present.
+    const last = hasSecondary ? secondary : primary;
+    const missing = new Map<string | undefined, Map<string, WorkflowCall>>();
     for (const c of v.unit.calls) {
       if (branchOnlyVisit && c.afterBranchFinish) continue;
-      if (!c.branch && !got.has(callKey(c)) && !missing.has(callKey(c))) {
-        missing.set(callKey(c), { noun: c.noun, verb: c.verb, flags: c.flags });
-      }
+      const key = callKey(c);
+      const seen = c.writer === undefined ? got : (gotBy.get(c.writer) ?? new Set<string>());
+      // The group-scoped waiver covers the verify writer's call only.
+      const waived = routed && c.writer === primary && key === "status route";
+      if (!required(c) || seen.has(key) || waived) continue;
+      const writer = c.writer ?? last;
+      const found = missing.get(writer) ?? new Map<string, WorkflowCall>();
+      missing.set(writer, found);
+      if (!found.has(key)) found.set(key, { noun: c.noun, verb: c.verb, flags: c.flags });
+    }
+    for (const [writer, found] of missing) {
+      evidenceHoles.push({
+        step: writer ?? rowsOf[0]?.step ?? v.unit.keys[0] ?? "",
+        number: v.unit.number,
+        index,
+        ...(group === undefined ? {} : { group }),
+        missing: [...found.values()],
+      });
     }
-    if (missing.size === 0) continue;
-    const group = rowsOf.map((r) => r["group"]).find((g) => typeof g === "number");
-    evidenceHoles.push({
-      step: rowsOf[0]?.step ?? v.unit.keys[0] ?? "",
-      number: v.unit.number,
-      index,
-      ...(typeof group === "number" ? { group } : {}),
-      missing: [...missing.values()],
-    });
   }
 
   const unexercised: Array<{ step: string; call: CallRef }> = [];
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 7b7e2d9b0..c61964c5a 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
   CommandError,
@@ -900,6 +900,146 @@ describe("resolveActiveRun", () => {
     const run = resolveActiveRun({ cwd, fid: "901-x", month: "202611" });
     expect(run).toEqual({ workflow: "build", file: status, bookRoot: cwd });
   });
+
+  const sh = (cwd: string, ...args: string[]) => {
+    const res = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd,
+      encoding: "utf-8",
+    });
+    if (res.status !== 0) throw new Error(res.stderr);
+  };
+
+  const logRel = (fid: string) => `docs/plans/202610/logs/${fid}/status.jsonl`;
+
+  /** Writes `fid`'s build log under `root`: one started run, closed when `done`. */
+  function seedRun(root: string, fid: string, done = false): string {
+    const file = path.join(root, logRel(fid));
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const rows = [{ type: "workflow-started", workflow: "build", at: "2026-10-29T10:00:00Z" }];
+    if (done) rows.push({ type: "workflow-done", workflow: "build", at: "2026-10-29T11:00:00Z" });
+    fs.writeFileSync(file, rows.map((r) => `${JSON.stringify(r)}\n`).join(""));
+    return file;
+  }
+
+  /** A repository on `dev` with each of `fids`' IN_PROGRESS logs committed. */
+  function repoWithRuns(...fids: string[]): string {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-active-run-")));
+    dirs.push(root);
+    sh(root, "init", "-q", "-b", "dev");
+    for (const fid of fids) seedRun(root, fid);
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "--allow-empty", "-m", "seed");
+    return root;
+  }
+
+  it("selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features", () => {
+    const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
+    sh(root, "checkout", "-q", "-b", "feat/901-x");
+    expect(resolveActiveRun({ cwd: root })).toEqual({
+      workflow: "build",
+      file: path.join(root, logRel("901-x")),
+      bookRoot: root,
+    });
+  });
+
+  it("returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS", () => {
+    const root = repoWithRuns();
+    sh(root, "checkout", "-q", "-b", "feat/901-x");
+    seedRun(root, "901-x", true);
+    seedRun(root, "902-y");
+    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
+    // The same holds when the branch's feature has no log at all.
+    sh(root, "checkout", "-q", "-b", "feat/999-none");
+    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
+  });
+
+  it("returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log", () => {
+    const root = repoWithRuns();
+    sh(root, "checkout", "-q", "-b", "feat/1-x/nested");
+    seedRun(root, "1-x/nested");
+    seedRun(root, "902-y");
+    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
+  });
+
+  it("selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match", () => {
+    const root = repoWithRuns("901-x", "902-y", "903-z");
+    const linked = path.join(root, ".worktrees", "adopted");
+    sh(root, "worktree", "add", "-q", "-b", "adopted/topic", linked);
+    const lock = (fid: string, ageSeconds: number) => {
+      const at = new Date(Date.now() - ageSeconds * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
+      fs.writeFileSync(
+        path.join(path.dirname(path.join(root, logRel(fid))), ".lock"),
+        `${at} build ${fid} 0a1b2c3d\n`,
+      );
+    };
+    lock("901-x", 60);
+    lock("902-y", 7200);
+    expect(resolveActiveRun({ cwd: linked })).toEqual({
+      workflow: "build",
+      file: path.join(linked, logRel("901-x")),
+      bookRoot: linked,
+    });
+    lock("902-y", 60);
+    expect(resolveActiveRun({ cwd: linked })).toBeUndefined();
+  });
+
+  it("selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs", () => {
+    const root = repoWithRuns("902-y", "903-z");
+    sh(root, "checkout", "-q", "-b", "chore/topic");
+    const own = seedRun(root, "901-x");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "own run");
+    expect(resolveActiveRun({ cwd: root })).toEqual({
+      workflow: "build",
+      file: own,
+      bookRoot: root,
+    });
+    // A second changed log, here untracked, makes the checkout's own run ambiguous.
+    seedRun(root, "904-w");
+    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
+  });
+
+  it("journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist", async () => {
+    const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
+    sh(root, "checkout", "-q", "-b", "feat/901-x");
+    const probe: CommandSpec = {
+      noun: "probe",
+      summary: "journal probe",
+      verbs: {
+        ping: {
+          summary: "emits nothing",
+          use: "workflow",
+          flags: [],
+          output: {},
+          run: (ctx) => {
+            ctx.emit({});
+            return EXIT.OK;
+          },
+        },
+      },
+    };
+    const rowsOf = (fid: string) =>
+      fs
+        .readFileSync(path.join(root, logRel(fid)), "utf-8")
+        .split("\n")
+        .filter((line) => line !== "")
+        .map((line) => JSON.parse(line) as { type: string; noun?: string; verb?: string });
+    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+    try {
+      const code = await runCommand(["probe", "ping"], [probe], {
+        classicVerbs: new Set(),
+        cwd: root,
+        io: { stdout: () => {}, stderr: () => {} },
+      });
+      expect(code).toBe(EXIT.OK);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+    expect(rowsOf("901-x").filter((r) => r.type === "engine-call")).toEqual([
+      expect.objectContaining({ workflow: "build", noun: "probe", verb: "ping" }),
+    ]);
+    for (const fid of ["902-y", "903-z", "904-w"]) expect(rowsOf(fid)).toHaveLength(1);
+  });
 });
 
 describe("explicit invocation context", () => {
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index f91b080fa..537c5db1a 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -26,6 +26,7 @@ import {
 } from "../ledgers/journal.js";
 import { fold, isInvocationEvent, privateDir, type StatusEvent } from "../ledgers/status.js";
 import { gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
+import { DEV, MAIN } from "../shared/branches.js";
 import { parseJson } from "../shared/json.js";
 import { renderText } from "../shared/text.js";
 
@@ -543,9 +544,9 @@ const FOLD_TYPES = new Set([
 /** Most `status.jsonl` files `resolveActiveRun` reads when it walks a checkout. */
 const ACTIVE_RUN_SCAN_CAP = 500;
 
-/** The workflow of the last run in `file` when that run is IN_PROGRESS, else undefined. */
-function inProgressWorkflow(file: string): string | undefined {
-  if (!fs.existsSync(file)) return undefined;
+/** The rows of `file` that `fold` reads; none when it is missing. */
+function runEvents(file: string): StatusEvent[] {
+  if (!fs.existsSync(file)) return [];
   const events: StatusEvent[] = [];
   for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
     if (line.trim() === "") continue;
@@ -554,7 +555,12 @@ function inProgressWorkflow(file: string): string | undefined {
     const type = (parsed.value as { type?: unknown }).type;
     if (typeof type === "string" && FOLD_TYPES.has(type)) events.push(parsed.value as StatusEvent);
   }
-  const last = fold(events).at(-1);
+  return events;
+}
+
+/** The workflow of the last run in `file` when that run is IN_PROGRESS, else undefined. */
+function inProgressWorkflow(file: string): string | undefined {
+  const last = fold(runEvents(file)).at(-1);
   return last?.status === "IN_PROGRESS" ? last.workflow : undefined;
 }
 
@@ -567,15 +573,101 @@ function subdirs(dir: string): string[] {
     .map((e) => e.name);
 }
 
+/** The IN_PROGRESS runs among `files`, each a `status.jsonl` under the checkout `top`. */
+function inProgressRuns(top: string, files: Iterable<string>): ActiveRun[] {
+  const found: ActiveRun[] = [];
+  for (const file of files) {
+    const workflow = inProgressWorkflow(file);
+    if (workflow !== undefined) found.push({ workflow, file, bookRoot: top });
+  }
+  return found;
+}
+
+const onlyRun = (runs: ActiveRun[]): ActiveRun | undefined =>
+  runs.length === 1 ? runs[0] : undefined;
+
+/** `fid`'s `status.jsonl` in every month bucket under `top`. */
+const fidLogs = (top: string, fid: string): string[] =>
+  subdirs(path.join(top, "docs", "plans")).map((month) =>
+    path.join(top, statusRelPath(month, fid)),
+  );
+
+/** Every run's `status.jsonl` under `top`; undefined when there are more than the scan cap. */
+function allLogs(top: string): string[] | undefined {
+  const files: string[] = [];
+  for (const month of subdirs(path.join(top, "docs", "plans"))) {
+    for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
+      files.push(path.join(top, statusRelPath(month, fid)));
+      if (files.length > ACTIVE_RUN_SCAN_CAP) return undefined;
+    }
+  }
+  return files;
+}
+
+/** A workflow lock is live this long after it was taken or its run last stepped. */
+const LOCK_IDLE_MS = 1800 * 1000;
+
+/**
+ * The IN_PROGRESS runs under `top` whose workflow lock in the main checkout `root` names
+ * them and is live.
+ */
+function lockedRuns(top: string, root: string): ActiveRun[] {
+  const found: ActiveRun[] = [];
+  for (const month of subdirs(path.join(root, "docs", "plans"))) {
+    for (const fid of subdirs(path.join(root, "docs", "plans", month, "logs"))) {
+      const lock = path.join(root, "docs", "plans", month, "logs", fid, ".lock");
+      if (!fs.existsSync(lock)) continue;
+      const [at, holder, holderFid] = fs.readFileSync(lock, "utf-8").trim().split(/\s+/);
+      const file = path.join(top, statusRelPath(month, fid));
+      const workflow = inProgressWorkflow(file);
+      if (workflow === undefined || holder !== workflow || holderFid !== fid) continue;
+      const stepped = runEvents(file)
+        .filter((e) => e.type === "step-done" || e.type === "workflow-started")
+        .map((e) => e.at);
+      const active = [at, ...stepped].some(
+        (t) => typeof t === "string" && Date.now() - Date.parse(t) < LOCK_IDLE_MS,
+      );
+      if (active) found.push({ workflow, file, bookRoot: top });
+    }
+  }
+  return found;
+}
+
 /**
- * The run a command call belongs to, or undefined. In order: the command's own
- * `--file`; `--fid` (+ `--month`, default this UTC month) through `statusLocation`;
- * the single IN_PROGRESS run among the `docs/plans/<month>/logs/<fid>/status.jsonl`
- * files under the cwd's git toplevel (capped), only `--fid`'s own when it is set, so a
- * run from an earlier month is found and another feature's run never is. From the main checkout a feature
- * worktree's run is not found, so an out-of-worktree call is skipped, never
- * attributed to another run. Reads with this module's own `node:fs` and `parseJson`
- * and folds with `ledgers/status.ts`, so it never imports a `commands/**` module.
+ * The `status.jsonl` files the checkout `top` changed: commits since the merge base with
+ * the trunk branch, the working tree and untracked files.
+ */
+function changedLogs(top: string): string[] {
+  const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
+  let base = "HEAD";
+  for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
+    const found = git(top, ["merge-base", "HEAD", trunk]);
+    if (found) {
+      base = found;
+      break;
+    }
+  }
+  const listed = [
+    git(top, ["diff", "--name-only", base, "--", spec]),
+    git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]),
+  ].flatMap((out) => (out ?? "").split("\n").filter((line) => line !== ""));
+  return [...new Set(listed)].map((rel) => path.join(top, rel));
+}
+
+/**
+ * The run a command call belongs to, or undefined. The command's own `--file` comes
+ * first. `--fid` (+ `--month`, default this UTC month) goes through `statusLocation`,
+ * then that feature's logs under the cwd's git toplevel, so a run from an earlier month
+ * is found and another feature's run never is.
+ *
+ * With neither, the first of these that applies decides:
+ * 1. On a `feat/*` branch, only that feature's run; a suffix that is not a slug finds none.
+ * 2. The run under a live workflow lock.
+ * 3. The IN_PROGRESS run this checkout changed.
+ * 4. The only IN_PROGRESS run in the checkout.
+ * Several matches at one level find none. From the main checkout a feature worktree's run
+ * is not found, so an out-of-worktree call is skipped, never attributed to another run.
+ * Folds with `ledgers/status.ts` and never imports a `commands/**` module.
  */
 export function resolveActiveRun(opts: {
   cwd: string;
@@ -625,18 +717,20 @@ export function resolveActiveRun(opts: {
   }
   const top = git(opts.cwd, ["rev-parse", "--show-toplevel"]);
   if (top === null) return undefined;
-  const found: ActiveRun[] = [];
-  let read = 0;
-  for (const month of subdirs(path.join(top, "docs", "plans"))) {
-    for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
-      if (++read > ACTIVE_RUN_SCAN_CAP) return undefined;
-      if (opts.fid !== undefined && fid !== opts.fid) continue;
-      const file = path.join(top, statusRelPath(month, fid));
-      const workflow = inProgressWorkflow(file);
-      if (workflow !== undefined) found.push({ workflow, file, bookRoot: top });
-    }
+  if (opts.fid !== undefined) return onlyRun(inProgressRuns(top, fidLogs(top, opts.fid)));
+
+  const branch = git(opts.cwd, ["symbolic-ref", "--quiet", "--short", "HEAD"]);
+  if (branch?.startsWith("feat/")) {
+    const fid = branch.slice("feat/".length);
+    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fid)) return undefined;
+    return onlyRun(inProgressRuns(top, fidLogs(top, fid)));
   }
-  return found.length === 1 ? found[0] : undefined;
+  const root = mainCheckoutRoot(opts.cwd);
+  const locked = root === null ? [] : lockedRuns(top, root);
+  if (locked.length > 0) return onlyRun(locked);
+  const changed = inProgressRuns(top, changedLogs(top));
+  if (changed.length > 0) return onlyRun(changed);
+  return onlyRun(inProgressRuns(top, allLogs(top) ?? []));
 }
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/completeness.test.ts b/.bkit/core/engine/commands/workflow/completeness.test.ts
index 099a974b3..ea6b7bd7c 100644
--- a/.bkit/core/engine/commands/workflow/completeness.test.ts
+++ b/.bkit/core/engine/commands/workflow/completeness.test.ts
@@ -60,6 +60,88 @@ function holeyFile(workflow = "build") {
   return file;
 }
 
+const buildCall = (name: string) => {
+  const [noun, verb] = name.split(" ");
+  return { type: "engine-call", workflow: "build", noun, verb, at: AT };
+};
+
+const buildStep = (step: string) => ({
+  type: "step-done",
+  workflow: "build",
+  step,
+  status: "DONE",
+  at: AT,
+  parentSha: SHA,
+  artifacts: [],
+  ...(step === "build-plan-verify" || step === "build-group-gate" ? { group: 1 } : {}),
+});
+
+/** One unit's journal: Steps 8 and 10 as the workflow runs them, else its unconditional calls. */
+function unitRows(u: Unit, skippedInRerun?: string): object[] {
+  if (u.keys.includes("build-plan-verify")) {
+    const verify = [
+      "counters derive",
+      "tests green",
+      "status route",
+      "context diff",
+      "steps finish",
+    ];
+    return [
+      ...verify.map(buildCall),
+      buildStep("build-plan-verify"),
+      ...["tests plan-check", "tests run", "steps finish"].map(buildCall),
+      buildStep("build-group-gate"),
+      buildCall("loops next"),
+      // A Decision Pause, then the gate rerun on its own.
+      ...["decisions route", "steps finish"].map(buildCall),
+      buildStep("build-decision"),
+      ...["status route", "tests run", "steps finish"]
+        .filter((name) => name !== skippedInRerun)
+        .map(buildCall),
+      buildStep("build-group-gate"),
+      buildCall("loops next"),
+    ];
+  }
+  if (u.keys.includes("build-plan-verify-holistic")) {
+    return [
+      ...["counters derive", "context diff", "steps finish"].map(buildCall),
+      buildStep("build-plan-verify-holistic"),
+      ...["tests run", "steps finish"].map(buildCall),
+      buildStep("build-holistic-gate"),
+      buildCall("loops next"),
+    ];
+  }
+  const take = (position: "pre" | "post") =>
+    u.calls
+      .filter((c) => c.position === position && !c.branch)
+      .filter((c) => `${c.noun} ${c.verb}` !== "workflows start")
+      .map((c) => buildCall(`${c.noun} ${c.verb}`));
+  return [...take("pre"), ...u.keys.map(buildStep), ...take("post")];
+}
+
+/** A closed build run that journals every unconditional step of the real workflow. */
+function completeBuildRun(skippedInRerun?: string): object[] {
+  const md = fs.readFileSync(path.join(getWorkflowsRoot(), "bkit-build.md"), "utf-8");
+  return [
+    { type: "workflow-started", workflow: "build", at: AT },
+    ...contractUnits(deriveContract(md, "build", "github"))
+      .filter((u) => !u.conditional)
+      .flatMap((u) => unitRows(u, skippedInRerun)),
+  ];
+}
+
+/** `bkit completeness check` over `rows`, in a repo of its own on tracker github. */
+function checkBuildRun(rows: object[]) {
+  const dir = tmp();
+  fs.writeFileSync(
+    path.join(dir, "package.json"),
+    JSON.stringify({ bkit: { tracker: { default: "github" } } }),
+  );
+  const file = path.join(dir, "status.jsonl");
+  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+  return run(["completeness", "check", `--file=${file}`, "--workflow=build"]);
+}
+
 describe("bkit completeness check", () => {
   it("always exits 0 on a holey run", async () => {
     const r = await run(["completeness", "check", `--file=${holeyFile()}`, "--workflow=build"]);
@@ -176,6 +258,20 @@ describe("bkit completeness check", () => {
     expect(r.json.verdicts[0].verdict).toBe("CLEAN");
   });
 
+  it("emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey", async () => {
+    const clean = await checkBuildRun(completeBuildRun());
+    expect(clean.code).toBe(0);
+    expect(clean.json.verdicts[0].evidenceHoles).toEqual([]);
+    expect(clean.json.verdicts[0]).toMatchObject({ verdict: "CLEAN", holey: false });
+
+    const holey = await checkBuildRun(completeBuildRun("tests run"));
+    expect(holey.code).toBe(0);
+    expect(holey.json.verdicts[0]).toMatchObject({ verdict: "HOLEY", holey: true });
+    expect(holey.json.verdicts[0].evidenceHoles).toMatchObject([
+      { step: "build-group-gate", missing: [{ noun: "tests", verb: "run" }] },
+    ]);
+  });
+
   it("the verdicts output is described as one verdict per checked run", () => {
     const desc = completenessCommand.verbs.check.output?.verdicts;
     expect(desc).toContain("per checked run");
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 285b12baa..8eeff4299 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,7 @@
 {"schema":3,"ts":1798582895178,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":3,"lastConfirmed":1798582895178}
 {"schema":3,"ts":1798582920464,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"99c5917dc01ac28cfceb5397cf3dd54ba22c5115"},"recurrenceCount":1}
 {"schema":3,"ts":1798585554331,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":4,"lastConfirmed":1798585554331}
+{"schema":3,"ts":1798585778263,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":5,"lastConfirmed":1798585778263}
+{"schema":3,"ts":1798587985665,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":6,"lastConfirmed":1798587985665}
+{"schema":3,"ts":1798588254881,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":7,"lastConfirmed":1798588254881}
+{"schema":3,"ts":1798589583986,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":8,"lastConfirmed":1798589583986}
diff --git a/DETAILS.md b/DETAILS.md
index 85af31b6c..c5fffc584 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,9 +347,9 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>382 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/checks/status-holes.js b/dist/checks/status-holes.js
index 77bb9cc29..8d579e736 100644
--- a/dist/checks/status-holes.js
+++ b/dist/checks/status-holes.js
@@ -138,11 +138,13 @@ export function stepSections(text) {
     });
     return out;
 }
+/** Splits text at each `"{BKIT}"` that starts a call, not one that is a flag's value. */
+const CALL_SPLIT = /(?<!=)"\{BKIT\}"/;
 /** Each `"{BKIT}"` call in `text` as noun / verb / flag names. */
 function requiredCalls(text) {
     const joined = text.replace(/\\\n\s*/g, " ");
     return joined
-        .split('"{BKIT}"')
+        .split(CALL_SPLIT)
         .slice(1)
         .map((call) => {
         const [noun = "", verb = "", ...rest] = callWords(call.replace(/^ /, ""));
@@ -206,7 +208,7 @@ function branchLines(lines) {
  * below such a line stays required: there the condition may only change the call.
  */
 function inlineArms(text) {
-    const parts = text.split('"{BKIT}"');
+    const parts = text.split(CALL_SPLIT);
     return parts.slice(1).map((_, i) => {
         const before = parts.slice(0, i + 1).join('"{BKIT}"');
         const lead = [...before.matchAll(/\*\*(?:If|Else)\*\*/g)].at(-1);
@@ -216,6 +218,70 @@ function inlineArms(text) {
         return clause.includes("→") && !/\.\s/.test(clause);
     });
 }
+/**
+ * For a section with one unconditional row writer and, below its finish line, one writer
+ * that only a routed numbered sub-step reaches (build Step 8's group gate, Step 10's
+ * holistic gate): which writer each logical line's calls belong to. Undefined otherwise.
+ * The second writer's segment is its finish sub-step and the sub-steps routing to it;
+ * lines past its finish belong to neither.
+ */
+function writerSplit(logical, plain, branchFinishes) {
+    const keysAt = (lines) => [
+        ...new Set(lines.flatMap((i) => stepWrites(logical[i].text))),
+    ];
+    const primary = keysAt(plain);
+    const second = keysAt(branchFinishes);
+    const end = branchFinishes.at(-1) ?? -1;
+    const lastPlain = plain.at(-1) ?? -1;
+    if (primary.length !== 1 || second.length !== 1 || primary[0] === second[0] || end < lastPlain) {
+        return undefined;
+    }
+    let sub = null;
+    const subOf = logical.map(({ text }) => {
+        const m = /^(\d+)\. /.exec(text);
+        if (m)
+            sub = Number(m[1]);
+        else if (text.startsWith("#"))
+            sub = null;
+        return sub;
+    });
+    const finishSub = subOf[end];
+    if (finishSub === null || finishSub === undefined)
+        return undefined;
+    const routes = new RegExp(`sub-step ${finishSub}\\b`);
+    const segment = new Set([finishSub]);
+    logical.forEach(({ text }, i) => {
+        const from = subOf[i];
+        if (typeof from !== "number" || from >= finishSub)
+            return;
+        if (/\*\*(If|Else)\*\*/.test(text) && routes.test(text))
+            segment.add(from);
+    });
+    let lead = "";
+    let fence = false;
+    let guarded = false;
+    return logical.map(({ text }, i) => {
+        if (text.trimStart().startsWith("```")) {
+            fence = !fence;
+            guarded = fence && /\*\*If\*\* `[^`]*` is not held →/.test(lead);
+        }
+        else if (!fence) {
+            guarded = false;
+            if (text.trim() !== "")
+                lead = text;
+        }
+        if (i > end)
+            return {};
+        const inSegment = i > lastPlain && segment.has(subOf[i] ?? -1);
+        if (!inSegment)
+            return { writer: primary[0] };
+        return {
+            writer: second[0],
+            secondary: true,
+            ...(guarded ? { guarded: true } : {}),
+        };
+    });
+}
 /** The `"{BKIT}"` calls of one step section, each tagged with its position (R3) and branch flag (R1). */
 function sectionCalls(body) {
     const lines = body.split("\n");
@@ -238,6 +304,7 @@ function sectionCalls(body) {
     const branchFinishes = finishes.filter((i) => logical[i].branch);
     const firstBranchFinish = branchFinishes[0] ?? -1;
     const lastFinish = (plain.length > 0 ? plain : finishes).at(-1) ?? -1;
+    const split = writerSplit(logical, plain, branchFinishes);
     return perLine.flatMap((calls, i) => {
         const inline = inlineArms(logical[i].text);
         const afterBranchFinish = firstBranchFinish !== -1 && plain.length > 0 && i > firstBranchFinish;
@@ -251,6 +318,7 @@ function sectionCalls(body) {
                 : "pre",
             branch: logical[i].branch || inline[j],
             ...(afterBranchFinish ? { afterBranchFinish: true } : {}),
+            ...split?.[i],
             line: i,
         }));
     });
@@ -419,8 +487,10 @@ export function contractUnits(contract) {
  * visit (a repeat of a key starts a new one, so each group-loop repeat owns its own
  * gaps). A visit owns the calls before its first row and between its rows, and the
  * calls after its last row that are one of its `post` calls (R3); the rest belong to
- * the next visit. Matching is on noun + verb (R2). `holey` keys on `evidenceHoles` +
- * `stepHoles` only. Never throws and never filters by age.
+ * the next visit. Matching is on noun + verb (R2). A unit with two writers
+ * (`writerSplit`) judges each writer's calls on its own, and a group's repeat verify
+ * round owes no `status route` once an earlier round journaled it. `holey` keys on
+ * `evidenceHoles` + `stepHoles` only. Never throws and never filters by age.
  */
 export function check(rows, contract, options = {}) {
     const workflow = contract.workflow;
@@ -512,6 +582,7 @@ export function check(rows, contract, options = {}) {
         return n > 0;
     };
     const stepIdx = items.flatMap((it, i) => (it.kind === "step" ? [i] : []));
+    /** Per visit, each journaled call it owns: its noun + verb and its item index. */
     const owned = new Map();
     const unexpectedCalls = new Map();
     const unattributable = new Map();
@@ -546,7 +617,7 @@ export function check(rows, contract, options = {}) {
         const owner = insideVisit ?? (claimsPost ? prevVisit : nextVisit);
         const required = owner?.unit.calls.some((c) => callKey(c) === key) === true;
         if (owner && required) {
-            owned.set(owner, (owned.get(owner) ?? new Set()).add(key));
+            owned.set(owner, [...(owned.get(owner) ?? []), { key, at: i }]);
         }
         else if (workflowKeys.has(key)) {
             // R4: a workflow-level call is never charged to a step and never unexpected.
@@ -622,15 +693,66 @@ export function check(rows, contract, options = {}) {
                 });
         });
     }
+    const rowKey = (i) => {
+        const item = items[i];
+        return item?.kind === "step" ? item.key : "";
+    };
+    const groupOf = (stepRows) => stepRows.map((r) => r["group"]).find((g) => typeof g === "number");
+    /** True when the run paused or restarted after `key`'s last row before item `before`, and no group started since. */
+    const resumedSince = (key, before) => {
+        let last = before - 1;
+        while (last >= 0 && rowKey(last) !== key)
+            last -= 1;
+        if (last < 0)
+            return false;
+        const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
+        return ((since.includes(`${workflow}-decision`) || since.includes(`${workflow}-start-workflow`)) &&
+            !since.includes(`${workflow}-group-start`));
+    };
+    // Groups whose verify round already journaled `status route`, until the group starts again.
+    const routedGroups = new Set();
+    let scanned = 0;
     const occurrence = new Map();
     const exercised = new Map();
     for (const v of visits) {
         const index = (occurrence.get(v.unit) ?? 0) + 1;
         occurrence.set(v.unit, index);
+        const firstRow = v.rows[0];
+        for (; scanned < firstRow; scanned += 1) {
+            const item = items[scanned];
+            if (item?.kind !== "step" || item.key !== `${workflow}-group-start`)
+                continue;
+            const group = groupOf([item.row]);
+            if (group !== undefined)
+                routedGroups.delete(group);
+        }
+        const rowsOf = v.rows.map((i) => items[i]).flatMap((x) => (x?.kind === "step" ? [x.row] : []));
+        const calls = owned.get(v) ?? [];
+        const got = new Set(calls.map((c) => c.key));
+        // A unit with two writers judges each writer's calls on its own.
+        const primary = v.unit.calls.find((c) => c.writer !== undefined && !c.secondary)?.writer;
+        const secondary = v.unit.calls.find((c) => c.secondary)?.writer;
+        const primaryRow = v.rows.find((i) => rowKey(i) === primary);
+        const hasSecondary = v.rows.some((i) => rowKey(i) === secondary);
+        const names = (writer, key) => v.unit.calls.some((c) => c.writer === writer && callKey(c) === key);
+        // Before the primary's row a call both name is the primary's, else the secondary's.
+        const writerOf = ({ key, at }) => {
+            const order = primaryRow !== undefined && at < primaryRow ? [primary, secondary] : [secondary, primary];
+            return order.find((w) => names(w, key));
+        };
+        const gotBy = new Map();
+        for (const c of calls) {
+            const writer = secondary === undefined ? undefined : writerOf(c);
+            gotBy.set(writer, (gotBy.get(writer) ?? new Set()).add(c.key));
+        }
+        const group = groupOf(primaryRow === undefined ? rowsOf : [rowsOf[v.rows.indexOf(primaryRow)]]);
+        const routed = primary !== undefined && group !== undefined && routedGroups.has(group);
+        if (primary !== undefined && group !== undefined && gotBy.get(primary)?.has("status route")) {
+            routedGroups.add(group);
+        }
         const beforeJournal = firstCall !== -1 && v.rows.every((r) => r < firstCall);
         if (beforeJournal)
             continue;
-        const got = owned.get(v) ?? new Set();
         // A visit whose own row-writing call (`steps finish` / `steps done`) left no journaled
         // call is judged on its step row alone: the journal did not see this visit's commands.
         // A writer outside the journal window is never required, so there a visit with no
@@ -643,33 +765,51 @@ export function check(rows, contract, options = {}) {
         for (const k of got)
             pool.add(k);
         exercised.set(v.unit, pool);
-        const rowsOf = v.rows.map((i) => items[i]).flatMap((x) => (x?.kind === "step" ? [x.row] : []));
         const done = rowsOf.some((r) => r.status === undefined || r.status === "DONE");
         if (preJournal || !done)
             continue;
         const branchOnly = new Set(v.unit.branchOnlyKeys);
-        const branchOnlyVisit = branchOnly.size > 0 &&
+        const branchOnlyVisit = secondary === undefined &&
+            branchOnly.size > 0 &&
             v.unit.keys.some((k) => !branchOnly.has(k)) &&
             rowsOf.length > 0 &&
             rowsOf.every((r) => typeof r.step === "string" && branchOnly.has(r.step));
+        // A gate re-run after a pause or restart owes none of the verify step's calls.
+        const verifyNotOwed = primary !== undefined && primaryRow === undefined && resumedSince(primary, firstRow);
+        const required = (c) => {
+            if (c.secondary)
+                return !c.branch || (hasSecondary && !c.guarded);
+            if (c.writer !== undefined && verifyNotOwed)
+                return false;
+            return !c.branch;
+        };
+        // The calls after both writers' segments are reported under the last writer present.
+        const last = hasSecondary ? secondary : primary;
         const missing = new Map();
         for (const c of v.unit.calls) {
             if (branchOnlyVisit && c.afterBranchFinish)
                 continue;
-            if (!c.branch && !got.has(callKey(c)) && !missing.has(callKey(c))) {
-                missing.set(callKey(c), { noun: c.noun, verb: c.verb, flags: c.flags });
-            }
+            const key = callKey(c);
+            const seen = c.writer === undefined ? got : (gotBy.get(c.writer) ?? new Set());
+            // The group-scoped waiver covers the verify writer's call only.
+            const waived = routed && c.writer === primary && key === "status route";
+            if (!required(c) || seen.has(key) || waived)
+                continue;
+            const writer = c.writer ?? last;
+            const found = missing.get(writer) ?? new Map();
+            missing.set(writer, found);
+            if (!found.has(key))
+                found.set(key, { noun: c.noun, verb: c.verb, flags: c.flags });
+        }
+        for (const [writer, found] of missing) {
+            evidenceHoles.push({
+                step: writer ?? rowsOf[0]?.step ?? v.unit.keys[0] ?? "",
+                number: v.unit.number,
+                index,
+                ...(group === undefined ? {} : { group }),
+                missing: [...found.values()],
+            });
         }
-        if (missing.size === 0)
-            continue;
-        const group = rowsOf.map((r) => r["group"]).find((g) => typeof g === "number");
-        evidenceHoles.push({
-            step: rowsOf[0]?.step ?? v.unit.keys[0] ?? "",
-            number: v.unit.number,
-            index,
-            ...(typeof group === "number" ? { group } : {}),
-            missing: [...missing.values()],
-        });
     }
     const unexercised = [];
     if (!preJournal) {
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index e638cdbb9..0aab4d740 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -15,6 +15,7 @@ import * as path from "node:path";
 import { appendFrictionRow, appendJournalRow, engineCallRow, frictionRow, journalEnabled, launchedByGit, rebasePaused, shouldRecordFriction, } from "../ledgers/journal.js";
 import { fold, isInvocationEvent, privateDir } from "../ledgers/status.js";
 import { gitEnv, resolveGitSha } from "../ledgers/telemetry.js";
+import { DEV, MAIN } from "../shared/branches.js";
 import { parseJson } from "../shared/json.js";
 import { renderText } from "../shared/text.js";
 // ---------------------------------------------------------------------------
@@ -372,10 +373,10 @@ const FOLD_TYPES = new Set([
 ]);
 /** Most `status.jsonl` files `resolveActiveRun` reads when it walks a checkout. */
 const ACTIVE_RUN_SCAN_CAP = 500;
-/** The workflow of the last run in `file` when that run is IN_PROGRESS, else undefined. */
-function inProgressWorkflow(file) {
+/** The rows of `file` that `fold` reads; none when it is missing. */
+function runEvents(file) {
     if (!fs.existsSync(file))
-        return undefined;
+        return [];
     const events = [];
     for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
         if (line.trim() === "")
@@ -387,7 +388,11 @@ function inProgressWorkflow(file) {
         if (typeof type === "string" && FOLD_TYPES.has(type))
             events.push(parsed.value);
     }
-    const last = fold(events).at(-1);
+    return events;
+}
+/** The workflow of the last run in `file` when that run is IN_PROGRESS, else undefined. */
+function inProgressWorkflow(file) {
+    const last = fold(runEvents(file)).at(-1);
     return last?.status === "IN_PROGRESS" ? last.workflow : undefined;
 }
 /** The directories under `dir`, by name; none when `dir` is missing. */
@@ -399,15 +404,93 @@ function subdirs(dir) {
         .filter((e) => e.isDirectory())
         .map((e) => e.name);
 }
+/** The IN_PROGRESS runs among `files`, each a `status.jsonl` under the checkout `top`. */
+function inProgressRuns(top, files) {
+    const found = [];
+    for (const file of files) {
+        const workflow = inProgressWorkflow(file);
+        if (workflow !== undefined)
+            found.push({ workflow, file, bookRoot: top });
+    }
+    return found;
+}
+const onlyRun = (runs) => runs.length === 1 ? runs[0] : undefined;
+/** `fid`'s `status.jsonl` in every month bucket under `top`. */
+const fidLogs = (top, fid) => subdirs(path.join(top, "docs", "plans")).map((month) => path.join(top, statusRelPath(month, fid)));
+/** Every run's `status.jsonl` under `top`; undefined when there are more than the scan cap. */
+function allLogs(top) {
+    const files = [];
+    for (const month of subdirs(path.join(top, "docs", "plans"))) {
+        for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
+            files.push(path.join(top, statusRelPath(month, fid)));
+            if (files.length > ACTIVE_RUN_SCAN_CAP)
+                return undefined;
+        }
+    }
+    return files;
+}
+/** A workflow lock is live this long after it was taken or its run last stepped. */
+const LOCK_IDLE_MS = 1800 * 1000;
+/**
+ * The IN_PROGRESS runs under `top` whose workflow lock in the main checkout `root` names
+ * them and is live.
+ */
+function lockedRuns(top, root) {
+    const found = [];
+    for (const month of subdirs(path.join(root, "docs", "plans"))) {
+        for (const fid of subdirs(path.join(root, "docs", "plans", month, "logs"))) {
+            const lock = path.join(root, "docs", "plans", month, "logs", fid, ".lock");
+            if (!fs.existsSync(lock))
+                continue;
+            const [at, holder, holderFid] = fs.readFileSync(lock, "utf-8").trim().split(/\s+/);
+            const file = path.join(top, statusRelPath(month, fid));
+            const workflow = inProgressWorkflow(file);
+            if (workflow === undefined || holder !== workflow || holderFid !== fid)
+                continue;
+            const stepped = runEvents(file)
+                .filter((e) => e.type === "step-done" || e.type === "workflow-started")
+                .map((e) => e.at);
+            const active = [at, ...stepped].some((t) => typeof t === "string" && Date.now() - Date.parse(t) < LOCK_IDLE_MS);
+            if (active)
+                found.push({ workflow, file, bookRoot: top });
+        }
+    }
+    return found;
+}
+/**
+ * The `status.jsonl` files the checkout `top` changed: commits since the merge base with
+ * the trunk branch, the working tree and untracked files.
+ */
+function changedLogs(top) {
+    const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
+    let base = "HEAD";
+    for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
+        const found = git(top, ["merge-base", "HEAD", trunk]);
+        if (found) {
+            base = found;
+            break;
+        }
+    }
+    const listed = [
+        git(top, ["diff", "--name-only", base, "--", spec]),
+        git(top, ["ls-files", "--others", "--exclude-standard", "--", spec]),
+    ].flatMap((out) => (out ?? "").split("\n").filter((line) => line !== ""));
+    return [...new Set(listed)].map((rel) => path.join(top, rel));
+}
 /**
- * The run a command call belongs to, or undefined. In order: the command's own
- * `--file`; `--fid` (+ `--month`, default this UTC month) through `statusLocation`;
- * the single IN_PROGRESS run among the `docs/plans/<month>/logs/<fid>/status.jsonl`
- * files under the cwd's git toplevel (capped), only `--fid`'s own when it is set, so a
- * run from an earlier month is found and another feature's run never is. From the main checkout a feature
- * worktree's run is not found, so an out-of-worktree call is skipped, never
- * attributed to another run. Reads with this module's own `node:fs` and `parseJson`
- * and folds with `ledgers/status.ts`, so it never imports a `commands/**` module.
+ * The run a command call belongs to, or undefined. The command's own `--file` comes
+ * first. `--fid` (+ `--month`, default this UTC month) goes through `statusLocation`,
+ * then that feature's logs under the cwd's git toplevel, so a run from an earlier month
+ * is found and another feature's run never is.
+ *
+ * With neither, the first of these that applies decides:
+ * 1. On a `feat/*` branch, only that feature's run; a suffix that is not a slug finds none.
+ * 2. The run under a live workflow lock.
+ * 3. The IN_PROGRESS run this checkout changed.
+ * 4. The only IN_PROGRESS run in the checkout.
+ * Several matches at one level find none. From the main checkout a feature worktree's run
+ * is not found, so an out-of-worktree call is skipped, never attributed to another run.
+ * Folds with `ledgers/status.ts` and never imports a `commands/**` module.
  */
 export function resolveActiveRun(opts) {
     if ((opts.fid !== undefined && !/^[a-z0-9][a-z0-9-]*$/.test(opts.fid)) ||
@@ -451,21 +534,23 @@ export function resolveActiveRun(opts) {
     const top = git(opts.cwd, ["rev-parse", "--show-toplevel"]);
     if (top === null)
         return undefined;
-    const found = [];
-    let read = 0;
-    for (const month of subdirs(path.join(top, "docs", "plans"))) {
-        for (const fid of subdirs(path.join(top, "docs", "plans", month, "logs"))) {
-            if (++read > ACTIVE_RUN_SCAN_CAP)
-                return undefined;
-            if (opts.fid !== undefined && fid !== opts.fid)
-                continue;
-            const file = path.join(top, statusRelPath(month, fid));
-            const workflow = inProgressWorkflow(file);
-            if (workflow !== undefined)
-                found.push({ workflow, file, bookRoot: top });
-        }
+    if (opts.fid !== undefined)
+        return onlyRun(inProgressRuns(top, fidLogs(top, opts.fid)));
+    const branch = git(opts.cwd, ["symbolic-ref", "--quiet", "--short", "HEAD"]);
+    if (branch?.startsWith("feat/")) {
+        const fid = branch.slice("feat/".length);
+        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fid))
+            return undefined;
+        return onlyRun(inProgressRuns(top, fidLogs(top, fid)));
     }
-    return found.length === 1 ? found[0] : undefined;
+    const root = mainCheckoutRoot(opts.cwd);
+    const locked = root === null ? [] : lockedRuns(top, root);
+    if (locked.length > 0)
+        return onlyRun(locked);
+    const changed = inProgressRuns(top, changedLogs(top));
+    if (changed.length > 0)
+        return onlyRun(changed);
+    return onlyRun(inProgressRuns(top, allLogs(top) ?? []));
 }
 export const INVOCATION_FLAG = {
     name: "invocation",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe5987fb7..e9d25e435 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -125,9 +125,9 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>382 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3017 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -260,7 +260,7 @@ flowchart LR
         n_bkit_core_engine_checks_before_files["files<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_repo["repo<br/>19 symbols · 1 files"]
       end
-      n_bkit_core_engine_checks_status_holes["status-holes<br/>57 symbols · 1 files"]
+      n_bkit_core_engine_checks_status_holes["status-holes<br/>63 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
         n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>23 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_detect["detect<br/>61 symbols · 1 files"]
@@ -275,7 +275,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>111 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>118 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index d9ccc5bf8..45c6cfed5 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -512,3 +512,4 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798586330865,"firstTs":1793578086482,"updates":6,"kind":"failure","key":"engine-journal-misattributes-calls-to-stale-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["802","715","engine-journal-dirties-status-after-every-commit","820","67a6e07e1","docs/audits/202612/failures.md failures-2","#1015 — Completeness audit flags 29 of 30 builds and nothing follows","https://github.com/cbartens/bkit/issues/1015",".bkit/core/engine/commands/lib.ts"],"category":"observability","severity":"MEDIUM","summary":"Engine journal can still file a bkit call made without --fid under a finished run whose local status.jsonl copy is stale, when it is the only IN_PROGRESS log in a checkout that is not on a feat/ branch","description":"Part fixed by #1015: `resolveActiveRun` now takes the run from the `feat/{FID}` branch, then a live workflow lock, then the checkout's changed logs, so a stale committed log no longer collects calls on a feature branch or beside an active run. Still open: the last tier keeps the single-IN_PROGRESS checkout scan, so on `dev` with no live lock and no changed log, one stale committed IN_PROGRESS log still collects every unflagged call.","rootCause":"The last tier of `resolveActiveRun` (`.bkit/core/engine/commands/lib.ts`) trusts the local copy of a committed status.jsonl that is behind origin/dev and lacks its workflow-done row.","status":"TRIAGED"}
diff --git a/docs/observability.md b/docs/observability.md
index 156f65fab..ae51bada9 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -169,7 +169,7 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
 - `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.
 
-The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
+The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. A command with neither `--file` nor `--fid` takes its run from the `feat/{FID}` branch. On any other branch it takes the run under a live workflow lock, then the run the checkout changed, then the only `IN_PROGRESS` run in the checkout; several matches journal nothing. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
 
 ### `[bkit-steps]` prefix
 
diff --git a/docs/testing.md b/docs/testing.md
index da420c425..6f6c45301 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -878,7 +878,7 @@ The merge gate shells out to `gh api` against the GitHub Actions REST surface. T
 
 #### Tier-3 fail-open advisory channel
 
-The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
+The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. A `"{BKIT}"` that is a flag's value (`--bkit="{BKIT}"`) is not a call. Build Step 8 and Step 10 each have two writers, the verify step and the gate, and each writer's calls are judged and reported on their own. A gate's calls in Step 8 are required only when the gate wrote its row, except a `status route` behind a `**If** … is not held →` line, which stays optional. A visit that wrote only the gate's row owes no verify-step calls when a `build-decision` or `build-start-workflow` row follows the last verify row and no `build-group-start` row does. A repeat `build-plan-verify` round of a group owes no `status route` once an earlier round of that group journaled it, until the group starts again. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
 
 Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256 of the workflow markdown text that produced it) and `parentSha` (the commit the run closed on). `bkit completeness check` takes no markdown path; it always reads the current `.bkit/core/workflows/bkit-{workflow}.md`. To replay against the markdown the verdict was made from, check out the row's `parentSha` in a scratch worktree (`git worktree add {tmp} {parentSha}`), build there, and run `pnpm bkit completeness check --workflow={workflow} --file={status.jsonl}`; a changed `sourceSha` on the current markdown means the current check no longer reads the same contract, so diff the verdicts with that in mind.
 
@@ -982,7 +982,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. |
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
-| `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
+| `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month; an unflagged call resolves by the `feat/{FID}` branch, then a live workflow lock, then the checkout's changed logs); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
 | `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, `repeatTests` from repeated failing tests on the fix step's test step (omitting removed strategy fields, legacy `strategy` rows readable), run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. |
 | `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2). |
 | `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures validation (`--strategy` rejected), a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `scope` (a `build-holistic-gate` row without `scope` refused; fix and diagnose rows need no `strategy`), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call. `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing, killed, past its time limit or leaving `package.json` malformed or deleted (finish exits 1 with `generate: failed` and a friction row, and writes no step row or commit, whatever the verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). `steps finish --step=build-decision` refuses `route=continue` when a code file was committed after the verify step's commit despite `Source changed: false`, while an uncommitted edit does not count. `--attempt-of=build-decision:next` takes the number `counters derive` gives: past every superseded pause and every number a `build-decision` row of the active run already used, so a third pause never reuses a settled pause's number. |
