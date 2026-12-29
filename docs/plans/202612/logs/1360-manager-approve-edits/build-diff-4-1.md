diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 375f62f1e..e0eea492f 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -596,10 +596,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -646,8 +650,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 4cbbb0043..5d1153b21 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -597,10 +597,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -647,8 +651,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 4ed8a81fc..fd46b1ed8 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -176,7 +176,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index a37ef1716..bd98930e9 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -176,7 +176,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, a Verify attempt or Holistic attempt line in a verify or holistic pause, no repeated number, no Q1 beside the engine's loop question. Print show and handoverShow, the handover's copy without the command lines. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines (show), handoverShow (the same without the command lines, for a handover) and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--by` `--words` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--step` `--goal` `--reason` `--words` `--evidence` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=manager records the manager's answers in an active managed run, refusing any the owner alone may give; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 9e3bf78cc..fe51dcc43 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -147,6 +147,9 @@ const PERMITTED_CARRIED_OUT_DECISION_PHRASES = [
   "recorded owner or manager carried-out-decision answer",
   "(or by `manager` with `words` and `evidence` carrying out an earlier owner decision)",
   "(from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files)",
+  "(from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files)",
+  '"\{BKIT\}" decisions record --file="\{STATUS\}" --workflow=debug --by=manager --question="Q1 — Sensitive file: \{file\}" --chose="A) Approve" --step=2 --reason="\{reason\}" --words="\{words\}" --evidence="\{evidence\}"',
+  "(from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files)",
 ];
 
 interface AuthorityRow {
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index 5b4f22bec..6ef2f9856 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -733,4 +733,31 @@ describe("the Sensitive files rule after holistic verification, group 12", () =>
       );
     }
   });
+
+  it("debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement", () => {
+    const debug = read("workflows/bkit-debug.md");
+    const step6Ask = subStep(section(debug, /Step 6 — Failure Diagnose/), 5);
+    expect(
+      step6Ask,
+      "Step 6 sub-step 5 invokes an engine bkit command with --by=manager for manager sensitive-file approvals",
+    ).toMatch(/"\{BKIT\}"[^\n]*--by=manager/);
+    expect(step6Ask, "Step 6 sub-step 5 passes --words to the engine command").toMatch(
+      /"\{BKIT\}"[^\n]*--words=/,
+    );
+    expect(step6Ask, "Step 6 sub-step 5 passes --evidence to the engine command").toMatch(
+      /"\{BKIT\}"[^\n]*--evidence=/,
+    );
+    expect(
+      step6Ask,
+      "Step 6 sub-step 5 does not record every reply via unconditional bare --type=owner-answer first",
+    ).not.toMatch(/On reply, record `--type=owner-answer` first\./);
+
+    const step8 = section(debug, /Step 8 — Failure Remediate Soak/);
+    expect(
+      step8,
+      "Step 8 enforces manager sensitive-file approvals through the engine command or Step 6 sub-step 5's engine-enforced handler",
+    ).toMatch(
+      /Step 6 sub-step 5[^\n]*(?:engine|command|approval|recording|validation|handler|protocol)|"\{BKIT\}"[^\n]*--by=manager[^\n]*--words=[^\n]*--evidence=/i,
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 0a0ff20ed..73dde46b3 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8707,6 +8707,195 @@ describe("bkit decisions apply --by=manager", () => {
     expect(said(env)).toContain("workflow:build.sensitive-file");
     expect(answerRows(envFile)).toEqual([]);
   });
+
+  it("apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files", async () => {
+    const cases: Array<{ label: string; lines: string[] }> = [
+      { label: ".envrc", lines: sensitiveItem(".envrc") },
+      { label: ".envrc.local", lines: sensitiveItem(".envrc.local") },
+      { label: ".env-prod", lines: sensitiveItem(".env-prod") },
+      { label: ".env_local", lines: sensitiveItem(".env_local") },
+      {
+        label: "sentence-punctuated .env?",
+        lines: [
+          "**Q1 — Environment config (Sensitive files):** Task wants to update .env? Approve this change?",
+          "A) Accept — the item is recorded as accepted and the build moves on",
+          "B) Fix now — a fix task is added to the plan",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ],
+      },
+      {
+        label: "sentence-punctuated .env.",
+        lines: [
+          "**Q1 — Environment config (Sensitive files):** Task needs to edit .env. Approve this change?",
+          "A) Accept — the item is recorded as accepted and the build moves on",
+          "B) Fix now — a fix task is added to the plan",
+          "Recommended: none — only you can approve a sensitive-file change",
+          "Default if unanswered: the run waits for you",
+          "",
+        ],
+      },
+      { label: "backslash CI workflow", lines: sensitiveItem(".github\\workflows\\bkit-ci.yml") },
+      { label: "secrets script", lines: sensitiveItem("scripts/secrets/bkit-secrets.mjs") },
+      { label: "claude cloud secrets", lines: sensitiveItem(".claude/bkit-cloud.md") },
+      { label: "cursor cloud secrets", lines: sensitiveItem(".cursor/bkit-cloud.md") },
+      { label: "codex cloud secrets", lines: sensitiveItem(".codex/bkit-cloud.md") },
+    ];
+    for (const c of cases) {
+      const { root, logs } = checkout();
+      bind(root);
+      const file = pauseFile(logs, ["Question: VERIFY_GAPS", "From: verify", "Group: 1"], c.lines);
+      const r = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${OWNER_EVIDENCE}`,
+      );
+      expect(r.code, `${c.label}: ${said(r)}`).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(file), c.label).toEqual([]);
+    }
+  });
+
+  it("apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** keep it short.\n",
+    );
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      [
+        JSON.stringify({
+          schema: 3,
+          ts: 1798416343749,
+          firstTs: 1798416343749,
+          updates: 1,
+          kind: "decision",
+          key: "agent-assumed-key",
+          repo: "cbartens/bkit",
+          bkit: { version: "6.3.0" },
+          by: { workflow: "build", step: "build-decision" },
+          references: [],
+          summary: "Agent-assumed decision",
+          description: "Assumed by an agent, not the owner.",
+          rationale: "Assumed at step 5.",
+          alternatives: [],
+          status: "ACTIVE",
+          decided: { by: "agent", step: 5 },
+        }),
+        JSON.stringify({
+          schema: 3,
+          ts: 1798416343750,
+          firstTs: 1798416343750,
+          updates: 1,
+          kind: "decision",
+          key: "owner-confirmed-key",
+          repo: "cbartens/bkit",
+          bkit: { version: "6.3.0" },
+          by: { workflow: "build", step: "build-decision" },
+          references: [],
+          summary: "Owner decision",
+          description: "Confirmed by the owner.",
+          rationale: "Owner approved.",
+          alternatives: [],
+          status: "ACTIVE",
+          decided: { by: "owner" },
+        }),
+      ].join("\n") + "\n",
+    );
+    const file = pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      sensitiveItem("scripts/gate/bkit-text-ceiling.mjs"),
+    );
+    for (const bad of ["ladder:speed", "goal:Fewer tokens", "agent-assumed-key"]) {
+      const r = await manager(
+        root,
+        file,
+        "--answer=Q1=B",
+        "--step=2",
+        "--reason=carries out owner decision",
+        `--words=${OWNER_WORDS}`,
+        `--evidence=${bad}`,
+      );
+      expect(r.code, `${bad}: ${said(r)}`).toBe(2);
+      expect(answerRows(file), bad).toEqual([]);
+    }
+    const ok = await manager(
+      root,
+      file,
+      "--answer=Q1=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      "--evidence=owner-confirmed-key",
+    );
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(file)).toHaveLength(1);
+    expect(answerRows(file)[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      words: OWNER_WORDS,
+      evidence: "owner-confirmed-key",
+    });
+  });
+
+  it("apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause", async () => {
+    const { root, logs } = checkout();
+    bind(root);
+    const file = pauseFile(
+      logs,
+      ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
+      [
+        ...gap(2, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
+        ...sensitiveItem("scripts/gate/bkit-text-ceiling.mjs", 3),
+      ],
+      true,
+    );
+    const r = await manager(
+      root,
+      file,
+      "--answer=Q1=B",
+      "--answer=Q2=B",
+      "--answer=Q3=B",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${OWNER_WORDS}`,
+      `--evidence=${OWNER_EVIDENCE}`,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(file);
+    expect(rows).toHaveLength(3);
+    const rowByQ = new Map(rows.map((row) => [row.q as number, row]));
+    expect(rowByQ.get(1)?.words).toBeUndefined();
+    expect(rowByQ.get(1)?.evidence).toBeUndefined();
+    expect(rowByQ.get(2)?.words).toBeUndefined();
+    expect(rowByQ.get(2)?.evidence).toBeUndefined();
+    expect(rowByQ.get(3)).toMatchObject({
+      words: OWNER_WORDS,
+      evidence: OWNER_EVIDENCE,
+    });
+
+    const read = await run(["decisions", "answers", `--file=${file}`], root);
+    expect(read.code, read.err).toBe(0);
+    const items = read.json.items as Array<{ q: number; words?: string; evidence?: string }>;
+    const itemByQ = new Map(items.map((item) => [item.q, item]));
+    expect(itemByQ.get(1)?.words).toBeUndefined();
+    expect(itemByQ.get(1)?.evidence).toBeUndefined();
+    expect(itemByQ.get(2)?.words).toBeUndefined();
+    expect(itemByQ.get(2)?.evidence).toBeUndefined();
+    expect(itemByQ.get(3)).toMatchObject({
+      words: OWNER_WORDS,
+      evidence: OWNER_EVIDENCE,
+    });
+  });
 });
 
 /** A managed run's folder beside the checkout's git dir, its `active` marker listing `fid`. */
@@ -8987,3 +9176,89 @@ describe("bkit decisions counts in a linked worktree", () => {
     expect(handover).not.toContain(wtBkit);
   });
 });
