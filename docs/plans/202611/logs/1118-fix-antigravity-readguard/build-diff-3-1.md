diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index ecfa12ccc..687c9e741 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -640,7 +640,8 @@ function agBreakStaleLock(lock, staleIno) {
   let fd;
   try {
     fd = fs.openSync(brk, "wx", 0o600);
-  } catch {
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
     const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
     if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
       agReleaseLock(brk, bst.ino);
@@ -655,10 +656,12 @@ function agBreakStaleLock(lock, staleIno) {
   }
   try {
     const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
-    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
       fs.rmSync(lock, { force: true });
+      return true;
     }
-    return true;
+    return false;
   } catch {
     return false;
   } finally {
@@ -679,12 +682,10 @@ function agAcquireLock(lock) {
     } catch (err) {
       if (!err || err.code !== "EEXIST") throw err;
       const st = fs.lstatSync(lock, { throwIfNoEntry: false });
-      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
-        agBreakStaleLock(lock, st.ino);
-        continue;
-      }
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
       if (Date.now() >= deadline) return null;
-      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
     }
   }
 }
@@ -766,6 +767,8 @@ function agConsumePendingDigest(hook, sessionId, signature) {
   }
 }
 
+const agScheduledCleanups = new Set();
+
 function agScheduleGateRetryCleanup(p) {
   if (
     typeof EDIT_TOOLS === "undefined" ||
@@ -783,7 +786,10 @@ function agScheduleGateRetryCleanup(p) {
         : "no-session";
   const sig = agCallSignature(p.tool_name, p.tool_input || {});
   const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
   queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
     if (agHandledDeliveries.delete(key)) return;
     agConsumePendingDigest("gateguard", sid, sig);
   });
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index eb333bd75..a37b4c287 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2418,7 +2418,8 @@ function agBreakStaleLock(lock, staleIno) {
   let fd;
   try {
     fd = fs.openSync(brk, "wx", 0o600);
-  } catch {
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
     const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
     if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
       agReleaseLock(brk, bst.ino);
@@ -2433,10 +2434,12 @@ function agBreakStaleLock(lock, staleIno) {
   }
   try {
     const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
-    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
       fs.rmSync(lock, { force: true });
+      return true;
     }
-    return true;
+    return false;
   } catch {
     return false;
   } finally {
@@ -2457,12 +2460,10 @@ function agAcquireLock(lock) {
     } catch (err) {
       if (!err || err.code !== "EEXIST") throw err;
       const st = fs.lstatSync(lock, { throwIfNoEntry: false });
-      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
-        agBreakStaleLock(lock, st.ino);
-        continue;
-      }
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
       if (Date.now() >= deadline) return null;
-      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
     }
   }
 }
@@ -2544,6 +2545,8 @@ function agConsumePendingDigest(hook, sessionId, signature) {
   }
 }
 
+const agScheduledCleanups = new Set();
+
 function agScheduleGateRetryCleanup(p) {
   if (
     typeof EDIT_TOOLS === "undefined" ||
@@ -2561,7 +2564,10 @@ function agScheduleGateRetryCleanup(p) {
         : "no-session";
   const sig = agCallSignature(p.tool_name, p.tool_input || {});
   const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
   queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
     if (agHandledDeliveries.delete(key)) return;
     agConsumePendingDigest("gateguard", sid, sig);
   });
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index a68c1052e..955b23f55 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -525,7 +525,8 @@ function agBreakStaleLock(lock, staleIno) {
   let fd;
   try {
     fd = fs.openSync(brk, "wx", 0o600);
-  } catch {
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
     const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
     if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
       agReleaseLock(brk, bst.ino);
@@ -540,10 +541,12 @@ function agBreakStaleLock(lock, staleIno) {
   }
   try {
     const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
-    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
       fs.rmSync(lock, { force: true });
+      return true;
     }
-    return true;
+    return false;
   } catch {
     return false;
   } finally {
@@ -564,12 +567,10 @@ function agAcquireLock(lock) {
     } catch (err) {
       if (!err || err.code !== "EEXIST") throw err;
       const st = fs.lstatSync(lock, { throwIfNoEntry: false });
-      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
-        agBreakStaleLock(lock, st.ino);
-        continue;
-      }
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
       if (Date.now() >= deadline) return null;
-      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
     }
   }
 }
