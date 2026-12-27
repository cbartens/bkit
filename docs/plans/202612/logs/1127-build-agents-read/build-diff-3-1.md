diff --git a/.agents/plugins/bkit/agents/bkit-build-install-skills.md b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
index 5d9c7fd7a..cfcbf462b 100644
--- a/.agents/plugins/bkit/agents/bkit-build-install-skills.md
+++ b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
@@ -53,7 +53,7 @@ tools:
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 1a942e2af..929350323 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -141,6 +141,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index cc7c265ba..a52113de5 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -90,7 +90,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -149,6 +149,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 7bc8e8a1a..92b777c78 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -71,7 +71,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -124,6 +124,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7c6a353ee..f29d83540 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -647,7 +647,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 38e749c6a..97d12d87e 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -648,7 +648,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ec65fa772..003259346 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -993,7 +993,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. |
+| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index db07446e5..618b95ab0 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -62,6 +62,26 @@ it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate
   expect(holistic).toMatch(/Read:[^\n]*if present/);
 });
 
+it("checks installation and group mapping separately at Gate 6", () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
+  const items = gate.split("\n").filter((line) => /^- \[ \]/.test(line));
+  // No single item carries both the installation check and the group mapping check.
+  for (const item of items)
+    expect(item).not.toMatch(
+      /(?:installed|installation)[\s\S]*group|group[\s\S]*(?:installed|installation)/i,
+    );
+  const installation = items.filter((item) => /installed|installation/i.test(item));
+  const mapping = items.filter((item) => /group/i.test(item));
+  expect(installation).toHaveLength(1);
+  expect(mapping).toHaveLength(1);
+  expect(mapping[0]).toContain("build-install-skills.md");
+  expect(items.length).toBeGreaterThanOrEqual(4);
+});
+
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 8d0493608..6c5031c29 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -595,7 +595,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 3de430d61..411ef1562 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -33,6 +33,52 @@ import { getBkitDocsRoot } from "../shared/package-roots";
 
 const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));
 
