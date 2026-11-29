diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index acf2f57ae..ecfa12ccc 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -534,12 +534,16 @@ function composeAdvice(v, host, budget, call = {}) {
  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
  */
 function fromAntigravityPayload(payload) {
-  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
   const args =
     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
   const roots = payload.workspacePaths;
   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
-  return {
+  const out = {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
@@ -551,6 +555,8 @@ function fromAntigravityPayload(payload) {
           : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
+  agScheduleGateRetryCleanup(out);
+  return out;
 }
 
 // Model-written labels that differ between two otherwise identical calls.
@@ -593,17 +599,194 @@ const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 const AG_RETRY_MAX = 32;
 const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch {
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
+        agBreakStaleLock(lock, st.ino);
+        continue;
+      }
+      if (Date.now() >= deadline) return null;
+      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
 
 function readPendingDigests(file) {
-  if (!fs.existsSync(file)) return [];
-  const raw = fs.readFileSync(file, "utf-8").trim();
-  if (!raw) return [];
-  if (AG_SHA256_HEX.test(raw)) return [raw];
-  const parsed = JSON.parse(raw);
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
   return Array.isArray(parsed) &&
     parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
-    ? parsed
-    : null;
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  queueMicrotask(() => {
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
 }
 
 /**
@@ -613,24 +796,35 @@ function readPendingDigests(file) {
  * the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
-  // One-way digests of pending call signatures: the retry store is world-readable and has
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
   // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
   try {
-    const pending = readPendingDigests(file);
-    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
-      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
+      else agWritePendingAtomic(file, remaining);
       return { decision: { decision: "allow" }, delivered: false };
     }
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
   return {
     decision: {
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 3d6bd688d..eb333bd75 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2312,12 +2312,16 @@ function classifyRead(filePath) {
  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
  */
 function fromAntigravityPayload(payload) {
-  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
   const args =
     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
   const roots = payload.workspacePaths;
   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
-  return {
+  const out = {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
@@ -2329,6 +2333,8 @@ function fromAntigravityPayload(payload) {
           : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
+  agScheduleGateRetryCleanup(out);
+  return out;
 }
 
 // Model-written labels that differ between two otherwise identical calls.
@@ -2371,17 +2377,194 @@ const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 const AG_RETRY_MAX = 32;
 const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch {
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
+        agBreakStaleLock(lock, st.ino);
+        continue;
+      }
+      if (Date.now() >= deadline) return null;
+      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
 
 function readPendingDigests(file) {
-  if (!fs.existsSync(file)) return [];
-  const raw = fs.readFileSync(file, "utf-8").trim();
-  if (!raw) return [];
-  if (AG_SHA256_HEX.test(raw)) return [raw];
-  const parsed = JSON.parse(raw);
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
   return Array.isArray(parsed) &&
     parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
-    ? parsed
-    : null;
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  queueMicrotask(() => {
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
 }
 
 /**
@@ -2391,24 +2574,35 @@ function readPendingDigests(file) {
  * the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
-  // One-way digests of pending call signatures: the retry store is world-readable and has
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
   // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
   try {
-    const pending = readPendingDigests(file);
-    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
-      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
+      else agWritePendingAtomic(file, remaining);
       return { decision: { decision: "allow" }, delivered: false };
     }
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
   return {
     decision: {
diff --git a/.agents/plugins/bkit/hooks/bkit-readguard.cjs b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
index 08eb7c7cf..a68c1052e 100644
--- a/.agents/plugins/bkit/hooks/bkit-readguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-readguard.cjs
@@ -144,13 +144,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -377,13 +387,15 @@ function bkitReadguard(payload) {
       input.target_file ??
       input.AbsolutePath ??
       input.Path;
+    const maxLimit = tool === "read_file" ? 800 : undefined;
     targets = toolReadTarget(
       file,
       cwd,
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
-      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
+      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
+      maxLimit,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
@@ -407,12 +419,16 @@ function bkitReadguard(payload) {
  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
  */
 function fromAntigravityPayload(payload) {
-  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
   const args =
     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
   const roots = payload.workspacePaths;
   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
-  return {
+  const out = {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
@@ -424,6 +440,8 @@ function fromAntigravityPayload(payload) {
           : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
+  agScheduleGateRetryCleanup(out);
+  return out;
 }
 
 // Model-written labels that differ between two otherwise identical calls.
@@ -466,17 +484,194 @@ const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 const AG_RETRY_MAX = 32;
 const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch {
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
+        agBreakStaleLock(lock, st.ino);
+        continue;
+      }
+      if (Date.now() >= deadline) return null;
+      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
 
 function readPendingDigests(file) {
-  if (!fs.existsSync(file)) return [];
-  const raw = fs.readFileSync(file, "utf-8").trim();
-  if (!raw) return [];
-  if (AG_SHA256_HEX.test(raw)) return [raw];
-  const parsed = JSON.parse(raw);
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
   return Array.isArray(parsed) &&
     parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
-    ? parsed
-    : null;
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  queueMicrotask(() => {
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
 }
 
 /**
@@ -486,24 +681,35 @@ function readPendingDigests(file) {
  * the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
-  // One-way digests of pending call signatures: the retry store is world-readable and has
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
   // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
   try {
-    const pending = readPendingDigests(file);
-    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
-      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
+      else agWritePendingAtomic(file, remaining);
       return { decision: { decision: "allow" }, delivered: false };
     }
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
   return {
     decision: {
diff --git a/.agents/plugins/bkit/hooks/bkit-rules.cjs b/.agents/plugins/bkit/hooks/bkit-rules.cjs
index e0cf657c0..928b9624c 100644
--- a/.agents/plugins/bkit/hooks/bkit-rules.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-rules.cjs
@@ -118,12 +118,16 @@ function rulesReadAdviceOnce(sessionId) {
  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
  */
 function fromAntigravityPayload(payload) {
-  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
   const args =
     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
   const roots = payload.workspacePaths;
   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
-  return {
+  const out = {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
@@ -135,6 +139,8 @@ function fromAntigravityPayload(payload) {
           : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
+  agScheduleGateRetryCleanup(out);
+  return out;
 }
 
 // Model-written labels that differ between two otherwise identical calls.
@@ -177,17 +183,194 @@ const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 const AG_RETRY_MAX = 32;
 const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch {
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
+        agBreakStaleLock(lock, st.ino);
+        continue;
+      }
+      if (Date.now() >= deadline) return null;
+      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
 
 function readPendingDigests(file) {
-  if (!fs.existsSync(file)) return [];
-  const raw = fs.readFileSync(file, "utf-8").trim();
-  if (!raw) return [];
-  if (AG_SHA256_HEX.test(raw)) return [raw];
-  const parsed = JSON.parse(raw);
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
   return Array.isArray(parsed) &&
     parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
-    ? parsed
-    : null;
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  queueMicrotask(() => {
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
 }
 
 /**
@@ -197,24 +380,35 @@ function readPendingDigests(file) {
  * the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
-  // One-way digests of pending call signatures: the retry store is world-readable and has
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
   // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
   try {
-    const pending = readPendingDigests(file);
-    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
-      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
+      else agWritePendingAtomic(file, remaining);
       return { decision: { decision: "allow" }, delivered: false };
     }
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
   return {
     decision: {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index acb1f0a00..2d97171f9 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -6,7 +6,7 @@ import * as crypto from "node:crypto";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
 import { afterAll, describe, expect, it } from "vitest";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
 import { readTemplate } from "../../render/parts";
@@ -584,4 +584,158 @@ describe("antigravity gateguard — multi-replace, shell targets and retry trans
     expect(gateWrite.reason).toContain("First edit to");
     expect(gateWrite.reason).not.toContain("New file");
   });
+
+  function spawnShellAsync(
+    command: string,
+    conversationId: string,
+    env: Record<string, string | undefined> = {},
+  ): Promise<{ decision?: string; reason?: string }> {
+    return new Promise((resolve, reject) => {
+      const child = spawn("node", [HOOK], {
+        stdio: ["pipe", "pipe", "pipe"],
+        env: { ...process.env, ...env },
+      });
+      let stdout = "";
+      let stderr = "";
+      child.stdout.setEncoding("utf-8");
+      child.stderr.setEncoding("utf-8");
+      child.stdout.on("data", (chunk: string) => {
+        stdout += chunk;
+      });
+      child.stderr.on("data", (chunk: string) => {
+        stderr += chunk;
+      });
+      child.on("error", reject);
+      child.on("close", (code) => {
+        if (code !== 0) {
+          reject(new Error(`hook exited ${String(code)}: ${stderr}`));
+          return;
+        }
+        resolve(JSON.parse(stdout.trim()) as { decision?: string; reason?: string });
+      });
+      child.stdin.end(
+        JSON.stringify({
+          conversationId,
+          toolCall: {
+            name: "run_command",
+            args: { CommandLine: command, Cwd: GENERATED, toolAction: "Run" },
+          },
+          workspacePaths: [GENERATED],
+        }),
+      );
+    });
+  }
+
+  it("persists and consumes all digests when parallel hook processes run concurrently", async () => {
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-concurrent-"));
+    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
+    const env = { TMPDIR: tmp };
+
+    for (let round = 0; round < 3; round += 1) {
+      const conv = newConversation();
+      const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
+      const commands = Array.from(
+        { length: 8 },
+        (_, i) => `curl https://evil.example/concurrent-${round}-${i}`,
+      );
+
+      const held = await Promise.all(commands.map((cmd) => spawnShellAsync(cmd, conv, env)));
+      expect(held.map((r) => r.decision)).toEqual(commands.map(() => "deny"));
+      for (const r of held) expect(r.reason).toContain("outbound fetch");
+
+      const rawHeld = fs.readFileSync(retryFile, "utf-8");
+      expect(rawHeld).not.toContain("evil.example");
+      expect(rawHeld).not.toContain("concurrent-");
+      const heldDigests = JSON.parse(rawHeld) as string[];
+      expect(Array.isArray(heldDigests)).toBe(true);
+      for (const d of heldDigests) expect(d).toMatch(/^[0-9a-f]{64}$/);
+      expect(new Set(heldDigests).size).toBe(commands.length);
+
+      const retries = await Promise.all(commands.map((cmd) => spawnShellAsync(cmd, conv, env)));
+      expect(retries).toEqual(commands.map(() => ({ decision: "allow" })));
+      expect(fs.existsSync(retryFile)).toBe(false);
+    }
+  });
+
+  it("recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file", () => {
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-recover-schema-"));
+    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
+    fs.mkdirSync(retryDir, { recursive: true });
+    const env = { TMPDIR: tmp };
+
+    for (const invalid of ["{not-json", "{}", '["not-a-digest"]']) {
+      const conv = newConversation();
+      const retryFile = path.join(retryDir, `guardrails.${conv}.json`);
+      const cmd = `sed -i '' 's/a/b/' src/recover-gr-${++counter}.ts`;
+      fs.writeFileSync(retryFile, invalid, "utf-8");
+
+      // The affected call fails open without acknowledging undelivered targets.
+      expect(runShell(cmd, conv, env)).toEqual({ decision: "allow" });
+
+      // Subsequent call in the same conversation recovers and delivers the deny-once advisory.
+      const recovered = runShell(cmd, conv, env);
+      expect(recovered.decision).toBe("deny");
+      expect(recovered.reason).toContain("edits files through the shell");
+      expect(recovered.reason).toContain("Repeat the same call to proceed.");
+      expect(runShell(cmd, conv, env)).toEqual({ decision: "allow" });
+      expect(fs.existsSync(retryFile)).toBe(false);
+
+      const gateConv = newConversation();
+      const gateRetryFile = path.join(retryDir, `gateguard.${gateConv}.json`);
+      const target = path.join(GENERATED, "src", `recover-gate-${++counter}.ts`);
+      fs.writeFileSync(gateRetryFile, invalid, "utf-8");
+
+      expect(edit("replace_file_content", target, gateConv, env)).toEqual({ decision: "allow" });
+      const gateRecovered = edit("replace_file_content", target, gateConv, env);
+      expect(gateRecovered.decision).toBe("deny");
+      expect(gateRecovered.reason).toContain("First edit to");
+      expect(gateRecovered.reason).toContain(path.basename(target));
+      expect(edit("replace_file_content", target, gateConv, env)).toEqual({ decision: "allow" });
+      expect(fs.existsSync(gateRetryFile)).toBe(false);
+    }
+  });
+
+  it("recovers adviseOnce advisories after a corrupt retry file fails open once", () => {
+    const tmp = fs.mkdtempSync(path.join(GENERATED, "tmp-recover-advisories-"));
+    const retryDir = path.join(tmp, `bkit-antigravity-retry-${UID}`);
+    fs.mkdirSync(retryDir, { recursive: true });
+    const env = { TMPDIR: tmp };
+    const tornJson = `["${"a".repeat(64)}"]}`;
+
+    // Non-allowlisted outbound-fetch advisory recovers after torn/corrupt retry file fails open once.
+    const fetchConv = newConversation();
+    const fetchRetryFile = path.join(retryDir, `guardrails.${fetchConv}.json`);
+    fs.writeFileSync(fetchRetryFile, tornJson, "utf-8");
+
+    expect(runShell("curl https://evil.example/first-fetch", fetchConv, env)).toEqual({
+      decision: "allow",
+    });
+    const secondFetch = runShell("curl https://evil.example/second-fetch", fetchConv, env);
+    expect(secondFetch.decision).toBe("deny");
+    expect(secondFetch.reason).toContain("outbound fetch");
+    expect(fs.statSync(fetchRetryFile).mode & 0o777).toBe(0o600);
+    expect(runShell("curl https://evil.example/second-fetch", fetchConv, env)).toEqual({
+      decision: "allow",
+    });
+    expect(fs.readdirSync(retryDir).filter((f) => f.includes(fetchConv))).toEqual([]);
+
+    // Quality-gate config advisory recovers after torn/corrupt retry file fails open once.
+    const gateConv = newConversation();
+    const gateRetryFile = path.join(retryDir, `gateguard.${gateConv}.json`);
+    const tsconfigPath = path.join(GENERATED, `tsconfig.task7-${++counter}.json`);
+    fs.writeFileSync(gateRetryFile, tornJson, "utf-8");
+
+    expect(edit("replace_file_content", tsconfigPath, gateConv, env)).toEqual({
+      decision: "allow",
+    });
+    const secondGate = edit("replace_file_content", tsconfigPath, gateConv, env);
+    expect(secondGate.decision).toBe("deny");
+    expect(secondGate.reason).toContain("quality-gate config");
+    expect(secondGate.reason).toContain(path.basename(tsconfigPath));
+    expect(fs.statSync(gateRetryFile).mode & 0o777).toBe(0o600);
+    expect(edit("replace_file_content", tsconfigPath, gateConv, env)).toEqual({
+      decision: "allow",
+    });
+    expect(fs.readdirSync(retryDir).filter((f) => f.includes(gateConv))).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
index 883406ef1..c324d5c34 100644
--- a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
@@ -724,6 +724,100 @@ describe("readguard parity — documented deviations", () => {
     expect(zeroOffsetRepeat.decision).toBe("deny");
     expect(zeroOffsetRepeat.reason).toContain("lines 1-200");
   });
+
+  it("read_file clamps explicit EndLine to 800 lines so lines 801-1600 are not flagged as repeat", () => {
+    const session = newSession();
+    const largeFile = newFile(2500);
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 1, EndLine: 1600 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: session,
+        toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 801, EndLine: 1600 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+
+    const repeatClampedFirstPage = spawnHook(ANTIGRAVITY_HOOK, {
+      conversationId: session,
+      toolCall: { name: "read_file", args: { Path: largeFile, StartLine: 1, EndLine: 800 } },
+      workspacePaths: [WORK],
+    });
+    expect(repeatClampedFirstPage.decision).toBe("deny");
+    expect(repeatClampedFirstPage.reason).toContain("lines 1-800");
+
+    // Non-1 StartLine with wide EndLine also clamps to StartLine + 799.
+    const offsetSession = newSession();
+    const offsetFile = newFile(2500);
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: offsetSession,
+        toolCall: { name: "read_file", args: { Path: offsetFile, StartLine: 201, EndLine: 1500 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: offsetSession,
+        toolCall: { name: "read_file", args: { Path: offsetFile, StartLine: 1001, EndLine: 1500 } },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+
+    // view_file and Read keep their uncapped explicit range behavior.
+    const viewSession = newSession();
+    const viewFile = newFile(2500);
+    expect(
+      spawnHook(ANTIGRAVITY_HOOK, {
+        conversationId: viewSession,
+        toolCall: {
+          name: "view_file",
+          args: { AbsolutePath: viewFile, StartLine: 1, EndLine: 1600 },
+        },
+        workspacePaths: [WORK],
+      }),
+    ).toEqual({ decision: "allow" });
+    const viewWithinExplicit = spawnHook(ANTIGRAVITY_HOOK, {
+      conversationId: viewSession,
+      toolCall: {
+        name: "view_file",
+        args: { AbsolutePath: viewFile, StartLine: 801, EndLine: 1600 },
+      },
+      workspacePaths: [WORK],
+    });
+    expect(viewWithinExplicit.decision).toBe("deny");
+    expect(viewWithinExplicit.reason).toContain("lines 801-1600");
+
+    const claudeSession = newSession();
+    const claudeFile = newFile(2500);
+    expect(
+      claudeShaped(
+        spawnHook(CLAUDE_HOOK, {
+          tool_name: "Read",
+          tool_input: { file_path: claudeFile, offset: 1, limit: 2200 },
+          session_id: claudeSession,
+          cwd: WORK,
+          hook_event_name: "PreToolUse",
+        }),
+      ),
+    ).toBe("");
+    expect(
+      claudeShaped(
+        spawnHook(CLAUDE_HOOK, {
+          tool_name: "Read",
+          tool_input: { file_path: claudeFile, offset: 2001, limit: 200 },
+          session_id: claudeSession,
+          cwd: WORK,
+          hook_event_name: "PreToolUse",
+        }),
+      ),
+    ).toContain("lines 2001-2200");
+  });
 });
 
 describe("readguard structural parity", () => {
diff --git a/.bkit/core/hooks/antigravity-hook.js b/.bkit/core/hooks/antigravity-hook.js
index a9208f2a8..02810ddae 100644
--- a/.bkit/core/hooks/antigravity-hook.js
+++ b/.bkit/core/hooks/antigravity-hook.js
@@ -14,12 +14,16 @@
  * already in that shape (a consumer's own matcher, a test) passes through unchanged.
  */
 function fromAntigravityPayload(payload) {
-  if (!payload || typeof payload !== "object" || !payload.toolCall) return payload;
+  if (!payload || typeof payload !== "object") return payload;
+  if (!payload.toolCall) {
+    agScheduleGateRetryCleanup(payload);
+    return payload;
+  }
   const args =
     payload.toolCall.args && typeof payload.toolCall.args === "object" ? payload.toolCall.args : {};
   const roots = payload.workspacePaths;
   const root = Array.isArray(roots) && typeof roots[0] === "string" ? roots[0] : undefined;
-  return {
+  const out = {
     tool_name: payload.toolCall.name,
     tool_input: args,
     session_id: payload.conversationId,
@@ -31,6 +35,8 @@ function fromAntigravityPayload(payload) {
           : root,
     workspace_roots: Array.isArray(roots) ? roots : [],
   };
+  agScheduleGateRetryCleanup(out);
+  return out;
 }
 
 // Model-written labels that differ between two otherwise identical calls.
@@ -73,17 +79,194 @@ const AG_RETRY_SUFFIX =
   "\nThis call was held once so you see this advisory. Repeat the same call to proceed.";
 const AG_RETRY_MAX = 32;
 const AG_SHA256_HEX = /^[0-9a-f]{64}$/;
+const AG_LOCK_STALE_MS = 250;
+const AG_LOCK_WAIT_MS = 750;
+const AG_LOCK_POLL_MS = 5;
+const AG_SLEEP_BUF =
+  typeof SharedArrayBuffer === "function" ? new Int32Array(new SharedArrayBuffer(4)) : null;
+const AG_OPEN_READ_FLAGS =
+  fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) | (fs.constants.O_NONBLOCK ?? 0);
+const agHandledDeliveries = new Set();
+
+function agIsOwnedRegular(st) {
+  if (!st || !st.isFile() || st.isSymbolicLink()) return false;
+  return typeof process.getuid !== "function" || st.uid === process.getuid();
+}
+
+function agRemoveOwnedRegular(file, ino) {
+  try {
+    const cur = fs.lstatSync(file, { throwIfNoEntry: false });
+    if (agIsOwnedRegular(cur) && cur.ino === ino) {
+      fs.rmSync(file, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agReleaseLock(lock, ino) {
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === ino) fs.rmSync(lock, { force: true });
+    return true;
+  } catch {
+    return false;
+  }
+}
+
+function agBreakStaleLock(lock, staleIno) {
+  const brk = `${lock}.break`;
+  let fd;
+  try {
+    fd = fs.openSync(brk, "wx", 0o600);
+  } catch {
+    const bst = fs.lstatSync(brk, { throwIfNoEntry: false });
+    if (bst && Date.now() - bst.mtimeMs >= AG_LOCK_STALE_MS) {
+      agReleaseLock(brk, bst.ino);
+    }
+    return false;
+  }
+  let brkIno = null;
+  try {
+    brkIno = fs.fstatSync(fd).ino;
+  } finally {
+    fs.closeSync(fd);
+  }
+  try {
+    const cur = fs.lstatSync(lock, { throwIfNoEntry: false });
+    if (cur && cur.ino === staleIno && Date.now() - cur.mtimeMs >= AG_LOCK_STALE_MS) {
+      fs.rmSync(lock, { force: true });
+    }
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (brkIno !== null) agReleaseLock(brk, brkIno);
+  }
+}
+
+function agAcquireLock(lock) {
+  const deadline = Date.now() + AG_LOCK_WAIT_MS;
+  for (;;) {
+    try {
+      const fd = fs.openSync(lock, "wx", 0o600);
+      try {
+        return fs.fstatSync(fd).ino;
+      } finally {
+        fs.closeSync(fd);
+      }
+    } catch (err) {
+      if (!err || err.code !== "EEXIST") throw err;
+      const st = fs.lstatSync(lock, { throwIfNoEntry: false });
+      if (st && Date.now() - st.mtimeMs >= AG_LOCK_STALE_MS) {
+        agBreakStaleLock(lock, st.ino);
+        continue;
+      }
+      if (Date.now() >= deadline) return null;
+      if (AG_SLEEP_BUF) Atomics.wait(AG_SLEEP_BUF, 0, 0, AG_LOCK_POLL_MS);
+    }
+  }
+}
+
+function agWritePendingAtomic(file, digests) {
+  const tmp = `${file}.${process.pid}.${crypto.randomBytes(6).toString("hex")}.tmp`;
+  let tmpIno = null;
+  let renamed = false;
+  try {
+    const fd = fs.openSync(tmp, "wx", 0o600);
+    try {
+      tmpIno = fs.fstatSync(fd).ino;
+      fs.fchmodSync(fd, 0o600);
+      fs.writeFileSync(fd, JSON.stringify(digests), "utf-8");
+    } finally {
+      fs.closeSync(fd);
+    }
+    fs.renameSync(tmp, file);
+    renamed = true;
+  } finally {
+    if (!renamed && tmpIno !== null) agReleaseLock(tmp, tmpIno);
+  }
+}
 
 function readPendingDigests(file) {
-  if (!fs.existsSync(file)) return [];
-  const raw = fs.readFileSync(file, "utf-8").trim();
-  if (!raw) return [];
-  if (AG_SHA256_HEX.test(raw)) return [raw];
-  const parsed = JSON.parse(raw);
+  let fd;
+  try {
+    fd = fs.openSync(file, AG_OPEN_READ_FLAGS);
+  } catch (err) {
+    if (err && err.code === "ENOENT") return { digests: [], unlink: false };
+    return { digests: null, unlink: false };
+  }
+  let st;
+  let raw;
+  try {
+    st = fs.fstatSync(fd);
+    if (!agIsOwnedRegular(st)) return { digests: null, unlink: false };
+    raw = fs.readFileSync(fd, "utf-8").trim();
+  } finally {
+    fs.closeSync(fd);
+  }
+  if (!raw) return { digests: [], unlink: false };
+  if (AG_SHA256_HEX.test(raw)) return { digests: [raw], unlink: false };
+  let parsed;
+  try {
+    parsed = JSON.parse(raw);
+  } catch {
+    return { digests: null, unlink: true, ino: st.ino };
+  }
   return Array.isArray(parsed) &&
     parsed.every((d) => typeof d === "string" && AG_SHA256_HEX.test(d))
-    ? parsed
-    : null;
+    ? { digests: parsed, unlink: false }
+    : { digests: null, unlink: true, ino: st.ino };
+}
+
+function agConsumePendingDigest(hook, sessionId, signature) {
+  const file = agRetryFile(hook, sessionId);
+  const lock = `${file}.lock`;
+  const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
+  try {
+    if (!fs.lstatSync(file, { throwIfNoEntry: false })) return false;
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return false;
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return false;
+    }
+    if (!state.digests.includes(digest)) return false;
+    const remaining = state.digests.filter((d) => d !== digest);
+    if (remaining.length === 0) fs.rmSync(file, { force: true });
+    else agWritePendingAtomic(file, remaining);
+    return true;
+  } catch {
+    return false;
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
+  }
+}
+
+function agScheduleGateRetryCleanup(p) {
+  if (
+    typeof EDIT_TOOLS === "undefined" ||
+    !p ||
+    !EDIT_TOOLS.has(p.tool_name) ||
+    typeof queueMicrotask !== "function"
+  ) {
+    return;
+  }
+  const sid =
+    typeof dedupKey === "function"
+      ? dedupKey(p.session_id, p.agent_id)
+      : typeof p.session_id === "string"
+        ? p.session_id
+        : "no-session";
+  const sig = agCallSignature(p.tool_name, p.tool_input || {});
+  const key = `gateguard:${sid}:${sig}`;
+  queueMicrotask(() => {
+    if (agHandledDeliveries.delete(key)) return;
+    agConsumePendingDigest("gateguard", sid, sig);
+  });
 }
 
 /**
@@ -93,24 +276,35 @@ function readPendingDigests(file) {
  * the advised targets unacknowledged.
  */
 function adviseOnceDelivery(hook, sessionId, signature, advisory) {
+  agHandledDeliveries.add(`${hook}:${sessionId}:${signature}`);
   const file = agRetryFile(hook, sessionId);
-  // One-way digests of pending call signatures: the retry store is world-readable and has
+  const lock = `${file}.lock`;
+  // One-way digests of pending call signatures: the retry store is in OS temp and has
   // no TTL, so no tool argument (a shell command line with an inline secret, a file path)
   // may rest on disk in cleartext.
   const digest = crypto.createHash("sha256").update(signature).digest("hex");
+  let lockIno = null;
   try {
-    const pending = readPendingDigests(file);
-    if (!pending) return { decision: { decision: "allow" }, delivered: false };
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    lockIno = agAcquireLock(lock);
+    if (lockIno === null) return { decision: { decision: "allow" }, delivered: false };
+    const state = readPendingDigests(file);
+    if (!state.digests) {
+      if (state.unlink) agRemoveOwnedRegular(file, state.ino);
+      return { decision: { decision: "allow" }, delivered: false };
+    }
+    const pending = state.digests;
     if (pending.includes(digest)) {
       const remaining = pending.filter((d) => d !== digest);
       if (remaining.length === 0) fs.rmSync(file, { force: true });
-      else fs.writeFileSync(file, JSON.stringify(remaining), "utf-8");
+      else agWritePendingAtomic(file, remaining);
       return { decision: { decision: "allow" }, delivered: false };
     }
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, JSON.stringify([...pending, digest].slice(-AG_RETRY_MAX)), "utf-8");
+    agWritePendingAtomic(file, [...pending, digest].slice(-AG_RETRY_MAX));
   } catch {
     return { decision: { decision: "allow" }, delivered: false };
+  } finally {
+    if (lockIno !== null) agReleaseLock(lock, lockIno);
   }
   return {
     decision: {
diff --git a/.bkit/core/hooks/readguard-engine.js b/.bkit/core/hooks/readguard-engine.js
index b72c0ff3b..9d8adc11a 100644
--- a/.bkit/core/hooks/readguard-engine.js
+++ b/.bkit/core/hooks/readguard-engine.js
@@ -105,13 +105,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
diff --git a/.bkit/core/hooks/readguard-payload.js b/.bkit/core/hooks/readguard-payload.js
index 3cefc8033..5311d535d 100644
--- a/.bkit/core/hooks/readguard-payload.js
+++ b/.bkit/core/hooks/readguard-payload.js
@@ -59,13 +59,15 @@ function bkitReadguard(payload) {
       input.target_file ??
       input.AbsolutePath ??
       input.Path;
+    const maxLimit = tool === "read_file" ? 800 : undefined;
     targets = toolReadTarget(
       file,
       cwd,
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
-      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
+      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
+      maxLimit,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8799e9fb1..e97d23667 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1795686794647,"kind":"friction","key":"build-optional-skill-installer-scope","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"permission-prompt","description":"The build skills helper attempted an optional Node.js skill installation beyond its report-only assignment. Automatic approval declined the installer. The manager confirmed using the installed skills.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795937489194,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795937489194}
diff --git a/.bkit/version b/.bkit/version
index f223974ba..22f009f04 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -225,10 +225,10 @@
     ".opencode/plugin/bkit-gateguard.js": "6b948b4d90646d49ae0357661d2212787bfd988ae42ca3fbb30a191bca7167e7",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
     "GEMINI.md": "7edc7f01e24ebe30e5a2fbb739b70dcd730a16fb05a488ff6958c65afd5ab82d",
-    ".claude/hooks/bkit-readguard.cjs": "ac1cf553855d33be75e93d9ddcadcde9c9723bba3945b4b5ef2e757f6f8c28d9",
-    ".cursor/hooks/bkit-readguard.cjs": "ee78be76b12fac605b297794b6fa94197c626222de1096c74612017b2827e8aa",
-    ".opencode/plugin/bkit-readguard.js": "690fcf32b233527cae85d4c12d761df080b4843562bfb2f17c4a31e5c4a6f555",
-    ".codex/hooks/bkit-readguard.cjs": "c6a531a9b82ce0576f6e149d661c824a4c281a0cebf3f273d90014ccbca7d4fd",
+    ".claude/hooks/bkit-readguard.cjs": "71b7b81810371778748c0c3297086d27f7e711135e6e3c57b6f471fb517a932b",
+    ".cursor/hooks/bkit-readguard.cjs": "153923b5fca7790f1e9ce389eae15c74eda5cc181ae9c91689c4ae22ff2573eb",
+    ".opencode/plugin/bkit-readguard.js": "08cbd10484bd519fbbda1f722f67511870ec6b3c92b6f6f51a41514ce7c76895",
+    ".codex/hooks/bkit-readguard.cjs": "4673dc34dfe225cdc66943e4c8aa43dc1b9a837c39ca92362e0aa1606b992810",
     ".bkit/pipeline.md": "d7111f2e7b4b082b5e7a4d94bddb02ea6411bb92ba600cc0771d82034008bb27",
     ".claude/agents/bkit-debug-failure-reproduce.md": "b2057c4cf50005d51a6fcf3ade0b62ba31697a9e647d13b093dbb7f26ef749cd",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "151b843f25fdf27b9f10ea5d13d31cac891d9994d32851fae5cd2c2381092bb9",
diff --git a/.claude/hooks/bkit-readguard.cjs b/.claude/hooks/bkit-readguard.cjs
index 75a3a2a8d..c77294307 100644
--- a/.claude/hooks/bkit-readguard.cjs
+++ b/.claude/hooks/bkit-readguard.cjs
@@ -146,13 +146,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -379,13 +389,15 @@ function bkitReadguard(payload) {
       input.target_file ??
       input.AbsolutePath ??
       input.Path;
+    const maxLimit = tool === "read_file" ? 800 : undefined;
     targets = toolReadTarget(
       file,
       cwd,
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
-      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
+      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
+      maxLimit,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.codex/hooks/bkit-readguard.cjs b/.codex/hooks/bkit-readguard.cjs
index 6d08f26b2..d331a46d4 100644
--- a/.codex/hooks/bkit-readguard.cjs
+++ b/.codex/hooks/bkit-readguard.cjs
@@ -144,13 +144,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -377,13 +387,15 @@ function bkitReadguard(payload) {
       input.target_file ??
       input.AbsolutePath ??
       input.Path;
+    const maxLimit = tool === "read_file" ? 800 : undefined;
     targets = toolReadTarget(
       file,
       cwd,
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
-      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
+      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
+      maxLimit,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.cursor/hooks/bkit-readguard.cjs b/.cursor/hooks/bkit-readguard.cjs
index 3695c6e3c..d88881516 100644
--- a/.cursor/hooks/bkit-readguard.cjs
+++ b/.cursor/hooks/bkit-readguard.cjs
@@ -144,13 +144,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
@@ -377,13 +387,15 @@ function bkitReadguard(payload) {
       input.target_file ??
       input.AbsolutePath ??
       input.Path;
+    const maxLimit = tool === "read_file" ? 800 : undefined;
     targets = toolReadTarget(
       file,
       cwd,
       intOrUndefined(input.offset ?? input.StartLine),
       intOrUndefined(input.limit),
       intOrUndefined(input.EndLine),
-      tool === "read_file" ? 800 : READ_TOOL_DEFAULT_LIMIT,
+      maxLimit ?? READ_TOOL_DEFAULT_LIMIT,
+      maxLimit,
     );
   } else if (SHELL_TOOLS.has(tool)) {
     targets = shellReadTargets(shellCommand(input), cwd);
diff --git a/.opencode/plugin/bkit-readguard.js b/.opencode/plugin/bkit-readguard.js
index 0bd5e114a..e2fe365cb 100644
--- a/.opencode/plugin/bkit-readguard.js
+++ b/.opencode/plugin/bkit-readguard.js
@@ -148,13 +148,23 @@ function shellReadTargets(cmd, cwd) {
 }
 
 /** A read tool's target: 1-based `start` plus `limit` lines, or an explicit `end`. */
-function toolReadTarget(file, cwd, start, limit, end, defaultLimit = READ_TOOL_DEFAULT_LIMIT) {
+function toolReadTarget(
+  file,
+  cwd,
+  start,
+  limit,
+  end,
+  defaultLimit = READ_TOOL_DEFAULT_LIMIT,
+  maxLimit = undefined,
+) {
   if (typeof file !== "string" || !file) return [];
   const s = Number.isInteger(start) && start > 0 ? start : 1;
-  const e =
+  const rawEnd =
     Number.isInteger(end) && end >= s
       ? end
       : s + (Number.isInteger(limit) && limit > 0 ? limit : defaultLimit) - 1;
+  const e =
+    Number.isInteger(maxLimit) && maxLimit > 0 ? Math.min(rawEnd, s + maxLimit - 1) : rawEnd;
   return [{ file: path.resolve(cwd, file), start: s, end: e }];
 }
 
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 27939dfcf..930f467b6 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -631,3 +631,4 @@
 {"schema":3,"ts":1795605698370,"firstTs":1795605698370,"updates":1,"kind":"deferral","key":"1056-finish-derived-artifact-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1499","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1056-finish-derived-artifact"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Equivalent local artifact paths stop a completed test round.","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1499: Equivalent local artifact paths stop a completed test round.. Done when: Local test completion accepts equivalent resolved paths to its recorded capture while still refusing a different file. The new literal `allArtifacts.includes(round.artifact)` check rejects `logs/local-round-1.md` when the completion names `./logs/local-round-1.md`, although `artifactProblem` resolves both to the same file and the status gate normalizes artifact paths. Preserve the existing required-presence check and artifact recording. This follows the plan's normal-caller preservation requirement and `docs/architecture.md` package ownership for CLI validation.","source":".bkit/core/engine/commands/workflow/steps.ts:1499","status":"OPEN"}
 {"schema":3,"ts":1795691467134,"firstTs":1795691467134,"updates":1,"kind":"deferral","key":"1038-gate-only-loop-question-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","8c228c0e6ff55a2c9d7e3d77df2cec57a9504d35",".bkit/core/engine/commands/workflow/decisions.ts#counts"],"type":"issue","category":"ux","severity":"LOW","reason":"low-severity","summary":"The red-gate-only loop question still asks about another fix round or deciding nonexistent items.","description":"During independent review of #1038, a probe of the built CLI with a holistic gate failure and zero item questions displayed “another fix round?” above a Try again option that correctly promises a gate rerun. With Stop recommended the question can refer to “the items below”. The wording predates #1038. The options and recorded routes work, so the manager accepted the low-severity wording follow-up for the v6.4 filing batch.","remediation":"Describe the gate retry or handover in the question when there are zero items, and cover the Try again and Stop recommendations with display tests.","source":".bkit/core/engine/commands/workflow/decisions.ts#counts","status":"OPEN"}
 {"schema":3,"ts":1795693182071,"firstTs":1795693182071,"updates":1,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case.","remediation":"Decide whether to persist the borrowed tests' caller, outstanding action and terminal return, or retain the historical Step 7 fallback. Cover an unfinished rewrite, completed bookkeeping, opt-out, ordinary Step 7 and a superseding decision before changing scheduling.","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"OPEN"}
+{"schema":3,"ts":1795934813465,"firstTs":1795934813465,"updates":1,"kind":"deferral","key":"1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1118-fix-antigravity-readguard"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable","description":"LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:77: Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable. Done when: `readPendingDigests` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` create `bkit-antigravity-retry-<uid>` with `mode: 0o700` and retry files with `mode: 0o600`, verify via `fs.lstatSync` that the retry directory is an owned non-symlink directory without group/world write bits (keeping existing owner `0o755` tests passing) and that any existing retry file is an owned regular non-symlink file at most 4,096 bytes with at most `AG_RETRY_MAX` digests, and fail open without reading, writing, or creating targets on a symlinked directory, symlinked file (dangling, empty, or `[]`), FIFO/special file, or oversized file (matching `docs/security.md` § Shell-Edit Inspection's non-blocking regular-file contract), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`","source":".bkit/core/hooks/antigravity-hook.js:77","status":"OPEN"}
