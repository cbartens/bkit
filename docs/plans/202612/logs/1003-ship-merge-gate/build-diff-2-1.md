diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 7234ba878..a17ca129e 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -689,7 +689,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 59a55320b..ee85e59d7 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -689,7 +689,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts b/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
index 30621eb88..a11b2f3cc 100644
--- a/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
+++ b/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
@@ -284,15 +284,23 @@ describe("bkit-ship.md — Step 10 gate-refusal re-entry is a bounded poll", ()
     );
     expect(blocks, "MERGE_ATTEMPT routing blocks").toEqual([]);
     // Every call that can refuse hands the engine the log it counts from.
-    for (const [command, flag, count] of [
-      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
-      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"', 2],
-      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
+    const gate = /"\{BKIT\}" runs gate\b/;
+    for (const [source, command, flag, count] of [
+      [shipMd, /"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
+      [step10, gate, '--record="{STATUS}"', 2],
+      [shipMd, /"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
     ] as const) {
-      const calls = fences(shipMd).filter((f) => command.test(f));
+      const calls = fences(source).filter((f) => command.test(f));
       expect(calls, String(command)).toHaveLength(count);
       for (const call of calls) expect(call).toContain(flag);
     }
+    // The one gate call outside Step 10 reads the squash commit's CI after the merge.
+    const outside = fences(shipMd)
+      .filter((f) => gate.test(f))
+      .filter((f) => !fences(step10).includes(f));
+    expect(outside, "runs gate outside Step 10").toHaveLength(1);
+    expect(outside[0]).toContain("--capstone-only");
+    expect(outside[0]).toContain('--record="{STATUS}"');
     expect(shipMd).not.toMatch(/MERGE_ATTEMPT=\$|\bjq\b[^\n]*ship-gate-refusal/);
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/runs.test.ts b/.bkit/core/engine/commands/workflow/runs.test.ts
index 7b2dcc6fd..b3d54178a 100644
--- a/.bkit/core/engine/commands/workflow/runs.test.ts
+++ b/.bkit/core/engine/commands/workflow/runs.test.ts
@@ -2205,14 +2205,25 @@ describe("bkit runs gate", () => {
     r = await revalidate();
     expect(r.code).toBe(80);
     expect(r.json).toMatchObject({ next: null });
-    fakeGhBin({
-      "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
-      "repo-view": "example/example",
-      "run-list": "EXIT:4",
-    });
+    // A `gh` that answers the PR query once and is gone when the probe polls.
+    const vanishing = tmp("bkit-vanishing-gh-");
+    const script = path.join(vanishing, "response.sh");
+    fs.writeFileSync(
+      script,
+      [
+        "#!/bin/sh",
+        '[ "$1 $2" = "pr view" ] || exit 1',
+        `/bin/rm "${vanishing}/gh"`,
+        `printf '%s' '${JSON.stringify(openPr({ headRefOid: "moved-head" }))}'`,
+      ].join("\n"),
+    );
+    fs.symlinkSync(FIXTURE_GH, path.join(vanishing, "gh"));
+    // The fixture `gh` starts through `env bash`.
+    fs.symlinkSync("/bin/bash", path.join(vanishing, "bash"));
+    env({ PATH: vanishing, BKIT_FAKE_TOOL_SCRIPT: script });
     r = await revalidate();
     expect(r.code).toBe(80);
-    expect(r.json).toMatchObject({ next: null });
+    expect(r.json).toMatchObject({ next: null, revalidated: true });
 
     env({ PATH: tmp() });
     for (const args of [["--head=green-capstone"], ["--pr=7"]]) {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index df2c56bc7..324f2dc28 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -649,7 +649,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index a8270cbce..60fe62464 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -730,7 +730,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 38a4b4ed7..5cbf2a619 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12027,7 +12027,7 @@ CI re-validated (`runs revalidate`)
 **If** `next` = ask → **Merge Question**.
 **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
 **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-**If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+**If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
 **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
 **If** `next` = ask (a used-up limit) → **Merge Question**.
 **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
diff --git a/.bkit/version b/.bkit/version
index 01667dd02..f76e8f081 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "b3b0993ff98c167a40765274e152fd7f6d1f6b3f7cfb6ad94e3fae564db1ef5d",
     ".claude/commands/bkit-design.md": "b23669ba4fd40b8b5b0f9d920795bef8c723b8e1d552eef9a979d9f1980a67af",
     ".claude/commands/bkit-plan.md": "9ecb3863174e11ef142cfcd13c6d20a7131cdf865242919dcd69890b246f34f6",
-    ".claude/commands/bkit-ship.md": "dbc41fa472ef8d7f003ec76c325a3431fe757e5df49265cd972a5dbb7e96e098",
+    ".claude/commands/bkit-ship.md": "ae8732be9e3936cd57110736e0ec6d876c9fb2dbd03dc70e8290213a3d9425c2",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "c92186f72e9d5dc8b2855bf34ad6ff992321cf027e2fe4c978d318d6de373c8b",
     ".cursor/commands/bkit-design.md": "2d665fadb1be6f2175b606e2467b7ee37bfd9a5323bff54db325f66be9177962",
     ".cursor/commands/bkit-plan.md": "8543432fda7c4e431e6b50b3897b339e9da3b853ed61286387c723d38a1ebe10",
-    ".cursor/commands/bkit-ship.md": "c8a228efdd3aa7b2328b49cf3d1ac68d8f720c6470df3e520af70850f301e894",
+    ".cursor/commands/bkit-ship.md": "ca9fd2e4c6a105820f7ee0bb8dc29a10a35527dbe9a46df992ac64fefa8c7643",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "5214114aa566ad20b10294a485fc37c86c7b82bcb7fe873db4ce0645daf642f3",
     ".opencode/commands/bkit-design.md": "ea07dae7c2ad748e292d1c85ee25d5a7cc0572ed8b22b615ac833ef8743859f8",
     ".opencode/commands/bkit-plan.md": "7f2b81f1ec8b0696d1f24f4ab8ad1281dabaccd953588a18ad960d04c96393bd",
-    ".opencode/commands/bkit-ship.md": "804d1ec9deedac4477a501f3bf75832e155e8887c4fb6ea831f317e05b8a5494",
+    ".opencode/commands/bkit-ship.md": "af3fdd1604df5325115304e8c6a7d9191f93cc4343889972f82d5a75b359a34f",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 9289175d4..68fa7be39 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -685,7 +685,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 5d8757f8b..15f378fd7 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -684,7 +684,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 27e27bd24..edd939f43 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -688,7 +688,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Route on the printed `next`:
    - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
    - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.
    - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
      "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 186384a13..f52e53f5b 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "manager-approves-edits-carrying-out-owner-decision (by owner, https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762): the tests and verify prompts accept the same approvals as the other build prompts"
   },
   "workflows": {
-    "ceiling": 58900,
+    "ceiling": 58898,
     "reason": "1192: merge dev + raised fix-loop tier wording (Q224 A, Q229 A, Q232 A)"
   }
 }
