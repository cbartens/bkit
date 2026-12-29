diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index ab4c44668..271ee0fea 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -76,17 +76,17 @@ tools:
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 012475c80..195986a87 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4368,3 +4368,38 @@ describe("challenge round 1 prompt invariants (group 3)", () => {
     }
   });
 });
+
+describe("challenge round 2 prompt invariants (group 4)", () => {
+  it("bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation", () => {
+    const remediate = readCorePrompt("bkit-debug-failure-remediate");
+    const step5 = numberedProcessStep(remediate, 5);
+    expect(step5, "Step 5 in bkit-debug-failure-remediate.md").not.toBe("");
+
+    const blockedLine = step5
+      .split("\n")
+      .find((l) => /Recommended Remediation.*BLOCKED —|BLOCKED —.*Recommended Remediation/.test(l));
+    expect(blockedLine, "Step 5 BLOCKED remediation bullet").toBeDefined();
+    expect(
+      blockedLine,
+      "must not check the whole Recommended Remediation section at once",
+    ).not.toMatch(/^\s*-\s+\*\*If\*\*\s+`Recommended Remediation`\s+carries\s+`BLOCKED —/);
+    expect(blockedLine, "must not carry a global edit no source files directive").not.toMatch(
+      /\bedit no source files\b/i,
+    );
+    expect(blockedLine, "must scope BLOCKED handling to the current remediation step").toMatch(
+      /\b(?:this|the|a|current)\s+remediation(?:\s+step)?\b/i,
+    );
+    expect(blockedLine, "must skip applying / make no source edit for that step").toMatch(
+      /\b(?:skip|do not apply|without editing|no source edit)\b/i,
+    );
+    expect(blockedLine).toContain("BLOCKED — Step {N}: {name / description} — {reason}");
+    expect(blockedLine, "must advance to the next remediation step").toMatch(
+      /\btake the next remediation\b/i,
+    );
+
+    const step11 = numberedProcessStep(remediate, 11);
+    const failLine = step11.split("\n").find((l) => /^\s*-\s+`FAIL`\s*=/.test(l));
+    expect(failLine, "Step 11 FAIL verdict line").toBeDefined();
+    expect(failLine).toContain("BLOCKED");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 434c1770c..cf842f387 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -1904,4 +1904,147 @@ describe("bkit counters progress without strategy fields", () => {
     expect(p.recommend).toBe("stop");
     expect(p.trendLine).toMatch(/no source code changed/i);
   });
+
+  it("loopProgress rejects option-like and NUL-bearing parentSha values without invoking git", () => {
+    const repo = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-sha-guard-"));
+    dirs.push(repo);
+    const sh = (...a: string[]) =>
+      spawnSync("git", a, {
+        cwd: repo,
+        encoding: "utf-8",
+      }).stdout.trim();
+    sh("init", "-q");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "r1");
+    const sha1 = sh("rev-parse", "HEAD");
+    fs.writeFileSync(path.join(repo, "src.ts"), "export const v = 1;\n");
+    sh("add", "-A");
+    sh("-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "-m", "r2-src");
+    const sha2 = sh("rev-parse", "HEAD");
+
+    const logs = path.join(repo, "docs", "plans", "202610", "logs", "1-x");
+    fs.mkdirSync(logs, { recursive: true });
+
+    const writeLog = (name: string, rows: object[]) => {
+      const file = path.join(logs, name);
+      fs.writeFileSync(file, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
+      return file;
+    };
+
+    // 1. Option-like first.parentSha must not reach git diff (e.g. --output=... truncates files)
+    const sentinelFirst = path.join(repo, "sentinel-first.txt");
+    fs.writeFileSync(sentinelFirst, "keep-first\n");
+    const fileFirst = writeLog("status-first.jsonl", [
+      started("build", "2026-10-01T00:00:00Z"),
+      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
+        failures: 5,
+        attempt: 1,
+        parentSha: `--output=${sentinelFirst}`,
+        group: 1,
+      }),
+      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
+        failures: 2,
+        attempt: 2,
+        parentSha: sha2,
+        group: 1,
+      }),
+    ]);
+    const pFirst = loopProgress(
+      fileFirst,
+      repo,
+      "build",
+      "build-plan-verify",
+      "build-plan-gaps-remediate",
+      1,
+    );
+    expect(pFirst.codeChanged).toBeNull();
+    expect(fs.readFileSync(sentinelFirst, "utf-8")).toBe("keep-first\n");
+
+    // 2. Option-like prev.parentSha (3-round prev..last path) must not reach git diff
+    const sentinelPrev = path.join(repo, "sentinel-prev.txt");
+    fs.writeFileSync(sentinelPrev, "keep-prev\n");
+    const filePrev = writeLog("status-prev.jsonl", [
+      started("build", "2026-10-01T00:00:00Z"),
+      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
+        failures: 5,
+        attempt: 1,
+        parentSha: sha1,
+        group: 1,
+      }),
+      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
+        failures: 3,
+        attempt: 2,
+        parentSha: `--output=${sentinelPrev}`,
+        group: 1,
+      }),
+      done("build", "build-plan-verify", "2026-10-01T00:30:00Z", {
+        failures: 2,
+        attempt: 3,
+        parentSha: sha2,
+        group: 1,
+      }),
+    ]);
+    const pPrev = loopProgress(
+      filePrev,
+      repo,
+      "build",
+      "build-plan-verify",
+      "build-plan-gaps-remediate",
+      1,
+    );
+    expect(pPrev.codeChanged).toBe(true);
+    expect(pPrev.trend).toBe("closing");
+    expect(fs.readFileSync(sentinelPrev, "utf-8")).toBe("keep-prev\n");
+
+    // 3. NUL-bearing parentSha must return codeChanged: null without throwing TypeError
+    const fileNul = writeLog("status-nul.jsonl", [
+      started("build", "2026-10-01T00:00:00Z"),
+      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
+        failures: 5,
+        attempt: 1,
+        parentSha: `${sha1}\0bad`,
+        group: 1,
+      }),
+      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
+        failures: 2,
+        attempt: 2,
+        parentSha: sha2,
+        group: 1,
+      }),
+    ]);
+    const pNul = loopProgress(
+      fileNul,
+      repo,
+      "build",
+      "build-plan-verify",
+      "build-plan-gaps-remediate",
+      1,
+    );
+    expect(pNul.codeChanged).toBeNull();
+
+    // 4. Non-string parentSha in status.jsonl must return codeChanged: null without throwing
+    const fileNonStr = writeLog("status-nonstr.jsonl", [
+      started("build", "2026-10-01T00:00:00Z"),
+      done("build", "build-plan-verify", "2026-10-01T00:10:00Z", {
+        failures: 5,
+        attempt: 1,
+        parentSha: 1234567,
+        group: 1,
+      }),
+      done("build", "build-plan-verify", "2026-10-01T00:20:00Z", {
+        failures: 2,
+        attempt: 2,
+        parentSha: sha2,
+        group: 1,
+      }),
+    ]);
+    const pNonStr = loopProgress(
+      fileNonStr,
+      repo,
+      "build",
+      "build-plan-verify",
+      "build-plan-gaps-remediate",
+      1,
+    );
+    expect(pNonStr.codeChanged).toBeNull();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 23d0d977e..f2ea239e7 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -504,11 +504,10 @@ export function loopProgress(
       : rounds.filter((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
   const first = comparable[0];
   const prev = comparable.length >= 3 ? comparable.at(-2) : undefined;
-  const sourceChanged = (
-    fromSha: string | undefined,
-    toSha: string | undefined,
-  ): boolean | null => {
-    if (!fromSha || !toSha) return null;
+  const isHexSha = (sha: unknown): sha is string =>
+    typeof sha === "string" && /^[0-9a-f]{7,64}$/i.test(sha);
+  const sourceChanged = (fromSha: unknown, toSha: unknown): boolean | null => {
+    if (!isHexSha(fromSha) || !isHexSha(toSha)) return null;
     const diff = runGit(checkoutOf(file, cwd), [
       "diff",
       "--quiet",
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 528a0e3a0..507381a63 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -77,17 +77,17 @@ maxTurns: 200
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 84621a3d0..d8913b39b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11816,16 +11816,16 @@ Record a one-line reason in `Mode Reasoning`.
 **Role:** Senior engineer applying diagnosis fixes exactly as written, no reinterpretation.
 [finish-over-deferrals] **Blockers:** Append one `BLOCKED` log line per blocked remediation. NEVER defer a blocked remediation as out of scope.
 Implement the remediations in `priority` order. For each remediation:
-**If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-Apply the remediation steps from the diagnosis by editing or creating source.
+**If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+Apply the diagnosis steps by editing or creating source.
 [scope-discipline] Apply them as written, without reinterpreting them.
 [no-downgrades; fix-code-not-gates] **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
-Implement any missing tests that the diagnosis suggests.
+Implement missing tests the diagnosis suggests.
 Append the log line, then take the next remediation.
 [destructive-git-prohibited] **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
 Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
 Task-runner / build config → merge both sides' task definitions.
-Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 `PASS` = every remediation step has a `DONE` line across the logs, the last local test run passes, no test passed only on a rerun, and no warning needs a follow-up.
diff --git a/.bkit/version b/.bkit/version
index 34fc0890f..e3785e60b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -24,7 +24,7 @@
     ".claude/agents/bkit-build-plan-verify.md": "bc6d320a48ecb10280dc63f604a19f630eec498e372cdf36986458513844e618",
     ".claude/agents/bkit-debug-abort-handover.md": "fd799f1108449bd77c2373432f5d0761a86d99c00c55c58e9cb6af0eec3b584c",
     ".claude/agents/bkit-debug-failure-diagnose.md": "23a3ab8a6a9965ac86db42229bb098f127ad3a68490dc8b313976b611b440af3",
-    ".claude/agents/bkit-debug-failure-remediate.md": "c5cbb373e1f18d3674de66e9bd4b5525f64fc7d3081987c3fe76668e56551c07",
+    ".claude/agents/bkit-debug-failure-remediate.md": "d00b5d041d1bcc50600b201c3cb3c8788d89bab820ac79d2ee7a070661841674",
     ".claude/agents/bkit-debug-failure-soak.md": "b154823559f21322e87651e55dba828418569285b95009530e049cb001954456",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "57ed62758268d126118312511ca5ffa546d0d230056bd4c3db11b00cf4f25971",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "677c8d1e0fa1886ab3f676b0a247d5b755967f0e0a79b5cb9c0c27f118cb2b2d",
@@ -56,7 +56,7 @@
     ".cursor/agents/bkit-build-plan-verify.md": "554ec8b3fc684ffb85647931c0f0776f9f91ebe6c794d80e7ca0e3fe903c1b69",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2ba46c415816c4092deb301d69d630b3ecb0c17600685289ba5273d8c1d94ee4",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "433dbcb8735ddd9b183a83b25200c6b9107112e58250f375a87487e3e4dbc6fd",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "defe87ef65d71550e36aaa6c0098a8aeb69a2a0cf151e1bc3a080e7bd4a1778a",
     ".cursor/agents/bkit-debug-failure-soak.md": "010b2ca498fd0a3e581fa46d88d0c4878fb5ac3b554d037e5fd4b487705407d0",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "820b2164e38e2fc2b9f2c036a2331b80037190cac58d49d917740e1e146f87fb",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "ae446b856f6719785348b74431a3879d89c0983f77daf65c1a727f3a0ded24ac",
@@ -82,7 +82,7 @@
     ".opencode/agents/bkit-build-plan-verify.md": "fc889d21fa6860b28571a770119d2b124439ccb4f4b849d2f14b36810b9702e8",
     ".opencode/agents/bkit-debug-abort-handover.md": "f5d90be4963227448c06d2175ed6c47f679382d63d27412da48bb61a4a94b614",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "203c0210d889a6fbc8ec6791d216d4ba80debe68ab55d2fc4f686aee98a1b846",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "ec18c2917bb1c06cf7f8e66f7f57ec16cd9faa5773878a3ea4f8fdf705600ac8",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "f5ddfde2fdecfa524637e033f0872b6a3b3ab7b825e674cae1ed8ff820fc9330",
     ".opencode/agents/bkit-debug-failure-soak.md": "37b47912e0976722294f41f792ad05e4963d263819c0afb401fc806588ba786a",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "e338f8529b446b0ace1f4d202bcdce814f0facf0a458f0bc0f3a80382d2f3942",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "af8bedbb6d5246c11f0eda0a461200fcf5352a6175af7592355a55dc56c29f1f",
@@ -122,7 +122,7 @@
     ".codex/agents/bkit-build-plan-verify.toml": "d05afc996c26c59c76f6a042f404e51254bef61b651eb4d9ed4113fb2f04295e",
     ".codex/agents/bkit-debug-abort-handover.toml": "e5a376dec4472fc8b856e7e45c3fb0061e5f0afa3ffb12d5c6bfe27889555241",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1110dadf6be7d903c1987471faa17547f51fe9362ce51331527c12becf7f3cf1",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "11cd4a16e40ebc11f32c012e0d57bd04e72c40a8f1ada8fd1f299ae39f9a625b",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "637089e05bc9b87e07b3ec725a75dadbe450724757ee1e03a4f1274db35493b4",
     ".codex/agents/bkit-debug-failure-soak.toml": "b9137ff25581fb7ff57f5b97d9c2cd192a47ed68d70b734a759fc038552cf533",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "60e0e11d0a6b3dab492ad811a2b0239060537201092bbd392d80ac9904e2e4ae",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "45f4f84b0ac159fe0537b09b061bbfc4ad8c4129fe05894d2e6c141cbae70917",
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index 2a9e11750..91ecf8e62 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -79,17 +79,17 @@ autoCompactWindow: 300000
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index 0a3d89886..d197af4d4 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -66,17 +66,17 @@ developer_instructions = """
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index d0a4f3ccc..2d21cbe3f 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -76,17 +76,17 @@ tools:
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index 3a3db47c7..c29e6a3fc 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -77,17 +77,17 @@ tools:
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task, including `docs/testing.md` when present.
 4. Update **Create** after each remediation: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
 5. Implement the remediations in `priority` order. For each remediation:
-   - **If** `Recommended Remediation` carries `BLOCKED — {reason}` → append `BLOCKED — Step {N}: {name / description} — {reason}`, edit no source files, and set `Verdict` = `FAIL`.
-   - Apply the remediation steps from the diagnosis by editing or creating source.
+   - **If** this remediation step in `Recommended Remediation` carries `BLOCKED — {reason}` → skip applying it with no source edit, append `BLOCKED — Step {N}: {name / description} — {reason}`, and take the next remediation.
+   - Apply the diagnosis steps by editing or creating source.
    - Apply them as written, without reinterpreting them.
    - **If** a remediation step does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Step {N}: {name} — {rule} forbids it: {what the step asks}`, and take the next remediation. Refuse every opt-out: your Read holds no decision file, so `bkit decisions answers` lists no `Fix now` naming that exact file and rule; downgrades stay forbidden.
    - **If** a remediation step edits a sensitive file without the Context's `Approved sensitive files` naming that change → undo any part already applied, append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved: {change}`, and take the next remediation.
-   - Implement any missing tests that the diagnosis suggests.
+   - Implement missing tests the diagnosis suggests.
    - Append the log line, then take the next remediation.
 6. **If** there are merge conflicts → resolve each one by its type, then run `git add <conflicted> && git rebase --continue`:
    - Dependency lockfile → take the rebase target's copy, and regenerate it from the manifest with the repo's package manager.
    - Task-runner / build config → merge both sides' task definitions.
-   - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
+   - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 78d0b31d1..bd985e1aa 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -343,8 +343,9 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
         : rounds.filter((r, i) => r.scope === last.scope && gateRan[i] === gateRan[lastIndex]);
     const first = comparable[0];
     const prev = comparable.length >= 3 ? comparable.at(-2) : undefined;
+    const isHexSha = (sha) => typeof sha === "string" && /^[0-9a-f]{7,64}$/i.test(sha);
     const sourceChanged = (fromSha, toSha) => {
-        if (!fromSha || !toSha)
+        if (!isHexSha(fromSha) || !isHexSha(toSha))
             return null;
         const diff = runGit(checkoutOf(file, cwd), [
             "diff",
