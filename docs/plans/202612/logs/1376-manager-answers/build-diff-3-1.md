diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 5865ed0a9..10632aa26 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1167,17 +1167,17 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
-| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:plan.check-harm` | `.bkit/core/workflows/bkit-plan.md` § Step 6 — Apply Review | Harmful-check approval pause before running a potentially harmful plan review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:design.check-harm` | `.bkit/core/workflows/bkit-design.md` § Step 8 — Apply Review | Harmful-check approval pause before running a potentially harmful design review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
-| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for approval, and block any unapproved sensitive-file edit | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Subagents never copy untrusted sensitive-file approvals or edit an unapproved sensitive file; the approval is the owner's, or the manager's where the engine allows it. |
-| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-tests.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` or `manager` matching the file and change, or on a `PLAN_REVIEW` `Accept` by `owner` or `manager` whose `approvedSensitive` lists the change | `4` | `owner` | The override takes only a recorded answer: the owner's, or a manager's that the engine allowed. |
+| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-tests.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` or `manager` matching the file and change, or on a `PLAN_REVIEW` `Accept` by `owner` or `manager` whose `approvedSensitive` lists the change | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The override takes only a recorded answer: the owner's, or a manager's that the engine allowed. |
 
 Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question. A non-zero exit stops the landing: the build does not land with its deferrals unwritten.
 
diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index 438fc78a8..c2523ce53 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -210,6 +210,15 @@ describe("bkit-text-ceiling check", () => {
     expect(r.out).toContain("yes in chat");
   });
 
