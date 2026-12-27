diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index cf21e34ff..1a942e2af 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index eecd8eeac..3a33e2add 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -588,9 +588,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -598,14 +600,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index d137cf7c7..8a5168486 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -590,9 +590,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -600,14 +602,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 355b0fb02..3cce2f187 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -360,7 +360,7 @@ Recommend permanent skills and prune feature-specific skills before ship merges.
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `recommend` | workflow | **`--fid`** **`--month`** **`--artifact`** | Record promotion recommendations for unlisted skills before pruning. |
+| `recommend` | workflow | **`--fid`** **`--month`** `--artifact` | Record promotion recommendations for unlisted skills before pruning. |
 | `prune` | workflow | `--artifact` | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
 
 ### `status`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index d6457a961..3563c30a9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -360,7 +360,7 @@ Recommend permanent skills and prune feature-specific skills before ship merges.
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `recommend` | workflow | **`--fid`** **`--month`** **`--artifact`** | Record promotion recommendations for unlisted skills before pruning. |
+| `recommend` | workflow | **`--fid`** **`--month`** `--artifact` | Record promotion recommendations for unlisted skills before pruning. |
 | `prune` | workflow | `--artifact` | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
 
 ### `status`
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 67c9b1752..ec65fa772 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1249,7 +1249,7 @@ The following table describes the local discovery route and shared step mechanic
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
 | 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. Runs skills recommend, narrates keep recommendations, records prune --artifact outcomes, then refreshes ship-summary.md. |
+| 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
 | 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 40333a168..26416e309 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -46,10 +46,42 @@ it("Step 7 runs skills recommend before skills prune --artifact, records ship-pr
   expect(step).toContain(
     "**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.",
   );
-  const keys = [...source.matchAll(/steps finish[^\n]*--step=(ship-[a-z-]+)/g)].map((m) => m[1]!);
+  const keys = writtenStepKeys(fences(source).flatMap((fence) => fence.split("\n")));
   expect([...new Set(keys)].sort()).toEqual([...CANONICAL_SHIP_STEP_KEYS].sort());
 });
 
