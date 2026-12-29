diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 70676a6be..35780bdab 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -377,10 +377,9 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 36f054c1c..76cf27121 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -379,10 +379,9 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 28be7bfad..9cfe51136 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5395,3 +5395,33 @@ it("manage prompts do not reference an undefined BKIT placeholder in Owner answe
     ).toBe(true);
   }
 });
+
+it("ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies", () => {
+  const shipConfirm = stepBody(workflow("ship"), /Confirm Assumed Items/);
+  const step3 = /\n3\. Record each reply[\s\S]*?\n4\. /.exec(shipConfirm)?.[0];
+  expect(step3, "ship Confirm Assumed Items missing step 3").toBeDefined();
+
+  const answersIdx = step3!.indexOf("decisions answers");
+  expect(answersIdx, "ship Confirm Assumed Items step 3 missing decisions answers").toBeGreaterThan(
+    -1,
+  );
+  const firstEndTurnIdx = step3!.indexOf("end turn");
+  expect(firstEndTurnIdx, "ship Confirm Assumed Items step 3 missing end turn").toBeGreaterThan(-1);
+
+  const elseIdx = step3!.indexOf("- **Else**");
+  expect(elseIdx, "ship Confirm Assumed Items step 3 missing Else branch").toBeGreaterThan(-1);
+  const elseBlock = step3!.slice(elseIdx).split(/\n\s*\n/)[0]!;
+  const elseEndTurnIdx = elseBlock.indexOf("end turn");
+  const elseEchoesBeforeEndTurn = [
+    elseEndTurnIdx > -1,
+    /\b(?:echo(?:ed|ing)?|show(?:n|ing)?|decisions answers|read back|owner['’]s words)\b/i.test(
+      elseBlock.slice(0, Math.max(0, elseEndTurnIdx)),
+    ),
+  ].every(Boolean);
+
+  const answersBeforeEndTurn = answersIdx < firstEndTurnIdx;
+  expect(
+    [answersBeforeEndTurn, elseEchoesBeforeEndTurn].some(Boolean),
+    "ship Confirm Assumed Items must echo updated files via decisions answers before Else ends the turn on partial replies",
+  ).toBe(true);
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 1da5fcf4d..2eac3c64c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -339,10 +339,9 @@ _No tracker connected, skip step._
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index f66f3b2d9..0f4204865 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -420,10 +420,9 @@ description: "Ship Feature — Autonomous merge and archive"
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index ead73856f..f43bf47fe 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -429,3 +429,4 @@
 {"schema":3,"ts":1798345872339,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798345872339}
 {"schema":3,"ts":1798353861288,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798353861288}
 {"schema":3,"ts":1798369704158,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798369704158}
+{"schema":3,"ts":1798374891205,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798374891205}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e651dcc37..e51760d37 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1480,7 +1480,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:684`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:683`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1723,7 +1723,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:684`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:683`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -11769,8 +11769,8 @@ For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title
 End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
 Then record the wait → end turn → wait for answers:
 Record each reply, then write answers (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
-**If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-**Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+**If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+**Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 Write a `needs-decision` deferral for each unconfirmed item:
 **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
 Assumed items listed (`decisions pending`)
diff --git a/.bkit/version b/.bkit/version
index 3fdce7952..201d7ea3d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "b8c25d81290a538d20ab5694396f3b25971512b23915c6dcf39d7f655d22535f",
+    ".claude/commands/bkit-ship.md": "781b0e309c36dadf71a555acea8051dc9d0f158cc8c8955fb0e22c16f0e31535",
     ".claude/agents/bkit-build-challenge-1.md": "11a8c833bb0c25ae31e279172f3645dd959b6ed30bba9112f75dd8639c61cfa6",
     ".claude/agents/bkit-build-challenge-2.md": "7712895516488bb36aba4966b55543a15feec1ca6bd64e0fe8321a03402149d8",
     ".claude/agents/bkit-build-install-skills.md": "5568042ddb6292f15356195bedeebd0deebe77091254f51748132970884e5410",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "7f4cc1015e1de43bafe0be8a4c79f79f81ca325e79d3110af6b80c79bc3de7c7",
+    ".cursor/commands/bkit-ship.md": "b9df4da2946ebdc0ea2dcaf3ba5a0f5d5d214699ea8241bbe243cf704f7744b3",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "0da78194a0cf6a6aae7467f361a33e88247e20286cfb6079547d0f6629fc266a",
+    ".opencode/commands/bkit-ship.md": "aafe9043a8c0183bcedabccd07bde0a284405c9f9c85214081aba4e9e7af404e",
     ".claude/agents/bkit-design-spike.md": "6673641d623af75ad95261069c20f7912c6fdebc27a2415b2f4075e2398dd4b6",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index e8f36af7c..09c334c21 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -375,10 +375,9 @@ description: "Ship Feature — Autonomous merge and archive"
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index fa4239573..24fc6a837 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -374,10 +374,9 @@ Ship Feature — Autonomous merge and archive
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index b59576dff..c73644fd1 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -378,10 +378,9 @@ $ARGUMENTS
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
      ```
      **If** exit non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → same command and exit check with `--reject` instead of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-
-   For each updated file, run `decisions answers --file="{WORKTREE_PATH}/{FILE}"`; show the owner's words beside each outcome.
+     Run `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and show the owner's words beside each outcome.
+   - **If** the answer is `Reject` → same command, exit check and echo with `--reject` instead of `--confirm`.
+   - **Else** → ask again once the other entries are written and echoed → record the wait (step 2) → end turn.
 
 4. Write a `needs-decision` deferral for each unconfirmed item:
    ```bash
