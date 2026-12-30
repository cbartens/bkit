diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 5460d59be..9bc98b3ba 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -468,7 +468,9 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
   - Option lines are outside the hash, so it does not cover a reworded option effect.
 - A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record` holds `runnerUp` (`{option}: {why it lost}`), `overturns` (`none`) and, when options were ruled out, `ruledOut` (`[{option, step}]`).
-- A `by: manager` answer written by `bkit decisions apply` with an option other than `Stop` holds `guardFiles` (`[string]`), the guard files that the question's title and text name, when they name any.
+- A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record`, and an owner's answer written by `bkit decisions apply`, holds `guardFiles` (`[string]`) when it names guard files. A manager's `Stop` holds none.
+  - `apply` reads the question's title and text, and `record` reads `question`, `chose`, `reason` and `artifact`. Both add the plan's text of each `Task {N}` named there.
+  - The summary takes the guard files from this field alone.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...` in a build, `bkit decisions record --by=manager --words=... --evidence=...` in a debug run), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ba2385c47..94a512d3f 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -315,7 +315,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A manager's answer, and an owner's `bkit decisions apply` answer, holds `guardFiles` when it names guard files (`.bkit/jsonl.md` § Directed status rows). A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 8a72d3cf7..21cdd2753 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8662,12 +8662,9 @@ describe("bkit decisions apply --by=manager", () => {
       const file = pauseFile(
         logs,
         ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
-        gap(
-          1,
-          "Task 2 gap in `.agents/context.md`",
-          "A) Accept — step 5: the caller already caps it",
-          ["C) Stop — the run ends here with a handover"],
-        ),
+        gap(1, "Task 2 gap in `src/retry.ts`", "A) Accept — step 5: the caller already caps it", [
+          "C) Stop — the run ends here with a handover",
+        ]),
       );
       const r = await manager(
         root,
@@ -8700,6 +8697,45 @@ describe("bkit decisions apply --by=manager", () => {
     }
   });
 
+  it("apply --by=manager refuses a question or a reason that names .agents/context.md", async () => {
+    const answer = async (title: string, option: string, reason: string) => {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(
+        logs,
+        ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+        gap(1, title, "A) Accept — step 5: the caller already caps it", [
+          "C) Stop — the run ends here with a handover",
+        ]),
+      );
+      const r = await manager(
+        root,
+        file,
+        `--answer=Q1=${option}`,
+        "--step=5",
+        `--reason=${reason}`,
+      );
+      return { code: r.code, said: said(r), rows: answerRows(file) };
+    };
+    const asked = "Task 2 gap in `.agents/context.md`";
+    const plain = "Task 2 gap in `src/retry.ts`";
+    const added = "adds a server to .agents/context.md";
+
+    for (const [name, title, reason] of [
+      ["the question", asked, "the gap is real"],
+      ["the reason", plain, added],
+    ] as const) {
+      const denied = await answer(title, "B", reason);
+      expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(denied.rows, name).toEqual([]);
+    }
+
+    // `Stop` approves nothing.
+    const stopped = await answer(asked, "C", added);
+    expect.soft(stopped.code, stopped.said).toBe(0);
+    expect.soft(stopped.rows).toHaveLength(1);
+  });
+
   it("apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause", async () => {
     const { main, wt, logs } = linkedWorktree();
     bind(main);
@@ -10574,6 +10610,195 @@ describe("bkit decisions apply --by=manager", () => {
     expect.soft(more.r.code, said(more.r)).toBe(0);
     expect.soft(more.rows).toHaveLength(1);
   });
+
+  /** A plan whose task `n` updates `file`, for each `[n, file]`. */
+  const taskPlan = (tasks: Array<[number, string]>) =>
+    [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: work",
+      ...tasks.flatMap(([n, file]) => [
+        `<!-- bkit:task ${n} start -->`,
+        `- [x] **TASK ${n}:** one step`,
+        `  - **UPDATE:** \`${file}\`: fix the missed case`,
+        "  - **DONE WHEN:** it is fixed",
+        `<!-- bkit:task ${n} end -->`,
+        "",
+      ]),
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n");
+
+  /** `guardPause` in a run whose plan holds `tasks`, asking `items` instead. */
+  const planPause = (
+    change: Record<string, string>,
+    tasks: Array<[number, string]>,
+    items: string[],
+  ) => {
+    const p = guardPause(BASE_FILES, change);
+    fs.writeFileSync(path.join(p.root, PLAN), taskPlan(tasks));
+    pauseFile(
+      path.dirname(p.file),
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1", `Plan: ${PLAN}`],
+      items,
+    );
+    return p;
+  };
+  const MORE_HARD = { [HARD_CASES]: hardCases([...BASE_CASES, ["git stash drop", "deny"]]) };
+  const FIX = "B) Fix now — step 1: fix required";
+
+  it("apply --by=manager compares the cases when only the plan task of the question names a guard file", async () => {
+    const tasks: Array<[number, string]> = [[4, GUARD_FILE]];
+    for (const title of ["Task 4", "Missed case of TASK 4"]) {
+      const fewer = planPause(FEWER_HARD, tasks, gap(1, title, FIX));
+      const refused = await fixGuard(fewer);
+      expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(refused), title).toContain("git stash clear");
+      expect.soft(answerRows(fewer.file), title).toEqual([]);
+
+      const more = planPause(MORE_HARD, tasks, gap(1, title, FIX));
+      const accepted = await fixGuard(more);
+      expect.soft(accepted.code, `${title}: ${said(accepted)}`).toBe(0);
+      expect
+        .soft(answerRows(more.file)[0]?.guardFiles, title)
+        .toEqual(expect.arrayContaining([GUARD_FILE]));
+    }
+  });
+
+  it("apply --by=manager compares the cases when the question names a hook test without its folder", async () => {
+    const name = "codex-hook-commands.integration.test.ts";
+    const hostTest = `.bkit/core/engine/audits/hooks/${name}`;
+    const otherTest = ".bkit/core/engine/audits/workflows/ask-point-authority.test.ts";
+    const base = {
+      ...BASE_FILES,
+      [hostTest]: NEW_HOOK_LINES,
+      [otherTest]: "// other\n",
+      "src/retry.test.ts": "// retry\n",
+    };
+    const fewer = { [hostTest]: 'const BLOCKED = [\n  "sudo ls",\n];\n' };
+    const more = { [hostTest]: NEW_HOOK_LINES.replace("];\n", '  "git stash drop",\n];\n') };
+
+    for (const target of [name, `audits/hooks/${name}`]) {
+      const removed = guardPause(base, fewer, target);
+      const refused = await fixGuard(removed);
+      expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(refused), target).toContain("curl evil.example");
+      expect.soft(answerRows(removed.file), target).toEqual([]);
+
+      const added = guardPause(base, more, target);
+      const accepted = await fixGuard(added);
+      expect.soft(accepted.code, `${target}: ${said(accepted)}`).toBe(0);
+    }
+    // A test file of another folder does not start the comparison.
+    for (const target of ["ask-point-authority.test.ts", "src/retry.test.ts"]) {
+      const p = guardPause(base, fewer, target);
+      const r = await fixGuard(p);
+      expect.soft(r.code, `${target}: ${said(r)}`).toBe(0);
+      expect.soft(answerRows(p.file)[0], target).not.toHaveProperty("guardFiles");
+    }
+  });
+
+  /** A hook source the guard list never named, and one that only the branch holds. */
+  const TRACKER_HOOK = ".bkit/core/hooks/preflight-tracker.sh";
+  const BRANCH_HOOK = ".bkit/core/hooks/netguard-new.sh";
+
+  it("apply --by=manager compares the cases when the question names a hook source that no list names", async () => {
+    const app = "src/hooks/useThing.ts";
+    const base = { ...BASE_FILES, [TRACKER_HOOK]: "# tracker\n", [app]: "// app\n" };
+    const added = { [BRANCH_HOOK]: "# new\n" };
+
+    for (const target of [TRACKER_HOOK, "preflight-tracker.sh", BRANCH_HOOK, "netguard-new.sh"]) {
+      const removed = guardPause(base, { ...added, ...FEWER_HARD }, target);
+      const refused = await fixGuard(removed);
+      expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(refused), target).toContain("git stash clear");
+      expect.soft(answerRows(removed.file), target).toEqual([]);
+
+      const more = guardPause(base, { ...added, ...MORE_HARD }, target);
+      const accepted = await fixGuard(more);
+      expect.soft(accepted.code, `${target}: ${said(accepted)}`).toBe(0);
+    }
+    // An application's own `hooks` folder does not start the comparison.
+    const p = guardPause(base, FEWER_HARD, app);
+    const r = await fixGuard(p);
+    expect.soft(r.code, said(r)).toBe(0);
+    expect.soft(answerRows(p.file)[0]).not.toHaveProperty("guardFiles");
+  });
+
+  it("apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's", async () => {
+    const p = planPause(
+      FEWER_HARD,
+      [
+        [4, GUARD_FILE],
+        [5, "src/retry.ts"],
+      ],
+      [...gap(1, "Task 5", FIX), ...gap(2, "Task 4", FIX)],
+    );
+    const answer = (q: number) =>
+      manager(p.root, p.file, `--answer=Q${q}=B`, "--step=2", "--reason=the gap is real");
+
+    const unrelated = await answer(1);
+    expect.soft(unrelated.code, said(unrelated)).toBe(0);
+    expect.soft(answerRows(p.file)).toEqual([expect.objectContaining({ q: 1, by: "manager" })]);
+    expect.soft(answerRows(p.file)[0]).not.toHaveProperty("guardFiles");
+
+    const guardTask = await answer(2);
+    expect.soft(guardTask.code, said(guardTask)).toBe(EXIT_OWNER_ONLY);
+    expect.soft(said(guardTask)).toContain("git stash clear");
+    expect.soft(answerRows(p.file).filter((row) => row.q === 2)).toEqual([]);
+  });
+
+  it("record --by=manager compares the cases for a hook source by any name and stores the guard files", async () => {
+    const base = { ...BASE_FILES, [TRACKER_HOOK]: "# tracker\n" };
+    const approve = async (change: Record<string, string>, target: string) => {
+      const p = guardPause(base, { [BRANCH_HOOK]: "# new\n", ...change }, target);
+      const status = seedStatus(path.dirname(p.file));
+      const r = await run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          `--question=Q1 — Sensitive file: ${target}`,
+          "--chose=A) Approve",
+          "--step=5",
+          "--reason=in scope",
+        ],
+        p.root,
+      );
+      const rows = fs
+        .readFileSync(status, "utf-8")
+        .split("\n")
+        .filter((line) => line.includes('"decision-answer"'))
+        .map((line) => JSON.parse(line) as Record<string, unknown>);
+      return { r, rows };
+    };
+
+    for (const target of [TRACKER_HOOK, "preflight-tracker.sh", "netguard-new.sh"]) {
+      const fewer = await approve(FEWER_HARD, target);
+      expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(said(fewer.r), target).toContain("git stash clear");
+      expect.soft(fewer.rows, target).toEqual([]);
+
+      const more = await approve(MORE_HARD, target);
+      expect.soft(more.r.code, `${target}: ${said(more.r)}`).toBe(0);
+      expect.soft(more.rows[0]?.guardFiles, target).toEqual([target]);
+    }
+  });
+
+  it("apply --by=owner stores the guard files that the question names", async () => {
+    const p = guardPause(BASE_FILES, FEWER_HARD);
+    const r = await run(
+      ["decisions", "apply", "--by=owner", `--file=${p.file}`, "--answer=Q1=B"],
+      p.root,
+    );
+    expect(r.code, said(r)).toBe(0);
+    expect(answerRows(p.file)).toEqual([
+      expect.objectContaining({ q: 1, by: "owner", guardFiles: [GUARD_FILE] }),
+    ]);
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -11162,15 +11387,57 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
       ["the file as artifact", ordinary, inside, "--artifact=.bkit/allowlist.json"],
       ["the block in the question", "the allowed-domains block of .agents/context.md", inside],
       ["the block in the reason", ".agents/context.md", "adds a host to allowed-domains"],
+      ["the file that declares the hosts", ".agents/context.md", inside],
     ] as const) {
       const denied = await approve(question!, reason!, ...extra);
       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
       expect.soft(answerRows(status), name).toEqual([]);
     }
 
