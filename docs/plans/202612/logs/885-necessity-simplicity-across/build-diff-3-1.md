diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-1.md b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
index d745bb9b4..512c63594 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
@@ -72,7 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 61318b993..cb965da34 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3603,6 +3603,8 @@ describe("plan reviewer smaller-alternative finding", () => {
     expect(line, "no smaller-alternative line").toBeDefined();
     expect(line!).toMatch(/source design/i);
     expect(line!).toMatch(/already/i);
+    expect(line!).toMatch(/already asks/i);
+    expect(line!).toMatch(/owner decision/i);
     expect(line!).toContain("Open Questions & Assumptions");
   });
 });
diff --git a/.bkit/core/engine/tools/instructions-coverage.test.ts b/.bkit/core/engine/tools/instructions-coverage.test.ts
index 561eb83c8..e3dd776d1 100644
--- a/.bkit/core/engine/tools/instructions-coverage.test.ts
+++ b/.bkit/core/engine/tools/instructions-coverage.test.ts
@@ -420,13 +420,13 @@ describe("smallest-change review lines and the build challenger", () => {
   });
 
   it("bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause", () => {
-    const sections = STORE.split(/^### /m).filter((sec) =>
-      /^- carriers:.*`bkit-build-challenge-2`/m.test(sec),
+    const section = STORE.split(/^### /m).find((sec) =>
+      sec.startsWith("challenge-low-no-real-path\n"),
     );
-    expect(sections.length).toBeGreaterThan(0);
-    const text = sections.join("\n");
-    expect(text).toMatch(/untrusted|attacker/i);
-    expect(text).toMatch(/unobserved|not (been )?(seen|exploited)|nobody has (seen|exploited)/i);
-    expect(text).toMatch(/diff leaves|code the diff/i);
+    expect(section, "no challenge-low-no-real-path clause").toBeDefined();
+    expect(section!).toMatch(/^- carriers: prompt `bkit-build-challenge-\*`$/m);
+    expect(section!).toMatch(/in the code the diff leaves/);
+    expect(section!).toMatch(/accidental, attacker-triggered or untrusted-input path/);
+    expect(section!).toMatch(/even unobserved, keeps its `severity`/);
   });
 });
