diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index d0d3d852e..8a5d87026 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -275,13 +275,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -289,12 +289,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 7a8da8029..57f97e78d 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -276,13 +276,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -290,12 +290,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 6e1282abe..182cc076d 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1580,6 +1580,26 @@ describe("build", () => {
     );
   });
 
+  it("Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now", () => {
+    const pause = section(build, /Decision Pause/);
+    const step5 = pause.slice(
+      pause.indexOf("5. Apply each decision"),
+      pause.indexOf("6. Write the decisions"),
+    );
+    const answering = step5.indexOf("--by=owner --file=");
+    const lone = step5.indexOf('decisions apply --file="');
+    expect(answering).toBeGreaterThanOrEqual(0);
+    expect(lone).toBeGreaterThan(answering);
+    // The text between the answering block and the lone block names the check that picks the form.
+    const between = step5.slice(step5.indexOf("```", answering + 1) + 3, lone);
+    expect(between).toContain("decisions answers");
+    expect(between).toContain("`Fix now`");
+    expect(between).toMatch(/already lists/);
+    expect(between).toMatch(/\*\*If\*\*/);
+    expect(between).toMatch(/\*\*Else\*\*/);
+    expect(between).not.toMatch(/^\s*Otherwise:\s*$/m);
+  });
+
   it("Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check", () => {
     const pause = section(build, /Decision Pause/);
     const step5 = pause.slice(
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 5c52dc65f..e36956eeb 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -263,13 +263,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -277,12 +277,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 58101b50c..d1d826698 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -291,13 +291,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -305,12 +305,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8c80a68a3..e1b8f6480 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10881,17 +10881,17 @@ The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a secon
 **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
 **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
 **Fix now**:
-Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
 **If** the item is a challenge task → rewrite that task in place to the owner's direction:
 Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
 Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
 Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-Keep the task open. Step 7 builds the rewritten block.
+Keep it open; Step 7 builds it.
 **Else** → write a new task block:
 Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
 Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-Shape the task by the owner's direction, when the owner gave one.
+Shape it by the owner's direction, if given.
 Place it:
 **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
 **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
@@ -11092,7 +11092,8 @@ Lock released
 PR created
 **If** the file is a reopened `DECIDED` / `ASSUMED` one → an item `"{BKIT}" decisions answers --file=…` lists as answered was applied in an earlier pass: write nothing already written — no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`; a plan tick already made stays.
 **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
+**If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
 **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.bkit/version b/.bkit/version
index e6d4bdf6e..d3022655a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "0a557c4b7c9bf214b8d05fb04cce7fd3a5b17d1bd9b3a6d435c4b83763e924b0",
+    ".claude/commands/bkit-build.md": "6478d7568c6c4b4c323b20110d8c9491acb7d98e5eef5ddbfeb2c36cca1b8d7b",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "0a2089947b6c75281a20c8eb60623917a3dd9bda3fbc192584f5e908fa304447",
+    ".cursor/commands/bkit-build.md": "daa6a25fa55ca78370b801b8668a427110cb0b745d10fb4d627247aa83a4f16b",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "c8e1bd145863438641a618826257e708e397ab047c880dcc447ddaddf268d65d",
+    ".opencode/commands/bkit-build.md": "7ad337ea0eca82a57f519a3896f0b0e4c695a2979f25604472d9e073d2976054",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 40c8d3cfb..93eca315a 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -272,13 +272,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -286,12 +286,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 79faa5c6a..7380c2e55 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -271,13 +271,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -285,12 +285,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 4cc1b5137..8e0217fea 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -275,13 +275,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
-     - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
-     - Before `tests plan-check`, record the fix task `{N}`. For an answer given in this call:
+     - Before `tests plan-check`, record the fix task `{N}`. Owner's step-4 answer:
        ```bash
        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
        ```
-       Otherwise:
+       **If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:
        ```bash
        "{BKIT}" decisions apply --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --fix-task=Q{n}={N}
        ```
@@ -289,12 +289,12 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
-       - Keep the task open. Step 7 builds the rewritten block.
+       - Keep it open; Step 7 builds it.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
-       - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
-       - Shape the task by the owner's direction, when the owner gave one.
+       - Shape it by the owner's direction, if given.
        - Place it:
          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index bc0eee489..145d05689 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -706,3 +706,4 @@
 {"schema":3,"ts":1797153731675,"firstTs":1797153731675,"updates":1,"kind":"deferral","key":"1198-compaction-signals-pager-dashboard","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (a pager, hosted dashboard or log drain for the new signals)","docs/observability.md § Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Pager, hosted dashboard or log drain for the compaction-advice signals","description":"The 1198 design records compaction advice, unadvised crossings and unreadable sizes in status.jsonl, stderr and bkit stats. bkit runs no pager, hosted dashboard or log drain (docs/observability.md § Scope), so alerting on these signals stays out of scope.","status":"OPEN"}
 {"schema":3,"ts":1797153731676,"firstTs":1797153731676,"updates":1,"kind":"deferral","key":"1198-cursor-live-context-size-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (automatic Cursor /summarize and any Cursor recommendation)","docs/plans/202612/logs/1198-use-one-compaction/design-spike.md","690"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Read a live Cursor chat's context size so bkit can recommend or trigger /summarize at the window","description":"Blocker: Cursor exposes no local token count for a chat. The 1198 spike found that a Cursor agent shell names the chat (CURSOR_CONVERSATION_ID, AGENT_TRANSCRIPTS) but neither the transcripts nor the chat store hold token counts, hook token numbers are per-loop sums, and a stop-hook followup_message /summarize reaches the model as plain text on the Cursor CLI. Codex needs no reading (it has its own setting); opencode is now readable through opencode.db. Recheck on #690 when Cursor documents a size source or a supported summarize call for the open chat.","status":"OPEN"}
 {"schema":3,"ts":1797153739963,"firstTs":1797151248853,"updates":2,"kind":"deferral","key":"1198-compaction-advice-antigravity-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","https://github.com/cbartens/bkit/issues/1198","1046","https://github.com/cbartens/bkit/issues/1046","docs/plans/202612/logs/1198-use-one-compaction/design-v1-draft.md § Out of Scope (recommendations inside Antigravity subagents and swarm workers)","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (recommendations inside Antigravity subagents and swarm workers)","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Report Antigravity subagent and swarm-worker context sizes against bkit.autoCompactWindow","description":"The 1198 design leaves Antigravity subagents and swarm workers as a documented limitation: bkit does not know their conversation ids, they never run step verbs, and only a user can run /compact. Once child-conversation discovery from #1046 exists, the orchestrator could report workers that crossed the window in the status log and progress comment.","status":"OPEN"}
+{"schema":3,"ts":1797220893511,"firstTs":1797220893511,"updates":1,"kind":"deferral","key":"1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1125-79facc62","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1214-build-recording-fix"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A worker that passes `--by=headless --point=build.verify` or `--by=rerun` with a lone `--fix-task=Q2=31` gets no refusal: the headless branch returns before the new check, re-applies the recommendations and exits 0 with no `fixTask` recorded, and rerun on an open `Gate: FAIL` loop pause appends a `Try again` row for Q1, though Success Criterion 2 says any lone `--fix-task` passed with `--by` is a usage error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1125: A worker that passes `--by=headless --point=build.verify` or `--by=rerun` with a lone `--fix-task=Q2=31` gets no refusal: the headless branch returns before the new check, re-applies the recommendations and exits 0 with no `fixTask` recorded, and rerun on an open `Gate: FAIL` loop pause appends a `Try again` row for Q1, though Success Criterion 2 says any lone `--fix-task` passed with `--by` is a usage error. Done when: The owner decides which part of the plan governs, because the plan says both and no agent can choose between them. Success Criterion 2 says \"A lone `--fix-task` passed together with `--by` is a usage error\". The Open Questions assumption says `--by=headless` and `--by=rerun` keep ignoring a stray `--fix-task`, and that box is unticked. Then either the lone-form refusal runs before the `by === \"headless\"` branch and covers every `--by` value, or Success Criterion 2 and the test name say `--by=owner`.","source":".bkit/core/engine/commands/workflow/decisions.ts:1125","status":"OPEN"}