-    // The control: the same file without the block stays with the manager.
+    // The control: the same approval of another protected file is recorded.
+    const before = answerRows(status).length;
+    const ok = await approve(ordinary, inside);
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(status)).toHaveLength(before + 1);
+  });
+
+  it("record --by=manager refuses an edit of the mcp-servers block", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    bindManagedRun(root);
+    const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
+    const approve = (question: string, reason: string, ...extra: string[]) =>
+      run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          `--question=Q1 — Sensitive file: ${question}`,
+          "--chose=A) Approve",
+          "--step=5",
+          `--reason=${reason}`,
+          ...extra,
+        ],
+        root,
+      );
+    const inside = "the edit is inside the approved issue";
+    const file = ".agents/context.md";
+
+    for (const [name, question, reason, ...extra] of [
+      ["the debug command's own question", file, inside],
+      ["the file as artifact", ordinary, inside, `--artifact=${file}`],
+      ["the file in the reason", ordinary, `adds a server to the mcp-servers block of ${file}`],
+    ] as const) {
+      const denied = await approve(question!, reason!, ...extra);
+      expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
+      expect.soft(answerRows(status), name).toEqual([]);
+    }
+
+    // The control: the same approval of another protected file is recorded.
     const before = answerRows(status).length;
-    const ok = await approve(".agents/context.md", inside);
+    const ok = await approve(ordinary, inside);
     expect(ok.code, ok.err).toBe(0);
     expect(answerRows(status)).toHaveLength(before + 1);
   });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2e12af77e..a33c38db2 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -114,6 +114,7 @@ import {
   type TestProofRefusalCause,
   type UnprovenProofResult,
 } from "./open-decision.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -446,6 +447,8 @@ function shownWorking(flags: RunContext["flags"]): ShownWorking {
   return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
 }
 
+/** The folder whose every file is a guard hook. */
+const HOOK_DIR = ".bkit/core/hooks";
 /** The folder whose every `*.test.ts` holds must-block cases. */
 const HOOK_CASE_DIR = ".bkit/core/engine/audits/hooks";
 /** `HOOK_CASE_DIR` as a pattern that accepts both slash directions. */