+it("renders column-zero skill read examples and scoped read instructions for every build writer", () => {
+  const writers = [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ];
+  const models = new Map(writers.map((name) => [name, "gpt-6-astra"]));
+  for (const name of writers) {
+    const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
+    const rendered = [
+      applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
+      applyT3(source, models, effortMap),
+      applyCodexAgent(source, models, effortMap),
+      applyOpencodeAgent(source, models, effortMap),
+      applyAntigravityPrompt(source, models, effortMap),
+    ];
+    for (const text of rendered) {
+      const unescaped = text.replace(/\\"/g, '"');
+      // The output example shows the literal line at column zero with a backticked path.
+      expect(unescaped, `${name} column-zero example`).toMatch(/^SKILL — read: `[^`\n]+`/m);
+      // Read scope: only open tasks' skills, read before edits, never run scripts, one linked file.
+      expect(unescaped, `${name} open tasks`).toMatch(/open task/i);
+      expect(unescaped, `${name} before edits`).toMatch(/before (?:any )?(?:edit|coding|writing)/i);
+      expect(unescaped, `${name} no scripts`).toMatch(
+        /(?:never|not) (?:execute|run)[^\n]*script|scripts?[^\n]*(?:never|not) (?:executed|run)/i,
+      );
+      expect(unescaped, `${name} one linked file`).toMatch(/at most one[^\n]*linked/i);
+    }
+  }
+  const remediation = fs.readFileSync(
+    path.resolve(__dirname, "../../prompts", "bkit-build-plan-gaps-remediate.md"),
+    "utf-8",
+  );
+  const rendered = [
+    applyEffortRemap(substituteWorkflow(remediation, "github").output, effortMap, "claude"),
+    applyT3(remediation, models, effortMap),
+    applyCodexAgent(remediation, models, effortMap),
+    applyOpencodeAgent(remediation, models, effortMap),
+    applyAntigravityPrompt(remediation, models, effortMap),
+  ];
+  for (const text of rendered) {
+    expect(text).toMatch(/gap's group|group of the gap|the gap's `?group/i);
+    expect(text).toMatch(/earlier remediation rounds?/i);
+  }
+});
+
 it("renders build skill-mapping and SKILL — read instructions across all five hosts", () => {
   const names = [
     "bkit-build-install-skills",
diff --git a/.bkit/core/prompts/bkit-build-install-skills.md b/.bkit/core/prompts/bkit-build-install-skills.md
index baf7ac066..cf005013b 100644
--- a/.bkit/core/prompts/bkit-build-install-skills.md
+++ b/.bkit/core/prompts/bkit-build-install-skills.md
@@ -54,7 +54,7 @@ maxTurns: 100
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index f5a1b871d..39db5254a 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,8 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -142,6 +142,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 7ebe7210f..9e59e729d 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -91,7 +91,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -150,6 +150,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index c9d5b80cf..f25523b9a 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -72,7 +72,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -125,6 +125,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index d647d2402..c54916265 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -688,7 +688,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c8d29f859..cd81d74f2 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2328,7 +2328,7 @@ Clause section lines:
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
 ```
 
 ### build-skill-read-log
@@ -11284,7 +11284,8 @@ Every verdict → Step 6.
 Base commit resolved, or the missing anchor named as the skip
 Plan not revised
 Plan-currency advisory emitted where needed
-Installed skills; group mapping: `build-install-skills.md`
+Installed skills listed: `build-install-skills.md`
+Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
 Record the group's start commit, once per group:
@@ -12139,7 +12140,7 @@ Name one skill, never a bare repo, which installs the whole catalogue.
 Check its folder exists under `.agents/skills/`.
 Install at most 10 skills.
 Record unmatched gaps under `Not Found` without blocking.
-Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 Write **Create** in the Output format.
 ```
 
@@ -12240,7 +12241,7 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
-In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
 **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
 **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
diff --git a/.bkit/version b/.bkit/version
index fed106a72..1c4cf44c8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,15 +12,15 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "3f277d897d2588f9dce5cf46664fb4c35d02d2ac9abd935f2394f6fd83be539a",
+    ".claude/commands/bkit-build.md": "c976dcfd6df8ff1550c4c61db9e7e9d22fa86b55d11b06caf47934b45443aefe",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
     ".claude/commands/bkit-ship.md": "440b1553d23d6868d3386b6328c2c83f7cd035a82ac145c426c94c50553487c6",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
-    ".claude/agents/bkit-build-install-skills.md": "9e1021374bfb5f17a06e2f15a0df4a23daf7ac14c7e11f553510030ea85274fd",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "bc4dbdac26122b3e4cc45f7e32dc554a68c565527642928f15e7ca9de41f6122",
+    ".claude/agents/bkit-build-install-skills.md": "d6ae6aae3e3bd0aca97cde738f024504f721576faed6ad07a58ca9a06d41ff6f",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "bcb91ab6a52dfc2421f070310509b22d93dd92f87c72840e5c998b4d9e95cad3",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -44,15 +44,15 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "85c924548e13946ac2bcacedcb230afedeeb34303918c600bb3f9935c754fc47",
+    ".cursor/commands/bkit-build.md": "93f6908e88f020f461b320916305745673994053ee65176e9bc9b0ea49ed8928",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
     ".cursor/commands/bkit-ship.md": "6d0050d48334178f1515038b099a45f1fcbb73bf48d4e10783f4d2f098f7ebf1",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
-    ".cursor/agents/bkit-build-install-skills.md": "7f97f02c1c64900ed7f6e70b11adef38e3a3ee2f728c6cc76e50745a1bee6473",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ba28bd29184a38613341dcac7412bcb2a9d62455fff84e5bef81c63474b0c140",
+    ".cursor/agents/bkit-build-install-skills.md": "0cf4eaeedab082e92def429485a651709f52dec71c7fcb114ab670cb42f1f497",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "3d2548ba175b59dec9d2891f1f1548638bbd10ec7a7a998376cdfc54b9017d60",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -77,8 +77,8 @@
     ".cursor/agents/bkit-utility-update-documentation.md": "331877b1350d46ae28b23b29f7fa2df9bc110d176e56271d55287bbd606c510b",
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
-    ".opencode/agents/bkit-build-install-skills.md": "e5f02f7aa675c93a84fe500132c4489708bc573c48ad1eebb46ef9beabf4ab44",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "e850fb525ade673633e2f7b002174fffc2fe34eb73fe1d86b6eac9bd15eccffa",
+    ".opencode/agents/bkit-build-install-skills.md": "235121c1c8471be52b3bc8b227edc7f86d466e90b264b9a1ec56230734233485",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "171212ff091f7a6533723deef51de272db12a2e1f02a21c82836fbcbf800f50b",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "0ff0d82cd82d3f04f74ffa2b89322a5ded1176bd8ab37487d6bef777f419f946",
+    ".opencode/commands/bkit-build.md": "096d87f625cacf220837f38b249adbcc5eb2f877598f32bbb7639e8d6c300ca1",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
@@ -116,9 +116,9 @@
     "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
     ".codex/agents/bkit-build-challenge-1.toml": "020cd773372cd7efbe93b0c995e1f407967f062b5e7bd181168cb0bbc748e1df",
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
-    ".codex/agents/bkit-build-install-skills.toml": "a5b7d2e956e6cc018d9cae037aff9bc7fe833834cfef05180b316d4c55c7ee24",
+    ".codex/agents/bkit-build-install-skills.toml": "ecabc97cc9f33358716feefe6aa7829c1cbeb4369eb32fe987d9727089861fcb",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "2c249486ebf7f2521012da970f3b1850cab1b95447d0982f9c025095e7ae27a4",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "240670142f7136c46bd38b54425c23ef0bc0e36bef9da4695000a7f1178043db",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
     ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "310acf86f58da3f37c9b519ec0cb147234c2f55b5a98c8b9e1f50cea1c0c52d2",
+    ".bkit/workflows.md": "423faa21779fe352954bed020ec7fb9b0b6cf951484551d962361f1c3df3b9e0",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
-    ".claude/agents/bkit-build-plan-tests.md": "2cb0d6f3c7b0edc0c21c5aeca8fa61b14dc1035d015d92fa4f38f2a81dbbfd6f",
-    ".cursor/agents/bkit-build-plan-tests.md": "e316af67ed5c27c980079633a1764bf452be98be519ac3e11ba6334e16e2b0fd",
-    ".opencode/agents/bkit-build-plan-tests.md": "1e1f26c5bb23313ca939ce112df618c4367768a60bddb58ca75345820d523108",
-    ".codex/agents/bkit-build-plan-tests.toml": "50dacedebcb1b256d25a4eae1a78659c80aeb270b1a53e525c608b5b9d2b734d",
-    ".claude/agents/bkit-build-plan-tasks.md": "3b19c5ae19ea701aa6a0e802b6db26b20a88be0d127c5fc35fff6712aac5a405",
-    ".cursor/agents/bkit-build-plan-tasks.md": "ffbd37f42c786adb62dd27b465ad018057f62db9fae36ba8d4ee53a6ed6011c5",
-    ".opencode/agents/bkit-build-plan-tasks.md": "371ab2e241717ebd5699b766527e02f9d4b3ba097bb23e3df2f3defb9927b3a9",
-    ".codex/agents/bkit-build-plan-tasks.toml": "0bccc2ca3b91735d80d5363db34f508ba980a34548ff1956f9cc569702f70b82",
+    ".claude/agents/bkit-build-plan-tests.md": "be1328ddd6ae0aa29aebed85d54386c55f4d7fdc41e252aa99cafd381371a113",
+    ".cursor/agents/bkit-build-plan-tests.md": "3bc9d4a80dc1946420985d464f60bd4b69ba64415d660a081a918820da851eed",
+    ".opencode/agents/bkit-build-plan-tests.md": "45eac8f0faa855d0e22e4090c118dd699d4716ef95434f746c5dbb9e63c75179",
+    ".codex/agents/bkit-build-plan-tests.toml": "ca16bcab9d39ce4dc5b5ec1d06b6936e78fa3b2c3d1b4006e01311949217f126",
+    ".claude/agents/bkit-build-plan-tasks.md": "b8fe6563408a6b9d0bc17318f7969b2f3fa0da7d73ece5a7be0e9d0f34817446",
+    ".cursor/agents/bkit-build-plan-tasks.md": "792d07e5e06393c5ed92eb30a21beb73cff03c94d384ea6999f72953b2aaa3e3",
+    ".opencode/agents/bkit-build-plan-tasks.md": "de1e11bdcdf95e8487750e3aff2393e59f43cf47d000893ecbc262aed7d6c24e",
+    ".codex/agents/bkit-build-plan-tasks.toml": "68d1d7d9afec0acd10fcb680fb875183ffbd0e3cd62d1411663561d447177e56",
     ".opencode/plugin/bkit-guardrails.js": "50725f4d635d08cb747bada551137b55c8a71067774a2859344fc1878f83557c",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 70f5fcc35..bbb98b088 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -993,7 +993,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. |
+| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. Gate 6 checks the installed list and the per-group mapping as separate items. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
diff --git a/.claude/agents/bkit-build-install-skills.md b/.claude/agents/bkit-build-install-skills.md
index f550342e4..41ee1c697 100644
--- a/.claude/agents/bkit-build-install-skills.md
+++ b/.claude/agents/bkit-build-install-skills.md
@@ -56,7 +56,7 @@ autoCompactWindow: 400000
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index c9f2dfc23..a7d3e7e71 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -86,8 +86,8 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -144,6 +144,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index bc5348c98..0e75277fb 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -152,6 +152,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 17488fba0..90d565c74 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -127,6 +127,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index a4431b839..c41e5a6ce 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -644,7 +644,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.codex/agents/bkit-build-install-skills.toml b/.codex/agents/bkit-build-install-skills.toml
index 67038bb4f..a9d57af46 100644
--- a/.codex/agents/bkit-build-install-skills.toml
+++ b/.codex/agents/bkit-build-install-skills.toml
@@ -45,7 +45,7 @@ developer_instructions = """
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index d63149b5d..8067973fe 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -73,8 +73,8 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -131,6 +131,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 0a66140c4..52864d2d4 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -80,7 +80,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -139,6 +139,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index 22fb37569..f0d9013e9 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -61,7 +61,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -114,6 +114,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.cursor/agents/bkit-build-install-skills.md b/.cursor/agents/bkit-build-install-skills.md
index 24754c489..dc0720d2e 100644
--- a/.cursor/agents/bkit-build-install-skills.md
+++ b/.cursor/agents/bkit-build-install-skills.md
@@ -53,7 +53,7 @@ tools:
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 56ae71fa8..41928787b 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -141,6 +141,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index d0e308887..5d74e6175 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -90,7 +90,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -149,6 +149,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index f75debe2e..b3658a1cb 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -71,7 +71,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -124,6 +124,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 312476b89..3e52b4525 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -643,7 +643,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.opencode/agents/bkit-build-install-skills.md b/.opencode/agents/bkit-build-install-skills.md
index ef4316ecd..88ea857d7 100644
--- a/.opencode/agents/bkit-build-install-skills.md
+++ b/.opencode/agents/bkit-build-install-skills.md
@@ -54,7 +54,7 @@ tools:
    - Check its folder exists under `.agents/skills/`.
    - Install at most 10 skills.
 8. Record unmatched gaps under `Not Found` without blocking.
-9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+9. Map every plan `TASK GROUP N` to the existing `.agents/skills/<skill>/SKILL.md` paths its tasks use (new and permanent technology/testing skills), excluding `bkit-*` and planning or orchestration skills.
 10. Write **Create** in the Output format.
 
 **Output format:**
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 86de6ee3b..6cf2c7f3a 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and skip paths logged in this or earlier remediation rounds.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
@@ -142,6 +142,8 @@ Fixed: <integer >= 0>
 ## Remediation Log
 
 [An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once every in-scope gap is logged `DONE` or `BLOCKED` and `Verdict` is set. NEVER push.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index f1acb4cae..0372ac5dc 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -91,7 +91,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
@@ -150,6 +150,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every task block the brief assigns logged `DONE` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. NEVER push or open PRs.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index cf711e4d6..3da24b85c 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -72,7 +72,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit, read each open task's `Skills to read` file not yet logged `SKILL — read:`; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
@@ -125,6 +125,7 @@ WROTE — TASK {N}: `{test file}` `{test name}`
 PASSES — TASK {N}: `{test file}` `{test name}`: {reason}
 BLOCKED — TASK {N}: `{test file}` `{test name}` — {reason}
 SOURCE — TASK {N}: {value} from {file}:{line}
+SKILL — read: `{path}`
 ```
 
 > ⛔ **STOP** once `Verdict` is set, with every planned test the brief assigns logged `WROTE`, `PASSES` or `BLOCKED`, or with `Verdict` = `HANDOVER` at the turn cap. Write no source code. NEVER push or open PRs.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 97224b5ad..f788b5c7a 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -647,7 +647,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] Installed skills; group mapping: `build-install-skills.md`
+- [ ] Installed skills listed: `build-install-skills.md`
+- [ ] Every plan task group mapped to its skills (or `None`): `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index cb817e3a7..7cca8907f 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -398,3 +398,4 @@
 {"schema":3,"ts":1797926928272,"firstTs":1797926928272,"updates":1,"kind":"failure","key":"group-skill-mapping-drops-bare-and-dotted-paths","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/context.ts","docs/plans/202612/logs/1127-build-agents-read/build-plan-verify-1-2.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"The group brief drops valid unquoted skill paths and dotted names","description":"The group parser returned an empty list for a bare path to the existing vitest skill. The same path in backticks passed.","rootCause":"The parser restricts path delimiters and excludes dots in folder names."}
 {"schema":3,"ts":1798117262825,"firstTs":1798117262825,"updates":1,"kind":"failure","key":"build-no-verb-reopens-done-task-after-plan-revision","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"workflow","severity":"MEDIUM","summary":"No bkit tasks verb reopens a task logged DONE after the owner revises that task in place, so the build skips the revised work.","description":"When the owner revises an open group's task in place within the same build run (plan-revisions rule), the earlier `DONE — TASK N` line in build-plan-tasks-{group}-log.md still counts the task as done: loggedDone() in .bkit/core/engine/commands/workflow/context.ts and tasks open in tasks.ts treat any DONE line as done. `bkit context brief --next` then skips the group, so the revised task is never tested, built or verified. `bkit tasks` has only tick, open, takeover and currency; none reopens a task. Seen on 1127-build-agents-read (run 1, 2026-12-24) after Q101/Q102 revised Tasks 7 and 9: --next returned group 3. Worked around by a manager-approved hand removal of the two DONE lines (commit 1eb933c2d, manager-diagnose-3.md).","remediation":"Add an engine route (a tasks verb or a plan-revision hook) that reopens a revised task by recording it in status.jsonl, instead of a hand edit of the run log.","source":"1127-build-agents-read","status":"OPEN"}
 {"schema":3,"ts":1798117262827,"firstTs":1798117262827,"updates":1,"kind":"failure","key":"build-revised-task-done-line-and-stale-brief-not-flagged","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"workflow","severity":"MEDIUM","summary":"The engine does not flag a revised plan task that still has a DONE line, or an earlier brief that states the task's old contract.","description":"After an in-place plan revision of Tasks 7 and 9 on 1127-build-agents-read (2026-12-24), nothing warned that build-plan-tasks-2-log.md still held DONE lines for them, and nothing marked build-brief-2-1.md stale although it states the old Task 7 rule. Step 8 and Step 9 read every build-brief-{group}-*.md, so a verifier could judge the revised code against the old brief and the gaps fixer could restore the removed behaviour. The worker found it only by reading the brief output; the fix was a manager brief note through --note-file.","remediation":"Have context brief or tests plan-check compare each logged-DONE task and each earlier brief against the current task block, and report a mismatch.","source":"1127-build-agents-read","status":"OPEN"}
+{"schema":3,"ts":1798122523628,"firstTs":1795999715015,"updates":3,"kind":"failure","key":"build-installs-skills-that-no-code-writing-agent-is-told-to-open","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/workflows/bkit-build.md",".bkit/core/prompts/bkit-build-install-skills.md",".bkit/core/prompts/bkit-build-plan-tasks.md",".bkit/core/.agents/skills.md",".bkit/instructions.md","1113","https://github.com/cbartens/bkit/issues/1113","1127","https://github.com/cbartens/bkit/issues/1127","docs/audits/202612/failures.md failures-27"],"category":"workflow","severity":"MEDIUM","status":"CLOSED","summary":"bkit-build Step 6 installs skills for the feature, but no agent that writes the feature's code is told to open one, and on Claude Code those agents have no `Skill` tool","description":"`.bkit/core/workflows/bkit-build.md` § Step 6 runs `@bkit-build-install-skills` in every build unless `[skills=false]` is set. That agent searches with `npx skills find` and installs up to 10 skills into `.agents/skills/`. Nothing after Step 6 hands the result on: no build or debug prompt names an installed skill or tells its agent to select one, the brief the engine builds for each task group lists no skills, and the rule `Skills` (select through `.agents/skills.md` § Activation Rules, invoke through the host's skill mechanism) is carried by no prompt. The only skill text the code-writing agents carry is `External skills`, which says how to treat skill content and not when to open it. On Claude Code the build agents' `tools:` lists are `Read, Grep, Glob, mcp__serena__*, Write, Edit, Bash`, and the Claude Code subagent documentation says a subagent without `Skill` in its tools list cannot invoke skills. `.agents/skills.md` says feature-specific skills are temporary and ship prunes the unlisted ones, so a skill installed in Step 6 is removed at ship without having been used by the agents that wrote the code. In this repository 80 `build-install-skills.md` logs exist and 14 record a new install. Found on 2026-11-30 during the rules audit, by reading the workflow, the prompts and the host documentation. Not checked: Cursor, OpenCode, Codex and Antigravity subagents, and whether an installed skill improves the code when an agent does open it.","rootCause":"Not written down. The install step and the code-writing prompts were authored separately, and no contract line, brief field or gate connects what Step 6 installs to what the later agents read. Gate 6 checks that skills were installed, and no gate checks that one was used.","remediation":"Build briefs hand each group its SKILL.md paths; the three code-writing prompts read them before edits and log SKILL — read lines; the build summary reports given versus read skills; ship lists pruned skills with recommendations. Verified across all five hosts by hosts.test.ts, workflow-shape.test.ts and the generated snapshots."}
diff --git a/docs/testing.md b/docs/testing.md
index 07e189e3f..fb3ee5ac7 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -904,7 +904,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/workflow/review.test.ts` | Unit | `bkit review open` and `bkit review check` flag validation, secret scrubbing, replay/conflict/budget refusal, build-challenge round-2 scope artifact generation, plan/design snapshot open-list and rejected/unsettled rendering without code diffs, and unresolved-base fallback. |
 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Integration | End-to-end `bkit review open`, `bkit review check` and `bkit steps finish` CLI invocations for build challenge, plan review and design review against real temporary git checkouts, status logs and plan/design files. |
 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
-| `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. Skill mappings and read logs survive all five hosts. |
+| `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. Skill mappings, column-zero `SKILL — read:` examples and open-task read scopes survive all five hosts. |
 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Integration | Real consumer gate wrapping, wait budgets and exit mapping, lock lifetime, CI and light-run bypass, inherited workers and nested wrappers; a file blocking the queue folder (exit 4 naming it); `bkit tests jump` moving a real waiting run to the front, and refusing a name no waiting run carries or two waiting runs share; a real lock wait through `bkit tests run` exiting 81 with the holder read from the status file. |
 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temporary git repository: all recorded code-step edits are refused, open and done owners receive takeovers together, and refusals name the recorded red. Recovery runs through the real CLI: a missing verification commit repeats the applicable verification and routes from its fresh result, not from a saved false answer. |
 | `.bkit/core/engine/commands/workflow/tests-jump.test.ts` | Unit | `bkit tests jump` through the template's copy of the script: it reads the queue and jumps, no match and several matches report in the `EXIT.NO` style (several ask for `--checkout`), and a marker the script cannot write exits 3 with the script's reason. |
@@ -1008,7 +1008,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four fix-loop `status route` sites (without `--require=strategy`), each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Gate 6 mapping, holistic skill input and two ship summary calls. |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four fix-loop `status route` sites (without `--require=strategy`), each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Separate Gate 6 installation and group mapping checks, holistic skill input and two ship summary calls. |
 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the remediate `Group gate` command testing from `GROUP_BASE` (re-derived first) and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/templates/template-ci-yml.test.ts` | Unit (YAML via the `yaml` devDependency; `tests/fixtures/gh/` stub) | The template `bkit-ci.yml`, placeholders filled, parses as YAML with the capstone needing every other job, passes actionlint (skipped when absent); `bkit runs gate` finds the capstone among the template's job names and refuses when it fails; in both the repo and the template workflow, `Check Capability Register` runs on `pull_request` (no event filter on its step or job `if:`, `pull_request` in `on:`). |
