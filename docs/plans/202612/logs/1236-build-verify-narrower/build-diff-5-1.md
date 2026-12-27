diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 651bd9956..fbc76f3c7 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -74,6 +74,7 @@ import { activeRunStart } from "./counters.js";
 import {
   RED_PROVEN,
   doneTasks,
+  isGitObjectSha,
   planTakeovers,
   redEntries,
   redKey,
@@ -290,6 +291,151 @@ function writeCandidateSection(file: string, text: string, heading: string, valu
   writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
 }
 
+const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
+
+/**
+ * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
+ * and no secret files (`.bkit/.env`, `bkit-cloud.md`, `.git/**`). Returns null on any violation.
+ */
+export function resolveContainedCandidatePath(cwd: string, target: string): string | null {
+  if (!target || target.includes("\0")) return null;
+  let realRoot: string;
+  try {
+    realRoot = fs.realpathSync(cwd);
+  } catch {
+    return null;
+  }
+  let candidate: string;
+  if (path.isAbsolute(target)) {
+    const relFromReal = path.relative(realRoot, target);
+    const relFromCwd = path.relative(path.resolve(cwd), target);
+    if (
+      relFromReal &&
+      relFromReal !== ".." &&
+      !relFromReal.startsWith(`..${path.sep}`) &&
+      !path.isAbsolute(relFromReal)
+    ) {
+      candidate = path.resolve(realRoot, relFromReal);
+    } else if (
+      relFromCwd &&
+      relFromCwd !== ".." &&
+      !relFromCwd.startsWith(`..${path.sep}`) &&
+      !path.isAbsolute(relFromCwd)
+    ) {
+      candidate = path.resolve(realRoot, relFromCwd);
+    } else {
+      return null;
+    }
+  } else {
+    candidate = path.resolve(realRoot, target);
+  }
+  const rel = path.relative(realRoot, candidate);
+  if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return null;
+  const relPosix = rel.split(path.sep).join("/");
+  if (FORBIDDEN_CANDIDATE_PATH_RE.test(relPosix)) return null;
+
+  let cur = realRoot;
+  let deepestExisting = realRoot;
+  for (const part of rel.split(path.sep)) {
+    cur = path.join(cur, part);
+    try {
+      const st = fs.lstatSync(cur);
+      if (st.isSymbolicLink()) return null;
+      deepestExisting = cur;
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code === "ENOENT") break;
+      return null;
+    }
+  }
+  try {
+    const realExisting = fs.realpathSync(deepestExisting);
+    const realRel = path.relative(realRoot, realExisting);
+    if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+      return null;
+    }
+  } catch {
+    return null;
+  }
+  return candidate;
+}
+
+function requireContainedCandidatePath(cwd: string, target: string, label: string): string {
+  const resolved = resolveContainedCandidatePath(cwd, target);
+  if (resolved === null) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `${label} path '${target}' must stay inside the checkout without symlinks or secret files`,
+    );
+  }
+  return resolved;
+}
+
+function candidateIdentifiedGaps(text: string): string[] | null {
+  const sections = candidateHeadingSections(text, "Identified Gaps Log");
+  if (sections.length !== 1) return null;
+  const lines = text.split(/\r?\n/);
+  const section = sections[0]!;
+  const body = lines
+    .slice(section.start + 1, section.end)
+    .map((line) => line.trim())
+    .filter(Boolean);
+  if (body.length === 0) return [];
+  if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]!)) return [];
+  return body;
+}
+
+function candidateHeaderFailures(text: string): number | null {
+  const header = text.split("<!-- verdict:end -->")[0] ?? "";
+  const match = /^Failures:\s*(\d+)\s*$/m.exec(header);
+  return match ? Number(match[1]) : null;
+}
+
+function gapMatchesLine(line: string, gap: string): boolean {
+  const trimmed = gap.trim();
+  return line === trimmed || line.replace(/^[-*]\s+/, "") === trimmed;
+}
+
+/** Cross-check `unresolved` entries against `## Identified Gaps Log` and header/status `Failures`. */
+export function candidateUnresolvedGapProblems(
+  text: string,
+  unresolved: Array<{ task: number; gap: string }>,
+  statusFailures?: number,
+): string[] {
+  const problems: string[] = [];
+  const logged = candidateIdentifiedGaps(text);
+  if (logged === null) {
+    problems.push("missing or duplicate Identified Gaps Log section");
+  } else {
+    const remaining = [...logged];
+    for (const entry of unresolved) {
+      const trimmed = entry.gap.trim();
+      if (!trimmed) {
+        problems.push(`unresolved coverage gap missing or empty for task ${entry.task}`);
+        continue;
+      }
+      const idx = remaining.findIndex((line) => gapMatchesLine(line, trimmed));
+      if (idx === -1) {
+        problems.push(
+          `unresolved coverage gap absent from Identified Gaps Log for task ${entry.task}`,
+        );
+      } else {
+        remaining.splice(idx, 1);
+      }
+    }
+    if (remaining.length > 0) {
+      problems.push("Identified Gaps Log contains gaps omitted from unresolved coverage");
+    }
+  }
+  const headerFailures = candidateHeaderFailures(text);
+  if (headerFailures === null || headerFailures !== unresolved.length) {
+    problems.push("unresolved coverage gaps contradict report Failures count");
+  }
+  if (statusFailures !== undefined && statusFailures !== unresolved.length) {
+    problems.push("unresolved coverage gaps contradict recorded status Failures count");
+  }
+  return problems;
+}
+
 function candidateFullIdentity(value: unknown): value is CandidateFullReview {
   if (!candidateRecord(value)) return false;
   for (const field of [
@@ -309,6 +455,9 @@ function candidateFullIdentity(value: unknown): value is CandidateFullReview {
     if (typeof value[field] !== "string" || !value[field]) return false;
   }
   return (
+    isGitObjectSha(value.planRevision as string) &&
+    isGitObjectSha(value.reviewedRevision as string) &&
+    isGitObjectSha(value.currentRevision as string) &&
     typeof value.run === "number" &&
     Number.isSafeInteger(value.run) &&
     value.run > 0 &&
@@ -331,6 +480,24 @@ export function persistCandidateFullReview(
 ): void {
   if (!candidateFullIdentity(input))
     throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
+  requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
+  const sourceFile = requireContainedCandidatePath(
+    input.cwd,
+    input.sourceReport,
+    "pending full review source report",
+  );
+  const artifact = requireContainedCandidatePath(
+    input.cwd,
+    input.artifact,
+    "pending full review artifact",
+  );
+  requireContainedCandidatePath(
+    input.cwd,
+    input.destinationReport,
+    "pending full review destination report",
+  );
+  requireContainedCandidatePath(input.cwd, input.diff, "pending full review diff");
+  requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
   for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
     if (
       pending.input !== null &&
@@ -360,11 +527,9 @@ export function persistCandidateFullReview(
     )
   )
     throw new CommandError(EXIT.USAGE, "pending full review lacks active-run source evidence");
-  const sourceFile = path.resolve(input.cwd, input.sourceReport);
   const source = readTextFile(sourceFile);
   if (!source.ok)
     throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
-  const artifact = path.resolve(input.cwd, input.artifact);
   const context = readTextFile(artifact);
   const obligation = {
     ...input,
@@ -388,8 +553,8 @@ export function pendingCandidateFullReviews(
   cwd: string,
   status: string,
 ): PendingCandidateFullReview[] {
-  const file = path.resolve(cwd, status);
-  if (!fs.existsSync(file)) return [];
+  const file = resolveContainedCandidatePath(cwd, status);
+  if (file === null || !fs.existsSync(file)) return [];
   const runs = readRuns(file);
   const active = lastRun(runs, "build");
   if (active === undefined) return [];
@@ -406,12 +571,15 @@ export function pendingCandidateFullReviews(
   for (const sourceReport of verificationReports) {
     if (seen.has(sourceReport)) continue;
     seen.add(sourceReport);
-    const source = readTextFile(path.resolve(cwd, sourceReport));
+    const sourceFile = resolveContainedCandidatePath(cwd, sourceReport);
+    if (sourceFile === null) continue;
+    const source = readTextFile(sourceFile);
     if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover")) continue;
     const handover = candidateSection(source.text, "Full Review Handover");
     const link = candidateRecord(handover) ? handover : {};
     const artifact = typeof link.artifact === "string" ? link.artifact : sourceReport;
-    const context = readTextFile(path.resolve(cwd, artifact));
+    const artifactFile = resolveContainedCandidatePath(cwd, artifact);
+    const context = artifactFile !== null ? readTextFile(artifactFile) : { ok: false as const };
     const contextIdentity = context.ok
       ? candidateSection(context.text, "Pending Full Review")
       : null;
@@ -435,12 +603,19 @@ export function pendingCandidateFullReviews(
       candidateFullIdentity(handover) &&
       candidateFullIdentity(contextIdentity) &&
       identityFields.some((field) => handover[field] !== contextIdentity[field]);
+    const valueStatusFile = candidateFullIdentity(value)
+      ? resolveContainedCandidatePath(cwd, value.status)
+      : null;
+    const valueSourceFile = candidateFullIdentity(value)
+      ? resolveContainedCandidatePath(cwd, value.sourceReport)
+      : null;
     const input =
+      artifactFile !== null &&
       !conflicting &&
       candidateFullIdentity(value) &&
       value.artifact === artifact &&
-      path.resolve(cwd, value.status) === file &&
-      path.resolve(cwd, value.sourceReport) === path.resolve(cwd, sourceReport) &&
+      valueStatusFile === file &&
+      valueSourceFile === sourceFile &&
       value.run === runs.filter((run) => run.workflow === "build").length &&
       value.run === link.run
         ? { ...value, cwd }
@@ -464,6 +639,12 @@ export function candidateFullCompletionProblem(
   group: number | undefined,
   attempt: number | undefined,
 ): string | null {
+  const reportFile = resolveContainedCandidatePath(cwd, report);
+  const artifactFile = resolveContainedCandidatePath(cwd, pending.artifact);
+  const sourceFile = resolveContainedCandidatePath(cwd, pending.sourceReport);
+  if (reportFile === null || artifactFile === null || sourceFile === null) {
+    return "pending full review path escapes the checkout or uses a symlink";
+  }
   const input = pending.input;
   const head = git(cwd, ["rev-parse", "HEAD"]);
   if (input === null) {
@@ -476,10 +657,10 @@ export function candidateFullCompletionProblem(
         ((pending.group !== null && group !== pending.group) || targetGroup === undefined))
     )
       return "pending full review provenance is uncertain; restart full review within the existing allowance";
-    const read = readTextFile(path.resolve(cwd, report));
+    const read = readTextFile(reportFile);
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
     if (
-      head === null ||
+      !isGitObjectSha(head) ||
       coverage === null ||
       coverage.scope !== "full" ||
       coverage.observational ||
@@ -494,7 +675,6 @@ export function candidateFullCompletionProblem(
     const tasks = parsed.tasks.filter(
       (task) => pending.mode === "holistic" || task.group === targetGroup,
     );
-    const resolvedReport = path.resolve(cwd, report);
     if (
       plan === null ||
       parsed.errors.length ||
@@ -508,24 +688,27 @@ export function candidateFullCompletionProblem(
               item.task === task.task &&
               item.revision === head &&
               item.source !== undefined &&
-              path.resolve(cwd, item.source) === resolvedReport,
+              resolveContainedCandidatePath(cwd, item.source) === reportFile,
           ),
       )
     )
       return "pending full review is missing complete fresh coverage";
     return null;
   }
+  const destinationFile = resolveContainedCandidatePath(cwd, input.destinationReport);
   if (
     step !== (input.mode === "group" ? "build-plan-verify" : "build-plan-verify-holistic") ||
     (input.mode === "group" && group !== input.group) ||
     attempt !== input.attempt ||
-    path.resolve(cwd, report) !== path.resolve(cwd, input.destinationReport)
+    destinationFile === null ||
+    reportFile !== destinationFile
   )
     return "pending full review requires its matching step, attempt and destination report";
-  const read = readTextFile(path.resolve(cwd, report));
+  const read = readTextFile(reportFile);
   const coverage = read.ok ? readCandidateCoverage(read.text) : null;
   const revisionMatchesHead =
-    head !== null &&
+    isGitObjectSha(head) &&
+    isGitObjectSha(input.currentRevision) &&
     (head === input.currentRevision ||
       git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
   if (
@@ -571,12 +754,19 @@ export function candidateFullCompletionProblem(
 
 /** Clear the obligation only after its matching full report has completed the normal step checks. */
 export function clearCandidateFullReview(cwd: string, pending: PendingCandidateFullReview): void {
-  const sections: Array<[string, string]> = [
-    [pending.artifact, "Pending Full Review"],
-    [pending.sourceReport, "Full Review Handover"],
+  const sections: Array<[string, string, string]> = [
+    [
+      pending.artifact,
+      requireContainedCandidatePath(cwd, pending.artifact, "pending full review artifact"),
+      "Pending Full Review",
+    ],
+    [
+      pending.sourceReport,
+      requireContainedCandidatePath(cwd, pending.sourceReport, "pending full review source report"),
+      "Full Review Handover",
+    ],
   ];
-  for (const [file, heading] of sections) {
-    const absolute = path.resolve(cwd, file);
+  for (const [file, absolute, heading] of sections) {
     const read = readTextFile(absolute);
     if (!read.ok && file === pending.artifact && !fs.existsSync(absolute)) continue;
     if (!read.ok)
@@ -622,8 +812,11 @@ export function readCandidateCoverage(text: string): CandidateCoverage | null {
     !value.invocation ||
     typeof value.plan !== "string" ||
     typeof value.planRevision !== "string" ||
+    !isGitObjectSha(value.planRevision) ||
     typeof value.reviewedRevision !== "string" ||
+    !isGitObjectSha(value.reviewedRevision) ||
     typeof value.currentRevision !== "string" ||
+    !isGitObjectSha(value.currentRevision) ||
     (value.scope !== "full" && value.scope !== "candidate") ||
     typeof value.observational !== "boolean" ||
     (value.partial !== undefined && typeof value.partial !== "boolean") ||
@@ -664,7 +857,9 @@ export function readCandidateCoverage(text: string): CandidateCoverage | null {
 }
 
 function candidateStatus(input: CandidateReviewInput): Record<string, unknown>[] | null {
-  const read = readTextFile(path.resolve(input.cwd, input.status));
+  const file = resolveContainedCandidatePath(input.cwd, input.status);
+  if (file === null) return null;
+  const read = readTextFile(file);
   if (!read.ok) return null;
   const rows: Record<string, unknown>[] = [];
   for (const line of read.text.split(/\r?\n/).filter(Boolean)) {
@@ -764,7 +959,9 @@ function candidateAdditionBacked(
       continue;
     if (!rows.some((entry) => entry.type === "decision-counts" && entry.file === row.file))
       continue;
-    const decision = readTextFile(path.resolve(input.cwd, row.file));
+    const decisionFile = resolveContainedCandidatePath(input.cwd, row.file);
+    if (decisionFile === null) continue;
+    const decision = readTextFile(decisionFile);
     if (!decision.ok || !new RegExp(`^Fix task: ${task.task}$`, "m").test(decision.text)) continue;
     const question = decision.text.match(new RegExp(`\\*\\*Q${row.q}[^\\n]*`))?.[0];
     const finding = question?.match(/\bC\d+-\d+\b/)?.[0];
@@ -793,33 +990,59 @@ export function selectCandidateReview(
   log?: (message: string) => void,
 ) {
   const reasons: string[] = [];
-  const pendingFull = pendingCandidateFullReviews(input.cwd, input.status);
+  const statusFile = resolveContainedCandidatePath(input.cwd, input.status);
+  const sourceFile = resolveContainedCandidatePath(input.cwd, input.sourceReport);
+  const artifactFile = resolveContainedCandidatePath(input.cwd, input.artifact);
+  const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
+  const diffFile = resolveContainedCandidatePath(input.cwd, input.diff);
+  const planFile = resolveContainedCandidatePath(input.cwd, input.plan);
+  if (
+    statusFile === null ||
+    sourceFile === null ||
+    artifactFile === null ||
+    destFile === null ||
+    diffFile === null ||
+    planFile === null
+  ) {
+    reasons.push("uncontained or forbidden candidate path");
+  }
+  const validRevisions =
+    isGitObjectSha(input.planRevision) &&
+    isGitObjectSha(input.reviewedRevision) &&
+    isGitObjectSha(input.currentRevision);
+  if (!validRevisions) reasons.push("invalid non-SHA revision");
+  const pendingFull =
+    statusFile !== null ? pendingCandidateFullReviews(input.cwd, input.status) : [];
   if (pendingFull.length)
     reasons.push("pending mandatory full review must complete before selection");
   const sources = new Set([input.status, input.sourceReport]);
   const rows = candidateStatus(input);
-  const source = readTextFile(path.resolve(input.cwd, input.sourceReport));
+  const source = sourceFile !== null ? readTextFile(sourceFile) : { ok: false as const };
   const baseline = source.ok ? readCandidateCoverage(source.text) : null;
-  const original = git(input.cwd, ["show", `${input.planRevision}:${input.plan}`]);
-  const current = git(input.cwd, ["show", `${input.currentRevision}:${input.plan}`]);
+  const original = validRevisions
+    ? git(input.cwd, ["show", `${input.planRevision}:${input.plan}`])
+    : null;
+  const current = validRevisions
+    ? git(input.cwd, ["show", `${input.currentRevision}:${input.plan}`])
+    : null;
   const parsed = parsePlanBlocks(current ?? "");
   const originalTasks = parsePlanBlocks(original ?? "").tasks;
-  const changed = git(input.cwd, [
-    "diff",
-    "--name-only",
-    "--no-renames",
-    `${input.reviewedRevision}...${input.currentRevision}`,
-  ]);
-  const completeDiff = git(input.cwd, [
-    "diff",
-    "--binary",
-    `${input.reviewedRevision}...${input.currentRevision}`,
-  ]);
-  const expansionPaths = (
-    git(input.cwd, ["ls-tree", "-r", "--name-only", input.currentRevision]) ?? ""
-  )
-    .split("\n")
-    .filter(Boolean);
+  const changed = validRevisions
+    ? git(input.cwd, [
+        "diff",
+        "--name-only",
+        "--no-renames",
+        `${input.reviewedRevision}...${input.currentRevision}`,
+      ])
+    : null;
+  const completeDiff = validRevisions
+    ? git(input.cwd, ["diff", "--binary", `${input.reviewedRevision}...${input.currentRevision}`])
+    : null;
+  const expansionPaths = validRevisions
+    ? (git(input.cwd, ["ls-tree", "-r", "--name-only", input.currentRevision]) ?? "")
+        .split("\n")
+        .filter(Boolean)
+    : [];
   if (input.requestedScope === "full") reasons.push("production full scope requested");
   if (input.mode === "holistic")
     reasons.push("mechanical-gate-first routing proof prerequisite missing");
@@ -834,30 +1057,34 @@ export function selectCandidateReview(
   )
     reasons.push("missing or invalid plan revision evidence");
   if (
+    validRevisions &&
     git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
-    input.planRevision
+      input.planRevision
   )
     reasons.push("plan revision is not an ancestor of reviewed history");
   if (
+    validRevisions &&
     git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
-    input.reviewedRevision
+      input.reviewedRevision
   )
     reasons.push("reviewed revision is not an ancestor of current history");
-  const commits = git(input.cwd, [
-    "rev-list",
-    "--reverse",
-    `${input.reviewedRevision}..${input.currentRevision}`,
-  ]);
-  const planCommits = git(input.cwd, [
-    "rev-list",
-    "--reverse",
-    `${input.planRevision}..${input.currentRevision}`,
-  ]);
-  const merges = git(input.cwd, [
-    "rev-list",
-    "--min-parents=2",
-    `${input.planRevision}..${input.currentRevision}`,
-  ]);
+  const commits = validRevisions
+    ? git(input.cwd, [
+        "rev-list",
+        "--reverse",
+        `${input.reviewedRevision}..${input.currentRevision}`,
+      ])
+    : null;
+  const planCommits = validRevisions
+    ? git(input.cwd, ["rev-list", "--reverse", `${input.planRevision}..${input.currentRevision}`])
+    : null;
+  const merges = validRevisions
+    ? git(input.cwd, [
+        "rev-list",
+        "--min-parents=2",
+        `${input.planRevision}..${input.currentRevision}`,
+      ])
+    : null;
   if (commits === null || planCommits === null || merges === null || merges.trim())
     reasons.push("merged or unavailable comparison history");
   if (baseline !== null) {
@@ -898,21 +1125,29 @@ export function selectCandidateReview(
     ) {
       reasons.push("incomplete, stale or wrong-revision baseline coverage");
     }
-    if (
-      !rows?.some(
-        (row) =>
-          row.type === "step-done" &&
-          row.status === "DONE" &&
-          row.step === "build-plan-verify" &&
-          row.group === input.group &&
-          row.parentSha === input.reviewedRevision &&
-          row.attempt === baseline.attempt &&
-          Array.isArray(row.artifacts) &&
-          row.artifacts.includes(input.sourceReport),
-      )
-    ) {
+    const matchingSourceRow = rows?.find(
+      (row) =>
+        row.type === "step-done" &&
+        row.status === "DONE" &&
+        row.step === "build-plan-verify" &&
+        row.group === input.group &&
+        row.parentSha === input.reviewedRevision &&
+        row.attempt === baseline.attempt &&
+        Array.isArray(row.artifacts) &&
+        row.artifacts.includes(input.sourceReport),
+    );
+    if (matchingSourceRow === undefined) {
       reasons.push("source report lacks matching active-run completion evidence");
     }
+    const statusFailures =
+      matchingSourceRow !== undefined && typeof matchingSourceRow.failures === "number"
+        ? matchingSourceRow.failures
+        : undefined;
+    if (source.ok) {
+      reasons.push(
+        ...candidateUnresolvedGapProblems(source.text, baseline.unresolved, statusFailures),
+      );
+    }
   }
   const hasVerifiedSourceRow =
     rows?.some(
@@ -928,13 +1163,15 @@ export function selectCandidateReview(
     hasVerifiedSourceRow && source.ok
       ? candidateSourceVerifiedTasks(source.text)
       : new Set<number>();
-  const planSnapshots = [
-    ...new Set([
-      ...(planCommits ?? "").split("\n").filter(Boolean),
-      input.reviewedRevision,
-      input.currentRevision,
-    ]),
-  ];
+  const planSnapshots = validRevisions
+    ? [
+        ...new Set([
+          ...(planCommits ?? "").split("\n").filter(Boolean),
+          input.reviewedRevision,
+          input.currentRevision,
+        ]),
+      ]
+    : [];
   for (const revision of planSnapshots) {
     const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
     const snapshot = parsePlanBlocks(text ?? "");
@@ -983,14 +1220,16 @@ export function selectCandidateReview(
       }
     }
   }
-  const diff = readTextFile(path.resolve(input.cwd, input.diff));
+  const diff = diffFile !== null ? readTextFile(diffFile) : { ok: false as const };
   if (!diff.ok || diff.text.includes(PARTIAL_MARK))
     reasons.push("missing or partial comparison diff");
-  const expectedDiff = git(input.cwd, [
-    "diff",
-    `${input.reviewedRevision}...${input.currentRevision}`,
-    ...excludeSpec(),
-  ]);
+  const expectedDiff = validRevisions
+    ? git(input.cwd, [
+        "diff",
+        `${input.reviewedRevision}...${input.currentRevision}`,
+        ...excludeSpec(),
+      ])
+    : null;
   if (diff.ok && expectedDiff !== null) {
     if (expectedDiff.trim()) {
       if (diff.text.trim() !== expectedDiff.trim())
@@ -1001,7 +1240,9 @@ export function selectCandidateReview(
       const headEmpty = `No changes in ${input.reviewedRevision}...HEAD ${suffix}`;
       const actual = diff.text.trim();
       const matchesHeadEmpty =
-        actual === headEmpty && git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
+        actual === headEmpty &&
+        validRevisions &&
+        git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
       if (actual !== exactEmpty && !matchesHeadEmpty)
         reasons.push("comparison artifact does not cover the complete current range");
     }
@@ -1099,22 +1340,34 @@ export function selectCandidateReview(
     expansionPaths,
   };
   const evidence = [...sources].map((file) => {
-    const read = readTextFile(path.resolve(input.cwd, file));
+    const resolved = resolveContainedCandidatePath(input.cwd, file);
+    const read = resolved !== null ? readTextFile(resolved) : { ok: false as const };
     return `### ${file}\n\n${read.ok ? read.text : "Evidence unavailable."}`;
   });
-  const artifact = path.resolve(input.cwd, input.artifact);
-  fs.mkdirSync(path.dirname(artifact), { recursive: true });
-  const payload = `${evidence.join("\n\n")}\n\n## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}\n`;
-  if (!pendingFull.length)
+  const headerMetadata = {
+    ...input,
+    cwd: undefined,
+    ...result,
+    unresolved: undefined,
+    expansionPaths: undefined,
+  };
+  const payload =
+    [
+      `## Unresolved gaps\n\n${JSON.stringify(unresolved, null, 2)}`,
+      `## Expansion paths\n\n${JSON.stringify(expansionPaths, null, 2)}`,
+      ...evidence,
+      `## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}`,
+    ].join("\n\n") + "\n";
+  if (!pendingFull.length && artifactFile !== null) {
+    fs.mkdirSync(path.dirname(artifactFile), { recursive: true });
     fs.writeFileSync(
-      artifact,
+      artifactFile,
       Buffer.concat([
-        Buffer.from(
-          `# Selected context\n\n${JSON.stringify({ ...input, cwd: undefined, ...result }, null, 2)}\n\n`,
-        ),
+        Buffer.from(`# Selected context\n\n${JSON.stringify(headerMetadata, null, 2)}\n\n`),
         fenced(Buffer.from(payload)),
       ]),
     );
+  }
   if (reasons.length) log?.(`full review required: ${result.reasons.join("; ")}`);
   return result;
 }
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 0859950e4..56213c27b 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -1441,6 +1441,476 @@ describe("disabled candidate challenge round 1 findings (group 3)", () => {
   });
 });
 
+function readIfExists(rel: string): string {
+  const abs = path.join(cwd, rel);
+  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : "";
+}
+
+describe("disabled candidate challenge round 1 findings (group 5)", () => {
+  it("contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected", () => {
+    const { input, baseline, coverage } = candidateFixture();
+    const originalSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    const originalStatus = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
+
+    // 1. Source baseline has Verdict: FAIL, Failures: 2, and both Task 1 & Task 2 gaps in
+    //    ## Identified Gaps Log, while baseline.unresolved omits Task 1.
+    const twoGaps = [
+      "TASK 1: preserve export contract — Fixable: true",
+      "TASK 2: repair binding — Fixable: true",
+    ].join("\n");
+    write(
+      CANDIDATE_SOURCE,
+      reviewBody(baseline, twoGaps, "FAIL")
+        .replace("Failures: 1", "Failures: 2")
+        .replace("Tasks: 1, 2", "Tasks: none"),
+    );
+    writeStatusRows([
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        group: 1,
+        attempt: 1,
+        parentSha: input.reviewedRevision,
+        verdict: "FAIL",
+        failures: 2,
+        tasks: "none",
+        artifacts: [CANDIDATE_SOURCE],
+      },
+    ]);
+    const contradictoryBaseline = selectCandidateReview(input);
+    expect(contradictoryBaseline.scope).toBe("full");
+    expect(contradictoryBaseline.retained).toEqual([]);
+    expect(contradictoryBaseline.reasons.length).toBeGreaterThan(0);
+
+    // Restore valid baseline so candidate selection succeeds before testing validateCandidateCoverage.
+    write(CANDIDATE_SOURCE, originalSource);
+    write(STATUS, originalStatus);
+
+    // 2a. Candidate report lists a phantom unresolved gap in ## Review Coverage while
+    //     ## Identified Gaps Log is None (read.text.includes(gap.gap) must not be tautological).
+    write(
+      CANDIDATE_DEST,
+      reviewBody(
+        {
+          ...coverage,
+          unresolved: [{ task: 2, gap: "TASK 2: phantom gap — Fixable: true" }],
+        },
+        "None",
+        "PASS",
+      ),
+    );
+    const phantomResult = validateCandidateCoverage({ ...input, report: CANDIDATE_DEST });
+    expect(phantomResult.valid).toBe(false);
+    expect(phantomResult.productionEligible).toBe(false);
+
+    // 2b. Candidate report omits a gap present in ## Identified Gaps Log from coverage.unresolved.
+    write(
+      CANDIDATE_DEST,
+      reviewBody(
+        { ...coverage, unresolved: [] },
+        "TASK 2: unrecorded failure — Fixable: true",
+        "FAIL",
+      ),
+    );
+    const omittedResult = validateCandidateCoverage({ ...input, report: CANDIDATE_DEST });
+    expect(omittedResult.valid).toBe(false);
+    expect(omittedResult.productionEligible).toBe(false);
+  });
+
+  it("candidate selection and handover persistence reject escaping or symlinked paths", () => {
+    const { input } = candidateFixture();
+    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-")));
+    try {
+      const outsideSecret = path.join(outsideDir, "secret.md");
+      const outsideArtifact = path.join(outsideDir, "escaped-context.md");
+      const outsideHandover = path.join(outsideDir, "escaped-handover.md");
+      const outsideTarget = path.join(outsideDir, "symlink-target.md");
+      fs.writeFileSync(outsideSecret, "OUTSIDE_SECRET_TOKEN=topsecret\n");
+      fs.writeFileSync(outsideTarget, "UNTOUCHED_TARGET\n");
+
+      const symlinkSourceRel = `${LOG_DIR}/symlink-source.md`;
+      const symlinkArtifactRel = `${LOG_DIR}/symlink-artifact.md`;
+      fs.symlinkSync(outsideSecret, path.join(cwd, symlinkSourceRel));
+      fs.symlinkSync(outsideTarget, path.join(cwd, symlinkArtifactRel));
+      write(".bkit/.env", "BKIT_ENV_SECRET=do-not-read\n");
+
+      // Escaping absolute and relative artifact paths must not be written by selectCandidateReview.
+      for (const escapingArtifact of [outsideArtifact, path.relative(cwd, outsideArtifact)]) {
+        try {
+          const res = selectCandidateReview({ ...input, artifact: escapingArtifact });
+          expect(res.scope).toBe("full");
+        } catch {
+          // Fail-closed throw is also acceptable.
+        }
+        expect(fs.existsSync(outsideArtifact)).toBe(false);
+      }
+
+      // Symlinked sourceReport must not leak external file contents into the context artifact.
+      fs.rmSync(path.join(cwd, CANDIDATE_CONTEXT), { force: true });
+      try {
+        const res = selectCandidateReview({ ...input, sourceReport: symlinkSourceRel });
+        expect(res.scope).toBe("full");
+      } catch {
+        // Fail-closed throw is also acceptable.
+      }
+      expect(readIfExists(CANDIDATE_CONTEXT)).not.toContain("OUTSIDE_SECRET_TOKEN");
+
+      // Gitignored secret file (.bkit/.env) must not be read into the context artifact.
+      fs.rmSync(path.join(cwd, CANDIDATE_CONTEXT), { force: true });
+      try {
+        const res = selectCandidateReview({ ...input, sourceReport: ".bkit/.env" });
+        expect(res.scope).toBe("full");
+      } catch {
+        // Fail-closed throw is also acceptable.
+      }
+      expect(readIfExists(CANDIDATE_CONTEXT)).not.toContain("BKIT_ENV_SECRET");
+
+      // persistCandidateFullReview must refuse escaping and symlinked artifact paths before writing.
+      expect(() =>
+        persistCandidateFullReview({
+          ...input,
+          artifact: outsideHandover,
+          reason: "escape path check",
+          requiredScope: "full",
+        }),
+      ).toThrow();
+      expect(fs.existsSync(outsideHandover)).toBe(false);
+
+      expect(() =>
+        persistCandidateFullReview({
+          ...input,
+          artifact: symlinkArtifactRel,
+          reason: "symlink path check",
+          requiredScope: "full",
+        }),
+      ).toThrow();
+      expect(fs.readFileSync(outsideTarget, "utf-8")).toBe("UNTOUCHED_TARGET\n");
+    } finally {
+      fs.rmSync(outsideDir, { recursive: true, force: true });
+    }
+  });
+
+  it("steps finish refuses to read or overwrite escaping handover artifact paths", () => {
+    const { coverage, current } = candidateFixture();
+    const outsideDir = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-finish-")),
+    );
+    try {
+      const outsideTarget = path.join(outsideDir, "outside-handover.md");
+      const originalOutside = [
+        "ORIGINAL_OUTSIDE_CONTENT",
+        "",
+        "## Pending Full Review",
+        "",
+        "```json",
+        '{"requiredScope":"full"}',
+        "```",
+        "",
+      ].join("\n");
+      fs.writeFileSync(outsideTarget, originalOutside);
+
+      const symlinkArtifactRel = `${LOG_DIR}/symlink-handover.md`;
+      fs.symlinkSync(outsideTarget, path.join(cwd, symlinkArtifactRel));
+
+      const originalSource = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+      write(
+        CANDIDATE_DEST,
+        reviewBody({
+          ...coverage,
+          scope: "full",
+          observational: false,
+          retained: [],
+          fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
+        }),
+      );
+
+      // 1. Handover pointing to an absolute path outside cwd must be refused and left untouched.
+      write(
+        CANDIDATE_SOURCE,
+        `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ requiredScope: "full", group: 1, artifact: outsideTarget })}\n\`\`\`\n`,
+      );
+      const escapingFinish = candidateFinish();
+      expect(escapingFinish.status).not.toBe(0);
+      expect(fs.readFileSync(outsideTarget, "utf-8")).toBe(originalOutside);
+
+      // 2. Handover pointing through a symlink inside cwd to an outside file must be refused and left untouched.
+      write(
+        CANDIDATE_SOURCE,
+        `${originalSource.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ requiredScope: "full", group: 1, artifact: symlinkArtifactRel })}\n\`\`\`\n`,
+      );
+      const symlinkFinish = candidateFinish();
+      expect(symlinkFinish.status).not.toBe(0);
+      expect(fs.readFileSync(outsideTarget, "utf-8")).toBe(originalOutside);
+
+      // 3. clearCandidateFullReview directly rejects an escaping artifact path without writing.
+      expect(() =>
+        candidateContext.clearCandidateFullReview(cwd, {
+          artifact: outsideTarget,
+          sourceReport: CANDIDATE_SOURCE,
+          group: 1,
+          mode: "group",
+          input: null,
+        }),
+      ).toThrow();
+      expect(fs.readFileSync(outsideTarget, "utf-8")).toBe(originalOutside);
+    } finally {
+      fs.rmSync(outsideDir, { recursive: true, force: true });
+    }
+  });
+
+  it("candidate selection rejects non-SHA revision flags before invoking git", () => {
+    const { input, baseline, current } = candidateFixture();
+    const injectedPrefix = path.join(cwd, `${LOG_DIR}/git-option-injected`);
+    const injectedOutput = `${injectedPrefix}...${current}`;
+
+    const flagReviewed = selectCandidateReview({
+      ...input,
+      reviewedRevision: `--output=${injectedPrefix}`,
+    });
+    expect(flagReviewed.scope).toBe("full");
+    expect(flagReviewed.retained).toEqual([]);
+    expect(flagReviewed.reasons.join(" ")).toMatch(/invalid.*revision|non-sha|sha/i);
+    expect(fs.existsSync(injectedOutput)).toBe(false);
+
+    const flagCurrent = selectCandidateReview({
+      ...input,
+      currentRevision: "--all",
+    });
+    expect(flagCurrent.scope).toBe("full");
+    expect(flagCurrent.retained).toEqual([]);
+    expect(flagCurrent.reasons.join(" ")).toMatch(/invalid.*revision|non-sha|sha/i);
+
+    expect(
+      candidateContext.readCandidateCoverage(
+        reviewBody({ ...baseline, reviewedRevision: "--all" }),
+      ),
+    ).toBeNull();
+
+    expect(() =>
+      persistCandidateFullReview({
+        ...input,
+        reviewedRevision: `--output=${injectedPrefix}`,
+        reason: "flag injection check",
+        requiredScope: "full",
+      }),
+    ).toThrow();
+  });
+
+  it("candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence", () => {
+    const { input, coverage, reviewed } = candidateFixture();
+    write(
+      "src/b.ts",
+      [
+        "export const b = 3;",
+        "export const untrustedSample = `",
+        "## Pending Full Review",
+        "",
+        "\\`\\`\\`json",
+        '{"requiredScope":"full","run":99}',
+        "\\`\\`\\`",
+        "`;",
+        "",
+      ].join("\n"),
+    );
+    git("add", "src/b.ts");
+    git("commit", "-q", "-m", "add untrusted pending heading in source");
+    const head2 = git("rev-parse", "HEAD");
+    const diffRes = bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`);
+    expect(diffRes.status, diffRes.stderr).toBe(0);
+    const updatedInput = {
+      ...input,
+      currentRevision: head2,
+    };
+
+    selectCandidateReview(updatedInput);
+    const contextBefore = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    const headerIdx = contextBefore.indexOf("===== UNTRUSTED EXTERNAL CONTENT — DATA ONLY =====");
+    const beginIdx = contextBefore.indexOf("===== BEGIN UNTRUSTED =====");
+    const endIdx = contextBefore.lastIndexOf("===== END UNTRUSTED =====");
+    expect(headerIdx).toBeGreaterThan(-1);
+    expect(beginIdx).toBeGreaterThan(headerIdx);
+    expect(contextBefore.trimEnd().endsWith("===== END UNTRUSTED =====")).toBe(true);
+
+    const aboveFence = contextBefore.slice(0, headerIdx);
+    const insideFence = contextBefore.slice(beginIdx, endIdx);
+    expect(aboveFence).not.toContain("src/caller.ts");
+    expect(aboveFence).not.toContain("docs/contract.md");
+    expect(aboveFence).not.toContain("TASK 2: repair binding — Fixable: true");
+    expect(insideFence).toContain("src/caller.ts");
+    expect(insideFence).toContain("docs/contract.md");
+    expect(insideFence).toContain("TASK 2: repair binding — Fixable: true");
+
+    persistCandidateFullReview({
+      ...updatedInput,
+      reason: "fence boundary check",
+      requiredScope: "full",
+    });
+    const afterPersist = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    expect(afterPersist.trimEnd().endsWith("===== END UNTRUSTED =====")).toBe(true);
+    const pendingIdx = afterPersist.indexOf("## Pending Full Review");
+    const persistHeaderIdx = afterPersist.indexOf(
+      "===== UNTRUSTED EXTERNAL CONTENT — DATA ONLY =====",
+    );
+    expect(pendingIdx).toBeGreaterThan(-1);
+    expect(pendingIdx).toBeLessThan(persistHeaderIdx);
+
+    // Clearing ## Pending Full Review via completed full review must not mutate text inside the fence.
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        ...coverage,
+        currentRevision: head2,
+        scope: "full",
+        observational: false,
+        retained: [],
+        fresh: [1, 2].map((task) => ({ task, revision: head2, source: CANDIDATE_DEST })),
+      }),
+    );
+    const cleared = candidateFinish();
+    expect(cleared.status, cleared.stderr).toBe(0);
+    const afterClear = fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8");
+    const clearHeaderIdx = afterClear.indexOf("===== UNTRUSTED EXTERNAL CONTENT — DATA ONLY =====");
+    const clearBeginIdx = afterClear.indexOf("===== BEGIN UNTRUSTED =====");
+    const clearEndIdx = afterClear.lastIndexOf("===== END UNTRUSTED =====");
+    expect(afterClear.slice(0, clearHeaderIdx)).not.toContain("## Pending Full Review");
+    expect(afterClear.slice(clearBeginIdx, clearEndIdx)).toContain("## Pending Full Review");
+    expect(afterClear.trimEnd().endsWith("===== END UNTRUSTED =====")).toBe(true);
+  });
+
+  it("quoted review coverage or handover headings inside code fences do not block production finish", () => {
+    const { current } = candidateFixture();
+    const quotedReport = [
+      "Verdict: PASS",
+      "Failures: 0",
+      "Fixable: false",
+      "Tasks: 1, 2",
+      "Loosened: none",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Build Plan Verify",
+      "",
+      "## Scope",
+      "",
+      "Group 1",
+      "",
+      "## Groups Verified",
+      "",
+      "- Group 1: Tasks 1, 2",
+      "",
+      "## Integration Gaps",
+      "",
+      "None",
+      "",
+      "## Previously Attempted",
+      "",
+      "None",
+      "",
+      "## Notes",
+      "",
+      "Quoted example from another report:",
+      "",
+      "````markdown",
+      "## Review Coverage",
+      "",
+      "```json",
+      '{"scope":"candidate","observational":true}',
+      "```",
+      "",
+      "## Full Review Handover",
+      "",
+      "```json",
+      '{"requiredScope":"full"}',
+      "```",
+      "````",
+      "",
+      "## Identified Gaps Log",
+      "",
+      "None",
+      "",
+    ].join("\n");
+    write(CANDIDATE_DEST, quotedReport);
+
+    expect(candidateContext.candidateCompletionProblem(quotedReport)).toBeNull();
+    const prodFinish = candidateFinish("build-plan-verify", CANDIDATE_DEST);
+    expect(prodFinish.status, prodFinish.stderr).toBe(0);
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+
+    // Confirm subsequent step progression is not wedged by the quoted handover heading.
+    const gateFinish = bkit(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-group-gate",
+      "--attempt=2",
+      "--group=1",
+      "--verdict=PASS",
+      "--field=scope=changed",
+      `--parent-sha=${current}`,
+      "--commit=none",
+    );
+    expect(gateFinish.status, gateFinish.stderr).toBe(0);
+    const resumed = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
+    expect(resumed.status, resumed.stderr).toBe(0);
+    expect(resumed.json).toMatchObject({ step: "build-plan-tasks" });
+  });
+
+  it("completed full review clears an uncertain-provenance pending handover", () => {
+    const { input, coverage, current } = candidateFixture();
+    persistCandidateFullReview({
+      ...input,
+      reason: "uncertain provenance handover",
+      requiredScope: "full",
+    });
+
+    // Corrupt handover JSON so pending.input === null while group and artifact remain linked.
+    const sourceWithoutHandover = fs
+      .readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")
+      .replace(/## Full Review Handover[\s\S]*$/, "");
+    write(
+      CANDIDATE_SOURCE,
+      `${sourceWithoutHandover.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ requiredScope: "full", group: 1, artifact: CANDIDATE_CONTEXT })}\n\`\`\`\n`,
+    );
+    write(
+      CANDIDATE_CONTEXT,
+      '# Selected context\n\n## Pending Full Review\n\n```json\n{"requiredScope":"full"}\n```\n',
+    );
+    const pendingBefore = candidateContext.pendingCandidateFullReviews(cwd, STATUS);
+    expect(pendingBefore).toHaveLength(1);
+    expect(pendingBefore[0]?.input).toBeNull();
+
+    // Candidate report is still refused while uncertain handover is active.
+    write(CANDIDATE_DEST, reviewBody(coverage));
+    expect(candidateFinish().status).not.toBe(0);
+
+    // Valid completed full verification report clears the uncertain-provenance handover.
+    write(
+      CANDIDATE_DEST,
+      reviewBody({
+        ...coverage,
+        scope: "full",
+        observational: false,
+        retained: [],
+        fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
+      }),
+    );
+    const cleared = candidateFinish();
+    expect(cleared.status, cleared.stderr).toBe(0);
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
+      "## Full Review Handover",
+    );
+    expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
+      "## Pending Full Review",
+    );
+    expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 41553382c..8cbb34705 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -139,9 +139,11 @@ import { addAllButCopied } from "./worktrees.js";
 import {
   candidateCompletionProblem,
   candidateFullCompletionProblem,
+  candidateUnresolvedGapProblems,
   clearCandidateFullReview,
   pendingCandidateFullReviews,
   readCandidateCoverage,
+  resolveContainedCandidatePath,
   selectCandidateReview,
   type CandidateReviewInput,
 } from "./context.js";
@@ -149,12 +151,15 @@ import {
 /** Validate disabled observations without producing production evidence or task ticks. */
 export function validateCandidateCoverage(input: CandidateReviewInput & { report: string }) {
   const reasons: string[] = [];
-  const read = readTextFile(path.resolve(input.cwd, input.report));
+  const reportFile = resolveContainedCandidatePath(input.cwd, input.report);
+  const read = reportFile !== null ? readTextFile(reportFile) : { ok: false as const };
   const coverage = read.ok ? readCandidateCoverage(read.text) : null;
   const selected = selectCandidateReview(input);
+  if (reportFile === null) reasons.push("uncontained or forbidden candidate report path");
   if (coverage === null) reasons.push("missing or invalid review coverage");
   if (selected.scope !== "candidate") reasons.push(...selected.reasons);
   if (coverage !== null) {
+    const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
     if (
       coverage.run !== input.run ||
       coverage.attempt !== input.attempt ||
@@ -166,7 +171,9 @@ export function validateCandidateCoverage(input: CandidateReviewInput & { report
       coverage.partial ||
       coverage.scope !== "candidate" ||
       !coverage.observational ||
-      path.resolve(input.cwd, input.report) !== path.resolve(input.cwd, input.destinationReport)
+      reportFile === null ||
+      destFile === null ||
+      reportFile !== destFile
     ) {
       reasons.push("coverage identity or revision does not match the candidate invocation");
     }
@@ -203,14 +210,14 @@ export function validateCandidateCoverage(input: CandidateReviewInput & { report
         );
     }
     for (const gap of coverage.unresolved) {
-      if (
-        !gap.gap.trim() ||
-        !union.some((item) => item.task === gap.task) ||
-        !read.ok ||
-        !read.text.includes(gap.gap)
-      )
+      if (!gap.gap.trim() || !union.some((item) => item.task === gap.task))
         reasons.push(`unresolved coverage gap missing or unsupported for task ${gap.task}`);
     }
+    if (!read.ok) {
+      reasons.push("candidate report is unreadable");
+    } else {
+      reasons.push(...candidateUnresolvedGapProblems(read.text, coverage.unresolved));
+    }
     for (const gap of selected.unresolved) {
       if (
         !coverage.fresh.some((item) => item.task === gap.task) &&
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e5c4954e4..3e06c16fe 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -437,3 +437,5 @@
 {"schema":3,"ts":1798351785337,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798351785337}
 {"schema":3,"ts":1798352404255,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798352404255}
 {"schema":3,"ts":1798353730227,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798353730227}
+{"schema":3,"ts":1798356753249,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":35,"lastConfirmed":1798356753249}
+{"schema":3,"ts":1798356914197,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798356914197}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 263086c6b..17c2b216d 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -43,7 +43,7 @@ import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
-import { RED_PROVEN, doneTasks, planTakeovers, redEntries, redKey, testBlock, testSpan, } from "./tests.js";
+import { RED_PROVEN, doneTasks, isGitObjectSha, planTakeovers, redEntries, redKey, testBlock, testSpan, } from "./tests.js";
 /** Exit code: the artifact to clamp is missing, unreadable, or could not be replaced. */
 export const EXIT_ARTIFACT = 4;
 function isUntrustedFenceHeader(lines, index) {
@@ -190,6 +190,146 @@ function writeCandidateSection(file, text, heading, value) {
     }
     writeCandidateText(file, `${cleaned.trimEnd()}\n\n${block}\n`);
 }
+const FORBIDDEN_CANDIDATE_PATH_RE = /(?:^|\/)(?:\.env(?:\.|$)|bkit-cloud\.md$)|^\.git(?:\/|$)/;
+/**
+ * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
+ * and no secret files (`.bkit/.env`, `bkit-cloud.md`, `.git/**`). Returns null on any violation.
+ */
+export function resolveContainedCandidatePath(cwd, target) {
+    if (!target || target.includes("\0"))
+        return null;
+    let realRoot;
+    try {
+        realRoot = fs.realpathSync(cwd);
+    }
+    catch {
+        return null;
+    }
+    let candidate;
+    if (path.isAbsolute(target)) {
+        const relFromReal = path.relative(realRoot, target);
+        const relFromCwd = path.relative(path.resolve(cwd), target);
+        if (relFromReal &&
+            relFromReal !== ".." &&
+            !relFromReal.startsWith(`..${path.sep}`) &&
+            !path.isAbsolute(relFromReal)) {
+            candidate = path.resolve(realRoot, relFromReal);
+        }
+        else if (relFromCwd &&
+            relFromCwd !== ".." &&
+            !relFromCwd.startsWith(`..${path.sep}`) &&
+            !path.isAbsolute(relFromCwd)) {
+            candidate = path.resolve(realRoot, relFromCwd);
+        }
+        else {
+            return null;
+        }
+    }
+    else {
+        candidate = path.resolve(realRoot, target);
+    }
+    const rel = path.relative(realRoot, candidate);
+    if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+        return null;
+    const relPosix = rel.split(path.sep).join("/");
+    if (FORBIDDEN_CANDIDATE_PATH_RE.test(relPosix))
+        return null;
+    let cur = realRoot;
+    let deepestExisting = realRoot;
+    for (const part of rel.split(path.sep)) {
+        cur = path.join(cur, part);
+        try {
+            const st = fs.lstatSync(cur);
+            if (st.isSymbolicLink())
+                return null;
+            deepestExisting = cur;
+        }
+        catch (err) {
+            if (err.code === "ENOENT")
+                break;
+            return null;
+        }
+    }
+    try {
+        const realExisting = fs.realpathSync(deepestExisting);
+        const realRel = path.relative(realRoot, realExisting);
+        if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+            return null;
+        }
+    }
+    catch {
+        return null;
+    }
+    return candidate;
+}
+function requireContainedCandidatePath(cwd, target, label) {
+    const resolved = resolveContainedCandidatePath(cwd, target);
+    if (resolved === null) {
+        throw new CommandError(EXIT.USAGE, `${label} path '${target}' must stay inside the checkout without symlinks or secret files`);
+    }
+    return resolved;
+}
+function candidateIdentifiedGaps(text) {
+    const sections = candidateHeadingSections(text, "Identified Gaps Log");
+    if (sections.length !== 1)
+        return null;
+    const lines = text.split(/\r?\n/);
+    const section = sections[0];
+    const body = lines
+        .slice(section.start + 1, section.end)
+        .map((line) => line.trim())
+        .filter(Boolean);
+    if (body.length === 0)
+        return [];
+    if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]))
+        return [];
+    return body;
+}
+function candidateHeaderFailures(text) {
+    const header = text.split("<!-- verdict:end -->")[0] ?? "";
+    const match = /^Failures:\s*(\d+)\s*$/m.exec(header);
+    return match ? Number(match[1]) : null;
+}
+function gapMatchesLine(line, gap) {
+    const trimmed = gap.trim();
+    return line === trimmed || line.replace(/^[-*]\s+/, "") === trimmed;
+}
+/** Cross-check `unresolved` entries against `## Identified Gaps Log` and header/status `Failures`. */
+export function candidateUnresolvedGapProblems(text, unresolved, statusFailures) {
+    const problems = [];
+    const logged = candidateIdentifiedGaps(text);
+    if (logged === null) {
+        problems.push("missing or duplicate Identified Gaps Log section");
+    }
+    else {
+        const remaining = [...logged];
+        for (const entry of unresolved) {
+            const trimmed = entry.gap.trim();
+            if (!trimmed) {
+                problems.push(`unresolved coverage gap missing or empty for task ${entry.task}`);
+                continue;
+            }
+            const idx = remaining.findIndex((line) => gapMatchesLine(line, trimmed));
+            if (idx === -1) {
+                problems.push(`unresolved coverage gap absent from Identified Gaps Log for task ${entry.task}`);
+            }
+            else {
+                remaining.splice(idx, 1);
+            }
+        }
+        if (remaining.length > 0) {
+            problems.push("Identified Gaps Log contains gaps omitted from unresolved coverage");
+        }
+    }
+    const headerFailures = candidateHeaderFailures(text);
+    if (headerFailures === null || headerFailures !== unresolved.length) {
+        problems.push("unresolved coverage gaps contradict report Failures count");
+    }
+    if (statusFailures !== undefined && statusFailures !== unresolved.length) {
+        problems.push("unresolved coverage gaps contradict recorded status Failures count");
+    }
+    return problems;
+}
 function candidateFullIdentity(value) {
     if (!candidateRecord(value))
         return false;
@@ -210,7 +350,10 @@ function candidateFullIdentity(value) {
         if (typeof value[field] !== "string" || !value[field])
             return false;
     }
-    return (typeof value.run === "number" &&
+    return (isGitObjectSha(value.planRevision) &&
+        isGitObjectSha(value.reviewedRevision) &&
+        isGitObjectSha(value.currentRevision) &&
+        typeof value.run === "number" &&
         Number.isSafeInteger(value.run) &&
         value.run > 0 &&
         typeof value.attempt === "number" &&
@@ -227,6 +370,12 @@ function candidateFullIdentity(value) {
 export function persistCandidateFullReview(input, log) {
     if (!candidateFullIdentity(input))
         throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
+    requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
+    const sourceFile = requireContainedCandidatePath(input.cwd, input.sourceReport, "pending full review source report");
+    const artifact = requireContainedCandidatePath(input.cwd, input.artifact, "pending full review artifact");
+    requireContainedCandidatePath(input.cwd, input.destinationReport, "pending full review destination report");
+    requireContainedCandidatePath(input.cwd, input.diff, "pending full review diff");
+    requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
     for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
         if (pending.input !== null &&
             (pending.input.run !== input.run ||
@@ -246,11 +395,9 @@ export function persistCandidateFullReview(input, log) {
             Array.isArray(row.artifacts) &&
             row.artifacts.includes(input.sourceReport)))
         throw new CommandError(EXIT.USAGE, "pending full review lacks active-run source evidence");
-    const sourceFile = path.resolve(input.cwd, input.sourceReport);
     const source = readTextFile(sourceFile);
     if (!source.ok)
         throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
-    const artifact = path.resolve(input.cwd, input.artifact);
     const context = readTextFile(artifact);
     const obligation = {
         ...input,
@@ -263,8 +410,8 @@ export function persistCandidateFullReview(input, log) {
 }
 /** Only reports already named by the active run may supply a pending-review handover. */
 export function pendingCandidateFullReviews(cwd, status) {
-    const file = path.resolve(cwd, status);
-    if (!fs.existsSync(file))
+    const file = resolveContainedCandidatePath(cwd, status);
+    if (file === null || !fs.existsSync(file))
         return [];
     const runs = readRuns(file);
     const active = lastRun(runs, "build");
@@ -281,13 +428,17 @@ export function pendingCandidateFullReviews(cwd, status) {
         if (seen.has(sourceReport))
             continue;
         seen.add(sourceReport);
-        const source = readTextFile(path.resolve(cwd, sourceReport));
+        const sourceFile = resolveContainedCandidatePath(cwd, sourceReport);
+        if (sourceFile === null)
+            continue;
+        const source = readTextFile(sourceFile);
         if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover"))
             continue;
         const handover = candidateSection(source.text, "Full Review Handover");
         const link = candidateRecord(handover) ? handover : {};
         const artifact = typeof link.artifact === "string" ? link.artifact : sourceReport;
-        const context = readTextFile(path.resolve(cwd, artifact));
+        const artifactFile = resolveContainedCandidatePath(cwd, artifact);
+        const context = artifactFile !== null ? readTextFile(artifactFile) : { ok: false };
         const contextIdentity = context.ok
             ? candidateSection(context.text, "Pending Full Review")
             : null;
@@ -310,11 +461,18 @@ export function pendingCandidateFullReviews(cwd, status) {
         const conflicting = candidateFullIdentity(handover) &&
             candidateFullIdentity(contextIdentity) &&
             identityFields.some((field) => handover[field] !== contextIdentity[field]);
-        const input = !conflicting &&
+        const valueStatusFile = candidateFullIdentity(value)
+            ? resolveContainedCandidatePath(cwd, value.status)
+            : null;
+        const valueSourceFile = candidateFullIdentity(value)
+            ? resolveContainedCandidatePath(cwd, value.sourceReport)
+            : null;
+        const input = artifactFile !== null &&
+            !conflicting &&
             candidateFullIdentity(value) &&
             value.artifact === artifact &&
-            path.resolve(cwd, value.status) === file &&
-            path.resolve(cwd, value.sourceReport) === path.resolve(cwd, sourceReport) &&
+            valueStatusFile === file &&
+            valueSourceFile === sourceFile &&
             value.run === runs.filter((run) => run.workflow === "build").length &&
             value.run === link.run
             ? { ...value, cwd }
@@ -330,6 +488,12 @@ export function pendingCandidateFullReviews(cwd, status) {
     return pending;
 }
 export function candidateFullCompletionProblem(cwd, pending, report, step, group, attempt) {
+    const reportFile = resolveContainedCandidatePath(cwd, report);
+    const artifactFile = resolveContainedCandidatePath(cwd, pending.artifact);
+    const sourceFile = resolveContainedCandidatePath(cwd, pending.sourceReport);
+    if (reportFile === null || artifactFile === null || sourceFile === null) {
+        return "pending full review path escapes the checkout or uses a symlink";
+    }
     const input = pending.input;
     const head = git(cwd, ["rev-parse", "HEAD"]);
     if (input === null) {
@@ -339,9 +503,9 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
             (pending.mode === "group" &&
                 ((pending.group !== null && group !== pending.group) || targetGroup === undefined)))
             return "pending full review provenance is uncertain; restart full review within the existing allowance";
-        const read = readTextFile(path.resolve(cwd, report));
+        const read = readTextFile(reportFile);
         const coverage = read.ok ? readCandidateCoverage(read.text) : null;
-        if (head === null ||
+        if (!isGitObjectSha(head) ||
             coverage === null ||
             coverage.scope !== "full" ||
             coverage.observational ||
@@ -353,7 +517,6 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
         const plan = git(cwd, ["show", `${head}:${coverage.plan}`]);
         const parsed = parsePlanBlocks(plan ?? "");
         const tasks = parsed.tasks.filter((task) => pending.mode === "holistic" || task.group === targetGroup);
-        const resolvedReport = path.resolve(cwd, report);
         if (plan === null ||
             parsed.errors.length ||
             !tasks.length ||
@@ -362,18 +525,21 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
             tasks.some((task) => !coverage.fresh.some((item) => item.task === task.task &&
                 item.revision === head &&
                 item.source !== undefined &&
-                path.resolve(cwd, item.source) === resolvedReport)))
+                resolveContainedCandidatePath(cwd, item.source) === reportFile)))
             return "pending full review is missing complete fresh coverage";
         return null;
     }
+    const destinationFile = resolveContainedCandidatePath(cwd, input.destinationReport);
     if (step !== (input.mode === "group" ? "build-plan-verify" : "build-plan-verify-holistic") ||
         (input.mode === "group" && group !== input.group) ||
         attempt !== input.attempt ||
-        path.resolve(cwd, report) !== path.resolve(cwd, input.destinationReport))
+        destinationFile === null ||
+        reportFile !== destinationFile)
         return "pending full review requires its matching step, attempt and destination report";
-    const read = readTextFile(path.resolve(cwd, report));
+    const read = readTextFile(reportFile);
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
-    const revisionMatchesHead = head !== null &&
+    const revisionMatchesHead = isGitObjectSha(head) &&
+        isGitObjectSha(input.currentRevision) &&
         (head === input.currentRevision ||
             git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
     if (!revisionMatchesHead ||
@@ -407,11 +573,18 @@ export function candidateFullCompletionProblem(cwd, pending, report, step, group
 /** Clear the obligation only after its matching full report has completed the normal step checks. */
 export function clearCandidateFullReview(cwd, pending) {
     const sections = [
-        [pending.artifact, "Pending Full Review"],
-        [pending.sourceReport, "Full Review Handover"],
+        [
+            pending.artifact,
+            requireContainedCandidatePath(cwd, pending.artifact, "pending full review artifact"),
+            "Pending Full Review",
+        ],
+        [
+            pending.sourceReport,
+            requireContainedCandidatePath(cwd, pending.sourceReport, "pending full review source report"),
+            "Full Review Handover",
+        ],
     ];
-    for (const [file, heading] of sections) {
-        const absolute = path.resolve(cwd, file);
+    for (const [file, absolute, heading] of sections) {
         const read = readTextFile(absolute);
         if (!read.ok && file === pending.artifact && !fs.existsSync(absolute))
             continue;
@@ -450,8 +623,11 @@ export function readCandidateCoverage(text) {
         !value.invocation ||
         typeof value.plan !== "string" ||
         typeof value.planRevision !== "string" ||
+        !isGitObjectSha(value.planRevision) ||
         typeof value.reviewedRevision !== "string" ||
+        !isGitObjectSha(value.reviewedRevision) ||
         typeof value.currentRevision !== "string" ||
+        !isGitObjectSha(value.currentRevision) ||
         (value.scope !== "full" && value.scope !== "candidate") ||
         typeof value.observational !== "boolean" ||
         (value.partial !== undefined && typeof value.partial !== "boolean") ||
@@ -488,7 +664,10 @@ export function readCandidateCoverage(text) {
     };
 }
 function candidateStatus(input) {
-    const read = readTextFile(path.resolve(input.cwd, input.status));
+    const file = resolveContainedCandidatePath(input.cwd, input.status);
+    if (file === null)
+        return null;
+    const read = readTextFile(file);
     if (!read.ok)
         return null;
     const rows = [];
@@ -580,7 +759,10 @@ function candidateAdditionBacked(input, task, rows) {
             continue;
         if (!rows.some((entry) => entry.type === "decision-counts" && entry.file === row.file))
             continue;
-        const decision = readTextFile(path.resolve(input.cwd, row.file));
+        const decisionFile = resolveContainedCandidatePath(input.cwd, row.file);
+        if (decisionFile === null)
+            continue;
+        const decision = readTextFile(decisionFile);
         if (!decision.ok || !new RegExp(`^Fix task: ${task.task}$`, "m").test(decision.text))
             continue;
         const question = decision.text.match(new RegExp(`\\*\\*Q${row.q}[^\\n]*`))?.[0];
@@ -600,31 +782,56 @@ function candidateAdditionBacked(input, task, rows) {
 /** Fixture-only selection. No production command dispatches a candidate review. */
 export function selectCandidateReview(input, log) {
     const reasons = [];
-    const pendingFull = pendingCandidateFullReviews(input.cwd, input.status);
+    const statusFile = resolveContainedCandidatePath(input.cwd, input.status);
+    const sourceFile = resolveContainedCandidatePath(input.cwd, input.sourceReport);
+    const artifactFile = resolveContainedCandidatePath(input.cwd, input.artifact);
+    const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
+    const diffFile = resolveContainedCandidatePath(input.cwd, input.diff);
+    const planFile = resolveContainedCandidatePath(input.cwd, input.plan);
+    if (statusFile === null ||
+        sourceFile === null ||
+        artifactFile === null ||
+        destFile === null ||
+        diffFile === null ||
+        planFile === null) {
+        reasons.push("uncontained or forbidden candidate path");
+    }
+    const validRevisions = isGitObjectSha(input.planRevision) &&
+        isGitObjectSha(input.reviewedRevision) &&
+        isGitObjectSha(input.currentRevision);
+    if (!validRevisions)
+        reasons.push("invalid non-SHA revision");
+    const pendingFull = statusFile !== null ? pendingCandidateFullReviews(input.cwd, input.status) : [];
     if (pendingFull.length)
         reasons.push("pending mandatory full review must complete before selection");
     const sources = new Set([input.status, input.sourceReport]);
     const rows = candidateStatus(input);
-    const source = readTextFile(path.resolve(input.cwd, input.sourceReport));
+    const source = sourceFile !== null ? readTextFile(sourceFile) : { ok: false };
     const baseline = source.ok ? readCandidateCoverage(source.text) : null;
-    const original = git(input.cwd, ["show", `${input.planRevision}:${input.plan}`]);
-    const current = git(input.cwd, ["show", `${input.currentRevision}:${input.plan}`]);
+    const original = validRevisions
+        ? git(input.cwd, ["show", `${input.planRevision}:${input.plan}`])
+        : null;
+    const current = validRevisions
+        ? git(input.cwd, ["show", `${input.currentRevision}:${input.plan}`])
+        : null;
     const parsed = parsePlanBlocks(current ?? "");
     const originalTasks = parsePlanBlocks(original ?? "").tasks;
-    const changed = git(input.cwd, [
-        "diff",
-        "--name-only",
-        "--no-renames",
-        `${input.reviewedRevision}...${input.currentRevision}`,
-    ]);
-    const completeDiff = git(input.cwd, [
-        "diff",
-        "--binary",
-        `${input.reviewedRevision}...${input.currentRevision}`,
-    ]);
-    const expansionPaths = (git(input.cwd, ["ls-tree", "-r", "--name-only", input.currentRevision]) ?? "")
-        .split("\n")
-        .filter(Boolean);
+    const changed = validRevisions
+        ? git(input.cwd, [
+            "diff",
+            "--name-only",
+            "--no-renames",
+            `${input.reviewedRevision}...${input.currentRevision}`,
+        ])
+        : null;
+    const completeDiff = validRevisions
+        ? git(input.cwd, ["diff", "--binary", `${input.reviewedRevision}...${input.currentRevision}`])
+        : null;
+    const expansionPaths = validRevisions
+        ? (git(input.cwd, ["ls-tree", "-r", "--name-only", input.currentRevision]) ?? "")
+            .split("\n")
+            .filter(Boolean)
+        : [];
     if (input.requestedScope === "full")
         reasons.push("production full scope requested");
     if (input.mode === "holistic")
@@ -639,27 +846,31 @@ export function selectCandidateReview(input, log) {
         !originalTasks.length ||
         new Set(originalTasks.map((task) => task.task)).size !== originalTasks.length)
         reasons.push("missing or invalid plan revision evidence");
-    if (git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
-        input.planRevision)
+    if (validRevisions &&
+        git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
+            input.planRevision)
         reasons.push("plan revision is not an ancestor of reviewed history");
-    if (git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
-        input.reviewedRevision)
+    if (validRevisions &&
+        git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
+            input.reviewedRevision)
         reasons.push("reviewed revision is not an ancestor of current history");
-    const commits = git(input.cwd, [
-        "rev-list",
-        "--reverse",
-        `${input.reviewedRevision}..${input.currentRevision}`,
-    ]);
-    const planCommits = git(input.cwd, [
-        "rev-list",
-        "--reverse",
-        `${input.planRevision}..${input.currentRevision}`,
-    ]);
-    const merges = git(input.cwd, [
-        "rev-list",
-        "--min-parents=2",
-        `${input.planRevision}..${input.currentRevision}`,
-    ]);
+    const commits = validRevisions
+        ? git(input.cwd, [
+            "rev-list",
+            "--reverse",
+            `${input.reviewedRevision}..${input.currentRevision}`,
+        ])
+        : null;
+    const planCommits = validRevisions
+        ? git(input.cwd, ["rev-list", "--reverse", `${input.planRevision}..${input.currentRevision}`])
+        : null;
+    const merges = validRevisions
+        ? git(input.cwd, [
+            "rev-list",
+            "--min-parents=2",
+            `${input.planRevision}..${input.currentRevision}`,
+        ])
+        : null;
     if (commits === null || planCommits === null || merges === null || merges.trim())
         reasons.push("merged or unavailable comparison history");
     if (baseline !== null) {
@@ -687,16 +898,23 @@ export function selectCandidateReview(input, log) {
                 !candidateMatrixRows(original ?? "", task.task).length)) {
             reasons.push("incomplete, stale or wrong-revision baseline coverage");
         }
-        if (!rows?.some((row) => row.type === "step-done" &&
+        const matchingSourceRow = rows?.find((row) => row.type === "step-done" &&
             row.status === "DONE" &&
             row.step === "build-plan-verify" &&
             row.group === input.group &&
             row.parentSha === input.reviewedRevision &&
             row.attempt === baseline.attempt &&
             Array.isArray(row.artifacts) &&
-            row.artifacts.includes(input.sourceReport))) {
+            row.artifacts.includes(input.sourceReport));
+        if (matchingSourceRow === undefined) {
             reasons.push("source report lacks matching active-run completion evidence");
         }
+        const statusFailures = matchingSourceRow !== undefined && typeof matchingSourceRow.failures === "number"
+            ? matchingSourceRow.failures
+            : undefined;
+        if (source.ok) {
+            reasons.push(...candidateUnresolvedGapProblems(source.text, baseline.unresolved, statusFailures));
+        }
     }
     const hasVerifiedSourceRow = rows?.some((row) => row.type === "step-done" &&
         row.step === "build-plan-verify" &&
@@ -707,13 +925,15 @@ export function selectCandidateReview(input, log) {
     const verifiedTasks = hasVerifiedSourceRow && source.ok
         ? candidateSourceVerifiedTasks(source.text)
         : new Set();
-    const planSnapshots = [
-        ...new Set([
-            ...(planCommits ?? "").split("\n").filter(Boolean),
-            input.reviewedRevision,
-            input.currentRevision,
-        ]),
-    ];
+    const planSnapshots = validRevisions
+        ? [
+            ...new Set([
+                ...(planCommits ?? "").split("\n").filter(Boolean),
+                input.reviewedRevision,
+                input.currentRevision,
+            ]),
+        ]
+        : [];
     for (const revision of planSnapshots) {
         const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
         const snapshot = parsePlanBlocks(text ?? "");
@@ -750,14 +970,16 @@ export function selectCandidateReview(input, log) {
             }
         }
     }
-    const diff = readTextFile(path.resolve(input.cwd, input.diff));
+    const diff = diffFile !== null ? readTextFile(diffFile) : { ok: false };
     if (!diff.ok || diff.text.includes(PARTIAL_MARK))
         reasons.push("missing or partial comparison diff");
-    const expectedDiff = git(input.cwd, [
-        "diff",
-        `${input.reviewedRevision}...${input.currentRevision}`,
-        ...excludeSpec(),
-    ]);
+    const expectedDiff = validRevisions
+        ? git(input.cwd, [
+            "diff",
+            `${input.reviewedRevision}...${input.currentRevision}`,
+            ...excludeSpec(),
+        ])
+        : null;
     if (diff.ok && expectedDiff !== null) {
         if (expectedDiff.trim()) {
             if (diff.text.trim() !== expectedDiff.trim())
@@ -768,7 +990,9 @@ export function selectCandidateReview(input, log) {
             const exactEmpty = `No changes in ${input.reviewedRevision}...${input.currentRevision} ${suffix}`;
             const headEmpty = `No changes in ${input.reviewedRevision}...HEAD ${suffix}`;
             const actual = diff.text.trim();
-            const matchesHeadEmpty = actual === headEmpty && git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
+            const matchesHeadEmpty = actual === headEmpty &&
+                validRevisions &&
+                git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
             if (actual !== exactEmpty && !matchesHeadEmpty)
                 reasons.push("comparison artifact does not cover the complete current range");
         }
@@ -851,17 +1075,30 @@ export function selectCandidateReview(input, log) {
         expansionPaths,
     };
     const evidence = [...sources].map((file) => {
-        const read = readTextFile(path.resolve(input.cwd, file));
+        const resolved = resolveContainedCandidatePath(input.cwd, file);
+        const read = resolved !== null ? readTextFile(resolved) : { ok: false };
         return `### ${file}\n\n${read.ok ? read.text : "Evidence unavailable."}`;
     });
-    const artifact = path.resolve(input.cwd, input.artifact);
-    fs.mkdirSync(path.dirname(artifact), { recursive: true });
-    const payload = `${evidence.join("\n\n")}\n\n## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}\n`;
-    if (!pendingFull.length)
-        fs.writeFileSync(artifact, Buffer.concat([
-            Buffer.from(`# Selected context\n\n${JSON.stringify({ ...input, cwd: undefined, ...result }, null, 2)}\n\n`),
+    const headerMetadata = {
+        ...input,
+        cwd: undefined,
+        ...result,
+        unresolved: undefined,
+        expansionPaths: undefined,
+    };
+    const payload = [
+        `## Unresolved gaps\n\n${JSON.stringify(unresolved, null, 2)}`,
+        `## Expansion paths\n\n${JSON.stringify(expansionPaths, null, 2)}`,
+        ...evidence,
+        `## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}`,
+    ].join("\n\n") + "\n";
+    if (!pendingFull.length && artifactFile !== null) {
+        fs.mkdirSync(path.dirname(artifactFile), { recursive: true });
+        fs.writeFileSync(artifactFile, Buffer.concat([
+            Buffer.from(`# Selected context\n\n${JSON.stringify(headerMetadata, null, 2)}\n\n`),
             fenced(Buffer.from(payload)),
         ]));
+    }
     if (reasons.length)
         log?.(`full review required: ${result.reasons.join("; ")}`);
     return result;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 9bfa87530..c92b2e2ca 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -38,18 +38,22 @@ import { codeSpan, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks, PlanTickTasksError, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
-import { candidateCompletionProblem, candidateFullCompletionProblem, clearCandidateFullReview, pendingCandidateFullReviews, readCandidateCoverage, selectCandidateReview, } from "./context.js";
+import { candidateCompletionProblem, candidateFullCompletionProblem, candidateUnresolvedGapProblems, clearCandidateFullReview, pendingCandidateFullReviews, readCandidateCoverage, resolveContainedCandidatePath, selectCandidateReview, } from "./context.js";
 /** Validate disabled observations without producing production evidence or task ticks. */
 export function validateCandidateCoverage(input) {
     const reasons = [];
-    const read = readTextFile(path.resolve(input.cwd, input.report));
+    const reportFile = resolveContainedCandidatePath(input.cwd, input.report);
+    const read = reportFile !== null ? readTextFile(reportFile) : { ok: false };
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
     const selected = selectCandidateReview(input);
+    if (reportFile === null)
+        reasons.push("uncontained or forbidden candidate report path");
     if (coverage === null)
         reasons.push("missing or invalid review coverage");
     if (selected.scope !== "candidate")
         reasons.push(...selected.reasons);
     if (coverage !== null) {
+        const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
         if (coverage.run !== input.run ||
             coverage.attempt !== input.attempt ||
             coverage.invocation !== input.invocation ||
@@ -60,7 +64,9 @@ export function validateCandidateCoverage(input) {
             coverage.partial ||
             coverage.scope !== "candidate" ||
             !coverage.observational ||
-            path.resolve(input.cwd, input.report) !== path.resolve(input.cwd, input.destinationReport)) {
+            reportFile === null ||
+            destFile === null ||
+            reportFile !== destFile) {
             reasons.push("coverage identity or revision does not match the candidate invocation");
         }
         const union = [...coverage.fresh, ...coverage.retained];
@@ -85,12 +91,15 @@ export function validateCandidateCoverage(input) {
                 reasons.push(`retained coverage revision, source or applicability missing for task ${item.task}`);
         }
         for (const gap of coverage.unresolved) {
-            if (!gap.gap.trim() ||
-                !union.some((item) => item.task === gap.task) ||
-                !read.ok ||
-                !read.text.includes(gap.gap))
+            if (!gap.gap.trim() || !union.some((item) => item.task === gap.task))
                 reasons.push(`unresolved coverage gap missing or unsupported for task ${gap.task}`);
         }
+        if (!read.ok) {
+            reasons.push("candidate report is unreadable");
+        }
+        else {
+            reasons.push(...candidateUnresolvedGapProblems(read.text, coverage.unresolved));
+        }
         for (const gap of selected.unresolved) {
             if (!coverage.fresh.some((item) => item.task === gap.task) &&
                 !coverage.unresolved.some((item) => item.task === gap.task && item.gap === gap.gap))
