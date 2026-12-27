diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 74e26fcee..448fc9f08 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -327,7 +327,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 6bc5505e3..70676a6be 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -376,13 +376,13 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index ac29dc205..77ad162a2 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -75,7 +75,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `gemini-4-neon-high`, worker `gemini-4-neon-medium`, landing reviewer `gemini-4-neon-xhigh`.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 65ac0783c..818605613 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -328,7 +328,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index b435a95f0..36f054c1c 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -378,13 +378,13 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 0f6dd2426..28be7bfad 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5323,3 +5323,75 @@ it("build and ship show the owner's words beside each recorded answer", () => {
     "ship Confirm Assumed Items must show words beside the recorded outcome",
   ).toMatch(/beside/i);
 });
+
+it("ship Confirm Assumed Items runs decisions answers against WORKTREE_PATH/FILE for each updated file", () => {
+  const shipConfirm = stepBody(workflow("ship"), /Confirm Assumed Items/);
+  const step3 = /\n3\. Record each reply[\s\S]*?\n4\. /.exec(shipConfirm)?.[0];
+  expect(step3, "ship Confirm Assumed Items missing step 3").toBeDefined();
+  expect(
+    step3,
+    'ship Confirm Assumed Items must pass --file="{WORKTREE_PATH}/{FILE}" to decisions answers',
+  ).toMatch(/decisions answers[^\n]*--file="\{WORKTREE_PATH\}\/\{FILE\}"/);
+  expect(
+    step3,
+    "ship Confirm Assumed Items must not pass bare {FILE} to decisions answers",
+  ).not.toMatch(/decisions answers[^\n]*(?:--file="\{FILE\}"|on `\{FILE\}`)/);
+
+  const elseIdx = step3!.indexOf("- **Else**");
+  expect(elseIdx, "ship Confirm Assumed Items step 3 missing Else branch").toBeGreaterThan(-1);
+  const answersIdx = step3!.indexOf("decisions answers");
+  expect(answersIdx, "ship Confirm Assumed Items step 3 missing decisions answers").toBeGreaterThan(
+    -1,
+  );
+  const scopedInBranches = answersIdx < elseIdx;
+  const afterElseToAnswers = step3!.slice(elseIdx).split("\n").slice(1).join("\n");
+  const scopedPerUpdatedFile =
+    /\beach\b[^\n]*(?:updated|confirmed|rejected|confirm|reject|applied|written)|(?:updated|confirmed|rejected|confirm|reject|applied|written)[^\n]*\beach\b/i.test(
+      afterElseToAnswers,
+    );
+  expect(
+    [scopedInBranches, scopedPerUpdatedFile].some(Boolean),
+    "ship Confirm Assumed Items must scope decisions answers to each confirmed or rejected decision file",
+  ).toBe(true);
+});
+
+it("build Decision Pause guards the Owner quote and decisions answers echo on an owner answer", () => {
+  const step6 = /\n6\. Write the decisions[\s\S]*?\n7\. /.exec(
+    section(workflow("build"), /Decision Pause/),
+  )?.[0];
+  expect(step6, "build Decision Pause missing step 6").toBeDefined();
+  expect(
+    step6,
+    "build Decision Pause step 6 must guard the Owner quote and decisions answers echo with '**If** the owner answered'",
+  ).toMatch(
+    /\*\*If\*\* the owner answered →[^\n]*`Owner \(\{YYYY-MM-DD\}\):`[^\n]*decisions answers[^\n]*owner['’]s words/i,
+  );
+  expect(
+    step6,
+    "build Decision Pause step 6 must not use subject-less '**If** answered'",
+  ).not.toMatch(/\*\*If\*\* answered\b/);
+});
+
+it("manage prompts do not reference an undefined BKIT placeholder in Owner answers", () => {
+  const managePrompts = [
+    ".claude/commands/manage.md",
+    ".cursor/commands/manage.md",
+    ".opencode/commands/manage.md",
+    ".agents/plugins/bkit/skills/manage/SKILL.md",
+    ".agents/skills/manage/SKILL.md",
+  ];
+  for (const rel of managePrompts) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    const ownerAnswers = text.split("\n").find((line) => line.startsWith("**Owner answers:**"));
+    expect(ownerAnswers, `${rel}: missing **Owner answers:** line`).toBeDefined();
+    expect(ownerAnswers, `${rel}: missing decisions apply --by=owner`).toContain(
+      "decisions apply --by=owner",
+    );
+    expect(ownerAnswers, `${rel}: missing decisions answers`).toContain("decisions answers");
+    const definesBkit = /(?:[Hh]old `bkit` as `\{?BKIT\}?`|`\{?BKIT\}?`\s*=)/.test(text);
+    expect(
+      [!ownerAnswers!.includes("{BKIT}"), definesBkit].some(Boolean),
+      `${rel}: references undefined {BKIT} placeholder in Owner answers`,
+    ).toBe(true);
+  }
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index add01c721..18cc82802 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -315,7 +315,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 8dc0366f8..1da5fcf4d 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -338,13 +338,13 @@ _No tracker connected, skip step._
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index fa8a46d4d..075ffc04b 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -343,7 +343,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 3e5f0b97b..f66f3b2d9 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -419,13 +419,13 @@ description: "Ship Feature — Autonomous merge and archive"
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 19006bc64..ead73856f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -428,3 +428,4 @@
 {"schema":3,"ts":1798342994157,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798342994157}
 {"schema":3,"ts":1798345872339,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798345872339}
 {"schema":3,"ts":1798353861288,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798353861288}
+{"schema":3,"ts":1798369704158,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798369704158}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a305d34c7..e651dcc37 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11370,7 +11370,7 @@ Before `tests plan-check`, record the fix task `{N}`:
 **If** `decisions answers` already lists `Fix now` → `{ANSWER_FLAGS}` = empty.
 **Else** → `{ANSWER_FLAGS}` = `--by=owner --answer=Q{n}={letter}`.
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
-**If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+**If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 Read the takeover group whose tests are not recorded yet:
 **If** `pending` != null → record the group's tests now:
@@ -11771,7 +11771,7 @@ Then record the wait → end turn → wait for answers:
 Record each reply, then write answers (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
 **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
 **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-Write a `needs-decision` deferral for every item still not confirmed:
+Write a `needs-decision` deferral for each unconfirmed item:
 **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
 Assumed items listed (`decisions pending`)
 Asked in the session, never headless
diff --git a/.bkit/version b/.bkit/version
index aa4a2c519..3fdce7952 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "4d6ff6e8f00464fa1eb04055a9e4496677a674ae32aa26a910a57ae6479b4420",
+    ".claude/commands/bkit-build.md": "f0593e2d99b3a596270eb8c3ed725735179d8a26b08d028afd3a5ac413205589",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "938f77c4b120114982d32060d9f95f78a1a849b1933c47a8afdf221732880f35",
+    ".claude/commands/bkit-ship.md": "b8c25d81290a538d20ab5694396f3b25971512b23915c6dcf39d7f655d22535f",
     ".claude/agents/bkit-build-challenge-1.md": "11a8c833bb0c25ae31e279172f3645dd959b6ed30bba9112f75dd8639c61cfa6",
     ".claude/agents/bkit-build-challenge-2.md": "7712895516488bb36aba4966b55543a15feec1ca6bd64e0fe8321a03402149d8",
     ".claude/agents/bkit-build-install-skills.md": "5568042ddb6292f15356195bedeebd0deebe77091254f51748132970884e5410",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "626975cc3a45ccc6469a2f316331613349f9d42425005b98c08a730b12d6bab0",
+    ".cursor/commands/bkit-build.md": "b2c28864f2f129eabe6edf1985e675da7b916d1d174115d0eda7930322cf0757",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "430ef7397f04e33f82b0069bc058db4031d1aaa38c5bbf7693da25bbf65f459a",
+    ".cursor/commands/bkit-ship.md": "7f4cc1015e1de43bafe0be8a4c79f79f81ca325e79d3110af6b80c79bc3de7c7",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "69df8624209a5d3b1cb5117e901a98b34025be1cdee43af8433966533d4e4aec",
+    ".opencode/commands/bkit-build.md": "cc02e0f339d375ca2987135f71d018055fa019378ded92a48679e4e8e2ea112f",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "0af7f0db9596871a61360f353c04e9a131fca0f9a3bf2d5f501ea47be35fa075",
+    ".opencode/commands/bkit-ship.md": "0da78194a0cf6a6aae7467f361a33e88247e20286cfb6079547d0f6629fc266a",
     ".claude/agents/bkit-design-spike.md": "6673641d623af75ad95261069c20f7912c6fdebc27a2415b2f4075e2398dd4b6",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 2bd2d4225..8a25969ac 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -324,7 +324,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 084d52bfe..e8f36af7c 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -374,13 +374,13 @@ description: "Ship Feature — Autonomous merge and archive"
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index 4a8d80c77..4da713c44 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -75,7 +75,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `claude-opus-5-6` at `high`, worker `claude-opus-5-6` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 84530fdbe..76237b9dc 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -323,7 +323,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index dd53ebe22..fa4239573 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -373,13 +373,13 @@ Ship Feature — Autonomous merge and archive
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index 9846e9eb1..8a7c4b2ec 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -71,7 +71,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 
 **Models:** Manager `grok-4.7` at `high`, worker `grok-4.7` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 26041a93a..ac648571e 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -327,7 +327,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
+   **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index d05a1983d..b59576dff 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -377,13 +377,13 @@ $ARGUMENTS
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
+     **If** exit non-zero → **Failure Path**.
    - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 
-   Run `decisions answers` on `{FILE}`; show the owner's words beside each outcome.
+   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
 
-4. Write a `needs-decision` deferral for every item still not confirmed:
+4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index ecf644db8..6a39dec11 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -75,7 +75,7 @@ $ARGUMENTS
 
 **Models:** Manager, worker and landing reviewer on the installed provider's `deepseek-v4.1-flash` ID (`.bkit/prompts.md` § Orchestrators), manager at `high`, worker at `medium`. The landing reviewer is a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
