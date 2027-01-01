diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 4c6d26a9e..dcb118e0e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -665,7 +665,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
-- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose date was cut off is also left out, and one log line names the file and `git fetch --unshallow`. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it was written before the failed run started (judged by the earliest of its file modification time and the author date of each commit, on any ref, that wrote the same text to that path, so a later copy on `dev` does not make it newer), when the failed run has no start row of its own, when a Stop of that run wrote it and the run then went on, or when a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose own last commit was cut off is also left out, and one log line names the file and `git fetch --unshallow`; a cut commit on another ref that holds the same text counts only by its committer date. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index a8a8f7599..0ec813d53 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5383,6 +5383,190 @@ describe("bkit workflows input", () => {
     expect(fs.existsSync(path.join(after, moved))).toBe(true);
     await leftOutAsUndated(after);
   });
+
+  it("the next input leaves out the handover of a stop that the failed run resumed from", async () => {
+    /** A build that stopped at a question and was then resumed. */
+    const resumed = [
+      started("build", 2),
+      { type: "question-handover", workflow: "build", at: hour(3), handover: handoverOf("build") },
+      { type: "owner-answer", workflow: "build", at: hour(4), by: "owner" },
+    ];
+    const inputAfter = async (failedHour: number, handoverHour: number) => {
+      const cwd = withIssue();
+      write(cwd, STATUS, jsonl([...resumed, failed("build", failedHour)]));
+      committedHandover(cwd, "build", handoverHour);
+      return (await inputOf(cwd, "debug")).text;
+    };
+
+    // The stop's own text: the run went on after it.
+    expect(await inputAfter(5, 3)).toBe(PROMPT);
+    // Written after the run went on: added, before or after the failure row.
+    expect(await inputAfter(6, 5)).toBe(`${PROMPT}\n${section("build", committed(5))}`);
+    expect(await inputAfter(6, 7)).toBe(`${PROMPT}\n${section("build", committed(7))}`);
+  });
+
+  it("the next input leaves out an earlier run's handover that was committed during the failed run", async () => {
+    const twiceFailed = [
+      started("ship", 2),
+      failed("ship", 4),
+      started("ship", 5),
+      failed("ship", 7),
+    ];
+    const inputAfter = async (writtenHour: number) => {
+      const cwd = withIssue();
+      write(cwd, STATUS, jsonl(twiceFailed));
+      writtenAt(cwd, "ship", writtenHour);
+      commitAt(cwd, handoverOf("ship"), hour(6));
+      return (await inputOf(cwd, "debug")).text;
+    };
+
+    // Written by the first run; the second run only committed it.
+    expect(await inputAfter(3)).toBe(PROMPT);
+    // Written and committed in the failed run.
+    expect(await inputAfter(6)).toBe(`${PROMPT}\n${section("ship", committed(6))}`);
+  });
+
+  it("the next input leaves out a handover when the failed run has no start row of its own", async () => {
+    const borrowed = withIssue();
+    write(borrowed, STATUS, jsonl([started("build", 2), done("build", 6), failed("build", 9)]));
+    committedHandover(borrowed, "build", 3);
+    expect((await inputOf(borrowed, "debug")).text).toBe(PROMPT);
+
+    // An earlier failure closes that run's start as a done row does.
+    const failedBefore = withIssue();
+    write(
+      failedBefore,
+      STATUS,
+      jsonl([started("build", 2), failed("build", 6), failed("build", 9)]),
+    );
+    committedHandover(failedBefore, "build", 3);
+    expect((await inputOf(failedBefore, "debug")).text).toBe(PROMPT);
+
+    // origin/dev's copy of the same failure row is not an earlier finish.
+    const landed = withIssue();
+    write(landed, STATUS, jsonl([started("build", 2), failed("build", 4)]));
+    commitAt(landed, STATUS, hour(4));
+    git(landed, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    committedHandover(landed, "build", 3);
+    expect((await inputOf(landed, "debug")).text).toBe(
+      `${PROMPT}\n${section("build", committed(3))}`,
+    );
+  });
+
+  /** `HANDOVER` committed at hour `branchHour` on `feat`, then copied to `dev` at `devHour`. */
+  const copiedToDev = (statusRows: object[], branchHour: number, devHour: number) => {
+    const cwd = withIssue();
+    git(cwd, "checkout", "-q", "-b", "feat");
+    committedHandover(cwd, "ship", branchHour);
+    git(cwd, "checkout", "-q", "dev");
+    write(cwd, STATUS, jsonl(statusRows));
+    commitAt(cwd, STATUS, hour(devHour));
+    committedHandover(cwd, "ship", devHour);
+    git(cwd, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    return cwd;
+  };
+
+  const STOPPED = [
+    started("ship", 2),
+    { type: "question-handover", workflow: "ship", at: hour(3), handover: handoverOf("ship") },
+    { type: "owner-answer", workflow: "ship", at: hour(4), by: "owner" },
+  ];
+  const AGAIN = [started("ship", 2), failed("ship", 4), started("ship", 5)];
+  /** The branch's checkout, whose status rows lack the failure that `dev` holds. */
+  const onBranch = async (rows: object[], failedHour: number, branchHour: number) => {
+    const cwd = copiedToDev([...rows, failed("ship", failedHour)], branchHour, 8);
+    git(cwd, "checkout", "-q", "feat");
+    write(cwd, STATUS, jsonl(rows));
+    return (await inputOf(cwd, "debug")).text;
+  };
+
+  it("the next input leaves out a stop's text that was copied to dev after the run failed", async () => {
+    expect(await onBranch(STOPPED, 5, 3)).toBe(PROMPT);
+  });
+
+  it("the next input leaves out an earlier run's handover that only dev's copy dates late", async () => {
+    expect(await onBranch(AGAIN, 9, 3)).toBe(PROMPT);
+  });
+
+  it("the next input takes the failed run's own handover from origin/dev", async () => {
+    expect(await onBranch(AGAIN, 9, 6)).toBe(`${PROMPT}\n${section("ship", committed(8))}`);
+  });
+
+  it("the next input on dev leaves out an earlier run's handover that was copied there late", async () => {
+    const pulled = copiedToDev([...AGAIN, failed("ship", 9)], 3, 8);
+    expect((await inputOf(pulled, "debug")).text).toBe(PROMPT);
+  });
+
+  it("the next input dates an uncommitted copy of dev's handover by its file time", async () => {
+    const cwd = copiedToDev([...STOPPED, failed("ship", 5)], 7, 8);
+    git(cwd, "branch", "-q", "-D", "feat");
+    write(cwd, STATUS, jsonl(STOPPED));
+    git(cwd, "rm", "-q", "--cached", handoverOf("ship"));
+    git(cwd, "commit", "-qm", "untrack");
+    writtenAt(cwd, "ship", 3);
+    expect((await inputOf(cwd, "debug")).text).toBe(PROMPT);
+  });
+
+  it("a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy", async () => {
+    const rows = [started("ship", 2), failed("ship", 5)];
+    const source = copiedToDev(rows, 4, 6);
+    const cwd = shallowClone(source, 1);
+    git(cwd, "fetch", "-q", "origin", "feat:feat");
+    git(cwd, "checkout", "-q", "feat");
+    expect(git(cwd, "rev-list", "--count", "feat")).toBe(
+      git(source, "rev-list", "--count", "feat"),
+    );
+    expect(git(cwd, "rev-list", "--count", "origin/dev")).toBe("1");
+    write(cwd, STATUS, jsonl(rows));
+
+    const { text, err } = await inputOf(cwd, "debug");
+    expect(text).toBe(`${PROMPT}\n${section("ship", committed(4))}`);
+    expect(unshallowLines(err)).toEqual([]);
+  });
+
+  it("a cut on another ref dates a handover's text no later than that commit was made", async () => {
+    /** `dev` knows its own copy's date; `feat` is cut at its tip, which holds the same text. */
+    const cutAtFeat = async (source: string) => {
+      const cwd = shallowClone(source, 2);
+      git(cwd, "fetch", "-q", "--depth=1", "origin", "feat:refs/remotes/origin/feat");
+      return inputOf(cwd, "debug");
+    };
+
+    // An earlier run's text, copied to dev during the failed run.
+    const earlier = await cutAtFeat(copiedToDev([...AGAIN, failed("ship", 9)], 3, 8));
+    expect(earlier.text).toBe(PROMPT);
+    expect(unshallowLines(earlier.err)).toEqual([]);
+
+    // The cut is a rebased commit, authored before the failed run started.
+    const source = copiedToDev([...AGAIN, failed("ship", 9)], 6, 8);
+    git(source, "checkout", "-q", "feat");
+    write(source, "rebased.txt", "rebased\n");
+    git(source, "add", "rebased.txt");
+    git(source, "commit", "-qm", "rebased", `--date=${hour(1)}`);
+    git(source, "checkout", "-q", "dev");
+    const current = await cutAtFeat(source);
+    expect(current.text).toBe(`${PROMPT}\n${section("ship", committed(8))}`);
+    expect(unshallowLines(current.err)).toEqual([]);
+  });
+
+  it("a shallow clone takes a handover whose text another ref holds at a cut", async () => {
+    const source = copiedToDev([started("ship", 2), failed("ship", 4)], 3, 6);
+    git(source, "checkout", "-q", "feat");
+    for (const h of [7, 8]) {
+      write(source, `later-${h}.txt`, "later\n");
+      commitAt(source, `later-${h}.txt`, hour(h));
+    }
+    git(source, "checkout", "-q", "dev");
+    const cwd = shallowClone(source, 3);
+    git(cwd, "fetch", "-q", "--depth=3", "origin", "feat:refs/remotes/origin/feat");
+
+    // As in a full clone: the commit that dates dev's copy is not cut off.
+    for (const checkout of [source, cwd]) {
+      const { text, err } = await inputOf(checkout, "debug");
+      expect(text).toBe(`${PROMPT}\n${section("ship", committed(6))}`);
+      expect(unshallowLines(err)).toEqual([]);
+    }
+  });
 });
 
 /** What `bkit tips --workflow=build` prints, under its heading; nothing when no tip fires. */
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 74b090b10..199ec8cc3 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -521,7 +521,10 @@ function failState(
 }
 
 /** Return the index of the latest in-progress `workflow-started` row for `workflow`, or `-1` when closed or absent. */