+
+describe("bkit decisions record --workflow=debug --by=manager", () => {
+  it("enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const words = "Q226 B.1";
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=debug",
+      "--by=manager",
+      "--chose=A) Approve",
+      "--step=2",
+      "--reason=carries out owner decision",
+      `--words=${words}`,
+    ];
+
+    // Outside an active managed run: refused with exit 2.
+    const unbound = await run(
+      [
+        ...base,
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(unbound.code, unbound.err).toBe(2);
+
+    bindManagedRun(root);
+
+    // Non-owner evidence (ladder:) refused with exit 2.
+    const badEv = await run(
+      [
+        ...base,
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        "--evidence=ladder:speed",
+      ],
+      root,
+    );
+    expect(badEv.code, badEv.err).toBe(2);
+
+    // CI workflow, env, and secrets paths refused with exit 7 (EXIT_OWNER_ONLY).
+    for (const target of [
+      ".github/workflows/bkit-ci.yml",
+      ".envrc",
+      "scripts/secrets/bkit-secrets.mjs",
+    ]) {
+      const denied = await run(
+        [...base, `--question=Q1 — Sensitive file: ${target}`, `--evidence=${evidence}`],
+        root,
+      );
+      expect(denied.code, `${target}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
+    }
+
+    // Valid manager approval writes a by:"manager" decision-answer row for debug.sensitive-file.
+    const ok = await run(
+      [
+        ...base,
+        "--question=Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+        `--evidence=${evidence}`,
+      ],
+      root,
+    );
+    expect(ok.code, ok.err).toBe(0);
+    const rows = fs
+      .readFileSync(status, "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, unknown>)
+      .filter((r) => r.type === "decision-answer");
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      type: "decision-answer",
+      workflow: "debug",
+      point: "debug.sensitive-file",
+      by: "manager",
+      why: "managed-run",
+      chose: "A) Approve",
+      words,
+      evidence,
+      step: 2,
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 06aa1c0a4..1326d8658 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -79,6 +79,7 @@ import {
   loopItemOf,
   newPauseProblem,
   openChallengeTasks,
+  OWNER_ONLY_PROTECTED_PATH,
   PROVENANCE_VERSION,
   pauseProblem,
   pauseSourceChanged,
@@ -1338,21 +1339,123 @@ export const decisionsCommand: CommandSpec = {
           type: "string",
           help: "the Project Goals goal that decided, required with --step=6",
         },
+        {
+          name: "by",
+          type: "string",
+          help: "worker | manager (default worker); --by=manager records a debug sensitive-file approval in an active managed run",
+        },
+        {
+          name: "words",
+          type: "string",
+          help: "--by=manager: the owner's exact words from the decision being carried out",
+        },
         {
           name: "evidence",
           type: "string",
-          help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given: repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+          help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and for --by=manager (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
         },
       ],
       output: { recorded: "the number of rows appended" },
       exitCodes: {
         [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
+        [EXIT_OWNER_ONLY]:
+          "a manager sensitive-file approval named a CI workflow, environment or secrets file; nothing written",
       },
       run: (ctx) => {
         const f = ctx.flags;
         const status = path.resolve(ctx.cwd, String(f.file));
         const fromGrill = f.fromGrill as string | undefined;
         const fromSettled = f.fromSettled as string | undefined;
+        const by = f.by === undefined ? "worker" : String(f.by);
+        if (by !== "worker" && by !== "manager")
+          throw new CommandError(EXIT.USAGE, `--by must be worker or manager, not ${by}`);
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const relArtifact = (value: string): string => {
+          const rel = path.relative(top, path.resolve(top, value));
+          if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
+            throw new CommandError(
+              EXIT.USAGE,
+              `--artifact ${value} must be a path inside the repo, relative to its top`,
+            );
+          return rel;
+        };
+        if (by === "manager") {
+          if (fromGrill !== undefined || fromSettled !== undefined)
+            throw new CommandError(
+              EXIT.USAGE,
+              "--by=manager cannot be given with --from-grill or --from-settled",
+            );
+          const workflow = typeof f.workflow === "string" ? f.workflow : "";
+          if (workflow !== "debug")
+            throw new CommandError(
+              EXIT.USAGE,
+              `--by=manager on decisions record is only for --workflow=debug, not ${workflow || "(missing)"}`,
+            );
+          if (f.point !== undefined && f.point !== "debug.sensitive-file")
+            throw new CommandError(
+              EXIT.USAGE,
+              `--by=manager on decisions record only supports point debug.sensitive-file, not ${String(f.point)}`,
+            );
+          const fid = path.basename(path.dirname(status));
+          if (managedRunFor(ctx.cwd, fid) === null)
+            throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
+          if (f.step === undefined)
+            throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
+          if (f.words === undefined)
+            throw new CommandError(
+              EXIT.USAGE,
+              "--by=manager needs --words (the owner's exact words)",
+            );
+          if (f.evidence === undefined)
+            throw new CommandError(
+              EXIT.USAGE,
+              "--by=manager needs --evidence (decision link or owner-decided key)",
+            );
+          const question = lineFlag("question", f.question);
+          const chose = lineFlag("chose", f.chose);
+          const reason = lineFlag("reason", f.reason);
+          const words = lineFlag("words", f.words);
+          const evidence = validateEvidence(top, f.evidence, true);
+          const artifact =
+            f.artifact === undefined ? undefined : relArtifact(lineFlag("artifact", f.artifact));
+          const stepInfo = stepFlags(f.step, f.goal);
+          if (
+            OWNER_ONLY_PROTECTED_PATH.test(question) ||
+            OWNER_ONLY_PROTECTED_PATH.test(reason) ||
+            (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))
+          ) {
+            ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
+            ctx.log(
+              "only the owner may approve a CI workflow, environment or secrets file (workflow:debug.sensitive-file)",
+            );
+            return EXIT_OWNER_ONLY;
+          }
+          if (!fs.existsSync(status))
+            throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
+          const runtime = classifyAt(ctx.cwd);
+          const row: Record<string, unknown> = {
+            type: "decision-answer",
+            workflow: "debug",
+            at: statusTimestamp(),
+            point: "debug.sensitive-file",
+            by: "manager",
+            why: "managed-run",
+            runtime,
+            question,
+            chose,
+            reason,
+            words,
+            evidence,
+            assumed: false,
+            ...(artifact === undefined ? {} : { artifact }),
+            ...stepInfo,
+          };
+          appendStatusRows(status, [row]);
+          ctx.emit({ recorded: 1 });
+          return EXIT.OK;
+        }
+        if (f.words !== undefined)
+          throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
         if (typeof f.point !== "string" || f.point === "")
           throw new CommandError(EXIT.USAGE, "--point is required");
         const isSettle = (SETTLE_POINTS as readonly string[]).includes(f.point);
@@ -1389,7 +1492,6 @@ export const decisionsCommand: CommandSpec = {
         const workflow = typeof f.workflow === "string" ? f.workflow : "";
         if (workflow !== point.split(".")[0])
           throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const evidence =
           isSettle && fromSettled === undefined
             ? (() => {
@@ -1401,15 +1503,6 @@ export const decisionsCommand: CommandSpec = {
                 return validateEvidence(top, f.evidence);
               })()
             : undefined;
-        const relArtifact = (value: string): string => {
-          const rel = path.relative(top, path.resolve(top, value));
-          if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
-            throw new CommandError(
-              EXIT.USAGE,
-              `--artifact ${value} must be a path inside the repo, relative to its top`,
-            );
-          return rel;
-        };
         const runtime = classifyAt(ctx.cwd);
         const base = {
           type: "decision-answer",
@@ -1838,6 +1931,8 @@ export const decisionsCommand: CommandSpec = {
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
               const accepted = option === "Accept";
+              const who = whoMayAnswer(readAt, file, it, option, carriedOut);
+              const isSensitive = who.point === "workflow:build.sensitive-file";
               answerRow(
                 file,
                 ctx.cwd,
@@ -1848,18 +1943,15 @@ export const decisionsCommand: CommandSpec = {
                 "manager",
                 {
                   why: "managed-run",
-                  point: whoMayAnswer(readAt, file, it, option, carriedOut).point.replace(
-                    /^(?:ask|workflow):/,
-                    "",
-                  ),
+                  point: who.point.replace(/^(?:ask|workflow):/, ""),
                   question: it.title,
                   chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                   reason,
                   ...why,
                   runtime,
-                  ...(carriedOut === undefined
-                    ? {}
-                    : { words: carriedOut.words, evidence: carriedOut.evidence }),
+                  ...(carriedOut !== undefined && isSensitive
+                    ? { words: carriedOut.words, evidence: carriedOut.evidence }
+                    : {}),
                   ...(accepted ? { assumed: true } : {}),
                   ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                 },
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 89c245d88..3e57fb0e3 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1235,8 +1235,8 @@ export interface WhoMayAnswer {
 }
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-const OWNER_ONLY_PROTECTED_PATH =
-  /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])/i;
+export const OWNER_ONLY_PROTECTED_PATH =
+  /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
   /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 7fdd7e95f..288640df6 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3097,6 +3097,180 @@ describe("buildSummary", () => {
     expect(section).toContain(evidence);
   });
 
+  it("a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval", () => {
+    const words = "Q199 A";
+    const evidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218";
+    const s = buildSummary(
+      input({
+        workflow: "debug",
+        rows: [
+          { type: "workflow-started", workflow: "debug", at: "2026-12-28T00:00:00Z" },
+          {
+            type: "decision-answer",
+            workflow: "debug",
+            at: "2026-12-28T00:01:00Z",
+            point: "debug.sensitive-file",
+            question: "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+            chose: "A) Approve",
+            reason: "carries out owner decision",
+            by: "manager",
+            why: "managed-run",
+            runtime: "LOCAL",
+            step: 2,
+            words,
+            evidence,
+          },
+          {
+            type: "step-done",
+            workflow: "debug",
+            step: "debug-run-tests",
+            verdict: "PASS",
+            failures: 0,
+            attempt: 1,
+          },
+        ],
+      }),
+    );
+    expect(s.verdict).toBe("CONCERNS");
+    expect(s.reasons.join("\n")).toContain(evidence);
+    const section = sectionOf(s.markdown);
+    expect(section).not.toContain("None");
+    expect(section).toContain("debug.sensitive-file");
+    expect(section).toContain(words);
+    expect(section).toContain(evidence);
+    expect(section).toContain("(manager, managed-run, LOCAL)");
+  });
+
+  it("buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence", () => {
+    const decText = [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Group: 1",
+      "Verify attempt: 1",
+      "",
+      "**Q1 — scripts/gate/bkit-text-ceiling.mjs (Sensitive files):** Approve this sensitive-file change?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const statusRel = `${LOG}/status.jsonl`;
+    const baseStatus = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-27T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      { type: "decision-counts", workflow: "build", at: "2026-12-27T00:01:00Z", file: DEC },
+    ];
+    const firstManager = buildRow(1, {
+      at: "2026-12-27T00:02:00Z",
+      point: "build.sensitive-file",
+      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — carries out owner decision (manager, 2026-12-27)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "carries out owner decision",
+      step: 2,
+      words: "stale words",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-1111111111",
+    });
+    const ownerOverride = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-27T00:03:00Z",
+      file: DEC,
+      q: 1,
+      answer: "Fix now — the owner's choice (owner, 2026-12-27)",
+      by: "owner",
+    };
+
+    const overriddenRead = readFrom({
+      [DEC]: decText,
+      [statusRel]: [...baseStatus, firstManager, ownerOverride]
+        .map((r) => JSON.stringify(r))
+        .join("\n"),
+    });
+    const overridden = buildSummary(
+      input({
+        rows: [firstManager, ownerOverride],
+        decisionFiles: [DEC],
+        read: overriddenRead,
+      }),
+    );
+    expect(overridden.verdict).toBe("PASS");
+    expect(overridden.reasons).toEqual([]);
+
+    const amendedManager = buildRow(1, {
+      at: "2026-12-27T00:04:00Z",
+      point: "build.sensitive-file",
+      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — amended owner decision (manager, 2026-12-27)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "amended owner decision",
+      step: 2,
+      words: "Q199 A amended",
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
+    });
+    const amendedRead = readFrom({
+      [DEC]: decText,
+      [statusRel]: [...baseStatus, firstManager, amendedManager]
+        .map((r) => JSON.stringify(r))
+        .join("\n"),
+    });
+    const amended = buildSummary(
+      input({
+        rows: [firstManager, amendedManager],
+        decisionFiles: [DEC],
+        read: amendedRead,
+      }),
+    );
+    expect(amended.verdict).toBe("CONCERNS");
+    const amendedSection = sectionOf(amended.markdown);
+    expect(amendedSection).toContain("Q199 A amended");
+    expect(amendedSection).toContain(
+      "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
+    );
+    expect(amendedSection).not.toContain("stale words");
+    expect(amendedSection).not.toContain("issuecomment-1111111111");
+
+    const noWordsRow = buildRow(1, {
+      at: "2026-12-27T00:05:00Z",
+      point: "build.sensitive-file",
+      question: "scripts/gate/bkit-text-ceiling.mjs (Sensitive files)",
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — carries out owner decision (manager, 2026-12-27)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "carries out owner decision",
+      step: 2,
+      evidence: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218",
+    });
+    const noWordsRead = readFrom({
+      [DEC]: decText,
+      [statusRel]: [...baseStatus, noWordsRow].map((r) => JSON.stringify(r)).join("\n"),
+    });
+    const noWords = buildSummary(
+      input({
+        rows: [noWordsRow],
+        decisionFiles: [DEC],
+        read: noWordsRead,
+      }),
+    );
+    expect(sectionOf(noWords.markdown)).not.toContain('owner words: ""');
+  });
+
   it("marks a build row that needs confirmation", () => {
     const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
     expect(section).toContain("Not confirmed: ship reports it and defers it.");
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index a814c0cf7..ba68e5948 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -402,24 +402,26 @@ function exceptionEntries(lines: string[], fieldLines: number[]): string[] {
   return out;
 }
 
-/** The choice rows a workflow wrote for a choice it took without the owner, a repeated row once. */
+/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and deduplicating others. */
 function choiceRowsOf(rows: Row[]): Row[] {
-  const seen = new Set<string>();
-  return rows.filter((r) => {
-    if (r.type !== "decision-answer" || typeof r.point !== "string") return false;
-    if (typeof r.question !== "string" || typeof r.chose !== "string") return false;
-    const key = JSON.stringify([
-      r.workflow,
-      r.point,
-      r.artifact ?? r.file,
-      r.q,
-      r.question,
-      r.chose,
-    ]);
-    if (seen.has(key)) return false;
-    seen.add(key);
-    return true;
-  });
+  const byKey = new Map<string, number>();
+  const out: Row[] = [];
+  for (const r of rows) {
+    if (r.type !== "decision-answer" || typeof r.point !== "string") continue;
+    if (typeof r.question !== "string" || typeof r.chose !== "string") continue;
+    const isFileBacked = typeof r.file === "string" && typeof r.q === "number";
+    const key = isFileBacked
+      ? JSON.stringify(["file", r.workflow, r.file, r.q])
+      : JSON.stringify([r.workflow, r.point, r.artifact ?? r.file, r.q, r.question, r.chose]);
+    const prev = byKey.get(key);
+    if (prev !== undefined) {
+      if (isFileBacked) out[prev] = r;
+      continue;
+    }
+    byKey.set(key, out.length);
+    out.push(r);
+  }
+  return out;
 }
 
 interface PlanReviewState {
@@ -536,10 +538,10 @@ function choiceLine(
   }
   const words = str(row.words);
   const evidence = str(row.evidence);
-  const carriedOut =
-    words !== undefined || evidence !== undefined
-      ? `; owner words: "${words ?? ""}"${evidence === undefined ? "" : `; decision: ${evidence}`}`
-      : "";
+  const carriedOutParts: string[] = [];
+  if (words !== undefined) carriedOutParts.push(`owner words: "${words}"`);
+  if (evidence !== undefined) carriedOutParts.push(`decision: ${evidence}`);
+  const carriedOut = carriedOutParts.length > 0 ? `; ${carriedOutParts.join("; ")}` : "";
   const base = `${head} taken as ${String(row.chose)}${reason}${carriedOut} ${who}.${note}`;
   if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
   const state =
@@ -836,13 +838,18 @@ export function buildSummary(input: SummaryInput): Summary {
       managerConcerned.add(`${rel}\0${i.n}`);
       concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
     }
-  for (const r of ownChoices) {
+  for (const r of choiceRowsOf(ownChoices)) {
     if (r.by !== "manager") continue;
     const file = str(r.file) ?? str(r.artifact) ?? "";
     const key = `${file}\0${String(r.q ?? "")}`;
     if (file !== "" && managerConcerned.has(key)) continue;
+    if (file !== "" && typeof r.q === "number" && read(file) !== null) {
+      const foldedItem = decisionItems(read, file).find((d) => d.n === r.q);
+      if (foldedItem !== undefined && foldedItem.by !== "manager") continue;
+    }
     if (
       r.point === "build.sensitive-file" ||
+      r.point === "debug.sensitive-file" ||
       str(r.words) !== undefined ||
       str(r.evidence) !== undefined
     ) {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index bc778b2bf..ae30a244a 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -550,10 +550,14 @@ _No tracker connected, skip step._
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -600,8 +604,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 4281aa962..30cdba0d7 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -648,10 +648,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -698,8 +702,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index ac414f585..84712f3fe 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -581,3 +581,10 @@
 {"schema":3,"ts":1798419540309,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":23,"lastConfirmed":1798419540309}
 {"schema":3,"ts":1798420227786,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":39,"lastConfirmed":1798420227786}
 {"schema":3,"ts":1798425115198,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":40,"lastConfirmed":1798425115198}
+{"schema":3,"ts":1798434325255,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":38,"lastConfirmed":1798434325255}
+{"schema":3,"ts":1798434950186,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":39,"lastConfirmed":1798434950186}
+{"schema":3,"ts":1798435484341,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":40,"lastConfirmed":1798435484341}
+{"schema":3,"ts":1798435854441,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":41,"lastConfirmed":1798435854441}
+{"schema":3,"ts":1798436264287,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":42,"lastConfirmed":1798436264287}
+{"schema":3,"ts":1798437204561,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":43,"lastConfirmed":1798437204561}
+{"schema":3,"ts":1798437557593,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":44,"lastConfirmed":1798437557593}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 41bdc7cfa..c41a29cca 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11569,11 +11569,12 @@ Clear `SENSITIVE_APPROVED`. **If** `DEBUG_MODE` = NORMAL **and** the diagnosis p
 **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
 **Else**:
 Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide and what each option does in plain English before naming files or identifiers:
-**If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-**If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-**Else** → answer in plain text, ask again and record the wait.
-**If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-**If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+**If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+**If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+**If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+**Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
+**If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+**If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 Return to Step 3.
 Sensitive-file block asked about
 ```
diff --git a/.bkit/version b/.bkit/version
index e301869e8..dd1773c41 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -13,7 +13,7 @@
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
     ".claude/commands/bkit-build.md": "2954c438b0e281e8ac233d7142b7511f27bae5b0cd87ff3c4bd6775a87d5e545",
-    ".claude/commands/bkit-debug.md": "d2871b9f284b1c7c8f7671b3d07d26db1352c878e775dbfa8436a6f0930d6080",
+    ".claude/commands/bkit-debug.md": "3b3056c7c4f8fc9782f241a467927a81f3ee24802122eb6d1602b83ba320a7ba",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
     ".claude/commands/bkit-ship.md": "b5f14aaabfb934b03a0376b4b59a79603329746cdcec76fcf5ceff05cd392c86",
@@ -45,7 +45,7 @@
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
     ".cursor/commands/bkit-build.md": "33bdc1aae34707d1c7d0939dbaeed995d73daeb3ed62e99a6cc3527b415e5458",
-    ".cursor/commands/bkit-debug.md": "a76c9f451b710ab8d17a7d0c4774cdd78a6ce057bff87913b64c40b3ebbf238b",
+    ".cursor/commands/bkit-debug.md": "191dd5017cbfbadcf9a94b8ddf36feb79f5514014647c13b2eab295b41b22cbb",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "9deadda2824449b443a9eeb63afdaa0d2851cd4ff310b7d58852e1ba4d114b41",
     ".cursor/commands/bkit-ship.md": "8950690963515d0c9a5767d73ac649f95457ef47b703b20e75ea2f5528ad59d3",
@@ -103,7 +103,7 @@
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
     ".opencode/commands/bkit-build.md": "fec7227a33368ca7b76ff36c4254cf03be241a064fef5846badfcf1303d78dc9",
-    ".opencode/commands/bkit-debug.md": "4452241ef4e64a8f368d5f9c2723e6d5d03decac0e46d2cd0e9801cb8d3fab4e",
+    ".opencode/commands/bkit-debug.md": "01cf877e36709b80ef6a448f2591f01ad77b86bf71623ef80df061803e271207",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "4168726f73967e3fa5289daae3c0a8c0fddf32c2dc7d9cc43d12e490afd3425c",
     ".opencode/commands/bkit-ship.md": "eb567b42ec8ce5a7f8eb1f442142c61390a91ac13f6d3d53fbdf228ddd4a7bb1",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "82673464ab5234e40fae1b3594bb8e0fc5a4a3bda31601a3a850a4c7e4feeb61",
+    ".bkit/cli.md": "b3c6dd593440811e747deab77809b0d78b9b7fe47b4066830c4acd72e6071f78",
     ".claude/agents/bkit-build-plan-tests.md": "f87b881cfdac828f857f1837a8d68cff2c035655b411ce777ed746148df6c66a",
     ".cursor/agents/bkit-build-plan-tests.md": "2d7941457145db57c77dc61d54e420f11f1bfd708aba2102f1260ebba004c3fb",
     ".opencode/agents/bkit-build-plan-tests.md": "46938771915b89d02c8c9abf92fb47e244a7163fc4c41f1b7362eb3279914c82",
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 8ce43fd11..c59571d8b 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -593,10 +593,14 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -643,8 +647,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 0e81dbfaa..9dd693e8c 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -592,10 +592,14 @@ Debug Feature — Autonomous diagnosis and remediation
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -642,8 +646,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 3a764fffa..6c2cebe0a 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -596,10 +596,14 @@ $ARGUMENTS
        ```bash
        "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision
        ```
-     - On reply, record `--type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → hold each approved file and change as `SENSITIVE_APPROVED`.
-     - **If** the answer is `Stop` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
-     - **Else** → answer in plain text, ask again and record the wait.
+     - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+     - **If** the answer is `Approve` from the owner → record `--type=owner-answer` and hold each approved file and change as `SENSITIVE_APPROVED`.
+     - **If** the answer is `Approve` (from the manager in an active managed run naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows, environment or secrets files) → validate and record it with the engine first, holding each approved file and change as `SENSITIVE_APPROVED` only on exit 0 (if refused, ask the owner or stop):
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --by=manager --question="Q1 — Sensitive file: {file}" --chose="A) Approve" --step=2 --reason="{reason}" --words="{words}" --evidence="{evidence}"
+       ```
+     - **If** the answer is `Stop` → record `--type=owner-answer` → **Loop Question** steps 5-6 → **STOP**, never the **Failure Path**.
+     - **Else** → record `--type=owner-answer`, answer in plain text, ask again and record the wait.
 6. Route:
    - **If** `DEBUG_MODE` = SOAK → Step 8.
    - **Else** → Step 7.
@@ -646,8 +650,8 @@ Clear `SENSITIVE_APPROVED` on entry.
    Read: `{CI_SELECTION_FILE}`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-input-*.md`, the current-generation `context-*` artifacts recorded in Step 4, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-{NORMAL_ATTEMPT}-log.md`.
-2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check and `**Q1 — Sensitive file:**` for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
-   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision; never CI workflows or environment files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
+2. **If** the soak log has an unresolved `Sensitive files: {file} not approved` block (no later `DONE`) → run Step 6 sub-step 5's headless check, `**Q1 — Sensitive file:**` prompt, and engine-enforced approval recording for that file and change with handover ending `resumes at Step 8.`, never the **Failure Path**:
+   - **If** `Approve` (from the owner, or in an active managed run from the manager naming the owner's words and decision link for an edit that carries out an earlier owner decision, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never CI workflows, environment or secrets files) → set `SENSITIVE_APPROVED` to that file and change only → re-run sub-step 1.
 3. Finish. The row carries the active run's soak attempt:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-failure-soak --field=ciGeneration={CI_GENERATION} --attempt-of=debug-run-tests:current --count-field=soakAttempt=debug-failure-soak:next --agent=bkit-debug-failure-soak --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-<attempt>-log.md" --message="fix({FID}): soak <done>" --done-fallback="soak attempt <attempt>" --verbose-ci-local --number=8 --post --title="Failure Remediate Soak"
diff --git a/DETAILS.md b/DETAILS.md
index 97e9740ff..7dd5a86a7 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2928 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2929 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 32489aa4b..d131c0820 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -37,7 +37,7 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -1055,21 +1055,99 @@ export const decisionsCommand = {
                     type: "string",
                     help: "the Project Goals goal that decided, required with --step=6",
                 },
+                {
+                    name: "by",
+                    type: "string",
+                    help: "worker | manager (default worker); --by=manager records a debug sensitive-file approval in an active managed run",
+                },
+                {
+                    name: "words",
+                    type: "string",
+                    help: "--by=manager: the owner's exact words from the decision being carried out",
+                },
                 {
                     name: "evidence",
                     type: "string",
-                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given: repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given, and for --by=manager (owner-decided evidence only): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
                 },
             ],
             output: { recorded: "the number of rows appended" },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl is missing or has a malformed line; nothing written",
+                [EXIT_OWNER_ONLY]: "a manager sensitive-file approval named a CI workflow, environment or secrets file; nothing written",
             },
             run: (ctx) => {
                 const f = ctx.flags;
                 const status = path.resolve(ctx.cwd, String(f.file));
                 const fromGrill = f.fromGrill;
                 const fromSettled = f.fromSettled;
+                const by = f.by === undefined ? "worker" : String(f.by);
+                if (by !== "worker" && by !== "manager")
+                    throw new CommandError(EXIT.USAGE, `--by must be worker or manager, not ${by}`);
+                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                const relArtifact = (value) => {
+                    const rel = path.relative(top, path.resolve(top, value));
+                    if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
+                        throw new CommandError(EXIT.USAGE, `--artifact ${value} must be a path inside the repo, relative to its top`);
+                    return rel;
+                };
+                if (by === "manager") {
+                    if (fromGrill !== undefined || fromSettled !== undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager cannot be given with --from-grill or --from-settled");
+                    const workflow = typeof f.workflow === "string" ? f.workflow : "";
+                    if (workflow !== "debug")
+                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record is only for --workflow=debug, not ${workflow || "(missing)"}`);
+                    if (f.point !== undefined && f.point !== "debug.sensitive-file")
+                        throw new CommandError(EXIT.USAGE, `--by=manager on decisions record only supports point debug.sensitive-file, not ${String(f.point)}`);
+                    const fid = path.basename(path.dirname(status));
+                    if (managedRunFor(ctx.cwd, fid) === null)
+                        throw new CommandError(EXIT.USAGE, `no active managed run lists ${fid}`);
+                    if (f.step === undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager needs --step (1-6)");
+                    if (f.words === undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager needs --words (the owner's exact words)");
+                    if (f.evidence === undefined)
+                        throw new CommandError(EXIT.USAGE, "--by=manager needs --evidence (decision link or owner-decided key)");
+                    const question = lineFlag("question", f.question);
+                    const chose = lineFlag("chose", f.chose);
+                    const reason = lineFlag("reason", f.reason);
+                    const words = lineFlag("words", f.words);
+                    const evidence = validateEvidence(top, f.evidence, true);
+                    const artifact = f.artifact === undefined ? undefined : relArtifact(lineFlag("artifact", f.artifact));
+                    const stepInfo = stepFlags(f.step, f.goal);
+                    if (OWNER_ONLY_PROTECTED_PATH.test(question) ||
+                        OWNER_ONLY_PROTECTED_PATH.test(reason) ||
+                        (artifact !== undefined && OWNER_ONLY_PROTECTED_PATH.test(artifact))) {
+                        ctx.emit({ recorded: 0, refused: [{ point: "workflow:debug.sensitive-file" }] });
+                        ctx.log("only the owner may approve a CI workflow, environment or secrets file (workflow:debug.sensitive-file)");
+                        return EXIT_OWNER_ONLY;
+                    }
+                    if (!fs.existsSync(status))
+                        throw new CommandError(EXIT_NO_STATUS, `${status} does not exist`);
+                    const runtime = classifyAt(ctx.cwd);
+                    const row = {
+                        type: "decision-answer",
+                        workflow: "debug",
+                        at: statusTimestamp(),
+                        point: "debug.sensitive-file",
+                        by: "manager",
+                        why: "managed-run",
+                        runtime,
+                        question,
+                        chose,
+                        reason,
+                        words,
+                        evidence,
+                        assumed: false,
+                        ...(artifact === undefined ? {} : { artifact }),
+                        ...stepInfo,
+                    };
+                    appendStatusRows(status, [row]);
+                    ctx.emit({ recorded: 1 });
+                    return EXIT.OK;
+                }
+                if (f.words !== undefined)
+                    throw new CommandError(EXIT.USAGE, "--words is only for --by=manager");
                 if (typeof f.point !== "string" || f.point === "")
                     throw new CommandError(EXIT.USAGE, "--point is required");
                 const isSettle = SETTLE_POINTS.includes(f.point);
@@ -1097,7 +1175,6 @@ export const decisionsCommand = {
                 const workflow = typeof f.workflow === "string" ? f.workflow : "";
                 if (workflow !== point.split(".")[0])
                     throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
-                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const evidence = isSettle && fromSettled === undefined
                     ? (() => {
                         if (f.evidence === undefined)
@@ -1105,12 +1182,6 @@ export const decisionsCommand = {
                         return validateEvidence(top, f.evidence);
                     })()
                     : undefined;
-                const relArtifact = (value) => {
-                    const rel = path.relative(top, path.resolve(top, value));
-                    if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
-                        throw new CommandError(EXIT.USAGE, `--artifact ${value} must be a path inside the repo, relative to its top`);
-                    return rel;
-                };
                 const runtime = classifyAt(ctx.cwd);
                 const base = {
                     type: "decision-answer",
@@ -1461,19 +1532,21 @@ export const decisionsCommand = {
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
                             const accepted = option === "Accept";
+                            const who = whoMayAnswer(readAt, file, it, option, carriedOut);
+                            const isSensitive = who.point === "workflow:build.sensitive-file";
                             answerRow(file, ctx.cwd, q, accepted
                                 ? `Accept (assumed) \u2014 ${reason} (manager, ${runtime}, ${today()})`
                                 : `${option} \u2014 ${reason} (manager, ${today()})`, "manager", {
                                 why: "managed-run",
-                                point: whoMayAnswer(readAt, file, it, option, carriedOut).point.replace(/^(?:ask|workflow):/, ""),
+                                point: who.point.replace(/^(?:ask|workflow):/, ""),
                                 question: it.title,
                                 chose: `${letterAt(it.options.indexOf(option))}) ${option}`,
                                 reason,
                                 ...why,
                                 runtime,
-                                ...(carriedOut === undefined
-                                    ? {}
-                                    : { words: carriedOut.words, evidence: carriedOut.evidence }),
+                                ...(carriedOut !== undefined && isSensitive
+                                    ? { words: carriedOut.words, evidence: carriedOut.evidence }
+                                    : {}),
                                 ...(accepted ? { assumed: true } : {}),
                                 ...(tasks.has(q) ? { fixTask: tasks.get(q) } : {}),
                             });
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 1f525e5da..3d8a9b571 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1058,7 +1058,7 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])/i;
+export const OWNER_ONLY_PROTECTED_PATH = /\.github[/\\]workflows(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.env(?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?(?=$|[\s`'")\]:,;!?.*_—–])|(?:^|[\s`'"([*_/\\])scripts[/\\]secrets(?=$|[/\\]|[^A-Za-z0-9_-])|(?:^|[\s`'"([*_/\\])\.(?:claude|cursor|codex)[/\\]bkit-cloud\.md(?=$|[\s`'")\]:,;!?.*_—–])/i;
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened)\b|\bFixable:\s*false\b/i;
 /**
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 248746a57..5352d95b2 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -273,27 +273,29 @@ function exceptionEntries(lines, fieldLines) {
     }
     return out;
 }
-/** The choice rows a workflow wrote for a choice it took without the owner, a repeated row once. */
+/** The choice rows a workflow wrote for a choice it took without the owner, keeping the latest row per file-backed `(workflow, file, q)` and deduplicating others. */
 function choiceRowsOf(rows) {
-    const seen = new Set();
-    return rows.filter((r) => {
+    const byKey = new Map();
+    const out = [];
+    for (const r of rows) {
         if (r.type !== "decision-answer" || typeof r.point !== "string")
-            return false;
+            continue;
         if (typeof r.question !== "string" || typeof r.chose !== "string")
-            return false;
-        const key = JSON.stringify([
-            r.workflow,
-            r.point,
-            r.artifact ?? r.file,
-            r.q,
-            r.question,
-            r.chose,
-        ]);
-        if (seen.has(key))
-            return false;
-        seen.add(key);
-        return true;
-    });
+            continue;
+        const isFileBacked = typeof r.file === "string" && typeof r.q === "number";
+        const key = isFileBacked
+            ? JSON.stringify(["file", r.workflow, r.file, r.q])
+            : JSON.stringify([r.workflow, r.point, r.artifact ?? r.file, r.q, r.question, r.chose]);
+        const prev = byKey.get(key);
+        if (prev !== undefined) {
+            if (isFileBacked)
+                out[prev] = r;
+            continue;
+        }
+        byKey.set(key, out.length);
+        out.push(r);
+    }
+    return out;
 }
 /** Whether a folded decision item carries an owner Accept confirmation. */
 const isOwnerAccepted = (item) => !item.assumed &&
@@ -390,9 +392,12 @@ function choiceLine(row, workflow, read, planReview) {
     }
     const words = str(row.words);
     const evidence = str(row.evidence);
-    const carriedOut = words !== undefined || evidence !== undefined
-        ? `; owner words: "${words ?? ""}"${evidence === undefined ? "" : `; decision: ${evidence}`}`
-        : "";
+    const carriedOutParts = [];
+    if (words !== undefined)
+        carriedOutParts.push(`owner words: "${words}"`);
+    if (evidence !== undefined)
+        carriedOutParts.push(`decision: ${evidence}`);
+    const carriedOut = carriedOutParts.length > 0 ? `; ${carriedOutParts.join("; ")}` : "";
     const base = `${head} taken as ${String(row.chose)}${reason}${carriedOut} ${who}.${note}`;
     if (row.assumed !== true || !point.startsWith("build."))
         return `${base}${tail}`;
@@ -662,14 +667,20 @@ export function buildSummary(input) {
             managerConcerned.add(`${rel}\0${i.n}`);
             concerns.push(`Q${i.n} in ${rel} answered by the manager, not the owner: ${i.title}`);
         }
-    for (const r of ownChoices) {
+    for (const r of choiceRowsOf(ownChoices)) {
         if (r.by !== "manager")
             continue;
         const file = str(r.file) ?? str(r.artifact) ?? "";
         const key = `${file}\0${String(r.q ?? "")}`;
         if (file !== "" && managerConcerned.has(key))
             continue;
+        if (file !== "" && typeof r.q === "number" && read(file) !== null) {
+            const foldedItem = decisionItems(read, file).find((d) => d.n === r.q);
+            if (foldedItem !== undefined && foldedItem.by !== "manager")
+                continue;
+        }
         if (r.point === "build.sensitive-file" ||
+            r.point === "debug.sensitive-file" ||
             str(r.words) !== undefined ||
             str(r.evidence) !== undefined) {
             const ev = str(r.evidence) === undefined ? "" : ` (${str(r.evidence)})`;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1de5b8da2..d66c20503 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2928 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2929 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>87 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>88 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
@@ -372,7 +372,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_decisions -->|54| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|55| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
