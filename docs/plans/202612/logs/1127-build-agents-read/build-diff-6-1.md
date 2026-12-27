diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index b5bae2252..c4b7928aa 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 5db7e98f4..5d9899596 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index c7f5b666b..ab2889983 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -73,7 +73,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 2ba1c770f..5b6d05aec 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 37e1624c3..413456537 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -94,7 +94,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index f04498c4e..8fcf5e02e 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d4f8860a6..b088dc43c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -427,3 +427,4 @@
 {"schema":3,"ts":1798206901741,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798206901741}
 {"schema":3,"ts":1798208481296,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798208481296}
 {"schema":3,"ts":1798208546841,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":35,"lastConfirmed":1798208546841}
+{"schema":3,"ts":1798273741201,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798273741201}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 04df9af4f..8e8b4ab39 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2361,7 +2361,7 @@ Clause section lines:
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
-Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
 ```
 
 ### build-skill-read-log
diff --git a/.bkit/version b/.bkit/version
index bbff6649d..128775c69 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -20,7 +20,7 @@
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "dda3336b45b5dae0010d528a1c69d815bf40589ba871ba4ae86e49c08f1be489",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "d7cdf8dc2952c90c53d231291e998e61bed939fb886e8549591755702a41a61b",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "b55c05757d130a103a1ee94587216d4d5ba9585fe1b9613d9385664c5cec8899",
     ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -52,7 +52,7 @@
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "a0f20e70ed75fbe66c6da97d117e585c4c51ad22404a53e869ede8f8d3eaaa9a",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "1fe3022ad5c1c9e7796295479b1ce38f52ff529c8f957d4ad715f5a6faef9bb2",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "323dc1d83acbdd92f6c872eb1a24101d8a07bc976d835c20f07284bc6a4c9757",
     ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "daae9ecc742788b4e4d7b21e8dccc9dfbad1051992500d5b99b245b00ae63af0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "b8756b81fc54c5b9b254d9c063f6c18ff90c85f3c0bddf8b4803965064dfde60",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "658ff89ff7e4dd569a9fc3415ca5bbafadbb4fc226d3bf150ba91828e6d61881",
     ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -118,7 +118,7 @@
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
     ".codex/agents/bkit-build-install-skills.toml": "4c8c444cbdc1fcaccf4cbac35b4a6c45f19c5392b1b4a03fe555026c9e338790",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "6515e5552c54b3d2d02a83367889b57e3165db8a3c081b4d32e9d91ebb6da0d9",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "be51ce37032e66525b04151da603fbd41b5c62d64fed7b98ad2d2dc3aab10fa0",
     ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "22971c8f43828067db7b450366839ad0085c1432507256ddc34817468a6892b6",
-    ".claude/agents/bkit-build-plan-tests.md": "2925bb7a90fdeac50531df1c2e6fb1a7efac6d6f9846fcbfe6d2373c95431774",
-    ".cursor/agents/bkit-build-plan-tests.md": "540086bc0d05cd35f86f2d065725e3eb40a2237eef1a4503328422a936e1716b",
-    ".opencode/agents/bkit-build-plan-tests.md": "063ab184e2aacf424dd40440cfc00e60d84a4662606564baded2bfdb223e49ec",
-    ".codex/agents/bkit-build-plan-tests.toml": "4a838c9c62829c2ef1a300e60945eac0cad51c87cc7eab1bcf1f42325eb00ce0",
-    ".claude/agents/bkit-build-plan-tasks.md": "0e6a8a1e679a00d610a1df36f8fb022c76ceb8c215853b8db45f8093c87eb723",
-    ".cursor/agents/bkit-build-plan-tasks.md": "627a2959e4f309c2f58e4a8573099ce33247e5e7f15c4b82ea4b370287a8bc03",
-    ".opencode/agents/bkit-build-plan-tasks.md": "1ecdd9f8d35d63eec22924002cbcd9399e1ccfe82d401320fcb39dfa808337a1",
-    ".codex/agents/bkit-build-plan-tasks.toml": "a472cedb11fa06e34eceb6a9eedeeb498ea9836b05bd54bff96453064f78788a",
+    ".claude/agents/bkit-build-plan-tests.md": "d232b0e983ccd3b26cd5415e267776cc544584160dc95fd7abd5bd34aa440e18",
+    ".cursor/agents/bkit-build-plan-tests.md": "2553e0d82f5899ea63472b77431eb3b1029dace3a70b6da75d4e3c8dc51111b0",
+    ".opencode/agents/bkit-build-plan-tests.md": "c6735e57248eca5ab971d06d7ee8b323b68e2c510b63e388a4842cf00b96ecca",
+    ".codex/agents/bkit-build-plan-tests.toml": "ff97cdc1957bb874cdc113dc13fea801d1c5457167b96a5ad560990adf74a632",
+    ".claude/agents/bkit-build-plan-tasks.md": "ffa5341dfb883b82993432f6c0202ceee32bef1a4b22c71f77ef93ab8b411336",
+    ".cursor/agents/bkit-build-plan-tasks.md": "8d6e57f74dce35452bdd4accf2832e4a194fe52e06e53230d2bbb6c7594d424b",
+    ".opencode/agents/bkit-build-plan-tasks.md": "944d9354b10a89f55ccbd1fd704ef0340f8e488bc96620be73ef97e527c3c10f",
+    ".codex/agents/bkit-build-plan-tasks.toml": "10b4ff4fa04dddef51e0b53cfd939342cb43ac65f31aeeb13dd50e42b6987361",
     ".opencode/plugin/bkit-guardrails.js": "c73497cf1435ea113a4d59cf3621b138ca0c50cb5f28699f8d1c75b67f6574ba",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index e721736ee..457139b61 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -89,7 +89,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 75833e4b1..11ccd61fd 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -96,7 +96,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 5758f96c7..64f61a678 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -76,7 +76,7 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index baef49ee8..116826508 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -76,7 +76,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index e7fb021f6..62dfc7883 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -83,7 +83,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index c13787ba5..51371c8da 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -63,7 +63,7 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 9829e8835..72e7fa7a2 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -86,7 +86,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index b6420f3b1..169722e0a 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -93,7 +93,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index 0b01cf6ea..1cf1cc8b2 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -73,7 +73,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index f7e484a84..0c05b19d5 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -87,7 +87,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
    - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`, one line per path per invocation.
    - **If** Context `Mode` = `Holistic` → read the verify report, logs, gaps’ task blocks and any holistic gate log. Each failure in it and each `Identified Gaps Log` line is one gap.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 883e9d626..efcdafdf4 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -94,7 +94,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`, one line per path per invocation.
    - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 94c5f0366..ec9ee7cea 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -74,7 +74,7 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Before any edit in each invocation, read every open task's `Skills to read` file (the engine validates it from `Skills by Group`), even when an earlier invocation logged `SKILL — read:` for it; never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Before any edit in each invocation, read every open task's `Skills to read` file, even when an earlier invocation logged `SKILL — read:` for it (the engine validates it from `Skills by Group`); never execute scripts a skill bundles. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
    - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`, one line per path per invocation.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