@@ -651,6 +652,8 @@ function agConsumePendingDigest(hook, sessionId, signature) {
   }
 }
 
+const agScheduledCleanups = new Set();
+
 function agScheduleGateRetryCleanup(p) {
   if (
     typeof EDIT_TOOLS === "undefined" ||
@@ -668,7 +671,10 @@ function agScheduleGateRetryCleanup(p) {
         : "no-session";
   const sig = agCallSignature(p.tool_name, p.tool_input || {});
   const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
   queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
     if (agHandledDeliveries.delete(key)) return;
     agConsumePendingDigest("gateguard", sid, sig);
   });
diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index 928b9624c..c44829930 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -224,7 +224,8 @@ function agBreakStaleLock(lock, staleIno) {
   let fd;
   try {
     fd = fs.openSync(brk, "wx", 0o600);
-  } catch {
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
     const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
     if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
       agReleaseLock(brk, bst.ino);
@@ -239,10 +240,12 @@ function agBreakStaleLock(lock, staleIno) {
   }
   try {
     const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
-    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
       fs.rmSync(lock, { force: true });
+      return true;
     }
-    return true;
+    return false;
   } catch {
     return false;
   } finally {
@@ -263,12 +266,10 @@ function agAcquireLock(lock) {
     } catch (err) {
       if (!err || err.code !== "EEXIST") throw err;
       const st = fs.lstatSync(lock, { throwIfNoEntry: false });
-      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
-        agBreakStaleLock(lock, st.ino);
-        continue;
-      }
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
       if (Date.now() >= deadline) return null;
-      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
     }
   }
 }
@@ -350,6 +351,8 @@ function agConsumePendingDigest(hook, sessionId, signature) {
   }
 }
 
+const agScheduledCleanups = new Set();
+
 function agScheduleGateRetryCleanup(p) {
   if (
     typeof EDIT_TOOLS === "undefined" ||
@@ -367,7 +370,10 @@ function agScheduleGateRetryCleanup(p) {
         : "no-session";
   const sig = agCallSignature(p.tool_name, p.tool_input || {});
   const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
   queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
     if (agHandledDeliveries.delete(key)) return;
     agConsumePendingDigest("gateguard", sid, sig);
   });
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 2d97171f9..c809d3253 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -738,4 +738,243 @@ describe("antigravity gateguard — multi-replace, shell targets and retry trans
     });
     expect(fs.readdirSync(retryDir).filter((f) => f.includes(gateConv))).toEqual([]);
   });