+it("reports current recommendations and reasons only on successful evaluation", () => {
+  const step = readShip()
+    .split(/## .*Step 7 —/)[1]!
+    .split(/^## /m)[0]!;
+  const recommend = step.slice(0, step.indexOf("skills prune"));
+  const command = fences(recommend).join("\n");
+  expect(command).toContain("skills recommend");
+  const narration = recommend
+    .split(/\n\s*\n/)
+    .filter((paragraph) => /\breasons?\b/i.test(paragraph));
+  expect(narration.length).toBeGreaterThan(0);
+  for (const paragraph of narration) {
+    expect(paragraph).toMatch(/\*\*If\*\*[^\n]*(?:exit[ =`]*0\b|success|succeed)/i);
+    expect(paragraph).toMatch(/skipped[^\n]*\bnull\b/i);
+    expect(paragraph).toMatch(/recommendations?/i);
+    expect(paragraph).toMatch(/\bskill\b/i);
+    expect(paragraph).toMatch(/\breason\b/i);
+  }
+  expect(recommend).toMatch(
+    /skipped[^\n]*(?:non-null|not null|no-registry)[^\n]*(?:warn|warning)[^\n]*continue/i,
+  );
+  expect(recommend).toMatch(
+    /skills recommend[^\n]*\|\|[^\n]*(?:warn|WARNING)|(?:non-zero|nonzero|fail(?:s|ure)?)[^\n]*(?:warn|warning)[^\n]*continue/i,
+  );
+  expect(recommend.replace(/```bash[\s\S]*?```/g, "")).not.toMatch(
+    /^\s*(?:Narrate|Report|Show)\b[^\n]*recommendations?[^\n]*reasons?/im,
+  );
+  const finish = step.slice(step.indexOf("steps finish"));
+  expect(finish).toMatch(/steps finish[^\n]*\|\| exit 1/);
+  expect(finish).toMatch(/workflows summary[^\n]*\|\|[^\n]*(?:warn|WARNING)/i);
+});
+
 describe("deferred sweep — disabled-test evidence", () => {
   const sweep = fs.readFileSync(
     path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-deferred-sweep.md"),
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 324c7d33c..cd1644f38 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1879,6 +1879,44 @@ describe("bkit context brief", () => {
     for (const invalid of paths.slice(2)) expect(section).not.toContain(invalid);
   });
 
+  it("accepts mixed bare and quoted dotted group paths while rejecting traversal", async () => {
+    const { dir, plan, logs } = setupWithTests("mixed-skill-paths");
+    const expected = [
+      ".agents/skills/bare.name/SKILL.md",
+      ".agents/skills/quoted.name/SKILL.md",
+      ".agents/skills/plain-skill/SKILL.md",
+    ];
+    const excluded = [
+      ".agents/skills/../skills/bare.name/SKILL.md",
+      ".agents/skills/../../outside/SKILL.md",
+      ".agents/skills/missing.name/SKILL.md",
+      ".agents/skills/bkit-build/SKILL.md",
+      "docs/SKILL.md",
+    ];
+    for (const rel of [...expected, excluded[3]!, excluded[4]!]) {
+      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
+      fs.writeFileSync(path.join(dir, rel), "# Skill\n");
+    }
+    const mapping = `${expected[0]} \`${expected[1]}\`, ${[expected[2], expected[0], ...excluded].join(" ")}`;
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2: ${mapping}\n- Group 1: None.\n`,
+    );
+    for (const extra of [[], ["--tests-only"]]) {
+      const result = await run(
+        ["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`, ...extra],
+        dir,
+      );
+      expect(result.code).toBe(0);
+      expect(result.json.skills).toEqual(expected);
+      const section = read(result.json.artifact)
+        .split("### Skills to read")[1]!
+        .split("## The work")[0]!;
+      expect(section.match(/^- `[^`]+`$/gm)).toEqual(expected.map((p) => `- \`${p}\``));
+      for (const invalid of excluded) expect(section).not.toContain(invalid);
+    }
+  });
+
   it("writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md", async () => {
     for (const mapping of ["- Group 2: None.", "- Group 1: None."]) {
       const { dir, plan, logs } = setupWithTests(`empty-skills-${mapping.includes("2")}`);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 59d3e1062..ebf0c3225 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1205,9 +1205,9 @@ export function parseGroupSkills(installLogText: string, top: string): Map<numbe
     const group = /^- Group (\d+):\s*(.*)$/.exec(line);
     if (!group) continue;
     const skills = groups.get(Number(group[1])) ?? [];
-    for (const match of group[2]!.matchAll(/`([^`]+)`/g)) {
-      const rel = match[1]!;
-      if (!/^\.agents\/skills\/(?!bkit-)[A-Za-z0-9_-]+\/SKILL\.md$/.test(rel)) continue;
+    for (const rel of group[2]!.split(/[\s,`]+/)) {
+      if (!/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(rel))
+        continue;
       const file = path.join(top, rel);
       if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
         skills.push(rel);
diff --git a/.bkit/core/engine/commands/workflow/skills.test.ts b/.bkit/core/engine/commands/workflow/skills.test.ts
index 931bcb29c..adea2dd2c 100644
--- a/.bkit/core/engine/commands/workflow/skills.test.ts
+++ b/.bkit/core/engine/commands/workflow/skills.test.ts
@@ -6,7 +6,14 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
-import { SKILLS_CLI, installedSkills, listedIn, priorBuildInstalls, skillsCommand } from "./skills";
+import {
+  SKILLS_CLI,
+  installedSkills,
+  listedIn,
+  priorBuildInstalls,
+  readSkillsInBuild,
+  skillsCommand,
+} from "./skills";
 
 it("ignores indented skill paths in historical install references", () => {
   expect([
@@ -122,15 +129,227 @@ function skillLog(cwd: string, fid: string, file: string, text: string) {
   fs.writeFileSync(target, text);
 }
 
+it("retains dotted skill rows from current install bullets and linked Markdown reads", async () => {
+  const cwd = checkout({
+    folders: [
+      "folder.name",
+      "slash.name",
+      "linked.name",
+      "indented.name",
+      "unrelated.name",
+      "bare.name",
+    ],
+  });
+  skillLog(
+    cwd,
+    "1111-earlier",
+    "build-install-skills.md",
+    [
+      "## Newly Installed",
+      "Installed `.agents/skills/folder.name/` for the feature.",
+      "- `.agents/skills/slash.name/` — `publisher/skills@slash.name`",
+      "- `.agents/skills/bare.name` — `publisher/skills@bare.name`",
+      "  - Reference: `.agents/skills/indented.name/`",
+      "## Other",
+      "- `.agents/skills/unrelated.name/` — `publisher/skills@unrelated.name`",
+    ].join("\n"),
+  );
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tasks-1-log.md",
+    "SKILL — read: `.agents/skills/linked.name/references/topic.md`\n",
+  );
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-verify-1-1.md",
+    "SKILL — read: `.agents/skills/unrelated.name/SKILL.md`\n",
+  );
+  skillLog(
+    cwd,
+    "1127-example",
+    "ship-prune-skills.md",
+    [
+      "# Pruned Skills",
+      "| Skill | Status | Recommendation | Reason |",
+      "| --- | --- | --- | --- |",
+      "| old.name | pruned | recommend permanent | read by earlier task |",
+    ].join("\n"),
+  );
+  expect([
+    ...priorBuildInstalls(
+      "## Newly Installed\n- `.agents/skills/slash.name/` — `publisher/skills@slash.name`\n",
+    ),
+  ]).toEqual(["slash.name"]);
+  const result = await skillReport(cwd, "recommend");
+  expect(result.code).toBe(0);
+  const row = (text: string, name: string) =>
+    text.split("\n").find((line) => line.startsWith(`| ${name} |`));
+  for (const name of ["slash.name", "linked.name"])
+    expect(row(result.text, name)).toContain("recommend permanent");
+  for (const name of ["folder.name", "bare.name", "indented.name", "unrelated.name"])
+    expect(row(result.text, name)).toContain("don't promote");
+  expect(result.text).toContain(
+    "| old.name | pruned | recommend permanent | read by earlier task |",
+  );
+  expect(called()).toEqual([]);
+  const pruned = await skillReport(cwd, "prune");
+  expect(pruned.code).toBe(0);
+  expect(pruned.text).toContain(
+    "| old.name | pruned | recommend permanent | read by earlier task |",
+  );
+  expect(pruned.text).toMatch(/\| linked\.name \| pruned \| recommend permanent \|/);
+  const resumed = await skillReport(cwd, "recommend");
+  expect(resumed.code).toBe(0);
+  expect(resumed.text).toBe(pruned.text);
+});
+
+it("returns structured recommendations without an artifact and skips a missing registry", async () => {
+  const cwd = checkout({ folders: ["unused", "bkit-build"] });
+  const out: string[] = [];
+  const err: string[] = [];
+  const code = await runCommand(
+    ["skills", "recommend", "--fid=1127-example", "--month=202612", "--json"],
+    [skillsCommand],
+    {
+      classicVerbs: new Set(),
+      cwd,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    },
+  );
+  expect(code).toBe(0);
+  expect(JSON.parse(out.join(""))).toEqual({
+    recommendations: [
+      expect.objectContaining({
+        skill: "unused",
+        recommendation: "don't promote",
+        priorBuilds: [],
+        readLogs: [],
+        reason: expect.any(String),
+      }),
+    ],
+    skipped: null,
+  });
+  expect(fs.existsSync(path.join(cwd, "docs"))).toBe(false);
+  expect(fs.readFileSync(path.join(cwd, ".agents/skills.md"), "utf-8")).toBe("# Skills\n");
+  expect(fs.existsSync(path.join(cwd, ".agents/skills/unused"))).toBe(true);
+  const missing = checkout({ folders: ["unused"], registry: null });
+  for (const scenario of [
+    { flags: [], files: [".agents"] },
+    { flags: ["--artifact=ship-prune-skills.md"], files: [".agents", "ship-prune-skills.md"] },
+  ]) {
+    out.length = 0;
+    err.length = 0;
+    const result = await runCommand(
+      ["skills", "recommend", "--fid=1127-example", "--month=202612", ...scenario.flags, "--json"],
+      [skillsCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: missing,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      },
+    );
+    expect(result).toBe(0);
+    expect(JSON.parse(out.join(""))).toEqual({ recommendations: [], skipped: "no-registry" });
+    expect(err.join("")).toContain(
+      "WARNING .agents/skills.md missing — skill prune skipped, nothing uninstalled",
+    );
+    expect(fs.readdirSync(missing).sort()).toEqual(scenario.files);
+    expect(fs.existsSync(path.join(missing, ".agents/skills.md"))).toBe(false);
+    expect(fs.existsSync(path.join(missing, ".agents/skills/unused"))).toBe(true);
+  }
+  expect(fs.readFileSync(path.join(missing, "ship-prune-skills.md"), "utf-8").trim()).toBe(
+    "Skipped: .agents/skills.md missing — skill prune skipped.",
+  );
+  expect(called()).toEqual([]);
+});
+
+it("reports both prior build identifiers from current install bullets and current log filenames on resume", async () => {
+  const cwd = checkout({ folders: ["both-evidence", "unrelated"] });
+  for (const fid of ["1113-second", "1111-first"])
+    skillLog(
+      cwd,
+      fid,
+      "build-install-skills.md",
+      "## Newly Installed\n- `.agents/skills/both-evidence/` — `owner/repo@both-evidence`\n- `.agents/skills/both-evidence/` — `owner/repo@both-evidence`\n",
+    );
+  for (const file of ["build-plan-tasks-2-log.md", "build-plan-tests-1-log.md"])
+    skillLog(
+      cwd,
+      "1127-example",
+      file,
+      "SKILL — read: `.agents/skills/both-evidence/SKILL.md`\n".repeat(2),
+    );
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-verify-1-1.md",
+    "SKILL — read: `.agents/skills/unrelated/SKILL.md`\n",
+  );
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-install-skills.md",
+    "## Newly Installed\n- `.agents/skills/unrelated/` — `owner/repo@unrelated`\n",
+  );
+  skillLog(
+    cwd,
+    "1111-first",
+    "build-plan-tasks-1-log.md",
+    "SKILL — read: `.agents/skills/unrelated/SKILL.md`\n",
+  );
+  const first = await skillReport(cwd, "recommend");
+  expect(first.code).toBe(0);
+  const reason =
+    "installed in earlier build(s) 1111-first, 1113-second and read in this build (build-plan-tasks-2-log.md, build-plan-tests-1-log.md)";
+  expect(first.json).toMatchObject({
+    skipped: null,
+    recommendations: [
+      expect.objectContaining({
+        skill: "both-evidence",
+        recommendation: "recommend permanent",
+        priorBuilds: ["1111-first", "1113-second"],
+        readLogs: ["build-plan-tasks-2-log.md", "build-plan-tests-1-log.md"],
+        reason,
+      }),
+      expect.objectContaining({
+        skill: "unrelated",
+        recommendation: "don't promote",
+        priorBuilds: [],
+        readLogs: [],
+      }),
+    ],
+  });
+  expect(first.text).toContain(reason);
+  expect(first.text).not.toContain("build-plan-verify-1-1.md");
+  expect((await skillReport(cwd, "recommend")).text).toBe(first.text);
+  expect(called()).toEqual([]);
+  const pruned = await skillReport(cwd, "prune");
+  expect(pruned.code).toBe(0);
+  expect(pruned.text).toContain(`| both-evidence | pruned | recommend permanent | ${reason} |`);
+  const resumed = await skillReport(cwd, "recommend");
+  expect(resumed.code).toBe(0);
+  expect(resumed.text).toBe(pruned.text);
+  expect((await skillReport(cwd, "prune")).text).toBe(pruned.text);
+});
+
 it("recommends permanent when an earlier feature build-install-skills.md installed the skill", async () => {
-  const shapes = [
-    "- `.agents/skills/keep-me/` — `owner/repo@keep-me`",
+  const pinned = "- `.agents/skills/keep-me/` — `owner/repo@keep-me`";
+  const older = [
     "- `keep-me` — `owner/repo@Hook Development`",
     "| `keep-me` | `owner/repo@keep-me` |",
     "keep-me — `owner/repo@keep-me`",
+    "owner/repo@keep-me",
     "Installed `.agents/skills/keep-me/` for the feature.",
+    "- `.agents/skills/keep-me` — `owner/repo@keep-me`",
   ];
-  for (const shape of shapes) {
+  const permanent = /keep-me[^\n]*recommend permanent[^\n]*earlier build/;
+  const dropped = /keep-me[^\n]*don't promote/;
+  for (const [shape, expected] of [
+    [pinned, permanent],
+    ...older.map((o) => [o, dropped] as const),
+  ] as const) {
     const cwd = checkout({ folders: ["keep-me", "ignore-me"] });
     skillLog(
       cwd,
@@ -140,13 +359,45 @@ it("recommends permanent when an earlier feature build-install-skills.md install
     );
     const r = await skillReport(cwd, "recommend");
     expect(r.code).toBe(0);
-    expect(r.text).toMatch(/keep-me[^\n]*recommend permanent/);
+    expect(r.text).toMatch(expected);
     expect(r.text).toMatch(/ignore-me[^\n]*don't promote/);
-    expect(r.text).toMatch(/earlier|prior|previous/i);
     expect(called()).toEqual([]);
   }
 });
 
+it("ignores linked skill reads with dot-dot segments or paths outside the skill folder", async () => {
+  expect([
+    ...readSkillsInBuild(
+      [
+        "SKILL — read: `.agents/skills/x/../../foo.md`",
+        "SKILL — read: `.agents/skills/x/sub/../../foo.md`",
+        "SKILL — read: `.agents/skills/../x/SKILL.md`",
+        "SKILL — read: `docs/x/SKILL.md`",
+        "SKILL — read: `other/.agents/skills/x/SKILL.md`",
+        "SKILL — read: `.agents/skills/ok/references/topic.md`",
+      ].join("\n"),
+    ),
+  ]).toEqual(["ok"]);
+  const cwd = checkout({ folders: ["x", "foo", "ok"] });
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tasks-1-log.md",
+    [
+      "SKILL — read: `.agents/skills/x/../../foo.md`",
+      "SKILL — read: `.agents/skills/x/../foo/SKILL.md`",
+      "SKILL — read: `docs/x/SKILL.md`",
+      "SKILL — read: `.agents/skills/ok/SKILL.md`",
+    ].join("\n"),
+  );
+  const r = await skillReport(cwd, "recommend");
+  expect(r.code).toBe(0);
+  expect(r.text).toMatch(/\| ok \|[^\n]*recommend permanent/);
+  expect(r.text).toMatch(/\| x \|[^\n]*don't promote/);
+  expect(r.text).toMatch(/\| foo \|[^\n]*don't promote/);
+  expect(called()).toEqual([]);
+});
+
 it("recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise", async () => {
   const cwd = checkout({ folders: ["read-me", "unused"] });
   skillLog(
diff --git a/.bkit/core/engine/commands/workflow/skills.ts b/.bkit/core/engine/commands/workflow/skills.ts
index c708b61d2..51af7211d 100644
--- a/.bkit/core/engine/commands/workflow/skills.ts
+++ b/.bkit/core/engine/commands/workflow/skills.ts
@@ -55,22 +55,21 @@ export function priorBuildInstalls(text: string): Set<string> {
   const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
   const names = new Set<string>();
   for (const line of section.split("\n")) {
-    if (/^\s/.test(line)) continue;
-    for (const match of line.matchAll(/\.agents\/skills\/([A-Za-z0-9_-]+)\//g))
-      names.add(match[1]!);
-    const slug =
-      /^(?:- `([A-Za-z0-9_-]+)`|\| `([A-Za-z0-9_-]+)` \||([A-Za-z0-9_-]+) [—-] `[^`]+`)/.exec(line);
-    const name = slug?.[1] ?? slug?.[2] ?? slug?.[3];
-    if (name !== undefined) names.add(name);
+    const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`\s]+`/.exec(
+      line,
+    );
+    if (m) names.add(m[1]!);
   }
   return names;
 }
 
 export function readSkillsInBuild(text: string): Set<string> {
   return new Set(
-    [...text.matchAll(/^SKILL — read: `\.agents\/skills\/([A-Za-z0-9_-]+)\/SKILL\.md`/gm)].map(
-      (m) => m[1]!,
-    ),
+    [
+      ...text.matchAll(
+        /^SKILL — read: `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/(?![^`]*\.{2}(?:\/|`))(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.md`/gm,
+      ),
+    ].map((m) => m[1]!),
   );
 }
 
@@ -79,23 +78,30 @@ interface Recommendation {
   status: string;
   recommendation: string;
   reason: string;
+  priorBuilds: string[];
+  readLogs: string[];
 }
 
 export function evaluateUnlistedSkills(
   skills: string[],
-  prior: Set<string>,
-  read: Set<string>,
+  prior: Map<string, Set<string>>,
+  read: Map<string, Set<string>>,
 ): Recommendation[] {
-  return skills.map((skill) => ({
-    skill,
-    status: "installed",
-    recommendation: prior.has(skill) || read.has(skill) ? "recommend permanent" : "don't promote",
-    reason: prior.has(skill)
-      ? "Installed by an earlier build"
-      : read.has(skill)
-        ? "Read by this build"
-        : "No prior installation or current build read",
-  }));
+  return skills.map((skill) => {
+    const priorBuilds = [...(prior.get(skill) ?? [])].sort();
+    const readLogs = [...(read.get(skill) ?? [])].sort();
+    const reasons = [];
+    if (priorBuilds.length) reasons.push(`installed in earlier build(s) ${priorBuilds.join(", ")}`);
+    if (readLogs.length) reasons.push(`read in this build (${readLogs.join(", ")})`);
+    return {
+      skill,
+      status: "installed",
+      priorBuilds,
+      readLogs,
+      recommendation: reasons.length ? "recommend permanent" : "don't promote",
+      reason: reasons.join(" and ") || "No prior installation or current build read",
+    };
+  });
 }
 
 function reportRows(file: string): Recommendation[] {
@@ -105,11 +111,23 @@ function reportRows(file: string): Recommendation[] {
     .split("\n")
     .flatMap((line) => {
       const m =
-        /^\| `?([A-Za-z0-9_-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(
+        /^\| `?([A-Za-z0-9._-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(
           line,
         );
       return m
-        ? [{ skill: m[1]!, status: m[2]!, recommendation: m[3]!.trim(), reason: m[4]!.trim() }]
+        ? [
+            {
+              skill: m[1]!,
+              status: m[2]!,
+              recommendation: m[3]!.trim(),
+              reason: m[4]!.trim(),
+              priorBuilds:
+                /installed in earlier build\(s\) (.*?)(?: and read|$)/
+                  .exec(m[4]!.trim())?.[1]
+                  ?.split(", ") ?? [],
+              readLogs: /read in this build \(([^)]+)\)/.exec(m[4]!)?.[1]?.split(", ") ?? [],
+            },
+          ]
         : [];
     });
 }
@@ -146,19 +164,44 @@ export const skillsCommand: CommandSpec = {
       flags: [
         { name: "fid", type: "string", required: true, help: "feature identifier" },
         { name: "month", type: "string", required: true, help: "plan month" },
-        { ...ARTIFACT_FLAG, required: true },
+        ARTIFACT_FLAG,
       ],
-      output: { artifact: "recommendation report path", skills: "skills evaluated" },
+      output: {
+        recommendations: "skill recommendations with priorBuilds, readLogs and reason",
+        skipped: "no-registry when the registry is missing; null otherwise",
+      },
       run: (ctx) => {
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const fid = String(ctx.flags.fid);
         const month = String(ctx.flags.month);
+        const artifact =
+          typeof ctx.flags.artifact === "string"
+            ? path.resolve(ctx.cwd, ctx.flags.artifact)
+            : undefined;
         if (!/^[A-Za-z0-9_-]+$/.test(fid) || !/^\d{6}$/.test(month)) {
           ctx.log("Invalid feature identifier or plan month");
           return EXIT.USAGE;
         }
-        const prior = new Set<string>();
-        const read = new Set<string>();
+        const registryFile = path.join(top, REGISTRY);
+        if (!fs.existsSync(registryFile)) {
+          ctx.log(`WARNING ${REGISTRY} missing — skill prune skipped, nothing uninstalled`);
+          if (artifact !== undefined) {
+            fs.mkdirSync(path.dirname(artifact), { recursive: true });
+            fs.writeFileSync(
+              artifact,
+              "Skipped: .agents/skills.md missing — skill prune skipped.\n",
+            );
+          }
+          ctx.emit({ recommendations: [], skipped: "no-registry" });
+          return EXIT.OK;
+        }
+        const priorBuilds = new Map<string, Set<string>>();
+        const readLogs = new Map<string, Set<string>>();
+        const record = (map: Map<string, Set<string>>, skill: string, source: string) => {
+          const sources = map.get(skill) ?? new Set<string>();
+          sources.add(source);
+          map.set(skill, sources);
+        };
         const plans = path.join(top, "docs/plans");
         if (fs.existsSync(plans))
           for (const m of fs.readdirSync(plans, { withFileTypes: true })) {
@@ -171,36 +214,37 @@ export const skillsCommand: CommandSpec = {
               if (f.name !== fid) {
                 const install = path.join(dir, "build-install-skills.md");
                 if (fs.existsSync(install))
-                  for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8")))
-                    prior.add(s);
+                  for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8"))) {
+                    record(priorBuilds, s, f.name);
+                  }
               } else if (m.name === month) {
                 for (const file of fs.readdirSync(dir))
-                  if (/^build-plan-.*\.md$/.test(file))
+                  if (/^build-plan-.*-log\.md$/.test(file))
                     for (const s of readSkillsInBuild(
                       fs.readFileSync(path.join(dir, file), "utf-8"),
-                    ))
-                      read.add(s);
+                    )) {
+                      record(readLogs, s, file);
+                    }
               }
             }
           }
-        const registryFile = path.join(top, REGISTRY);
-        const registry = fs.existsSync(registryFile) ? fs.readFileSync(registryFile, "utf-8") : "";
-        if (!fs.existsSync(registryFile))
-          ctx.log(`WARNING ${REGISTRY} missing — recommendations only; pruning will skip`);
-        const artifact = path.resolve(ctx.cwd, String(ctx.flags.artifact));
-        const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
-        for (const r of evaluateUnlistedSkills(
+        const registry = fs.readFileSync(registryFile, "utf-8");
+        const rows = new Map(
+          (artifact === undefined ? [] : reportRows(artifact)).map((r) => [r.skill, r]),
+        );
+        const recommendations = evaluateUnlistedSkills(
           installedSkills(top, ctx.log).filter(
             (s) => !s.startsWith("bkit-") && !listedIn(registry, s),
           ),
-          prior,
-          read,
-        )) {
+          priorBuilds,
+          readLogs,
+        );
+        for (const r of recommendations) {
           const old = rows.get(r.skill);
           rows.set(r.skill, old?.status === "pruned" ? old : r);
         }
-        writeReport(artifact, [...rows.values()]);
-        ctx.emit({ artifact: String(ctx.flags.artifact), skills: [...rows.keys()] });
+        if (artifact !== undefined) writeReport(artifact, [...rows.values()]);
+        ctx.emit({ recommendations, skipped: null });
         return EXIT.OK;
       },
     },
@@ -259,7 +303,7 @@ export const skillsCommand: CommandSpec = {
           const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
           for (const skill of [...removed, ...failed]) {
             const row =
-              rows.get(skill) ?? evaluateUnlistedSkills([skill], new Set(), new Set())[0]!;
+              rows.get(skill) ?? evaluateUnlistedSkills([skill], new Map(), new Map())[0]!;
             rows.set(skill, {
               ...row,
               status: removed.includes(skill) ? "pruned" : "failed (still installed)",
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index de38338e8..d8e66020d 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -1272,8 +1272,11 @@ export function buildSummary(input: SummaryInput): Summary {
             const mapping = /^- Group (\d+):\s*(.*)$/.exec(line);
             if (!mapping) continue;
             const entry = evidence(mapping[1]!);
-            for (const skill of mapping[2]!.matchAll(/`(\.agents\/skills\/[^`/]+\/SKILL\.md)`/g))
-              entry.given.add(skill[1]!);
+            for (const skill of mapping[2]!.split(/[\s,`]+/))
+              if (
+                /^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(skill)
+              )
+                entry.given.add(skill);
           }
         } else {
           for (const skill of text.matchAll(
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 68be60e92..588b99f07 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -550,9 +550,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -560,14 +562,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 5e8d7ba61..f5a1b871d 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ maxTurns: 100
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 094137929..c53b6afdf 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -631,9 +631,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -641,14 +643,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2ec8eabb8..61ff4d2ce 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -397,3 +397,5 @@
 {"schema":3,"ts":1797923439955,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":23,"lastConfirmed":1797923439955}
 {"schema":3,"ts":1797927053796,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":24,"lastConfirmed":1797927053796}
 {"schema":3,"ts":1797927081719,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":31,"lastConfirmed":1797927081719}
+{"schema":3,"ts":1797927720464,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":25,"lastConfirmed":1797927720464}
+{"schema":3,"ts":1798119616268,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798119616268}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b37438032..c8d29f859 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1480,7 +1480,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:692`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1723,7 +1723,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:692`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -11853,8 +11853,11 @@ Write the FID's whole deferral lines, with `reason`, `references` and `descripti
 Wait for the subagent to complete. Then append the `SHIPPED` row to the worktree ledger, re-render the mechanical `roadmap-status` board from it, and finish the step (bookkeeping to `$BOOK_ROOT`). The block exits 1 when the row did not land:
 Ledger row appended and roadmap board re-rendered
 Recommend:
+**If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+**Else** → on failure **or** `skipped` non-null, warn → continue.
 Prune:
 **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
+Narrate summary warnings → continue.
 Feature-specific skills pruned, warnings narrated
 Logs retained
 Record the step on the code head, then commit the bookkeeping (`--scope=pr`: docs, logs, ledgers, skill removals):
@@ -12238,7 +12241,7 @@ With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
 In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
-**If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+**If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
 **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
 **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.bkit/version b/.bkit/version
index a7bd035cd..fed106a72 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,15 +12,15 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "ae2f3894a6778452ef6116110296763ec6ab0b3e9f1afbe005a50604fd141e98",
+    ".claude/commands/bkit-build.md": "3f277d897d2588f9dce5cf46664fb4c35d02d2ac9abd935f2394f6fd83be539a",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "42af5dced38fe18465aeb3f4a7990a21dad926fcc94f1eedd2945ebbbcb6589c",
+    ".claude/commands/bkit-ship.md": "440b1553d23d6868d3386b6328c2c83f7cd035a82ac145c426c94c50553487c6",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "9e1021374bfb5f17a06e2f15a0df4a23daf7ac14c7e11f553510030ea85274fd",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "462d4253f1cf7a1873542397f2bd8a047f139fa61de9e9b6153502a579f2360b",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "bc4dbdac26122b3e4cc45f7e32dc554a68c565527642928f15e7ca9de41f6122",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -44,15 +44,15 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "7f87f4a34a256805bfe4a2ac7f6ac7ad2dcb8cc63862a9da96d5227094c284f6",
+    ".cursor/commands/bkit-build.md": "85c924548e13946ac2bcacedcb230afedeeb34303918c600bb3f9935c754fc47",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "fd1b25e622e38ab720646286a2442a129f92eed6a509810fee28a70f51a22a3f",
+    ".cursor/commands/bkit-ship.md": "6d0050d48334178f1515038b099a45f1fcbb73bf48d4e10783f4d2f098f7ebf1",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "7f97f02c1c64900ed7f6e70b11adef38e3a3ee2f728c6cc76e50745a1bee6473",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "8a128cf48069df166bb8af1d040ee7f085d4ec615c2f4c0761a4657b6bbd604b",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ba28bd29184a38613341dcac7412bcb2a9d62455fff84e5bef81c63474b0c140",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "e5f02f7aa675c93a84fe500132c4489708bc573c48ad1eebb46ef9beabf4ab44",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "b34ec9e08747a6db91c70f1b30bf6c55338d301a30a18ab4dc16e7009e7e88fe",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "e850fb525ade673633e2f7b002174fffc2fe34eb73fe1d86b6eac9bd15eccffa",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "b4eb094e297d3eaa4af9e925b9b3fb72282214dd1e4bc632aeceb85ac91c34d9",
+    ".opencode/commands/bkit-build.md": "0ff0d82cd82d3f04f74ffa2b89322a5ded1176bd8ab37487d6bef777f419f946",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "394fde77caea1c05cdb285adf077ca222634dd898262a96eec50db9fec2650e5",
+    ".opencode/commands/bkit-ship.md": "0fe310cbb71aaf48634636421a2d8fa6edd6c7c8fcffe771429244958709d48c",
     ".claude/agents/bkit-design-spike.md": "149078f424311299903a93a1125b5075b58becac89725c8007ccaaf51cc9f40b",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
@@ -116,9 +116,9 @@
     "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
     ".codex/agents/bkit-build-challenge-1.toml": "020cd773372cd7efbe93b0c995e1f407967f062b5e7bd181168cb0bbc748e1df",
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
-    ".codex/agents/bkit-build-install-skills.toml": "7aad07d8ec7cc38c5079e15f28d8cbc50035f5363340770235429fcb3f1b0a35",
+    ".codex/agents/bkit-build-install-skills.toml": "a5b7d2e956e6cc018d9cae037aff9bc7fe833834cfef05180b316d4c55c7ee24",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "94118cc129d1a2748d4462e983f59d0c3996380a2556a998ba2259d064fb765d",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "2c249486ebf7f2521012da970f3b1850cab1b95447d0982f9c025095e7ae27a4",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
     ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "a5c5988048351b00480cc720f7de8171d277508cbe412f86179c37369beaaa04",
+    ".bkit/workflows.md": "310acf86f58da3f37c9b519ec0cb147234c2f55b5a98c8b9e1f50cea1c0c52d2",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
@@ -251,15 +251,15 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "054bdffd5e5063d4d63080919138d5f9f01260280e77558f5635869a96723bdd",
-    ".claude/agents/bkit-build-plan-tests.md": "2e16cd4ef44b3aafc53ac4dd2cf4ab77ea8318343ee8239dc196da1c930e0254",
-    ".cursor/agents/bkit-build-plan-tests.md": "3794d3adb751f8b0a6629be5f4eef317980abc2ae8f51f8a81d54abaa9f6d2a2",
-    ".opencode/agents/bkit-build-plan-tests.md": "d422864b27b85d938438aea5c25407391f62a017469f08fbaad6c843d5720034",
-    ".codex/agents/bkit-build-plan-tests.toml": "9227c45bd00c377efe83165d88fcecd3fbae473001923a2c4851c553d8ce5644",
-    ".claude/agents/bkit-build-plan-tasks.md": "0bfabe466609e81d2ab9378daf03cf37ae7017bcec39b94accd4a22aff779c52",
-    ".cursor/agents/bkit-build-plan-tasks.md": "d9d9765f0ad6483ea77ea667fd49a7c280a168222deba5baf712847645fd6654",
-    ".opencode/agents/bkit-build-plan-tasks.md": "a7640304bbf10826d8b80ab50b32ad3b7926f6a57939cdaf22da8d074b49d2ed",
-    ".codex/agents/bkit-build-plan-tasks.toml": "c4a435daa63c574fa823544af02ee163c03ea65e28955fcbe4873c3f7e87aeba",
+    ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
+    ".claude/agents/bkit-build-plan-tests.md": "2cb0d6f3c7b0edc0c21c5aeca8fa61b14dc1035d015d92fa4f38f2a81dbbfd6f",
+    ".cursor/agents/bkit-build-plan-tests.md": "e316af67ed5c27c980079633a1764bf452be98be519ac3e11ba6334e16e2b0fd",
+    ".opencode/agents/bkit-build-plan-tests.md": "1e1f26c5bb23313ca939ce112df618c4367768a60bddb58ca75345820d523108",
+    ".codex/agents/bkit-build-plan-tests.toml": "50dacedebcb1b256d25a4eae1a78659c80aeb270b1a53e525c608b5b9d2b734d",
+    ".claude/agents/bkit-build-plan-tasks.md": "3b19c5ae19ea701aa6a0e802b6db26b20a88be0d127c5fc35fff6712aac5a405",
+    ".cursor/agents/bkit-build-plan-tasks.md": "ffbd37f42c786adb62dd27b465ad018057f62db9fae36ba8d4ee53a6ed6011c5",
+    ".opencode/agents/bkit-build-plan-tasks.md": "371ab2e241717ebd5699b766527e02f9d4b3ba097bb23e3df2f3defb9927b3a9",
+    ".codex/agents/bkit-build-plan-tasks.toml": "0bccc2ca3b91735d80d5363db34f508ba980a34548ff1956f9cc569702f70b82",
     ".opencode/plugin/bkit-guardrails.js": "50725f4d635d08cb747bada551137b55c8a71067774a2859344fc1878f83557c",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index cdb91b413..70f5fcc35 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1249,7 +1249,7 @@ The following table describes the local discovery route and shared step mechanic
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
 | 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. Runs skills recommend, narrates keep recommendations, records prune --artifact outcomes, then refreshes ship-summary.md. |
+| 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
 | 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 59985d607..c9f2dfc23 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -89,7 +89,7 @@ autoCompactWindow: 400000
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 0f03807de..07a986f5e 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -586,9 +586,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -596,14 +598,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 903dceaeb..d63149b5d 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -76,7 +76,7 @@ developer_instructions = """
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 45e8d4c14..56ae71fa8 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index f8c36b9ae..7ec286cb4 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -585,9 +585,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -595,14 +597,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index f7e26e253..86de6ee3b 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ tools:
    - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 758dc8bcf..95b719478 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -589,9 +589,11 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 1. Recommend:
    ```bash
-   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
-   Narrate recommendations and reasons.
+   Route:
+   - **If** exit 0 **and** `skipped` = null → report each `skill`, `recommendation` and `reason` from `recommendations`.
+   - **Else** → on failure **or** `skipped` non-null, warn → continue.
 2. Prune:
    ```bash
    "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
@@ -599,14 +601,14 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
-   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
-   else
    set --
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+     set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    fi
    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
+   Narrate summary warnings → continue.
 
 ### 🔒 Gate 7 — Prune Skills
 
diff --git a/DETAILS.md b/DETAILS.md
index 41d1aeb6b..ff779016d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index acc532491..faacf5386 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -997,9 +997,8 @@ export function parseGroupSkills(installLogText, top) {
         if (!group)
             continue;
         const skills = groups.get(Number(group[1])) ?? [];
-        for (const match of group[2].matchAll(/`([^`]+)`/g)) {
-            const rel = match[1];
-            if (!/^\.agents\/skills\/(?!bkit-)[A-Za-z0-9_-]+\/SKILL\.md$/.test(rel))
+        for (const rel of group[2].split(/[\s,`]+/)) {
+            if (!/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(rel))
                 continue;
             const file = path.join(top, rel);
             if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
diff --git a/dist/commands/workflow/skills.js b/dist/commands/workflow/skills.js
index b5f139893..916bccbb5 100644
--- a/dist/commands/workflow/skills.js
+++ b/dist/commands/workflow/skills.js
@@ -49,31 +49,35 @@ export function priorBuildInstalls(text) {
     const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
     const names = new Set();
     for (const line of section.split("\n")) {
-        if (/^\s/.test(line))
-            continue;
-        for (const match of line.matchAll(/\.agents\/skills\/([A-Za-z0-9_-]+)\//g))
-            names.add(match[1]);
-        const slug = /^(?:- `([A-Za-z0-9_-]+)`|\| `([A-Za-z0-9_-]+)` \||([A-Za-z0-9_-]+) [—-] `[^`]+`)/.exec(line);
-        const name = slug?.[1] ?? slug?.[2] ?? slug?.[3];
-        if (name !== undefined)
-            names.add(name);
+        const m = /^- `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/` — `[^`\s]+@[^`\s]+`/.exec(line);
+        if (m)
+            names.add(m[1]);
     }
     return names;
 }
 export function readSkillsInBuild(text) {
-    return new Set([...text.matchAll(/^SKILL — read: `\.agents\/skills\/([A-Za-z0-9_-]+)\/SKILL\.md`/gm)].map((m) => m[1]));
+    return new Set([
+        ...text.matchAll(/^SKILL — read: `\.agents\/skills\/((?!\.{1,2}\/)[A-Za-z0-9._-]+)\/(?![^`]*\.{2}(?:\/|`))(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+\.md`/gm),
+    ].map((m) => m[1]));
 }
 export function evaluateUnlistedSkills(skills, prior, read) {
-    return skills.map((skill) => ({
-        skill,
-        status: "installed",
-        recommendation: prior.has(skill) || read.has(skill) ? "recommend permanent" : "don't promote",
-        reason: prior.has(skill)
-            ? "Installed by an earlier build"
-            : read.has(skill)
-                ? "Read by this build"
-                : "No prior installation or current build read",
-    }));
+    return skills.map((skill) => {
+        const priorBuilds = [...(prior.get(skill) ?? [])].sort();
+        const readLogs = [...(read.get(skill) ?? [])].sort();
+        const reasons = [];
+        if (priorBuilds.length)
+            reasons.push(`installed in earlier build(s) ${priorBuilds.join(", ")}`);
+        if (readLogs.length)
+            reasons.push(`read in this build (${readLogs.join(", ")})`);
+        return {
+            skill,
+            status: "installed",
+            priorBuilds,
+            readLogs,
+            recommendation: reasons.length ? "recommend permanent" : "don't promote",
+            reason: reasons.join(" and ") || "No prior installation or current build read",
+        };
+    });
 }
 function reportRows(file) {
     if (!fs.existsSync(file))
@@ -82,9 +86,20 @@ function reportRows(file) {
         .readFileSync(file, "utf-8")
         .split("\n")
         .flatMap((line) => {
-        const m = /^\| `?([A-Za-z0-9_-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(line);
+        const m = /^\| `?([A-Za-z0-9._-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(line);
         return m
-            ? [{ skill: m[1], status: m[2], recommendation: m[3].trim(), reason: m[4].trim() }]
+            ? [
+                {
+                    skill: m[1],
+                    status: m[2],
+                    recommendation: m[3].trim(),
+                    reason: m[4].trim(),
+                    priorBuilds: /installed in earlier build\(s\) (.*?)(?: and read|$)/
+                        .exec(m[4].trim())?.[1]
+                        ?.split(", ") ?? [],
+                    readLogs: /read in this build \(([^)]+)\)/.exec(m[4])?.[1]?.split(", ") ?? [],
+                },
+            ]
             : [];
     });
 }
@@ -115,19 +130,40 @@ export const skillsCommand = {
             flags: [
                 { name: "fid", type: "string", required: true, help: "feature identifier" },
                 { name: "month", type: "string", required: true, help: "plan month" },
-                { ...ARTIFACT_FLAG, required: true },
+                ARTIFACT_FLAG,
             ],
-            output: { artifact: "recommendation report path", skills: "skills evaluated" },
+            output: {
+                recommendations: "skill recommendations with priorBuilds, readLogs and reason",
+                skipped: "no-registry when the registry is missing; null otherwise",
+            },
             run: (ctx) => {
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const fid = String(ctx.flags.fid);
                 const month = String(ctx.flags.month);
+                const artifact = typeof ctx.flags.artifact === "string"
+                    ? path.resolve(ctx.cwd, ctx.flags.artifact)
+                    : undefined;
                 if (!/^[A-Za-z0-9_-]+$/.test(fid) || !/^\d{6}$/.test(month)) {
                     ctx.log("Invalid feature identifier or plan month");
                     return EXIT.USAGE;
                 }
-                const prior = new Set();
-                const read = new Set();
+                const registryFile = path.join(top, REGISTRY);
+                if (!fs.existsSync(registryFile)) {
+                    ctx.log(`WARNING ${REGISTRY} missing — skill prune skipped, nothing uninstalled`);
+                    if (artifact !== undefined) {
+                        fs.mkdirSync(path.dirname(artifact), { recursive: true });
+                        fs.writeFileSync(artifact, "Skipped: .agents/skills.md missing — skill prune skipped.\n");
+                    }
+                    ctx.emit({ recommendations: [], skipped: "no-registry" });
+                    return EXIT.OK;
+                }
+                const priorBuilds = new Map();
+                const readLogs = new Map();
+                const record = (map, skill, source) => {
+                    const sources = map.get(skill) ?? new Set();
+                    sources.add(source);
+                    map.set(skill, sources);
+                };
                 const plans = path.join(top, "docs/plans");
                 if (fs.existsSync(plans))
                     for (const m of fs.readdirSync(plans, { withFileTypes: true })) {
@@ -143,29 +179,29 @@ export const skillsCommand = {
                             if (f.name !== fid) {
                                 const install = path.join(dir, "build-install-skills.md");
                                 if (fs.existsSync(install))
-                                    for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8")))
-                                        prior.add(s);
+                                    for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8"))) {
+                                        record(priorBuilds, s, f.name);
+                                    }
                             }
                             else if (m.name === month) {
                                 for (const file of fs.readdirSync(dir))
-                                    if (/^build-plan-.*\.md$/.test(file))
-                                        for (const s of readSkillsInBuild(fs.readFileSync(path.join(dir, file), "utf-8")))
-                                            read.add(s);
+                                    if (/^build-plan-.*-log\.md$/.test(file))
+                                        for (const s of readSkillsInBuild(fs.readFileSync(path.join(dir, file), "utf-8"))) {
+                                            record(readLogs, s, file);
+                                        }
                             }
                         }
                     }
-                const registryFile = path.join(top, REGISTRY);
-                const registry = fs.existsSync(registryFile) ? fs.readFileSync(registryFile, "utf-8") : "";
-                if (!fs.existsSync(registryFile))
-                    ctx.log(`WARNING ${REGISTRY} missing — recommendations only; pruning will skip`);
-                const artifact = path.resolve(ctx.cwd, String(ctx.flags.artifact));
-                const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
-                for (const r of evaluateUnlistedSkills(installedSkills(top, ctx.log).filter((s) => !s.startsWith("bkit-") && !listedIn(registry, s)), prior, read)) {
+                const registry = fs.readFileSync(registryFile, "utf-8");
+                const rows = new Map((artifact === undefined ? [] : reportRows(artifact)).map((r) => [r.skill, r]));
+                const recommendations = evaluateUnlistedSkills(installedSkills(top, ctx.log).filter((s) => !s.startsWith("bkit-") && !listedIn(registry, s)), priorBuilds, readLogs);
+                for (const r of recommendations) {
                     const old = rows.get(r.skill);
                     rows.set(r.skill, old?.status === "pruned" ? old : r);
                 }
-                writeReport(artifact, [...rows.values()]);
-                ctx.emit({ artifact: String(ctx.flags.artifact), skills: [...rows.keys()] });
+                if (artifact !== undefined)
+                    writeReport(artifact, [...rows.values()]);
+                ctx.emit({ recommendations, skipped: null });
                 return EXIT.OK;
             },
         },
@@ -222,7 +258,7 @@ export const skillsCommand = {
                     const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
                     const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
                     for (const skill of [...removed, ...failed]) {
-                        const row = rows.get(skill) ?? evaluateUnlistedSkills([skill], new Set(), new Set())[0];
+                        const row = rows.get(skill) ?? evaluateUnlistedSkills([skill], new Map(), new Map())[0];
                         rows.set(skill, {
                             ...row,
                             status: removed.includes(skill) ? "pruned" : "failed (still installed)",
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 53e9db3af..e2fe5c0d1 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -979,8 +979,9 @@ export function buildSummary(input) {
                         if (!mapping)
                             continue;
                         const entry = evidence(mapping[1]);
-                        for (const skill of mapping[2].matchAll(/`(\.agents\/skills\/[^`/]+\/SKILL\.md)`/g))
-                            entry.given.add(skill[1]);
+                        for (const skill of mapping[2].split(/[\s,`]+/))
+                            if (/^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)[A-Za-z0-9._-]+\/SKILL\.md$/.test(skill))
+                                entry.given.add(skill);
                     }
                 }
                 else {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a91802531..dcc5ef2dc 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2775 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>103 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 4be0f89af..c58b6f55a 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -394,3 +394,5 @@
 {"schema":3,"ts":1797926814020,"firstTs":1797926814020,"updates":1,"kind":"failure","key":"skills-recommend-missing-optional-report-and-evidence","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/skills.ts","docs/plans/202612/1127-build-agents-read-plan.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"Skill recommendations require a report file and omit source evidence","description":"The command exits 2 without --artifact. With it, the CLI emits a path and skill names instead of the recommendation and skip information. The report lacks IDs and filenames supporting each recommendation.","rootCause":"The verb requires the artifact flag and collects names in sets without tracking the source of each match."}
 {"schema":3,"ts":1797926814021,"firstTs":1797926814021,"updates":1,"kind":"failure","key":"skills-recommend-misses-historical-path-and-linked-reads","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/skills.ts","docs/plans/202612/1127-build-agents-read-plan.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"Recommendation scanning misses valid skill paths and linked Markdown reads","description":"A built helper probe returned no matches for a skill folder without its trailing slash, a dotted skill name and a linked Markdown read.","rootCause":"The parsers require a trailing slash on historical paths and only match simple skill names and main skill files on read lines."}
 {"schema":3,"ts":1797926928272,"firstTs":1797926928272,"updates":1,"kind":"failure","key":"group-skill-mapping-drops-bare-and-dotted-paths","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/context.ts","docs/plans/202612/logs/1127-build-agents-read/build-plan-verify-1-2.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"The group brief drops valid unquoted skill paths and dotted names","description":"The group parser returned an empty list for a bare path to the existing vitest skill. The same path in backticks passed.","rootCause":"The parser restricts path delimiters and excludes dots in folder names."}
+{"schema":3,"ts":1798117262825,"firstTs":1798117262825,"updates":1,"kind":"failure","key":"build-no-verb-reopens-done-task-after-plan-revision","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"workflow","severity":"MEDIUM","summary":"No bkit tasks verb reopens a task logged DONE after the owner revises that task in place, so the build skips the revised work.","description":"When the owner revises an open group's task in place within the same build run (plan-revisions rule), the earlier `DONE — TASK N` line in build-plan-tasks-{group}-log.md still counts the task as done: loggedDone() in .bkit/core/engine/commands/workflow/context.ts and tasks open in tasks.ts treat any DONE line as done. `bkit context brief --next` then skips the group, so the revised task is never tested, built or verified. `bkit tasks` has only tick, open, takeover and currency; none reopens a task. Seen on 1127-build-agents-read (run 1, 2026-12-24) after Q101/Q102 revised Tasks 7 and 9: --next returned group 3. Worked around by a manager-approved hand removal of the two DONE lines (commit 1eb933c2d, manager-diagnose-3.md).","remediation":"Add an engine route (a tasks verb or a plan-revision hook) that reopens a revised task by recording it in status.jsonl, instead of a hand edit of the run log.","source":"1127-build-agents-read","status":"OPEN"}
+{"schema":3,"ts":1798117262827,"firstTs":1798117262827,"updates":1,"kind":"failure","key":"build-revised-task-done-line-and-stale-brief-not-flagged","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"workflow","severity":"MEDIUM","summary":"The engine does not flag a revised plan task that still has a DONE line, or an earlier brief that states the task's old contract.","description":"After an in-place plan revision of Tasks 7 and 9 on 1127-build-agents-read (2026-12-24), nothing warned that build-plan-tasks-2-log.md still held DONE lines for them, and nothing marked build-brief-2-1.md stale although it states the old Task 7 rule. Step 8 and Step 9 read every build-brief-{group}-*.md, so a verifier could judge the revised code against the old brief and the gaps fixer could restore the removed behaviour. The worker found it only by reading the brief output; the fix was a manager brief note through --note-file.","remediation":"Have context brief or tests plan-check compare each logged-DONE task and each earlier brief against the current task block, and report a mismatch.","source":"1127-build-agents-read","status":"OPEN"}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index e69608f15..a97b9a57a 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
-    "ceiling": 58541,
-    "reason": "#1127 maps skills to build groups and reports ship recommendations before pruning"
+    "ceiling": 58564,
+    "reason": "#1127 report current skill recommendations only on success and continue after warnings"
   }
 }
