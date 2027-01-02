diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 2b12f4b94..f193e1b2d 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -685,17 +685,19 @@ describe("plan review summary and unreviewed listing", () => {
 
   const planRelOf = (fid: string) => `docs/plans/202612/${fid}-plan.md`;
   const logRelOf = (fid: string) => `docs/plans/202612/logs/${fid}`;
-  const decisionRelOf = (fid: string, n: number) => `${logRelOf(fid)}/build-decision-${n}-1.md`;
+  const decisionRelOf = (fid: string, n: number, workflow = "build") =>
+    `${logRelOf(fid)}/${workflow}-decision-${n}-1.md`;
 
-  /** A counted `PLAN_REVIEW` pause number `n` of `fid` listing `changes`, owner-accepted or unanswered. */
+  /** A `PLAN_REVIEW` pause number `n` of `fid` listing `changes`, owner-accepted or unanswered. */
   function addPause(
     root: string,
     fid: string,
     n: number,
     changes: string[],
-    opts: { accepted?: boolean } = {},
+    opts: { accepted?: boolean; counted?: boolean; workflow?: string; ask?: string } = {},
   ) {
-    const file = decisionRelOf(fid, n);
+    const workflow = opts.workflow ?? "build";
+    const file = decisionRelOf(fid, n, workflow);
     const at = `2026-12-27T00:0${n}:00Z`;
     const decision = [
       "Question: PLAN_REVIEW",
@@ -703,7 +705,7 @@ describe("plan review summary and unreviewed listing", () => {
       `Plan: ${planRelOf(fid)}`,
       "Pause step: 4",
       "",
-      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+      `**Q1 — Plan review:** ${opts.ask ?? "The plan is ready to build. Accept it?"}`,
       ...(changes.length === 0 ? [] : ["**Sensitive-file changes:**", ...changes]),
       "A) Accept — approve and build",
       "B) Stop — hand over",
@@ -714,13 +716,13 @@ describe("plan review summary and unreviewed listing", () => {
     const logDir = path.join(root, logRelOf(fid));
     fs.mkdirSync(logDir, { recursive: true });
     fs.writeFileSync(path.join(root, file), decision);
-    const rows: object[] = [{ type: "decision-counts", workflow: "build", file, at }];
-    if (n === 1)
-      rows.unshift({ type: "workflow-started", workflow: "build", at, plan: planRelOf(fid) });
+    const rows: object[] =
+      opts.counted === false ? [] : [{ type: "decision-counts", workflow, file, at }];
+    if (n === 1) rows.unshift({ type: "workflow-started", workflow, at, plan: planRelOf(fid) });
     if (opts.accepted)
       rows.push({
         type: "decision-answer",
-        workflow: "build",
+        workflow,
         file,
         q: 1,
         answer: "Accept — owner approved",
@@ -901,6 +903,384 @@ describe("plan review summary and unreviewed listing", () => {
     expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
   });
 
+  /** One linked worktree of `repo` for each name, in the order `git worktree list` prints them. */
+  function linkedWorktrees(repo: string, prefix: string, names: string[]): string[] {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(base);
+    const git = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: repo, encoding: "utf-8" });
+      expect(res.status, res.stderr).toBe(0);
+    };
+    git(
+      ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+      ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+    );
+    return names.map((name) => {
+      const wt = path.join(base, name);
+      git("worktree", "add", "-q", "-b", `feat/${name}`, wt);
+      fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+      return wt;
+    });
+  }
+
+  it("plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one", async () => {
+    const repo = reviewRepo("bkit-plans-later-");
+    const [wt] = linkedWorktrees(repo, "bkit-plans-later-wt-", ["wt"]) as [string];
+    const fid = "501-later";
+    for (const root of [repo, wt])
+      fs.writeFileSync(path.join(root, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    addPause(wt, fid, 1, [CI_CHANGE]);
+    addPause(wt, fid, 2, [CI_CHANGE]);
+
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.worktree).toBe(wt);
+    expect(listed.plans[0]!.decisionFile).toBe(decisionRelOf(fid, 2));
+    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 2)));
+  });
+
+  it("plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted", async () => {
+    const repo = reviewRepo("bkit-plans-older-");
+    const [wt] = linkedWorktrees(repo, "bkit-plans-older-wt-", ["wt"]) as [string];
+    const fid = "501-older";
+    const reworded = "- `.github/workflows/ci.yml` — add two unit shards";
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([reworded]));
+    addPause(repo, fid, 1, [CI_CHANGE]);
+    addPause(repo, fid, 2, [reworded], { accepted: true });
+    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(wt, fid, 1, [CI_CHANGE]);
+
+    expect((await unreviewed(repo)).count).toBe(0);
+  });
+
+  type RuleRow = [
+    age: "older" | "same" | "newer" | "tied",
+    text: "same" | "other",
+    held: "accepted" | "open" | "none",
+    plan: "covered" | "uncovered" | "unreadable",
+    accepter: "reviewed" | "unreviewed",
+    expected: "listed" | "off",
+  ];
+  const RELEASE_CHANGE = "- `.github/workflows/release.yml` — tag the build";
+  /** One feature of the shared setup, and what the list must show for the waiting checkout. */
+  interface RuleCase {
+    fid: string;
+    name: string;
+    expected: "listed" | "off";
+    /** The number of the pause that waits. */
+    n: number;
+    /** The checkouts whose walk is compared. */
+    from: string[];
+  }
+
+  const writeRulePlan = (root: string, fid: string, changes: string[], ticked = false) =>
+    fs.writeFileSync(path.join(root, planRelOf(fid)), sensitivePlan(changes, ticked));
+
+  /** Writes feature `fid` of `row` into both checkouts; `counted` is for the held copy. */
+  function arrangeRuleRow(
+    accepting: string,
+    waiting: string,
+    fid: string,
+    row: RuleRow,
+    counted: boolean,
+  ) {
+    const [age, text, held, plan, accepter] = row;
+    const newest = {
+      older: { n: 1, workflow: "build" },
+      same: { n: 2, workflow: "build" },
+      newer: { n: 3, workflow: "build" },
+      tied: { n: 2, workflow: "plan" },
+    }[age];
+    const ask = { same: undefined, other: "The plan changed. Accept it?" }[text];
+    addPause(accepting, fid, newest.n, [CI_CHANGE], {
+      accepted: true,
+      workflow: newest.workflow,
+      ask,
+    });
+    // For `same` age, the held question is the accepted file itself.
+    if (age !== "same" && held !== "none")
+      addPause(accepting, fid, 2, [CI_CHANGE], { accepted: held === "accepted", counted });
+    const reviewed = accepter === "reviewed";
+    writeRulePlan(accepting, fid, reviewed ? [CI_CHANGE] : [CI_CHANGE, HOOK_CHANGE]);
+    if (plan === "unreadable") fs.mkdirSync(path.join(waiting, planRelOf(fid)));
+    else if (plan === "uncovered") writeRulePlan(waiting, fid, [CI_CHANGE, HOOK_CHANGE]);
+    // A plan that grew past its approved question leaves the `Accept` there covering no listed
+    // file, so beside an unreviewed plan the covered waiting plan is one with its box ticked.
+    else writeRulePlan(waiting, fid, [CI_CHANGE], !reviewed);
+    addPause(waiting, fid, 2, [CI_CHANGE]);
+  }
+
+  /** One feature for each row, plus a second one where the walk order changes the held copy. */
+  function arrangeRuleTable(accepting: string, waiting: string, rows: RuleRow[]) {
+    const cases: (RuleCase & { row: RuleRow })[] = [];
+    const add = (row: RuleRow, suffix: string, counted: boolean, from: string[]) => {
+      const [age, text, held, plan, accepter, expected] = row;
+      const fid = `${600 + cases.length}-rule`;
+      const name = `${age} · ${text} text · held ${held} · plan ${plan} · accepter ${accepter}`;
+      arrangeRuleRow(accepting, waiting, fid, row, counted);
+      cases.push({ fid, name: `${name}${suffix}`, expected, n: 2, from, row });
+    };
+    for (const row of rows) {
+      const [age, , held, , accepter] = row;
+      // An older accepted pause leaves an open copy as the newest one there, which the list shows
+      // for that checkout itself and which would stand for the waiting one. Walked from there, the
+      // copy is left uncounted, so that only the waiting checkout can be listed.
+      const ownEntry = age === "older" && held === "open" && accepter === "unreviewed";
+      add(row, "", !ownEntry, [accepting, waiting]);
+      if (ownEntry) add(row, " · held copy counted", true, [waiting]);
+    }
+    return cases;
+  }
+
+  /** The named rows, each its own feature in the same checkouts. */
+  function arrangeNamedRows(accepting: string, waiting: string, third: string): RuleCase[] {
+    const both = [accepting, waiting];
+    const grown = [CI_CHANGE, RELEASE_CHANGE, HOOK_CHANGE];
+    const widened = [CI_CHANGE, HOOK_CHANGE];
+    const released = [CI_CHANGE, RELEASE_CHANGE];
+
+    // Case A: 1-1 accepted and an open 2-1 with the same list, and a copy of 2-1 waits elsewhere.
+    const caseA = "901-case-a";
+    writeRulePlan(accepting, caseA, [CI_CHANGE]);
+    addPause(accepting, caseA, 1, [CI_CHANGE], { accepted: true });
+    addPause(accepting, caseA, 2, [CI_CHANGE]);
+    writeRulePlan(waiting, caseA, [CI_CHANGE]);
+    addPause(waiting, caseA, 2, [CI_CHANGE]);
+
+    // Case B: 1-1 and a later 2-1 accepted, then the plan grew, and a copy of 1-1 waits elsewhere.
+    const caseB = "902-case-b";
+    writeRulePlan(accepting, caseB, grown);
+    addPause(accepting, caseB, 1, [CI_CHANGE], { accepted: true });
+    addPause(accepting, caseB, 2, released, { accepted: true });
+    writeRulePlan(waiting, caseB, [CI_CHANGE]);
+    addPause(waiting, caseB, 1, [CI_CHANGE]);
+
+    // Two other checkouts: one accepted only an older pause, the third one a newer one.
+    const two = "903-two-others";
+    writeRulePlan(accepting, two, [CI_CHANGE]);
+    addPause(accepting, two, 1, [CI_CHANGE], { accepted: true });
+    writeRulePlan(waiting, two, widened);
+    addPause(waiting, two, 2, widened);
+    writeRulePlan(third, two, released);
+    addPause(third, two, 3, released, { accepted: true });
+
+    // The age is that of the newest accepted pause, not of an earlier one.
+    const newest = "904-newest";
+    writeRulePlan(accepting, newest, released);
+    addPause(accepting, newest, 1, [CI_CHANGE], { accepted: true });
+    addPause(accepting, newest, 3, released, { accepted: true });
+    writeRulePlan(waiting, newest, widened);
+    addPause(waiting, newest, 2, widened);
+
+    // The `Accept` covers nothing once the plan there grew past the question it answered.
+    const outgrown = "905-outgrown";
+    writeRulePlan(accepting, outgrown, widened);
+    addPause(accepting, outgrown, 2, [CI_CHANGE], {
+      accepted: true,
+      ask: "The plan changed. Accept it?",
+    });
+    writeRulePlan(waiting, outgrown, [CI_CHANGE]);
+    addPause(waiting, outgrown, 2, [CI_CHANGE]);
+
+    return [
+      { fid: caseA, name: "case A", expected: "off", n: 2, from: both },
+      { fid: caseB, name: "case B", expected: "off", n: 1, from: both },
+      {
+        fid: two,
+        name: "two other checkouts, one takes it off",
+        expected: "off",
+        n: 2,
+        from: [...both, third],
+      },
+      {
+        fid: newest,
+        name: "newest of two accepted pauses is newer",
+        expected: "off",
+        n: 2,
+        from: both,
+      },
+      {
+        fid: outgrown,
+        name: "same age, other text, accepting plan grew past its question",
+        expected: "listed",
+        n: 2,
+        from: both,
+      },
+    ];
+  }
+
+  /** The list walked from `first`, by feature. */
+  const walkFrom = (first: string) => ({
+    first,
+    entries: new Map(pendingPlanReviews(first).map((p) => [p.fid, p])),
+  });
+
+  /** The mismatch, if any, of what `walk` shows for the feature of `c` in the checkout `waits`. */
+  function wrongRow(c: RuleCase, walk: ReturnType<typeof walkFrom>, waits: string): string[] {
+    const entry = walk.entries.get(c.fid);
+    let actual = "off";
+    if (entry !== undefined) {
+      const checkout = entry.worktree ?? walk.first;
+      if (checkout !== waits) actual = `the entry of ${path.basename(checkout)}`;
+      else if (entry.decisionFile !== decisionRelOf(c.fid, c.n)) actual = entry.decisionFile;
+      else actual = "listed";
+    }
+    if (actual === c.expected) return [];
+    const from = path.basename(walk.first);
+    return [`${c.name} · walked from ${from}: expected ${c.expected}, got ${actual}`];
+  }
+
+  /** The mismatch, if any, of whether `plans summary` counts the accepting plan as reviewed. */
+  async function wrongSetup(accepting: string, fid: string, row: RuleRow, checked: Set<string>) {
+    const [age, text, held, , accepter] = row;
+    const setup = [age, text, held, accepter].join(" · ");
+    if (checked.has(setup)) return [];
+    checked.add(setup);
+    const reviewed = await summaryReviewed(accepting, fid);
+    if (reviewed === (accepter === "reviewed")) return [];
+    return [`setup ${setup}: plans summary says reviewed ${reviewed}`];
+  }
+
+  it("an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age", async () => {
+    // One checkout waits on `build-decision-2-1.md`, whose question lists the CI file. The other,
+    // the accepting checkout, holds an owner `Accept`. Columns:
+    // - age of the newest pause accepted there: older (1-1), same (2-1), newer (3-1), or tied
+    //   (`plan-decision-2-1.md`: the same age under another file name)
+    // - its question text against the waiting one: same or other
+    // - whether that checkout holds the waiting question itself (same name, same text)
+    // - the waiting plan: its protected files covered or not covered by that `Accept`, or unreadable.
+    //   Beside an unreviewed plan, covered means a ticked box (see `arrangeRuleRow`)
+    // - whether the accepting checkout counts its own plan as reviewed
+    // - what the list must show for the waiting checkout
+    // Combinations that cannot exist:
+    // - older, held accepted: the newest accepted pause would be at least as new as the waiting one
+    // - same, same text, held open or none: the accepted file is the waiting question itself
+    // - same, other text, held open or accepted: one file per name, and it holds the other text
+    // - tied, held accepted: 2-1 is then accepted there, which the `same` rows hold
+    // prettier-ignore
+    const rows: RuleRow[] = [
+      ["older", "same", "open", "covered", "reviewed", "off"],
+      ["older", "same", "open", "covered", "unreviewed", "listed"],
+      ["older", "same", "open", "uncovered", "reviewed", "off"],
+      ["older", "same", "open", "uncovered", "unreviewed", "listed"],
+      ["older", "same", "open", "unreadable", "reviewed", "off"],
+      ["older", "same", "open", "unreadable", "unreviewed", "listed"],
+      ["older", "same", "none", "covered", "reviewed", "listed"],
+      ["older", "same", "none", "covered", "unreviewed", "listed"],
+      ["older", "same", "none", "uncovered", "reviewed", "listed"],
+      ["older", "same", "none", "uncovered", "unreviewed", "listed"],
+      ["older", "same", "none", "unreadable", "reviewed", "listed"],
+      ["older", "same", "none", "unreadable", "unreviewed", "listed"],
+      ["older", "other", "open", "covered", "reviewed", "off"],
+      ["older", "other", "open", "covered", "unreviewed", "listed"],
+      ["older", "other", "open", "uncovered", "reviewed", "off"],
+      ["older", "other", "open", "uncovered", "unreviewed", "listed"],
+      ["older", "other", "open", "unreadable", "reviewed", "off"],
+      ["older", "other", "open", "unreadable", "unreviewed", "listed"],
+      ["older", "other", "none", "covered", "reviewed", "listed"],
+      ["older", "other", "none", "covered", "unreviewed", "listed"],
+      ["older", "other", "none", "uncovered", "reviewed", "listed"],
+      ["older", "other", "none", "uncovered", "unreviewed", "listed"],
+      ["older", "other", "none", "unreadable", "reviewed", "listed"],
+      ["older", "other", "none", "unreadable", "unreviewed", "listed"],
+
+      ["same", "same", "accepted", "covered", "reviewed", "off"],
+      ["same", "same", "accepted", "covered", "unreviewed", "off"],
+      ["same", "same", "accepted", "uncovered", "reviewed", "off"],
+      ["same", "same", "accepted", "uncovered", "unreviewed", "off"],
+      ["same", "same", "accepted", "unreadable", "reviewed", "off"],
+      ["same", "same", "accepted", "unreadable", "unreviewed", "off"],
+      ["same", "other", "none", "covered", "reviewed", "off"],
+      ["same", "other", "none", "covered", "unreviewed", "off"],
+      ["same", "other", "none", "uncovered", "reviewed", "listed"],
+      ["same", "other", "none", "uncovered", "unreviewed", "listed"],
+      ["same", "other", "none", "unreadable", "reviewed", "listed"],
+      ["same", "other", "none", "unreadable", "unreviewed", "listed"],
+
+      ["newer", "same", "accepted", "covered", "reviewed", "off"],
+      ["newer", "same", "accepted", "covered", "unreviewed", "off"],
+      ["newer", "same", "accepted", "uncovered", "reviewed", "off"],
+      ["newer", "same", "accepted", "uncovered", "unreviewed", "off"],
+      ["newer", "same", "accepted", "unreadable", "reviewed", "off"],
+      ["newer", "same", "accepted", "unreadable", "unreviewed", "off"],
+      ["newer", "same", "open", "covered", "reviewed", "off"],
+      ["newer", "same", "open", "covered", "unreviewed", "listed"],
+      ["newer", "same", "open", "uncovered", "reviewed", "off"],
+      ["newer", "same", "open", "uncovered", "unreviewed", "listed"],
+      ["newer", "same", "open", "unreadable", "reviewed", "off"],
+      ["newer", "same", "open", "unreadable", "unreviewed", "listed"],
+      ["newer", "same", "none", "covered", "reviewed", "off"],
+      ["newer", "same", "none", "covered", "unreviewed", "listed"],
+      ["newer", "same", "none", "uncovered", "reviewed", "off"],
+      ["newer", "same", "none", "uncovered", "unreviewed", "listed"],
+      ["newer", "same", "none", "unreadable", "reviewed", "off"],
+      ["newer", "same", "none", "unreadable", "unreviewed", "listed"],
+      ["newer", "other", "accepted", "covered", "reviewed", "off"],
+      ["newer", "other", "accepted", "covered", "unreviewed", "off"],
+      ["newer", "other", "accepted", "uncovered", "reviewed", "off"],
+      ["newer", "other", "accepted", "uncovered", "unreviewed", "off"],
+      ["newer", "other", "accepted", "unreadable", "reviewed", "off"],
+      ["newer", "other", "accepted", "unreadable", "unreviewed", "off"],
+      ["newer", "other", "open", "covered", "reviewed", "off"],
+      ["newer", "other", "open", "covered", "unreviewed", "listed"],
+      ["newer", "other", "open", "uncovered", "reviewed", "off"],
+      ["newer", "other", "open", "uncovered", "unreviewed", "listed"],
+      ["newer", "other", "open", "unreadable", "reviewed", "off"],
+      ["newer", "other", "open", "unreadable", "unreviewed", "listed"],
+      ["newer", "other", "none", "covered", "reviewed", "off"],
+      ["newer", "other", "none", "covered", "unreviewed", "listed"],
+      ["newer", "other", "none", "uncovered", "reviewed", "off"],
+      ["newer", "other", "none", "uncovered", "unreviewed", "listed"],
+      ["newer", "other", "none", "unreadable", "reviewed", "off"],
+      ["newer", "other", "none", "unreadable", "unreviewed", "listed"],
+
+      ["tied", "same", "open", "covered", "reviewed", "off"],
+      ["tied", "same", "open", "covered", "unreviewed", "off"],
+      ["tied", "same", "open", "uncovered", "reviewed", "off"],
+      ["tied", "same", "open", "uncovered", "unreviewed", "listed"],
+      ["tied", "same", "open", "unreadable", "reviewed", "off"],
+      ["tied", "same", "open", "unreadable", "unreviewed", "listed"],
+      ["tied", "same", "none", "covered", "reviewed", "off"],
+      ["tied", "same", "none", "covered", "unreviewed", "off"],
+      ["tied", "same", "none", "uncovered", "reviewed", "listed"],
+      ["tied", "same", "none", "uncovered", "unreviewed", "listed"],
+      ["tied", "same", "none", "unreadable", "reviewed", "listed"],
+      ["tied", "same", "none", "unreadable", "unreviewed", "listed"],
+      ["tied", "other", "open", "covered", "reviewed", "off"],
+      ["tied", "other", "open", "covered", "unreviewed", "off"],
+      ["tied", "other", "open", "uncovered", "reviewed", "off"],
+      ["tied", "other", "open", "uncovered", "unreviewed", "listed"],
+      ["tied", "other", "open", "unreadable", "reviewed", "off"],
+      ["tied", "other", "open", "unreadable", "unreviewed", "listed"],
+      ["tied", "other", "none", "covered", "reviewed", "off"],
+      ["tied", "other", "none", "covered", "unreviewed", "off"],
+      ["tied", "other", "none", "uncovered", "reviewed", "listed"],
+      ["tied", "other", "none", "uncovered", "unreviewed", "listed"],
+      ["tied", "other", "none", "unreadable", "reviewed", "listed"],
+      ["tied", "other", "none", "unreadable", "unreviewed", "listed"],
+    ];
+
+    const repo = reviewRepo("bkit-plans-rule-");
+    const [wt, third] = linkedWorktrees(repo, "bkit-plans-rule-wt-", ["wt", "wt2"]) as [
+      string,
+      string,
+    ];
+    // The main checkout accepts and `wt` waits. Every row is its own feature in one setup, and
+    // the list is walked once from each checkout.
+    const table = arrangeRuleTable(repo, wt, rows);
+    const cases = [...table, ...arrangeNamedRows(repo, wt, third)];
+    const mismatches: string[] = [];
+    const checked = new Set<string>();
+    for (const { fid, row } of table)
+      mismatches.push(...(await wrongSetup(repo, fid, row, checked)));
+    for (const walk of [repo, wt, third].map(walkFrom))
+      for (const c of cases.filter((each) => each.from.includes(walk.first)))
+        mismatches.push(...wrongRow(c, walk, wt));
+
+    expect(mismatches).toEqual([]);
+  });
+
   it("plans unreviewed escapes shell characters in the bkit path", async () => {
     const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-esc-")));
     dirs.push(base);
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 674a32cb5..d137af073 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -553,14 +553,75 @@ function planReviewed(
   });
 }
 
+/** One checkout's plan-review pauses of a feature; `latestRel` is its newest counted one. */
+interface ReviewLog {
+  tree: string;
+  read: ReadText;
+  statusRel: string;
+  decisionRels: string[];
+  latestRel: string;
+}
+
+/** A pause that its own checkout counts as waiting for the owner. */
+interface WaitingPause {
+  key: string;
+  tree: string;
+  planText: string | null;
+  questionHash: string | undefined;
+  entry: PendingPlanReview;
+}
+
+/** The text of the plan on the `Plan:` line of `decisionRel`, `null` when it cannot be read. */
+function pausedPlanText(read: ReadText, decisionRel: string): string | null {
+  const planRel = decisionHeader(read(decisionRel) ?? "").Plan ?? "";
+  return planRel === "" ? null : read(planRel);
+}
+
+function questionHashOf(read: ReadText, rel: string): string | undefined {
+  return questionHashField(read(rel) ?? "", 1).questionHash;
+}
+
+/**
+ * Whether `other`, another checkout with an owner `Accept` for the feature, takes `pause` off the
+ * list of {@link pendingPlanReviews}. `decisionRels` are in age order.
+ */
+function takesOff(other: ReviewLog, pause: WaitingPause): boolean {
+  const { read, statusRel, decisionRels, latestRel } = other;
+  const accepted = (rel: string) => hasOwnerPlanReview(read, statusRel, [rel]);
+  const ownPlanReviewed = () => {
+    const text = pausedPlanText(read, latestRel);
+    return text !== null && planReviewed(read, statusRel, decisionRels, text);
+  };
+  const name = path.basename(pause.entry.decisionFile);
+  const held = decisionRels.find((rel) => path.basename(rel) === name);
+  if (
+    held !== undefined &&
+    pause.questionHash !== undefined &&
+    questionHashOf(read, held) === pause.questionHash &&
+    (accepted(held) || ownPlanReviewed())
+  ) {
+    return true;
+  }
+  const newest = [...decisionRels].reverse().find(accepted);
+  if (newest === undefined) return false;
+  const [acceptedRound, acceptedNumber] = decisionSortKey(path.basename(newest));
+  const [waitingRound, waitingNumber] = decisionSortKey(name);
+  const age = acceptedRound - waitingRound || acceptedNumber - waitingNumber;
+  if (age > 0) return ownPlanReviewed();
+  const { planText } = pause;
+  return age === 0 && planText !== null && planReviewed(read, statusRel, decisionRels, planText);
+}
+
 /**
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
  * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
- * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
- * A pause is left out too when another checkout holds an owner `Accept` of the same decision file
- * name with the same question text.
- * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
- * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ * that {@link planReviewed} reports as not reviewed; an unreadable `Plan:` file is not reviewed.
+ * Another checkout with an owner `Accept` for the same feature and month takes a pause off:
+ * when it holds the same question (file name and text) and accepted it or counts its own plan as
+ * reviewed; otherwise by the age of the newest pause accepted there: the same age, when the
+ * `Accept` covers the waiting plan's protected files; newer, when it counts its own plan as
+ * reviewed; older, never. Deduplicates by `(month, fid)`, ignores legacy pre-`#909` logs, and
+ * tolerates malformed `status.jsonl` lines.
  */
 export function pendingPlanReviews(
   root: string,
@@ -577,18 +638,8 @@ export function pendingPlanReviews(
   }
   const primary = roots[0]!;
   const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
-  const accepts = new Map<
-    string,
-    { read: ReadText; statusRel: string; decisionRels: string[] }[]
-  >();
-  const waiting: {
-    key: string;
-    planText: string | null;
-    questionHash: string | undefined;
-    entry: PendingPlanReview;
-  }[] = [];
-  const questionHashOf = (read: ReadText, rel: string) =>
-    questionHashField(read(rel) ?? "", 1).questionHash;
+  const accepts = new Map<string, ReviewLog[]>();
+  const waiting: WaitingPause[] = [];
 
   for (const tree of roots) {
     const plansDir = path.join(tree, "docs", "plans");
@@ -668,14 +719,14 @@ export function pendingPlanReviews(
         const statusRel = path.relative(tree, statusAbs);
         const relOf = (f: string) => path.relative(tree, path.join(logDir, f));
         const decisionRels = planDecisions.map(relOf);
+        const latestRel = relOf(countedDecisions.at(-1)!);
         if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
-          accepts.set(key, [...(accepts.get(key) ?? []), { read, statusRel, decisionRels }]);
+          const log = { tree, read, statusRel, decisionRels, latestRel };
+          accepts.set(key, [...(accepts.get(key) ?? []), log]);
         }
 
-        const latestRel = relOf(countedDecisions.at(-1)!);
         if (hasOwnerPlanReview(read, statusRel, [latestRel])) continue;
-        const planRel = decisionHeader(read(latestRel) ?? "").Plan ?? "";
-        const planText = planRel === "" ? null : read(planRel);
+        const planText = pausedPlanText(read, latestRel);
         if (planText !== null && planReviewed(read, statusRel, decisionRels, planText)) continue;
 
         const isWorktree = tree !== primary;
@@ -683,6 +734,7 @@ export function pendingPlanReviews(
         if (hasControlChar(commandTarget)) continue;
         waiting.push({
           key,
+          tree,
           planText,
           questionHash: questionHashOf(read, latestRel),
           entry: {
@@ -699,24 +751,9 @@ export function pendingPlanReviews(
   }
 
   const pendingByKey = new Map<string, PendingPlanReview>();
-  for (const { key, planText, questionHash, entry } of waiting) {
-    const name = path.basename(entry.decisionFile);
-    const others = accepts.get(key) ?? [];
-    const samePauseAccepted =
-      questionHash !== undefined &&
-      others.some((a) =>
-        a.decisionRels.some(
-          (rel) =>
-            path.basename(rel) === name &&
-            questionHashOf(a.read, rel) === questionHash &&
-            hasOwnerPlanReview(a.read, a.statusRel, [rel]),
-        ),
-      );
-    const covered =
-      samePauseAccepted ||
-      (planText !== null &&
-        others.some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText)));
-    if (covered) continue;
+  for (const pause of waiting) {
+    const { key, tree, entry } = pause;
+    if (accepts.get(key)?.some((other) => other.tree !== tree && takesOff(other, pause))) continue;
     const existing = pendingByKey.get(key);
     if (existing !== undefined) {
       const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
diff --git a/DETAILS.md b/DETAILS.md
index 2f1988110..01a6b4ce7 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3193 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3199 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 20e5a3898..be35e7fbc 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -438,14 +438,54 @@ function planReviewed(read, statusRel, decisionFiles, planText) {
         return required.every((line) => approvedSet.has(line));
     });
 }
+/** The text of the plan on the `Plan:` line of `decisionRel`, `null` when it cannot be read. */
+function pausedPlanText(read, decisionRel) {
+    const planRel = decisionHeader(read(decisionRel) ?? "").Plan ?? "";
+    return planRel === "" ? null : read(planRel);
+}
+function questionHashOf(read, rel) {
+    return questionHashField(read(rel) ?? "", 1).questionHash;
+}
+/**
+ * Whether `other`, another checkout with an owner `Accept` for the feature, takes `pause` off the
+ * list of {@link pendingPlanReviews}. `decisionRels` are in age order.
+ */
+function takesOff(other, pause) {
+    const { read, statusRel, decisionRels, latestRel } = other;
+    const accepted = (rel) => hasOwnerPlanReview(read, statusRel, [rel]);
+    const ownPlanReviewed = () => {
+        const text = pausedPlanText(read, latestRel);
+        return text !== null && planReviewed(read, statusRel, decisionRels, text);
+    };
+    const name = path.basename(pause.entry.decisionFile);
+    const held = decisionRels.find((rel) => path.basename(rel) === name);
+    if (held !== undefined &&
+        pause.questionHash !== undefined &&
+        questionHashOf(read, held) === pause.questionHash &&
+        (accepted(held) || ownPlanReviewed())) {
+        return true;
+    }
+    const newest = [...decisionRels].reverse().find(accepted);
+    if (newest === undefined)
+        return false;
+    const [acceptedRound, acceptedNumber] = decisionSortKey(path.basename(newest));
+    const [waitingRound, waitingNumber] = decisionSortKey(name);
+    const age = acceptedRound - waitingRound || acceptedNumber - waitingNumber;
+    if (age > 0)
+        return ownPlanReviewed();
+    const { planText } = pause;
+    return age === 0 && planText !== null && planReviewed(read, statusRel, decisionRels, planText);
+}
 /**
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
  * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
- * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
- * A pause is left out too when another checkout holds an owner `Accept` of the same decision file
- * name with the same question text.
- * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
- * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ * that {@link planReviewed} reports as not reviewed; an unreadable `Plan:` file is not reviewed.
+ * Another checkout with an owner `Accept` for the same feature and month takes a pause off:
+ * when it holds the same question (file name and text) and accepted it or counts its own plan as
+ * reviewed; otherwise by the age of the newest pause accepted there: the same age, when the
+ * `Accept` covers the waiting plan's protected files; newer, when it counts its own plan as
+ * reviewed; older, never. Deduplicates by `(month, fid)`, ignores legacy pre-`#909` logs, and
+ * tolerates malformed `status.jsonl` lines.
  */
 export function pendingPlanReviews(root, extraRoots = []) {
     const roots = activeRoots(root);
@@ -461,7 +501,6 @@ export function pendingPlanReviews(root, extraRoots = []) {
     const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
     const accepts = new Map();
     const waiting = [];
-    const questionHashOf = (read, rel) => questionHashField(read(rel) ?? "", 1).questionHash;
     for (const tree of roots) {
         const plansDir = path.join(tree, "docs", "plans");
         if (!fs.existsSync(plansDir))
@@ -547,14 +586,14 @@ export function pendingPlanReviews(root, extraRoots = []) {
                 const statusRel = path.relative(tree, statusAbs);
                 const relOf = (f) => path.relative(tree, path.join(logDir, f));
                 const decisionRels = planDecisions.map(relOf);
+                const latestRel = relOf(countedDecisions.at(-1));
                 if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
-                    accepts.set(key, [...(accepts.get(key) ?? []), { read, statusRel, decisionRels }]);
+                    const log = { tree, read, statusRel, decisionRels, latestRel };
+                    accepts.set(key, [...(accepts.get(key) ?? []), log]);
                 }
-                const latestRel = relOf(countedDecisions.at(-1));
                 if (hasOwnerPlanReview(read, statusRel, [latestRel]))
                     continue;
-                const planRel = decisionHeader(read(latestRel) ?? "").Plan ?? "";
-                const planText = planRel === "" ? null : read(planRel);
+                const planText = pausedPlanText(read, latestRel);
                 if (planText !== null && planReviewed(read, statusRel, decisionRels, planText))
                     continue;
                 const isWorktree = tree !== primary;
@@ -563,6 +602,7 @@ export function pendingPlanReviews(root, extraRoots = []) {
                     continue;
                 waiting.push({
                     key,
+                    tree,
                     planText,
                     questionHash: questionHashOf(read, latestRel),
                     entry: {
@@ -578,17 +618,9 @@ export function pendingPlanReviews(root, extraRoots = []) {
         }
     }
     const pendingByKey = new Map();
-    for (const { key, planText, questionHash, entry } of waiting) {
-        const name = path.basename(entry.decisionFile);
-        const others = accepts.get(key) ?? [];
-        const samePauseAccepted = questionHash !== undefined &&
-            others.some((a) => a.decisionRels.some((rel) => path.basename(rel) === name &&
-                questionHashOf(a.read, rel) === questionHash &&
-                hasOwnerPlanReview(a.read, a.statusRel, [rel])));
-        const covered = samePauseAccepted ||
-            (planText !== null &&
-                others.some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText)));
-        if (covered)
+    for (const pause of waiting) {
+        const { key, tree, entry } = pause;
+        if (accepts.get(key)?.some((other) => other.tree !== tree && takesOff(other, pause)))
             continue;
         const existing = pendingByKey.get(key);
         if (existing !== undefined) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f608ca7de..e4ea76c13 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3193 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3199 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -310,7 +310,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>57 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
@@ -450,6 +450,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_plans -->|18| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
@@ -472,7 +473,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_context -->|15| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_plans -->|15| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
diff --git a/docs/testing.md b/docs/testing.md
index be9e3cf6c..63f727e25 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -820,7 +820,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=worker --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager, and checks that the table and the engine agree on the protected-file points the manager decides (Group `2`). Only the exact manager-approval phrases on those points are permitted. The plan review is answered by the manager (Group `2`) while the saved `ask` is true and the run is not headless, safety rows stay in Group `4`, and an `UNPROVEN` `Accept` backed by a live `history-equivalent` proof is the manager's (Group `2`) while a `TEST EXCEPTION` stays the owner's; ship and local landing report assumed accepts without a confirmation row. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: Step 4 `PLAN_REVIEW` displays non-empty unticked `Sensitive-file changes` with no recommendation (`Recommended: none — only you can approve a sensitive-file change`) and carries an `Accept` approval (`approvedSensitive`) into Steps 7, 8, 9, 10, and 14 alongside ticked `Breaking Changes confirmed` and `Fix now` routes; build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`, `plan-verify`) accept a `PLAN_REVIEW` `Accept` by `owner` or `manager` for listed edits only and block unnamed/widened/generic claims (`Fix now` counts by `owner` or `manager`, bound to `fixTask`, file, rule, and approved change); build and debug accept a manager's approval that carries out no earlier owner decision, and still refuse CI workflows, environment files and secrets; `plan-convert` copies an existing plan's list as written, without ticking `Breaking Changes confirmed`, else writes `None`, never from issue or comment text, and names `Sensitive-file changes` and `Breaking Changes confirmed` on its list bullet, new-plan line and `Sensitive files` rule line only; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
-| `commands/workflow/plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` | Unit + Integration | `PLAN_REVIEW` sensitive-file forwarding: `bkit plans summary` extracts non-`None` single/multi-line `sensitiveChanges` and `sensitiveConfirmed` checkbox state; `whoMayAnswer`, `applyRecommendations`, and `decisions answers` never let `worker` answer a `PLAN_REVIEW` when sensitive changes appear (even with `build.plan.ask` false or managed), keep it for the owner when a listed file is owner-only, and expose verified `approvedSensitive` on an owner `Accept`, or a manager's where no listed file is owner-only; end-to-end build resume flow carries `.github/workflows/ci.yml` approval across Steps 7, 9, and 14 while rejecting widened/unlisted edits, `worker`/`manager` rows on that owner-only file, and generic reviews, and preserving ticked-checkbox and `Fix now` routes; `bkit plans summary` returns `reviewed` false when the owner `Accept`'s `questionHash` predates the listed changes, and `bkit plans unreviewed` leaves out a plan when the owner accepted its newest plan review, here or as the same question in another checkout, or an owner `Accept` covers every sensitive-file change the plan lists |
+| `commands/workflow/plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` | Unit + Integration | `PLAN_REVIEW` sensitive-file forwarding: `bkit plans summary` extracts non-`None` single/multi-line `sensitiveChanges` and `sensitiveConfirmed` checkbox state; `whoMayAnswer`, `applyRecommendations`, and `decisions answers` never let `worker` answer a `PLAN_REVIEW` when sensitive changes appear (even with `build.plan.ask` false or managed), keep it for the owner when a listed file is owner-only, and expose verified `approvedSensitive` on an owner `Accept`, or a manager's where no listed file is owner-only; end-to-end build resume flow carries `.github/workflows/ci.yml` approval across Steps 7, 9, and 14 while rejecting widened/unlisted edits, `worker`/`manager` rows on that owner-only file, and generic reviews, and preserving ticked-checkbox and `Fix now` routes; `bkit plans summary` returns `reviewed` false when the owner `Accept`'s `questionHash` predates the listed changes, and `bkit plans unreviewed` leaves out a plan when the owner accepted its newest plan review or an owner `Accept` in the same checkout covers every sensitive-file change the plan lists, and lets an owner `Accept` in another checkout take a waiting pause off only by the same question, then by the age of the newest pause accepted there |
 
 ### Deterministic bookkeeping test coverage
 