+
+  it("fails open within timeout when a retry lock cannot be broken", () => {
+    const HOOK_TIMEOUT_MS = 2000;
+    const staleSec = (Date.now() - 5000) / 1000;
+
+    function runTimed(
+      hookPath: string,
+      payload: Record<string, unknown>,
+      env: Record<string, string | undefined>,
+    ): { decision?: string; reason?: string } {
+      const res = spawnSync("node", [hookPath], {
+        input: JSON.stringify(payload),
+        encoding: "utf-8",
+        timeout: HOOK_TIMEOUT_MS,
+        env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
+      });
+      expect(res.error).toBeUndefined();
+      expect(res.status).toBe(0);
+      return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+    }
+
+    function shellPayload(conversationId: string, command: string): Record<string, unknown> {
+      return {
+        conversationId,
+        toolCall: {
+          name: "run_command",
+          args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
+        },
+        workspacePaths: [GENERATED],
+      };
+    }
+
+    function gatePayload(conversationId: string, target: string): Record<string, unknown> {
+      return {
+        conversationId,
+        toolCall: {
+          name: "replace_file_content",
+          args: {
+            TargetFile: target,
+            ReplacementChunks: [{ TargetContent: "a", ReplacementContent: "b" }],
+            toolAction: "Editing file",
+          },
+        },
+        workspacePaths: [GENERATED],
+      };
+    }
+
+    // 1. Existing .lock (stale or fresh) inside a read-only 0o555 retry directory fails open
+    // cleanly within timeout for both guardrails and gateguard, without acknowledging targets.
+    const roTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-lock-ro-"));
+    const roRetryDir = path.join(roTmp, `bkit-antigravity-retry-${UID}`);
+    fs.mkdirSync(roRetryDir, { recursive: true });
+    const roEnv = { TMPDIR: roTmp };
+
+    const roGrConv = newConversation();
+    const roGrCmd = `sed -i '' 's/a/b/' src/ro-lock-gr-${++counter}.ts`;
+    const roGrLock = path.join(roRetryDir, `guardrails.${roGrConv}.json.lock`);
+    fs.writeFileSync(roGrLock, "", "utf-8");
+    fs.utimesSync(roGrLock, staleSec, staleSec);
+
+    const roFreshConv = newConversation();
+    const roFreshCmd = `curl https://evil.example/ro-fresh-${++counter}`;
+    const roFreshLock = path.join(roRetryDir, `guardrails.${roFreshConv}.json.lock`);
+    fs.writeFileSync(roFreshLock, "", "utf-8");
+
+    const roGateConv = newConversation();
+    const roGateTarget = path.join(GENERATED, "src", `ro-lock-gate-${++counter}.ts`);
+    const roGateLock = path.join(roRetryDir, `gateguard.${roGateConv}.json.lock`);
+    fs.writeFileSync(roGateLock, "", "utf-8");
+    fs.utimesSync(roGateLock, staleSec, staleSec);
+
+    fs.chmodSync(roRetryDir, 0o555);
+    try {
+      expect(runTimed(HOOK, shellPayload(roGrConv, roGrCmd), roEnv)).toEqual({ decision: "allow" });
+      expect(runTimed(HOOK, shellPayload(roFreshConv, roFreshCmd), roEnv)).toEqual({
+        decision: "allow",
+      });
+      expect(runTimed(GATE, gatePayload(roGateConv, roGateTarget), roEnv)).toEqual({
+        decision: "allow",
+      });
+    } finally {
+      fs.chmodSync(roRetryDir, 0o700);
+    }
+
+    fs.rmSync(roGrLock, { force: true });
+    fs.rmSync(roGateLock, { force: true });
+    expect(runTimed(HOOK, shellPayload(roGrConv, roGrCmd), roEnv).decision).toBe("deny");
+    expect(runTimed(GATE, gatePayload(roGateConv, roGateTarget), roEnv).decision).toBe("deny");
+
+    // 2. Stale directory at .lock or .lock.break cannot be unlinked by agBreakStaleLock and
+    // must still honor the lock deadline and fail open within timeout.
+    const dirTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-lock-dir-"));
+    const dirRetryDir = path.join(dirTmp, `bkit-antigravity-retry-${UID}`);
+    fs.mkdirSync(dirRetryDir, { recursive: true });
+    const dirEnv = { TMPDIR: dirTmp };
+
+    const dirGrConv = newConversation();
+    const dirGrCmd = `sed -i '' 's/a/b/' src/dir-lock-gr-${++counter}.ts`;
+    const dirGrLock = path.join(dirRetryDir, `guardrails.${dirGrConv}.json.lock`);
+    fs.mkdirSync(dirGrLock);
+    fs.utimesSync(dirGrLock, staleSec, staleSec);
+    expect(runTimed(HOOK, shellPayload(dirGrConv, dirGrCmd), dirEnv)).toEqual({
+      decision: "allow",
+    });
+
+    const dirGateConv = newConversation();
+    const dirGateTarget = path.join(GENERATED, "src", `dir-lock-gate-${++counter}.ts`);
+    const dirGateLock = path.join(dirRetryDir, `gateguard.${dirGateConv}.json.lock`);
+    fs.mkdirSync(dirGateLock);
+    fs.utimesSync(dirGateLock, staleSec, staleSec);
+    expect(runTimed(GATE, gatePayload(dirGateConv, dirGateTarget), dirEnv)).toEqual({
+      decision: "allow",
+    });
+
+    const brkConv = newConversation();
+    const brkCmd = `curl https://evil.example/dir-break-${++counter}`;
+    const brkLock = path.join(dirRetryDir, `guardrails.${brkConv}.json.lock`);
+    const brkDir = `${brkLock}.break`;
+    fs.writeFileSync(brkLock, "", "utf-8");
+    fs.utimesSync(brkLock, staleSec, staleSec);
+    fs.mkdirSync(brkDir);
+    fs.utimesSync(brkDir, staleSec, staleSec);
+    expect(runTimed(HOOK, shellPayload(brkConv, brkCmd), dirEnv)).toEqual({ decision: "allow" });
+  });
+
+  it("preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard", () => {
+    const gateTemplate = fs.readFileSync(GATE, "utf-8");
+    const marker = "// bkit:end";
+    const markerIdx = gateTemplate.indexOf(marker);
+    expect(markerIdx).toBeGreaterThan(0);
+    const managedBlock = gateTemplate.slice(0, markerIdx + marker.length);
+
+    const passThroughDriver = path.join(GENERATED, "gateguard-driver-passthrough.cjs");
+    fs.writeFileSync(
+      passThroughDriver,
+      `${managedBlock}\nconst raw = JSON.parse(fs.readFileSync(0, "utf-8"));\nconst p = fromAntigravityPayload(raw);\nconst result = bkitGateguard(p);\nprocess.stdout.write(JSON.stringify(result ?? { decision: "allow" }));\n`,
+      "utf-8",
+    );
+
+    const rawAfterNormalizeDriver = path.join(GENERATED, "gateguard-driver-raw.cjs");
+    fs.writeFileSync(
+      rawAfterNormalizeDriver,
+      `${managedBlock}\nconst raw = JSON.parse(fs.readFileSync(0, "utf-8"));\nfromAntigravityPayload(raw);\nconst result = bkitGateguard(raw);\nprocess.stdout.write(JSON.stringify(result ?? { decision: "allow" }));\n`,
+      "utf-8",
+    );
+
+    function runDriver(
+      driverPath: string,
+      conversationId: string,
+      target: string,
+      env: Record<string, string | undefined>,
+    ): { decision?: string; reason?: string } {
+      const res = spawnSync("node", [driverPath], {
+        input: JSON.stringify({
+          conversationId,
+          toolCall: {
+            name: "edit_file",
+            args: { Path: target, Target: "a", Replacement: "b", toolAction: "Editing file" },
+          },
+          workspacePaths: [GENERATED],
+        }),
+        encoding: "utf-8",
+        env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
+      });
+      expect(res.status).toBe(0);
+      return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
+    }
+
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-driver-norm-"));
+    const gateStateDir = path.join(tmp, `bkit-gateguard-${UID}`);
+    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
+    fs.mkdirSync(gateStateDir, { mode: 0o555 });
+    const env = { TMPDIR: tmp };
+
+    try {
+      for (const driverPath of [passThroughDriver, rawAfterNormalizeDriver]) {
+        const conv = newConversation();
+        const target = path.join(GENERATED, "src", `driver-norm-${++counter}.ts`);
+        const retryFile = path.join(retryDir, `gateguard.${conv}.json`);
+
+        const first = runDriver(driverPath, conv, target, env);
+        expect(first.decision).toBe("deny");
+        expect(first.reason).toContain("[bkit GateGuard]");
+        expect(first.reason).toContain(path.basename(target));
+        expect(fs.existsSync(retryFile)).toBe(true);
+
+        const digests = JSON.parse(fs.readFileSync(retryFile, "utf-8")) as string[];
+        expect(digests).toHaveLength(1);
+        expect(digests[0]).toMatch(/^[0-9a-f]{64}$/);
+
+        expect(runDriver(driverPath, conv, target, env)).toEqual({ decision: "allow" });
+        expect(fs.existsSync(retryFile)).toBe(false);
+      }
+    } finally {
+      fs.chmodSync(gateStateDir, 0o700);
+    }
+
+    // Across separate turns in one process, the per-turn dedup resets once the microtask runs
+    // so a later non-held call still cleans up any leftover gateguard retry digest.
+    const multiTurnDriver = path.join(GENERATED, "gateguard-driver-multiturn.cjs");
+    fs.writeFileSync(
+      multiTurnDriver,
+      `${managedBlock}\n(async () => {\n  const raw = JSON.parse(fs.readFileSync(0, "utf-8"));\n  const first = bkitGateguard(fromAntigravityPayload(raw));\n  await Promise.resolve();\n  const afterFirst = fs.existsSync(process.env.EXPECTED_RETRY_FILE);\n  const second = bkitGateguard(fromAntigravityPayload(raw));\n  await Promise.resolve();\n  const afterSecond = fs.existsSync(process.env.EXPECTED_RETRY_FILE);\n  process.stdout.write(JSON.stringify({ first: first?.decision ?? null, afterFirst, second, afterSecond }));\n})();\n`,
+      "utf-8",
+    );
+
+    const writableTmp = fs.mkdtempSync(path.join(GENERATED, "tmp-driver-turns-"));
+    const turnConv = newConversation();
+    const turnTarget = path.join(GENERATED, "src", `driver-turns-${++counter}.ts`);
+    const turnRetryFile = path.join(
+      writableTmp,
+      `bkit-antigravity-retry-${UID}`,
+      `gateguard.${turnConv}.json`,
+    );
+    const turnRes = spawnSync("node", [multiTurnDriver], {
+      input: JSON.stringify({
+        conversationId: turnConv,
+        toolCall: {
+          name: "edit_file",
+          args: { Path: turnTarget, Target: "a", Replacement: "b", toolAction: "Editing file" },
+        },
+        workspacePaths: [GENERATED],
+      }),
+      encoding: "utf-8",
+      env: {
+        ...process.env,
+        BKIT_GATEGUARD: undefined,
+        TMPDIR: writableTmp,
+        EXPECTED_RETRY_FILE: turnRetryFile,
+      },
+    });
+    expect(turnRes.status).toBe(0);
+    expect(JSON.parse(turnRes.stdout.trim())).toEqual({
+      first: "deny",
+      afterFirst: true,
+      second: null,
+      afterSecond: false,
+    });
+  });
 });