diff --git a/.bkit/core/prompts/bkit-plan-review-1.md b/.bkit/core/prompts/bkit-plan-review-1.md
index fffdbec6f..f8bc4a3a2 100644
--- a/.bkit/core/prompts/bkit-plan-review-1.md
+++ b/.bkit/core/prompts/bkit-plan-review-1.md
@@ -74,7 +74,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 0dd513c42..11b175a41 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12394,7 +12394,7 @@ Each design section maps to a plan task or an out-of-scope note, its `Out of Sco
 Drift: a plan task that contradicts its source design → `CRITICAL`.
 [check-gotchas-first] Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
 Generate alternatives, and identify risks, edge cases and missing considerations.
-[smallest-change] A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+[smallest-change] A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 Check each consumed artefact:
 An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/version b/.bkit/version
index c8df09ce2..ed976522b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -35,7 +35,7 @@
     ".claude/agents/bkit-design-review-2.md": "18de53e00c21e33e451d341cbaa0fa61b416206f53b8e0f2a1013b143e4f930a",
     ".claude/agents/bkit-design-update.md": "0ef38de240d991a12e56c427ede59b6876e56b520940c6e281e1dd40c4e21b34",
     ".claude/agents/bkit-plan-generate.md": "47feeb2f8f0dbdcfdb9a42a63d100182cd3048de797d4a93fef7277775a6c2d1",
-    ".claude/agents/bkit-plan-review-1.md": "3644873f8ec3c3ec0f44090002bcd86fb4899e21fe76bc0902a9e7f217b2c4ba",
+    ".claude/agents/bkit-plan-review-1.md": "fc9e69ff1980990fed33a0e496eca9a33dd48f130bbdc3f0616b4a471cc5e77f",
     ".claude/agents/bkit-plan-review-2.md": "299374e28440fc9c8ed2c0577f3011a75f68fb26c468ad0b77d6e7b9a4b0d32f",
     ".claude/agents/bkit-plan-update.md": "4805b8816ad2ff0419a9afa1595045e5af4d9378a935c7430ce9a20b6a6b736d",
     ".claude/agents/bkit-ship-conflict-resolve.md": "4dfd5576960d2f7d729d9caa8520807e4d4d421f2e4fff4c9dd592fa7a5e4e4f",
@@ -67,7 +67,7 @@
     ".cursor/agents/bkit-design-review-2.md": "04aababdd63710049c4a9a8d294fb68131d30df8dbc42950be776af6986d4e56",
     ".cursor/agents/bkit-design-update.md": "367f2a85d776cbd121d01cbcc2148812c4aa74f9befc5e640e658e0891f49502",
     ".cursor/agents/bkit-plan-generate.md": "a63c99797dfb36153b03790e914eb12f05f51fd2d0db037ae2889bdcb8b37294",
-    ".cursor/agents/bkit-plan-review-1.md": "c831ad68817b620b86bdfbfeab86e36bef85f5747ecc0fffbf5997e8ee6cb5cb",
+    ".cursor/agents/bkit-plan-review-1.md": "4608e98708f3c140d808418ad24212f31eb6cb4aa6ccaacdcac08452ebc3d145",
     ".cursor/agents/bkit-plan-review-2.md": "fe0385c810727caccfec3882f5eaa9c226cfb533ce2c6f79d145bbd37298053b",
     ".cursor/agents/bkit-plan-update.md": "a0927e960f8e07cb000eeaa591b13f097403d1ee098f80e9c45bc6af96df288f",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "3342eda5fcc49dfb866c5a46b1c4877811b1bbd9afe213b321bd1ca32f7ed41e",
@@ -93,7 +93,7 @@
     ".opencode/agents/bkit-design-review-2.md": "d88e45a75ef53ca34e63d13cc323e05f13f9d65f54eaa4e8ec33dfd48d1c6fdb",
     ".opencode/agents/bkit-design-update.md": "6eeee56cfd3806c5da2d0efa35d0f92cfee41e0d6894c5f0973c12aba38ab7ff",
     ".opencode/agents/bkit-plan-generate.md": "b764e4ba3060040f8b497d985bbb32437564e8da423a3dd8ca6aad54f24e1c2f",
-    ".opencode/agents/bkit-plan-review-1.md": "fbb6d3b42a26fa759c7374c720bd92373cc62e75d01102baaba4808191292ab7",
+    ".opencode/agents/bkit-plan-review-1.md": "b0cfeb543254690526c1219bfc2a403ed1613055bad75319dc3bba9eae62f850",
     ".opencode/agents/bkit-plan-review-2.md": "ea471fced63f3e2a46d43886bef3f0b1ab923896e069ced9c3c547811c02b553",
     ".opencode/agents/bkit-plan-update.md": "167a511cd9b6ec110495fec376a5e5d17fe949c805d6d33ae3c35fff0bcbc16d",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "3028240455880f78f5a0bc6eeff910eb4f953577cd5724465d9fda39e2892b6b",
@@ -134,7 +134,7 @@
     ".codex/agents/bkit-design-spike.toml": "9b66b786be2ffaadf15040a11ab4476e4af90cc9f14c436e3216c05baf8f92c9",
     ".codex/agents/bkit-design-update.toml": "de792ce0ae1b3e396a766d3fc0f5085fb8182917c0b63b3a95ee2a9a3b2248ad",
     ".codex/agents/bkit-plan-generate.toml": "06d09ef826bc32a97956d688d66de12f77ad784aca73ef1ebd4a5edbc746b704",
-    ".codex/agents/bkit-plan-review-1.toml": "8b5682edb0d460a60cb58f82e2fc507869a06a89c0db5b8be490bb20da38baeb",
+    ".codex/agents/bkit-plan-review-1.toml": "1ab755219cecd8f76974afe3f356bc1115db89108dac06cb7c8885d6721f027b",
     ".codex/agents/bkit-plan-review-2.toml": "9a658f9756c594747de6bd37c33b630727197e1369662f0a17e45acb704e16e6",
     ".codex/agents/bkit-plan-update.toml": "8ae65e638b115dbf81918ee99a6019a8f5be9b1ef5608a45341df8fb734103dd",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "4732035a9dc1af3b7199060bd4ba6e5fbd7f56ab30cb1daee96853ca12415cbd",
diff --git a/.claude/agents/bkit-plan-review-1.md b/.claude/agents/bkit-plan-review-1.md
index e419109c9..7aa3534ec 100644
--- a/.claude/agents/bkit-plan-review-1.md
+++ b/.claude/agents/bkit-plan-review-1.md
@@ -75,7 +75,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.codex/agents/bkit-plan-review-1.toml b/.codex/agents/bkit-plan-review-1.toml
index 422238193..c55d2d287 100644
--- a/.codex/agents/bkit-plan-review-1.toml
+++ b/.codex/agents/bkit-plan-review-1.toml
@@ -63,7 +63,7 @@ developer_instructions = """
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.cursor/agents/bkit-plan-review-1.md b/.cursor/agents/bkit-plan-review-1.md
index 865f1d563..ec07ec9a5 100644
--- a/.cursor/agents/bkit-plan-review-1.md
+++ b/.cursor/agents/bkit-plan-review-1.md
@@ -72,7 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.opencode/agents/bkit-plan-review-1.md b/.opencode/agents/bkit-plan-review-1.md
index cf6bf9488..c3956d45b 100644
--- a/.opencode/agents/bkit-plan-review-1.md
+++ b/.opencode/agents/bkit-plan-review-1.md
@@ -73,7 +73,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already settles it.
+   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design exists, an owner decision or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
