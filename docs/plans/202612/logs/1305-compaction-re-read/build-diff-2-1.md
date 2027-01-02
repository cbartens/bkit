diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 2b2b81b92..921eba559 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -382,7 +382,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -705,6 +705,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1306,6 +1337,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1349,6 +1381,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index dac0262dd..dccf2dcc2 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -381,7 +381,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -704,6 +704,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1305,6 +1336,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1348,6 +1380,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index be50b0c95..f40ac27f3 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3627,9 +3627,9 @@ describe("build publish ending", () => {
   });
 
   it("re-derives publish on resume", () => {
-    // Steps 1-2 run again on every resume, so the only place `PUBLISH` is set is Step 2,
-    // after `runtime row`, and nothing reads it before except the Failure Path and Decision
-    // Pause, which treat an unset value as publish true.
+    // Steps 1-2 run again on every resume, so `PUBLISH` is set in Step 2, after `runtime row`,
+    // or by § After a compaction, and nothing reads it before Step 2 except the Failure Path
+    // and Decision Pause, which handle a value that is not held.
     const reads = build
       .replace(section(build, /Failure Path/), "")
       .replace(section(build, /Decision Pause/), "");
@@ -3642,6 +3642,158 @@ describe("build publish ending", () => {
     expect(build).toMatch(/Steps 1-2 run again on every resume/);
   });
 
+  /** The section a compacted chat follows in place of Steps 1-2, with its command lines joined. */
+  const compacted = () => {
+    const text = section(build, /After a compaction/);
+    const next = build
+      .slice(build.indexOf(text) + text.length)
+      .split("\n")
+      .find((l) => l.startsWith("## "));
+    expect(next, "not directly above Pending takeovers").toBe("## Pending takeovers");
+    return text.replace(/\\\n\s*/g, " ");
+  };
+
+  /** Where `text` first sends a chat that does not hold `PUBLISH` to the compaction section. */
+  const publishPointer = (text: string) => {
+    const line = text
+      .split("\n")
+      .find(
+        (l) =>
+          l.includes("After a compaction") && l.includes("PUBLISH") && /not hold|not held/.test(l),
+      );
+    expect(line, "no line for a chat that does not hold `PUBLISH`").toBeDefined();
+    return text.indexOf(line!);
+  };
+
+  it("a compacted build chat gets publish back without Steps 1-2", () => {
+    const text = compacted();
+    const route = commandLines(text, "status route");
+    expect(route).toHaveLength(1);
+    expect(route[0]).toContain("--workflow=build");
+    expect(route[0]).toContain('--file="{STATUS}"');
+    expect(route[0]).toContain('--prompt-file="{SESSION_DIR}/prompt.md"');
+    const routeAt = text.indexOf(route[0]!);
+    const notHeldAt = text.search(/`PUBLISH`[^\n]{0,20}not held|not hold(?:ing)? `PUBLISH`/);
+    expect(notHeldAt, "no not-held condition").toBeGreaterThanOrEqual(0);
+    expect(notHeldAt).toBeLessThan(routeAt);
+    expect(text).toMatch(/NEVER[^\n]*new[^\n]*prompt/i);
+    // Unknown after the command: a missing `SESSION_DIR`, saved file or result stays local.
+    expect(text.slice(routeAt + route[0]!.length)).toMatch(/`PUBLISH` = false/);
+    expect(text).toContain("SESSION_DIR");
+    expect(commandLines(text, "locks acquire")).toEqual([]);
+    expect(commandLines(text, "repo info")).toEqual([]);
+  });
+
+  it("a compacted build chat reaches the open decision without Steps 1-2", () => {
+    const text = compacted();
+    const start = commandLines(text, "workflows start");
+    expect(start).toHaveLength(1);
+    expect(start[0]).toContain("--workflow=build");
+    expect(start[0]).toContain("--lock-held");
+    const after = text.slice(text.indexOf(start[0]!) + start[0]!.length);
+    expect(after).toContain("openDecision");
+    expect(after).toContain("**Open decision**");
+    expect(commandLines(text, "locks acquire")).toEqual([]);
+    expect(commandLines(text, "repo info")).toEqual([]);
+  });
+
+  it("bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push", () => {
+    const summary = step15();
+    const first = publishPointer(summary);
+    expect(first, "before sub-step 2").toBeGreaterThan(summary.indexOf("\n2. "));
+    for (const use of ['"{BKIT}" workflows summary', "`PUBLISH` = false →", "branches push"])
+      expect(first, use).toBeLessThan(summary.indexOf(use));
+    const close = step16();
+    const choice = close.indexOf("**If** `PUBLISH` = false → **Held close**.");
+    expect(choice).toBeGreaterThanOrEqual(0);
+    expect(publishPointer(close)).toBeLessThan(choice);
+  });
+
+  it("bkit-build.md: a Decision Pause with no held publish value never pushes the record", () => {
+    const pause = section(build, /Decision Pause/);
+    const from = pause.search(/^7\. /m);
+    const to = pause.search(/^8\. /m);
+    expect(from).toBeGreaterThanOrEqual(0);
+    expect(to).toBeGreaterThan(from);
+    const record = pause.slice(from, to);
+    const first = publishPointer(record);
+    for (const use of ["`PUBLISH` = false", '"{BKIT}" workflows handover']) {
+      expect(record, use).toContain(use);
+      expect(first, use).toBeLessThan(record.indexOf(use));
+    }
+  });
+
+  it("a compacted build chat asks status resume before workflows start and never reopens a closed run", () => {
+    const text = compacted();
+    const resume = commandLines(text, "status resume");
+    expect(resume).toHaveLength(1);
+    expect(resume[0]).toContain("--workflow=build");
+    expect(resume[0]).toContain('--file="{STATUS}"');
+    const start = commandLines(text, "workflows start");
+    expect(start).toHaveLength(1);
+    expect(start[0]).toContain('--file="{STATUS}"');
+
+    const resumeAt = text.indexOf(resume[0]!);
+    const startAt = text.indexOf(start[0]!);
+    expect(resumeAt).toBeLessThan(startAt);
+    const routes = ["`active` = false", "`verificationRecovery` != null", "`questions` != null"];
+    const at = routes.map((route) => text.indexOf(route, resumeAt));
+    for (const [i, route] of routes.entries()) {
+      expect(at[i], `no ${route} route after status resume`).toBeGreaterThan(resumeAt);
+      expect(at[i], `${route} before workflows start`).toBeLessThan(startAt);
+    }
+    expect(at, "routes out of order, first match wins").toEqual([...at].sort((a, b) => a - b));
+
+    const closed = text.slice(at[0], at[1]);
+    expect(closed).toMatch(/never[^\n]*workflows start/i);
+    expect(closed).toMatch(/never[^\n]*Failure Path/i);
+    expect(text.slice(startAt + start[0]!.length)).toMatch(/[Ee]xit 6[^\n]*STOP/);
+  });
+
+  it("a compacted build chat holds an unknown publish value back on a local run only", () => {
+    const text = compacted();
+    const assert = commandLines(text, "runtime assert");
+    expect(assert).toHaveLength(1);
+    expect(assert[0]).toContain("--workflow=build");
+    expect(assert[0]).toContain('--file="{STATUS}"');
+    const assertAt = text.indexOf(assert[0]!);
+    expect(assertAt).toBeGreaterThan(text.indexOf('"{BKIT}" status route'));
+
+    expect(text).toMatch(
+      /`PUBLISH` = false[^\n]*`runtime` = LOCAL|`runtime` = LOCAL[^\n]*`PUBLISH` = false/,
+    );
+    expect(text.slice(assertAt + assert[0]!.length)).toMatch(
+      /(?:otherwise|\*\*Else\*\*)[^\n]*\btrue\b/i,
+    );
+    // Every line that sets the value to false names the local run; none does so on its own.
+    const unconditional = text
+      .split("\n")
+      .filter((l) => l.includes("`PUBLISH` = false"))
+      .filter((l) => !l.includes("**If** `PUBLISH` = false"))
+      .filter((l) => !l.includes("LOCAL"));
+    expect(unconditional).toEqual([]);
+  });
+
+  it("the compaction section keeps its guard lines", () => {
+    const text = compacted();
+    expect(text).toMatch(/\*\*Run only if\*\*[^\n]*compacted/);
+    const routeAt = text.indexOf('"{BKIT}" status route');
+    expect(routeAt).toBeGreaterThanOrEqual(0);
+    expect(text.indexOf("Hold `publish` as `PUBLISH`")).toBeGreaterThan(routeAt);
+    expect(text.indexOf("still not held")).toBeGreaterThan(routeAt);
+
+    const pause = section(build, /Decision Pause/);
+    const record = pause.slice(pause.search(/^7\. /m), pause.search(/^8\. /m));
+    for (const [place, body] of [
+      ["Decision Pause step 7", record],
+      ["Step 15 sub-step 2", step15()],
+      ["Step 16", step16()],
+    ] as const) {
+      const line = body.slice(publishPointer(body)).split("\n")[0]!;
+      expect(line, place).toMatch(/After a compaction[^\n]*sub-steps 1-2/);
+    }
+  });
+
   it("warns when a non-LOCAL run resolves publish false", () => {
     const text = step2();
     expect(text).toContain("`PUBLISH_SOURCE` = coerced");
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index df9a6a006..95510b9e7 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -368,7 +368,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -651,6 +651,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1252,6 +1283,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1295,6 +1327,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 4a37659e3..be2d2e352 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -396,7 +396,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -744,6 +744,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1345,6 +1376,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1388,6 +1420,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 69889661e..c0ba7ee82 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11559,6 +11559,7 @@ Finish, then re-run Step 12:
 Unproven planned tests asked once, or none left
 Open-PR probe ran before any push
 Open-PR probe ran
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
@@ -11589,6 +11590,15 @@ Before `tests plan-check`, record the fix task `{N}`:
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
 **If** exit non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
+**If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+**If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+Find the run's state:
+**If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+**If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+**If** `questions` != null → get the open question, dropping `--token` when not held:
+**If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+**Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+**Else** → go on where the chat was.
 Read the takeover group whose tests are not recorded yet:
 **If** `pending` != null → record the group's tests now:
 Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
diff --git a/.bkit/version b/.bkit/version
index d54302ace..75165f934 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "97ca2ed3fe7f9d9b443086965cc52ae9031a476005fe1199456acd749a8ca1cf",
+    ".claude/commands/bkit-build.md": "f6c01314d3d134da3aa4fb9a3bcf5af5c6b28751e829d13acf5130a974c93391",
     ".claude/commands/bkit-debug.md": "abf56f211a3a6db8a395d7cd8802d4ed66caecf7c5ea397a0ce62efe06a349e1",
     ".claude/commands/bkit-design.md": "1d7009fcf7f09b19862c83fb3eae15f6b80a1a225a191ad6550e2f98106554f8",
     ".claude/commands/bkit-plan.md": "4a3ecc3e838c885ee3459d75efe729ce004d8582ea3b39203c05dd6cc13449f0",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "e2cb995a5e1e43d5b14ce4d3298c8b5b5d6dbf2374827040a252a2b831efe44e",
+    ".cursor/commands/bkit-build.md": "bea6e7f90cbfc928f96938e87be09d6437d4c2e43bfe94d3b44c13c528dd820e",
     ".cursor/commands/bkit-debug.md": "02801e04f773ea333e150c50d414c68aa658b5ca9604d3008288c9f9245bccb8",
     ".cursor/commands/bkit-design.md": "f1a461be20074806c56dfd856a7ec5aad5d7923201f14377982cfb05d6b2fd7d",
     ".cursor/commands/bkit-plan.md": "8762191bba1a2a40c0311e48b88a1409e7712b79d7d1b7a2f3f2eda936d01ead",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "a20b2c52b6e8616487edac8864e6c1d4edc0f90c1d0f52a41726167258c94d58",
+    ".opencode/commands/bkit-build.md": "456468253c6ef4c84118c72425c1c21b81225e75f0713b3271c175810c352a71",
     ".opencode/commands/bkit-debug.md": "d37f8675c77f7d6b0533187b7d25625bfb4e8396becfb76fee8b2218ab4bcafa",
     ".opencode/commands/bkit-design.md": "e4f5d739912a11d534bf20e10274a29522e52f433625cf758b908f305f77cc03",
     ".opencode/commands/bkit-plan.md": "0598555b28b19c631738a34675dbb4c21cb8009d13260d09d124cea5cc0c3bb3",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index ea0743dca..c42bd4ccd 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -377,7 +377,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -700,6 +700,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1301,6 +1332,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1344,6 +1376,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 54f8c8ae8..4ef365f61 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -376,7 +376,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -699,6 +699,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1300,6 +1331,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1343,6 +1375,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 603f5f99a..17955be3c 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -380,7 +380,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first. Record the wait (step 4 `owner-pause` block). On a headless resume at the same question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -703,6 +703,37 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 ---
 
+## After a compaction
+
+**Run only if** the chat was compacted after Step 2.
+
+1. **If** `PUBLISH` is not held **and** `SESSION_DIR` is → run Step 2's route, NEVER with a new prompt file, which loses `publish=false`:
+   ```bash
+   "{BKIT}" status route --workflow=build --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"
+   ```
+   Hold `publish` as `PUBLISH`.
+2. **If** `status route` failed **or** `PUBLISH` is still not held → read the recorded runtime:
+   ```bash
+   "{BKIT}" runtime assert --workflow=build --file="{STATUS}"
+   ```
+   `PUBLISH` = false when `runtime` = LOCAL, otherwise true. Say so.
+3. Find the run's state:
+   ```bash
+   "{BKIT}" status resume --workflow=build --file="{STATUS}"
+   ```
+   Route — first match wins:
+   - **If** `active` = false → the run has ended: finish what is left of Step 16 or the **Failure Path**. NEVER run `workflows start` or enter the **Failure Path** anew.
+   - **If** `verificationRecovery` != null → its **Resume** route, from sub-step 1.
+   - **If** `questions` != null → get the open question, dropping `--token` when not held:
+     ```bash
+     "{BKIT}" workflows start --workflow=build --fid={FID} --month={YYYYMM} --file="{STATUS}" --lock-held --token={LOCK_TOKEN}
+     ```
+     - **If** exit 6 → the lock is missing or another run's: **STOP**, report it and push nothing.
+     - **Else** → the **Resume** rule's **Open decision** steps for `openDecision`.
+   - **Else** → go on where the chat was.
+
+---
+
 ## Pending takeovers
 
 A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification. Step 7 writes their code in the Group Loop.
@@ -1304,6 +1335,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
      - **Else** → sub-step 2.
 
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
+   **If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
    ```bash
    "{BKIT}" workflows summary --workflow=build --file="{STATUS}" --publish={PUBLISH}
    ```
@@ -1347,6 +1379,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.
 
+**If** `PUBLISH` is not held → § After a compaction sub-steps 1-2 first.
 **If** `PUBLISH` = false → **Held close**.
 **Else** → **Publish close**.
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 6da63d4cc..de6b7a8c8 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -698,3 +698,4 @@
 {"schema":3,"ts":1798826149747,"firstTs":1798550778815,"updates":3,"kind":"failure","key":"antigravity-model-unavailable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/render/hosts.ts",".agents/plugins/bkit/skills/manage/SKILL.md","#1401"],"category":"agentic","severity":"MEDIUM","status":"CLOSED","summary":"On Antigravity nothing checks that a helper's pinned model is still offered before the start, so a withdrawn model stops the run","description":".bkit/core/engine/render/hosts.ts:639 starts a helper with its pinned <model>-<effort> through swarm and, when that cannot start, says to report it and leave the role pending. Nothing checks the pin against swarm(action=\"models\") for helpers; only the manage prompt does that, for workers (.agents/plugins/bkit/skills/manage/SKILL.md:85). The model outage itself is Google's.","remediation":"Fixed by #1401: ANTIGRAVITY_SUBAGENT_PROTOCOL checks the model list before a start and records the fallback (covered by hosts.test.ts; not tried on a live Antigravity host)."}
 {"schema":3,"ts":1798826149748,"firstTs":1798826149748,"updates":1,"kind":"failure","key":"finish-bullet-names-undefined-interrupted-review","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-summary"},"references":["1401",".bkit/core/workflows/bkit-debug.md",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","summary":"The Finish bullets of `bkit-debug.md` and `bkit-ship.md` name Interrupted review, which neither file defines.","description":"The Finish bullet says that Interrupted review overrides review repair. `bkit-build.md`, `bkit-design.md` and `bkit-plan.md` define that bullet; `bkit-debug.md` and `bkit-ship.md` do not, so an agent there looks for a rule that is missing. Fix: define the bullet in both files, or drop the reference.","status":"OPEN"}
 {"schema":3,"ts":1798826263490,"firstTs":1798825643221,"updates":2,"kind":"failure","key":"gate-changed-test-links-node-modules-outside-the-allowlist","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1401","scripts/gate/bkit-gate-changed.test.mjs",".bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts"],"category":"correctness","severity":"HIGH","summary":"`bkit:test:rules` is red on `dev`: `scripts/gate/bkit-gate-changed.test.mjs` links the whole `node_modules` folder and is not on the allowlist.","description":"The test `tracked test files and scripts linking a whole node_modules folder equal the exact allowlist` in `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts` finds 5 files and allows 4. The fifth is `scripts/gate/bkit-gate-changed.test.mjs`, which calls `symlinkSync(join(root, \"node_modules\"), join(repo, \"node_modules\"))`. `bkit:gate:changed` does not run `bkit:test:rules`, so builds stay green, and the full check before a push of `dev` goes red. Fix: give that test a checkout without a link to the whole folder, or add the file to the allowlist, which loosens a check and needs approval.","status":"CLOSED","remediation":"Fixed in e7b4a864d: two tests in scripts/gate/bkit-gate-changed.test.mjs link only vitest and prettier into their scratch repos. The allowlist is unchanged."}
+{"schema":3,"ts":1798843916868,"firstTs":1798843916868,"updates":1,"kind":"failure","key":"build-lost-lock-token-stops-release-after-push","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","modelSource":"unavailable"},"references":["1305","https://github.com/cbartens/bkit/issues/1305",".bkit/core/workflows/bkit-build.md",".bkit/core/engine/commands/workflow/locks.ts"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"A `/bkit-build` chat that has lost `LOCK_TOKEN` after a compaction cannot release its own lock, and nothing says what it does then. A publishing build would stop after its push and open no PR.","description":"Checked on 2 January 2027 in a throwaway repo with the run's own lock in place: `bkit locks release --kind=workflow --workflow=build --token=` (empty) exits 4, prints `belongs to another owner, left in place` and leaves the lock; an unfilled `{LOCK_TOKEN}` exits 2. Without the flag the release works (exit 0), because the engine then compares only the workflow and the feature. Step 16 of `.bkit/core/workflows/bkit-build.md` releases the lock after `branches push` and before `prs open`, and sends a failed release to the Failure Path. The stop after the push follows from that text; no whole publishing build was run. Fix idea: say in `bkit-build.md` what a chat without `LOCK_TOKEN` does."}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 372433995..66b9d568f 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,8 +8,8 @@
     "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "workflows": {
-    "ceiling": 59176,
-    "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
+    "ceiling": 59322,
+    "reason": "Q126 B.1: bkit-build.md gives a compacted chat its publish value and open question back (owner, 1 January 2027, https://github.com/cbartens/bkit/issues/1305#issuecomment-8287418394)"
   },
   "managerRaises": {
     "1316": 8