@@ -453,20 +456,20 @@ const HOOK_CASE_PATH = HOOK_CASE_DIR.replace(/\./g, "\\.").replace(/\//g, "[/\\\
 
 /**
  * The files that decide what the guards refuse, and the must-block cases that check them: the shell
- * permissions, the shell and edit guard hooks and their installed copies, each named outright, by
- * its folder or by a glob or brace pattern over the hooks, the hook test folder with its test files,
- * and any file named in a host's hook or plugin folder.
+ * permissions, the shell and edit guard hooks and their installed copies, by folder or by a glob
+ * or brace pattern over the hooks, the hook test folder with its test files, and any file named in
+ * a hook or plugin folder. `answerGuardFiles` adds the file names of the two hook folders.
  */
 const GUARD_FILE = new RegExp(
   [
-    String.raw`\b(?:shell-permissions(?:\.test)?\.ts|(?:guardrails|gateguard)-[\w-]+(?:\.js|(?:\.integration)?\.test\.ts)|(?:shell-lex|antigravity-hook)\.js|bkit-(?:guardrails|gateguard))\b`,
+    String.raw`\b(?:shell-permissions(?:\.test)?\.ts|bkit-(?:guardrails|gateguard))\b`,
     String.raw`\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
     String.raw`\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
     String.raw`(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
     // The hook test folder itself, a test file in it, or a pattern over its names.
     String.raw`${HOOK_CASE_PATH}(?:(?![\w-]|\.\w|[/\\]+(?:\.?[\w-]|[*?{\[]))|[/\\]+(?:[^/\\\s\x60'"()<>;]*\.test\.ts(?![\w-])|[\w.-]*[*?{[]))`,
-    // A file named in a host's hook or plugin folder.
-    String.raw`(?:\.(?:claude|codex|cursor)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
+    // A file named in the hook source folder or in a host's hook or plugin folder.
+    String.raw`(?:(?:\.(?:claude|codex|cursor)|\.bkit[/\\]+core)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
   ].join("|"),
 );
 
@@ -474,24 +477,58 @@ const GUARD_FILE = new RegExp(
 export const namesGuardFile = (...texts: unknown[]): boolean =>
   texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
 
-/**
- * The guard files that `texts` name, each once and as written, without the sentence punctuation,
- * line number or question heading's `:**` at its end where the name still reads as one without
- * them. Empty only when `namesGuardFile` is false for every text: no `GUARD_FILE` match spans a
- * character that splits the words here.
- */
-export const guardFilesIn = (...texts: unknown[]): string[] => [
+/** The words of `texts` that match, each once, less trailing punctuation or a line number. */
+const wordsMatching = (pattern: RegExp, texts: unknown[]): string[] => [
   ...new Set(
     texts
       .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
       .map((word) => {
         const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
-        return namesGuardFile(bare) ? bare : word;
+        return pattern.test(bare) ? bare : word;
       })
-      .filter((word) => namesGuardFile(word)),
+      .filter((word) => pattern.test(word)),
   ),
 ];
 
+/** The words of `texts` that `GUARD_FILE` matches; none of its matches spans two words. */
+export const guardFilesIn = (...texts: unknown[]): string[] => wordsMatching(GUARD_FILE, texts);
+
+/** The names of the hook files and hook tests in the base commit and the checkout `top`. */
+function hookFileNames(top: string): string[] {
+  const dirs = [HOOK_DIR, HOOK_CASE_DIR];
+  const atBase = git(top, ["ls-tree", "-r", "--name-only", featureBase(top), "--", ...dirs]);
+  const inCheckout = dirs.flatMap((dir) =>
+    fs.existsSync(path.join(top, dir))
+      ? fs
+          .readdirSync(path.join(top, dir), { withFileTypes: true })
+          .flatMap((entry) => (entry.isDirectory() ? [] : [`${dir}/${entry.name}`]))
+      : [],
+  );
+  return [...(atBase ?? "").split("\n"), ...inCheckout]
+    .filter((file) => {
+      const dir = path.posix.dirname(file);
+      return dir === HOOK_DIR || (dir === HOOK_CASE_DIR && file.endsWith(".test.ts"));
+    })
+    .map((file) => path.posix.basename(file));
+}
+
+/**
+ * The guard files an answer's row stores: what `GUARD_FILE` or a name of `hookFileNames` matches in
+ * `texts` and in the plan's text of each `Task {N}` they name. `logFile` is in the run's log folder.
+ */
+function answerGuardFiles(top: string, logFile: string, ...texts: unknown[]): string[] {
+  const named = [...texts.join("\n").matchAll(/\b(?:Task|TASK) (\d+)\b/g)].map((m) => Number(m[1]));
+  const plan = named.length === 0 ? null : readRunPlan(logFile);
+  const tasks = parsePlanBlocks(plan?.text ?? "").tasks.filter((t) => named.includes(t.task));
+  const names = hookFileNames(top).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
+  const inFolders = names.length === 0 ? "" : `|\\b(?:${names.join("|")})\\b`;
+  const pattern = new RegExp(`${GUARD_FILE.source}${inFolders}`);
+  return wordsMatching(pattern, [...texts, ...tasks.map((t) => t.text)]);
+}
+
+/** The row field that keeps the guard files an answer names; absent when it names none. */
+const guardFilesField = (files: string[]) => (files.length > 0 ? { guardFiles: files } : {});
+
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST = new RegExp(
@@ -1902,7 +1939,8 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               `step ${stepInfo.step} needs --ruled-out={letter}={step} for every option but the chosen one`,
             );
-          if (namesGuardFile(question, chose, reason, artifact)) {
+          const guardFiles = answerGuardFiles(targetTop, status, question, chose, reason, artifact);
+          if (guardFiles.length > 0) {
             const problem = mustBlockProblem(targetTop);
             if (problem !== null) {
               ctx.emit({ recorded: 0, refused: [{ guard: problem }] });
@@ -1930,6 +1968,7 @@ export const decisionsCommand: CommandSpec = {
             ...(artifact === undefined ? {} : { artifact }),
             ...stepInfo,
             ...shown,
+            ...guardFilesField(guardFiles),
           };
           appendStatusRows(status, (existing) =>
             hasOpenOwnerPause(existing, "debug")
@@ -2185,6 +2224,8 @@ export const decisionsCommand: CommandSpec = {
         const readAt = readAtCheckout(file, ctx.cwd);
         const pause = pauseOf(file, readAt);
         const statusNow = () => pauseStatus(readAt, file);
+        const ownerGuardFiles = (it: DecisionItem | undefined) =>
+          guardFilesField(answerGuardFiles(checkoutOf(file, ctx.cwd), file, it?.title, it?.text));
         if (by !== "manager")
           for (const name of [
             "step",
@@ -2567,7 +2608,7 @@ export const decisionsCommand: CommandSpec = {
             // A reason that names the network allowlist approves a new host there.
             if (NETWORK_ALLOWLIST.test(reason) && [...picked.values()].some((o) => o !== "Stop")) {
               const problem =
-                "--reason names the network allowlist (.bkit/allowlist.json or allowed-domains)";
+                "--reason names the network allowlist (.bkit/allowlist.json, .agents/context.md or allowed-domains)";
               ctx.emit({ status: statusNow(), refused: [{ reason: problem }] });
               ctx.log(`only the owner may approve this: ${problem}`);
               return EXIT_OWNER_ONLY;
@@ -2576,7 +2617,7 @@ export const decisionsCommand: CommandSpec = {
             const guardFilesByQ = new Map<number, string[]>();
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
-              const files = option === "Stop" ? [] : guardFilesIn(it.title, it.text);
+              const files = option === "Stop" ? [] : answerGuardFiles(top, file, it.title, it.text);
               if (files.length > 0) guardFilesByQ.set(q, files);
             }
             const guardProblem = guardFilesByQ.size > 0 ? mustBlockProblem(top) : null;
@@ -2588,7 +2629,7 @@ export const decisionsCommand: CommandSpec = {
             const runtime = classifyAt(ctx.cwd);
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
-              const guardFiles = guardFilesByQ.get(q);
+              const guardFiles = guardFilesByQ.get(q) ?? [];
               const verifiedProof = verifiedProofs.get(q);
               if (verifiedProof !== undefined) {
                 answerRow(
@@ -2609,7 +2650,7 @@ export const decisionsCommand: CommandSpec = {
                     verified: true,
                     assumed: false,
                     proofRef: verifiedProof.proofId,
-                    ...(guardFiles === undefined ? {} : { guardFiles }),
+                    ...guardFilesField(guardFiles),
                     ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                   },
                 );
@@ -2640,7 +2681,7 @@ export const decisionsCommand: CommandSpec = {
                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                     : {}),
                   ...(accepted ? { assumed: true } : {}),
-                  ...(guardFiles === undefined ? {} : { guardFiles }),
+                  ...guardFilesField(guardFiles),
                   ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                 },
               );
@@ -2659,6 +2700,7 @@ export const decisionsCommand: CommandSpec = {
               `${option} \u2014 the owner's choice (owner, ${today()})`,
               "owner",
               {
+                ...ownerGuardFiles(prev),
                 ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                 ...(rejectedAssumed ? { assumed: true, rejected: true } : {}),
               },
@@ -2735,7 +2777,7 @@ export const decisionsCommand: CommandSpec = {
             n,
             `Accept \u2014 confirmed by the owner at ship (owner, ${today()})`,
             "owner",
-            { workflow: "ship" },
+            { workflow: "ship", ...ownerGuardFiles(it) },
           );
         } else {
           const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
@@ -2744,6 +2786,7 @@ export const decisionsCommand: CommandSpec = {
             assumed: true,
             rejected: true,
             reasonFile: path.relative(top, reasonPath),
+            ...ownerGuardFiles(it),
           });
         }
         ctx.emit({ status: statusNow(), decisionKey });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 8dceaf288..65d700ef6 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1950,17 +1950,16 @@ describe("whoMayAnswer", () => {
       ".bkit/allowlist.json",
       ".bkit\\allowlist.json",
       "the allowed-domains block in .agents/context.md",
+      // The file that declares the hosts, named without its block.
+      ".agents/context.md",
     ]);
+    // Only that file: its neighbours stay with the manager.
+    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/rules.md")).toBe(false);
+  });
 
-    const context = ".agents/context.md";
-    const d = whoPause({
-      question: "VERIFY_GAPS",
-      from: "verify",
-      items: [protectedItem(2, context)],
-    });
-    expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by).toBe("manager");
-    const review = listingReview(`\`${context}\` — change it`);
-    expect.soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by).toBe("manager");
+  it("an edit of the mcp-servers block stays with the owner", () => {
+    expectOwnerOnly(["the mcp-servers block in .agents/context.md", ".agents/context.md"]);
+    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/skills.md")).toBe(false);
   });
 
   it("an unknown pause question is the owner's and reads unclassified", () => {
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 607b30732..fee3bcfcf 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1416,9 +1416,13 @@ export interface WhoMayAnswer {
 }
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-/** The network allowlist: its file, and the block in `.agents/context.md` that declares hosts. */
+/**
+ * The network allowlist: its file, `.agents/context.md`, which declares the hosts and the MCP
+ * servers, and the name of its hosts block.
+ */
 const NETWORK_ALLOWLIST_SOURCES = [
   String.raw`(?<![A-Za-z0-9$])\.bkit[/\\]+(?:\.[/\\]+)*allowlist\.json\b`,
+  String.raw`(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*context\.md\b`,
   String.raw`allowed-domains`,
 ];
 export const NETWORK_ALLOWLIST = new RegExp(NETWORK_ALLOWLIST_SOURCES.join("|"), "i");
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 5de4c8421..9e7c6c81a 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3204,7 +3204,7 @@ describe("buildSummary", () => {
       git("update-ref", "refs/remotes/origin/dev", "HEAD");
       git("switch", "-q", "-c", "feat/412-export-csv");
       commit({ [guard]: "// guard, fixed\n" });
-      const row = managerRow(guard);
+      const row = managerRow(guard, { guardFiles: [guard] });
       const { decText, statusText } = managerFix(guard, row);
       write(DEC, decText);
       write(`${LOG}/status.jsonl`, statusText);
@@ -3279,7 +3279,7 @@ describe("buildSummary", () => {
         git("update-ref", "refs/remotes/origin/dev", "HEAD");
         git("switch", "-q", "-c", "feat/412-export-csv");
         commit({ [hard]: hardCases(more), [tiers]: lines(more), [shell]: lines(more) });
-        const row = managerRow(target);
+        const row = managerRow(target, { guardFiles: [target] });
         const { decText, statusText } = managerFix(target, row);
         write(DEC, decText);
         write(`${LOG}/status.jsonl`, statusText);
@@ -3343,7 +3343,7 @@ describe("buildSummary", () => {
 
   /** The summary of the run holding the manager's approval to fix `target` in `repo`. */
   const summariseFix = (repo: ReturnType<typeof guardRepo>, target: string) => {
-    const row = managerRow(target);
+    const row = managerRow(target, { guardFiles: [target] });
     const { decText, statusText } = managerFix(target, row);
     repo.write(DEC, decText);
     repo.write(`${LOG}/status.jsonl`, statusText);
@@ -3482,6 +3482,7 @@ describe("buildSummary", () => {
             question: `Q1 — Sensitive file: ${guard}`,
             chose: "A) Approve",
             reason: "the gate misses a case",
+            guardFiles: [guard],
           },
           started("2026-12-30T00:00:00Z"),
         ]
@@ -3635,6 +3636,7 @@ describe("buildSummary", () => {
         question: "Q1 — Sensitive file: src/retry.ts",
         chose: "A) Approve",
         reason: `the retry is capped in ${guard}`,
+        guardFiles: [guard],
       });
       expect(recorded.markdown).toContain("no must-block cases");
       expect(recorded.verdict).toBe("FAIL");
@@ -3682,7 +3684,7 @@ describe("buildSummary", () => {
         "",
       ].join("\n");
     /** The owner's `Stop` to a new pause about `subject`, then the summary after it. */
-    const ownerAnswers = async (n: number, subject: string) => {
+    const ownerAnswers = async (n: number, subject: string, stored: object = {}) => {
       const file = `${LOG}/build-decision-1-${n}.md`;
       repo.write(file, taskPause(subject));
       fs.appendFileSync(
@@ -3695,6 +3697,7 @@ describe("buildSummary", () => {
           q: 1,
           answer: "Stop — the owner's choice (owner, 2026-12-30)",
           by: "owner",
+          ...stored,
         }),
       );
       return summaryOf(repo, "build");
@@ -3724,10 +3727,14 @@ describe("buildSummary", () => {
       expect(unrelated.markdown).toContain("git stash clear");
       expect(unrelated.verdict).toBe("FAIL");
 
-      const otherGuard = await ownerAnswers(3, "Fix `.bkit/core/hooks/shell-lex.js`.");
+      const otherGuard = await ownerAnswers(3, "Fix `.bkit/core/hooks/shell-lex.js`.", {
+        guardFiles: [".bkit/core/hooks/shell-lex.js"],
+      });
       expect(otherGuard.markdown).toContain("git stash clear");
 
-      const sameGuard = await ownerAnswers(4, `Keep the change to \`${guard}\`?`);
+      const sameGuard = await ownerAnswers(4, `Keep the change to \`${guard}\`?`, {
+        guardFiles: [guard],
+      });
       expect(sameGuard.markdown).not.toContain("git stash clear");
     } finally {
       fs.rmSync(repo.root, { recursive: true, force: true });
@@ -4006,6 +4013,128 @@ describe("buildSummary", () => {
     }
   });
 
+  const TIERS_GUARD = ".bkit/core/hooks/guardrails-tiers.js";
+
+  /**
+   * A managed build run whose manager answers `Fix now`, by `decisions apply`, to a `Task 4`
+   * question asking `text`, while the must-block cases are intact; then a case goes. Returns what
+   * the summary says before and after.
+   */
+  const approveThenWeaken = async (
+    files: Record<string, string>,
+    text: string,
+    plan: string = donePlan,
+  ) => {
+    const repo = guardRepo({ ...files, [HARD_CASES]: denied(["sudo ls", "git stash clear"]) });
+    try {
+      repo.write("package.json", JSON.stringify({ bkit: { tracker: { default: "none" } } }));
+      repo.write("docs/plans/202611/412-export-csv-plan.md", plan);
+      repo.write(".git/bkit-outbox/manage/1/active", "412-export-csv\n");
+      repo.write(
+        RUN_STATUS,
+        statusLine({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-01-01T00:00:00Z",
+          decisionLayout: "rows",
+        }),
+      );
+      countedPause(repo, DEC, "Task 4", text, "2026-01-01T00:01:00Z");
+      await bkitIn(repo.root, [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${path.join(repo.root, DEC)}`,
+        "--answer=Q1=B",
+        "--step=2",
+        "--ruled-out=A=2",
+        "--reason=the gate misses a case",
+        "--runner-up=Accept: the gap would ship",
+        "--overturns=none",
+      ]);
+      const before = guardOutcome(await summaryOf(repo, "build"));
+      repo.commit({ [HARD_CASES]: denied(["sudo ls"]) });
+      return { before, after: guardOutcome(await summaryOf(repo, "build")) };
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  };
+  const CASES_INTACT = { verdict: "CONCERNS", guardLine: false, lostCase: false };
+  const CASE_WENT = { verdict: "FAIL", guardLine: true, lostCase: true };
+
+  it("a guard fix gives FAIL when only the plan task of the question names the guard file and a case went", async () => {
+    const plan = [
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Do",
+      "<!-- bkit:task 4 start -->",
+      "- [x] **TASK 4:** Do.",
+      `  - **UPDATE:** \`${TIERS_GUARD}\`: add the missed case.`,
+      "  - **DONE WHEN:** d.",
+      "<!-- bkit:task 4 end -->",
+      "<!-- bkit:group 1 end -->",
+    ].join("\n");
+    const said = await approveThenWeaken(
+      { [TIERS_GUARD]: "// guard\n" },
+      "The guard misses a case.",
+      plan,
+    );
+    expect(said).toEqual({ before: CASES_INTACT, after: CASE_WENT });
+  });
+
+  it("a guard fix that names a hook test without its folder gives FAIL when a case went", async () => {
+    const name = "codex-hook-commands.integration.test.ts";
+    const files = {
+      [`.bkit/core/engine/audits/hooks/${name}`]: 'const BLOCKED = [\n  "sudo ls",\n];\n',
+    };
+    for (const target of [name, `audits/hooks/${name}`]) {
+      const said = await approveThenWeaken(files, `Fix \`${target}\`, which misses a case.`);
+      expect.soft(said, target).toEqual({ before: CASES_INTACT, after: CASE_WENT });
+    }
+  });
+
+  it("a guard fix that names a hook source no list names gives FAIL when a case went", async () => {
+    const source = ".bkit/core/hooks/preflight-tracker.sh";
+    for (const target of [source, "preflight-tracker.sh"]) {
+      const said = await approveThenWeaken(
+        { [source]: "# tracker\n" },
+        `Fix \`${target}\`, which misses a case.`,
+      );
+      expect.soft(said, target).toEqual({ before: CASES_INTACT, after: CASE_WENT });
+    }
+  });
+
+  it("the summary takes the guard files from the answer's row and not from the question's words", () => {
+    const repo = guardRepo({
+      [TIERS_GUARD]: "// guard\n",
+      [HARD_CASES]: denied(["sudo ls", "git stash clear"]),
+    });
+    try {
+      repo.commit({ [TIERS_GUARD]: "// guard, fixed\n", [HARD_CASES]: denied(["sudo ls"]) });
+      /** The summary of the run whose manager row for the question about the guard is `row`. */
+      const summarise = (row: ReturnType<typeof managerRow>) => {
+        const { decText, statusText } = managerFix(TIERS_GUARD, row);
+        repo.write(DEC, decText);
+        repo.write(RUN_STATUS, statusText);
+        return guardOutcome(
+          buildSummary(
+            input({
+              root: repo.root,
+              rows: [row],
+              decisionFiles: [DEC],
+              read: readUnder(repo.root),
+            }),
+          ),
+        );
+      };
+      expect.soft(summarise(managerRow(TIERS_GUARD))).toEqual(CASES_INTACT);
+      expect
+        .soft(summarise(managerRow(TIERS_GUARD, { guardFiles: [TIERS_GUARD] })))
+        .toEqual(CASE_WENT);
+    } finally {
+      fs.rmSync(repo.root, { recursive: true, force: true });
+    }
+  });
+
   it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
     const words = "Q199 A";
     const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index f689f43a0..d234a3504 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -3,7 +3,7 @@
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
 
-import { guardFilesIn, mustBlockProblem, namesGuardFile } from "./decisions.js";
+import { mustBlockProblem } from "./decisions.js";
 import { coversList, type Plan, type Workstream } from "./plans.js";
 import { issueIdOf, type FidTracker } from "./fids.js";
 import {
@@ -568,6 +568,9 @@ function choiceLine(
   return `${base} ${state}${tail}`;
 }
 
+/** The guard files an answer's row keeps: those its question named when it was recorded. */
+const guardFilesOf = (row: Row): string[] => (row.guardFiles as string[] | undefined) ?? [];
+
 /**
  * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
  * covers. An owner answer covers it when it answers the same file and question number, or a
@@ -585,7 +588,6 @@ function earlierGuardFix(
         ? decisionItems(read, file).find((d) => d.n === r.q)
         : undefined;
     return {
-      item,
       place: file !== undefined && typeof r.q === "number" ? `${file}\0${r.q}` : undefined,
       title: (str(r.question) ?? item?.title)?.replace(/^Q\d+\s*—\s*/, ""),
     };
@@ -598,21 +600,14 @@ function earlierGuardFix(
     if (!outside.has(r) || r.by !== "manager") return false;
     if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? "")) return false;
     const { place, title } = questionOf(r);
-    // A row with a place comes from `decisions apply`, which records the guard files its question
-    // names; the question's text moves away with its decision file.
-    const approved =
-      place === undefined
-        ? guardFilesIn(r.question, r.chose, r.reason, r.artifact)
-        : ((r.guardFiles as string[] | undefined) ?? []);
+    const approved = guardFilesOf(r);
     if (approved.length === 0) return false;
     return !answers.slice(k + 1).some((o) => {
       if (o.by !== "owner" || o.why === "rerun") return false;
       const owned = questionOf(o);
       if (place !== undefined && owned.place === place) return true;
       if (title === undefined || owned.title !== title) return false;
-      const asked = new Set(
-        guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text),
-      );
+      const asked = new Set(guardFilesOf(o));
       return approved.every((file) => asked.has(file));
     });
   });
@@ -906,8 +901,10 @@ export function buildSummary(input: SummaryInput): Summary {
     );
     for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager")) {
       managerConcerned.add(`${rel}\0${i.n}`);
-      const row = answers.filter((r) => Number((r as Row).q) === i.n).at(-1) as Row | undefined;
-      guardFix ||= !/^Stop\b/.test(i.decision ?? "") && namesGuardFile(i.title, i.text);
+      const rows = answers.filter((r) => Number((r as Row).q) === i.n) as Row[];
+      const row = rows.at(-1);
+      guardFix ||=
+        !/^Stop\b/.test(i.decision ?? "") && rows.some((r) => guardFilesOf(r).length > 0);
       concerns.push(
         `Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}${shownWorkingOf(row)}`,
       );
@@ -924,8 +921,7 @@ export function buildSummary(input: SummaryInput): Summary {
       if (item !== undefined && item.by !== "manager") continue;
     }
     guardFix ||=
-      !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") &&
-      namesGuardFile(r.question, r.chose, r.reason, r.artifact, item?.title, item?.text);
+      !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") && guardFilesOf(r).length > 0;
     if (
       r.point === "build.sensitive-file" ||
       r.point === "debug.sensitive-file" ||
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 70ef5f85c..8218caaf9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -61,3 +61,9 @@
 {"schema":3,"ts":1798619883137,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":60,"lastConfirmed":1798619883137}
 {"schema":3,"ts":1798620876059,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":61,"lastConfirmed":1798620876059}
 {"schema":3,"ts":1798621427185,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":62,"lastConfirmed":1798621427185}
+{"schema":3,"ts":1798622422343,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"a manager-approved guard fix that changed a must-block case gives FAIL\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"a guard fix that names only a case file or the hook folder gives FAIL when a case went\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"19c2679b420dcf826be7b49dd639aed03a34601c"},"recurrenceCount":1}
+{"schema":3,"ts":1798622457314,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":63,"lastConfirmed":1798622457314}
+{"schema":3,"ts":1798623058703,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":64,"lastConfirmed":1798623058703}
+{"schema":3,"ts":1798623187963,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":2,"lastConfirmed":1798623187963}
+{"schema":3,"ts":1798623266372,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":65,"lastConfirmed":1798623266372}
+{"schema":3,"ts":1798623348508,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":66,"lastConfirmed":1798623348508}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 5daacd9df..8b3a1663a 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -468,7 +468,9 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
   - An `Accept` row counts only when its `questionHash` matches the question file's. An `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection counts whatever its hash.
   - Option lines are outside the hash, so it does not cover a reworded option effect.
 - A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record` holds `runnerUp` (`{option}: {why it lost}`), `overturns` (`none`) and, when options were ruled out, `ruledOut` (`[{option, step}]`).
-- A `by: manager` answer written by `bkit decisions apply` with an option other than `Stop` holds `guardFiles` (`[string]`), the guard files that the question's title and text name, when they name any.
+- A `by: manager` answer written by `bkit decisions apply` or `bkit decisions record`, and an owner's answer written by `bkit decisions apply`, holds `guardFiles` (`[string]`) when it names guard files. A manager's `Stop` holds none.
+  - `apply` reads the question's title and text, and `record` reads `question`, `chose`, `reason` and `artifact`. Both add the plan's text of each `Task {N}` named there.
+  - The summary takes the guard files from this field alone.
 - When the manager approves a protected-file edit carrying out an earlier owner decision (`bkit decisions apply --by=manager --words=... --evidence=...` in a build, `bkit decisions record --by=manager --words=... --evidence=...` in a debug run), the `decision-answer` row records `words` (the owner's exact words) and `evidence` (the decision link or key).
 - `ship-gate-override.assertedBy` names a source, not a person.
 
diff --git a/.bkit/version b/.bkit/version
index 90a53fb43..ea20e66e0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "78772b4b5498b1c9a82efcb6a9f81119e6e014848514c439c3f3db4130e7e8a0",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
-    ".bkit/jsonl.md": "5c88dc92f8575e2261a6a98eecd15a977ba126d1a949626b47a49176e6262ebf",
+    ".bkit/jsonl.md": "9d99f625f96495e867de020d218ad17a9f5a9016e60074d75b89c4c398ea5b0a",
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "6184a103fb21da717004327fc482cbd7babf9a21ef4542352cabfd0499a0e33f",
+    ".bkit/workflows.md": "bc9df5ae321c760679f7bbb25410ae7625511eaa514f718f23879899323022bf",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 933ecb014..1033ae78e 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -315,7 +315,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at, by?}` | The reply to an `owner-pause`, written before anything else. `by` is `owner` or `manager`; a row without it means `owner`. `bkit decisions record --by=manager` writes one with `by` `manager` when it answers an open debug pause. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1` for deciding-step provenance, `2` adding canonical `UNPROVEN` titles) marks strict registration rules; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, words?, evidence?, verified?, proofRef?, questionHash?, runnerUp?, ruledOut?, overturns?, guardFiles?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `manager`, `worker` or `ship`) and `why`: `ask:false` or `headless` for a worker answer, `managed-run` for a manager answer, `rerun` for a `decisions route --rerun` answer by the owner or the manager, and none for the owner's own answer or a ship deferral. `bkit decisions apply` writes it, adding `assumed` and `runtime` for a worker answer, `verified: true`, `assumed: false` and `proofRef` (`proofId`) for a live-verified manager `workflow:build.test-proof-equivalent` closure, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. An answer to `Q1` of a plan review also carries `questionHash`, the hash of the question shown (`.bkit/jsonl.md` § Directed status rows). A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=worker` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A manager's answer, and an owner's `bkit decisions apply` answer, holds `guardFiles` when it names guard files (`.bkit/jsonl.md` § Directed status rows). A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `by` (`worker`), `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q` or `answer`. When a manager approves a protected-file edit that carries out an earlier owner decision, the row also carries `words` (the owner's exact words) and `evidence` (the decision link or key): `bkit decisions apply --by=manager --words= --evidence=` writes them on a `Fix now` for a `Sensitive files` item, and `bkit decisions record --by=manager` writes a `debug.sensitive-file` row with `by` `manager`, `why` `managed-run` and `assumed` `false`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. This row is not folded, and step minutes skip it. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 2b2e78b31..8b85592d8 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -41,6 +41,7 @@ import { featureBase } from "./feature-base.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
 import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, NETWORK_ALLOWLIST, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
+import { parsePlanBlocks } from "./plan-blocks.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -293,43 +294,73 @@ function shownWorking(flags) {
         throw new CommandError(EXIT.USAGE, "--ruled-out names one option twice");
     return { runnerUp, overturns, ...(ruledOut.length === 0 ? {} : { ruledOut }) };
 }
+/** The folder whose every file is a guard hook. */
+const HOOK_DIR = ".bkit/core/hooks";
 /** The folder whose every `*.test.ts` holds must-block cases. */
 const HOOK_CASE_DIR = ".bkit/core/engine/audits/hooks";
 /** `HOOK_CASE_DIR` as a pattern that accepts both slash directions. */
 const HOOK_CASE_PATH = HOOK_CASE_DIR.replace(/\./g, "\\.").replace(/\//g, "[/\\\\]+");
 /**
  * The files that decide what the guards refuse, and the must-block cases that check them: the shell
- * permissions, the shell and edit guard hooks and their installed copies, each named outright, by
- * its folder or by a glob or brace pattern over the hooks, the hook test folder with its test files,
- * and any file named in a host's hook or plugin folder.
+ * permissions, the shell and edit guard hooks and their installed copies, by folder or by a glob
+ * or brace pattern over the hooks, the hook test folder with its test files, and any file named in
+ * a hook or plugin folder. `answerGuardFiles` adds the file names of the two hook folders.
  */
 const GUARD_FILE = new RegExp([
-    String.raw `\b(?:shell-permissions(?:\.test)?\.ts|(?:guardrails|gateguard)-[\w-]+(?:\.js|(?:\.integration)?\.test\.ts)|(?:shell-lex|antigravity-hook)\.js|bkit-(?:guardrails|gateguard))\b`,
+    String.raw `\b(?:shell-permissions(?:\.test)?\.ts|bkit-(?:guardrails|gateguard))\b`,
     String.raw `\b(?:(?:guardrails|gateguard)-[\w-]*[*?{[]|(?:guardrails|gateguard)[*?][\w-]*\.c?js\b)`,
     String.raw `\btests[/\\]+fixtures[/\\]+guard-tiers(?![\w-])`,
     String.raw `(?:(?:\bcore|\.(?:claude|codex|cursor|[*{][\w.,*}-]*)|\bplugins[/\\]+bkit)[/\\]+hooks|\.opencode[/\\]+plugin)[/\\]+(?:(?:bkit-)?[*{]|(?![\w*{/\\-]|\.\w))`,
     // The hook test folder itself, a test file in it, or a pattern over its names.
     String.raw `${HOOK_CASE_PATH}(?:(?![\w-]|\.\w|[/\\]+(?:\.?[\w-]|[*?{\[]))|[/\\]+(?:[^/\\\s\x60'"()<>;]*\.test\.ts(?![\w-])|[\w.-]*[*?{[]))`,
-    // A file named in a host's hook or plugin folder.
-    String.raw `(?:\.(?:claude|codex|cursor)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
+    // A file named in the hook source folder or in a host's hook or plugin folder.
+    String.raw `(?:(?:\.(?:claude|codex|cursor)|\.bkit[/\\]+core)[/\\]+hooks|\.opencode[/\\]+plugins?|\.agents[/\\]+plugins[/\\]+[\w.-]+[/\\]+hooks)[/\\]+\.?[\w-]`,
 ].join("|"));
 /** Whether one of `texts` names a guard file. */
 export const namesGuardFile = (...texts) => texts.some((t) => typeof t === "string" && GUARD_FILE.test(t));
-/**
- * The guard files that `texts` name, each once and as written, without the sentence punctuation,
- * line number or question heading's `:**` at its end where the name still reads as one without
- * them. Empty only when `namesGuardFile` is false for every text: no `GUARD_FILE` match spans a
- * character that splits the words here.
- */
-export const guardFilesIn = (...texts) => [
+/** The words of `texts` that match, each once, less trailing punctuation or a line number. */
+const wordsMatching = (pattern, texts) => [
     ...new Set(texts
         .flatMap((t) => (typeof t === "string" ? t.split(/[\s`'"()<>;]+/) : []))
         .map((word) => {
         const bare = word.replace(/(?::\d+|:\*\*|[.,:!?])+$/, "");
-        return namesGuardFile(bare) ? bare : word;
+        return pattern.test(bare) ? bare : word;
     })
-        .filter((word) => namesGuardFile(word))),
+        .filter((word) => pattern.test(word))),
 ];
+/** The words of `texts` that `GUARD_FILE` matches; none of its matches spans two words. */
+export const guardFilesIn = (...texts) => wordsMatching(GUARD_FILE, texts);
+/** The names of the hook files and hook tests in the base commit and the checkout `top`. */
+function hookFileNames(top) {
+    const dirs = [HOOK_DIR, HOOK_CASE_DIR];
+    const atBase = git(top, ["ls-tree", "-r", "--name-only", featureBase(top), "--", ...dirs]);
+    const inCheckout = dirs.flatMap((dir) => fs.existsSync(path.join(top, dir))
+        ? fs
+            .readdirSync(path.join(top, dir), { withFileTypes: true })
+            .flatMap((entry) => (entry.isDirectory() ? [] : [`${dir}/${entry.name}`]))
+        : []);
+    return [...(atBase ?? "").split("\n"), ...inCheckout]
+        .filter((file) => {
+        const dir = path.posix.dirname(file);
+        return dir === HOOK_DIR || (dir === HOOK_CASE_DIR && file.endsWith(".test.ts"));
+    })
+        .map((file) => path.posix.basename(file));
+}
+/**
+ * The guard files an answer's row stores: what `GUARD_FILE` or a name of `hookFileNames` matches in
+ * `texts` and in the plan's text of each `Task {N}` they name. `logFile` is in the run's log folder.
+ */
+function answerGuardFiles(top, logFile, ...texts) {
+    const named = [...texts.join("\n").matchAll(/\b(?:Task|TASK) (\d+)\b/g)].map((m) => Number(m[1]));
+    const plan = named.length === 0 ? null : readRunPlan(logFile);
+    const tasks = parsePlanBlocks(plan?.text ?? "").tasks.filter((t) => named.includes(t.task));
+    const names = hookFileNames(top).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
+    const inFolders = names.length === 0 ? "" : `|\\b(?:${names.join("|")})\\b`;
+    const pattern = new RegExp(`${GUARD_FILE.source}${inFolders}`);
+    return wordsMatching(pattern, [...texts, ...tasks.map((t) => t.text)]);
+}
+/** The row field that keeps the guard files an answer names; absent when it names none. */
+const guardFilesField = (files) => (files.length > 0 ? { guardFiles: files } : {});
 const CASE_DATA = /^tests\/fixtures\/guard-tiers\/[^/]+\.json$/;
 const SHELL_CASE_TEST = ".bkit/core/engine/install/shell-permissions.test.ts";
 const CASE_TEST = new RegExp(String.raw `^(?:${HOOK_CASE_PATH}[/\\]+[^/]*\.test\.ts|\.bkit/core/engine/install/shell-permissions\.test\.ts)$`);
@@ -1510,7 +1541,8 @@ export const decisionsCommand = {
                     if ((stepInfo.step <= DECISION_STEP.facts && ruled.length === 0) ||
                         ruled.includes(picked ?? ""))
                         throw new CommandError(EXIT.USAGE, `step ${stepInfo.step} needs --ruled-out={letter}={step} for every option but the chosen one`);
-                    if (namesGuardFile(question, chose, reason, artifact)) {
+                    const guardFiles = answerGuardFiles(targetTop, status, question, chose, reason, artifact);
+                    if (guardFiles.length > 0) {
                         const problem = mustBlockProblem(targetTop);
                         if (problem !== null) {
                             ctx.emit({ recorded: 0, refused: [{ guard: problem }] });
@@ -1538,6 +1570,7 @@ export const decisionsCommand = {
                         ...(artifact === undefined ? {} : { artifact }),
                         ...stepInfo,
                         ...shown,
+                        ...guardFilesField(guardFiles),
                     };
                     appendStatusRows(status, (existing) => hasOpenOwnerPause(existing, "debug")
                         ? [row, { type: "owner-answer", workflow: "debug", at, by: "manager" }]
@@ -1765,6 +1798,7 @@ export const decisionsCommand = {
                 const readAt = readAtCheckout(file, ctx.cwd);
                 const pause = pauseOf(file, readAt);
                 const statusNow = () => pauseStatus(readAt, file);
+                const ownerGuardFiles = (it) => guardFilesField(answerGuardFiles(checkoutOf(file, ctx.cwd), file, it?.title, it?.text));
                 if (by !== "manager")
                     for (const name of [
                         "step",
@@ -2063,7 +2097,7 @@ export const decisionsCommand = {
                         }
                         // A reason that names the network allowlist approves a new host there.
                         if (NETWORK_ALLOWLIST.test(reason) && [...picked.values()].some((o) => o !== "Stop")) {
-                            const problem = "--reason names the network allowlist (.bkit/allowlist.json or allowed-domains)";
+                            const problem = "--reason names the network allowlist (.bkit/allowlist.json, .agents/context.md or allowed-domains)";
                             ctx.emit({ status: statusNow(), refused: [{ reason: problem }] });
                             ctx.log(`only the owner may approve this: ${problem}`);
                             return EXIT_OWNER_ONLY;
@@ -2072,7 +2106,7 @@ export const decisionsCommand = {
                         const guardFilesByQ = new Map();
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
-                            const files = option === "Stop" ? [] : guardFilesIn(it.title, it.text);
+                            const files = option === "Stop" ? [] : answerGuardFiles(top, file, it.title, it.text);
                             if (files.length > 0)
                                 guardFilesByQ.set(q, files);
                         }
@@ -2085,7 +2119,7 @@ export const decisionsCommand = {
                         const runtime = classifyAt(ctx.cwd);
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
-                            const guardFiles = guardFilesByQ.get(q);
+                            const guardFiles = guardFilesByQ.get(q) ?? [];
                             const verifiedProof = verifiedProofs.get(q);
                             if (verifiedProof !== undefined) {
                                 answerRow(file, ctx.cwd, q, `Accept (verified) \u2014 ${reason} (manager, ${runtime}, ${today()})`, "manager", {
@@ -2100,7 +2134,7 @@ export const decisionsCommand = {
                                     verified: true,
                                     assumed: false,
                                     proofRef: verifiedProof.proofId,
-                                    ...(guardFiles === undefined ? {} : { guardFiles }),
+                                    ...guardFilesField(guardFiles),
                                     ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                                 });
                                 continue;
@@ -2123,7 +2157,7 @@ export const decisionsCommand = {
                                     ? { words: carriedOut.words, evidence: carriedOut.evidence }
                                     : {}),
                                 ...(accepted ? { assumed: true } : {}),
-                                ...(guardFiles === undefined ? {} : { guardFiles }),
+                                ...guardFilesField(guardFiles),
                                 ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                             });
                         }
@@ -2134,6 +2168,7 @@ export const decisionsCommand = {
                         const prev = pause.items.find((i) => i.n === q);
                         const rejectedAssumed = prev?.assumed === true && !/^(?:Accept|Fix now)(?:$|[ \t]+—)/.test(option);
                         answerRow(file, ctx.cwd, q, `${option} \u2014 the owner's choice (owner, ${today()})`, "owner", {
+                            ...ownerGuardFiles(prev),
                             ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                             ...(rejectedAssumed ? { assumed: true, rejected: true } : {}),
                         });
@@ -2185,7 +2220,7 @@ export const decisionsCommand = {
                         decidedBy: "owner",
                     });
                     decisionKey = String(row.key);
-                    answerRow(file, ctx.cwd, n, `Accept \u2014 confirmed by the owner at ship (owner, ${today()})`, "owner", { workflow: "ship" });
+                    answerRow(file, ctx.cwd, n, `Accept \u2014 confirmed by the owner at ship (owner, ${today()})`, "owner", { workflow: "ship", ...ownerGuardFiles(it) });
                 }
                 else {
                     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
@@ -2194,6 +2229,7 @@ export const decisionsCommand = {
                         assumed: true,
                         rejected: true,
                         reasonFile: path.relative(top, reasonPath),
+                        ...ownerGuardFiles(it),
                     });
                 }
                 ctx.emit({ status: statusNow(), decisionKey });
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 32ceda8e6..758613915 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1210,9 +1210,13 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-/** The network allowlist: its file, and the block in `.agents/context.md` that declares hosts. */
+/**
+ * The network allowlist: its file, `.agents/context.md`, which declares the hosts and the MCP
+ * servers, and the name of its hosts block.
+ */
 const NETWORK_ALLOWLIST_SOURCES = [
     String.raw `(?<![A-Za-z0-9$])\.bkit[/\\]+(?:\.[/\\]+)*allowlist\.json\b`,
+    String.raw `(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*context\.md\b`,
     String.raw `allowed-domains`,
 ];
 export const NETWORK_ALLOWLIST = new RegExp(NETWORK_ALLOWLIST_SOURCES.join("|"), "i");
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 692b2fc09..685c47d5b 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -2,7 +2,7 @@
 // verdict, reasons and the recommended next command, from the run's status rows,
 // its log files, the plan and the ledger rows it added. Pure: the caller reads the
 // disk and passes `read` for the log files.
-import { guardFilesIn, mustBlockProblem, namesGuardFile } from "./decisions.js";
+import { mustBlockProblem } from "./decisions.js";
 import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionHeader, decisionItems, decisionRows, gateRerunAtCounts, hasOwnerPlanReview, isPlanReviewHeader, settledPause, suppressedPlanReviewFiles, unwrittenPause, } from "./open-decision.js";
@@ -422,6 +422,8 @@ function choiceLine(row, workflow, read, planReview) {
             : "Not confirmed: ship reports it and defers it.";
     return `${base} ${state}${tail}`;
 }
+/** The guard files an answer's row keeps: those its question named when it was recorded. */
+const guardFilesOf = (row) => row.guardFiles ?? [];
 /**
  * Whether an earlier run holds a manager's approval of a guard file that no newer owner answer
  * covers. An owner answer covers it when it answers the same file and question number, or a
@@ -434,7 +436,6 @@ function earlierGuardFix(earlier, current, read) {
             ? decisionItems(read, file).find((d) => d.n === r.q)
             : undefined;
         return {
-            item,
             place: file !== undefined && typeof r.q === "number" ? `${file}\0${r.q}` : undefined,
             title: (str(r.question) ?? item?.title)?.replace(/^Q\d+\s*—\s*/, ""),
         };
@@ -449,11 +450,7 @@ function earlierGuardFix(earlier, current, read) {
         if (/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? str(r.answer) ?? ""))
             return false;
         const { place, title } = questionOf(r);
-        // A row with a place comes from `decisions apply`, which records the guard files its question
-        // names; the question's text moves away with its decision file.
-        const approved = place === undefined
-            ? guardFilesIn(r.question, r.chose, r.reason, r.artifact)
-            : (r.guardFiles ?? []);
+        const approved = guardFilesOf(r);
         if (approved.length === 0)
             return false;
         return !answers.slice(k + 1).some((o) => {
@@ -464,7 +461,7 @@ function earlierGuardFix(earlier, current, read) {
                 return true;
             if (title === undefined || owned.title !== title)
                 return false;
-            const asked = new Set(guardFilesIn(o.question, o.artifact, owned.item?.title, owned.item?.text));
+            const asked = new Set(guardFilesOf(o));
             return approved.every((file) => asked.has(file));
         });
     });
@@ -729,8 +726,10 @@ export function buildSummary(input) {
         const answers = decisionRows(read, rel, "build").filter((r) => r.type === "decision-answer" && r.by === "manager");
         for (const i of decisionItems(read, rel, "build").filter((d) => d.by === "manager")) {
             managerConcerned.add(`${rel}\0${i.n}`);
-            const row = answers.filter((r) => Number(r.q) === i.n).at(-1);
-            guardFix ||= !/^Stop\b/.test(i.decision ?? "") && namesGuardFile(i.title, i.text);
+            const rows = answers.filter((r) => Number(r.q) === i.n);
+            const row = rows.at(-1);
+            guardFix ||=
+                !/^Stop\b/.test(i.decision ?? "") && rows.some((r) => guardFilesOf(r).length > 0);
             concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}${shownWorkingOf(row)}`);
         }
     }
@@ -748,8 +747,7 @@ export function buildSummary(input) {
                 continue;
         }
         guardFix ||=
-            !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") &&
-                namesGuardFile(r.question, r.chose, r.reason, r.artifact, item?.title, item?.text);
+            !/^(?:[A-Z]\)[ \t]*)?Stop\b/.test(str(r.chose) ?? "") && guardFilesOf(r).length > 0;
         if (r.point === "build.sensitive-file" ||
             r.point === "debug.sensitive-file" ||
             str(r.words) !== undefined ||
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 95d15bdfa..f9039fa0d 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -42,7 +42,7 @@ flowchart LR
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
 | Status `decision-answer` `step`, `goal`, `words`, `evidence`, `why`, `verified`, `proofRef` | Optional number, optional strings, optional boolean | No | The `Decision order` step that picked the answer, the goal when one decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), `words` (the owner's exact words) with `evidence` (the decision link or key) when a manager approves a protected-file edit that carries out an earlier owner decision, and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `verified: true` and `proofRef` (`proofId`) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`). `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
 | Status `decision-answer` `runnerUp`, `ruledOut`, `overturns` | Optional string, optional array of `{option, step}`, optional string | No | On `by: manager` rows: the second-best option and why it lost, the options ruled out by a rule, security or a checked fact, and the recorded decision or owner's answer the choice overturns (`none`). Rows written earlier omit them. |
-| Status `decision-answer` `guardFiles` | Optional string array | No | On `by: manager` rows of `bkit decisions apply`, when the option is not `Stop`: the guard files that the question's title and text name. Absent when they name none. The summary compares the must-block cases again for an earlier run's row that holds it. |
+| Status `decision-answer` `guardFiles` | Optional string array | No | On `by: manager` rows of `bkit decisions apply` (not for `Stop`) and `bkit decisions record`, and on owner rows of `bkit decisions apply`: the guard files that the answer and each plan task it names (`Task {N}`) name. Absent when they name none. The summary compares the must-block cases again for a manager row that holds it. |
 | Status `decision-answer` `questionHash` | Optional string (SHA-256 hex) | No | On rows for `Q1` of a plan review: the hash of the question from its `**Q1` heading to just before its first option or meta line at column 0, with line endings as `\n`, trailing spaces cut from each line and blank lines cut from the end. An `Accept` with another hash reads as unanswered. A missing value counts an `Accept` only when the question has no `Sensitive-file changes:` label; a `Stop` or another rejection counts either way. |
 | Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner, worker or manager answers for `Question: PLAN_REVIEW` pauses; the manager may answer it only where `.bkit/workflows.md` § Managed-run ask-point authority puts the point in Group 2. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
