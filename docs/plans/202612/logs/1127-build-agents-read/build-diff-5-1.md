diff --git a/.agents/plugins/bkit/agents/bkit-build-install-skills.md b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
index cfcbf462b..8e7138a53 100644
--- a/.agents/plugins/bkit/agents/bkit-build-install-skills.md
+++ b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
@@ -46,7 +46,7 @@ tools:
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 709e62f07..381476ae4 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 519c6a147..daa5f989d 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -90,7 +90,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 1889e5bb2..4887b5cf7 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -71,7 +71,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 558d2a7fc..7809d81b2 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -117,6 +117,40 @@ it("checks installation and group mapping separately at Gate 6", () => {
   expect(items.length).toBeGreaterThanOrEqual(4);
 });
 
+it("bkit-build-install-skills keeps the full third-party skill quality bar", () => {
+  const installer = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-install-skills.md"),
+    "utf-8",
+  );
+  const step = installer.split(/^\d+\. /m).find((item) => item.includes("npx skills find"))!;
+  expect(step).toBeDefined();
+  expect(step).toMatch(/only when/i);
+  expect(step).toMatch(/official publisher/i);
+  expect(step).toMatch(/at least 1000 installs/);
+  expect(step).toMatch(/at least 100 stars/);
+  expect(step).toContain("Never accept an unverified personal repo");
+  // The old either-or wording accepted any "verified repo" regardless of installs.
+  expect(step).not.toMatch(/or verified repos with at least/);
+});
+
+it("holistic remediation reads only engine-validated skill paths", () => {
+  const remediation = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
+    "utf-8",
+  );
+  const holistic = remediation
+    .split("\n")
+    .filter((line) => /^(?=.*Holistic)(?=.*[Ss]kill)/.test(line));
+  expect(holistic.length).toBeGreaterThan(0);
+  for (const line of holistic) {
+    // No raw mapping read: the paths come from the group brief the engine validated.
+    expect(line).not.toMatch(/build-install-skills\.md/);
+    expect(line).not.toContain("Skills by Group");
+    expect(line).toContain("Skills to read");
+  }
+  expect(remediation).not.toMatch(/use `build-install-skills\.md`/);
+});
+
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
diff --git a/.bkit/core/prompts/bkit-build-install-skills.md b/.bkit/core/prompts/bkit-build-install-skills.md
index cf005013b..93a215e01 100644
--- a/.bkit/core/prompts/bkit-build-install-skills.md
+++ b/.bkit/core/prompts/bkit-build-install-skills.md
@@ -47,7 +47,7 @@ maxTurns: 100
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index bab9480c9..cc9225461 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,8 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index e153ff805..414def7c1 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -91,7 +91,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index d5973d714..33f86d6f7 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -72,7 +72,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 19de0843c..7db72d428 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -431,3 +431,4 @@
 {"schema":3,"ts":1798177557183,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":34,"lastConfirmed":1798177557183}
 {"schema":3,"ts":1798193580186,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":29,"lastConfirmed":1798193580186}
 {"schema":3,"ts":1798199132374,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":14,"lastConfirmed":1798199132374}
+{"schema":3,"ts":1798206901741,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798206901741}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 30a15acc1..676a3f748 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2328,7 +2328,7 @@ Clause section lines:
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
 ```
 
 ### build-skill-read-log
@@ -12133,7 +12133,7 @@ Identify the feature's technologies.
 List `.agents/skills/` folder names without reading their contents.
 Identify technologies without matching folders.
 For gaps, run `npx skills find {technology}`:
-Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
 Record each gap's best match as `{owner/repo}@{skill}`.
 Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
 Name one skill, never a bare repo, which installs the whole catalogue.
@@ -12241,7 +12241,7 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
-In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
 **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
 **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
diff --git a/.bkit/version b/.bkit/version
index 45126dab0..25a0da5e6 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -19,8 +19,8 @@
     ".claude/commands/bkit-ship.md": "440b1553d23d6868d3386b6328c2c83f7cd035a82ac145c426c94c50553487c6",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
-    ".claude/agents/bkit-build-install-skills.md": "d6ae6aae3e3bd0aca97cde738f024504f721576faed6ad07a58ca9a06d41ff6f",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "58bfe58bf89c9dabf071c3e4ff0a0ce1a6b444f9727f8184b699976aeef2e6d9",
+    ".claude/agents/bkit-build-install-skills.md": "dda3336b45b5dae0010d528a1c69d815bf40589ba871ba4ae86e49c08f1be489",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "9dbd891912f6df395728036080ace84b921ee3e1adc57160f9255e2dd0dff760",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -51,8 +51,8 @@
     ".cursor/commands/bkit-ship.md": "6d0050d48334178f1515038b099a45f1fcbb73bf48d4e10783f4d2f098f7ebf1",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
-    ".cursor/agents/bkit-build-install-skills.md": "0cf4eaeedab082e92def429485a651709f52dec71c7fcb114ab670cb42f1f497",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "231a45d105b4372ad94b18587198caab6a4a5f62c613ba7f6c24d3f9692d2bf8",
+    ".cursor/agents/bkit-build-install-skills.md": "a0f20e70ed75fbe66c6da97d117e585c4c51ad22404a53e869ede8f8d3eaaa9a",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "f487653e7dbe2ad2121fb7150b76aea97ee361f633a5642845241ecd293eef44",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -77,8 +77,8 @@
     ".cursor/agents/bkit-utility-update-documentation.md": "331877b1350d46ae28b23b29f7fa2df9bc110d176e56271d55287bbd606c510b",
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
-    ".opencode/agents/bkit-build-install-skills.md": "235121c1c8471be52b3bc8b227edc7f86d466e90b264b9a1ec56230734233485",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "222961fee6a67c8b9529daab28ef266ec66a3feb21a211c98697e50de5357e75",
+    ".opencode/agents/bkit-build-install-skills.md": "daae9ecc742788b4e4d7b21e8dccc9dfbad1051992500d5b99b245b00ae63af0",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "5892775494fadae9de1e52c4adbf310eca3a9847f38c25994d48b4c09a39560f",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -116,9 +116,9 @@
     "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
     ".codex/agents/bkit-build-challenge-1.toml": "020cd773372cd7efbe93b0c995e1f407967f062b5e7bd181168cb0bbc748e1df",
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
-    ".codex/agents/bkit-build-install-skills.toml": "ecabc97cc9f33358716feefe6aa7829c1cbeb4369eb32fe987d9727089861fcb",
+    ".codex/agents/bkit-build-install-skills.toml": "4c8c444cbdc1fcaccf4cbac35b4a6c45f19c5392b1b4a03fe555026c9e338790",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "77530cc53dc7f0c612983218be0762e0ff4bbba3c38ad1747baa77e0bc0afd3e",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "6c3267cac44e785358881f615f8650b08a2b801292f611ebcc0a20765bcc5135",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
-    ".claude/agents/bkit-build-plan-tests.md": "bf3a1f2afab02a21aebf46034a59c4570047a87360ea5140332b2f0367eb4cf2",
-    ".cursor/agents/bkit-build-plan-tests.md": "aec274025377497ba3a27e2e95dde2ab294f81736054e2ec6b4cf8095e76e8b5",
-    ".opencode/agents/bkit-build-plan-tests.md": "e6ffbab493961d5d0382231e2262c675e1ad6fa48af2b31a250af66da32ccea1",
-    ".codex/agents/bkit-build-plan-tests.toml": "6cbe35229654dd1b16a0d66b60c377628e6b83c09a585795499168fa076ecec1",
-    ".claude/agents/bkit-build-plan-tasks.md": "ff9794541382b9d45e973466124d4218f55ac8124fbc8a34ccc26038482526c6",
-    ".cursor/agents/bkit-build-plan-tasks.md": "2a02ca87633e9b040d3217204160a069d8462b4c34c8e7c23ae247c548b6de8e",
-    ".opencode/agents/bkit-build-plan-tasks.md": "6407d9a191dea5b0a6d26ce579004e4e3da45f270742472ece2542b3229faba7",
-    ".codex/agents/bkit-build-plan-tasks.toml": "aedf88defcc0694aec7d1cadef24366d48b77f01e0ae463900740304e6ec4757",
+    ".claude/agents/bkit-build-plan-tests.md": "f6c70f771efd2c25ac669732282d2ee0f442e070ba93391a12852bc61a1df3f5",
+    ".cursor/agents/bkit-build-plan-tests.md": "ab67fee5e3a27419e45c63ff842cd4051ee41e471e161adf46f0f836d65bd287",
+    ".opencode/agents/bkit-build-plan-tests.md": "829dc9b89e7a92b53f795b7557c905ab0a6d37faaf0eec8f45934fe362fa961c",
+    ".codex/agents/bkit-build-plan-tests.toml": "27b1b95ff4b6407c281d026fef304976f203727e965e6c9226c321f033d327bd",
+    ".claude/agents/bkit-build-plan-tasks.md": "fbed77d75e1ed46640ab30c0711e1af3eded02c0e0566d5632809b7e5226860d",
+    ".cursor/agents/bkit-build-plan-tasks.md": "7a0a3ed86ca6e1b62098a90cd5a890f50ca5543a460cac519d18b7fde6492994",
+    ".opencode/agents/bkit-build-plan-tasks.md": "3b79ac020e0843ab45ed59d88d480c9d3327b0f15ee718e715162b8cd3688003",
+    ".codex/agents/bkit-build-plan-tasks.toml": "4dd97a4a6deef2617fd5df23f28c796dc625c32f03a8e1cd6bf0e9c66dd48a24",
     ".opencode/plugin/bkit-guardrails.js": "50725f4d635d08cb747bada551137b55c8a71067774a2859344fc1878f83557c",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.claude/agents/bkit-build-install-skills.md b/.claude/agents/bkit-build-install-skills.md
index 41ee1c697..f0f4229f6 100644
--- a/.claude/agents/bkit-build-install-skills.md
+++ b/.claude/agents/bkit-build-install-skills.md
@@ -49,7 +49,7 @@ autoCompactWindow: 400000
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index d6f854218..f30b7d75d 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -86,8 +86,8 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 787cdce97..38a07c265 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index c1d32a317..6b73013ac 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.codex/agents/bkit-build-install-skills.toml b/.codex/agents/bkit-build-install-skills.toml
index a9d57af46..623246353 100644
--- a/.codex/agents/bkit-build-install-skills.toml
+++ b/.codex/agents/bkit-build-install-skills.toml
@@ -38,7 +38,7 @@ developer_instructions = """
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 390241364..fb81e4bc8 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -73,8 +73,8 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 1a48eb7e6..f8dbf864d 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -80,7 +80,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index efdb06dc8..e75e0e297 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -61,7 +61,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.cursor/agents/bkit-build-install-skills.md b/.cursor/agents/bkit-build-install-skills.md
index dc0720d2e..fafc89591 100644
--- a/.cursor/agents/bkit-build-install-skills.md
+++ b/.cursor/agents/bkit-build-install-skills.md
@@ -46,7 +46,7 @@ tools:
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 34a89d98e..b463a0e11 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 9df206cfa..eae8568ec 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -90,7 +90,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index b75e7e078..66608c648 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -71,7 +71,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.opencode/agents/bkit-build-install-skills.md b/.opencode/agents/bkit-build-install-skills.md
index 88ea857d7..640e27fd8 100644
--- a/.opencode/agents/bkit-build-install-skills.md
+++ b/.opencode/agents/bkit-build-install-skills.md
@@ -47,7 +47,7 @@ tools:
 4. List `.agents/skills/` folder names without reading their contents.
 5. Identify technologies without matching folders.
 6. For gaps, run `npx skills find {technology}`:
-   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars. Never accept an unverified personal repo.
    - Record each gap's best match as `{owner/repo}@{skill}`.
 7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
    - Name one skill, never a bare repo, which installs the whole catalogue.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 8ff8ba61f..a4569570e 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
-   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` for the gap's group instead, when present, and read those paths even when earlier remediation rounds logged them.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
    - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index e8bcd027f..5a5f1a430 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -91,7 +91,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 023b8518c..61c1b8513 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -72,7 +72,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