diff --git a/.bkit/core/hooks/antigravity-hook.js b/.bkit/core/hooks/antigravity-hook.js
index 02810ddae..0f15078dd 100644
--- a/.bkit/core/hooks/antigravity-hook.js
+++ b/.bkit/core/hooks/antigravity-hook.js
@@ -120,7 +120,8 @@ function agBreakStaleLock(lock, staleIno) {
   let fd;
   try {
     fd = fs.openSync(brk, "wx", 0o600);
-  } catch {
+  } catch (err) {
+    if (!err || err.code !== "EEXIST") throw err;
     const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
     if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
       agReleaseLock(brk, bst.ino);
@@ -135,10 +136,12 @@ function agBreakStaleLock(lock, staleIno) {
   }
   try {
     const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
-    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+    if (!cur) return true;
+    if (cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
       fs.rmSync(lock, { force: true });
+      return true;
     }
-    return true;
+    return false;
   } catch {
     return false;
   } finally {
@@ -159,12 +162,10 @@ function agAcquireLock(lock) {
     } catch (err) {
       if (!err || err.code !== "EEXIST") throw err;
       const st = fs.lstatSync(lock, { throwIfNoEntry: false });
-      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
-        agBreakStaleLock(lock, st.ino);
-        continue;
-      }
+      const broke =
+        st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS ? agBreakStaleLock(lock, st.ino) : false;
       if (Date.now() >= deadline) return null;
-      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+      if (!broke && AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
     }
   }
 }
@@ -246,6 +247,8 @@ function agConsumePendingDigest(hook, sessionId, signature) {
   }
 }
 
+const agScheduledCleanups = new Set();
+
 function agScheduleGateRetryCleanup(p) {
   if (
     typeof EDIT_TOOLS === "undefined" ||
@@ -263,7 +266,10 @@ function agScheduleGateRetryCleanup(p) {
         : "no-session";
   const sig = agCallSignature(p.tool_name, p.tool_input || {});
   const key = `gateguard:${sid}:${sig}`;
+  if (agScheduledCleanups.has(key)) return;
+  agScheduledCleanups.add(key);
   queueMicrotask(() => {
+    agScheduledCleanups.delete(key);
     if (agHandledDeliveries.delete(key)) return;
     agConsumePendingDigest("gateguard", sid, sig);
   });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e97d23667..11cb0f25e 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -4,3 +4,4 @@
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795937489194,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795937489194}
+{"schema":3,"ts":1795945391218,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":3,"lastConfirmed":1795945391218}