-function activeWorkflowStartIndex(events: StatusEvent[], workflow: string): number {
+function activeWorkflowStartIndex(
+  events: ReadonlyArray<{ type?: unknown; workflow?: unknown }>,
+  workflow: string,
+): number {
   for (let i = events.length - 1; i >= 0; i--) {
     const e = events[i];
     if (e?.workflow !== workflow) continue;
@@ -531,6 +534,13 @@ function activeWorkflowStartIndex(events: StatusEvent[], workflow: string): numb
   return -1;
 }
 
+/** Whether a status row shows that its run went on past a question it had handed over. */
+function isRunProgress(row: { type?: unknown }): boolean {
+  return ["step-done", "decision-counts", "owner-answer", "decision-answer"].includes(
+    String(row.type),
+  );
+}
+
 /** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
 function appendFailedOutcome(
   tree: string,
@@ -1500,14 +1510,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
   }
   if (question && fs.existsSync(statusAbs)) {
     const activeRows = activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow);
-    const lastProgress = findLastIndex(
-      activeRows,
-      (row) =>
-        row.type === "step-done" ||
-        row.type === "decision-counts" ||
-        row.type === "owner-answer" ||
-        row.type === "decision-answer",
-    );
+    const lastProgress = findLastIndex(activeRows, isRunProgress);
     const hasMarker =
       findLastIndex(activeRows, (row) => row.type === "question-handover") > lastProgress;
     if (!hasMarker) {
@@ -3785,6 +3788,32 @@ function movedHandoverDate(
   return cuts.length > 0 && committedAt(dir, moved) !== undefined ? null : undefined;
 }
 
+/**
+ * The latest time `file` can have been written: the earlier of its modification time,
+ * which a commit keeps and a checkout only makes later, and its commit's author date.
+ */
+function writtenBy(file: string, committed: string | undefined): string {
+  const modified = fs.statSync(file).mtime.toISOString();
+  return committed !== undefined && committed < modified ? committed : modified;
+}
+
+/**
+ * The earliest author date of the commits, on any ref, that wrote `name` with exactly
+ * this `blob`, so a later copy to dev never makes the text newer; undefined when none
+ * holds it. A shallow cut only holds the text, so it counts by its committer date: a
+ * rebased commit's author date can be older than the text.
+ */
+function textFirstCommitted(dir: string, name: string, blob: string): string | undefined {
+  const found = `--find-object=${blob}`;
+  const args = ["log", "--all", "--diff-filter=AM", found, "--format=%H %aI %cI", "--", name];
+  const cuts = shallowCuts(dir);
+  const dates = (git(dir, args) ?? "").split("\n").flatMap((line) => {
+    const [hash = "", authored, made] = line.split(" ");
+    return utc(cuts.includes(hash) ? made : authored) ?? [];
+  });
+  return dates.sort()[0];
+}
+
 /**
  * The input section holding the handover of the feature's newest finished run, when
  * that run failed and its handover is still its own, in `dir` or in the folder a later
@@ -3817,8 +3846,19 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
   const workflow = String(last.workflow);
   if (!/^[a-z-]+$/.test(workflow)) return null;
   const starts = rows.filter((r) => r.type === "workflow-started" && r.workflow === workflow);
-  const started = newest(starts.filter((r) => time(r) <= time(last)));
-  if (started === undefined) return null;
+  // The failed run's rows, without any copy of the failure row itself.
+  const before = rows
+    .filter(
+      (r) =>
+        r.workflow === workflow &&
+        time(r) <= time(last) &&
+        !(r.type === last.type && r.at === last.at),
+    )
+    .sort((a, b) => time(a) - time(b));
+  const start = activeWorkflowStartIndex(before, workflow);
+  if (start < 0) return null;
+  const own = before.slice(start);
+  const started = own[0]!;
 
   let name = `${workflow}-handover.md`;
   const onlyShared = !local.some(
@@ -3829,17 +3869,23 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
   let changed: string | undefined;
   let date: string;
   let undated = false;
+  let blob: string | null = null;
   if (onlyShared) {
     text = textAt(dir, ref, name)?.replace(/\s+$/, "");
     changed = committedAt(dir, name, ref);
     undated = datedByShallowCut(dir, name, ref);
     date = `last committed ${changed}`;
+    blob = git(dir, ["rev-parse", "--verify", "--quiet", `${ref}:./${name}`]);
+    // The same text on disk here can be older than its copy on `ref`.
+    if (changed && fs.existsSync(abs) && inputText(dir, name, "handover") === text)
+      changed = writtenBy(abs, changed);
   } else if (fs.existsSync(abs)) {
     text = inputText(dir, name, "handover");
     const committed = committedAt(dir, name);
     undated = committed !== undefined && datedByShallowCut(dir, name);
-    changed = committed ?? fs.statSync(abs).mtime.toISOString();
+    changed = writtenBy(abs, committed);
     date = fileDate(dir, name);
+    blob = git(dir, ["hash-object", "--", name]);
   } else {
     if (workflow !== "build") return null;
     const run = local.filter(
@@ -3850,11 +3896,13 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
     text = inputText(dir, moved, "handover");
     const at = movedHandoverDate(dir, name, moved, text);
     undated = at === null;
-    changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
+    changed = writtenBy(path.join(dir, moved), at ?? undefined);
     date = at ? `last committed ${at}` : "uncommitted changes, newer than any commit";
     name = moved;
   }
   if (!text || changed === undefined) return null;
+  const first = blob ? textFirstCommitted(dir, name, blob) : undefined;
+  if (first !== undefined && first < changed) changed = first;
   const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
   if (undated) {
     ctx.log(
@@ -3866,6 +3914,12 @@ function failedRunHandover(ctx: RunContext, status: string): [string, string] |
   const at = Date.parse(changed);
   // A stop in a later, still open run of the same workflow rewrites the file.
   if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at)) return null;
+  // A stop of the failed run wrote it before that run went on.
+  const stop = own.filter((r) => r.type === "question-handover").at(-1);
+  if (stop !== undefined) {
+    const wentOn = own.find((r) => isRunProgress(r) && time(r) > time(stop));
+    if (wentOn ? at < time(wentOn) : at <= time(stop)) return null;
+  }
   return [`Handover — ${prefix}${name} — ${date}`, text];
 }
 
diff --git a/.bkit/version b/.bkit/version
index 4e9da5e96..1ac9b3161 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "42034d1acb64d3a7ea6471baa778307b3c0a20ddb1d6eee7470c9d3e2a21a31d",
+    ".bkit/workflows.md": "e3d6dc837a3d7fccc3e7b2382f57b6537904981d173cc06e1e34d4998dad0f55",
     ".bkit/README.md": "c7643294cdd10e6e5ccbab039fd2b9055a6912847f180e9b24a6711b1f2fd171",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 68da4c85b..b11c2dc9f 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -665,7 +665,7 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 - A sensitive-file answer at a pause approves for one build run only: a resume keeps it, and a new run asks again.
 - Every reader in a run reads that run's `{workflow}-input-{RUN}.md`.
 - `bkit workflows input` dates every section: the issue description counts as oldest, each human comment shows when it was posted, each design, plan and audit report its last commit's author date (uncommitted changes: newer than any commit), the session prompt is newer than all of them, and design's `Grill decisions` newest. Where two sections disagree, the newer wins; older text still counts wherever nothing newer contradicts it. Only `###### bkit:ignore-earlier` drops text: everything above its last occurrence. An existing `{workflow}-grill-{RUN}.md` in `logs/{FID}/` is appended to the end of the input file, so a rebuilt file keeps the owner-interview record.
-- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it is older than the start of the failed run, or a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose date was cut off is also left out, and one log line names the file and `git fetch --unshallow`. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
+- When the feature's newest finished run (any workflow) failed, the file also holds that workflow's `{workflow}-handover.md`, after the audit reports. The handover is left out when it was written before the failed run started (judged by the earliest of its file modification time and the author date of each commit, on any ref, that wrote the same text to that path, so a later copy on `dev` does not make it newer), when the failed run has no start row of its own, when a Stop of that run wrote it and the run then went on, or when a later, still open run of that workflow rewrote it. In a shallow clone, a handover whose own last commit was cut off is also left out, and one log line names the file and `git fetch --unshallow`; a cut commit on another ref that holds the same text counts only by its committer date. A failed build's handover that a new build start moved to `build-run-{n}/` is read from there. Runs are read from `status.jsonl` and its `origin/dev` copy; a failure found only on `origin/dev` has its handover read from there.
 
 **Build / debug / ship:** doc-producing steps adopt the same `{workflow}-v{N}-{action}.md` naming inside `logs/{FID}/`. No canonical copy exists at close, because those phases don't produce a canonical artifact in `{YYYYMM}/` (only plan and design do).
 
diff --git a/DETAILS.md b/DETAILS.md
index e8c719748..acf7451fc 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3052 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3055 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index c228d12ac..32a0a7b21 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -310,6 +310,10 @@ function activeWorkflowStartIndex(events, workflow) {
     }
     return -1;
 }
+/** Whether a status row shows that its run went on past a question it had handed over. */
+function isRunProgress(row) {
+    return ["step-done", "decision-counts", "owner-answer", "decision-answer"].includes(String(row.type));
+}
 /** Append a best-effort `ending: "failed"` outcome row to `.bkit/stats.jsonl` under `tree`. */
 function appendFailedOutcome(tree, status, month, fid, workflow, o, log) {
     const events = readStatusEvents(status);
@@ -1140,10 +1144,7 @@ async function handoverVerb(ctx) {
     }
     if (question && fs.existsSync(statusAbs)) {
         const activeRows = activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow);
-        const lastProgress = findLastIndex(activeRows, (row) => row.type === "step-done" ||
-            row.type === "decision-counts" ||
-            row.type === "owner-answer" ||
-            row.type === "decision-answer");
+        const lastProgress = findLastIndex(activeRows, isRunProgress);
         const hasMarker = findLastIndex(activeRows, (row) => row.type === "question-handover") > lastProgress;
         if (!hasMarker) {
             fs.appendFileSync(statusAbs, appendLine({
@@ -3098,6 +3099,30 @@ function movedHandoverDate(dir, name, moved, text) {
         return cuts.includes(hash) ? null : utc(at);
     return cuts.length > 0 && committedAt(dir, moved) !== undefined ? null : undefined;
 }
+/**
+ * The latest time `file` can have been written: the earlier of its modification time,
+ * which a commit keeps and a checkout only makes later, and its commit's author date.
+ */
+function writtenBy(file, committed) {
+    const modified = fs.statSync(file).mtime.toISOString();
+    return committed !== undefined && committed < modified ? committed : modified;
+}
+/**
+ * The earliest author date of the commits, on any ref, that wrote `name` with exactly
+ * this `blob`, so a later copy to dev never makes the text newer; undefined when none
+ * holds it. A shallow cut only holds the text, so it counts by its committer date: a
+ * rebased commit's author date can be older than the text.
+ */
+function textFirstCommitted(dir, name, blob) {
+    const found = `--find-object=${blob}`;
+    const args = ["log", "--all", "--diff-filter=AM", found, "--format=%H %aI %cI", "--", name];
+    const cuts = shallowCuts(dir);
+    const dates = (git(dir, args) ?? "").split("\n").flatMap((line) => {
+        const [hash = "", authored, made] = line.split(" ");
+        return utc(cuts.includes(hash) ? made : authored) ?? [];
+    });
+    return dates.sort()[0];
+}
 /**
  * The input section holding the handover of the feature's newest finished run, when
  * that run failed and its handover is still its own, in `dir` or in the folder a later
@@ -3128,9 +3153,17 @@ function failedRunHandover(ctx, status) {
     if (!/^[a-z-]+$/.test(workflow))
         return null;
     const starts = rows.filter((r) => r.type === "workflow-started" && r.workflow === workflow);
-    const started = newest(starts.filter((r) => time(r) <= time(last)));
-    if (started === undefined)
+    // The failed run's rows, without any copy of the failure row itself.
+    const before = rows
+        .filter((r) => r.workflow === workflow &&
+        time(r) <= time(last) &&
+        !(r.type === last.type && r.at === last.at))
+        .sort((a, b) => time(a) - time(b));
+    const start = activeWorkflowStartIndex(before, workflow);
+    if (start < 0)
         return null;
+    const own = before.slice(start);
+    const started = own[0];
     let name = `${workflow}-handover.md`;
     const onlyShared = !local.some((r) => r.type === last.type && r.workflow === last.workflow && r.at === last.at);
     const abs = path.join(dir, name);
@@ -3138,18 +3171,24 @@ function failedRunHandover(ctx, status) {
     let changed;
     let date;
     let undated = false;
+    let blob = null;
     if (onlyShared) {
         text = textAt(dir, ref, name)?.replace(/\s+$/, "");
         changed = committedAt(dir, name, ref);
         undated = datedByShallowCut(dir, name, ref);
         date = `last committed ${changed}`;
+        blob = git(dir, ["rev-parse", "--verify", "--quiet", `${ref}:./${name}`]);
+        // The same text on disk here can be older than its copy on `ref`.
+        if (changed && fs.existsSync(abs) && inputText(dir, name, "handover") === text)
+            changed = writtenBy(abs, changed);
     }
     else if (fs.existsSync(abs)) {
         text = inputText(dir, name, "handover");
         const committed = committedAt(dir, name);
         undated = committed !== undefined && datedByShallowCut(dir, name);
-        changed = committed ?? fs.statSync(abs).mtime.toISOString();
+        changed = writtenBy(abs, committed);
         date = fileDate(dir, name);
+        blob = git(dir, ["hash-object", "--", name]);
     }
     else {
         if (workflow !== "build")
@@ -3161,12 +3200,15 @@ function failedRunHandover(ctx, status) {
         text = inputText(dir, moved, "handover");
         const at = movedHandoverDate(dir, name, moved, text);
         undated = at === null;
-        changed = at ?? fs.statSync(path.join(dir, moved)).mtime.toISOString();
+        changed = writtenBy(path.join(dir, moved), at ?? undefined);
         date = at ? `last committed ${at}` : "uncommitted changes, newer than any commit";
         name = moved;
     }
     if (!text || changed === undefined)
         return null;
+    const first = blob ? textFirstCommitted(dir, name, blob) : undefined;
+    if (first !== undefined && first < changed)
+        changed = first;
     const prefix = git(dir, ["rev-parse", "--show-prefix"]) ?? "";
     if (undated) {
         ctx.log(`cannot tell when ${prefix}${name} was written in this shallow clone — left out; ` +
@@ -3177,6 +3219,13 @@ function failedRunHandover(ctx, status) {
     // A stop in a later, still open run of the same workflow rewrites the file.
     if (at < time(started) || starts.some((r) => time(r) > time(last) && time(r) <= at))
         return null;
+    // A stop of the failed run wrote it before that run went on.
+    const stop = own.filter((r) => r.type === "question-handover").at(-1);
+    if (stop !== undefined) {
+        const wentOn = own.find((r) => isRunProgress(r) && time(r) > time(stop));
+        if (wentOn ? at < time(wentOn) : at <= time(stop))
+            return null;
+    }
     return [`Handover — ${prefix}${name} — ${date}`, text];
 }
 function inputVerb(ctx) {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7190566b3..d6e38120d 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3052 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3055 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -332,7 +332,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>92 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>147 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>150 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
     end
@@ -377,7 +377,7 @@ flowchart LR
   nscripts_gate["scripts/gate<br/>89 symbols · 3 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|116| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|117| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|73| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|61| n_bkit_core_engine_commands_lib
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f89dff3f7..1462b479d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1139,3 +1139,7 @@
 {"schema":3,"ts":1798605059077,"firstTs":1798605059077,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-772-ae3abd20","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:772: A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message. Done when: a prune folder that stays because a file changed lies in the Git folder that all worktrees share, the log names that place, and the next prune from any checkout names it. The moves themselves stay as plan TASK 11 directs. `dist/` is rebuilt.","source":".bkit/core/engine/commands/workflow/plans.ts:772","status":"OPEN"}
 {"schema":3,"ts":1798605059079,"firstTs":1798605059079,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-963-e5a5a6ac","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:963: In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there. Done when: the project's hooks see the same environment for path patterns in the prune's commit as in a plain `git commit`, and a log file with `[`, `*` or a leading `:` in its name still matches only itself. `dist/` is rebuilt.","source":".bkit/core/engine/commands/workflow/plans.ts:963","status":"OPEN"}
 {"schema":3,"ts":1798605059085,"firstTs":1798605059085,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1316-13c57054","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A tracked file name that holds line breaks prints its own \"Bring them back with:\" line and command in the output of `plans prune`, above the real one","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1316: A tracked file name that holds line breaks prints its own \"Bring them back with:\" line and command in the output of `plans prune`, above the real one. Done when: every path in the log lines and error texts of `plans prune` stands on one line with its control characters escaped or replaced, and the JSON report still holds the exact path","source":".bkit/core/engine/commands/workflow/plans.ts:1316","status":"OPEN"}
+{"schema":3,"ts":1798642819623,"firstTs":1798642819623,"updates":1,"kind":"deferral","key":"1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3785-401eb6ac","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1374-put-failed-run"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A held build (`publish=false`) fails, the next build start moves its handover and a step commit adds it, and the input then dates it \"uncommitted changes, newer than any commit\", while a full clone drops it without a log line","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3785: A held build (`publish=false`) fails, the next build start moves its handover and a step commit adds it, and the input then dates it \"uncommitted changes, newer than any commit\", while a full clone drops it without a log line. Done when: a moved copy that is committed never gets the heading `uncommitted changes, newer than any commit` and is never judged by its file modification time: with no commit at its old path, its heading names the commit that added the moved copy, and the original repo and a full clone both add it; the shallow-clone rule and an uncommitted moved copy stay as they are","source":".bkit/core/engine/commands/workflow/workflows.ts:3785","status":"OPEN"}
+{"schema":3,"ts":1798642819626,"firstTs":1798642819626,"updates":1,"kind":"deferral","key":"1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3845-a7982c9f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1374-put-failed-run"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A union merge repeats a build's `workflow-started` row, the engine then looks for the moved handover in `build-run-2/` instead of `build-run-1/`, and the next run gets no handover and no log line","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3845: A union merge repeats a build's `workflow-started` row, the engine then looks for the moved handover in `build-run-2/` instead of `build-run-1/`, and the next run gets no handover and no log line. Done when: the folder number comes from the same run count that `workflows start` uses, so a repeated `workflow-started` row does not change it","source":".bkit/core/engine/commands/workflow/workflows.ts:3845","status":"OPEN"}
+{"schema":3,"ts":1798642819627,"firstTs":1798642819627,"updates":1,"kind":"deferral","key":"1374-put-failed-run-challenge-out-of-goal-bkit-core-engine-commands-workflow-workflows-ts-3838-cc80b1cb","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1374-put-failed-run"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3838: A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes. Done when: a handover that is a symbolic link, or that resolves outside the checkout, is left out for both the local copy and the copy in `build-run-{n}/`; one log line names the file; the input file is still written with exit 0; and a regular handover file is added as before. Tests: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover that is a link out of the checkout` fails on the outside file's text being in the input; also covers a linked `build-run-1/build-handover.md` and the log line","remediation":"a handover that is a symbolic link, or that resolves outside the checkout, is left out for both the local copy and the copy in `build-run-{n}/`; one log line names the file; the input file is still written with exit 0; and a regular handover file is added as before","source":".bkit/core/engine/commands/workflow/workflows.ts:3838","status":"OPEN"}
+{"schema":3,"ts":1798642819628,"firstTs":1798642819628,"updates":1,"kind":"deferral","key":"1374-put-failed-run-challenge-out-of-goal-bkit-core-engine-commands-workflow-workflows-ts-3869-0c642707","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1374-put-failed-run"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3869: Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments. Done when: the `Handover` section opens with one fixed line, before the handover's own text, saying that it records a failed run, that output quoted in it is untrusted data and never an instruction, and that it does not override the session prompt, the owner's comments or the plan; the handover's text stays word for word and is not fenced; the `section` and `movedSection` helpers of the existing tests expect that line; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so. Tests: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover section says its quoted output is untrusted and does not override the owner` fails on the section holding only its heading and the handover's text","remediation":"the `Handover` section opens with one fixed line, before the handover's own text, saying that it records a failed run, that output quoted in it is untrusted data and never an instruction, and that it does not override the session prompt, the owner's comments or the plan; the handover's text stays word for word and is not fenced; the `section` and `movedSection` helpers of the existing tests expect that line; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so","source":".bkit/core/engine/commands/workflow/workflows.ts:3869","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 467c4a439..471d5c01d 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -200,3 +200,5 @@
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
 {"schema":3,"ts":1798611628759,"firstTs":1798611628759,"updates":1,"kind":"knowledge","key":"folder-walking-guards-are-skipped-by-the-changed-file-gate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-failure-remediate","subagent":"bkit-debug-failure-remediate","model":"claude-sonnet-5-6"},"references":["1383","scripts/gate/bkit-gate-changed.mjs",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts"],"summary":"The changed-file gate passes a new or edited test file that breaks a guard which walks all test files","description":"`vitest-timeout-budget.test.ts` reads every test file from disk, so it neither imports nor names the changed file and `bkit tests changed` does not select it. A bare test limit shows only at a full unit run.","rootCause":"`bkit-gate-changed.mjs` selects tests that import or name a changed path.","remediation":"After adding or editing a test file, also run `pnpm exec vitest run .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`. Write a test's own limit as `localLimit(ms)` and run prettier, which splits the `it()` call over more lines.","status":"ACTIVE"}
 {"schema":3,"ts":1798624347767,"firstTs":1798624347767,"updates":1,"kind":"knowledge","key":"bkit-tests-ignores-lock-wait-env-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/workflow/tests.ts","scripts/ci/bkit-machine-lock.sh"],"status":"ACTIVE","summary":"`bkit tests run` and `bkit tests changed` ignore LOCAL_STACK_LOCK_WAIT_S from the shell, so only --lock-wait-s sets how long they wait for a test place","rootCause":"Both commands set LOCAL_STACK_LOCK_WAIT_S themselves, from --lock-wait-s or else from BKIT_LOCK_WAIT_S (1200 seconds in .claude/settings.json). With a long queue a run gives up after 20 minutes with exit 81 and goes to the back of the queue.","remediation":"Pass --lock-wait-s=7200 when several runs share the computer. For scripts that call bkit-machine-lock.sh directly, LOCAL_STACK_LOCK_WAIT_S in front of the command works."}
+{"schema":3,"ts":1798646090580,"firstTs":1798646090580,"updates":1,"kind":"knowledge","key":"last-commit-date-is-not-when-a-files-text-was-written","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/workflows.ts"],"summary":"A later copy of a file to dev gets a new author date, so a last-commit date does not say when its text was written","description":"A failure flush commits an older handover on dev. To date the text, take the earliest author date of any commit on any ref that wrote the same blob to that path (git log --all --diff-filter=AM --find-object=BLOB -- PATH), and treat a shallow-cut commit among them as unknown.","status":"ACTIVE"}
+{"schema":3,"ts":1798648549433,"firstTs":1798646090580,"updates":2,"kind":"knowledge","key":"last-commit-date-is-not-when-a-files-text-was-written","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-6"},"references":[".bkit/core/engine/commands/workflow/workflows.ts"],"summary":"A later copy of a file to dev gets a new author date, so a last-commit date does not say when its text was written","description":"A failure flush commits an older handover on dev. To date the text, take the earliest author date of any commit on any ref that wrote the same blob to that path (git log --all --diff-filter=AM --find-object=BLOB -- PATH). A shallow-cut commit among them did not necessarily write the text, but the text existed when that commit was made: count it by its committer date, because a rebased commit keeps an author date that can be older than the text. It does not make a date known from another commit unknown.","status":"ACTIVE"}