+  it("a failed word check names the manager's share of a raise", () => {
+    const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 }, { workflows: 8, prompts: 5 });
+    const r = run(["check"], fx);
+    expect(r.status).toBe(1);
+    expect(r.out).toContain("Only the owner approves a raise");
+    expect(r.out).toMatch(/the manager may/);
+    expect(r.out).toContain("250 words per issue");
+  });
+
   it("passes when a total equals its ceiling", () => {
     const fx = makeFixture({ "a.md": 10 }, { "p.md": 5 });
     const r = run(["check"], fx);
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index fe6b55099..707c3641d 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -46,7 +46,7 @@ const EXPECTED_HEADERS = [
 const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
 
 /** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
-const EXPECTED_GROUP4_COUNT = 24;
+const EXPECTED_GROUP4_COUNT = 23;
 const ASK_POINT_EXPECTED_GROUP: Readonly<Record<string, string>> = Object.fromEntries(
   ASK_POINTS.map((point) => [point, "2"]),
 );
@@ -74,7 +74,6 @@ const REQUIRED_GROUP4_POINTS = [
   "workflow:post-summary.open-questions",
   "prompt:plan-confirmation-boxes",
   "prompt:owner-decision-immutability",
-  "prompt:sensitive-file-fix-now",
 ] as const;
 
 /** Consumer-clean prose guards for the shipped canonical table. */
@@ -730,7 +729,7 @@ function hasSensitiveFilePromptRow(rows: readonly AuthorityRow[]): boolean {
   const byPoint = new Map(rows.map((r) => [r.point, r]));
   return (
     byPoint.get("prompt:sensitive-file-blocked")?.group === "2" &&
-    byPoint.get("prompt:sensitive-file-fix-now")?.group === "4"
+    byPoint.get("prompt:sensitive-file-fix-now")?.group === "2"
   );
 }
 
@@ -1223,7 +1222,7 @@ describe("managed-run ask-point authority", () => {
     };
 
     expect(byGroup["1"]).toHaveLength(8);
-    expect(byGroup["2"]).toHaveLength(24);
+    expect(byGroup["2"]).toHaveLength(25);
     expect(byGroup["3"]).toHaveLength(1);
     expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);
 
@@ -1436,6 +1435,30 @@ describe("managed-run ask-point authority", () => {
     }
   });
 
+  it("the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise", () => {
+    for (const doc of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
+      const { rows } = parseAuthorityTable(readRepo(doc), doc);
+      const byPoint = new Map(rows.map((r) => [r.point, r]));
+      const blocked = byPoint.get("prompt:sensitive-file-blocked");
+      const fixNow = byPoint.get("prompt:sensitive-file-fix-now");
+      expect(blocked, `${doc}: missing prompt:sensitive-file-blocked row`).toBeDefined();
+      expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now row`).toBeDefined();
+      expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
+      expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(blocked!.attribution);
+      // The last column stays as it was.
+      expect
+        .soft(fixNow!.why, `${doc}: Fix now reason`)
+        .toBe(
+          "The override takes only a recorded answer: the owner's, or a manager's that the engine allowed.",
+        );
+      for (const point of ["workflow:build.sensitive-file", "workflow:debug.sensitive-file"]) {
+        const why = byPoint.get(point)?.why;
+        expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by name/);
+        expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner about any other/);
+      }
+    }
+  });
+
   it("plan review is owner-only only when saved ask is enabled", () => {
     const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
     const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
@@ -1800,9 +1823,9 @@ describe("managed-run ask-point authority", () => {
     expect(byPoint.get("prompt:plan-confirmation-boxes")?.group).toBe("4");
     expect(byPoint.get("prompt:owner-decision-immutability")?.group).toBe("4");
     expect(byPoint.get("prompt:sensitive-file-blocked")?.group).toBe("2");
-    expect(byPoint.get("prompt:sensitive-file-fix-now")?.group).toBe("4");
+    expect(byPoint.get("prompt:sensitive-file-fix-now")?.group).toBe("2");
 
-    const swappedRows = withRowGroup(rows, "prompt:sensitive-file-fix-now", "2");
+    const swappedRows = withRowGroup(rows, "prompt:sensitive-file-fix-now", "4");
     expect(hasSensitiveFilePromptRow(swappedRows)).toBe(false);
   });
 
@@ -1994,7 +2017,7 @@ describe("managed-run ask-point authority", () => {
     expect(JSON.stringify(reorderedShipDecisionDiags)).toContain("decision");
   });
 
-  it("authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now", () => {
+  it("authority table completeness check rejects deletion of Group 4 prompt rows and of prompt:sensitive-file-fix-now", () => {
     const coreMd = readRepo(CORE_WORKFLOWS_DOC);
     const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
     expect(rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
@@ -2005,15 +2028,22 @@ describe("managed-run ask-point authority", () => {
       "workflow:build.unsettled",
       "prompt:plan-confirmation-boxes",
       "prompt:owner-decision-immutability",
-      "prompt:sensitive-file-fix-now",
     ] as const;
 
     for (const point of requiredGroup4Points) {
       expect(byPoint.get(point)?.group, `expected ${point} in Group 4`).toBe("4");
     }
 
+    const withoutFixNow = coreMd
+      .split("\n")
+      .filter((line) => !line.startsWith("| `prompt:sensitive-file-fix-now` |"))
+      .join("\n");
+    expect(
+      hasSensitiveFilePromptRow(parseAuthorityTable(withoutFixNow, CORE_WORKFLOWS_DOC).rows),
+      "deleting prompt:sensitive-file-fix-now must fail the sensitive-file row check",
+    ).toBe(false);
+
     const removedPromptPoints = [
-      "prompt:sensitive-file-fix-now",
       "prompt:plan-confirmation-boxes",
       "prompt:owner-decision-immutability",
     ] as const;
@@ -2358,7 +2388,7 @@ describe("managed-run ask-point authority", () => {
 
       const parsed = parseAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
       expect(parsed.rows.filter((r) => r.group === "1")).toHaveLength(8);
-      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(24);
+      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(25);
       expect(parsed.rows.filter((r) => r.group === "3")).toHaveLength(1);
       expect(parsed.rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
 
@@ -2741,7 +2771,7 @@ describe("who-may-answer points", () => {
       ["rule:sensitive-files", "2"],
       ["workflow:build.sensitive-file", "2"],
       ["workflow:debug.sensitive-file", "2"],
-      ["prompt:sensitive-file-fix-now", "4"],
+      ["prompt:sensitive-file-fix-now", "2"],
     ] as const;
 
     for (const [point, group] of protectedPoints) {
@@ -2790,7 +2820,7 @@ describe("who-may-answer points", () => {
       expect(
         rows.filter((r) => r.group === "2"),
         `${docPath} Group 2 count`,
-      ).toHaveLength(24);
+      ).toHaveLength(25);
       expect(
         rows.filter((r) => r.group === "4"),
         `${docPath} Group 4 count`,
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 93788c462..53cc6e621 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -10611,6 +10611,47 @@ describe("bkit decisions record --workflow=debug --by=manager", () => {
     });
   });
 
+  it("record --by=manager refuses a host permission or hook registration file", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    bindManagedRun(root);
+    const approve = (target: string) =>
+      run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          "--workflow=debug",
+          "--by=manager",
+          `--question=Q1 — Sensitive file: ${target}`,
+          "--chose=A) Approve",
+          "--step=5",
+          "--reason=the edit is inside the approved issue",
+        ],
+        root,
+      );
+
+    const hostFiles = [
+      ".claude/settings.json",
+      ".cursor/hooks.json",
+      ".cursor/cli.json",
+      ".codex/hooks.json",
+      ".codex/rules/bkit.rules",
+      ".opencode/opencode.json",
+      ".agents/plugins/bkit/hooks.json",
+    ];
+    for (const target of [...hostFiles.map((file) => `.bkit/shared/${file}`), ...hostFiles]) {
+      const denied = await approve(target);
+      expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
+    }
+    expect(answerRows(status)).toEqual([]);
+
+    // The control: the same approval of another protected file is recorded.
+    const ok = await approve("scripts/gate/bkit-text-ceiling.mjs");
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(status)).toHaveLength(1);
+  });
+
   it("decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions", async () => {
     const words = "Split is right";
     const urlEvidence = "https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762";
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 9a31a635c..e2cdaf6ec 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1783,6 +1783,116 @@ describe("whoMayAnswer", () => {
     }
   });
 
+  /** Expects the owner for each file, both as a `Fix now` and as a plan review's `Accept`. */
+  const expectOwnerOnly = (files: readonly string[]) => {
+    for (const file of files) {
+      const d = whoPause({
+        question: "VERIFY_GAPS",
+        from: "verify",
+        items: [protectedItem(2, file)],
+      });
+      expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by, file).toBe("owner");
+      const review = listingReview(`\`${file}\` — change it`);
+      expect
+        .soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by, file)
+        .toBe("owner");
+    }
+  };
+
+  it("the owner keeps named env files, key files and the other CI and deployment files", () => {
+    expectOwnerOnly([
+      "config/prod.env",
+      ".aws/credentials",
+      ".travis.yml",
+      "bitbucket-pipelines.yml",
+      "deploy.sh",
+      ".buildkite/pipeline.yml",
+      "cloudbuild.yaml",
+      "config/master.key",
+      "certs/server.pem",
+      "id_rsa",
+      "service-account.json",
+      "bin/deploy",
+      "Procfile",
+      "render.yaml",
+      "Pulumi.yaml",
+    ]);
+    for (const file of ["process.env", "import.meta.env", "docs/deployments.md"]) {
+      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
+    }
+  });
+
+  it("host permission and hook registration files stay with the owner", () => {
+    const hostFiles = [
+      ".claude/settings.json",
+      ".cursor/hooks.json",
+      ".cursor/cli.json",
+      ".codex/hooks.json",
+      ".codex/rules/bkit.rules",
+      ".opencode/opencode.json",
+      ".agents/plugins/bkit/hooks.json",
+    ];
+    expectOwnerOnly([...hostFiles.map((file) => `.bkit/shared/${file}`), ...hostFiles]);
+    expect(OWNER_ONLY_PROTECTED_PATH.test("scripts/gate/bkit-text-ceiling.mjs")).toBe(false);
+  });
+
+  it("CI, deployment and secret files of other common hosts stay with the owner", () => {
+    expectOwnerOnly([
+      "bitbucket-pipelines.yml",
+      ".drone.yml",
+      "buildspec.yml",
+      "railway.json",
+      "firebase.json",
+      "cdk.json",
+      "charts/app/values.yaml",
+      "config/deploy.yml",
+      "tools/deploy.sh",
+      "config/secret.json",
+      ".sops.yaml",
+    ]);
+    for (const file of [
+      "process.env",
+      "import.meta.env",
+      ".github/ISSUE_TEMPLATE/bug.md",
+      "docs/releases.md",
+      "docs/deployments.md",
+      "docs/security.md",
+      ".bkit/core/engine/commands/workflow/decisions.ts",
+    ]) {
+      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
+    }
+  });
+
+  it("the owner keeps the CI, secret and script files that the landing review of group 2 listed", () => {
+    expectOwnerOnly([
+      ".travis.yml",
+      "bitbucket-pipelines.yml",
+      ".buildkite/",
+      ".drone.yml",
+      "secret.json",
+      "config/secret.yml",
+      ".secrets",
+      "certs/server.pem",
+      "config/master.key",
+      "id_rsa",
+      "id_ed25519",
+      "deploy.sh",
+      "bin/deploy.sh",
+      "release.sh",
+      "bin/release.sh",
+    ]);
+    for (const file of [
+      "src/publish.ts",
+      "docs/releases.md",
+      "docs/deployments.md",
+      "docs/security.md",
+      ".bkit/core/engine/audits/repo/release-workflow.test.ts",
+      "scripts/gate/bkit-text-ceiling.mjs",
+    ]) {
+      expect.soft(OWNER_ONLY_PROTECTED_PATH.test(file), file).toBe(false);
+    }
+  });
+
   it("an unknown pause question is the owner's and reads unclassified", () => {
     const d = whoPause({
       question: "SOMETHING_NEW",
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index b56ae6ed5..42740842f 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1430,8 +1430,33 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
     String.raw`\.github[/\\]+(?:\.[/\\]+)*(?![A-Za-z0-9_./\\-])`,
     // CI files outside `.github`.
     String.raw`(?:^|[^A-Za-z0-9_-])(?:\.gitlab-ci[\w.-]*\.ya?ml|\.circleci(?![A-Za-z0-9_-])|Jenkinsfile(?![A-Za-z0-9_-])|azure-pipelines[\w.-]*\.ya?ml)`,
-    // Secrets.
-    String.raw`(?:^|[^A-Za-z0-9_-])(?:(?:secrets|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
+    // Secrets. `guard-tiers/secret.json` is a file of guard test cases.
+    String.raw`(?:^|[^A-Za-z0-9_-])(?:(?:secrets|(?<!guard-tiers[/\\])secret|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
+    // Named environment files, such as `prod.env`, apart from the `process.env` and `import.meta.env` expressions.
+    String.raw`[\w*-](?<!\bprocess)(?<!\bimport\.meta)\.env(?![A-Za-z0-9_-])`,
+    String.raw`(?<![A-Za-z0-9_$])\.secrets(?![A-Za-z0-9_-])`,
+    String.raw`\.aws[/\\]+(?:\.[/\\]+)*credentials(?![A-Za-z0-9_-])`,
+    String.raw`(?<![A-Za-z0-9_-])service-account[\w.-]*\.json\b`,
+    String.raw`\.sops\.ya?ml\b`,
+    // Key files.
+    String.raw`[\w*-]\.(?:pem|key)(?![A-Za-z0-9_(\[])`,
+    String.raw`(?<![A-Za-z0-9])id_(?:rsa|ed25519)(?![A-Za-z0-9])`,
+    // Host permission and hook registration files.
+    String.raw`(?<![A-Za-z0-9$])\.claude[/\\]+(?:\.[/\\]+)*settings(?:\.local)?\.json\b`,
+    String.raw`(?<![A-Za-z0-9$])\.cursor[/\\]+(?:\.[/\\]+)*(?:hooks|cli)\.json\b`,
+    String.raw`(?<![A-Za-z0-9$])\.codex[/\\]+(?:\.[/\\]+)*(?:hooks\.json\b|config\.toml\b|rules[/\\]+(?:\.[/\\]+)*[\w*-]+\.rules\b)`,
+    String.raw`(?<![A-Za-z0-9$])\.opencode[/\\]+(?:\.[/\\]+)*opencode\.jsonc?\b`,
+    String.raw`(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*[\w*-]+[/\\]+(?:\.[/\\]+)*hooks\.json\b`,
+    // CI files of other providers.
+    String.raw`(?:\.travis|\.drone)\.ya?ml\b`,
+    String.raw`\.buildkite(?![A-Za-z0-9_-])`,
+    String.raw`(?<![A-Za-z0-9_-])(?:bitbucket-pipelines\.ya?ml|buildspec[\w.-]*\.ya?ml|cloudbuild[\w.-]*\.(?:ya?ml|json))\b`,
+    // Release, deployment and hosting files and scripts.
+    String.raw`(?<![A-Za-z0-9])(?:deploy|release)\.sh\b`,
+    String.raw`(?<![A-Za-z0-9_-])bin[/\\]+(?:\.[/\\]+)*(?:deploy|release)(?![A-Za-z0-9_])`,
+    String.raw`(?<![A-Za-z0-9_.-])(?:Procfile(?![A-Za-z0-9_-])|(?:render\.ya?ml|Pulumi(?:\.[\w-]+)?\.ya?ml|railway\.(?:json|toml)|firebase\.json|cdk\.json)\b)`,
+    String.raw`(?<![A-Za-z0-9_-])charts[/\\]+(?:[\w.*-]+[/\\]+)*values[\w.-]*\.ya?ml\b`,
+    String.raw`(?<![A-Za-z0-9_-])config[/\\]+(?:\.[/\\]+)*deploy(?:\.[\w-]+)?\.ya?ml\b`,
     // Releases.
     String.raw`(?:^|[^A-Za-z0-9])release-please[\w.-]*\.(?:json|ya?ml)\b`,
     String.raw`\.github[/\\]+release(?:-drafter)?\.ya?ml\b`,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 56abb7a0b..55de225d5 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -23,3 +23,5 @@
 {"schema":3,"ts":1798603393105,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":23,"lastConfirmed":1798603393105}
 {"schema":3,"ts":1798603694203,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":24,"lastConfirmed":1798603694203}
 {"schema":3,"ts":1798604211646,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":25,"lastConfirmed":1798604211646}
+{"schema":3,"ts":1798604464971,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":26,"lastConfirmed":1798604464971}
+{"schema":3,"ts":1798605772387,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":27,"lastConfirmed":1798605772387}
diff --git a/.bkit/version b/.bkit/version
index e2993a138..d8d5eca20 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c43add0222dc22fe39ed4f45554bdda7dea0bdfeaf214ca696431f8a9410fd02",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "6fd50df7523cc2a655d50ed741b723d62672d6c3cd6f919a215aa6dc1afb5a11",
+    ".bkit/workflows.md": "efd065b432bfac66c876a4ad0f1b1ca5b523d9fb92bb13bd32517a8e03012c2a",
     ".bkit/README.md": "b2a9e14e3313b5f6f4218c4c5e148fa1999d71764e87b6b7d5e3ab33dd98a9df",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index fb1ba516a..05073099a 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1167,17 +1167,17 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
-| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits, and a `PLAN_REVIEW` for a plan listing unconfirmed sensitive-file changes | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:plan.check-harm` | `.bkit/core/workflows/bkit-plan.md` § Step 6 — Apply Review | Harmful-check approval pause before running a potentially harmful plan review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:design.check-harm` | `.bkit/core/workflows/bkit-design.md` § Step 8 — Apply Review | Harmful-check approval pause before running a potentially harmful design review validation check (`owner-pause` `reason=decision`) | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
 | `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
-| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The manager may approve the edit; the engine refuses it on a file it recognises by name as one only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case. The manager asks the owner about any other file of these kinds. |
 | `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
 | `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
 | `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for approval, and block any unapproved sensitive-file edit | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Subagents never copy untrusted sensitive-file approvals or edit an unapproved sensitive file; the approval is the owner's, or the manager's where the engine allows it. |
-| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-tests.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` or `manager` matching the file and change, or on a `PLAN_REVIEW` `Accept` by `owner` or `manager` whose `approvedSensitive` lists the change | `4` | `owner` | The override takes only a recorded answer: the owner's, or a manager's that the engine allowed. |
+| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-tests.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` or `manager` matching the file and change, or on a `PLAN_REVIEW` `Accept` by `owner` or `manager` whose `approvedSensitive` lists the change | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | The override takes only a recorded answer: the owner's, or a manager's that the engine allowed. |
 
 Local landing follows ship's list-and-defer route: before it lands it runs `bkit decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>`, which writes one `needs-decision` deferral per open assumed accept, without asking a question. A non-zero exit stops the landing: the build does not land with its deferrals unwritten.
 
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index a7f45c1bd..d55deb205 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1223,8 +1223,33 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `\.github[/\\]+(?:\.[/\\]+)*(?![A-Za-z0-9_./\\-])`,
     // CI files outside `.github`.
     String.raw `(?:^|[^A-Za-z0-9_-])(?:\.gitlab-ci[\w.-]*\.ya?ml|\.circleci(?![A-Za-z0-9_-])|Jenkinsfile(?![A-Za-z0-9_-])|azure-pipelines[\w.-]*\.ya?ml)`,
-    // Secrets.
-    String.raw `(?:^|[^A-Za-z0-9_-])(?:(?:secrets|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
+    // Secrets. `guard-tiers/secret.json` is a file of guard test cases.
+    String.raw `(?:^|[^A-Za-z0-9_-])(?:(?:secrets|(?<!guard-tiers[/\\])secret|credentials)(?:\.[\w-]+)?\.(?:json|ya?ml|toml|enc)\b|secrets[/\\]+[\w.*{-]|\.dev\.vars(?![A-Za-z0-9_]))`,
+    // Named environment files, such as `prod.env`, apart from the `process.env` and `import.meta.env` expressions.
+    String.raw `[\w*-](?<!\bprocess)(?<!\bimport\.meta)\.env(?![A-Za-z0-9_-])`,
+    String.raw `(?<![A-Za-z0-9_$])\.secrets(?![A-Za-z0-9_-])`,
+    String.raw `\.aws[/\\]+(?:\.[/\\]+)*credentials(?![A-Za-z0-9_-])`,
+    String.raw `(?<![A-Za-z0-9_-])service-account[\w.-]*\.json\b`,
+    String.raw `\.sops\.ya?ml\b`,
+    // Key files.
+    String.raw `[\w*-]\.(?:pem|key)(?![A-Za-z0-9_(\[])`,
+    String.raw `(?<![A-Za-z0-9])id_(?:rsa|ed25519)(?![A-Za-z0-9])`,
+    // Host permission and hook registration files.
+    String.raw `(?<![A-Za-z0-9$])\.claude[/\\]+(?:\.[/\\]+)*settings(?:\.local)?\.json\b`,
+    String.raw `(?<![A-Za-z0-9$])\.cursor[/\\]+(?:\.[/\\]+)*(?:hooks|cli)\.json\b`,
+    String.raw `(?<![A-Za-z0-9$])\.codex[/\\]+(?:\.[/\\]+)*(?:hooks\.json\b|config\.toml\b|rules[/\\]+(?:\.[/\\]+)*[\w*-]+\.rules\b)`,
+    String.raw `(?<![A-Za-z0-9$])\.opencode[/\\]+(?:\.[/\\]+)*opencode\.jsonc?\b`,
+    String.raw `(?<![A-Za-z0-9$])\.agents[/\\]+(?:\.[/\\]+)*plugins[/\\]+(?:\.[/\\]+)*[\w*-]+[/\\]+(?:\.[/\\]+)*hooks\.json\b`,
+    // CI files of other providers.
+    String.raw `(?:\.travis|\.drone)\.ya?ml\b`,
+    String.raw `\.buildkite(?![A-Za-z0-9_-])`,
+    String.raw `(?<![A-Za-z0-9_-])(?:bitbucket-pipelines\.ya?ml|buildspec[\w.-]*\.ya?ml|cloudbuild[\w.-]*\.(?:ya?ml|json))\b`,
+    // Release, deployment and hosting files and scripts.
+    String.raw `(?<![A-Za-z0-9])(?:deploy|release)\.sh\b`,
+    String.raw `(?<![A-Za-z0-9_-])bin[/\\]+(?:\.[/\\]+)*(?:deploy|release)(?![A-Za-z0-9_])`,
+    String.raw `(?<![A-Za-z0-9_.-])(?:Procfile(?![A-Za-z0-9_-])|(?:render\.ya?ml|Pulumi(?:\.[\w-]+)?\.ya?ml|railway\.(?:json|toml)|firebase\.json|cdk\.json)\b)`,
+    String.raw `(?<![A-Za-z0-9_-])charts[/\\]+(?:[\w.*-]+[/\\]+)*values[\w.-]*\.ya?ml\b`,
+    String.raw `(?<![A-Za-z0-9_-])config[/\\]+(?:\.[/\\]+)*deploy(?:\.[\w-]+)?\.ya?ml\b`,
     // Releases.
     String.raw `(?:^|[^A-Za-z0-9])release-please[\w.-]*\.(?:json|ya?ml)\b`,
     String.raw `\.github[/\\]+release(?:-drafter)?\.ya?ml\b`,
diff --git a/scripts/gate/bkit-text-ceiling.mjs b/scripts/gate/bkit-text-ceiling.mjs
index b415999f6..ceec6e9bc 100644
--- a/scripts/gate/bkit-text-ceiling.mjs
+++ b/scripts/gate/bkit-text-ceiling.mjs
@@ -66,11 +66,10 @@ const counted = (rel) =>
     s.folder ? path.posix.dirname(rel) === s.folder && rel.endsWith(".md") : rel === s.file,
   );
 const UPDATE = 'pnpm bkit:text:ceiling update --reason "<why>"';
-const RAISE =
-  "Only the owner approves a raise. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason";
-const RECORD_REL = "scripts/gate/bkit-text-ceiling.json";
 /** The most words the manager may add to the ceilings for one issue. */
 const MANAGER_CAP = 250;
+const RAISE = `Only the owner approves a raise, except that in an active managed run the manager may approve one for in-scope wording, up to ${MANAGER_CAP} words per issue. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason`;
+const RECORD_REL = "scripts/gate/bkit-text-ceiling.json";
 
 class CeilingError extends Error {}
 
