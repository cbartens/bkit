diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index daabd30b5..031966d1e 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -723,7 +723,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a9024e303..f4c1d9134 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -723,7 +723,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 71192749d..065c7e8d1 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -136,6 +136,11 @@ function nextArms(block: string, value: string): string[] {
   const lead = new RegExp(
     `^(\\s*)- \\*\\*If\\*\\*.*\`(?:next|MERGE_NEXT)\`.*(?<![\\w-])${value}(?![\\w-])`,
   );
+  return bulletArms(block, lead);
+}
+
+/** Each bullet matching `lead`, whose first group is its indent, with its nested lines. */
+function bulletArms(block: string, lead: RegExp): string[] {
   const lines = block.split("\n");
   return lines.flatMap((line, i) => {
     const indent = lead.exec(line)?.[1]?.length;
@@ -895,6 +900,29 @@ describe("bkit-ship.md — build-challenge remediation regressions", () => {
       expect(lines.join("\n")).toContain("Failure Path");
     }
   });
+
+  it("Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed", () => {
+    const step10 = section(readShip(), /^## .*Step 10 —/, /^## /);
+    const sub2 = section(step10, /^2\. /, /^3\. /);
+    const arm = bulletArms(sub2, /^(\s*)- \*\*If\*\* exit 0, 5\b/).join("\n");
+    expect(arm, "no gh-backed result arm in sub-step 2").not.toBe("");
+    const sentences = arm.split(/\n|(?<=[.;])\s+/);
+
+    // `mergePr` and `mergeRoute` (prs.ts) print these three on a merged, revalidate, integrate
+    // and stop result. The limit fields are left out of a merged PR's result.
+    const failing = sentences
+      .filter((s) => /\b(?:missing|absent|without|no|not printed)\b/i.test(s))
+      .filter((s) => s.includes("Failure Path"));
+    expect(failing, "no rule for a result that lacks a field").not.toEqual([]);
+    for (const sentence of failing) {
+      for (const field of ["`next`", "`verdict`", "`failures`"]) expect(sentence).toContain(field);
+      expect(sentence).not.toMatch(/sub-step 1|`(?:merge(?:Rounds|Max|Ask)|limitNext)`/);
+    }
+
+    const held = sentences.filter((s) => s.includes("sub-step 1")).join(" ");
+    expect(held, "the arm no longer holds the sub-step 1 fields").toMatch(/\bprinted\b/);
+    expect(held).toMatch(/\b(?:not null|non-null)\b/);
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index a75122f08..34ca0c733 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -678,7 +678,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 2007cc33e..224e77b05 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -766,7 +766,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e33044555..67a3df53b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12095,7 +12095,7 @@ Reconciled feature-code state compared with recorded sweep coverage
 Read the latest successful `ship-feature-coverage` row for `step=ship-update-docs` from `{STATUS}`. **If** its recorded feature-code state matches `FEATURE_CODE_STATE` and the docs artifact exists → reuse it and skip sub-steps 1-3. **If** the state changed, differs or is missing → run the docs agent again. Always refresh the summary in sub-step 4.
 **If** `RECONCILE_REQUIRED` = true → clear it → Step 3 before validation. A previous `DONE` row alone never proves coverage of imported feature code.
 **If** exit 80 **or** `runtimeGithubCli` = false → read the PR, Actions and `dev`-vs-`VALIDATED_HEAD` comparison via MCP. The engine must establish `base.ref` = `dev`; a mismatch takes **Failure Path**. Write `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", pr, ci: { workflowRuns, jobs }, base: { ref: "dev", sha, comparedHead, status } }` to `{OUTBOX}/ship-gate-facts.json` with full Actions payloads, every jobs page, fresh `base.sha`, run `id` / `path` (or `workflow_id`) / `head_sha` / `head_branch` matching `VALIDATED_HEAD` and `headRefName`, and job `run_id` / `head_sha`. Reread the PR and base, record the fallback transition, and fail on missing or mismatched evidence before re-running:
-**If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+**If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
 **If** exit 80 **or** `runtimeGithubCli` = false:
 Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
 **If** the gate refuses → take sub-step 1's route.
diff --git a/.bkit/version b/.bkit/version
index 813453c0c..6c5445824 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "7084a5d59cb5bc9be1a9c1acef3910f67abfc675bbb1df708b7c0b07aba94c54",
     ".claude/commands/bkit-design.md": "0e29c4b8869d1810b8fdc042d42c5f6c02b62aefe4a467415980b6c42cece308",
     ".claude/commands/bkit-plan.md": "8617ef4f0faaddf968287c20dff331698c08af1f1de1198f40761541f7f84470",
-    ".claude/commands/bkit-ship.md": "b862ffa6601f428b115d1bb737206908e5f6ce9a6c8656c4d486d364a309c755",
+    ".claude/commands/bkit-ship.md": "021a463f0e46f74a22dfc0b14cfaa10a0d7662645b46049e7984b12a4dfe23f0",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "3c18792361f10e1254fa739b6db83bf2f7a68340b388d9fcbfe465ada79859e1",
     ".cursor/commands/bkit-design.md": "041ab1ae4a26e02564092797b6daa160aa9f85c9dd8113698cb2e082f51cb27a",
     ".cursor/commands/bkit-plan.md": "397e5c6df3ad1e89eac1e800222be4677d72c0afcfe6de4076dd698ef919e00f",
-    ".cursor/commands/bkit-ship.md": "495db87687cff718f0a47f37be0d3f6709a6b80b3ae8df576d67e3e258aaf0c9",
+    ".cursor/commands/bkit-ship.md": "858d48fca060c569817767164d17464fbf8cbe35874fb3fd5ceac6987953c5f1",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "f04d2fbf671b2c542ec2ee6d55f2c54e8345bdeed198753ccde6231f31b9a6d3",
     ".opencode/commands/bkit-design.md": "74888e31d2a6b9b79db66095f8badbc8d531cb19e535977cbc9b8ee94586ea8c",
     ".opencode/commands/bkit-plan.md": "45d12fb233a1a22d3e24f664025eb3aa195539e46dda5fbcc3b4abfdf65f4f2d",
-    ".opencode/commands/bkit-ship.md": "a18fe8dd9af295c99ed0b60f3cb5da3053d360a2df936bf931431e61118251ae",
+    ".opencode/commands/bkit-ship.md": "dcaca663c612d2da8f4b87a592d1ecf8ef47cb7e7e36464ecf3edd4637082194",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index d040c5b37..9b374310b 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -719,7 +719,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 62eaeb2b8..d15ab320e 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -718,7 +718,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index e725fc262..633ce77ae 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -722,7 +722,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and sub-step 1's printed, non-null fields → sub-step 3. Missing `next`/`verdict`/`failures` field → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
